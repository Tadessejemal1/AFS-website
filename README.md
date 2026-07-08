# AFS International — Website

Ethiopia's premier automotive fleet services site — fleet management, maintenance, and EV readiness for diplomatic, NGO, government, and private-sector operators.

## Live site

**https://benevolent-kulfi-47028d.netlify.app** (password: `My-Drop-Site` until claimed)

Target production URL: **https://afs-fleet-ethiopia.netlify.app** — claim the deploy in [Netlify Drop](https://app.netlify.com/drop/benevolent-kulfi-47028d) within 60 minutes, then set the site name to `afs-fleet-ethiopia` and add `VITE_SITE_URL=https://afs-fleet-ethiopia.netlify.app` in Site settings → Environment variables.

## Stack

- [TanStack Start](https://tanstack.com/start) + React 19
- Tailwind CSS 4
- Vite + Nitro (static prerender for Netlify)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

## Build

```bash
npm run build          # SSR server build (Lovable / Cloudflare)
npm run build:netlify  # Static prerender for Netlify
```

## Deploy to Netlify

The repo includes `netlify.toml`. Connect the repository in Netlify or deploy from the CLI:

```bash
npm run build:netlify
npx netlify-cli deploy --prod --dir=.output/public
```

Set `VITE_SITE_URL` in Netlify environment variables to your production URL (for canonical and Open Graph tags).

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About AFS |
| `/services` | Services |
| `/industries` | Industries |
| `/facilities` | Workshops & Facilities |
| `/sustainability` | Sustainability |
| `/clients` | Clients |
| `/contact` | Book an Inspection |
# AFS-website
