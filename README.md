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
- **Automatic updates:** when online, opening the app checks GitHub Pages with a 2-second cache-fallback timeout so updates apply promptly without stalling on weak mobile signal (and never wipes local saves).
- **Optional iCloud backup:** inside **Character Saves**, tap **JSON** to export a backup straight to iCloud Drive / Files via the iOS Share Sheet.

---

## Live OpenRouter AI Game Master (Optional)

Tap the **`AI GM`** pill in the top bar (or **`LIVE AI`** on the Bridge) to connect your own **OpenRouter API key** so every turn is narrated dynamically by an LLM — no manual copying back to chat required:

- **Strictly locked to free-tier ($0) models:** all requests are restricted to `openrouter/free` and `*:free` endpoints only (paid/non-`:free` models are blocked before any network call is sent), with quick presets and a session-cached **Refresh Live Free Models** button.
- **Token-optimized prompts & memory:** separates a byte-identical static system prompt (eligible for automatic provider prefix caching) from compact live-state deltas, uses tiered conversation memory (verbatim recent turns + 1-line beat digest), omits unchanged JSON fields, and displays `data.usage` token counts per reply and in the modal.
- Automatically honors your deterministic **2d20 dice rolls** and updates **crew locations, player location, alert status, clues, advantages, complications, combat, and scene/act progression** via `[STATE_UPDATE]` blocks.
- Includes **1-tap Regenerate**, **Cancel**, **429 retry**, and automatic seamless fallback to the built-in **Offline Holo-GM** if you're offline or rate-limited.
- **Strict key privacy:** your API key stays solely in this device's local browser storage (`sta_captains_log_openrouter_cfg_v1`) and is **never** included in character saves, exports, clipboard snapshots, or GitHub.

---

## Privacy

This repository hosts **only the static application code**. No player character saves, API keys, logs, or copyrighted rulebooks are stored on GitHub; all game data remains strictly on your own device unless you export it yourself.
