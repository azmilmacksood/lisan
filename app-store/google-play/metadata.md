# Play Console — English field map

| Console field | File | Checked limit |
|---|---|---|
| App name | `app-name.txt` | 30 characters |
| Short description | `short-description.txt` | 80 |
| Full description | `full-description.txt` | 4000 |
| Release notes | `release-notes.txt` | 500 per language |

Canonical source: `../listing.json`. Category suggestion: Education; app,
not game. Package name: `no.alqari.lisan`. Native launcher name: `Lisan`.
The versionName is `1.0.1`; release CI supplies the validated repository
`NATIVE_BUILD_NUMBER_OFFSET` plus workflow run number as versionCode.
Verify both values in the final signed bundle and
keep versionCode above every version previously uploaded to Play Console.

Upload `icon-512.png`, `feature-graphic.png`, and six ordered screenshots
from each matching `../screenshots/android-*` folder. Tablet files are
unframed app UI at 9:16, following current large-screen guidance. Phone
images have branded captions; unframed alternatives are in `../raw/`.
Do not upload both forms of the same scene.

Suggested feature-graphic alt text (under 140 characters):
“Lisan Al-Qari: Quranic Arabic grammar and word study, with 56 lessons and
100 curated readings.” Describe screenshots by their actual scenes:
home/next lesson, learning path, grammar activity, connected Quran passage,
curated word study, dark reading preferences.

Publisher must finish:

- Developer identity/verification and monitored public support email.
- Reviewed, public HTTPS privacy policy and support URLs; no guessed domain.
- Target audience, age/content rating and content-rights declarations.
  Review Families policy before targeting children. No age rating is
  inferred from educational subject matter.
- Data Safety declarations from the actual signed app and all SDKs.
  The inspected app stores study progress/preferences locally and includes
  no runtime analytics, ads, login or AI service. Local storage is not
  automatically developer collection; assess OS backup, hosting and any
  subsequently added service. Do not copy another app's Data Safety form.
- Ads declaration consistent with the final binary; inspected version has
  no ads. App access is unrestricted and needs no credentials.
- Price, regions, developer agreements and current testing/account gates.
  Some newer personal accounts need a closed test before production access;
  follow the current console requirements, not a guessed tester count.
- Play App Signing, protected upload key, release AAB, current target API
  and supported-device checks. Do not submit a debug APK as a release.

No signing key, service account, Play upload, production-access request or
store availability was created by this package.
