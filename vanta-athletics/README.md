# VANTA ATHLETICS

A premium fitness and gym website featuring cinematic visuals, responsive layouts, interactive components and modern frontend animations.

![React](https://img.shields.io/badge/React-18.3-101010?style=flat-square&logo=react&logoColor=C5F443)
![Vite](https://img.shields.io/badge/Vite-5.4-101010?style=flat-square&logo=vite&logoColor=C5F443)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-101010?style=flat-square&logo=tailwindcss&logoColor=C5F443)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-101010?style=flat-square&logo=framer&logoColor=C5F443)
![Lucide Icons](https://img.shields.io/badge/Lucide_React-0.460-101010?style=flat-square)

- **Live Demo:** `[LIVE_DEMO_URL_PLACEHOLDER]`
- **GitHub Repository:** `https://github.com/<your-username>/vanta-athletics`

---

## 1. Project Overview

**VANTA ATHLETICS — PREMIUM FITNESS WEBSITE**

"A modern fitness brand website designed to combine cinematic visual storytelling, responsive UI architecture and interactive web experiences. Built using React, Vite, Tailwind CSS and Framer Motion."

Designed with an architectural dark palette (`#101010` / `#181818` / `#202020`), crisp off-white typography (`#F5F5F2`), hairline borders (`#303030`), and electric lime accents (`#C5F443`), the application delivers a full multi-section brand experience from hero campaign storytelling through membership comparison and enquiry capture.

---

## 2. Features

- **Sticky Architectural Navigation:** Transparent-to-solid scroll transition, scroll-spy active section indicators, keyboard-accessible mobile drawer, and smooth anchor offsets.
- **Cinematic Hero & Baseline Metrics:** Staggered headline reveal, scroll-linked image parallax, dual CTAs, and baseline club metrics (`500+` members, `15+` coaches, `10+` years).
- **Tilted Caution-Tape Marquee:** Seamless infinite horizontal ticker with hover-pause state and reduced-motion support.
- **Brand Philosophy & Animated Statistics:** Asymmetric editorial layout with numbered principles (`01`–`03`) and scroll-triggered numerical counters.
- **Interactive Fitness Programs:** Offset two-column card grid with hover zoom and modal specification drawers for Strength & Conditioning, Fat Loss Transformation, Personal Training, and HIIT & Group Training.
- **Member Transformation Showcase:** Portrait-led story cards with individual story modals and a full demonstration archive modal.
- **Three-Step Onboarding Protocol:** Horizontal connected roadmap on desktop and vertical timeline on mobile.
- **Swipeable Testimonials Carousel:** Drag/swipe gestures, previous/next controls, pagination selector cards, and 5-star ratings.
- **Configurable Membership Tiers:** Three-column comparison (`Starter`, `Performance — Most Popular`, and `Elite`) wired directly to the enquiry workflow.
- **Accessible FAQ Accordion & Enquiry Form:** Single-open animated accordion, final scroll-zoom CTA banner, validated frontend enquiry form with explicit demonstration notice, and 4-column footer with legal modals and `Back to Top`.

---

## 3. Technologies Used

- **React.js** (`^18.3.1`)
- **Vite** (`^5.4.11`)
- **Tailwind CSS** (`^3.4.15`)
- **Framer Motion** (`^11.11.17`)
- **Lucide React** (`^0.460.0`)
- **JavaScript (ES2020+)** & **Google Fonts** (`Space Grotesk`, `Sora`)

---

## 4. Project Structure

```text
vanta-athletics/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Button.jsx
│   │   ├── ContactForm.jsx
│   │   ├── FAQ.jsx
│   │   ├── FinalCTA.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Marquee.jsx
│   │   ├── Membership.jsx
│   │   ├── Navbar.jsx
│   │   ├── Onboarding.jsx
│   │   ├── Programs.jsx
│   │   ├── Stats.jsx
│   │   ├── Testimonials.jsx
│   │   └── Transformations.jsx
│   ├── styles/
│   │   └── globals.css
│   ├── utils/
│   │   └── analytics.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## 5. Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/vanta-athletics.git
   cd vanta-athletics
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. *(Optional)* Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Add `VITE_GA_MEASUREMENT_ID` if enabling Google Analytics 4.

---

## 6. Local Development

Start the Vite development server with Hot Module Replacement:

```bash
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173`).

---

## 7. Production Build

Compile and bundle the optimized production build into `dist/`:

```bash
npm run build
```

Preview the production bundle locally before deploying:

```bash
npm run preview
```

---

## 8. Deployment Instructions (Vercel)

1. Push the `vanta-athletics` repository to GitHub (`main` branch).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import the `vanta-athletics` GitHub repository.
4. Confirm the detected build settings (also preconfigured in `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. *(Optional)* Add `VITE_GA_MEASUREMENT_ID` under **Settings → Environment Variables**.
6. Click **Deploy**.

---

## 9. Screenshots

Add captured desktop (`1440px`) and mobile (`390px`) screenshots to `docs/screenshots/` after deployment:

- `docs/screenshots/hero-desktop.png` — Cinematic hero and caution-tape marquee
- `docs/screenshots/programs-grid.png` — Asymmetric programs showcase
- `docs/screenshots/membership-faq.png` — Membership tiers and interactive FAQ
- `docs/screenshots/mobile-view.png` — Mobile navigation and stacked layout

---

## 10. Future Improvements

- Connect `ContactForm.jsx` to a serverless API route or transactional email provider (e.g., Resend or Formspree) with rate limiting.
- Replace demonstration member stories, testimonials, placeholder studio address/hours, and illustrative pricing with verified production data.
- Add `LocalBusiness` JSON-LD structured data once verified studio coordinates and operating details are finalized.
- Integrate a headless CMS (such as Sanity or Contentful) for dynamic class schedules and program updates.
