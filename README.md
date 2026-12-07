# Aarohan Counselling & Guidance Center

Public website for **Aarohan Counselling & Guidance Center** (Palghar West), deployed on Cloudflare Pages (`https://aarohan-uct.pages.dev`) with Cloudflare Pages Functions + D1 (`aarohan-db`).

## Local Development
```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages
```bash
npm run build
npx wrangler pages deploy dist --project-name=aarohan --branch=main
```
