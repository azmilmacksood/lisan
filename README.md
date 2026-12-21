# Lisan Al-Qari

A separate, static Quranic Arabic learning app in the Bidayah Al-Qari visual family. The web name is **Lisan Al-Qari**; native launcher and manifest short names are **Lisan**. The generated Arabic icon reads **لِسَان**.

## Run and verify

Use Node 22.18+ or a newer supported release. On Windows, use `npm.cmd` / `npx.cmd` if PowerShell blocks the `.ps1` shims.

```powershell
# Run from the azmilmacksood/lisan repository root.
npm ci
npm run dev
npm test
npm run lint
npm run build
npx playwright install chromium webkit
npm run test:e2e -- --workers=2
npm run sources:verify
# Optional live prose-source comparison (some sites block automated requests):
npm run sources:verify:readings
```

`test:e2e` builds the app and runs against its production preview, not the Vite development page. Linux CI installs browser operating-system dependencies with `npx playwright install --with-deps chromium webkit`. Before every commit affecting this app, also run `npx tsc --noEmit`.

## Material and curriculum validation

| Material | Included |
|---|---:|
| Nahwu lessons | 31 |
| Sarf lessons | 25 |
| Original instructional examples | 168 |
| Original lesson-end readings | 56 |
| Lesson checks | 280 |
| Quran verses | 64 |
| Hadith selections | 24 |
| Classical passages | 12 |
| Classical Arabic lexical words | 1,035 |
| Reading collections | 17 |
| Reading checks | 100 |
| Curated lexical word-occurrence analyses | 1,792 |
| Authored Arabic iʿrāb descriptions | 1,374 distinct descriptions covering all 1,792 occurrences |

Every lesson pairs its three explanations with three examples on one scrollable Learn page, followed by three practice checks and a final passage with two checks. Each explanation is stored with its example, not in an independently indexed array. Learn and Practice always retain the supplied tashkeel; only reading passages follow the vowel-mark preference. Activity types include choosing an answer, selecting a word, Arabic recall with optional letter-bank assistance, and phrase ordering. Completion requires correcting all five checks. Completing a lesson automatically opens the next lesson; the end of the course opens the reading library. First-try scores and review reminders retain mistakes/assistance rather than treating retries as first-try success.

Settings offers **Single path** (the default) or **Separate Nahwu and Sarf tracks**. The single path interleaves the subjects across six ordered stages, from word classes and roots through sentence construction, verb forms, detailed constructions and both analysis capstones. Separate mode keeps the traditional subject-specific order. Switching modes retains completed checks, scores and bookmarks. All lesson titles have a Nahwu/Sarf prefix and a short vowelled Arabic topic name in brackets.

The topic inventory and sequence were compared with:

