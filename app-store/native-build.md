# Capacitor release handoff — Lisan

The app has real Capacitor Android and iOS projects. Separate manual GitHub
Actions routes now compile them using hosted native toolchains, following
Bidayah's checkout/setup, web-build/sync, native-package verification and
14-day artifact conventions. **Adding these workflows is not evidence that
a run has succeeded.** Check the dispatched run and its actual artifacts.

The unsigned build routes below use no publisher signing secrets or Apple
account. The separate signed iOS route is documented later in this guide.
No new build infrastructure is provisioned. CI compiles its own
checkout using hosted native toolchains; local Capacitor synchronization
only refreshes the bundled web assets and artwork.

| Setting | Verified value / source |
|---|---|
| Capacitor ID / native name | `com.alqari.lisan` / `Lisan` in `capacitor.config.ts` |
| Web assets | `dist`, no remote `server.url` configured |
| Android | `android/app/build.gradle`: namespace and applicationId `com.alqari.lisan` |
| Android resources | `app_name`, activity title `Lisan`; package/scheme `com.alqari.lisan` |
| iOS | Xcode Debug and Release PRODUCT_BUNDLE_IDENTIFIER `com.alqari.lisan` |
| iOS display/name | `Info.plist`: `Lisan` |
| Device families | iPhone and iPad (`1,2`) |
| Versions | Native marketing/versionName `1.0`, build/versionCode `1` |
| Android baseline | min SDK 24; compile/target SDK 36; configured WebView minimum 111 |
| iOS deployment target | Project and CapApp-SPM configure 15.0; installed Capacitor 8.3.3 podspec also declares 15.0. CI reports the actual compiled MinimumOSVersion/SDK. |

## Manual CI native builds

The workflows have **no dispatch inputs**, no push/PR/tag triggers and no
signed-release mode. Both use `contents: read`, separate per-ref concurrency
groups, and standard GitHub-hosted runners. They use the repository's normal
Actions allowance; no external build service or hosted infrastructure is
provisioned. Dispatch deliberately rather than scheduling repeated builds.

| Workflow | File | Runner / toolchain | Outputs |
|---|---|---|---|
| Build Lisan Android App | `.github/workflows/build-lisan-android.yml` | `ubuntu-latest`, Node 22, Temurin JDK 21, Android SDK 36/build-tools 36.0.0, checked-in Gradle 8.14.3 wrapper | Debug APK and unsigned release AAB |
| Build Lisan iOS App | `.github/workflows/build-lisan-ios.yml` | `macos-latest`, Node 22, runner-selected Xcode/iOS Simulator SDK recorded in diagnostics, Swift Package Manager | Unsigned simulator `App.app` ZIP |

Both install locked dependencies with `npm ci`, run the existing tests,
lint and production TypeScript/Vite build, sync **only the target Capacitor
platform**, and regenerate Lisan native artwork. No remote `server.url`
is allowed. Production web assets and the source notice are verified inside
the native output rather than inferred from the source checkout.

### Dispatch after the workflows reach main

From a repository-connected shell; these commands do not configure signing
or submit anything to a store:

```powershell
gh workflow run build-lisan-android.yml --ref main
gh workflow run build-lisan-ios.yml --ref main
gh run list --workflow build-lisan-android.yml --limit 3
gh run list --workflow build-lisan-ios.yml --limit 3
# Use the exact run ID returned by the list, not an assumed latest run:
gh run watch RUN_ID --exit-status
```

In the Actions UI the names are **Build Lisan Android App** and **Build Lisan
iOS App**. Choose Run workflow, select the intended branch and run; there
are no build-type, signing, screenshot or upload fields.

### Artifact names and scope

All artifacts are retained for 14 days. They are GitHub Actions artifacts,
not releases, store submissions or evidence of installed-device execution.

| Artifact name | Contents |
|---|---|
| `lisan-debug-apk` | `app-debug.apk`, installable Android debug build |
| `lisan-unsigned-release-aab` | `app-release.aab`, unsigned release-configuration Android bundle |
| `lisan-android-build-report` | Gradle log, APK badging/launcher, debug certificate verification, SHA-256 sums and scope note |
| `lisan-ios-simulator` | `Lisan-simulator.zip` containing `App.app`, plus `Lisan-simulator.zip.sha256` |
| `lisan-ios-build-report` | Xcode/SDK/host-architecture record, build/package-resolution logs, compiled artwork inventory, built Info.plist and scope note |

For example:

```powershell
gh run download ANDROID_RUN_ID -n lisan-debug-apk --dir .\lisan-native\android-debug
gh run download ANDROID_RUN_ID -n lisan-unsigned-release-aab --dir .\lisan-native\android-unsigned
gh run download IOS_RUN_ID -n lisan-ios-simulator --dir .\lisan-native\ios-simulator
```

The Android job invokes `assembleDebug bundleRelease`. It verifies the APK's
`com.alqari.lisan` package, `Lisan` launcher label, MainActivity, icon and
APK signature, then checks the bundled Capacitor config and production web
identity in both APK and AAB. It rejects JAR signing metadata in the AAB,
so a mistakenly signed release is not published as “unsigned.”

The debug APK is signed only with the runner's automatically generated
**Android debug key**, not an Al-Qari distribution/upload key. A subsequent
CI run can use a different debug key; upgrading an existing installation
may therefore fail on signature mismatch. Uninstalling or clearing app data
can destroy local learning progress. Do not treat this as a user-distribution
or store-ready build. The unsigned AAB is not directly installable and is
not ready for Play submission.

