<div align="center">

# 💍 MAISON Auréa Prestige — Luxury Jewelry Store

### A responsive, multi-page front-end e-commerce concept for a fictional fine-gold jewelry house

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![No Framework](https://img.shields.io/badge/Framework-None%20(Vanilla)-informational)](#technologies-used)

[Live Demo](#demo) · [Screenshots](#screenshots) · [Features](#features) · [Installation](#installation-guide) · [Architecture](#project-architecture)

</div>

---

## 📖 Overview

**MAISON Auréa Prestige** is a fully static, multi-page front-end website built for a fictional luxury gold jewelry house. It was designed and coded from scratch as a **front-end engineering showcase**, demonstrating multi-page site architecture, dynamic client-side product rendering, interactive UI patterns, and a cohesive editorial design system — all without a JavaScript framework or a backend server.

The project simulates a real jewelry e-commerce experience end-to-end:

- A cinematic homepage with a rotating hero slideshow and brand storytelling
- Six distinct product collections (Bridal, Everyday Elegance, Statement, Heritage, Men's, Limited Editions)
- A dynamic **product detail page** that renders any of **91 individual products** from a single template using URL query parameters
- Client-side **search, sort, and pagination** on every collection page
- A **wishlist** system persisted with `localStorage`
- A mock **checkout drawer**, **appointment booking form**, and **consultation request form**

> ⚠️ This is a **front-end only** project. There is no backend, no database, and no real payment processing — all "submissions" (booking, checkout, appointment requests) are simulated in the browser for demonstration purposes. See [Important Notes](#-important-notes) below.

---

## 🎬 Demo

> 🔗 **Live Demo:** [Add your GitHub Pages / Netlify / Vercel link here]

```
https://<your-username>.github.io/<your-repo-name>/
```

*(Deploy instructions are provided in the [Installation Guide](#installation-guide) below.)*

---

## 🖼️ Screenshots

> Replace the placeholders below with real screenshots (recommended size: 1280×800px). Store them in a `/screenshots` folder at the repo root.

| Homepage | Collections Grid |
|---|---|
| ![Homepage](./screenshots/homepage.png) | ![Collections](./screenshots/collections.png) |

| Product Detail | Booking Page |
|---|---|
| ![Product Detail](./screenshots/product-detail.png) | ![Booking](./screenshots/booking.png) |

| Mobile View | Wishlist Drawer |
|---|---|
| ![Mobile](./screenshots/mobile.png) | ![Wishlist](./screenshots/wishlist.png) |

---

## ✨ Features

- 🏠 **Cinematic Homepage** — auto-rotating hero slideshow with dynamic title/price overlay, featured-piece spotlight, brand story, craftsmanship stats, and client testimonials
- 🗂️ **6 Curated Collections** — Bridal, Everyday Elegance, Statement Pieces, Heritage, Men's Collection, and Limited Editions, each with its own hero and product grid
- 🔎 **Live Search & Suggestions** — real-time product filtering with a dropdown of matching suggestions as the user types
- ↕️ **Sorting & Pagination Controls** — sort by price (low/high) or name (A–Z/Z–A), and limit the number of visible items (6 / 12 / 18 / 24 / All)
- 🧾 **Dynamic Product Detail Page** — a single `product-detail.html` template renders any of 91 products via a `?item=<slug>` query parameter, backed by an in-page JavaScript product database
- 🎛️ **Interactive Product Configurator** — live price recalculation based on selected material (Yellow/White/Rose/18k Gold) and size
- ❤️ **Persistent Wishlist** — "like" any product; likes are stored in `localStorage` and rendered in a slide-out wishlist drawer across sessions
- 🛒 **Mock Checkout Drawer** — a "Buy Now" flow that summarizes the selected configuration and simulated order total
- 📅 **Appointment Booking System** — a dedicated `booking.html` page with a full consultation request form and simulated confirmation screen
- 📱 **Fully Responsive Design** — custom breakpoints and a mobile slide-in navigation drawer with overlay
- 🎨 **Cohesive Design System** — a CSS custom-property (design token) system for color, typography, and spacing, ensuring visual consistency across all 10 pages
- 🖋️ **Editorial Typography** — pairs `Cormorant Garamond` (serif, display) with `DM Sans` (sans-serif, body) via Google Fonts

---

## 🛠️ Technologies Used

| Category | Technology |
|---|---|
| Markup | HTML5 (semantic elements) |
| Styling | CSS3 (Custom Properties, Flexbox, CSS Grid, Media Queries) |
| Scripting | Vanilla JavaScript (ES6+, DOM APIs, `localStorage`, `URLSearchParams`) |
| Fonts | Google Fonts — Cormorant Garamond & DM Sans |
| Tooling | None required — no bundler, framework, or package manager |
| Hosting | Any static host (GitHub Pages, Netlify, Vercel, S3, etc.) |

**No frameworks, libraries, or build tools are used.** Every interactive feature (slideshow, filtering, wishlist, dynamic rendering, forms) is implemented in plain JavaScript.

---

## 📁 Folder Structure

```
maison-aurea-prestige/
│
├── index.html                  # Homepage (hero, featured piece, collections, story, testimonials)
├── collections.html            # "All Collections" overview grid
├── bridal-collection.html      # Bridal collection listing (24 products)
├── everyday-elegance.html      # Everyday Elegance collection listing (12 products)
├── statement-pieces.html       # Statement Pieces collection listing (18 products)
├── heritage-collection.html    # Heritage collection listing (12 products)
├── men's-collection.html       # Men's collection listing (15 products)
├── limited-editions.html       # Limited Editions collection listing (10 products)
├── product-detail.html         # Dynamic single-product page (91-product JS database)
├── booking.html                # Appointment / consultation booking page
│
├── style.css                   # Global design system + all page styles (~2,200 lines)
├── scripts.js                  # Shared interactivity: nav, slideshow, search/sort/filter, forms
│
├── images/                     # ~106 product photos, hero images, avatars, and logo
│   ├── logo.png
│   ├── maison-hero-0*.jpg
│   ├── bridal-ring-*.jpg/png
│   ├── everyday-ring-*.png
│   ├── statement-ring-*.png
│   ├── heritage-ring-*.png
│   ├── limited-ring-*.png
│   ├── mens-ring-*.png
│   └── avatar-0*.jpg
│
├── screenshots/                # (create this) images used in the README
├── LICENSE
├── .gitignore
└── README.md
```

> 💡 The project currently ships inside a `Jewelry Store/` parent folder. When initializing the Git repository, move all files (`*.html`, `style.css`, `scripts.js`, `images/`) to the **repository root** so relative paths resolve correctly on GitHub Pages and other static hosts.

---

## 🚀 Installation Guide

### Requirements

Because this is a 100% static front-end project, requirements are minimal:

- A modern web browser (Chrome, Firefox, Edge, or Safari — last 2 major versions)
- *(Optional, recommended)* A code editor such as [VS Code](https://code.visualstudio.com/)
- *(Optional, recommended)* [Python 3](https://www.python.org/) **or** [Node.js](https://nodejs.org/) if you want to run a local development server instead of opening files directly

There is **no** runtime, framework, database, or package dependency required to run this project.

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Creating a Virtual Environment

**Not applicable to this project.** This is a static HTML/CSS/JavaScript site with zero server-side dependencies — there is no `requirements.txt`, no Python backend, and no Node package to isolate. A virtual environment (`venv`, `conda`, etc.) is unnecessary.

*If you plan to extend this project with a real backend (e.g., Node/Express for the booking form, or a Python/Flask API), you would create an environment at that point, for example:*

```bash
# Only needed if you add a Python backend later
python -m venv venv
source venv/bin/activate      # macOS/Linux
venv\Scripts\activate         # Windows
```

### 3. Installing Dependencies

**None required.** The site has no `package.json`, no `npm install` step, and no external libraries beyond the Google Fonts CDN link already referenced in each HTML `<head>`.

*Optional — if you'd like live-reloading during development:*

```bash
npm install -g live-server
```

### 4. Running the Application

**Option A — Open directly in the browser (simplest):**

```bash
# macOS
open index.html

# Windows
start index.html

# Linux
xdg-open index.html
```

**Option B — Serve locally (recommended, avoids path/CORS quirks):**

```bash
# Using Python 3
python -m http.server 8000
# Then visit http://localhost:8000

# OR using Node's live-server (optional dependency above)
live-server
```

### 5. Deploying

Since this is a static site, it can be deployed to any static host with zero configuration:

- **GitHub Pages:** Settings → Pages → Deploy from branch (`main`, root)
- **Netlify / Vercel:** Drag-and-drop the project folder or connect the Git repo
- **Any static host:** Upload the contents as-is (no build step required)

---

## 🔑 Environment Variables

**None.** This project does not use any `.env` file, API keys, or secrets. All content (prices, product descriptions, contact details) is hardcoded directly into the HTML/JS for demonstration purposes.

---

## ⚙️ Configuration

Everything editable lives directly in the source files — there is no separate config file:

| What to change | Where |
|---|---|
| Brand colors, fonts, spacing | CSS custom properties at the top of `style.css` (`:root { ... }`) |
| Product catalog (name, price, image, description, sizes) | The `products` JavaScript object inside `product-detail.html` |
| Collection listings (cards shown per category page) | The relevant `<div class="bridal-item">` blocks in each `*-collection.html` / `*-pieces.html` file |
| Contact info, address, hours | `.contact-details` section in `index.html` and the footer in every page |
| Hero slideshow images/copy | `.hero-slide` elements in `index.html` |
| Slideshow rotation speed | The `4000` (ms) interval inside the `setInterval()` call in `scripts.js` |

---

## 🔌 API Setup

**Not applicable — this project makes no external API calls.** All "submit" actions (appointment request, booking confirmation, purchase form) use `event.preventDefault()` and render a simulated success message entirely in the browser; nothing is sent over the network.

To make the forms functional in a real deployment, you would wire them to a service such as:

- [Formspree](https://formspree.io/) or [Getform](https://getform.io/) (no-backend form handling)
- [EmailJS](https://www.emailjs.com/) (client-side email delivery)
- A custom backend endpoint (Node/Express, Python/Flask, etc.) that accepts the form `POST` and persists/emails the submission

---

## 💻 Usage

1. Open `index.html` to land on the homepage.
2. Click **"Explore Collections"** or any collection tile to browse a category.
3. Use the **Search**, **Sort**, and **Show** controls at the top of any collection page to filter products.
4. Click **"Inquire"** on any product card to open its dedicated detail page.
5. On the product page, choose a **material** and **size** — the price updates live.
6. Click the **heart icon** to add/remove the item from your wishlist (persisted via `localStorage`).
7. Click **"Buy Now"** to preview the mock checkout summary drawer.
8. Click **"Book Appointment"** in the header to fill out the consultation booking form.

---

## 📸 Example Screenshots

```markdown
![Homepage Hero](./screenshots/hero.png)
![Product Grid](./screenshots/grid.png)
![Product Detail Configurator](./screenshots/configurator.png)
![Wishlist Drawer](./screenshots/wishlist-drawer.png)
![Mobile Navigation](./screenshots/mobile-nav.png)
```

---

## 🏗️ Project Architecture

This project follows a **static Multi-Page Application (MPA)** architecture rather than a Single-Page Application:

```
┌─────────────────────────────────────────────────────────┐
│                        Browser                           │
│                                                           │
│  index.html ──┬──> collections.html ──┬──> bridal-collection.html
│               │                       ├──> everyday-elegance.html
│               │                       ├──> statement-pieces.html
│               │                       ├──> heritage-collection.html
│               │                       ├──> men's-collection.html
│               │                       └──> limited-editions.html
│               │                              │
│               │                              ▼
│               │                    product-detail.html?item=<slug>
│               │                              │
│               │                    (reads `products` JS object,
│               │                     renders matching entry)
│               │
│               └──> booking.html
│
│  Shared assets: style.css (design system) + scripts.js (behavior)
└─────────────────────────────────────────────────────────┘
```

**Key architectural characteristics:**

- **No client-side router** — navigation between pages is native `<a href>` browser navigation (full page loads).
- **State via URL, not a store** — the product detail page derives its content entirely from the `?item=` query string, read with `URLSearchParams`, rather than from any global app state.
- **In-memory "database"** — the 91-product catalog is a plain JavaScript object literal embedded directly in `product-detail.html`; there is no external JSON file or API.
- **Progressive enhancement pattern** — core content (product cards, prices, images) is present in static HTML; JavaScript only adds interactivity (filtering, wishlist, price recalculation) on top.
- **Persistence via `localStorage`** — the wishlist is the only piece of client-side persisted state, keyed as `liked_<product-slug>`.

---

## 🧩 Code Structure

| File | Responsibility |
|---|---|
| `index.html` | Homepage: hero slideshow, featured piece, collection previews, brand story, craftsmanship stats, testimonials, contact/appointment form |
| `collections.html` | Grid overview linking out to all 6 collection pages |
| `bridal-collection.html`, `everyday-elegance.html`, `statement-pieces.html`, `heritage-collection.html`, `men's-collection.html`, `limited-editions.html` | Category-specific product grids, each with identical search/sort/show controls (`#searchInput`, `#sortSelect`, `#showSelect`) and a `.bridal-grid` / `.bridal-item` structure reused across all six pages |
| `product-detail.html` | Single dynamic product template + inline `<script>` containing the full 91-item product database, price configurator, wishlist logic, and mock checkout drawer |
| `booking.html` | Standalone appointment booking form with a simulated confirmation state |
| `style.css` | Centralized design system: CSS custom properties (`:root`), typography scale, layout primitives (Grid/Flexbox), component styles, and ~14 responsive media queries |
| `scripts.js` | Shared behavior loaded on every page: header scroll state, mobile nav drawer, homepage hero slideshow, and collection search/sort/filter logic |

---

## 🔭 Future Improvements

See the full [Suggested Improvements](#-suggested-improvements-roadmap) list for 20+ prioritized ideas. Highlights:

- Fix broken image references and dead links (see [Important Notes](#-important-notes))
- Extract the 91-product catalog into a shared `products.json` consumed by every page
- Replace duplicated inline styles with reusable CSS utility classes
- Add real form handling (Formspree/EmailJS) or a lightweight backend
- Add automated testing (Playwright/Cypress) and CI (GitHub Actions)
- Migrate to a component-based framework (React/Vue/Astro) if the project grows

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. **Fork** the repository
2. **Create a branch:** `git checkout -b feature/your-feature-name`
3. **Commit your changes:** `git commit -m "Add: your feature description"`
4. **Push to your branch:** `git push origin feature/your-feature-name`
5. **Open a Pull Request** describing your changes

Please keep pull requests focused (one feature/fix per PR) and follow the existing code style (2-space HTML/CSS indentation, `camelCase` JS variables).

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

> ⚠️ **Note:** The MIT License covers the source code (HTML/CSS/JS) only. It does **not** automatically cover the contents of `/images`. Verify the licensing/origin of the photos before reusing this project commercially or publicly (see [Important Notes](#-important-notes)).

---

## 👤 Author

**[Your Name]**

- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [your-name](https://linkedin.com/in/your-name)
- Portfolio: [yourwebsite.com](https://yourwebsite.com)

---

## ⚠️ Important Notes

A source-code review surfaced a few issues worth fixing before treating this as production-ready. They don't prevent the site from working overall, but they do affect correctness:

1. **Broken image references (`index.html`, `collections.html`)** — several `<img>` tags point to `images/maison-auréa-prestige-XX.jpg`, but the actual files on disk are named `images/maison-aur#U00e9a-prestige-XX.jpg` (a filename-encoding artifact, likely introduced when the project was zipped on Windows). These images currently fail to load. **Fix:** rename the files in `/images` to match the accented filename referenced in HTML (or vice versa), and confirm they render correctly in the target OS/hosting environment.
2. **Broken footer links** — `booking.html` and `collections.html` link to `bridal.html` in the footer, but the real file is `bridal-collection.html`.
3. **Two broken product deep-links** in `bridal-collection.html` — `?item=aurora Petite Ring` (contains spaces/capitals) and `?item=titan-s-link-bracelet` don't match their corresponding keys in the `products` object (`aurora-petite-ring` and `titans-link-bracelet`), so those two "Inquire" buttons load an incorrect/default product.
4. **Unguarded DOM query in `scripts.js`** — `document.getElementById('appointmentForm').addEventListener(...)` runs unconditionally with no null check, throwing a console error on every page other than `index.html` (which is the only page containing `#appointmentForm`).
5. **Duplicate/conflicting event logic in `scripts.js`** — a second, redundant `DOMContentLoaded` listener re-implements search/sort/filter logic that's already handled earlier in the same file, causing duplicate event bindings on collection pages.
6. **No SEO meta tags** — none of the 10 pages include a `<meta name="description">` or Open Graph tags.
7. **All forms are simulated** — appointment requests, bookings, and checkout do not send data anywhere; they only display a client-side "success" message.
8. **Image asset licensing is unverified** — confirm the source/license of every file in `/images` (stock photography, AI-generated, or original) before any commercial use, and update the LICENSE notes accordingly.

These are documented transparently so the repository accurately represents the project's current state. See the [Suggested Improvements](#-suggested-improvements-roadmap) section for a prioritized fix list.

---

## 🗺️ Suggested Improvements Roadmap

1. Fix the `maison-auréa-prestige-*.jpg` broken image filenames
2. Fix the `bridal.html` broken footer links (→ `bridal-collection.html`)
3. Fix the two malformed `?item=` product slugs in `bridal-collection.html`
4. Add a null-check guard around the `#appointmentForm` listener in `scripts.js`
5. Remove the duplicate/redundant `DOMContentLoaded` block in `scripts.js`
6. Add `<meta name="description">` and Open Graph tags to every page
7. Add `width`/`height` attributes to all `<img>` tags to prevent layout shift
8. Add proper `alt` text audits across all product images
9. Rename `men's-collection.html` → `mens-collection.html` for URL safety
10. Extract the 91-product catalog from inline `<script>` into a shared `products.json`
11. Extract duplicated header/footer markup into a templating approach (e.g., 11ty, Astro, or a simple JS include)
12. Consolidate the six near-identical collection pages into one templated `collection.html?category=` page
13. Add a proper 404 page
14. Add form validation feedback (inline errors, not just `required`)
15. Wire the booking/appointment forms to Formspree or EmailJS for real submissions
16. Add loading skeletons/placeholders for product images
17. Add unit/E2E tests (Playwright or Cypress) for the search/sort/wishlist logic
18. Set up GitHub Actions CI to lint HTML/CSS/JS on every push
19. Add a `sitemap.xml` and `robots.txt` for SEO
20. Optimize and compress images (convert PNG product photos to WebP/AVIF)
21. Add dark mode support via a CSS custom-property theme toggle
22. Migrate to a component framework (React, Vue, or Astro) with a real product API/backend for full e-commerce functionality (cart, payments via Stripe, order history)

---

<div align="center">

Made with 🖤 as a front-end engineering & portfolio project.

</div>
