# Artistic Aesthetics — Deploy Checklist
**Run locally:** `npm install` then `npm run dev` → http://localhost:3000

**GitHub:** 1) Create an empty repo at github.com/new. 2) In this folder run:
`git init && git add . && git commit -m "Initial site" && git branch -M main && git remote add origin <your-repo-url> && git push -u origin main`

**Vercel (free):** 1) Sign in at vercel.com with GitHub. 2) Add New → Project → import the repo. 3) Leave defaults (Framework: Next.js) → Deploy. Every `git push` redeploys automatically.

**Your own photos:** 1) Copy images into `/public/images/` (e.g. `bridal-1.jpg`). 2) In `data/siteContent.js`, replace each Unsplash URL (marked `// REPLACE WITH YOUR OWN IMAGE`) with `"/images/bridal-1.jpg"`. 3) Commit and push.

**Edit prices, services, FAQs, WhatsApp number:** all in `data/siteContent.js` (prices are plain PKR numbers).
