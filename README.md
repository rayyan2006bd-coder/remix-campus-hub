# Remix: Student Campus Hub

A single-page student life dashboard built around a restrained, Swiss-Modern design system — deep ink-blue accent, warm-gray neutrals, and a strict type/spacing scale instead of default AI-generated gradients and glassmorphism.

## Modules

- **Overview** — live campus clock, quick metrics, alert ticker
- **Housing** — filterable listings with a side-by-side comparison panel
- **Storage** — locker grid with access-code generator and mock temperature/humidity readout
- **Safety** — SOS alert with countdown + GPS broadcast, one-tap contact dialing
- **Career** — application pipeline, resume upload simulator, mock interview prompts
- **Transit** — shuttle countdowns and a generated boarding pass (QR + barcode)
- **Nutrition** — protein progress ring and a 7-day Recharts bar chart
- **Marketplace** — peer classifieds with category/condition filters and offer validation
- **Laundry** — machine booking with a live circular cycle countdown

Currency throughout is Bangladeshi Taka (৳).

**Live demo:** https://rayyan2006bd-coder.github.io/remix-campus-hub/

## Stack

Vite · React 19 · TypeScript · Tailwind CSS (custom theme via CSS variables) · Framer Motion · Recharts · Lucide

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build    # production build
npm run lint      # oxlint
```

## Design system

Tokens live in [`src/index.css`](src/index.css) (light/dark via CSS variables) and [`tailwind.config.js`](tailwind.config.js). Shared UI primitives (Button, Card, Badge, Modal, Field, Segmented, etc.) live in [`src/design/ui.tsx`](src/design/ui.tsx). Shared types are declared in [`src/types.ts`](src/types.ts).

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds the app and publishes `/dist` to GitHub Pages.

The Vite `base` in [`vite.config.ts`](vite.config.ts) is set to `/remix-campus-hub/` so
assets resolve under the Pages sub-path. If you rename the repo, update `base` to match.

## Contributors

- Luffy

## License

MIT — see [LICENSE](LICENSE).
