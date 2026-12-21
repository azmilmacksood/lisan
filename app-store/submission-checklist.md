# Lisan Al-Qari — publication checklist

## Material ready, release not yet certified

- [x] Canonical English listing plus per-console text exports.
- [x] Six genuine browser-rendered UI scenes at six device dimensions.
- [x] Opaque store images, icons, Play feature graphic, gallery and manifest.
- [x] Copy limits, output dimensions/bytes and navigation checked by generator.
- [x] Native identities: Android `no.alqari.lisan`, iOS `com.alqari.lisan`; launcher name `Lisan`.
- [ ] Rebuild and regenerate captures after final source review/integration.
- [ ] Compare against actual installed native builds and replace captures if needed.
- [ ] No store upload, signing, approval or published availability claimed.

## Publisher identity and legal gates

- [ ] Confirm legal operator, seller/copyright identity and rights to Lisan art.
- [ ] Supply a monitored support email and relevant postal/contact details.
- [ ] Review/replace every `PUBLISHER_...` placeholder in policy/support drafts.
- [ ] Host reviewed policy/support files at stable public HTTPS URLs; test unauthenticated
  access on mobile and give these URLs to both consoles. Do not use localhost,
  a guessed Lisan domain, or another app's app-specific policy.
- [ ] Ensure policy access from the final app satisfies each store's requirements.
  This package does not add policy links to runtime components.
- [ ] Confirm price, regions, category, age rating and target audience.
- [ ] Complete Apple/Google developer verification, agreements and review contacts.
- [ ] Review Families/Kids requirements if the publisher chooses child targeting.

## Privacy and data declarations

The inspected source uses localStorage key `lisan-al-qari:v1` for the learning
state. The classroom-shaped internal schema can hold learner names, but the
inspected UI exposes a single “My learning” profile, not a classroom account
service. Do not advertise teacher dashboards, student analytics or syncing.

| Data / service | Observed behavior | Publisher check |
|---|---|---|
| Lesson completion, answers/review, reading checks | Local device state | Confirm release storage and backup behavior |
| Saved reading IDs, appearance/path preferences | Local device state | Verify reset and loss-of-storage messaging |
| Accounts, ads, analytics SDK, microphone, runtime AI | Not present in inspected app | Audit final dependencies/native binary |
| External Quran/Hadith/classical reference links | User opens third-party source | Explain third-party privacy/network requests |
| Website hosting | Requests can reveal IP/device/request information to host | Confirm host logs, retention and operator access |
| Support email | Information user sends voluntarily | Publisher must set retention/access practice |
| OS backup/restore | Platform-controlled, not an app sync service | Inspect Android/iOS configuration and declarations |

- [ ] Complete Apple App Privacy and Google Data Safety from the final build and
  current store definitions, not the screenshot package or Bidayah's forms.
- [ ] Confirm whether required-reason API/privacy manifests cover all SDK usage.
- [ ] Decide and document retention/contact details for support and hosting.
- [ ] Test Settings → Reset progress → Cancel and Confirm reset, then relaunch.
  Corrupted/unavailable storage recovery is a separate native test.

## Quran, references and rights

- [ ] Keep source-supplied Quran text unchanged; never retouch Arabic in screenshots.
- [ ] Retain Tanzil attribution, CC BY 3.0 notice/conditions and link to updates.
  Source notice: `../public/TEXT-NOTICE.txt`; terms:
  <https://tanzil.net/docs/text_license>.
- [ ] Review the final reading/source inventory and scholarly notes with qualified
  reviewers. Prepared grammatical analyses may have pedagogical alternatives;
  no automated accuracy or guaranteed learning claims should be added.
- [ ] Preserve individual Hadith/classical references and distinguish complete
  texts, excerpts, original examples, glosses and explanations. Review source
  rights before publication; a citation is not by itself permission.
- [ ] Preserve the actual bundled font licence at `../public/fonts/LICENSE.txt`.
  The source text notice's historical font-name wording is not a substitute
  for reviewing the font file and its licence.
- [ ] Ensure Quran screenshots are handled respectfully in every crop/localization.
  This package never raster-edits or rewrites scripture inside app captures.

## Native QA and delivery

- [ ] Follow `native-build.md`; check effective platform minimums and current
  Apple SDK/Google target API rules. Native build versions start at 1.0 (1).
- [ ] Configure release signing with authorized publisher-owned credentials.
- [ ] Build/install on iPhone, iPad and representative Android phones/tablets.
- [ ] Check Arabic diacritics/font loading, RTL words, light/dark, large text,
  landscape/rotation, notch/home indicators, keyboard, navigation and back behavior.
- [ ] Open/close/scroll Word study, expand Sarf and follow previous/next words;
  source links must open correctly without losing the reading state.
- [ ] Complete actual lesson activities and reading checks; relaunch to verify
  progress/saved readings/review; exercise reset cancellation and storage failure.
- [ ] Verify native startup, web assets, source/licence links and public policy links.
- [ ] Compare native UI against the screenshots and re-capture in native tools when
  appropriate. Browser previews are not physical-device testing or safe-area proof.
- [ ] Complete closed/internal testing or TestFlight, plus any account-specific
  production-access requirements. Do not infer publication eligibility.
- [ ] Submit signed AAB/archive only after owner review; capture store validation
  results. There is no upload/approval in this package.

## Official publication references

Requirements were checked 21 December 2026 and can change:

- <https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/>
- <https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/>
- <https://developer.apple.com/app-store/review/guidelines/>
- <https://developer.apple.com/app-store/app-privacy-details/>
- <https://support.google.com/googleplay/android-developer/answer/9866151?hl=en>
- <https://support.google.com/googleplay/android-developer/answer/9859152?hl=en>
- <https://support.google.com/googleplay/android-developer/answer/10787469?hl=en>
- <https://support.google.com/googleplay/android-developer/answer/14151465?hl=en>
