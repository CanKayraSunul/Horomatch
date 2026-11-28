# HoroMatch — Watch Discovery & Horology Guide

> An independent, hobby-driven watch discovery and horological education web project built with pure HTML5, CSS3, and Vanilla JavaScript.

<!-- Once published on GitHub Pages, replace the link below with your live URL -->
**Live Site:** `https://<your-github-username>.github.io/horomatch/`

---

## About the Project

**HoroMatch** was independently designed and engineered out of a personal passion for mechanical and character-driven timepieces. Rather than pushing mainstream hype or operating as a commercial storefront, HoroMatch helps watch enthusiasts and curious newcomers explore horology through an interactive 3-tier watch matcher, a curated 36-watch archive, and an accessible technical guide.

Built with a **Swiss Horology Editorial** aesthetic, the entire platform runs **offline-first** with zero frameworks, zero external build tools, and zero backend dependencies.

---

## Key Features

- **3-Tier Dynamic Watch Matcher (`finder.html`):** An interactive, weighted scoring engine that narrows down user preferences across lifestyle, ergonomics, and horological taste to match from a verified database of 36 distinct timepieces.
- **Curated 36-Watch Database (`js/watches.js`):** Spans four core archetypes—*Art & Concept Dials*, *Field & Explorer*, *Vintage Dress & Bauhaus*, and *Heritage Divers & Chronographs*—complete with local photography (`img/watches/1.jpg`–`36.jpg`) and an automatic SVG schematic fallback.
- **Live Synchronized Hero Watch & Kinetic Rotor (`index.html`):** A custom mathematical SVG timepiece synced in real time to the user's local clock (`new Date()`) with smooth sweeping hands and an interactive skeletonized automatic winding rotor that responds to cursor motion.
- **Horology Guide & Complications (`horology.html`):** Includes a brief history timeline of watchmaking, an expandable *Horology 101* technical glossary (movements, lug-to-lug ergonomics, crystals, water resistance), a complications guide dynamically linked to real watches in the database, and a featured conversation on watch culture (*Fatih Altaylı & Horobox founder Serdar Oal*).
- **Universal Live Search:** Instant search across the sticky navigation bar covering all 36 watches, site pages, horology glossary terms, and complications.
- **Digital Contact & Feedback (`contact.html`):** Clean client-side form validation for watch suggestions and inquiries, paired with an embedded Istanbul map.
- **Fully Responsive:** Designed to scale cleanly from desktop editorial grids down to mobile viewports with a dedicated mobile navigation menu.

---

## Design System

HoroMatch follows a minimalist, razor-sharp editorial grid inspired by classical Swiss watch catalogs:

| Element | Specification |
| :--- | :--- |
| **Porcelain White** | `#FFFFFF` (Primary surface) |
| **Deep Midnight Navy** | `#0B192C` (Primary ink & dial accents) |
| **Brushed Brass** | `#C5A059` (Horological highlights & markers) |
| **Typography** | `Cormorant Garamond` (Display) · `Space Mono` (Technical metadata) · `Inter` (Body) |
| **Geometry** | Sharp `0px` corners and `1px` architectural hairline borders |

---

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** Pure CSS3 (Custom Properties, Grid, Flexbox)
- **Logic:** Modular Vanilla JavaScript (ES6+)
- **Graphics:** Custom inline SVG horological clockwork & favicon (`img/favicon.svg`)

---

## Project Structure

```text
horomatch/
├── index.html          # Editorial landing page & live synchronized hero watch
├── finder.html         # 3-tier Watch Matcher quiz & individual watch dossiers
├── horology.html       # Horology history timeline, 101 glossary, complications & video
├── corporate.html      # About HoroMatch & Creator story
├── contact.html        # Digital contact form, validation & Istanbul map
├── css/
│   └── style.css       # Unified Swiss Horology Editorial design system
├── js/
│   ├── watches.js      # Verified 36-watch database (WATCH_DATABASE)
│   └── app.js          # Matching engine, live clock/rotor, universal search & UI logic
├── img/
│   ├── favicon.svg     # Custom horological favicon
│   └── watches/        # Local watch photographs (1.jpg – 36.jpg)
└── README.md
```

---

## Running Locally

Because HoroMatch has no build step or dependencies, you can run it in seconds:

1. Clone or download the repository:
   ```bash
   git clone https://github.com/<your-github-username>/horomatch.git
   ```
2. Open `index.html` directly in any modern web browser.
3. *(Optional)* For the embedded YouTube player on `horology.html` to play inline rather than via the local fallback card, serve the folder through a local server (e.g., VS Code Live Server or `npx serve`).

---

## Author & Connect

Created by **Can Kayra Sunul** — Developer & Watch Enthusiast based in Istanbul.

- **Email:** [contacthoromatch@gmail.com](mailto:contacthoromatch@gmail.com)
- **LinkedIn:** [Can Kayra Sunul](https://www.linkedin.com/in/can-kayra-sunul-b92645324)
- **Instagram:** [@can_kayras](https://www.instagram.com/can_kayras/)

---

## Disclaimer

This is an independent, non-commercial hobby and educational project. All watch brand names, model names, reference numbers, and product imagery belong to their respective owners.
