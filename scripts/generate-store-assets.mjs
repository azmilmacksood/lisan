import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, expect } from '@playwright/test'
import sharp from 'sharp'
import { classifyPreview } from './store-preview.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const output = path.join(root, 'app-store')
const flags = new Set(process.argv.slice(2))
for (const flag of flags) assert(['--check', '--require-production', '--help'].includes(flag), `Unknown flag: ${flag}`)
if (flags.has('--help')) {
  console.log('Usage: node scripts\\generate-store-assets.mjs [--check] [--require-production]\nLISAN_PREVIEW_URL selects a local HTTP(S) origin (default http://127.0.0.1:4180).\n--check verifies saved artifacts without a server, browser, network or file writes.\n--require-production rejects development/unverified captures, including saved captures with --check.')
  process.exit(0)
}
const origin = new URL(process.env.LISAN_PREVIEW_URL || 'http://127.0.0.1:4180')
assert(['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname), 'Use a local Lisan preview')
assert(['http:', 'https:'].includes(origin.protocol) && !origin.username && !origin.password && origin.pathname === '/' && !origin.search && !origin.hash, 'LISAN_PREVIEW_URL must be an HTTP(S) origin, without credentials, path, query or hash')
const listing = JSON.parse(await readFile(path.join(output, 'listing.json'), 'utf8'))
const limits = { name: 30, subtitle: 30, shortDescription: 80, promotionalText: 170, keywords: 100, description: 4000, whatsNew: 500, reviewNotes: 4000 }
for (const [field, maximum] of Object.entries(limits)) {
  assert(listing[field]?.length > 0 && listing[field].length <= maximum, `${field}: limit ${maximum}`)
}
const devices = [
  { id: 'iphone', width: 402, height: 874, scale: 3 },
  { id: 'iphone-large', width: 440, height: 956, scale: 3 },
  { id: 'ipad', width: 1032, height: 1376, scale: 2 },
  { id: 'android-phone', width: 432, height: 768, scale: 2.5 },
  { id: 'android-tablet-7', width: 648, height: 1152, scale: 2, unframed: true },
  { id: 'android-tablet', width: 810, height: 1440, scale: 2, unframed: true },
]
const scenes = [
  { id: '01-a-clear-next-step', route: 'home', title: ['A clear next step.', 'Your Arabic study.'], caption: '56 lessons in Nahwu and Sarf', ready: page => page.getByRole('heading', { name: 'Learn Quranic Arabic', exact: true }) },
  { id: '02-follow-a-learning-path', route: 'learn', title: ['See the path.', 'Study one idea at a time.'], caption: 'Explanations, practice and reading', ready: page => page.getByRole('heading', { name: 'Learning path', exact: true }) },
  { id: '03-put-ideas-into-practice', route: 'lesson/n01/practice', title: ['Notice the pattern.', 'Put it into practice.'], caption: 'Short checks with learning feedback', ready: page => page.getByRole('navigation', { name: 'Lesson steps' }) },
  { id: '04-read-in-context', route: 'read/surah-112', title: ['Read connected text.', 'Keep the context.'], caption: '100 curated readings in the library', ready: page => page.getByRole('article', { name: 'Connected Arabic passage' }) },
  { id: '05-study-a-word', route: 'read/surah-112', title: ['Pause on a word.', 'Explore how it works.'], caption: 'Curated grammar and root notes', ready: page => page.getByRole('article', { name: 'Connected Arabic passage' }), action: async page => {
    await page.locator('.reading-word[data-reading="q112-4"][data-word="3"]').click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('dialog').locator('summary').click()
    await page.getByRole('button', { name: 'Next word', exact: true }).scrollIntoViewIfNeeded()
    await expect(page.getByRole('dialog').getByText('Root', { exact: true })).toBeVisible()
    await expect(page.locator('.analysis-summary')).toBeInViewport({ ratio: 1 })
    await expect(page.getByRole('button', { name: 'Close word analysis' })).toBeInViewport({ ratio: 1 })
    await expect(page.getByRole('button', { name: 'Next word', exact: true })).toBeInViewport({ ratio: 1 })
  } },
  { id: '06-your-reading-comfort', route: 'settings', title: ['A calmer screen.', 'Your reading comfort.'], caption: 'Appearance, vowel marks and text size', ready: page => page.getByRole('heading', { name: 'Settings', exact: true }), action: async page => {
    await page.getByLabel('Appearance', { exact: true }).selectOption('dark')
    await page.getByLabel('Larger Arabic text', { exact: true }).check()
    await expect(page.locator('html')).toHaveClass(/dark/)
  } },
]
const xml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const svg = (width, height, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${body}</svg>`)
const hash = input => createHash('sha256').update(input).digest('hex')
const copyFiles = {
  apple: { 'app-name': 'name', subtitle: 'subtitle', 'promotional-text': 'promotionalText', keywords: 'keywords', description: 'description', 'whats-new': 'whatsNew', 'review-notes': 'reviewNotes' },
  'google-play': { 'app-name': 'name', 'short-description': 'shortDescription', 'full-description': 'description', 'release-notes': 'whatsNew' },
}
const expectedImages = new Map([
  ['apple/icon-1024.png', { width: 1024, height: 1024 }],
  ['google-play/icon-512.png', { width: 512, height: 512, alpha: true, maximum: 1024 * 1024 }],
  ['google-play/feature-graphic.png', { width: 1024, height: 500 }],
  ['contact-sheet.jpg', { width: 1080, height: 2400 }],
])
for (const device of devices) for (const scene of scenes) {
  const dimensions = { width: device.width * device.scale, height: device.height * device.scale }
  expectedImages.set(`screenshots/${device.id}/${scene.id}.png`, dimensions)
  if (!device.unframed) expectedImages.set(`raw/${device.id}/${scene.id}.png`, dimensions)
}
for (const scene of [scenes[0], scenes[3]]) expectedImages.set(`review/${scene.id}.png`, { width: 1440, height: 1000 })
async function verifyImage(filename, expected) {
  const bytes = await readFile(filename)
  const metadata = await sharp(bytes).metadata()
  assert.equal(metadata.format, filename.endsWith('.jpg') ? 'jpeg' : 'png', `${filename}: format`)
  assert.equal(metadata.width, expected.width, `${filename}: width`)
  assert.equal(metadata.height, expected.height, `${filename}: height`)
  assert.equal(metadata.hasAlpha, expected.alpha ?? false, `${filename}: alpha`)
  assert((await sharp(bytes).stats()).isOpaque, `${filename}: transparency`)
  assert(bytes.length < (expected.maximum ?? 8 * 1024 * 1024), `${filename}: file size`)
  return bytes
}
if (flags.has('--check')) {
  const saved = JSON.parse(await readFile(path.join(output, 'manifest.json'), 'utf8'))
  assert.equal(saved.listingSha256, hash(await readFile(path.join(output, 'listing.json'))), 'Listing changed: regenerate the exported copy and manifest')
  assert.deepEqual(saved.copyLengths, Object.fromEntries(Object.keys(limits).map(key => [key, { length: listing[key].length, maximum: limits[key] }])), 'Stale copy lengths')
  assert.equal(saved.app, listing.name)
  assert.equal(saved.appId, 'com.alqari.lisan')
  assert.equal(saved.nativeName, 'Lisan')
  assert.equal(saved.verifiedReadingCount, 100)
  assert.equal(saved.files.length, expectedImages.size, 'Wrong image count')
  assert.equal(new Set(saved.files.map(file => file.file)).size, expectedImages.size, 'Duplicate manifest image')
  for (const file of saved.files) {
    const expected = expectedImages.get(file.file)
    assert(expected, `Unexpected image path: ${file.file}`)
    assert.equal(file.width, expected.width, file.file)
    assert.equal(file.height, expected.height, file.file)
    const bytes = await verifyImage(path.join(output, file.file), expected)
    assert.equal(file.bytes, bytes.length, `${file.file}: stale byte count`)
    assert.equal(file.sha256, hash(bytes), `${file.file}: checksum`)
  }
  for (const [store, fields] of Object.entries(copyFiles)) for (const [file, field] of Object.entries(fields)) {
    assert.equal((await readFile(path.join(output, store, `${file}.txt`), 'utf8')).replace(/\r\n/g, '\n'), `${listing[field]}\n`, `${store}/${file}.txt: stale copy`)
  }
  const gallery = await readFile(path.join(output, 'index.html'), 'utf8')
  assert.deepEqual([...gallery.matchAll(/<img src="([^"]+)"/g)].map(match => match[1]).sort(), [...expectedImages.keys()].filter(file => file.startsWith('screenshots/') || file.startsWith('review/')).sort(), 'Gallery image inventory')
  const environment = classifyPreview(Object.keys(saved.scripts))
  if (saved.captureEnvironment) assert.deepEqual(saved.captureEnvironment, environment, 'Capture evidence does not match script inventory')
  if (flags.has('--require-production')) assert.equal(environment.mode, 'production-bundle', `Saved capture is not production: ${environment.description}`)
  console.log(`Check passed: ${expectedImages.size} images, 11 text exports, listing limits/hashes, and 38 gallery entries.\nCapture mode: ${environment.description}\nEvidence: ${environment.evidence.join(', ')}\nNo server/browser/network or file writes. Publisher policy placeholders are reviewed separately.`)
  process.exit(0)
}
const manifest = {
  app: listing.name, nativeName: 'Lisan', appId: 'com.alqari.lisan',
  provenance: 'Real running local Lisan UI captured by Playwright Chromium; browser-rendered device previews, not native or physical-device captures. See previewMode for the detected server type.',
  progress: 'Fresh isolated browser storage for every scene. No invented completion, ratings or learner results.',
  source: origin.origin, capturedAt: new Date().toISOString(),
  listingSha256: hash(await readFile(path.join(output, 'listing.json'))),
  copyLengths: Object.fromEntries(Object.keys(limits).map(key => [key, { length: listing[key].length, maximum: limits[key] }])),
  scripts: {}, files: [],
}
async function save(relative, buffer, width, height, alpha = false, maximum = 8 * 1024 * 1024) {
  const filename = path.join(output, relative)
  await mkdir(path.dirname(filename), { recursive: true })
  await writeFile(filename, buffer)
  const metadata = await sharp(filename).metadata()
  assert.equal(metadata.width, width, relative)
  assert.equal(metadata.height, height, relative)
  assert.equal(metadata.hasAlpha, alpha, `${relative}: alpha`)
  assert((await sharp(filename).stats()).isOpaque, `${relative}: transparency`)
  assert((await stat(filename)).size < maximum, `${relative}: file size`)
  manifest.files.push({ file: relative, width, height, bytes: buffer.length, sha256: hash(buffer) })
}
function background(width, height) {
  return `<defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="#f0fdf7"/><stop offset="1" stop-color="#d9f5e7"/></linearGradient></defs>
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <path d="M0 ${height * .85} Q${width * .5} ${height * .72} ${width} ${height * .88} V${height} H0Z" fill="#b9e5d0"/>`
}
async function branded(capture, width, height, scene) {
  const screenHeight = Math.round(height * .715)
  const { width: rawWidth, height: rawHeight } = await sharp(capture).metadata()
  const screenWidth = Math.round(screenHeight * rawWidth / rawHeight)
  const bezel = Math.round(width * .008)
  const left = Math.round((width - screenWidth) / 2)
  const top = Math.round(height * .245)
  const body = `${background(width, height)}
    <g font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="#064e3b">
      <text x="${width / 2}" y="${height * .049}" font-size="${width * .024}" font-weight="700" letter-spacing="3">LISAN AL-QARI</text>
      ${scene.title.map((line, index) => `<text x="${width / 2}" y="${height * (.104 + index * .045)}" font-size="${width * .063}" font-weight="700">${xml(line)}</text>`).join('')}
      <rect x="${width * .08}" y="${height * .174}" width="${width * .84}" height="${height * .035}" rx="${height * .013}" fill="#087f63"/>
      <text x="${width / 2}" y="${height * .197}" font-size="${width * .029}" fill="white">${xml(scene.caption)}</text>
    </g><rect x="${left - bezel}" y="${top - bezel}" width="${screenWidth + bezel * 2}" height="${screenHeight + bezel * 2}" rx="${bezel * 2}" fill="#173c32"/>`
  return sharp(svg(width, height, body)).composite([{ input: await sharp(capture).resize(screenWidth, screenHeight).png().toBuffer(), left, top }])
    .removeAlpha().png({ compressionLevel: 9 }).toBuffer()
}

async function exportCopyAndIcons() {
  for (const [store, fields] of Object.entries(copyFiles)) {
    await mkdir(path.join(output, store), { recursive: true })
    for (const [file, field] of Object.entries(fields)) await writeFile(path.join(output, store, `${file}.txt`), `${listing[field]}\n`)
  }
  const art = await readFile(path.join(root, 'assets', 'lisan-icon.png'))
  await save('apple/icon-1024.png', await sharp(art).resize(1024).flatten({ background: '#087f63' }).removeAlpha().png().toBuffer(), 1024, 1024)
  await save('google-play/icon-512.png', await sharp(art).resize(512).flatten({ background: '#087f63' }).ensureAlpha().png().toBuffer(), 512, 512, true, 1024 * 1024)
}
const browser = await chromium.launch()
try {
  const preflight = await browser.newContext()
  try {
    const page = await preflight.newPage()
    const scripts = []
    page.on('response', response => {
      if (response.request().resourceType() === 'script') scripts.push(new URL(response.url()).pathname)
    })
    await page.goto(`${origin.origin}/#read`, { waitUntil: 'networkidle' })
    await expect(page.getByText('100 readings', { exact: true })).toBeVisible()
    manifest.verifiedReadingCount = 100
    manifest.captureEnvironment = classifyPreview(scripts)
    if (flags.has('--require-production')) assert.equal(manifest.captureEnvironment.mode, 'production-bundle', `Refusing non-production capture before writing assets: ${manifest.captureEnvironment.description}`)
  } finally { await preflight.close() }
  await exportCopyAndIcons()
  let baselineScripts
  for (const device of [...devices, { id: 'desktop-review', width: 1440, height: 1000, scale: 1 }]) {
    for (const scene of device.id === 'desktop-review' ? scenes.filter(item => ['01-a-clear-next-step', '04-read-in-context'].includes(item.id)) : scenes) {
      const context = await browser.newContext({ viewport: { width: device.width, height: device.height }, deviceScaleFactor: device.scale, colorScheme: 'light', reducedMotion: 'reduce', locale: 'en-GB' })
      const page = await context.newPage()
      const errors = []
      const responses = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('response', response => {
        if (response.request().resourceType() === 'script') responses.push(response)
      })
      try {
        await page.goto(`${origin.origin}/#${scene.route}`, { waitUntil: 'networkidle' })
        await expect(scene.ready(page)).toBeVisible()
        await expect(page.locator('.brand')).toHaveText(/Lisan Al-Qari/)
        if (scene.route === 'home') await expect(page.getByText('0 / 56 lessons completed', { exact: true })).toBeVisible()
        if (scene.action) await scene.action(page)
        await page.evaluate(() => document.fonts.ready)
        await expect(page.locator('html')).not.toHaveClass(/font-loading/)
        const layout = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }))
        assert(layout.document <= layout.viewport, `${device.id}/${scene.id}: horizontal overflow`)
        if (!await page.getByRole('dialog').isVisible()) {
          for (const name of ['Home', 'Learn', 'Read', 'Review']) {
            await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name, exact: true })).toBeInViewport({ ratio: 1 })
          }
        }
        assert.equal(errors.length, 0, errors.join('\n'))
        for (const response of responses) {
          const resource = new URL(response.url())
          assert.equal(resource.origin, origin.origin, 'Unexpected external script')
          const digest = hash(await response.body())
          assert(!manifest.scripts[resource.pathname] || manifest.scripts[resource.pathname] === digest, 'Preview changed while capturing')
          manifest.scripts[resource.pathname] = digest
        }
        const scriptSet = responses.map(response => new URL(response.url()).pathname).sort().join('\n')
        assert(scriptSet, 'No app entry script was loaded')
        baselineScripts ??= scriptSet
        assert.equal(scriptSet, baselineScripts, 'Preview entry scripts changed while capturing')
        const capture = await sharp(await page.screenshot({ animations: 'disabled', fullPage: false })).removeAlpha().png({ compressionLevel: 9 }).toBuffer()
        const width = device.width * device.scale
        const height = device.height * device.scale
        if (device.id === 'desktop-review') await save(`review/${scene.id}.png`, capture, width, height)
        else if (device.unframed) await save(`screenshots/${device.id}/${scene.id}.png`, capture, width, height)
        else {
          await save(`raw/${device.id}/${scene.id}.png`, capture, width, height)
          await save(`screenshots/${device.id}/${scene.id}.png`, await branded(capture, width, height, scene), width, height)
        }
        console.log(`${device.id}: ${scene.id}`)
      } finally { await context.close() }
    }
  }
} finally { await browser.close() }

