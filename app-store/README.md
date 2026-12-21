# Lisan Al-Qari — release-material package

Prepared 21 December 2026. **Copy and artwork are prepared, not store-approved.
Native build/delivery results are tracked separately in Actions; these
browser captures do not establish installed-device testing.**

Open `index.html` for the gallery; `contact-sheet.jpg` is a review overview,
not an upload asset. `listing.json` is the canonical English listing, with
individual console fields exported under `apple/` and `google-play/`.

## Upload artwork

Each screenshot folder contains six numbered scenes: home, learning path,
practice, connected reading, curated word study, and reading preferences.

| Console slot | `screenshots/` folder | Pixels |
|---|---|---|
| Apple iPhone Dynamic Island, medium | `iphone/` | 1206 × 2622 |
| Apple iPhone Dynamic Island, large | `iphone-large/` | 1320 × 2868 |
| Apple iPad 13-inch | `ipad/` | 2064 × 2752 |
| Google Play phone | `android-phone/` | 1080 × 1920 |
| Google Play 7-inch tablet | `android-tablet-7/` | 1296 × 2304 |
| Google Play 10-inch tablet | `android-tablet/` | 1620 × 2880 |

Apple and phone compositions follow Bidayah's green branded-caption and
full-screen framing conventions. All UI is from the actual running Lisan
app, not drawn mock screens. The Android tablet sets deliberately differ
from the older Bidayah dimensions: they are 9:16 **unframed UI only**, in
line with Google's current large-screen guidance against additional text.
Use the slot labels actually offered by your console.

- Google Play icon: `google-play/icon-512.png`, 512 × 512, full-square RGBA,
  fully opaque, under 1024 KB. Do not add a store badge or rounded-corner mask.
- Google Play feature graphic: `google-play/feature-graphic.png`,
  1024 × 500, RGB. Suggested alt text: “Lisan Al-Qari: Quranic Arabic
  grammar and word study, with 56 lessons and 100 curated readings.”
- Apple icon reference: `apple/icon-1024.png`, 1024 × 1024, RGB.
  The uploaded native build supplies the actual AppIcon catalog.
- All screenshot PNGs are opaque RGB and under 8 MB.
- Unframed Apple/phone alternatives: `raw/<device>/`. Choose raw **or**
  branded per scene, not both. Android tablet originals are already in
  `screenshots/` and are not redundantly copied.
- `review/`: two 1440 × 1000 desktop captures, for composition review only.
  Do not upload these to an iOS/Android screenshot slot.

## Capture provenance and review

These are **Playwright Chromium browser-rendered local-app captures**,
not captures of installed Capacitor apps, simulator testing,
physical devices, or native safe-area certification. The generator uses the
existing local preview; it does not build, sync native projects or write
`dist`. The manifest records source URL, timestamp, loaded JavaScript
hashes, detected server type, output sizes/hashes and copy lengths.
The final 21 December capture uses the audited production bundle served
on port 4181. Its authoritative provenance is `manifest.json`. Regeneration records
`captureEnvironment.mode`, its exact script-path evidence and a matching
`previewMode` description. Hashed `/assets/*-<hash>.js` without Vite/source
markers is classified `production-bundle`; development markers take
precedence, and unknown formats remain `unverified`. This identifies
production-style served assets, not the server's command line or native QA.

Every scene starts with fresh, isolated storage. Nothing is written to the
user's live browser profile. No completion, learner results, downloads or
reviews are fabricated. Word study opens the real Quran 112:4 word
`كُفُوًا`, expands Sarf and brings word navigation into view. Long course
lists and connected passages naturally continue below the viewport; these
are viewport captures, not claims that all content fits one screen.

Visual review covered the six-device contact sheet, phone word-study
composition, tablet Quran rendering, desktop home/reading and the feature
graphic. Arabic marks must be checked again against the signed builds.
The generator checks horizontal overflow, visible navigation (or modal
close/word navigation), page errors, opaque output and listing limits.
Replace previews with native screenshots if the installed UI differs or
review requires it. Do not use the screenshot set as native QA evidence.

## Reproduce

From the repository root, with its existing Playwright Chromium and sharp dependencies:

