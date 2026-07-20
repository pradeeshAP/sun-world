/* ============================================================
   Hotel Sun World — motion runtime
   GSAP smooth scroll, reveals, SplitText, parallax, 3D tilt,
   header, hero slider, mobile nav, lightbox.
   All motion is progressive enhancement: if GSAP/plugins fail
   or reduced-motion is on, content still renders fully.
   ============================================================ */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = window.matchMedia("(pointer: coarse)").matches;
  var hasGSAP = typeof window.gsap !== "undefined";
  // Debug/escape hatch: ?static renders everything with no smooth-scroll/animation.
  var forceStatic = /[?&]static\b/.test(window.location.search);

  /* ---------- Page loader ---------- */
  window.addEventListener("load", function () {
    var l = document.querySelector(".loader");
    if (l) setTimeout(function () { l.classList.add("hidden"); }, 350);
  });

  /* ---------- Scroll progress bar (works with or without GSAP/smoother) ---------- */
  (function scrollProgress() {
    try {
      var bar = document.createElement("div");
      bar.className = "scroll-prog";
      (document.body || document.documentElement).appendChild(bar);
      var upd = function () {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
        bar.style.transform = "scaleX(" + p + ")";
      };
      window.addEventListener("scroll", upd, { passive: true });
      window.addEventListener("resize", upd);
      upd();
    } catch (e) { /* progress bar is cosmetic — never break the page */ }
  })();

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mnav = document.querySelector(".mobile-nav");
  if (toggle && mnav) {
    var close = mnav.querySelector(".mobile-close");
    var open = function () { mnav.classList.add("open"); document.body.style.overflow = "hidden"; };
    var shut = function () { mnav.classList.remove("open"); document.body.style.overflow = ""; };
    toggle.addEventListener("click", open);
    if (close) close.addEventListener("click", shut);
    mnav.querySelectorAll("a").forEach(function (a) {
      if (a.getAttribute("href") && a.getAttribute("href").charAt(0) !== "#") a.addEventListener("click", shut);
    });
  }

  /* ---------- Header sticky state (works with or without GSAP) ---------- */
  var header = document.querySelector(".site-header");
  function headerState(y) { if (header) header.classList.toggle("is-stuck", y > 40); }

  /* ---------- Hero slider (CSS crossfade, JS timer) ---------- */
  (function heroSlider() {
    var slides = document.querySelectorAll(".hero__slide");
    if (slides.length < 2) return;
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove("active");
      i = (i + 1) % slides.length;
      slides[i].classList.add("active");
    }, 5000);
  })();

  /* ---------- Lightbox ---------- */
  (function lightbox() {
    var box = document.querySelector(".lightbox");
    if (!box) return;
    var img = box.querySelector("img");
    var closeBtn = box.querySelector(".lightbox__close");
    function openLb(src, alt) { img.src = src; img.alt = alt || ""; box.classList.add("open"); document.body.style.overflow = "hidden"; }
    function closeLb() { box.classList.remove("open"); document.body.style.overflow = ""; img.src = ""; }
    document.querySelectorAll("[data-lightbox]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        openLb(el.getAttribute("data-lightbox"), el.getAttribute("data-alt"));
      });
    });
    closeBtn.addEventListener("click", closeLb);
    box.addEventListener("click", function (e) { if (e.target === box) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });
  })();

  /* ---------- Quick Enquiry form → delivers to the hotel (AJAX + fallbacks) ---------- */
  (function contactForm() {
    try {
      var form = document.getElementById("contactform");
      if (!form) return;
      var msg = document.getElementById("message");
      var endpoint = form.getAttribute("data-ajax") || form.getAttribute("action");
      function show(type, html) { if (msg) msg.innerHTML = '<div class="form-msg ' + type + '">' + html + "</div>"; }
      if (/[?&]sent=1/.test(location.search)) show("ok", "Thank you! Your enquiry has been sent to Hotel Sun World.");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        try {
          var honey = form.querySelector('[name="_honey"]');
          if (honey && honey.value) return;                       // bot trap
          var name = (form.name && form.name.value || "").trim();
          var email = (form.email && form.email.value || "").trim();
          var comments = (form.comments && form.comments.value || "").trim();
          if (!name || !email || !comments) { show("err", "Please fill in your name, email and message."); return; }
          var btn = form.querySelector('[type="submit"]');
          if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "Sending…"; }
          function restore() { if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || "Send Message"; } }
          function mailtoFallback() {
            var body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\nPhone: " + ((form.phone && form.phone.value) || "-") + "\n\n" + comments);
            show("err", 'Could not send automatically. <a href="mailto:hotelsunworld@gmail.com?subject=Website%20Enquiry&body=' + body + '">Email us directly</a> or call <a href="tel:04652247755">04652-247755</a>.');
          }
          if (!window.fetch) { form.submit(); return; }           // very old browser: normal POST
          fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
            .then(function (r) { if (!r.ok) throw new Error("bad status"); return r.json().catch(function () { return {}; }); })
            .then(function () { show("ok", "Thank you! Your enquiry has been sent to Hotel Sun World. We&rsquo;ll be in touch shortly."); form.reset(); })
            .catch(mailtoFallback)
            .then(restore, restore);
        } catch (err) { show("err", 'Something went wrong. Please call us at <a href="tel:04652247755">04652-247755</a>.'); }
      });
    } catch (e) { /* never let the form break the page */ }
  })();

  /* ---------- 3D Kanyakumari scene: pointer parallax (depth via perspective) ---------- */
  (function seas3d() {
    var scene = document.querySelector(".seas3d__scene");
    var stage = document.querySelector(".seas3d__stage");
    if (!scene || !stage || reduce || coarse) return;
    var rx = 0, ry = 0, tx = 0, ty = 0, raf = null;
    function loop() {
      rx += (tx - rx) * 0.08; ry += (ty - ry) * 0.08;
      stage.style.transform = "rotateX(" + ry + "deg) rotateY(" + rx + "deg)";
      if (Math.abs(tx - rx) > 0.01 || Math.abs(ty - ry) > 0.01) raf = requestAnimationFrame(loop); else raf = null;
    }
    scene.addEventListener("pointermove", function (e) {
      var r = scene.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 10;   // rotateY
      ty = -((e.clientY - r.top) / r.height - 0.5) * 6;   // rotateX
      if (!raf) raf = requestAnimationFrame(loop);
    });
    scene.addEventListener("pointerleave", function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
  })();

  /* ---------- No GSAP / reduced motion: reveal everything, native anchors ---------- */
  if (!hasGSAP || reduce || forceStatic) {
    document.documentElement.classList.add("no-motion");
    headerState(window.scrollY);
    window.addEventListener("scroll", function () { headerState(window.scrollY); }, { passive: true });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = document.querySelector(a.getAttribute("href"));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
      });
    });
    return;
  }

  /* ============================================================
     GSAP-enhanced path
     ============================================================ */
  var gsap = window.gsap;
  document.documentElement.classList.add("gsap-ready");
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  if (window.ScrollSmoother) gsap.registerPlugin(window.ScrollSmoother);
  if (window.SplitText) gsap.registerPlugin(window.SplitText);

  var smoother = null;
  if (window.ScrollSmoother && document.querySelector("#smooth-wrapper") && !coarse) {
    try {
      smoother = window.ScrollSmoother.create({
        wrapper: "#smooth-wrapper", content: "#smooth-content",
        smooth: 1.1, effects: true, normalizeScroll: true
      });
    } catch (e) { smoother = null; }   // never let smoother setup abort the rest of init
  }

  // header state via ScrollTrigger
  if (window.ScrollTrigger) {
    window.ScrollTrigger.create({
      start: 0, end: 99999,
      onUpdate: function (self) { headerState(self.scroll()); }
    });
  }
  headerState(window.scrollY);

  // Recompute trigger positions once images/layout settle (guards stale starts)
  window.addEventListener("load", function () {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  });

  // smooth in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      if (smoother) smoother.scrollTo(t, true, "top 80px");
      else t.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---------- Headline reveals (CSS-driven, deterministic) ----------
     Split into words/chars once, then animate via a CSS keyframe with
     animation-fill-mode:both so the text ALWAYS settles fully visible —
     it can never freeze half-hidden the way a stalled RAF tween can.
     Below-the-fold headlines trigger on scroll via IntersectionObserver;
     a timed backstop guarantees every headline reveals regardless. */
  function splitReveal() {
    if (!window.SplitText) return;                 // no plugin → headlines stay at natural opacity:1
    var io = null;
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("sp-in"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -12% 0px" });
    }
    var all = [];
    document.querySelectorAll("[data-split]").forEach(function (el) {
      var split;
      try { split = new window.SplitText(el, { type: "words,chars", charsClass: "sp-char", wordsClass: "sp-word" }); }
      catch (err) { return; }
      var units = el.getAttribute("data-split") === "words" ? split.words : split.chars;
      units.forEach(function (u, i) { u.classList.add("sp-u"); u.style.setProperty("--i", i); });
      el.classList.add("sp-ready");                // now (and only now) units are hidden via CSS
      all.push(el);
      if (el.hasAttribute("data-split-hero") || !io) el.classList.add("sp-in");
      else io.observe(el);
    });
    // Backstop: reveal any headline that never got triggered (e.g. never scrolled to).
    setTimeout(function () { all.forEach(function (el) { el.classList.add("sp-in"); }); }, 2600);
  }

  /* ---------- Section reveals ---------- */
  function reveals() {
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 42 }, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%" }
      });
    });
    document.querySelectorAll("[data-reveal-group]").forEach(function (grp) {
      gsap.fromTo(grp.children, { opacity: 0, y: 46 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.09,
        scrollTrigger: { trigger: grp, start: "top 82%" }
      });
    });
  }

  /* ---------- 3D rotate/scale-in for room cards ---------- */
  function roomsEnter() {
    document.querySelectorAll(".rooms").forEach(function (grp) {
      gsap.fromTo(grp.querySelectorAll(".room-card"),
        { opacity: 0, y: 50, rotateY: -14, z: -120 },
        { opacity: 1, y: 0, rotateY: 0, z: 0, duration: 1, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: grp, start: "top 80%" } });
    });
  }

  /* ---------- Parallax ---------- */
  function parallax() {
    document.querySelectorAll("[data-parallax]").forEach(function (el) {
      gsap.to(el, { yPercent: -12, ease: "none",
        scrollTrigger: { trigger: el.closest("section,.hero,.page-hero") || el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    document.querySelectorAll("[data-parallax-bg]").forEach(function (el) {
      gsap.fromTo(el, { yPercent: -6 }, { yPercent: 8, ease: "none",
        scrollTrigger: { trigger: el.closest("section,.page-hero") || el, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }

  /* ---------- Hero load timeline ----------
     Booking widget is intentionally NOT animated on load — it is a functional
     element and must always render. Hero text animates as pure enhancement. */
  function heroIntro() {
    var hero = document.querySelector(".hero");
    if (!hero) return;
    var tl = gsap.timeline({ delay: 0.35 });
    tl.from(".hero__eyebrow", { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" })
      .from(".hero__sub", { y: 24, opacity: 0, duration: 0.7, ease: "power2.out" }, "-=0.2")
      .from(".hero__actions .btn", { y: 24, opacity: 0, duration: 0.6, stagger: 0.12, ease: "back.out(1.5)" }, "-=0.3");
  }

  /* ---------- Safety net (RAF-independent) ----------
     If the tab is backgrounded/throttled, GSAP's ticker can stall and a `from`
     tween would leave content hidden. A plain setTimeout (not the ticker) forces
     final visibility after animations would normally finish. No-op when they did. */
  function safetyNet() {
    setTimeout(function () {
      gsap.set([".hero__eyebrow", ".hero__sub", ".hero__actions .btn"], { opacity: 1, clearProps: "transform" });
      // Ensure every headline reveal has been triggered (CSS animation settles on its own).
      document.querySelectorAll("[data-split]").forEach(function (el) { el.classList.add("sp-in"); });
    }, 2600);
  }

  /* ---------- Pointer tilt (desktop only) ---------- */
  function tilt() {
    if (coarse) return;
    document.querySelectorAll(".room-card").forEach(function (card) {
      var qX = gsap.quickTo(card, "rotateY", { duration: 0.5, ease: "power2.out" });
      var qY = gsap.quickTo(card, "rotateX", { duration: 0.5, ease: "power2.out" });
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        qX((px - 0.5) * 16);
        qY((0.5 - py) * 16);
        card.style.setProperty("--gx", (px * 100) + "%");
        card.style.setProperty("--gy", (py * 100) + "%");
      });
      card.addEventListener("pointerleave", function () { qX(0); qY(0); });
    });
  }

  // Kick off after fonts settle to avoid split measurement issues
  // Each module is isolated: if one throws, the others still run and content stays visible.
  function init() {
    [splitReveal, reveals, roomsEnter, parallax, heroIntro, tilt, safetyNet].forEach(function (fn) {
      try { fn(); } catch (e) { /* keep going */ }
    });
    try { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); } catch (e) {}
  }
  var didInit = false;
  function safeInit() {
    if (didInit) return;                // guard against multiple triggers below
    didInit = true;
    try { init(); }
    catch (e) { document.documentElement.classList.add("no-motion"); } // last resort: reveal everything
  }
  // Prefer waiting for fonts (accurate SplitText measurement), but never depend on it:
  // also fire on load and after a 1.5s cap so init always runs even if fonts.ready hangs.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(safeInit);
  window.addEventListener("load", safeInit);
  setTimeout(safeInit, 1500);
  // Absolute backstop: reveal any element that is IN the viewport but still hidden after 3.5s
  // (heals a stalled reveal system without disturbing genuine below-the-fold scroll reveals).
  setTimeout(function () {
    try {
      document.querySelectorAll("[data-reveal],[data-reveal-group] > *").forEach(function (el) {
        var r = el.getBoundingClientRect();
        var inView = r.top < window.innerHeight && r.bottom > 0;
        if (inView && parseFloat(getComputedStyle(el).opacity) < 0.05) { el.style.opacity = "1"; el.style.transform = "none"; }
      });
      // Hard-reveal any in-view headline whose CSS reveal genuinely froze mid-frame.
      document.querySelectorAll("[data-split]").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("sp-done");
      });
    } catch (e) {}
  }, 3500);
})();
