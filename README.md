# Arman Mukadam — Project Manager Portfolio

Built with **Next.js 16.5 (App Router + Static Export) + Tailwind CSS v4 + Motion + Vaul + Web3Forms**.

Live site: **https://armanmukadam7.github.io/portfolio/**

## Highlights
- **Apple / iOS Motion System:** Uses `cubic-bezier(0.32, 0.72, 0, 1)` across sheets, segmented controls, bottom toast notices, card lifts, and route transitions.
- **Interactive Keynote Hero:** Switch between **Executive Snapshot**, **Delivery Radar**, and **Core Strengths** via a GPU-accelerated Segmented Control.
- **Swipeable Vaul Case Study Sheets:** Tap any case study to inspect outcomes, execution steps, risks mitigated, and tools inside an iOS-style drawer (prefetched on idle, mounted on demand).
- **4-Phase PM Playbook:** Toggle `Discover → Plan → Execute → Ship` to showcase deliverables and KPIs.
- **Clean Multi-Page Static Routes:** `/home` (default), `/cases`, `/playbook`, `/experience`, `/toolkit`, and `/contact` — route-level code split with instant tab switching and no trailing slashes.
- **Working Contact Form (No Backend):** Powered by **Web3Forms** with a loading state, spam honeypot (`botcheck`), and automatic `mailto:` fallback if no key is configured.
- **Brand Assets & Theme Polish:** Optimized circular navbar avatar (`public/profile.jpg`), custom briefcase favicon (`src/app/icon.svg` + `src/app/apple-icon.png`), and light/dark theme-matched bottom notifications and tooltips.

## Quick Start (Local Development)
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (automatically normalizes to `/home`).

*(Optional)* To test Web3Forms locally, create a `.env.local` file in the project root:
```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
```

## Build Static Export
```bash
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
```
Outputs static HTML/CSS/JS assets to `./out`. *(If Turbopack hits a local loopback/firewall restriction, run `NEXT_PUBLIC_BASE_PATH=/portfolio npx next build --webpack`.)*

## GitHub Pages Deployment & Contact Form Secret
Every push to `main` automatically builds and deploys `./out` to GitHub Pages via [`.github/workflows/deploy.yaml`](.github/workflows/deploy.yaml).

### Required GitHub Secret: `WEB3FORMS_KEY`
To receive real emails in your inbox from the Contact form on GitHub Pages:

1. Open [https://app.web3forms.com/onboarding/create](https://app.web3forms.com/onboarding/create), create a free form with your email, and verify it.
2. Copy your **Form Access Key** from the Web3Forms dashboard. *(It is a public client-side key, safe for static sites.)*
3. In your GitHub repo, go to **Settings → Secrets and variables → Actions**  
   (`https://github.com/armanmukadam7/portfolio/settings/secrets/actions`).
4. Click **New repository secret**:
   - **Name:** `WEB3FORMS_KEY`
   - **Secret:** paste your Web3Forms Access Key
5. Click **Add secret**.
6. Re-run the latest workflow (or push a commit to `main`) so the build injects `NEXT_PUBLIC_WEB3FORMS_KEY` from the secret.

> **Note:** If `WEB3FORMS_KEY` is not set, the contact form still works by falling back to opening a pre-filled `mailto:` draft in the visitor's email client.

## Easy Customization
- **Profile, metrics, experience, skills & case studies:** `src/data/portfolio.ts`
- **Navbar profile picture:** `public/profile.jpg` (square JPG/PNG/WebP, ~`320×320` recommended)
- **Favicon & Apple Touch Icon:** `src/app/icon.svg` and `src/app/apple-icon.png`
- **GitHub Pages base path:** `NEXT_PUBLIC_BASE_PATH` in `.github/workflows/deploy.yaml` (must match the repository name)
