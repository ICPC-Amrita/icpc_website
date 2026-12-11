# ICPC Asia West Amritapuri Regionals 2026

Official event landing page and schedule portal for the **ICPC Asia West Amritapuri Regionals 2026**, hosted by **Amrita Vishwa Vidyapeetham** (Amritapuri Campus) in collaboration with the **ICPC Foundation**.

---

## Visual Identity & Design System

The site extends the official regional ID card aesthetic into an editorial, heritage-inspired web experience:

- **Color Palette** (defined in `src/app/globals.css`):
  - Deep Maroon: `#6E1423` (`--color-maroon`) & `#4E0B16` (`--color-maroon-dark`)
  - Brick Red: `#B72B1D` (`--color-brick`)
  - Burnt Orange: `#C64B2E` (`--color-burnt-orange`)
  - Antique Gold: `#D6A75C` (`--color-gold`)
  - Warm Cream: `#F5EFE6` (`--color-cream`)
  - Dark Brown: `#493023` (`--color-brown`)
- **Typography** (loaded via `next/font/google` in `src/app/layout.tsx`):
  - **Serif Display & Editorial**: `Cormorant Garamond` (`font-editorial`)
  - **Headings & UI**: `Montserrat` (`font-heading`)
  - **Body**: `Inter` (`font-sans`)
- **Decorative & Architectural Elements**:
  - Sweeping gold-rimmed maroon wave and lotus mandala corners (`MandalaCorner.tsx`, `OrnamentalDivider.tsx`)
  - Stepped heritage monument hero illustration (`public/images/hero-monument.png`)
  - Official institutional and sponsor marks preserved in `public/images/logos/` (`amrita.png`, `icpc-foundation.png`, `jane-street.png`, `jetbrains.png`)

---

## Website Sections

- **Header (`Header.tsx`)**: Sticky navigation bar with Amrita & ICPC Foundation logos, smooth in-page anchor scrolling, and a responsive mobile drawer.
- **Hero (`HeroSection.tsx`)**: Full-viewport opening with institutional lockup, serif `ICPC` title, event dates (`December 31, 2026 – January 2, 2027`), venue summary, `View Schedule` CTA, and the right-aligned monument illustration behind the maroon wave.
- **About (`AboutSection.tsx`)**: Asymmetric editorial overview paired with a `1px` hairline Regional Overview ledger.
- **Highlights (`HighlightsSection.tsx`)**: Deep maroon section showcasing the five core pillars of the regional contest.
- **Event Schedule (`ScheduleSection.tsx`)**: Interactive day-tabbed agenda (`Dec 31`, `Day 1`, `Day 2`, `All Days`) displaying times, session details, and highlighted campus locations (including `Annapurneswari Hall`, `Workshop Area`, `Activity Stations`, `Acharya Hall`, `Contest Labs`, and `Main Auditorium`).
- **Venue & Location (`VenueSection.tsx`)**: Campus details, rail/air/stay travel guidance, and Google Maps link for Amrita Vishwa Vidyapeetham, Amritapuri.
- **Sponsors (`SponsorsSection.tsx`)**: Global sponsor showcase featuring **Jane Street** and **JetBrains**.
- **Gallery (`GallerySection.tsx`)**: Editorial photo spread featuring regional contest floor, team collaboration, and award ceremony photographs (`public/images/gallery/`).
- **FAQ (`FaqSection.tsx`)**: Accessible native `<details>`/`<summary>` accordion with smooth intrinsic-size transitions.
- **Footer (`Footer.tsx`)**: Deep maroon footer with official logos, navigation links, regional desk contact details, and copyright notice.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion (with `prefers-reduced-motion` support)
- **Icons**: Lucide React

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens, paper grain, accordion transitions
│   ├── layout.tsx           # Fonts, metadata, skip link
│   ├── loading.tsx          # Route-level loading fallback
│   └── page.tsx             # Main page composition
├── components/
│   ├── decorative/          # MandalaCorner, OrnamentalDivider, GoldSparkle, etc.
│   ├── sections/            # Header, Hero, About, Highlights, Schedule, Venue, Sponsors, Gallery, FAQ, Footer
│   └── ui/                  # LoadingScreen, MotionPrimitives (Reveal, SectionHeading)
└── data/
    └── eventData.ts         # Centralized event copy, schedule, venue, sponsors, gallery, FAQ
public/
└── images/
    ├── hero-monument.png
    ├── gallery/             # Event photography (.webp)
    └── logos/               # Official Amrita, ICPC Foundation, Jane Street, JetBrains logos
```

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Run ESLint
pnpm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

---

## Updating Content

All event metadata, schedule entries, venue details, sponsors, gallery items, and FAQs are centralized in `src/data/eventData.ts` so updates can be made without modifying layout components.
