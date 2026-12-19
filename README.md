# ASHQUANTIX – Technologies & Consulting (Official Website)

Static corporate website for **ASHQUANTIX – Technologies & Consulting** (*Engineering Intelligence. Empowering Innovation.*), built with **Astro**, **TypeScript**, and **Tailwind CSS**, and configured for automated **GitHub Pages** deployment via **GitHub Actions**.

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions build & GitHub Pages deployment
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/
│       ├── logo/               # Official logo assets (configure in src/data/site.ts)
│       ├── founder/            # Official founder photo (configure in src/data/site.ts)
│       ├── projects/           # Verified project screenshots
│       └── products/           # Product visuals when available
├── src/
│   ├── components/             # Reusable Astro UI components
│   ├── data/                   # Typed site, navigation, services, solutions, products, projects
│   ├── layouts/                # MainLayout.astro (metadata, header, footer)
│   ├── pages/                  # Static routes (/, /about/, /services/, /solutions/, /products/, /projects/, /career/, /contact/, /privacy/, /terms/, /404)
│   └── styles/
│       └── global.css          # Tailwind CSS v4 & brand design tokens
├── astro.config.mjs            # Static output, configurable SITE_URL & BASE_PATH, sitemap
├── package.json
└── tsconfig.json
```

---

## Prerequisites

- **Node.js** `>= 22.12.0` (tested with Node 22)
- **npm** `>= 10`
- A GitHub repository for GitHub Pages deployment

---

## Installation

```bash
npm install
```

---

## Local Development

Start the local development server:

```bash
npm run dev
```

Run Astro type and template checks:

```bash
npm run check
```

---

## Production Build

Build the static site into `dist/`:

```bash
npm run build
```

Preview the built `dist/` output locally:

```bash
npm run preview
```

### Testing with a GitHub Pages Subpath & Sitemap Locally

In PowerShell:

```powershell
$env:SITE_URL = "https://your-username.github.io"
$env:BASE_PATH = "/your-repo-name"
npm run build
```

In bash:

```bash
SITE_URL="https://your-username.github.io" BASE_PATH="/your-repo-name" npm run build
```

When `SITE_URL` is set, Astro generates canonical links, Open Graph URLs, and `dist/sitemap-index.xml`.

---

## Pre-Launch Configuration Checklist

Before publishing for commercial use, review and configure the following in the codebase:

1. **Company Email & Contact Form Endpoint** (`src/data/site.ts`):
   - Set `SITE_CONFIG.contactEmail` once an official company email address is provisioned.
   - Set `SITE_CONFIG.formEndpoint` to your chosen static form provider endpoint (such as Formspree or an API webhook). While empty, the Contact page clearly informs visitors that form delivery is not yet configured and directs them to LinkedIn.
2. **Official Logo & Founder Photograph** (`src/data/site.ts` & `public/images/`):
   - Place the official logo in `public/images/logo/` and set `SITE_CONFIG.logoPath`.
   - Place an official founder photo in `public/images/founder/` and set `SITE_CONFIG.founderPhotoPath`.
3. **Product Statuses** (`src/data/products.ts`):
   - Each product's `status` field is currently `'Coming Soon'`. Update to `'Beta'`, `'Available'`, or `'Live'` when a product reaches that stage.
4. **Projects Verification** (`src/data/projects.ts`):
   - Add verified `repositoryUrl`, `liveDemoUrl`, `architecture`, or `screenshotPath` values once public assets are ready.
5. **Legal Pages** (`src/pages/privacy.astro` and `src/pages/terms.astro`):
   - Replace the marked `[TO BE REVIEWED / CONFIGURED BEFORE LAUNCH]` sections with finalised entity, jurisdiction, and privacy contact details.

---

## GitHub Repository Configuration & GitHub Pages Deployment

1. Create a GitHub repository and push this project to the `main` branch.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Ensure workflow permissions allow deployment (the included `.github/workflows/deploy.yml` already specifies `pages: write`, `id-token: write`, and `contents: read`).
5. Push to `main` (or trigger **Actions → Deploy Ashquantix Website to GitHub Pages → Run workflow**).

The workflow automatically:
- Detects `<owner>.github.io` vs `<owner>.github.io/<repo>` and sets `SITE_URL` and `BASE_PATH` dynamically.
- Runs `npm ci` and `npm run build`.
- Uploads `./dist` and deploys it to GitHub Pages.

---

## Custom Domain Setup

To move from `https://<owner>.github.io/<repo>/` to a custom domain (for example `https://ashquantix.com`):

1. Configure your DNS records at your domain registrar to point to GitHub Pages (apex `A` records and/or `CNAME` record for `www`).
2. Add your domain under **Settings → Pages → Custom domain** in GitHub, or add a `public/CNAME` file containing your domain name (e.g., `ashquantix.com`).
3. Optionally set a repository variable `CUSTOM_DOMAIN_URL` (e.g., `https://ashquantix.com`) under **Settings → Secrets and variables → Actions → Variables**.
4. `.github/workflows/deploy.yml` automatically detects `CUSTOM_DOMAIN_URL` or `public/CNAME` and switches `BASE_PATH` to `/` with no layout or component redesign required.
