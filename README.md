# Marwah Tech

Portfolio and agency website for **Marwah Tech** — built with React 19, Vite, and React Router.

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your environment variables if needed:
   ```bash
   cp .env.example .env
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:5173`.

## Test Contact API Locally (`vercel dev`)

The contact form submits to `/api/contact` (a Vercel Node.js serverless function in `api/contact.js` powered by Resend). Plain `vite` does not serve `/api/*` routes, so use the Vercel CLI to test it locally:

1. Install the Vercel CLI (if not already installed):
   ```bash
   npm i -g vercel
   ```
2. Add your `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` to `.env`.
3. Run:
   ```bash
   vercel dev
   ```
   Opens at `http://localhost:3000` with both the Vite frontend and `/api/contact` active.

## Build & Lint

```bash
npm run lint
npm run build
```

The production build outputs to `dist/`.

## Deploy on Vercel

1. Push this repository to **GitHub**.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the GitHub repository.
3. Configure Project Settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add environment variables from `.env.example` under **Project Settings → Environment Variables** (such as `VITE_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`).
5. Click **Deploy**. `vercel.json` handles SPA rewrites so deep links (`/projects`, `/about`, `/contact`, `/projects/:slug`) resolve cleanly.