The iOS job resolves Swift packages and builds `App` for
`generic/platform=iOS Simulator` with `CODE_SIGNING_ALLOWED=NO`,
`CODE_SIGNING_REQUIRED=NO` and an empty signing identity. It checks the
built bundle ID/display name, iPhone/iPad families, simulator platform,
compiled AppIcon/Splash/launch storyboard, source notice and production web
assets before packaging with `ditto`. The ZIP preserves the `.app` bundle
and is intended for a compatible **Mac simulator**; it is not an IPA,
iPhone-installable app, TestFlight delivery or App Store archive.

On a compatible Mac with an already booted simulator, extract the ZIP and
install manually if desired:

```bash
xcrun simctl install booted App.app
xcrun simctl launch booted com.alqari.lisan
```

These workflows do not boot devices, request simulator downloads, take
native screenshots or execute UI tests. Existing production browser store
captures remain accurately browser-labeled. Native rendering, safe areas,
rotation, Arabic marks, external links and progress persistence still
require actual device/simulator QA; a compiled bundle is not that evidence.

### Validation and current status

Both workflows passed official `actionlint` 1.7.12. All 11 Bash run blocks
passed `bash -n`, embedded Node/Python snippets passed syntax checks, and
the actual native preflight assertions passed against the existing synced
Android/iOS projects. Manual-only triggers, read-only permissions, absence
of signing-secret references and checked-in Gradle/Xcode prerequisites were
also verified. The audited production assets and artwork were refreshed
locally with `npm run native:sync`; native compilation uses CI.

Xcode and Android/JDK compilation are delegated to CI because those local
toolchains are absent. A successful dispatch plus the named artifacts is the
native build confirmation; no success or store readiness should be claimed
before inspecting that result.

The current app icon/splash assets were already generated by
`scripts/native-assets.mjs` from `assets/lisan-icon.png`. Store icons in this
pack derive from that same generated Arabic Lisan artwork. A reference icon
does not validate platform launch screens or icon masking on installed devices.

## Signed iOS App Store delivery

`release-lisan-ios.yml` is a separate manual-only workflow, restricted to
`main`. It uses the repository's established `xcode-27` release runner and
Xcode 27.2, not the simulator build route above.

The publisher-supplied profile is stored only as
`LISAN_IOS_PROVISION_PROFILE_BASE64`. The workflow uses the existing shared
Al-Qari publisher secrets `IOS_BUILD_CERTIFICATE_BASE64`, `IOS_P12_PASSWORD`,
`IOS_KEYCHAIN_PASSWORD`, `IOS_TEAM_ID`, and the `ASC_API_*` upload credentials.
Do not place a profile, P12/private key or password in Git or build reports.

```powershell
# Export a signed IPA without uploading:
gh workflow run release-lisan-ios.yml --ref main -f upload_to_testflight=false
# Explicitly upload the signed IPA to Apple:
gh workflow run release-lisan-ios.yml --ref main -f upload_to_testflight=true
```

`scripts/ios-signing.py` rejects other apps, wildcard/development/ad-hoc/
enterprise/expired profiles, a mismatched team, and a profile without a
matching valid Apple Distribution identity in the imported keychain.
The exact matching identity is used for signing and export. The workflow
verifies the signed iPhone/iPad archive, installed name `Lisan`, compiled
artwork and bundled production assets, then verifies the exported IPA.
The version comes from `package.json`; the build number is the workflow run
number. `lisan-release-ipa` is retained as a GitHub artifact for 14 days.

Signing credentials are confined to `.native-signing` and a temporary
keychain. Cleanup restores the original keychain search list and removes
only provisioning profiles installed by this run, preserving pre-existing
matching files. Signing/profile checks also run before the release build.

An IPA artifact is not an Apple upload. The workflow reports the actual
upload result separately. Even a successful App Store Connect/TestFlight
upload still requires Apple processing and any applicable testing, metadata,
publisher policy details, review and public-release steps. It does not submit
legal/privacy declarations or automatically release a public store listing.

## Manual signed builds (alternative to CI)

From `lisan-app`, only after concurrent source/build checks have finished:

```powershell
npm run build
npx cap sync
npm run native:assets
npx cap open android
# On the Mac release host:
npx cap open ios
```

The existing `npm run native:sync` combines web build, sync and artwork generation.
Build the Android release AAB in Android Studio or with the project's
Gradle wrapper after configuring release signing outside source control.
Set the upload keystore/alias/passwords through secure publisher-managed
configuration; never put them into this package. The inspected Gradle
release configuration does not define a release signingConfig.

For iOS, use a supported macOS/Xcode environment, resolve the project's
Capacitor dependencies, select the authorized team and an explicit
`com.alqari.lisan` provisioning profile, then archive for distribution.
Check the effective minimum iOS version and resolved dependency requirements
in the archive; do not infer physical-device compatibility solely from
the scaffold's 15.0 setting. Meet Apple's current SDK upload requirements.
Select the appropriate generic iOS destination, not a simulator archive,
for App Store distribution.

The publisher may authorize shared organizational signing identities, but
another app's profile, bundle ID or signing credentials must not be copied
by assumption. Developer memberships, App Store Connect/Play app records,
release signing and device testing remain publisher responsibilities.
Native build and Apple delivery are established only by their actual run
results, not by the existence of the workflows.
