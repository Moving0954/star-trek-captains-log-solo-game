# Star Trek Adventures: Captain's Log — LCARS iPhone PWA & Web Console

A self-contained, mobile-friendly LCARS web application for playing **Star Trek Adventures: Captain's Log** solo RPG on iPhone, iPad, and desktop browsers with **automatic local device saves** and **offline play**.

**Live App:** [https://moving0954.github.io/star-trek-captains-log-solo-game/](https://moving0954.github.io/star-trek-captains-log-solo-game/)

---

## Install on iPhone (Zero-Clipboard Auto-Save)

1. Open [https://moving0954.github.io/star-trek-captains-log-solo-game/](https://moving0954.github.io/star-trek-captains-log-solo-game/) in **Safari** on your iPhone.
2. Tap the **Share** button (square with an upward arrow).
3. Scroll down and tap **Add to Home Screen**, then tap **Add**.

Launch the **Captain's Log** icon from your Home Screen:
- Full-screen LCARS interface tailored for iPhone safe areas and touch ergonomics (`16px` inputs prevent Safari auto-zoom).
- **Zero-clipboard persistence:** every action automatically saves directly on your device across `localStorage`, `IndexedDB`, and `OPFS` (with `navigator.storage.persist()` requested automatically and immediate flush on app switch/lock via `visibilitychange`).
- **Offline support:** cached via Service Worker (`sw.js`) so it launches without cellular/Wi-Fi.
- **Automatic updates:** when online, opening the app checks for the latest version from GitHub Pages automatically without wiping your local saves.
- **Optional iCloud backup:** inside **Character Saves**, tap **JSON** to export a backup straight to iCloud Drive / Files via the iOS Share Sheet.

---

## Privacy

This repository hosts **only the static application code**. No player character saves, logs, or copyrighted rulebooks are stored on GitHub; all game data remains strictly on your own device unless you export it yourself.
