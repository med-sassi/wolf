# WOLF – Offline Loup-Garou (Android / iOS)
Capacitor app wrapping the HTML/CSS/JS game in `www/`. All data lives on the device (IndexedDB). No server, no account.

- `www/` the game (js/engine.js = rules, js/roles.js = role database, js/db.js = storage, js/app.js = UI)
- `android/` native Android project · `ios/` native iOS project · `capacitor.config.json` app id `com.wolf.loupgarou`, name WOLF
- `.github/workflows/android.yml` builds `WOLF.apk` on every push to `main`

## Get the APK
1. Push to `main` → repo **Actions** tab → "Build Android APK" (≈5–8 min).
2. Download from the repo's **Releases** page (tag `latest`, file `WOLF.apk`) or from the run's **Artifacts**.
3. Open the APK on the phone → allow "Install unknown apps" for your browser/Files app → Install.

## Develop
`npm install` · `npm test` · `npx cap sync android` (needs Node 24) · `npx cap open android` (Android Studio).
iOS: on a Mac, `npx cap sync ios && npx cap open ios`; signing needs an Apple developer account.
