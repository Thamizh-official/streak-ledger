# 📒 Streak Ledger

> **Vintage gradebook aesthetics meet daily Computer Science mastery.**

**Streak Ledger** is an offline-first, zero-backend flashcard and study-streak tracker styled like a classic college gradebook and library index-card catalog. Built with React 19 and Vite, it pairs 315 curated Computer Science flashcards with daily streak stamping, XP progression, and custom deck creation—stored entirely in your browser.

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Storage](https://img.shields.io/badge/Storage-localStorage-4B5563?style=flat-square)
![Mode](https://img.shields.io/badge/Offline-100%25_Client--Side-16A34A?style=flat-square)

---

## ✨ What's Inside

- **7 Preloaded CS Tracks (315 Cards):** Structured across **Beginner**, **Intermediate**, and **Advanced** tiers (15 cards per level):
  - `C Programming` · `C++` · `Java` · `Python` · `JavaScript` · `Data Structures & Algorithms` · `DBMS / SQL`
- **Multiple-Choice Quiz Flow:** Cards are shuffled per session with dynamically generated distractors (`generateMcOptions`) and a 1.2-second auto-advance transition after each selection.
- **XP & Level Progression:** Earn `+10 XP` for correct answers, `+5 XP` for missed cards (rewarding effort), and a `+50 XP` deck completion bonus (`Level = floor(XP / 100) + 1`).
- **Library Due-Date Streak Calendar:** Automatically stamps today's local date (`YYYY-MM-DD`) upon completing a deck and tracks both your active consecutive streak and all-time longest streak.
- **6 Retro Ink-Stamp Badges:** Unlock *First Stamp*, *One Week Strong*, *Two-Week Scholar*, *Honor Roll*, *Century Club*, and *Well-Rounded* as milestones are reached.
- **Custom Course Builder:** Author your own flashcard decks with custom titles, descriptions, difficulty tiers, and dynamic Q&A pairs.
- **Portable JSON Backup & Restore:** Export your entire study ledger (`sl_*` state) to a dated `.json` file or restore progress on another machine.
- **Included Telemetry & SM-2 Modules:** Contains `SpacedRepetitionEngine` (SuperMemo SM-2 + Ebbinghaus retention estimation) and `StreakAnalyticsExportService` in `src/`.

---

## 🗂️ Project Structure

```text
streak-ledger/
├── public/                     # Static icons & favicon
├── src/
│   ├── assets/                 # App artwork & SVG assets
│   ├── App.jsx                 # Core UI, 7 preloaded courses, quiz flow, badges & backup
│   ├── App.css                 # Vintage gradebook & ruled index-card styling
│   ├── index.css               # Global typography & base styles
│   ├── main.jsx                # React root entry point
│   ├── spacedRepetitionEngine.js   # SuperMemo SM-2 scheduling helper
│   └── analyticsExportService.js   # Study telemetry & badge audit helper
├── server.cjs                  # Lightweight Node.js static server for dist/ (port 3021)
├── vite.config.js              # Vite configuration (dev server port 5175)
├── package.json                # Dependencies & scripts
├── LAUNCH.bat / run.bat        # Windows portable launcher (uses bundled node.exe)
└── node.exe                    # Embedded Windows Node runtime for offline launching
```

---

## 🚀 Getting Started

### Option 1: Standard Development Setup (Recommended for Editing)

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite dev server (runs on http://localhost:5175)
npm run dev
```

Other npm scripts from `package.json`:

```bash
npm run build     # Build production bundle into dist/
npm run preview   # Preview the production build via Vite
npm run lint      # Run oxlint checks
```

### Option 2: Serve Production Build via `server.cjs`

After building (`npm run build`), you can serve the static `dist/` folder directly with Node.js:

```bash
node server.cjs
# Serves http://127.0.0.1:3021 (configurable via PORT env var)
```

### Option 3: Windows One-Click Portable Launch

Double-click **`LAUNCH.bat`** (or `run.bat`). It automatically detects the bundled `node.exe` (or system Node), starts `server.cjs` on port `3021`, and opens `http://127.0.0.1:3021` in your browser.

---

## 💾 Persistence & Environment

- **No `.env` required:** Runs completely client-side with zero external APIs or databases.
- **Optional Environment Variable:** `PORT` (defaults to `3021` in `server.cjs`).
- **Browser Storage Keys:** `sl_xp`, `sl_reviewed_count`, `sl_badges`, `sl_study_dates`, `sl_longest_streak`, `sl_custom_courses`, and `sl_completed_levels`.
