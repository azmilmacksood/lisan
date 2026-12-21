import { access, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))
const art = await readFile(join(root, 'assets', 'lisan-icon.png'))
const green = '#087f63'
const paper = '#f5f5f4'
const exists = async path => {
  try { await access(path); return true } catch (error) { if (error.code === 'ENOENT') return false; throw error }
}
async function centered(width, height, size, background) {
  const icon = await sharp(art).resize(size).png().toBuffer()
  return sharp({ create: { width, height, channels: 4, background } }).composite([{ input: icon, gravity: 'center' }])
}
for (const size of [192, 512]) await sharp(art).resize(size).png().toFile(join(root, 'public', `icon-${size}.png`))
await (await centered(512, 512, 340, green)).png().toFile(join(root, 'public', 'icon-maskable.png'))
const android = join(root, 'android', 'app', 'src', 'main', 'res')
if (await exists(android)) {
  for (const [density, size] of Object.entries({ mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 })) {
    const directory = join(android, `mipmap-${density}`)
    await mkdir(directory, { recursive: true })
    await sharp(art).resize(size).flatten({ background: green }).png().toFile(join(directory, 'ic_launcher.png'))
    const roundMask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="white"/></svg>`)
    const round = await (await centered(size, size, Math.round(size * .72), green)).png().toBuffer()
    await sharp(round).composite([{ input: roundMask, blend: 'dest-in' }]).png().toFile(join(directory, 'ic_launcher_round.png'))
    const foreground = Math.round(size * 108 / 48)
    await (await centered(foreground, foreground, size, { r: 0, g: 0, b: 0, alpha: 0 })).png().toFile(join(directory, 'ic_launcher_foreground.png'))
  }
  await writeFile(join(android, 'values', 'ic_launcher_background.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">${green}</color></resources>\n`)
  for (const entry of await readdir(android, { withFileTypes: true })) {
    if (!entry.isDirectory() || !entry.name.startsWith('drawable')) continue
    const path = join(android, entry.name, 'splash.png')
    if (!await exists(path)) continue
    const { width, height } = await sharp(path).metadata()
    await (await centered(width, height, Math.round(Math.min(width, height) * .28), paper)).flatten({ background: paper }).png().toFile(path)
  }
}
const ios = join(root, 'ios', 'App', 'App', 'Assets.xcassets')
if (await exists(ios)) {
  await sharp(art).resize(1024).flatten({ background: green }).png().toFile(join(ios, 'AppIcon.appiconset', 'AppIcon-512@2x.png'))
  const images = JSON.parse(await readFile(join(ios, 'Splash.imageset', 'Contents.json'), 'utf8')).images
  for (const image of images) await (await centered(2732, 2732, 500, paper)).flatten({ background: paper }).png().toFile(join(ios, 'Splash.imageset', image.filename))
}
console.log('Generated Lisan-branded web, Android and iOS artwork for available platforms.')
