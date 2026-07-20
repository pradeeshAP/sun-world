# Hotel Sun World — Design & Motion System

A premium coastal-resort visual language for the Kanyakumari sea-facing hotel.
Tagline that drives the mood: **"Sunrise & Sunset @ Kanyakumari."**
Defined once here; every rebuilt page consumes these tokens (`assets/css/style.css`)
and the shared motion runtime (`assets/js/motion.js`). Content stays 100% locked to
`content-inventory.md` — this file governs *look and motion only*.

---

## 1. Brand concept
Kanyakumari is where sea meets sky and the sun both rises and sets over water.
The palette is built from that: deep ocean indigo/teal as the anchor, warm
sunrise gold + coral as the accent that "lights" the page, sandy off-white paper.
Not corporate blue, not a 2010s template — an editorial, airy hospitality feel
with generous imagery and confident typography.

## 1b. Ultra-luxury refinement (v2)
The system was elevated to a **gold-forward ultra-luxury** language:
- **Gold is the primary accent** (`--c-gold #c9a24b`, `--c-gold-2 #e6c67e`, `--grad-gold`), on a
  deep midnight-teal base (`--c-deep #071a20`) with warm ivory paper. Sunset coral is a minor accent only.
- **Bespoke buttons**: pill, uppercase, `.16em` tracking, with a moving diagonal sheen (`::after`),
  arrow/icon that slides on hover, and lift. Variants: `--primary` (gold gradient, dark text),
  `--ghost` (gold hairline → gold fill wipe), `--light` (glass, for dark heros).
- **Premium amenity/feature tiles**: dark navy icon chip with gold icon → fills gold on hover,
  italic serif index number (`.amenity-no`), gold top-line reveal, radial gold glow. This **replaced
  the dated low-res green amenity PNGs** on the Facilities page (text preserved; only the decorative
  icon changed).
- Refined details throughout: gold-ticked overlines, italic-gold serif `.accent`, gold hairline
  frames on media/room/tour cards, gold-topped booking/tariff/form cards, gold footer rules.

## 2. Color tokens (base reference — see v2 gold tokens above)
| Token | Hex | Role |
|---|---|---|
| `--c-ink` | `#0f2733` | Primary text, deep sea navy |
| `--c-deep` | `#0b3a4a` | Section-dark backgrounds (footer, hero scrim) |
| `--c-teal` | `#1c6e7d` | Secondary brand / links |
| `--c-teal-2` | `#2a9d8f` | Teal accent, hovers |
| `--c-gold` | `#e9a13b` | Sunrise gold — primary accent / CTA |
| `--c-coral` | `#e76f51` | Sunset coral — secondary accent, gradients |
| `--c-sun-1`→`--c-sun-2` | `#f6b24a` → `#e76f51` | Sunrise→sunset gradient (buttons, headings) |
| `--c-sand` | `#f7f2ea` | Page background (warm paper) |
| `--c-cream` | `#fffdf9` | Card surfaces |
| `--c-line` | `#e4dccd` | Hairline borders |
| `--c-muted` | `#5b6b72` | Secondary text |
| Overlay | `rgba(10,40,52,.55)` | Image scrims for legibility |

Gradient signature: `linear-gradient(120deg,#f6b24a,#e76f51)` (sunrise→sunset),
used sparingly on CTAs, active nav underline, and heading accents.

## 3. Typography
- Display / headings: **"Fraunces"** (optical serif, warm, editorial) — hero title, section titles.
- UI / body: **"Manrope"** (clean geometric sans) — nav, paragraphs, tables, forms.
- Loaded via Google Fonts (`display=swap`). Fallbacks: `Georgia, serif` / `system-ui, sans-serif`.
- Scale (fluid, `clamp()`): h1 `clamp(2.4rem,5vw,4.2rem)`, h2 `clamp(1.8rem,3.2vw,2.8rem)`,
  h3 `1.35rem`, body `1.02rem/1.7`, small `.85rem`. Letter-spacing: headings `-0.01em`,
  overline labels `.18em` uppercase.

## 4. Spacing / shape / elevation
- Spacing scale (rem): `.25 .5 .75 1 1.5 2 3 4 6 8`. Section padding: `clamp(4rem,9vw,8rem)`.
- Container: `max-width:1200px`, side gutter `clamp(1rem,4vw,2rem)`.
- Radius: cards `18px`, media `14px`, pills/buttons `999px`, inputs `12px`.
- Elevation: `--sh-sm 0 4px 14px rgba(15,39,51,.08)`, `--sh-md 0 18px 40px rgba(15,39,51,.14)`,
  `--sh-lg 0 30px 70px rgba(15,39,51,.22)`.
