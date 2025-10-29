# Ramply Marketing Site

A streamlined Next.js application for the Ramply marketing website and operator tool library. The project is optimized for
Vercel deployment with a minimal dependency footprint.

## Tech stack

- [Next.js 14](https://nextjs.org/) with the App Router
- React 18 with strict mode enabled
- Static CSS design system powered by CSS variables (no runtime CSS dependencies)

## Getting started

```bash
pnpm install
pnpm dev
```

The site runs at `http://localhost:3000`. Update the content in the `app/` directory and component styles in `app/globals.css`.

## Available scripts

- `pnpm dev` – start the local development server
- `pnpm build` – create an optimized production build
- `pnpm start` – run the production build locally
- `pnpm lint` – run Next.js ESLint checks

## Deploying to Vercel

1. Create a new repository and push this codebase.
2. In Vercel, import the repository and select the default Next.js build preset.
3. Set the install command to `pnpm install` (Vercel detects the `packageManager` setting automatically).
4. Trigger a deployment. The site is fully static and ready for preview and production environments out of the box.

## Structure

```
app/                Application routes and pages
components/         Layout primitives shared across pages
lib/data.ts         Shared marketing copy blocks and data arrays
public/             Static assets
```

Feel free to customize the copy, imagery, and color palette to match your brand needs.
