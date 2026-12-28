# Verification record for 0.1.0

Tested locally on macOS with Node 26.15.0, npm 11, TypeScript 6.0.3, Expo 58.1.2, React 19.3.0 and React Native 0.88.2. From a clean library install, npm ci and npm run check exited successfully.

| Check | Result |
|---|---|
| ESLint | Passed with zero warnings across library, tests and example |
| Strict typecheck | Passed for library, tests and the standalone Expo consumer |
| React Native Testing Library | 15 tests passed. Native icons and safe area behavior were stubbed in Jest. |
| Build | TypeScript emitted CommonJS and declarations. No React runtime is embedded. |
| npm pack | 30 files, 22,018 bytes. Allowlist, runtime import and common credential checks passed. |
| Consumer | Fresh npm ci in example followed by local tarball install. Verified root JS and declarations and shared resolution of every peer. |
| Metro export | Passed for Android and iOS with the packed dependency. Both Hermes bundles were approximately 4.3 MB including Expo and React Native. |
| iOS native | Not run. Xcode simulator tooling was unavailable on this Mac. The iOS bundle check cannot verify native layout or interaction. |

Tarball SHA-256 is `a6355a6049c1bf1b2b92add0e9e053a3a574b427ce31b707e16bd61e9137fa92`. This identifies the local archive. Repacking may change its digest.

The shared peer ranges intentionally target the tested mobile stack. npm reported deprecation notices for development dependencies including ESLint 9 and transitive glob packages. Review tooling updates before release. No registry publication or migration was performed.

## Release checks left for device QA

- Verify safe insets, screen reader announcements, reduced motion, multiline keyboard scrolling, dismissal and date navigation with VoiceOver and TalkBack.
- Check both language dictionaries at large text sizes and compare light and dark presets with approved screenshots.
- Test on physical Android and iOS devices, including app backgrounding with a visible password. Review color contrast after changing any theme values.

## Android native smoke test before the package rename

Expo prebuild and Gradle assembleRelease for arm64-v8a passed using an isolated copy of the consumer. The compiled package files matched the final tarball installation byte for byte. The emulator launched com.lintworks.uiexample, changed the Dark mode checkbox, opened the Filters sheet, exposed the Size selector and handled Android Back without exiting. The previous example APK uses the generated development signing key and is for testing only. Gradle reported upstream deprecations.
