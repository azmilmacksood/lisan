# Lisan Al-Qari

Learn Quranic Arabic through guided grammar lessons, practice and connected reading.

**[Open Lisan](https://lisan.alqari.no/)** · [Source code](https://github.com/azmilmacksood/lisan)

## What you can do

- Study Nahwu (grammar) and Sarf (morphology) in one learning path or separate tracks.
- Work through explanations, vowelled examples, interactive exercises and lesson-end readings.
- Read Quran, Hadith and classical Arabic passages; select words for curated English and Arabic i'rab, word forms and roots where applicable.
- Save passages, revisit mistakes, search grammar terms and adjust reading vowel marks, Arabic text size and theme.

Lisan is a study aid, not a generic Arabic parser or a substitute for teacher-led study or tafsir.

## Screenshots

| Learning path | Reading in context | Word study |
| :---: | :---: | :---: |
| <img src="app-store/raw/iphone/02-follow-a-learning-path.png" alt="Learning path with searchable Nahwu and Sarf lessons" width="240"> | <img src="app-store/raw/iphone/04-read-in-context.png" alt="Al-Ikhlas reading with vowel-mark controls and selectable Arabic words" width="240"> | <img src="app-store/raw/iphone/05-study-a-word.png" alt="Word study showing English and Arabic i'rab, root and word form" width="240"> |

Mobile browser screenshots of the app. See [store materials](app-store/README.md) for the full screenshot set and capture details.

## Quick start

Use **Node.js 22.18+ on the Node 22 line, or a newer supported LTS release**, with npm. From the repository root:

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite. On Windows, use `npm.cmd` / `npx.cmd` if PowerShell blocks the `.ps1` shims.

The app uses React, TypeScript, Vite and Tailwind CSS. Learning content and fonts are bundled; local development needs no backend, account or runtime API key.

## Development

| Command | Purpose |
| --- | --- |
| `npm test` | Unit tests and local reading-source checks |
| `npm run lint` | ESLint |
| `npm run build` | TypeScript checks and production output in `dist` |
| `npm run preview` | Serve the production build locally |
| `npm run test:e2e -- --workers=2` | Build and run Playwright desktop/mobile tests |
| `npm run sources:verify` | Compare bundled Quran verses with the live source |
| `npm run sources:verify:readings` | Optional live prose-source comparison; source sites may block automated requests |

Before browser tests, run `npx playwright install chromium webkit` (on Linux CI, add `--with-deps`). Browser tests use the production preview, not the development server; see [Playwright configuration](playwright.config.ts). Run `npx tsc --noEmit` before committing.

### Project layout

| Path | Contents |
| --- | --- |
| [`src/`](src/) | App UI, learning logic, persistence and bundled curriculum |
| [`src/data/`](src/data/) | Lessons, readings, glossary, analyses and curriculum alignment |
| [`public/`](public/) | Fonts, icons, source notice and static hosting configuration |
| [`scripts/`](scripts/) and [`e2e/`](e2e/) | Source verification, tests and build/asset tooling |
| [`android/`](android/) and [`ios/`](ios/) | Capacitor native projects |
| [`app-store/`](app-store/README.md) | Store materials and publishing documentation |

## Native builds and publishing

Run `npm run native:sync` to build and synchronize web assets, then `npx cap open android` or, on macOS, `npx cap open ios`. Native compilation needs the platform toolchain; synchronization alone does not produce an installable app.

See the [native build guide](app-store/native-build.md), [store material guide](app-store/README.md) and [submission checklist](app-store/submission-checklist.md) for platform requirements, build workflows, artwork and submission gates. Native projects and prepared store assets do not imply public store availability.

The [web workflow](.github/workflows/deploy-lisan-app.yml) validates pull requests and deploys `main` to Azure Static Web Apps. Deployment requires the Lisan site's `LISAN_AZURE_STATIC_WEB_APPS_API_TOKEN` secret and `LISAN_STATIC_WEB_APP_URL=https://lisan.alqari.no` variable. Local development does not require either.

## Privacy and content credits

Progress, bookmarks and preferences stay in this browser/device's local storage. There is no account, cloud backup, analytics or advertising. Clearing browser data removes saved progress. External source links require internet; the web app does not promise offline installation.

The [privacy](app-store/policies/privacy.html) and [support](app-store/policies/support.html) pages are publishing drafts, not hosted policies; publisher placeholders must be completed before publication.

Quran text is preserved from Quran.com API snapshots with attribution to the [Tanzil Project](https://tanzil.net); retain the [text notice and verbatim-preservation terms](public/TEXT-NOTICE.txt). Hadith passages link to Sunnah.com; classical readings cite Ibn Kathir and Ibn Khaldun. [Reading-source records](scripts/readings-extended.sources.json) document provenance. Teaching prose, exercises, English study glosses and curated analyses are original learning material, not scholarly certification.

The bundled KFGQPC Hafs font is distributed unchanged under its [font license](public/fonts/LICENSE.txt). Quranic Arabic Corpus documentation informed terminology; its dataset is not bundled.
