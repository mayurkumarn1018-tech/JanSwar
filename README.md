# ಜನಸ್ವರ | JanSwar — The Voice of the People

JanSwar is an inclusive, Kannada-first, offline-oriented grievance redressal and public accountability platform designed for Gram Panchayats in Karnataka, India.

> **Current Stage — Milestone 2 (Foundation + Citizen Portal):**  
> Includes the Milestone 1 landing page plus the interactive Citizen Portal (`Report a Problem`, `Track My Complaint`, `Get Help`) with IndexedDB offline draft & queue persistence, GPS-assisted + manual Karnataka hierarchy selection, audio guidance, and honest local demonstration submission states. Panchayat Portal, Journalist Portal, authentication, and backend APIs remain reserved for upcoming milestones.

## Design & Engineering Choices

- **Frontend Stack:** React 19 + TypeScript + Vite for a lightweight, fast-loading bundle suitable for slower rural internet connections and ready for future PWA/offline-first enhancements.
- **Styling:** Pure CSS with semantic design tokens (`src/styles/tokens.css`) — Forest Green primary (`#1B5E3A`), Warm Cream canvas (`#FAF7F0`), Muted Saffron accents (`#C86416`), Dark Charcoal ink (`#1D241F`), and generous `48px+` touch targets.
- **Kannada-First Bilingual Architecture:** Default language is Kannada (`kn`) with English (`en`) as secondary, managed via `src/i18n/translations.ts` and `src/hooks/useLanguage.ts`.
- **Audio Guidance:** Lightweight browser speech-synthesis guidance (`src/hooks/useAudioGuide.ts`) with graceful fallback messaging when a device lacks Kannada TTS voices.
- **Geographic Scope:** Strictly Karnataka (`State → District → Taluk → Gram Panchayat → Village → Ward / Locality`).

## Local Development

```bash
npm install
npm run dev
npm run build
```
