# App Store Connect — English field map

Use the `.txt` files verbatim after publisher/content review. They are generated
from `../listing.json`; do not maintain a divergent description here.

| Console field | File | Checked limit |
|---|---|---|
| Name | `app-name.txt` | 30 characters |
| Subtitle | `subtitle.txt` | 30 |
| Promotional text | `promotional-text.txt` | 170 |
| Keywords | `keywords.txt` | 100, comma separated |
| Description | `description.txt` | 4000 |
| What's New | `whats-new.txt` | 500, conservative shared release-note limit |
| App Review notes | `review-notes.txt` | 4000, conservative |

Suggested primary category: Education. Publisher chooses availability, price,
age rating, content-rights declarations and any secondary category.
The app is not automatically suitable for a Kids category merely because
its content is educational; do not select one without the required review.
No purchase or login flow is present in the inspected release.

Bundle ID: `com.alqari.lisan`. Native display name: `Lisan`.
The marketing version and package.json are `1.0.1`. Release CI supplies an
increasing workflow run number as the build number. Align the console with
the actual signed archive; verify the run and Apple upload result rather
than inferring delivery from this metadata.

Use `screenshots/iphone/` and `screenshots/ipad/` for the current required
slots; `screenshots/iphone-large/` is optional additional coverage.
`icon-1024.png` is a reference; App Store Connect obtains the icon from
the native archive. Browser-rendered capture provenance is in `../README.md`.
No preview video is supplied; do not substitute a slideshow claiming playback.

Publisher-owned fields still required:

- Public HTTPS support URL and privacy policy URL after policy review/hosting.
- Legal seller/operator and copyright line with confirmed rights.
- App Review name, telephone and monitored email (private console fields).
- Team, explicit App ID/profile, agreements, tax and banking where applicable.
- App Privacy answers checked against the signed app, OS backups, all SDKs
  and hosting. Local-only study data is not automatically data “collected”
  by the developer under Apple's definitions; verify before selecting
  “Data Not Collected.” Support emails and third-party sites need separate care.
- Required privacy manifests/reason declarations for the release's SDKs and
  APIs, export-compliance answers based on the actual binary, and current SDK
  submission requirements. These were not certified by asset generation.

The review notes supply a real navigation walkthrough and no demo credentials.
Do not upload until actual native phone and iPad rendering, Arabic marks,
rotation, modal scrolling and safe areas have been checked.
