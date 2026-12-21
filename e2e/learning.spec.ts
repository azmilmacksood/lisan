import { test, expect } from '@playwright/test'
import type { Page, Locator } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { lessons, tracks } from '../src/data/curriculum.ts'
import { readings } from '../src/data/readings.ts'
import { collections } from '../src/data/collections.ts'
import { readingWords, stripTashkeel } from '../src/lib/arabic.ts'
import type { Task } from '../src/data/types.ts'

async function noOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
}
async function solve(section: Locator, task: Task) {
  if (task.kind === 'choice') await section.getByRole('radio').nth(task.answer).check()
  if (task.kind === 'word') await section.locator('.word-choice').nth(task.answer).click()
  if (task.kind === 'write') await section.getByRole('textbox').fill(task.answers[0])
  if (task.kind === 'build') {
    for (const text of task.words) await section.getByRole('button', { name: text, exact: true }).click()
  }
  await section.getByRole('button', { name: 'Check answer', exact: true }).click()
  await expect(section.getByText('Understood.', { exact: true })).toBeVisible()
}

test('a learner completes checks, sees honest feedback, and resumes after reload', async ({ page }) => {
  await page.goto('/#lesson/n01/reading')
  await expect(page.getByRole('button', { name: 'Complete lesson', exact: true })).toBeDisabled()
  const completion = await page.locator('.completion-summary').boundingBox()
  const completeButton = await page.getByRole('button', { name: 'Complete lesson', exact: true }).boundingBox()
  expect(Math.abs(completeButton!.x + completeButton!.width / 2 - completion!.x - completion!.width / 2)).toBeLessThanOrEqual(1)
  await page.getByRole('link', { name: '2 Practice' }).click()
  const first = page.getByRole('region', { name: 'Activity 1', exact: true })
  const firstQuestion = lessons[0].tasks[0]
  if (firstQuestion.kind !== 'choice') throw new Error('The feedback regression needs a choice question')
  await first.getByRole('radio').nth((firstQuestion.answer + 1) % firstQuestion.options.length).check()
  await first.getByRole('button', { name: 'Check answer' }).click()
  await expect(first.getByText(/Not quite/)).toBeVisible()
  for (let index = 0; index < 3; index++) {
    await solve(page.getByRole('region', { name: `Activity ${index + 1}`, exact: true }), lessons[0].tasks[index])
    if (index < 2) await page.getByRole('button', { name: 'Next activity' }).click()
  }
  await page.getByRole('link', { name: 'Read & check', exact: false }).last().click()
  for (let index = 3; index < 5; index++) {
    await solve(page.getByRole('region', { name: `Activity ${index + 1}`, exact: true }), lessons[0].tasks[index])
    if (index === 3) await page.getByRole('button', { name: 'Next reading check' }).click()
  }
  await page.getByRole('button', { name: 'Complete lesson', exact: true }).click()
  await expect(page).toHaveURL(/#lesson\/n02\/learn$/)
  await expect(page.getByRole('link', { name: 'Next lesson', exact: true })).toHaveCount(0)
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('lisan-al-qari:v1')!).students.self.progress.scores.n01)).toBe(80)
  await page.reload()
  await page.getByRole('link', { name: 'Review', exact: false }).first().click()
  await expect(page.getByRole('heading', { name: `${lessons[0].title} (${lessons[0].arabic})`, exact: true })).toBeVisible()
  await expect(page.getByText('First-try score: 80%', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Practise again' }).click()
  await expect(page.getByRole('radio').first()).not.toBeChecked()
  await noOverflow(page)
})

test('writing and ordering activities work, including keyboard-free assistance', async ({ page }) => {
  await page.goto('/#lesson/s01/practice')
  await solve(page.getByRole('region', { name: 'Activity 1', exact: true }), lessons.find(lesson => lesson.id === 's01')!.tasks[0])
  await page.getByRole('button', { name: 'Next activity' }).click()
  const write = page.getByRole('region', { name: 'Activity 2', exact: true })
  await write.getByRole('button', { name: 'Use letter bank' }).click()
  for (const letter of ['ع', 'ل', 'م']) await write.getByRole('button', { name: letter, exact: true }).click()
  await write.getByRole('button', { name: 'Check answer' }).click()
  await expect(write.getByText('Understood.', { exact: true })).toBeVisible()
  await page.goto('/#lesson/n04/practice')
  await solve(page.getByRole('region', { name: 'Activity 1', exact: true }), lessons.find(lesson => lesson.id === 'n04')!.tasks[0])
  await page.getByRole('button', { name: 'Next activity' }).click()
  await solve(page.getByRole('region', { name: 'Activity 2', exact: true }), lessons.find(lesson => lesson.id === 'n04')!.tasks[1])
  await noOverflow(page)
})

