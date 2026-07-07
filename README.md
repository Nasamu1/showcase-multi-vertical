# ✦ Showcase

Four production-style website templates — a **real-estate marketplace**, a **private school**, an **e-commerce storefront** and a **bookstore** — living inside one React app, sharing a single glassmorphism design system and n8n-ready form automation.

Built with **Vite + React 18 + React Router 6 + Tailwind CSS 3 + Framer Motion**, plus locally implemented [React Bits](https://reactbits.dev)–style components (blur-text reveals, particle backgrounds, count-up stats, glow buttons, spotlight cards).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
```

---

## Design system

- **Glassmorphism**: `.glass` / `.glass-strong` utility classes (frosted blur, hairline `white/10` border, deep soft shadow) defined in `src/index.css`, used by the `GlassCard`, `GlowCard`, nav, drawer and toast primitives.
- **Dark "ink" base + one accent per vertical**, defined as Tailwind theme extensions in `tailwind.config.js`:

  | Vertical | Accent scale | Hex (400) |
  |---|---|---|
  | Real estate (`Havenly`) | `estate-*` | `#34d399` emerald |
  | School (`Northbridge`) | `school-*` | `#a78bfa` violet |
  | E-commerce (`Kesho`) | `shop-*` | `#fbbf24` amber |
  | Bookstore (`Foliage`) | `books-*` | `#fb7185` rose |

  Each vertical layout sets `--accent` as a CSS variable, which every **shared** component (nav, glow button, glow card, particles) reads — so shared code stays vertical-agnostic.
- **Typography**: Space Grotesk (display) + Inter (body), bold headlines, generous whitespace.
- **Motion**: scroll-triggered fade/slide reveals (`Reveal`), morphing sticky nav (transparent → frosted glass on scroll), blur-text hero reveals, count-up stats, seamless infinite marquees (used in **all four** verticals + the landing page), cursor-following accent glow on interactive cards.

## Route structure

| Route | What it is |
|---|---|
| `/` | Showcase landing — glass cards linking to all four templates |
| `/real-estate` | Property marketplace: search/filter hero, featured grid, infinite listings carousel, agents, booking form |
| `/real-estate/property/:id` | Property detail + pre-filled "Book a Viewing" form |
| `/school` | Private school: hero, count-up stats strip, programs grid, news/events, multi-step admissions form |
| `/ecommerce` | Storefront: category grid, filterable/sortable catalog, brand marquee |
| `/ecommerce/product/:id` | Product detail with variant/colour selector → slide-in glass cart drawer → checkout |
| `/books` | Bookstore: spotlight hero, infinite "New Releases" carousel, genre filter grid, waitlist form |
| `/books/book/:id` | Book detail + "Notify me" waitlist |

## Folder structure

Each vertical is isolated so it can be split into a standalone project later — `sites/<vertical>/` imports **only** from `shared/`, never from a sibling vertical.

```
src/
├─ shared/                      # the ONLY cross-vertical code
│  ├─ components/               # NavShell, Footer, SiteLayout, GlassCard,
│  │                            # GlowCard, Marquee, Reveal, Toast
│  ├─ reactbits/                # BlurText, Particles/AccentBlobs, GlowButton, CountUp
│  └─ lib/                      # webhook.js (n8n form-POST) + currency.js (USD formatting)
├─ landing/Landing.jsx          # "/" hub page
└─ sites/
   ├─ real-estate/              # Layout + pages/ + components/ + data.js
   ├─ school/
   ├─ ecommerce/                # incl. scoped CartContext + CartDrawer
   └─ books/
```

To extract a vertical: copy `src/sites/<vertical>/` + `src/shared/` into a fresh Vite app, keep the Tailwind config, and mount its layout at `/`.

## Form automation (n8n)

Every form POSTs **flat JSON** to `${VITE_N8N_WEBHOOK_URL}<path>` via `src/shared/lib/webhook.js`, shows a loading state, and reports success/failure with a toast. Copy `.env.example` → `.env` and set your n8n base URL.

> **Dev mock:** when `VITE_N8N_WEBHOOK_URL` is unset, submissions go to a built-in mock endpoint (`/mock-n8n/*`, see `vite.config.js`) that logs the payload to the Vite terminal and returns 200 — so the whole flow is testable offline.

Intended workflow for every form: **Webhook → Google Sheets (log row) → Gmail (confirmation email) → WhatsApp Cloud API (staff notification)** — noted in a comment above each form component.

### Webhook paths & payloads

Every payload also includes `form` (the path suffix) and `submittedAt` (ISO timestamp), added automatically by the helper.

| Path suffix | Sent from | Payload fields |
|---|---|---|
| `/real-estate-viewing` | Book a Viewing (`sites/real-estate/components/BookViewingForm.jsx`) | `name`, `email`, `phone`, `propertyId`, `propertyTitle`, `date`, `message` |
| `/school-admission` | Multi-step Apply Now (`sites/school/components/AdmissionsForm.jsx`) | `studentName`, `dateOfBirth`, `gradeLevel`, `currentSchool`, `guardianName`, `guardianEmail`, `guardianPhone`, `startTerm`, `notes` |
| `/ecommerce-order` | Cart drawer checkout (`sites/ecommerce/components/CartDrawer.jsx`) | `name`, `email`, `phone`, `address`, `city`, `state`, `zip`, `paymentMethod`, `itemsSummary` (e.g. `"2× Court Low '86 (US 10 / Forest); 1× Go Buds Mini (Citrus)"`), `itemCount`, `total`, `currency` (`"USD"`) |
| `/bookstore-restock-alert` | Notify Me waitlist (`sites/books/components/NotifyForm.jsx`) | `name`, `email`, `bookId`, `bookTitle`, `bookAuthor` |

### Wiring it to n8n

1. In n8n, create one workflow per path above, each starting with a **Webhook node** (method `POST`, path = suffix without the leading slash).
2. Add **Google Sheets → Append Row**, mapping the payload fields to columns.
3. Add **Gmail → Send Email** to the submitter's `email`/`guardianEmail`.
4. Add **WhatsApp Cloud API → Send Message** to the relevant staff number.
5. Set `VITE_N8N_WEBHOOK_URL` to your instance's webhook base (e.g. `https://you.app.n8n.cloud/webhook`) and rebuild.

## Notes

- Imagery uses `picsum.photos` seeds as stand-ins — swap for real assets per client.
- All data is mock data local to each vertical (`sites/<vertical>/data.js`).