```powershell
# Read-only validation of the existing package: no preview, browser or network.
node scripts\generate-store-assets.mjs --check

# After the parent builds final source, start its production preview separately:
npm run preview -- --port 4181 --strictPort
# In a second shell, from the repository root:
$env:LISAN_PREVIEW_URL = 'http://127.0.0.1:4181'
node scripts\generate-store-assets.mjs --require-production
# Require production provenance as well as saved-artifact integrity:
node scripts\generate-store-assets.mjs --check --require-production

# Focused build-mode classifier tests:
node --test scripts\store-preview.test.mjs
```

`LISAN_PREVIEW_URL` is the only target-selection environment variable; there
is no `--port`/`--url` generator flag. It must be a local HTTP(S) origin with
no path, query, credentials or hash. Default: `http://127.0.0.1:4180`.
`--help` lists the options. `--require-production` refuses development or
unverified servers in preflight **before writing generated copy or images**.
It can be combined with `--check` to reject non-production saved captures.
The final release pack passes both `--check` and `--check --require-production`.

`--check` validates all 66 saved images' dimensions, format, alpha/opacity,
byte limits and manifest hashes, all 11 text exports against canonical
listing copy, copy field lengths, exact image inventory, 38 gallery entries,
and any recorded build-mode evidence. It does not recapture or fetch the
current server, certify native behavior, or clear publisher placeholders.

The script deliberately refuses non-local origins. If Chromium is missing,
install it using the project's existing Playwright tooling; no new package
dependencies are required. The initial capture used port 4180. Regenerate
after the release web build is finalized so all imagery reflects that build.

## Copy, policies and ownership

- `apple/metadata.md` and `google-play/metadata.md`: console field maps.
- `submission-checklist.md`: publication, privacy, rights and QA gates.
- `policies/privacy.html` and `policies/support.html`: static hosting drafts.
  These contain conspicuous publisher/contact placeholders and **must not
  be published unchanged**. They have not been hosted or wired into the app.
- `native-build.md`: Capacitor identity verification, development/signed Android builds and signed App Store delivery.

The publisher must supply the legal operator name, monitored contact address,
copyright owner, public HTTPS privacy/support URLs, and store account/team
identity. Do not copy Bidayah's credentials, policy URLs or support identity
without authorization. No policy claim covers unrelated Al-Qari apps.

### Exact publisher placeholders and public URL fields

Replace these literal tokens in `policies/privacy.html` and/or
`policies/support.html` before publishing:

| Token | Required owner decision |
|---|---|
| `PUBLISHER_LEGAL_NAME` | App operator's legal identity |
| `PUBLISHER_CONTACT_EMAIL` | Monitored privacy/support address |
| `PUBLISHER_EFFECTIVE_DATE` | Reviewed policy's effective date |
| `PUBLISHER_HOSTING_AND_LOG_RETENTION` | Actual host, operator log access and retention |
| `PUBLISHER_SUPPORT_RETENTION` | Support access, retention and deletion practices |
| `PUBLISHER_LEGAL_RIGHTS_AND_ADDRESS` | Applicable legal-rights text and operator contact/address |
| `PUBLISHER_SUPPORT_EXPECTATIONS` | Approved support response expectations |

Additionally supply the **Privacy Policy URL** in both stores and Apple's
**Support URL** after hosting these reviewed files at stable public HTTPS
addresses. Google Play also requires a public developer support email;
complete its website field if used. Those console URLs are not yet literal
tokens in the files: no live Lisan policy/support URLs have been invented.
Keep `privacy.html` and `support.html` together or update their relative links.
Remove draft banners and `noindex` only after review, and ensure the final
app's policy access meets each store's requirements. Store account/team,
review-contact and copyright fields are still publisher-owned.

## Official requirements checked

Checked 21 December 2026; recheck before release:

- [Apple screenshot specification](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/):
  1–10 screenshots per display size, no alpha/transparency; current required
  sets are iPhone Dynamic Island medium and iPad 13-inch when iPad is supported.
- [Apple version metadata](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/):
  description 4000, promotional text 170, keywords 100 characters.
- [Google preview assets](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en):
  icon 512 square, feature graphic 1024 × 500, 2–8 phone screenshots,
  4 or more large-screen screenshots; current tablet guidance uses 9:16
  portrait or 16:9 landscape without added caption text.
- [Google app setup](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en):
  app name 30, short description 80, full description 4000 characters.

Six screenshots per device satisfy the current counts. The optional Apple
large-iPhone set is included; no foldable, watch, TV or Mac support is claimed.
