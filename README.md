# Arman Mukadam — Apple / iOS-Style Project Manager Portfolio

Built with **Next.js 16.5 (App Router + Turbopack) + Tailwind CSS v4 + Motion + Vaul**.

## Highlights
- **Exact iOS Motion Curve:** Uses `cubic-bezier(0.32, 0.72, 0, 1)` across sheets, segmented controls, Dynamic Island notices, card hover lifts, and scroll reveals.
- **Interactive Keynote Hero:** Switch between **Executive Snapshot**, **Delivery Radar**, and **Core Strengths** using a spring-animated iOS Segmented Control (`layoutId`).
- **Swipeable Vaul iOS Case Study Sheets:** Tap any case study to inspect outcomes, execution steps, risks mitigated, and tools inside a native `UISheetPresentationController`-style drawer (`shouldScaleBackground`).
- **Interactive 4-Phase PM Playbook:** Toggle `Discover → Plan → Execute → Ship` to show hiring managers your exact artifacts and exit criteria.
- **1-Tap Apple Contact Card (`.vcf`) & Contact Drawer:** Lets recruiters save your details directly to iPhone/Mac Contacts or send a message via `/api/contact`.

## Quick Start
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## Easy 2-Minute Customization
All personal details, email, LinkedIn URL, metrics, experience, skills, and case studies live in a single file:
- `src/data/portfolio.ts`