test('Learn and Practice retain tashkeel while Read and check follows the reading setting', async ({ page }) => {
  const lesson = lessons[0]
  await page.goto('/#settings')
  await page.getByRole('radio', { name: 'Without tashkeel', exact: true }).check()
  await page.goto('/#lesson/n01/learn')
  await expect(page.locator('.concept-example .arabic').first()).toHaveText(lesson.examples[0].ar)
  expect(lesson.examples[0].ar).not.toBe(stripTashkeel(lesson.examples[0].ar))
  await page.getByRole('link', { name: '2 Practice' }).click()
  const task = lesson.tasks[0]
  if (task.kind !== 'choice') throw new Error('This regression needs the first lesson choice activity')
  await expect(page.locator('.answer span')).toHaveText(task.options)
  await page.evaluate(() => document.fonts.ready)
  for (const option of await page.locator('.arabic-option').all()) {
    expect(await option.evaluate(element => getComputedStyle(element).fontFamily.split(',')[0].replace(/['"]/g, '').trim())).toBe('Uthman Taha Quran')
  }
  expect(await page.evaluate(() => document.fonts.check('24px "Uthman Taha Quran"', 'عِلْمٌ'))).toBe(true)
  await page.getByRole('link', { name: '3 Read & check' }).click()
  await expect(page.getByText(/Reading check \d of \d|Lesson-end reading|Choose an answer ·/)).toHaveCount(0)
  await expect(page.getByRole('radio', { name: 'Without tashkeel', exact: true })).toBeChecked()
  await expect(page.locator('.passage')).toHaveText(stripTashkeel(lesson.reading.ar))
  await page.getByRole('radio', { name: 'With tashkeel', exact: true }).check()
  await expect(page.locator('.passage')).toHaveText(lesson.reading.ar)
})

test('case terminology includes its vowelled Arabic name in questions and choices', async ({ page }) => {
  await page.goto('/#lesson/n05/practice')
  await expect(page.getByRole('heading', { name: /what is the case.*إِعْرَابٌ/ })).toBeVisible()
  await expect(page.locator('h3 .grammar-term').first()).toHaveAttribute('lang', 'ar')
  await expect(page.locator('.answer span')).toHaveText(['Nominative [رَفْعٌ]', 'Accusative [نَصْبٌ]', 'Genitive [جَرٌّ]'])
  await page.goto('/#read/hadith-foundations')
  await page.locator('.reading-check > summary').click()
  await expect(page.locator('.answer span')).toHaveText(['Nominative (الرَّفْعُ)', 'Accusative (النَّصْبُ)', 'Genitive (الجَرُّ)'])
  await noOverflow(page)
})

test('gender and number progress through parallel singular, dual and plural examples', async ({ page }) => {
  await page.goto('/#lesson/n03/learn')
  await expect(page.locator('.concept-example .arabic')).toHaveText([
    'طَالِبٌ / طَالِبَةٌ',
    'طَالِبَانِ / طَالِبَتَانِ',
    'طَالِبُونَ / طَالِبَاتٌ',
  ])
  await expect(page.locator('.concept-example .font-medium')).toHaveText([
    /a male student.*a female student/i,
    /two male students.*two female students/i,
    /male students.*female students/i,
  ])
  await noOverflow(page)
})

test('definiteness recall asks for a transformation without supplying the answer', async ({ page }) => {
  const lesson = lessons.find(item => item.id === 'n02')!
  await page.goto('/#lesson/n02/practice')
  for (let index = 0; index < 2; index++) {
    await solve(page.getByRole('region', { name: `Activity ${index + 1}`, exact: true }), lesson.tasks[index])
    await page.getByRole('button', { name: 'Next activity' }).click()
  }
  const activity = page.getByRole('region', { name: 'Activity 3', exact: true })
  expect(stripTashkeel(await activity.locator('h3').innerText())).not.toContain('الكتاب')
  await expect(activity.locator('h3')).toContainText('كِتَابٌ')
  await expect(page.getByText(/Activity \d of \d/)).toHaveCount(0)
  await solve(activity, lesson.tasks[2])
})

test('settings preserve progress and preferences without teacher or student controls', async ({ page }) => {
  await page.goto('/#read/surah-1')
  const question = readings.find(reading => reading.id === 'q1-1')!.check
  await solve(page.getByRole('region', { name: 'Activity 1', exact: true }), question)
  await page.getByRole('button', { name: 'Save Quran 1:1', exact: true }).click()
  await page.getByRole('link', { name: 'Settings', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Teacher settings' })).toHaveCount(0)
  await expect(page.getByRole('combobox', { name: 'Active student' })).toHaveCount(0)
  await expect(page.getByRole('textbox', { name: 'Add a new student' })).toHaveCount(0)
  await page.getByRole('combobox', { name: 'Learning path', exact: true }).selectOption('separate')
  await page.reload()
  await expect(page.getByRole('combobox', { name: 'Learning path', exact: true })).toHaveValue('separate')
  await page.goto('/#read/surah-1')
  await expect(page.getByRole('button', { name: 'Unsave Quran 1:1', exact: true })).toBeVisible()
  await expect(page.getByText('1 of 7 reading checks passed')).toBeVisible()
  await page.goto('/#settings')
  await page.getByRole('button', { name: 'Reset progress', exact: true }).click()
  await page.getByRole('button', { name: 'Confirm reset', exact: true }).click()
  await expect(page.getByRole('combobox', { name: 'Learning path', exact: true })).toHaveValue('single')
  await page.goto('/#read/surah-1')
  await expect(page.getByRole('button', { name: 'Save Quran 1:1', exact: true })).toBeVisible()
  await expect(page.getByText('0 of 7 reading checks passed')).toBeVisible()
  await noOverflow(page)
})

test('all connected passages retain word mappings in both modes and analysis dialogs work', async ({ page }) => {
  test.setTimeout(150000)
  for (const collection of collections) {
    await page.goto(`/#read/${collection.id}`)
    const first = readings.find(reading => reading.id === collection.ids[0])!
    await expect(page.getByRole('heading', { name: collection.kind === 'Quran' ? collection.title : first.title, exact: true })).toBeVisible()
    const words = page.locator('.verse').first().locator('.reading-word')
    await expect(words).toHaveCount(first.words.length)
    await words.first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).not.toContainText(first.reference.split(' · ')[0])
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading', { name: 'Iʿrāb · الإِعْرَابُ' })).toBeVisible()
    await expect(dialog.getByText(first.words[0].grammar, { exact: true })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await page.getByRole('radio', { name: 'Without tashkeel', exact: true }).check()
    await expect(words).toHaveCount(first.words.length)
    await expect(page.locator('.verse').first().locator('.connected-text')).toHaveText(first.plain)
    await words.last().click()
    await expect(dialog.locator('.analysis-word')).toHaveText(readingWords(first.text).at(-1)!)
    await expect(dialog.getByText(first.words.at(-1)!.grammar, { exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Close word analysis' }).click()
    await page.getByRole('radio', { name: 'With tashkeel', exact: true }).check()
    await noOverflow(page)
  }
})

const proseRoutes = (['Hadith', 'Classical'] as const).map(kind => `read/${collections.find(collection => collection.kind === kind && collection.ids.some(id => readings.find(reading => reading.id === id)!.words.length >= 40))!.id}`)
for (const [group, routes] of [
  ['learning', ['home', 'learn', 'lesson/n01/learn', 'lesson/n01/practice', 'lesson/n01/reading', 'review']],
  ['reading and preferences', ['read', 'read/surah-1', ...proseRoutes, 'settings', 'guide']],
] as const) {
  test(`desktop and mobile pages have no automated accessibility violations (${group})`, async ({ page }) => {
    test.setTimeout(150000)
    for (const route of routes) {
      await page.goto(`/#${route}`)
      await page.locator('h1').waitFor()
      await noOverflow(page)
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(result.violations, `${route}: ${JSON.stringify(result.violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })))}`).toEqual([])
    }
  })
}

test('small screens, enlarged Arabic, dark mode and modal focus remain usable', async ({ page }, testInfo) => {
  await page.goto('/#settings')
  await page.getByRole('checkbox', { name: 'Larger Arabic text' }).check()
  await page.getByRole('combobox', { name: 'Appearance' }).selectOption('dark')
  await page.goto('/#read/surah-102')
  await page.getByRole('button', { name: 'Show meanings' }).click()
  await noOverflow(page)
  await page.locator('.reading-word').last().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('button', { name: 'Close word analysis' })).toBeFocused()
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(result.violations).toEqual([])
  await expect(dialog.locator('.analysis-meta')).not.toBeVisible()
  await dialog.getByText('Sarf · Word form & root', { exact: true }).click()
  await expect(dialog.locator('.analysis-meta')).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('word-analysis.png'), scale: 'css' })
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(page.locator('.reading-word').last()).toBeFocused()
  await page.goto('/#home')
  await page.screenshot({ path: testInfo.outputPath('home-dark.png'), scale: 'css' })
  await page.goto('/#settings')
  await page.getByRole('combobox', { name: 'Appearance' }).selectOption('light')
  await page.goto('/#home')
  await page.screenshot({ path: testInfo.outputPath('home.png'), scale: 'css' })
  if (testInfo.project.name !== 'desktop') {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.goto('/#lesson/n01/learn')
    await noOverflow(page)
    const next = page.getByRole('link', { name: 'Try the activities', exact: true })
    await next.evaluate(element => element.scrollIntoView({ block: 'center' }))
    const nextBox = await next.boundingBox()
    const navBox = await page.getByRole('navigation', { name: 'Main navigation' }).boundingBox()
    expect(nextBox!.y + nextBox!.height).toBeLessThanOrEqual(navBox!.y)
    await page.screenshot({ path: testInfo.outputPath('lesson-320.png'), scale: 'css' })
    await page.setViewportSize({ width: 640, height: 360 })
    await page.goto('/#read/surah-102')
    await page.locator('.reading-word').last().click()
    await expect(dialog.getByRole('button', { name: 'Close word analysis' })).toBeFocused()
    const close = await dialog.getByRole('button', { name: 'Close word analysis' }).boundingBox()
    expect(close!.y).toBeGreaterThanOrEqual(0)
    expect(close!.y + close!.height).toBeLessThanOrEqual(360)
    await noOverflow(page)
    await page.screenshot({ path: testInfo.outputPath('word-analysis-landscape.png'), scale: 'css' })
  }
})

test('explanations and examples stay together; activities remain focused and Arabic branding is visible', async ({ page }, testInfo) => {
  await page.goto('/#lesson/n01/learn')
  await expect(page.getByRole('banner').getByRole('link')).toHaveCount(2)
  await expect(page.getByRole('banner').getByRole('link', { name: 'My learning' })).toHaveCount(0)
  await expect(page.getByRole('contentinfo')).toHaveCount(0)
  await expect(page.getByRole('img', { name: 'Lisan in Arabic' })).toBeVisible()
  expect(await page.getByRole('img', { name: 'Lisan in Arabic' }).evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(192)
  await expect(page.locator('.lesson-concept')).toHaveCount(lessons[0].examples.length)
  await expect(page.locator('.lesson-notes')).not.toHaveAttribute('open')
  await expect(page.locator('.concept-example > .arabic')).toHaveText(lessons[0].examples.map(example => example.ar))
  for (const [index, example] of lessons[0].examples.entries()) {
    const concept = page.locator('.lesson-concept').nth(index)
    await expect(concept.locator('.prose-copy')).toHaveText(example.explanation)
    await expect(concept.locator('.concept-example > .arabic')).toHaveText(example.ar)
  }
  await page.screenshot({ path: testInfo.outputPath('combined-lesson.png'), scale: 'css', fullPage: true })
  const practice = page.getByRole('link', { name: 'Try the activities', exact: true })
  await practice.evaluate(element => element.scrollIntoView({ block: 'center' }))
  const next = await practice.boundingBox()
  const explanation = await page.locator('.lesson-explanation').boundingBox()
  expect(Math.abs(next!.x + next!.width / 2 - explanation!.x - explanation!.width / 2)).toBeLessThanOrEqual(1)
  const nav = await page.getByRole('navigation', { name: 'Main navigation' }).boundingBox()
  if (testInfo.project.name !== 'desktop') expect(next!.y + next!.height).toBeLessThanOrEqual(nav!.y)
  await practice.click()
  await expect(page.locator('.activity')).toHaveCount(1)
  await expect(page.getByRole('button', { name: 'Next activity' })).toBeDisabled()
  await noOverflow(page)
})

test('all lessons can be completed through their actual sequential checks', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The complete data inventory is exercised once; shared flows are separately tested on mobile/WebKit.')
  test.setTimeout(240000)
  await page.goto(`/#lesson/${lessons[0].id}/practice`)
  for (const [position, lesson] of lessons.entries()) {
    for (let index = 0; index < 3; index++) {
      await expect(page.locator('.activity')).toHaveCount(1)
      await solve(page.getByRole('region', { name: `Activity ${index + 1}`, exact: true }), lesson.tasks[index])
      if (index < 2) await page.getByRole('button', { name: 'Next activity' }).click()
    }
    await page.getByRole('link', { name: 'Read & check', exact: false }).last().click()
    for (let index = 3; index < 5; index++) {
      await solve(page.getByRole('region', { name: `Activity ${index + 1}`, exact: true }), lesson.tasks[index])
      if (index === 3) await page.getByRole('button', { name: 'Next reading check' }).click()
    }
    await page.getByRole('button', { name: 'Complete lesson', exact: true }).click()
    const next = lessons[position + 1]
    if (next) {
      await expect(page).toHaveURL(new RegExp(`#lesson/${next.id}/learn$`))
      await expect(page.getByRole('heading', { name: `${next.title} (${next.arabic})`, exact: true })).toBeVisible()
      await page.getByRole('link', { name: '2 Practice' }).click()
    } else {
      await expect(page).toHaveURL(/#read$/)
      await expect(page.getByRole('heading', { name: 'Reading library', exact: true })).toBeVisible()
    }
  }
  const completed = await page.evaluate(() => JSON.parse(localStorage.getItem('lisan-al-qari:v1')!).students.self.progress.completed)
  expect(completed).toHaveLength(lessons.length)
})

test('one ordered learning path replaces topic selection and resumes across topics', async ({ page }) => {
  await page.goto('/#home')
  await expect(page.getByRole('link', { name: /Learning guide|curriculum|Nahwu|Sarf/i })).toHaveCount(0)
  await page.getByRole('link', { name: 'Learning path 56 lessons', exact: true }).click()
  await expect(page.locator('.lesson-row')).toHaveCount(56)
  for (const [index, lesson] of lessons.entries()) {
    await expect(page.locator('.lesson-row h3').nth(index)).toHaveText(`${lesson.title} (${lesson.arabic})`)
  }
  await expect(page.getByRole('navigation', { name: 'Learning track' })).toHaveCount(0)
  const path = await page.locator('.lesson-row').evaluateAll(rows => rows.map(row => row.getAttribute('href')))
  expect(path).toEqual(lessons.map(lesson => `#lesson/${lesson.id}/learn`))
  for (const oldRoute of ['learn/nahwu', 'learn/sarf']) {
    await page.goto(`/#${oldRoute}`)
    await expect(page.locator('.lesson-row')).toHaveCount(56)
  }
  await page.getByRole('searchbox').fill('Sarf')
  await expect(page.locator('.lesson-row')).toHaveCount(25)
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('lisan-al-qari:v1')!)
    saved.students.self.progress.completed = ['n01', 'n02', 'n03', 'n04']
    saved.students.self.progress.current = 'n04'
    saved.students.self.progress.stage = 'reading'
    localStorage.setItem('lisan-al-qari:v1', JSON.stringify(saved))
  })
  await page.goto('/#home')
  await page.reload()
  await expect(page.getByRole('link', { name: 'Start lesson', exact: true })).toHaveAttribute('href', '#lesson/s01/learn')
})

test('home labels the next lesson and browsing ahead cannot silently change the starting point', async ({ page }, testInfo) => {
  await page.goto('/#learn')
  await page.locator('.lesson-row').filter({ hasText: 'Sarf: Stable qualities and comparison' }).click()
  await page.getByRole('link', { name: 'Home', exact: true }).click()
  await expect(page.getByRole('heading', { name: `${lessons[0].title} (${lessons[0].arabic})`, exact: true })).toBeVisible()
  await expect(page.getByText('Next lesson · 1 of 56', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Start lesson', exact: true })).toHaveAttribute('href', '#lesson/n01/learn')
  await page.screenshot({ path: testInfo.outputPath('home-next-lesson.png'), scale: 'css', fullPage: true })
})

test('Hadith reader presents one narration at a time with an optional understanding check', async ({ page }) => {
  const collection = collections.find(item => item.id === 'hadith-foundations')!
  await page.goto('/#read/hadith-foundations')
  const nav = page.getByRole('navigation', { name: 'Reading navigation' })
  await expect(nav.getByRole('button', { name: 'Previous', exact: true })).toBeDisabled()
  await page.locator('.reading-word').last().click()
  const analysis = page.getByRole('dialog')
  await analysis.getByText('Sarf · Word form & root', { exact: true }).click()
  await expect(analysis.locator('dt')).toHaveText(['Root', 'Form'])
  await expect(analysis.locator('.word-form')).toContainText('فَعِيلَة')
  await expect(analysis.getByText('Dictionary form', { exact: true })).toHaveCount(0)
  await analysis.getByRole('button', { name: 'Close word analysis' }).click()
  for (const [index, id] of collection.ids.entries()) {
    const reading = readings.find(item => item.id === id)!
    await expect(page.getByRole('heading', { name: reading.title, exact: true })).toBeVisible()
    await expect(page.locator('.verse')).toHaveCount(1)
    await expect(page.locator('.connected-text')).toHaveText(reading.text)
    await expect(page.locator('.reading-check')).not.toHaveAttribute('open')
    await expect(page.getByText('Selected matn excerpt', { exact: false })).toHaveCount(0)
    await noOverflow(page)
    if (index < collection.ids.length - 1) await nav.getByRole('button', { name: 'Next', exact: true }).click()
  }
  await expect(nav.getByRole('button', { name: 'Next', exact: true })).toBeDisabled()
  await page.getByRole('combobox', { name: 'Choose a reading' }).selectOption('0')
  await page.locator('.reading-check > summary').click()
  await solve(page.getByRole('region', { name: 'Activity 1', exact: true }), readings.find(item => item.id === collection.ids[0])!.check)
  await expect(page.getByText('1 of 8 reading checks passed')).toBeVisible()
})

test('long Hadith and classical prose are discoverable and retain full word study in both reading modes', async ({ page }, testInfo) => {
  for (const kind of ['Hadith', 'Classical'] as const) {
    const reading = readings.filter(item => item.kind === kind).sort((left, right) => right.words.length - left.words.length)[0]
    expect(reading.words.length).toBeGreaterThanOrEqual(kind === 'Hadith' ? 40 : 60)
    const collection = collections.find(item => item.ids.includes(reading.id))!
    await page.goto('/#read')
    await page.getByRole('radio', { name: kind, exact: true }).check()
    await expect(page.getByRole('heading', { name: collection.title, exact: true })).toBeVisible()
    await page.getByRole('link').filter({ has: page.getByRole('heading', { name: collection.title, exact: true }) }).click()
    await page.getByRole('combobox', { name: 'Choose a reading' }).selectOption(String(collection.ids.indexOf(reading.id)))
    await expect(page.getByRole('heading', { name: reading.title, exact: true })).toBeVisible()
    await expect(page.locator('.verse')).toHaveCount(1)
    await page.getByRole('radio', { name: 'With tashkeel', exact: true }).check()
    await expect(page.locator('.connected-text')).toHaveText(reading.text)
    await page.getByRole('button', { name: 'Show meanings' }).click()
    await expect(page.locator('.reading-meaning')).toHaveText(reading.meaning)
    await noOverflow(page)
    await page.screenshot({ path: testInfo.outputPath(`long-${kind.toLowerCase()}.png`), scale: 'css', fullPage: true })
    await page.getByRole('radio', { name: 'Without tashkeel', exact: true }).check()
    await expect(page.locator('.connected-text')).toHaveText(reading.plain)
    await expect(page.locator('.reading-word')).toHaveCount(reading.words.length)
    await page.locator('.reading-word').last().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.locator('.analysis-word')).toHaveText(readingWords(reading.text).at(-1)!)
    await expect(dialog.getByText(reading.words.at(-1)!.grammar, { exact: true })).toBeVisible()
    await dialog.getByText('Sarf · Word form & root', { exact: true }).click()
    for (const part of reading.words.at(-1)!.morphology.split(/\bForm [IVX]+\b/g).filter(part => part.trim())) {
      await expect(dialog.locator('.word-form')).toContainText(part.trim())
    }
    await noOverflow(page)
    await dialog.getByRole('button', { name: 'Close word analysis' }).click()
  }
})

test('Hadith punctuation uses a supported fallback and word forms include their Arabic name and scale', async ({ page, browserName }, testInfo) => {
  await page.goto('/#read/hadith-extended')
  const word = page.locator('.reading-word').nth(1)
  await expect(word).toContainText('،')
  if (browserName === 'chromium') {
    const session = await page.context().newCDPSession(page)
    await session.send('DOM.enable')
    await session.send('CSS.enable')
    const { root } = await session.send('DOM.getDocument')
    const { nodeId } = await session.send('DOM.querySelector', { nodeId: root.nodeId, selector: '.reading-word:nth-of-type(2)' })
    const { fonts } = await session.send('CSS.getPlatformFontsForNode', { nodeId })
    expect(fonts.some(font => font.isCustomFont && font.glyphCount > 0)).toBe(true)
    expect(fonts.some(font => !font.isCustomFont && font.glyphCount > 0)).toBe(true)
    await session.detach()
  }
  await word.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).not.toContainText(/complete matn|narrator.s description/i)
  await expect(dialog).not.toContainText('Al-Nawawī')
  await dialog.getByText('Sarf · Word form & root', { exact: true }).click()
  await expect(dialog.locator('.word-form')).toContainText('Form VI')
  await expect(dialog.locator('.word-form')).toContainText('بَابُ التَّفَاعُلِ')
  await expect(dialog.locator('.word-form')).toContainText('تَفَاعَلَ')
  const lines = dialog.locator('.morphology-description > p')
  await expect(lines).toHaveCount(3)
  await expect(lines.nth(0)).toHaveText('Form VI')
  await expect(lines.nth(1)).toHaveAttribute('lang', 'ar')
  await expect(lines.nth(1)).toHaveAttribute('dir', 'rtl')
  await expect(lines.nth(2)).toContainText('imperfect')
  const positions = await lines.evaluateAll(elements => elements.map(element => {
    const { top, bottom } = element.getBoundingClientRect()
    return { top, bottom }
  }))
  expect(positions[0].bottom).toBeLessThanOrEqual(positions[1].top)
  expect(positions[1].bottom).toBeLessThanOrEqual(positions[2].top)
  await noOverflow(page)
  await page.screenshot({ path: testInfo.outputPath('arabic-form-name.png'), scale: 'css' })
  await dialog.getByRole('button', { name: 'Next word', exact: true }).click()
  await dialog.getByRole('button', { name: 'Close word analysis', exact: true }).click()
  await expect(page.locator('.reading-word').nth(2)).toBeFocused()
  await page.goto('/#read/classical-tafsir/c01')
  await page.locator('.reading-word').nth(1).click()
  const classicalWord = readings.find(reading => reading.id === 'c01')!.words[1]
  await expect(dialog.getByText(classicalWord.grammar, { exact: true })).toBeVisible()
  await expect(dialog.locator('.analysis-irab')).toHaveText(classicalWord.grammarArabic)
  await expect(dialog.locator('.analysis-irab')).toHaveAttribute('lang', 'ar')
  await expect(dialog.locator('.analysis-irab')).toHaveAttribute('dir', 'rtl')
  await expect(dialog).not.toContainText('Ibn Kathīr')
  await dialog.getByText('Sarf · Word form & root', { exact: true }).click()
  await noOverflow(page)
  await page.screenshot({ path: testInfo.outputPath('bilingual-irab.png'), scale: 'css' })
})

test('saved readings open the bookmarked passage and reading navigation survives reload and browser Back', async ({ page }) => {
  const collection = collections.find(item => item.id === 'classical-tafsir')!
  const reading = readings.find(item => item.id === collection.ids[2])!
  await page.goto('/#read/classical-tafsir')
  await page.getByRole('combobox', { name: 'Choose a reading' }).selectOption('2')
  await page.getByRole('button', { name: `Save ${reading.reference}`, exact: true }).click()
  await page.reload()
  await expect(page.getByRole('heading', { name: reading.title, exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Reading library', exact: true }).first().click()
  await page.getByRole('radio', { name: 'Saved', exact: true }).check()
  await page.getByRole('link').filter({ has: page.getByRole('heading', { name: collection.title, exact: true }) }).click()
  await expect(page.getByRole('combobox', { name: 'Choose a reading' })).toHaveValue('2')
  await page.getByRole('button', { name: 'Show meanings' }).click()
  await page.getByRole('navigation', { name: 'Reading navigation' }).getByRole('button', { name: 'Next', exact: true }).click()
  await expect(page.locator('.reading-meaning')).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('combobox', { name: 'Choose a reading' })).toHaveValue('2')
  await expect(page.getByRole('heading', { name: reading.title, exact: true })).toBeVisible()
  await noOverflow(page)
  await page.goto('/#read/classical-tafsir/not-a-passage')
  await expect(page.getByRole('heading', { name: 'Page not found', exact: true })).toBeVisible()
})

test('separate tracks retain their own sequence and a mode switch keeps the same progress', async ({ page }) => {
  await page.goto('/#settings')
  await page.getByRole('combobox', { name: 'Learning path', exact: true }).selectOption('separate')
  await page.reload()
  await expect(page.getByRole('combobox', { name: 'Learning path', exact: true })).toHaveValue('separate')
  for (const track of tracks) {
    await page.goto(`/#learn/${track.id}`)
    await expect(page.locator('.lesson-row')).toHaveCount(track.lessons.length)
    await expect(page.getByRole('navigation', { name: 'Learning track' })).toBeVisible()
    expect(await page.locator('.lesson-row').evaluateAll(rows => rows.map(row => row.getAttribute('href'))))
      .toEqual(track.lessons.map(lesson => `#lesson/${lesson.id}/learn`))
  }
  const lesson = lessons.find(item => item.id === 'n04')!
  await page.goto('/#lesson/n04/practice')
  await expect(page.getByText('Lesson 4 of 31', { exact: true })).toBeVisible()
  for (let index = 0; index < 3; index++) {
    await solve(page.getByRole('region', { name: `Activity ${index + 1}`, exact: true }), lesson.tasks[index])
    if (index < 2) await page.getByRole('button', { name: 'Next activity' }).click()
  }
  await page.getByRole('link', { name: 'Read & check', exact: false }).last().click()
  for (let index = 3; index < 5; index++) {
    await solve(page.getByRole('region', { name: `Activity ${index + 1}`, exact: true }), lesson.tasks[index])
    if (index === 3) await page.getByRole('button', { name: 'Next reading check' }).click()
  }
  await page.getByRole('button', { name: 'Complete lesson', exact: true }).click()
  await expect(page).toHaveURL(/#lesson\/n05\/learn$/)
  await page.goto('/#settings')
  await page.getByRole('combobox', { name: 'Learning path', exact: true }).selectOption('single')
  await page.goto('/#learn')
  await expect(page.locator('.lesson-row')).toHaveCount(56)
  const completed = page.locator('.lesson-row').filter({ hasText: 'Nahwu: Personal and pointing words' })
  await expect(completed).toContainText('Completed · 100% first try')
})

test('corrupt storage is preserved until explicit all-profile recovery', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('lisan-al-qari:v1', 'broken-data'))
  await page.goto('/#settings')
  await expect(page.getByRole('alert')).toContainText('could not be read')
  expect(await page.evaluate(() => localStorage.getItem('lisan-al-qari:v1'))).toBe('broken-data')
  await expect(page.getByRole('button', { name: 'Reset progress', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'Start fresh', exact: true }).click()
  await page.getByRole('button', { name: 'Confirm replacing saved data', exact: true }).click()
  await expect(page.getByRole('alert')).toHaveCount(0)
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('lisan-al-qari:v1')!).students.self.name)).toBe('My learning')
})
