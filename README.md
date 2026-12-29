# Arman Mukadam — Project Manager Portfolio

Built with **Next.js 16.5 (App Router + Static Export) + Tailwind CSS v4 + Motion + Vaul + EmailJS**.

Live site: **https://armanmukadam7.github.io/portfolio/**

## Highlights
- **Apple / iOS Motion System:** Uses `cubic-bezier(0.32, 0.72, 0, 1)` across sheets, segmented controls, bottom toast notices, card lifts, and route transitions.
- **Interactive Keynote Hero:** Switch between **Executive Snapshot**, **Delivery Radar**, and **Core Strengths** via a GPU-accelerated Segmented Control.
- **Swipeable Vaul Case Study Sheets:** Tap any case study to inspect outcomes, execution steps, risks mitigated, and tools inside an iOS-style drawer (prefetched on idle, mounted on demand).
- **4-Phase PM Playbook:** Toggle `Discover → Plan → Execute → Ship` to showcase deliverables and KPIs.
- **Clean Multi-Page Static Routes:** `/home` (default), `/cases`, `/playbook`, `/experience`, `/toolkit`, and `/contact` — route-level code split with instant tab switching and no trailing slashes.
- **Working Contact Form (Custom iOS HTML Email, No Backend):** Powered by **EmailJS** (REST API) with a loading state, spam honeypot (`botcheck`), and automatic `mailto:` fallback if secrets aren't configured.
- **Brand Assets & Theme Polish:** Optimized circular navbar avatar (`public/profile.jpg`), custom briefcase favicon (`src/app/icon.svg` + `src/app/apple-icon.png`), and light/dark theme-matched bottom notifications and tooltips.

## Quick Start (Local Development)
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (automatically normalizes to `/home`).

*(Optional)* To test EmailJS locally, create a `.env.local` file in the project root:
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

## Build Static Export
```bash
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
```
Outputs static HTML/CSS/JS assets to `./out`. *(If Turbopack hits a local loopback/firewall restriction, run `NEXT_PUBLIC_BASE_PATH=/portfolio npx next build --webpack`.)*

## GitHub Pages Deployment & Contact Form Secret
Every push to `main` automatically builds and deploys `./out` to GitHub Pages via [`.github/workflows/deploy.yaml`](.github/workflows/deploy.yaml).

### Required GitHub Secrets (EmailJS)
To receive custom-styled HTML emails from the Contact form on GitHub Pages:

1. Create a free account at [https://www.emailjs.com/](https://www.emailjs.com/) (**200 emails/month free**).
2. Connect Gmail under **Email Services → Add New Service → Gmail** and copy your **Service ID**.
3. Create an HTML template under **Email Templates** using `{{name}}`, `{{email}}`, `{{message}}`, `{{submitted_at}}`, and `{{source}}`, then copy your **Template ID**.
4. Copy your **Public Key** under **Account → General**.
5. In your GitHub repo, go to **Settings → Secrets and variables → Actions**  
   (`https://github.com/armanmukadam7/portfolio/settings/secrets/actions`).
6. Add these 3 repository secrets:
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`
   - `EMAILJS_PUBLIC_KEY`
7. Re-run the latest workflow (or push a commit to `main`) so the build injects `NEXT_PUBLIC_EMAILJS_*` from the secrets.

> **Note:** If any of the 3 secrets is missing, the contact form gracefully falls back to opening a pre-filled `mailto:` draft in the visitor's email client.

## Easy Customization
- **Profile, metrics, experience, skills & case studies:** `src/data/portfolio.ts`
- **Navbar profile picture:** `public/profile.jpg` (square JPG/PNG/WebP, ~`320×320` recommended)
- **Favicon & Apple Touch Icon:** `src/app/icon.svg` and `src/app/apple-icon.png`
- **GitHub Pages base path:** `NEXT_PUBLIC_BASE_PATH` in `.github/workflows/deploy.yaml` (must match the repository name)
