# Rabina Mahato — Makeup Portfolio & Academy

A responsive, multi-page static portfolio website built for **Rabina Mahato** (Rabina Mahato Makeup & Academy), recreating the accessible information architecture, visual tone, and editorial experience of the reference portfolio (`https://rekhakrishnamurthy.com/portfolio`) under the new brand identity.

## 1. What the Website Does
This site showcases bridal, engagement, party, non-bridal, editorial, fashion, groom, and academy classwork photography alongside service details, HD vs. airbrush comparisons, academy courses, an interactive client-side look planner, beauty journal guides, testimonials, global search, saved moodboard bookmarks, FAQs, legal policies, and a validated demo enquiry form.

## 2. Reference Website & New Brand Identity
- **Reference structure inspected:** `https://rekhakrishnamurthy.com/portfolio` (plus accessible navigation, homepage, service, academy, blog, and policy routes)
- **New brand identity:** **Rabina Mahato** (`Rabina Mahato Makeup & Academy`)
- **GitHub username:** `Aman22kr`
- **Design system:** Warm ivory canvas (`#F4F1EA`), pure white surfaces (`#FFFFFF`), soft blush footer (`#FBE9F0`), hairline blush borders (`#F1DCE3`), signature rose-magenta accent (`#E62E6B` / `#C8215A`), deep burgundy ink (`#4A2530`), paired with **Playfair Display** (headings) and **Jost** (body/UI).

## 3. Main Pages & Features Implemented
- **Home (`/#/`):** Split-screen editorial hero, highlights strip, marquee divider, featured portfolio grid, service pricing preview, academy spotlight, blank YouTube process reel placeholders, 4-step booking journey, client reviews, and FAQ accordion.
- **Portfolio (`/#/portfolio`):** Category filter tabs (`All Looks`, `Bridal`, `Engagement`, `Party & Family`, `Editorial & Fashion`, `Groom`, `Classwork`), live search, sorting (`Featured`, `Newest`, `A – Z`), saved-only toggle, fullscreen keyboard-accessible lightbox modal, "Frames in Depth" editorial sections, and FAQs.
- **Portfolio Detail (`/#/portfolio/:slug`):** Full styling breakdown (technique, hair, skin prep, lighting, duration), moodboard save toggle, recently viewed tracking, YouTube blank placeholder, and pre-filled enquiry link.
- **About Us (`/#/about-us`):** Philosophy, studio hygiene standards, and curated product kit list.
- **Services (`/#/services` & `/#/services/:slug`):** Filterable menu with indicative starting prices, HD vs. Airbrush comparison table, inclusions checklist, and related looks.
- **Academy (`/#/academy`):** Interactive course selector (`Professional Artistry`, `Bridal Intensive`, `Weekend Self-Grooming`, `One-on-One Coaching`) with module breakdowns, YouTube placeholder, and FAQs.
- **Look Lab & Experience (`/#/experience`):** Interactive client-side look planner recommending finishes, eye styling, and lip shades saved to `localStorage`.
- **Beauty Journal (`/#/blog` & `/#/blog/:slug`):** Searchable, filterable editorial guides with bookmarking and copy-link actions.
- **Testimonials (`/#/testimonials`):** Filterable sample reviews plus a demo review submission form persisted locally.
- **Contact (`/#/contact`):** Validated consultation enquiry form storing demo submissions in `localStorage`, attach saved moodboard button, and local enquiry log.
- **Global Search (`/#/search`):** Searches portfolio looks, services, guides, courses, and FAQs with `localStorage` search history.
- **Saved Moodboard (`/#/saved`):** Bookmarked looks, bookmarked journal guides, and recently viewed items with clear-all control.
- **FAQ (`/#/faq`) & Policies (`/#/policies/:slug`):** Filterable accordions, legal policies, and user-initiated storage preferences modal.
- **Not Found (`*`):** Custom branded 404 page for invalid hash routes.
- **Compact Advertisement Placeholder:** Included subtly above the footer on pages using the reusable `<AdPlaceholder />` component.
- **YouTube Blank Placeholders:** Preserved aspect-ratio video areas using `<YouTubePlaceholder />` instead of live embeds.
- **Animations:** Normal speed, strong intensity via Framer Motion (`Reveal`, `StaggerGroup`, active tab underline, lightbox/drawer springs, route transitions), respecting `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.

## 4. Project Structure
```text
├── .github/workflows/deploy.yml
├── public/favicon.svg
├── src/
│   ├── assets/images/          # Bundled generated editorial photography
│   ├── components/             # Shared UI (AdPlaceholder, LightboxModal, PortfolioCard, etc.)
│   ├── context/StudioContext.jsx
│   ├── data/                   # assets.js, siteConfig.js, portfolioData.js, servicesData.js, blogData.js
│   ├── layouts/SiteLayout.jsx
│   ├── pages/                  # All multi-page route views
│   ├── utils/storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

