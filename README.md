# Abhishek Meena — Portfolio v2

Minimal, fast single-page developer portfolio built with **Vite**, **React**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion** (`LazyMotion` + `domMax`), ready for **Cloudflare** static deployment.

## Local Development

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npm run typecheck
npm run build
npm run preview
```

## Before Deploying

1. Update `email` in `src/data/portfolio.ts` with your real contact email.
2. Add/update any newer projects in `src/data/portfolio.ts`.
3. Optionally optimize `public/me.jpg` to a ~256×256 WebP for an even smaller initial payload.

## Deploy on Cloudflare

### Option A: Cloudflare Dashboard (GitHub)
- Connect this repository to Cloudflare Workers & Pages.
- Build command: `npm run build`
- Output directory: `dist`

### Option B: Wrangler CLI
```bash
npx wrangler deploy
```

Uses `wrangler.jsonc` (Static Assets) and `public/_headers` (security + caching headers).
