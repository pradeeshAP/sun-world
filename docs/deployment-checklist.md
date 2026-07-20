# Hotel Sun World — Production / Hosting Checklist

Status of the rebuilt static site and everything still pending to go live.
✅ = done in the build · ⏳ = action needed by you/host before or at launch.

Last code pass: **2026-07-20** — hidden-headline fix, favicons, full SEO metadata,
robots/sitemap/redirects, image compression, a new 3D coverflow section + scroll bar.

---

## 1. Enquiry form delivery  ⏳ (one-time action — YOU)
The "Quick Enquiry" form sends to **hotelsunworld@gmail.com** with no server, via FormSubmit,
plus an AJAX thank-you and a mailto/phone fallback (built ✅).
- ⏳ **Activate it once:** submit the form one time on the live site → FormSubmit emails an
  activation link to hotelsunworld@gmail.com → click it. After that every enquiry is delivered.
- ⏳ Send one real test enquiry after activation and confirm it lands (check spam once).

## 2. Brand assets
- ✅ **Favicon / touch icons** — added `favicon.svg`, `favicon-32.png`, `favicon-16.png`,
  `favicon.ico`, `apple-touch-icon.png` (sun-over-sea mark) and linked in every page `<head>`.
- ✅ **Social share image** — `assets/img/og-image.jpg` (1200×630) + Open Graph/Twitter tags.
- ⏳ **Logo** — `assets/img/logo.jpg` is a 750×300 JPwith a white box. Works, but a **transparent
  PNG/SVG** version would look cleaner in the header. Optional; supply when available.
- ⏳ **APREYON credit link** — footer badge still links to `#`; set the real APREYON URL.

## 3. Images & performance
- ✅ **Compressed** all JPEGs (re-encoded q70, capped 1600px) → **6.0 MB → 4.3 MB** (~28% lighter).
  Originals backed up in the build scratchpad before compression.
- ✅ Lazy-loading, dimensions on media (no layout shift), transform/opacity-only animation.
- ⏳ Optional: ship **WebP** with JPEG fallback for a further ~25–35% saving (needs `<picture>` edits).
- ⏳ Optional: self-host GSAP / Font Awesome / Google Fonts so the site never depends on external CDNs.
- ⏳ Optional: minify `style.css` / `motion.js` (most hosts gzip/brotli automatically; `.htaccess` already enables gzip).

## 4. SEO / discoverability
- ✅ Per-page `<title>`, meta description, meta keywords preserved from the old site.
- ✅ **Canonical** `<link rel="canonical">` on every page.
- ✅ **JSON-LD structured data** (`LodgingBusiness`: name, address, geo 8.0817/77.5485, phone, email,
  priceRange, 3-star, amenities, check-in/out) on every page.
- ✅ **Open Graph / Twitter Card** meta on every page.
- ✅ **robots.txt** + **sitemap.xml** (8 URLs, lastmod 2026-07-20).
- ✅ **301 redirect configs** for `.php → .html` written for all 3 host types:
  `.htaccess` (Apache/cPanel), `_redirects` (Netlify/Cloudflare Pages), `vercel.json` (Vercel).
  `.htaccess` also forces HTTPS + non-www and enables gzip + caching. **Use the file that matches your host.**
- ⏳ Submit **sitemap.xml** in **Google Search Console** after go-live.
- ⏳ Update **Google Business Profile** to point at the new site.

## 5. Analytics  ⏳ (optional)
- ⏳ Add GA4 (or Plausible/Umami) if you want visitor stats.

## 6. Legal / privacy  ⏳
- ⏳ Add a short **Privacy note** near the form + a simple **Privacy Policy** page
  (you collect name/email and use a third-party form service — recommended).
- ⏳ Add a cookie notice **only if** you add analytics/tracking.

## 7. QA before launch
- ✅ Custom **404 page** (`404.html`, on-brand, `noindex`) — wired via `.htaccess` ErrorDocument;
  Netlify/Vercel serve `404.html` automatically.
- ✅ **Fixed: hidden/half-revealed headlines.** The old per-character reveal could freeze mid-animation
  if the browser tab was throttled/backgrounded on load, leaving text permanently faded. Replaced with a
  deterministic CSS reveal + hard fallbacks (text is now guaranteed visible; details in `redesign-progress.md`).
- ✅ No console errors; no horizontal overflow on mobile; reduced-motion honoured; crash-proofing intact.
- ⏳ Cross-browser: Chrome, Safari, Firefox, Edge + real iOS/Android devices (final human pass on the live URL).
- ⏳ Keyboard-nav + screen-reader spot check; colour-contrast check.
- ⏳ Click-test every `tel:`, `mailto:`, nav link, map and the form on the live URL.
- ⏳ Run Lighthouse (target 90+ perf/SEO/a11y).

## 8. Hosting / go-live  ⏳ (YOU / host)
- ⏳ **Pick a host.** Static → **Netlify / Vercel / Cloudflare Pages / GitHub Pages** (free, HTTPS, CDN)
  or the existing cPanel/shared host. No build step — deploy the folder as-is.
- ⏳ Deploy: root `index.html` + the 7 `.html` pages + `404.html` + `assets/` + the favicon/robots/sitemap
  files + the redirect file for your host.
- ⏳ Point **hotelsunworld.com** DNS to the host; enable **HTTPS**.
- ⏳ Confirm the `.php → .html` redirects work on the live domain (test an old URL).
- ⚠️ **Before production: delete `_headers`** (it carries `X-Robots-Tag: noindex` used to hide the UAT
  build from Google). Leaving it in place will keep the live site out of search results.
- ⏳ Post-deploy smoke test; then submit the sitemap in Search Console.

### UAT deploy (current stage)
- ✅ Clean host-ready bundle: `~/Downloads/hotelsunworld-uat.zip` (excludes `docs/`, `.claude/`).
- ✅ `_headers` adds `X-Robots-Tag: noindex, nofollow` so the temporary `*.netlify.app` URL is not indexed.
- Deploy via **Netlify Drop** (https://app.netlify.com/drop) — no git/build needed; `_redirects` + `404.html` honored.
- After deploy: **activate the FormSubmit enquiry form once** on the live UAT URL (see #1).

## 9. Robustness (built in) ✅
- ✅ If GSAP/plugins fail or reduced-motion is on → site renders fully (all content visible).
- ✅ Headlines can no longer freeze half-hidden (CSS reveal + `.sp-done` backstop + natural opacity fallback).
- ✅ New 3D coverflow ring is pure-CSS (compositor-driven) and degrades to a scroll strip w/o motion.
- ✅ Scroll-progress bar is cosmetic and wrapped in try/catch.
- ✅ Every animation module isolated in try/catch; a failure can't blank the page.
- ✅ Enquiry form never navigates away or throws; always offers a delivery path (AJAX → mailto/phone).
- ✅ `?static` URL param forces a no-animation render (debug/escape hatch).

## 10. Maintenance  ⏳
- ⏳ Keep the project in **git**; back it up.
- ⏳ **Tariff dates** are 10.01.25–19.12.25 / peak 20.12.25–09.01.26 → update each season (`roomtariff.html`).
- Update `sitemap.xml` `lastmod` when you make content changes.

---
### TL;DR — what's left before it's live
1) **Activate the enquiry form** (one click on the live site).
2) **Deploy to a host** + point the domain + enable HTTPS + drop in the matching redirect file.
3) After go-live: **submit sitemap** in Search Console, update Google Business Profile, do a real-device QA pass.
Optional polish: transparent logo, WebP images, analytics, privacy policy.