- Buttons: primary = sunrise gradient, white text, pill, lift + shadow on hover;
  ghost = 1px `--c-teal` border, fills teal on hover.

## 5. Layout system
- Sticky glass header (blurred, translucent) that condenses on scroll; gold underline on active/hover nav.
- Reusable section scaffold: overline label · serif title · lede · content grid.
- Cards: CSS grid, `auto-fit minmax(260px,1fr)`; image top, body padded; consistent across rooms/services/facilities.
- Interior pages get a compact **page hero** band (image + scrim + breadcrumb-ish title) instead of the full home slider.
- Footer: deep-sea band, 4 columns (Quick Links / Quick Contact / Reach Us / Location Map) — same content as inventory.

---

## 6. Motion system (GSAP)

Libraries via CDN (GSAP core + all bonus plugins are free for commercial use since Apr 2025):
`gsap.min.js`, `ScrollTrigger.min.js`, `ScrollSmoother.min.js`, `SplitText.min.js`.
All wiring lives in `assets/js/motion.js`, guarded so a CDN/plugin failure never breaks content.

### 6.1 Smooth scrolling
- **ScrollSmoother** wraps `#smooth-wrapper > #smooth-content` (markup present on every page).
  `smooth: 1.1`, `effects: true`, `normalizeScroll: true`. Falls back to native scroll if unavailable.
- In-page anchors use `ScrollSmoother.scrollTo(target, true)` (smooth) or native `scroll-behavior:smooth`.

### 6.2 Section reveals (ScrollTrigger)
- Elements tagged `[data-reveal]` animate `opacity 0→1` + `y 40→0`, `.9s power3.out`,
  trigger `start:"top 85%"`, play once.
- Grids use `[data-reveal-group]` → `stagger:0.09` across children (room cards, feature tiles, gallery).

### 6.3 Headline reveals (SplitText)
- Hero title + section titles tagged `[data-split]`: split to words/chars, animate
  `y:110% → 0` with `overflow:hidden` mask, `stagger:0.03`, `power4.out`. Reverts cleanly on resize.

### 6.4 Parallax depth
- Hero image layer `[data-parallax]` moves `yPercent -12` across its scroll span (`scrub:true`).
- Section background accents (`[data-parallax-bg]`) drift slower than foreground for layered depth.
- Page-hero band images get a subtle `scale(1.12)→1` + slow drift.

### 6.5 3D card interaction (the room/accommodation gallery)
- **Tilt on hover:** CSS `perspective:1000px` on the grid; pointer-move handler rotates the card
  `rotateX/rotateY` up to ±8°, translates a `translateZ` inner layer, adds a moving glare highlight.
  Resets on pointer-leave with a spring ease. Pure transform — GPU only.
- **Rotate/scale-in on scroll entrance:** cards enter with `rotateY:-14°, z:-120, opacity:0, y:40 → 0`,
  giving real depth (not just a fade). Staggered per row.
- Disabled entirely (falls back to plain hover-lift) on touch/coarse pointers and reduced-motion.

### 6.6 Page-load hero animation
- Timeline on `load`: scrim fade → SplitText title in → sub/CTA rise → booking widget fade-up →
  scroll cue pulse. ≤1.1s total.

### 6.7 Header / micro-interactions
- Header adds `.is-stuck` (smaller padding, stronger blur/shadow) past 40px scroll.
- Buttons/cards: `transform`/`box-shadow` transitions only. Gallery lightbox = lightweight CSS/JS overlay.

---

## 7. Performance & accessibility rules (non-negotiable)
- **Only animate `transform` & `opacity`.** Never animate width/height/top/left/margin.
- `will-change` applied narrowly (tilt cards, parallax layers) and cleared after.
- **`prefers-reduced-motion: reduce`** → `motion.js` disables ScrollSmoother, parallax, tilt, and
  split animations; everything renders in final state (content fully visible). A `.no-js` / no-GSAP
  path also shows all content statically — motion is pure enhancement.
- Below-the-fold images use `loading="lazy"` + `decoding="async"`; hero/LCP image eager.
- `width`/`height` (or aspect-ratio) on media to prevent layout shift (CLS).
- Respect keyboard focus (visible focus rings), semantic landmarks, alt text preserved from inventory,
  tel:/mailto: links, and `aria-label`s on icon-only controls.
- No animation may cause horizontal overflow or trap scroll.

## 8. Shared files
- `assets/css/style.css` — tokens, base, components, all page layouts, responsive.
- `assets/js/motion.js` — GSAP setup, reveals, split, parallax, 3D tilt, header, lightbox, mobile nav.
- Each page: same `<head>` (fonts, CSS, SEO from inventory), same header/footer partial markup,
  `#smooth-wrapper > #smooth-content` scaffold, GSAP CDN + `motion.js` before `</body>`.
