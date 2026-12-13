# JanSwar
### ಜನಸ್ವರ — The Voice of the People

**A Multilingual, Offline-First Grievance Redressal & Public Accountability Platform for Gram Panchayats.**

JanSwar is an inclusive, Kannada-first, offline-oriented grievance redressal and public accountability platform designed for Gram Panchayats in Karnataka, India.

Our vision is to make rural grievances accessible to report, easier to resolve, and harder to overlook.

## About

JanSwar connects three important groups:

- **Citizens:** Report grievances and track their progress.
- **Gram Panchayat Officials:** Receive, manage and resolve complaints.
- **Journalists & Media Organizations:** Identify and investigate significant public-interest issues.

## Core Objectives

- Accessible grievance registration and tracking.
- Multilingual support, starting with Kannada and English.
- Voice-based interaction and audio guidance.
- Offline complaint preparation and synchronization.
- Geographical identification of reported issues.
- Community participation and public accountability.
- Intelligent identification of significant public issues.
- Automated alerts to registered media organizations.

## Guiding Principles

- Accessibility first.
- Offline-first functionality.
- Privacy and data protection.
- Transparency and accountability.
- Inclusive design.
- Responsible use of technology.

## Current Development Status

**Milestone 1 — Foundation and Landing Page: Completed**

- Responsive landing page.
- Kannada-first bilingual interface.
- Citizen, Panchayat and Journalist portal entry points.
- Audio guidance and accessibility foundations.

**Milestone 2 — Citizen Portal: Completed (Local IndexedDB)**

- Report a Problem.
- Track My Complaint.
- Get Help.
- Complaint categories with photographic references.
- Camera and gallery evidence selection.
- GPS-assisted and manual Karnataka location selection.
- Optional voice and text descriptions.
- IndexedDB-based offline draft and queue persistence.
- Local demonstration submission and tracking states.

**Panchayat & Journalist Portal Demonstrations: Interactive Prototype**

- **Panchayat Portal (`#/panchayat`):** Administrative dashboard, complaint statistics, search and filters, read-only citizen evidence view, demo official assignment, status/resolution recording with separate completion photos, and append-only audit trail.
- **Journalist Portal (`#/journalist`):** Public-interest overview, category and Karnataka Gram Panchayat analytics, unresolved duration indicators, official response tracking, and explicit citizen-consent evidence safeguards.

**Upcoming:** Live backend APIs, verified authentication, LGD Karnataka directory integration, and cross-device synchronization.

*Note: Current complaint submission, Panchayat management, and Journalist analytics operate on shared local IndexedDB storage + clearly labeled demonstration data, not yet connected to a live government backend.*

## Design & Engineering Choices

- **Frontend:** React 19 + TypeScript + Vite.
- **Styling:** Pure CSS with semantic design tokens.
- **Primary Colour:** Forest Green (`#1B5E3A`).
- **Background:** Warm Cream (`#FAF7F0`).
- **Accent:** Muted Saffron (`#C86416`).
- **Typography:** Noto Sans Kannada and Plus Jakarta Sans.
- **Accessibility:** Large touch targets, audio guidance, responsive layouts and reduced-motion support.
- **Language:** Kannada (`kn`) as the default language, with English (`en`) as secondary.
- **Offline Storage:** IndexedDB for local complaint drafts and queued submissions.

## Geographical Scope

The initial implementation focuses exclusively on Karnataka.

Geographical hierarchy:

**State → District → Taluk → Gram Panchayat → Village → Ward / Locality**

## Local Development

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Development Roadmap

1. Requirements Analysis
2. Research and Technology Evaluation
3. System Architecture
4. UI/UX Design
5. Citizen Portal Development
6. Panchayat Portal Development
7. Journalist Portal Development
8. Backend Integration
9. Testing
10. Deployment

---

*JanSwar — Every voice deserves to be heard.*
