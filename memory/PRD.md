# JAD Ferrocements — Website Redesign

## Original Problem Statement
Redesign the existing website https://www.jadferrocements.com/ for **JAD Ferrocements (Aakanksha Enterprises)** — a Mumbai-based civil engineering company specialising in Ferrocement technology with 30+ years of practice. Current site is a 90s-style table-based layout. User wants a modern, premium, professional engineering aesthetic with all original content preserved.

## User Choices (Iteration 1)
1. Build type: **Modern multi-page redesign** (Home, Profile, Services, Applications, Enquiry, Contact)
2. Enquiry form: **Static** — frontend-only, success toast on submit
3. Design: **Modern premium engineering aesthetic** — agent decides visuals
4. Content: **Use all original content** from existing site
5. Extras: defaults

## Architecture
- **Frontend only** (React 19 + React Router 7 + Tailwind + Shadcn-style sonner toast + lucide-react icons). Backend untouched.
- **Design system**: Swiss/Industrial — Space Grotesk (display) + IBM Plex Sans (body) + IBM Plex Mono (technical labels). Monochrome (#FFFFFF / #09090B / zinc greys) with single rust accent (#C2410C). Sharp edges (rounded-none), grid borders, exposed structural feel.
- **Routing**: `/`, `/profile`, `/services`, `/applications`, `/enquiry`, `/contact`, `*` (404).
- **Content**: centralised in `/app/frontend/src/data/content.js` — COMPANY, NAV_LINKS, SERVICES (21), APPLICATIONS (24), COMPARISON, STATS.

## User Personas
- **Property developers / builders** evaluating Ferrocement vs RCC/Steel for high-rise projects.
- **Industrial / municipal clients** needing water tanks, waterproofing, repairs and rehabilitation.
- **Architects / civil engineers** researching the founder's track record and innovations.
- **Rural / infra contractors** for irrigation, marine, bridges, low-cost housing.

## Core Requirements (Static)
- 6-page multi-page site, mobile-responsive, fast static frontend.
- Faithful preservation of original content (founder bio, 21 services, 24 applications, comparison data).
- Static enquiry form with client-side validation.
- Visual identity that signals decades of credibility and engineering rigour.

## What's Been Implemented (Jan 2026)
- ✅ Multi-page React Router site with shared `Layout` (Navbar + Footer + scroll-to-top on route change).
- ✅ **Home** — hero (dark, bold display type, rust CTA), stats bar (4 KPIs), intro, 9-card services preview grid, full Ferrocement/RCC/Steel comparison table, marquee ticker of all 24 applications, dual CTA card section.
- ✅ **Profile** — hero with founder portrait, founder bio, 4-step practice timeline, impact list.
- ✅ **Services** — 21 service cards in a Bento grid (image + grayscale-on-default + hover-color), Inbuilt Formwork highlight section.
- ✅ **Applications** — 24 numbered application cards, "domains under preparation" section.
- ✅ **Enquiry** — left-side direct contact details + right-side static form (name, email, phone, subject select, message textarea), client validation, sonner success/error toasts.
- ✅ **Contact** — 4 contact-info cards (address, phone, fax, email) + embedded Google Maps iframe of Chembur Naka.
- ✅ **404 page** with on-brand styling.
- ✅ data-testid attributes on every interactive / key informational element.
- ✅ Testing agent: 100% frontend pass rate, no console errors.

## Files Created / Modified
- `frontend/public/index.html` — Google Fonts (Space Grotesk, IBM Plex Sans, IBM Plex Mono), title.
- `frontend/src/index.css` — fonts, CSS variables, marquee, reveal animation, grain texture utility.
- `frontend/tailwind.config.js` — fontFamily extensions, custom colors (rust, onyx, concrete).
- `frontend/src/App.js` — router with 6 routes + Layout + Toaster.
- `frontend/src/components/{Layout,Navbar,Footer,SectionHeader}.jsx`.
- `frontend/src/pages/{Home,Profile,Services,Applications,Enquiry,Contact,NotFound}.jsx`.
- `frontend/src/data/content.js` — single source of truth for all site content.

## Backlog / Next Action Items
- **P1** — Wire enquiry form to a real backend (FastAPI + MongoDB) and/or email (SendGrid/Resend integration).
- **P1** — Add a **Project Gallery / Case Studies** page with photographs of completed Ferrocement projects (water tanks, high-rises, marine work).
- **P2** — Downloadable PDF brochure & spec sheets per service.
- **P2** — Client testimonials, certifications, government empanelment logos.
- **P2** — WhatsApp click-to-chat floating button (`+91 93230 00039`).
- **P2** — Hindi / Marathi language toggle for Maharashtra clients.
- **P3** — Blog / press section (founder has presented papers in international seminars — surface them).
- **P3** — SEO meta tags, structured data, sitemap, OG images per page.

## P0 Remaining
None — MVP redesign is complete and tested.
