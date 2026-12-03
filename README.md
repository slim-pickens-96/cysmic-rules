# Cysmic Rules

A fast, offline, searchable rules reference for the board game **Cysmic** (Star Reach Games), built from the official **Cysmic Rulebook v1.0 (October 2025)**.

- **Rules entries**: about 120 short entries grouped by topic (setup, turn, Command Cards, Bonus Actions, units, combat, the Cysmograph, game modes, glossary, clarifications). Every entry cites the rulebook page it comes from. Only advice that the rulebook itself prints appears as a "Rulebook tip" or "Designer's note".
- **Full-text rulebook search**: every search also looks through the complete rulebook text, page by page. Tap a result or any page badge to read that rulebook page.
- Works offline, on phones, and as an Android app.

## Android app

The `android/` folder is a native Android project that bundles the rules app into an APK. It works with no internet.

**Quickest:** download `cysmic-rules.apk` from this repository, copy it to each phone and open it to install (allow installs from that source when Android asks).

**Fresh build:** every push to `main` runs the **Build Android APK** GitHub Action. Open the latest run under the repository's *Actions* tab and download the `cysmic-rules-apk` artifact. Unzip it, copy `cysmic-rules.apk` to each phone, and open it to install. Android will ask you to allow installs from that source.

**Build it yourself:** open `android/` in Android Studio and press Run. From a terminal with the Android SDK installed, run `cd android && ./gradlew assembleDebug`. The APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Web version

Serve the repository root over HTTPS (for example with GitHub Pages) and open `index.html`. On Android, use Chrome's menu and choose **Add to Home screen**. A service worker caches the app for offline use.

## Updating the rules text

`data-rulebook.js` is generated from the official rulebook PDF, which is not stored in this repository. Put your copy in the repository folder and run:

```
python3 tools/extract_rulebook.py Cysmic_Designer_Edition_-_RuleBook_Ver_1.0_-_FINAL_0_fq87.pdf data-rulebook.js
```

This needs `pdftotext` and `pdfinfo` from poppler-utils. The topic entries live in `data-core-a.js`, `data-core-b.js`, `data-ref-a.js` and `data-ref-b.js`. Each entry has a `page` field naming its source pages.

Unofficial fan reference. Cysmic and its rulebook © Star Reach Games Inc.