const feature = `${background(1024, 500)}<g font-family="Arial, Helvetica, sans-serif" fill="#064e3b">
  <text x="96" y="156" font-size="54" font-weight="700">Lisan Al-Qari</text>
  <text x="96" y="223" font-size="34">Read. Notice. Understand.</text>
  <text x="96" y="282" font-size="24">Quranic Arabic through grammar and word study</text>
  <text x="96" y="334" font-size="23">56 lessons · 100 curated readings</text></g>`
await save('google-play/feature-graphic.png', await sharp(svg(1024, 500, feature)).removeAlpha().png().toBuffer(), 1024, 500)

const previews = manifest.files.filter(file => file.file.startsWith('screenshots/'))
assert.deepEqual(classifyPreview(Object.keys(manifest.scripts)), manifest.captureEnvironment, 'Build-mode evidence changed during capture')
manifest.previewMode = manifest.captureEnvironment.description
const tiles = await Promise.all(previews.map(async (file, index) => ({
  input: await sharp(path.join(output, file.file)).resize(180, 400, { fit: 'contain', background: '#eaf5ee' }).jpeg({ quality: 80 }).toBuffer(),
  left: (index % 6) * 180, top: Math.floor(index / 6) * 400,
})))
await save('contact-sheet.jpg', await sharp({ create: { width: 1080, height: 2400, channels: 3, background: '#eaf5ee' } }).composite(tiles).jpeg({ quality: 84 }).toBuffer(), 1080, 2400)
await writeFile(path.join(output, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
await writeFile(path.join(output, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lisan Al-Qari — release gallery</title>
<style>body{font:16px system-ui;margin:2rem;background:#edf7f0;color:#153f32}h2{margin-top:3rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1rem}img{width:100%;height:auto}figure{margin:0}figcaption{font-size:.85rem}a{color:inherit}</style>
<h1>Lisan Al-Qari</h1><p>Real app UI, captured in Chromium on ${xml(manifest.capturedAt)}. Browser-rendered previews, not installed-device captures. Tablet sets are unframed UI. No signing, upload or store approval is implied.</p>
<p>Capture environment: ${xml(manifest.previewMode)}</p>
<p><a href="README.md">Publishing guide</a> · <a href="submission-checklist.md">Submission checklist</a> · <a href="contact-sheet.jpg">Contact sheet</a> · <a href="manifest.json">Capture manifest</a></p>
${[...devices.map(device => device.id), 'desktop-review'].map(id => `<h2>${id}</h2><div class="grid">${manifest.files.filter(file => id === 'desktop-review' ? file.file.startsWith('review/') : file.file.startsWith(`screenshots/${id}/`)).map(file => `<figure><a href="${file.file}"><img src="${file.file}" alt="${xml(file.file.split('/').at(-1).replace('.png', '').replaceAll('-', ' '))}" loading="lazy"></a><figcaption>${file.width} × ${file.height} · ${file.file.split('/').at(-1)}</figcaption></figure>`).join('')}</div>`).join('')}</html>\n`)
console.log(`Verified ${manifest.files.length} images; exported ${Object.keys(limits).length} length-checked copy fields. No build, sync or dist writes.`)
