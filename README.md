<div align="center">

# Hotel Sun World — Website Redesign

**A premium, SEO-ready rebuild of a sea-facing luxury hotel's website in Kanyakumari, India.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

<img src=".github/assets/preview.jpg" alt="Hotel Sun World home page" width="900">

</div>

---

## Overview

A ground-up redesign of the website for **Hotel Sun World**, a sea-facing hotel in Kanyakumari. The old PHP site was crawled and inventoried. Then every page was rebuilt as a fast static site with a modern, editorial look, **with all of the client's real content kept**.

## Highlights

- **8 pages rebuilt:** Home, About, Services, Ayurvedic Spa, Facilities, Virtual Tour, Room Tariff and Contact, plus a custom 404 page.
- **Premium design system:** serif display type, a gold accent palette and GSAP-driven reveals. It includes a 3D coverflow gallery and a scroll-progress bar.
- **SEO:** full meta and Open Graph/Twitter tags, a social share image, `sitemap.xml`, `robots.txt`, and **301 redirects from every legacy `.php` URL** so search rankings carry over.
- **Performance:** all photography re-encoded and resized, which made the site about 28% lighter (6.0 MB → 4.3 MB).
- **Serverless enquiry form:** it uses FormSubmit with an AJAX thank-you message and a phone/mailto fallback. No backend is needed.
- **Hosting-ready:** configuration for both Vercel (`vercel.json`) and Netlify/Cloudflare Pages (`_redirects`, `_headers`).
- **Documented process:** a content inventory, design system, redesign log and deployment checklist live in [`docs/`](./docs).

## Tech stack

HTML5 · CSS3 (custom properties, responsive layouts) · vanilla JavaScript · GSAP · Vercel / Netlify

## Run locally

It's a static site, so any static server works:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Project structure

```
├── index.html, aboutus.html, services.html, ...   # pages
├── assets/
│   ├── css/  js/  img/                            # styles, motion, optimised images
├── docs/                                          # inventory, design system, checklists
├── sitemap.xml, robots.txt
├── vercel.json, _redirects, _headers               # hosting and redirects
└── favicon.* / apple-touch-icon.png
```

## Author

Designed and developed by **[Pradeesh](https://github.com/pradeeshAP)**.