## 5. Prerequisites
- **Node.js:** `20.x` or `22.x` (Node 22 used in GitHub Actions)
- **npm:** `10.x` or newer

## 6. Install Dependencies
```bash
npm ci
```
*(Or `npm install` if modifying dependencies.)*

## 7. Run Development Server
```bash
npm run dev
```

## 8. Build & Preview Production Bundle
```bash
npm run build
npm run preview
```
The production build outputs to `dist/` using `base: './'` so all assets resolve correctly on GitHub Pages regardless of repository name.

## 9. How `localStorage` Is Used (and Limitations)
All persistent state uses safe, namespaced keys prefixed with `rm_`:
- `rm_saved_looks`, `rm_saved_articles`, `rm_recently_viewed`, `rm_search_history`, `rm_enquiries`, `rm_demo_reviews`, `rm_consent`, `rm_look_lab`.

**Important:** `localStorage` is specific to the user's browser and device. It does **not** create a real server account, send emails, process payments, or sync across devices.

## 10. Configure GitHub Repository (`Aman22kr`)
```bash
git init
git add .
git commit -m "Initial Rabina Mahato portfolio"
git branch -M main
git remote add origin https://github.com/Aman22kr/<repo-name>.git
git push -u origin main
```

## 11. Enable GitHub Pages via GitHub Actions
1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or trigger manually under the **Actions** tab via `workflow_dispatch`).

## 12. Push Updates for Automatic Deployment
Every push to `main` runs `.github/workflows/deploy.yml`, executes `npm ci`, builds `dist/`, and publishes to GitHub Pages automatically.

## 13. Troubleshooting Common Deployment Issues
- **Blank page or missing images:** Confirm `base: './'` remains in `vite.config.ts` and images remain ES-imported in `src/data/assets.js`.
- **404 on refresh:** Confirm `HashRouter` is used in `src/App.jsx` so URLs look like `/#/portfolio`.
- **`npm ci` fails:** Ensure `package-lock.json` is committed and not ignored in `.gitignore`.
- **Pages permission error:** Check **Settings → Actions → General → Workflow permissions** and allow read/write permissions if restricted by org policy.

## 14. Customizing Brand Name, Content & Theme
- **Brand name, phone, email, address, footer links:** Edit `src/data/siteConfig.js`.
- **Portfolio items & categories:** Edit `src/data/portfolioData.js`.
- **Services, pricing, academy courses & FAQs:** Edit `src/data/servicesData.js`.
- **Blog articles & sample testimonials:** Edit `src/data/blogData.js`.
- **Colors & fonts:** Edit Tailwind `@theme` tokens in `src/index.css` and font links in `index.html`.

## 15. Reusing for Another Website
Update `src/data/siteConfig.js`, replace photography inside `src/assets/images/` (update imports in `src/data/assets.js`), refresh data files in `src/data/`, update `<title>` / meta tags in `index.html`, and change the `localStorage` prefix in `src/utils/storage.js`.

## 16. Mock Features & Remaining Limitations
- No backend server, live database, email delivery, or payment gateway.
- Enquiries and reviews submitted through forms are **demo records stored only in browser `localStorage`**.
- Contact phone, email, studio address, pricing, and testimonials are illustrative sample data.
- YouTube reel/video areas are intentionally blank placeholders matching the requested layout specification.
- Live GitHub Pages deployment URL is created only after pushing to your GitHub repository under `Aman22kr`.