- [Darul Fath's published al-Ajurrumiyyah / Matn Bina al-Afal syllabus](https://darulfath.deandesk.com/pages/intermediate-arabic-program-curriculum): parts of speech, inflection, active/passive subjects, nominal governors, followers, accusatives, genitives, conjugation, derived forms, and weak verbs.
- [SeekersGuidance's Ajurrumiyyah and Matn al-Izzi outcomes](https://academy.seekersguidance.org/course/index.php?categoryid=24&lang=en): a second comparison for traditional grammar, triliteral/quadriliteral forms, conjugation, weak families, and derived nouns.

The comparison exposed gaps in the initial 40-lesson draft. Sixteen dedicated lessons were added, including secondary signs, the five nouns/diptotes, deputy subject, two-object verbs, badal, further accusatives, all six conventional Form I vowel pairs, derived conjugation, weak-family transformations, quadriliterals, and quality/elative recognition. Prerequisites were placed before dependent lessons rather than appending all additions at the end.

The release review then examined every item in all 56 lessons: titles/goals, 168 example explanations and their Arabic/English/notes, cautions, 56 final readings and all 280 prompts, alternatives, keys and feedback. [The per-lesson audit ledger](release/lesson-review.json) records each outcome. Corrections in 26 lessons address untaught terminology, ambiguous agreement choices, missing prerequisite explanations, lexical clarity, suffix segmentation and Arabic form-family labels. This was an editorial review, not merely an automated inventory check.

`src/data/alignment.ts` records the topic-to-lesson map and prerequisite edges; tests reject missing lesson mappings and backward prerequisites in the single path. Curriculum/build commentary stays in this documentation rather than interrupting the learner interface.

This is **documented topic/sequence alignment**, not institutional endorsement, a scholarly certification, or proof of mastery. It is not a full reproduction of any classical textbook. All teaching prose and exercises are original. Further study is required for broad vocabulary, the full number system, exhaustive weak/doubly weak paradigms, detailed ilal/ibdal, advanced derivation and government, rhetoric, listening, and free writing. Representative short checks are not equivalent to teacher-assessed unseen reading.

## Readings, tashkeel and sources

The library contains eleven complete short surahs (1, 94, 97, 102, 103, 107, 108, 110, 112, 113, 114), Al-Alaq 96:1-5, 24 selected Hadith units, and 12 classical prose passages. Five passages are from Ibn Kathir's Tafsir al-Fatiha; seven are from Ibn Khaldun's Muqaddimah on learning and language. The classical selection totals 1,035 words; individual passages contain 50–142 words. Eight sustained Hadith selections add 396 words: seven contain 40–64 words, while the complete matn of Nawawi 23 is preserved at 37 rather than padded. Every lexical occurrence is selectable, with occurrence-specific irab and morphology; standalone Quran pause signs remain visible but are not assigned word indices.

- Quran strings are unchanged snapshots of Quran.com API v4 `text_uthmani` and separately supplied `text_imlaei_simple`. The plain Quran view is **not** produced by modifying the vowelled source. `sources:verify` re-fetches all 64 verses in both fields and compares complete strings.
- Hadith excerpts link to the full Arabic narration on Sunnah.com: Bukhari 1, 10, 13, 69, 2989, 5027, 6013, 6018, 6116, 6168; Muslim 55a, 223, 2699a, 2564c. Some narrations supply more than one selected unit. The unvowelled Hadith view is a study rendering.
- The eight longer selections use Nawawi's Forty Hadith 6, 19, 23, 24, 26, 35, 36 and 37, with their underlying collection references retained. Classical sources are the KSU Ibn Kathir text and Shamela's Ibn Khaldun text. `scripts/readings-extended.sources.json` retains Arabic snapshots, exact locations, added teaching-vowel provenance and textual variants. No modern English translations are copied.
- `npm test` checks all 20 new passages against their source-letter snapshots, validates both vowel modes and every lexical index, and enforces the classical depth floor. The 17 linked pages were retrieved and inspected during authoring. The optional live Node verifier is currently blocked by HTTP 403 at the first Sunnah.com URL; that run does not establish the availability of later URLs. The ordinary local checks are reproducible without network access.
- c09 retains the main source's المكان, vocalized الْمَكَانِ, rather than substituting the footnote variant الملكات. Its chosen vocalization of طرق توصل وتنهض is recorded in the source snapshot. Added classical teaching vowels are not claimed to be a critical edition.
- Analysis shows the original vowelled word once at the top. Irab is exposed first; root and the curated word-form explanation expand on demand, without repeating a dictionary headword. Fixed particles/pronouns are not assigned invented triliteral roots. Important alternative parses and lexical cautions are documented.
- Every occurrence has both the original English grammatical explanation and an authored Arabic iʿrāb. `src/data/irab-arabic.ts` translates the 1,374 distinct curated descriptions; it is not a word analyzer or runtime translator. The shared analysis factory rejects missing Arabic entries, and tests enforce complete coverage without English fallback.
- English glosses are original short learning aids. Instructional examples and the 56 lesson-end passages are original compositions, not Quran/Hadith quotations. No build/provenance disclaimers are repeated under examples or narrations.
- Quran attribution and verbatim-preservation terms are in `public/TEXT-NOTICE.txt`; [Tanzil's terms](https://tanzil.net/docs/text_license) are linked in the app.
- The unchanged KFGQPC Hafs font and its license are reused from Bidayah. `public/fonts/LICENSE.txt` records the source and terms.
- The [Quranic Arabic Corpus documentation](https://corpus.quran.com/documentation/) was a terminology reference; **its dataset is not bundled or relabeled under a different license**. Analyses are curated teaching content, not a generic parser or a replacement for tafsir.

## Desktop/mobile UX reassessment

The Bidayah comparison covered its header, stone/emerald palette, Arabic typeface, bounded reading space, next/back rhythm, help disclosure, modal/sheet behaviour, touch targets, and safe-area handling. Lisan keeps separate Learn/Read/Review navigation because its grammar curriculum and connected library need more structure than Bidayah's single-word reader.

| Finding in the first draft | Applied correction |
|---|---|
| Home's stray title below Start Learning had no clear purpose and could point at a merely browsed future topic | Explicit next-lesson card places its title and position before the action; browsing ahead without attempting checks does not change the starting point |
| Isolating explanations from examples made the rule harder to follow | Each explanation and its example stay together on the same naturally scrollable Learn page |
| Independently stored explanations and examples could be paired with the wrong concept | Each example owns its explanation in the lesson data; all 56 lessons are reviewed for concept-by-concept progression |
| Gender and number examples changed multiple variables at once | Parallel male/female pairs progress from singular to dual to plural; controlled contrasts are reviewed throughout the course |
| Some questions supplied the answer or tested copying | All 280 lesson checks reviewed; recall prompts now require a transformation or inference, including making كِتَابٌ definite without supplying الْكِتَابُ |
| English-only grammatical terminology hindered Arabic recognition | Context-specific Arabic terms accompany grammatical names in questions and choices, distinguishing a verbal subject from a nominal topic or passive deputy |
| Three activities appeared on one page | One activity at a time, next/back controls, saved corrected checks, explicit final completion |
| Two final checks appeared together | One reading check at a time while the passage remains available |
| Repeated activity labels and completion choices interrupted learning | Removed redundant labels/counters and duplicate success badges; completion automatically advances and lesson navigation is centered |
| Arabic answer choices used the system font | Shared Arabic font class on choices and Arabic-only font coverage in the global font stack keep Arabic consistent without changing English typography |
| The Quran font substituted missing-glyph circles for Arabic punctuation | Restrict its Unicode range to Arabic letters and marks; punctuation uses a supported system fallback while source text is unchanged |
| Roman-numbered forms were not enough to recognize an Arabic verb family | Word study places the English label, Arabic family/ف ع ل scale, and English explanation on separate lines; Form I shows all three basic past-vowel patterns rather than implying a single one |
| Word-study headers repeated source descriptions | Remove source/position prose from the word-study panel; citations remain on the passage and its source link |
| Inline Arabic was too small inside English lesson prose and analysis | Shared RTL Arabic runs with readable relative sizing, including the larger-text preference, without changing source text |
| Saved collections reopened the first unchecked passage rather than the bookmark | Saved links target their actual passage; reading navigation uses passage URLs, retaining the selected reading on reload and browser Back |
| Arabic lesson names split awkwardly across lines and search hints were truncated | Isolate the complete Arabic title as an inline block; widen desktop search fields and give lesson search a full mobile row |
| Closing word study after Next word returned focus to the original word | Restore focus and reading position to the word most recently analyzed, including keyboard navigation |
| Iʿrāb explanations were English-only | Show the authored Arabic analysis beneath English, with explicit RTL/language markup and larger-text support for every word |
| Generic disclaimers cluttered examples, Hadith and word study | Removed; build/curriculum documentation stays here, attribution is collapsed in Settings, and the in-app Guide is only a searchable grammar glossary |
| Teacher/account controls were unnecessary for this app | Removed all teacher/student UI; retain ordinary local progress and safely read existing stored data |
| Eight Hadith on one screen and a large quiz interrupted reading | One narration/passage per page, Previous/Next and a jump selector; comprehension checks expand on demand |
| Green-tinted dark theme and large word-study panel differed from Bidayah | Bidayah stone tokens/font, fixed compact dialog header, mobile bottom sheet, progressive morphology detail |
| Mobile dialog focus differed between Chromium and WebKit | Explicit initial focus, focus return to the touched word, native Escape handling |
| Mobile actions risked sitting behind bottom navigation | Natural lesson scrolling and safe bottom spacing; browser checks assert the Practice action stays above the navigation at 320px |
| Generic book/English launcher artwork did not match the sibling app | Generated Arabic Lisan artwork using Bidayah's icon as a visual reference; rebuilt every platform size |

Browser coverage includes desktop Chromium (1440px), narrow mobile Chromium (360px), iPhone-size WebKit (390px), 320px width and short landscape viewports, light/dark/large Arabic, keyboard focus, tashkeel mappings in every collection, both learning modes, local progress/reset, corrupt-data recovery, and WCAG A/AA automated checks on principal routes. A desktop traversal completes every lesson through all 280 actual checks and verifies each automatic next-lesson transition. Automated checks supplement rather than replace visual review or testing on physical phones.

The final visual reassessment inspected 27 page/viewport combinations at 1440px, 390px and 320px. Final regression verification passed 55 functional browser cases and six accessibility groups across desktop, mobile and WebKit; two duplicate full-course traversals are intentionally skipped outside desktop. Accessibility routes are split into learning and reading/preferences groups, preserving every assertion while avoiding one cumulative WebKit timeout. All 11 unit tests, local prose-source validation, lint, production build and TypeScript checks passed.

## Local data and architecture

No backend, runtime API key, account service, analytics, ads, or student-data upload. Lesson and reading data and the Arabic font are bundled. External source links require internet; no web service-worker offline-install guarantee is made.

Completed lessons, first-try scores, partial checks, review, reading checks, bookmarks and preferences are stored on this device under `lisan-al-qari:v1`. There are no teacher settings, student selectors, names to enter or login. Clearing browser data loses progress; the app has no cloud backup.

The early profile-based storage format remains readable for compatibility: the previously active progress is used, and inactive legacy records are preserved during ordinary updates/reset. No hidden profile is automatically erased when removing the UI. Invalid stored data is preserved until explicit all-data recovery; ordinary reset cannot silently overwrite it. Storage failures are logged and surfaced.

Data lives in `src/data/`; grading/progress in `src/lib/learning.ts`; profile parsing in `src/lib/students.ts`; persistence in `src/hooks/useLearning.ts`. Hash routes do not need a routing server. Existing apps share no runtime code with Lisan.

## Native projects and artwork

```powershell
npm run native:sync
npx cap open android
# On macOS:
npx cap open ios
```

The Android application ID is `no.alqari.lisan`, matching the existing Play Console app. The iOS bundle ID remains `com.alqari.lisan`. Capacitor's shared scaffold `appId` and the Android Java namespace remain `com.alqari.lisan`; Android's installed package is set independently by Gradle `applicationId`. Native display names are `Lisan`. `assets/lisan-icon.png` is the generated master; `scripts/native-assets.mjs` produces web/maskable icons, Android normal/round/adaptive launcher assets, iOS 1024px artwork, and all scaffold splash sizes. The master contains Arabic lettering, not an English book logo.

The Android GitHub workflow offers development (installable debug APK) and release (signed AAB) modes, matching Mushaf's shared Al-Qari signing setup. Lisan-specific version tags also build release bundles. Separate iOS workflows compile an unsigned simulator app or a signed App Store IPA. [The native build guide](app-store/native-build.md) lists dispatch commands, artifacts and installation scope. Capacitor synchronization alone does not compile native binaries; Android bundles are not automatically uploaded to Google Play.

The separate `release-lisan-ios.yml` workflow validates the Lisan-only App Store profile against the shared publisher certificate, exports a signed device IPA and optionally uploads it to App Store Connect. It runs only by manual dispatch on `main`; Apple processing, review and public release remain separate.

## Store material

[`app-store/`](app-store/README.md) contains the Bidayah-style publishing pack: 36 screenshot compositions across six phone/tablet sizes, 24 unframed alternatives, two desktop review captures, Apple/Play icons, a feature graphic, listing exports and privacy/support drafts. Captures use the final production web bundle; they are not installed-native-device certification. Native signing and publisher-owned policy/contact details remain submission requirements.

Use `npm run store:assets` with `LISAN_PREVIEW_URL` pointing to a local production preview, and `npm run store:check` for read-only dimensions/hash/copy/provenance validation. The checker refuses development captures. No generated screenshot invents progress, results or reviews.

## Separate Azure publication

**Live:** https://lisan.alqari.no

The Azure origin remains https://calm-island-08c5bdb03.8.azurestaticapps.net.
The public subdomain uses a CNAME to that origin and an Azure Static Web Apps
custom-domain binding with managed HTTPS. DNS alone is not sufficient: the
hostname must also be bound to the `lisan-alqari` Azure site.

The initial shell deployment on 21 December 2026 provisioned the separate `rg-lisan-alqari` resource group and `lisan-alqari` **Free** Static Web App. HTTP 200 and `data-app="lisan-al-qari"` were verified before using this URL. No other application's deployment token was reused.

For an authorized initial deployment or recovery:

1. Install Azure CLI and sign in locally with `az login`. Confirm the intended subscription using `az account list --output table`. Do not paste credentials or deployment tokens into chat.
2. From this app directory, run the guarded script with the actual intended subscription ID:

   ```powershell
   .\scripts\deploy-azure.ps1 -SubscriptionId '<subscription-guid>'
   ```

   The script checks/builds the app, targets only the separate `rg-lisan-alqari` group and `lisan-alqari` site, uses the **Free** SKU, and refuses pre-existing unrelated resources or ownership/plan mismatches. Every Azure command carries the requested subscription; it does not switch a shared CLI's active subscription. It uploads `dist` without printing the deployment token and reports a URL only after checking HTTP 200 and `data-app="lisan-al-qari"`. Provisioning can leave the separate resource group/site behind if a later step fails; inspect Azure before retrying an uncertain upload.
3. Configure the GitHub Actions secret from **that Lisan site's** deployment token. The following PowerShell passes it directly to `gh` without displaying it:

   ```powershell
   $subscription = '<subscription-guid>'
   $token = az staticwebapp secrets list --subscription $subscription `
       --name lisan-alqari --resource-group rg-lisan-alqari `
       --query properties.apiKey --output tsv
   if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($token)) {
       throw 'Could not obtain the Lisan token. No GitHub secret was changed.'
   }
   try {
       $token.Trim() | gh secret set LISAN_AZURE_STATIC_WEB_APPS_API_TOKEN --repo azmilmacksood/lisan
       if ($LASTEXITCODE -ne 0) { throw 'Could not save the Lisan deployment secret.' }
   } finally { $token = $null }
   ```

4. Configure repository variable `LISAN_STATIC_WEB_APP_URL=https://lisan.alqari.no`. This and the Lisan-only deployment secret belong in `azmilmacksood/lisan`, which publishes the existing Azure site without changing its hostname or resource group.

5. `.github/workflows/deploy-lisan-app.yml` builds/tests Lisan changes and publishes only from `main` using pinned SWA CLI 2.1.0, the version verified in the initial shell upload. PRs validate without deployment. A manual run is also supported. The workflow checks the configured public URL for the Lisan marker; it does not provision resources, alter other apps or change DNS.

All app files and commands now live at this repository's root. Web pushes and
pull requests are validated without the former monorepo path filter.
Native publishing uses repository variable `NATIVE_BUILD_NUMBER_OFFSET=1000`
plus each native workflow's `github.run_number`; never lower the offset or
reset numbering below a published build. Migration retains marketing version
`1.0.1`, Android package `no.alqari.lisan`, and iOS bundle `com.alqari.lisan`.
For migration verification, dispatch web deployment on `main`, Android with
`build_type=release`, and iOS release with `upload_to_testflight=false`.
No new version tag or store upload is required.

Deployment still requires a valid authorized subscription/token. Store submission is separate from this verified web publication.
