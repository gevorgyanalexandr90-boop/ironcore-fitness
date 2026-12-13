/* ==========================================================================
   IRONCORE FITNESS — Main script
   Renders data-driven components, then wires up interactions & animations.
   Works without GSAP/Lucide (graceful fallbacks) so nothing ever stays hidden.
   ========================================================================== */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animate = hasGSAP && !reduceMotion;

  if (animate) {
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("has-anim");
  }

  /* ------------------------------------------------------------------------
     Components (pure functions returning HTML strings)
     ------------------------------------------------------------------------ */
  const ProgramCard = (p) => `
    <article class="program reveal" tabindex="0">
      <div class="program__img"><img src="${img(p.image, 1100)}" alt="${p.title} at IRONCORE" loading="lazy" /></div>
      <span class="program__arrow" aria-hidden="true"><i data-lucide="arrow-up-right"></i></span>
      <div class="program__body">
        <span class="program__tag glass"><i data-lucide="${p.icon}"></i>${p.level}</span>
        <h3 class="program__title">${p.title}</h3>
        <div class="program__reveal"><div>
          <p class="program__desc">${p.desc}</p>
          <div class="program__meta">
            <span><i data-lucide="timer"></i>${p.duration}</span>
            <span><i data-lucide="calendar-check"></i>Coach-led</span>
          </div>
        </div></div>
      </div>
    </article>`;

  const socialLinks = (label, networks = ["instagram", "facebook", "x", "youtube"]) =>
    networks
      .map(
        (n) =>
          `<a href="https://www.${n === "x" ? "x" : n}.com" target="_blank" rel="noopener noreferrer" aria-label="${label} on ${n === "x" ? "X" : n[0].toUpperCase() + n.slice(1)}">${SOCIAL_ICONS[n]}</a>`
      )
      .join("");

  const TrainerCard = (t) => `
    <article class="trainer reveal">
      <div class="trainer__photo">
        <img src="${img(t.image, 700)}" alt="${t.name}, ${t.role}" loading="lazy" />
        <div class="trainer__socials glass">${socialLinks(t.name, ["instagram", "x", "linkedin"])}</div>
      </div>
      <div class="trainer__info">
        <div>
          <h3 class="trainer__name">${t.name}</h3>
          <p class="trainer__role">${t.role}</p>
        </div>
        <span class="trainer__exp">${t.exp} exp.</span>
      </div>
    </article>`;

  const PlanCard = (p, i) => `
    <article class="plan reveal ${p.featured ? "plan--featured" : ""}" data-plan="${i}" tabindex="0" aria-label="${p.name} plan">
      ${p.featured ? '<span class="plan__badge"><i data-lucide="zap"></i>Most popular</span>' : ""}
      <h3 class="plan__name">${p.name}</h3>
      <p class="plan__tagline">${p.tagline}</p>
      <div class="plan__price">
        <sup>$</sup><span class="plan__amount" data-monthly="${p.monthly}">${p.monthly}</span>
        <span class="plan__period">/ month</span>
      </div>
      <p class="plan__billed">Billed monthly</p>
      <ul class="plan__features">
        ${p.features
          .map(([f, on]) => `<li class="${on ? "" : "is-off"}"><i data-lucide="${on ? "check" : "x"}"></i>${f}</li>`)
          .join("")}
      </ul>
      <button class="btn ${p.featured ? "" : "btn--outline"} btn--block plan__join" data-plan-name="${p.name}">
        Join Membership <i data-lucide="arrow-up-right"></i>
      </button>
    </article>`;

  const GalleryItem = (g, i) => `
    <button class="g-item reveal" data-index="${i}" aria-label="Open image: ${g.title}">
      <img src="${img(g.image, i === 0 ? 1200 : 800)}" alt="${g.title}" loading="lazy" />
      <span class="g-item__cap"><strong>${g.title}</strong><i data-lucide="maximize-2"></i></span>
    </button>`;

  const initials = (name) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  const TestimonialCard = (t) => `
    <article class="testi">
      <div class="testi__top">
        <span class="stars" aria-label="5 out of 5 stars">★★★★★</span>
        <i data-lucide="quote" class="testi__quote"></i>
      </div>
      <p class="testi__text">“${t.text}”</p>
      <span class="testi__result"><i data-lucide="trending-up"></i>${t.result}</span>
      <div class="testi__author">
        <span class="testi__avatar" aria-hidden="true">${initials(t.name)}</span>
        <div><strong>${t.name}</strong><span>${t.since}</span></div>
      </div>
    </article>`;

  /* ------------------------------------------------------------------------
     Render
     ------------------------------------------------------------------------ */
  const render = (id, items, component) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = items.map(component).join("");
  };

  render("programsGrid", PROGRAMS, ProgramCard);
  render("trainersGrid", TRAINERS, TrainerCard);
  render("pricingGrid", PLANS, PlanCard);
  render("galleryGrid", GALLERY, GalleryItem);
  render("testiTrack", TESTIMONIALS, TestimonialCard);
  $$("[data-socials]").forEach((el) => (el.innerHTML = socialLinks("IRONCORE", ["instagram", "facebook", "x", "youtube"])));

  if (window.lucide) lucide.createIcons();

  /* Image fallback — never show a broken image */
  $$("img").forEach((im) => {
    im.addEventListener(
      "error",
      () => {
        if (im.dataset.fallback) return;
        im.dataset.fallback = "1";
        im.src = FALLBACK_IMG;
        im.parentElement?.classList.add("img-fallback");
      },
      { once: false }
    );
  });

  /* ------------------------------------------------------------------------
     Preloader
     ------------------------------------------------------------------------ */
  const preloader = $("#preloader");
  const bar = $("#preloaderBar");
  const count = $("#preloaderCount");

  const finishLoading = () => {
    if (!preloader || preloader.classList.contains("is-done")) return;
    if (bar) bar.style.width = "100%";
    if (count) count.textContent = "100";
    setTimeout(() => {
      preloader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      introAnimation();
      setTimeout(() => preloader.remove(), 1000);
    }, 250);
  };

  (() => {
    const critical = [$(".hero__media img")].filter(Boolean);
    let progress = 0;
    const minTime = 900;
    const start = performance.now();
    const tick = setInterval(() => {
      progress = Math.min(progress + Math.random() * 12, 90);
      if (bar) bar.style.width = progress + "%";
      if (count) count.textContent = Math.round(progress);
    }, 90);

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const imgsReady = Promise.all(
      critical.map((im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = r; })))
    );
    const timeout = new Promise((r) => setTimeout(r, 4000)); // never block longer than 4s

    Promise.race([Promise.all([fontsReady, imgsReady]), timeout]).then(() => {
      const wait = Math.max(0, minTime - (performance.now() - start));
      setTimeout(() => { clearInterval(tick); finishLoading(); }, wait);
    });
  })();

  /* ------------------------------------------------------------------------
     Hero intro + counters
     ------------------------------------------------------------------------ */
  function animateCounters() {
    $$(".counter").forEach((el) => {
      const target = +el.dataset.target;
      const fmt = (n) => Math.round(n).toLocaleString("en-US");
      if (!animate) { el.textContent = fmt(target); return; }
      const obj = { v: 0 };
      gsap.to(obj, { v: target, duration: 2.2, ease: "power3.out", onUpdate: () => (el.textContent = fmt(obj.v)) });
    });
  }

  function introAnimation() {
    if (!animate) { animateCounters(); return; }
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero__media img", { scale: 1.15, duration: 2 }, 0)
      .from(".hero__title .line > span", { yPercent: 110, duration: 1.1, stagger: 0.1 }, 0.1)
      .from(".hero__eyebrow", { y: 20, opacity: 0, duration: 0.8 }, 0.3)
      .from(".hero__sub, .hero__actions", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.6)
      .from(".hero__stats", { yPercent: 100, opacity: 0, duration: 1 }, 0.7)
      .from(".nav", { y: -30, opacity: 0, duration: 0.8, clearProps: "transform,opacity" }, 0.4)
      .add(animateCounters, 0.9);

    // Hero parallax
    gsap.to(".hero__media img", {
      yPercent: 12, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(".hero__content", {
      yPercent: -15, opacity: 0.2, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------------ */
  if (animate) {
    ScrollTrigger.batch(".reveal", {
      start: "top 88%",
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.09, ease: "power3.out", overwrite: true }),
    });
    $$(".reveal-img").forEach((el) => {
      gsap.to(el, {
        clipPath: "inset(0 0 0% 0)", duration: 1.4, ease: "power4.inOut",
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
      });
    });
    gsap.to(".cta__bg", {
      yPercent: 10, ease: "none",
      scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true },
    });
    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* ------------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------------ */
  const nav = $("#nav");
  const navMenu = $("#navMenu");
  const navToggle = $("#navToggle");
  const navLinks = $$(".nav__link");

  const setMenu = (open) => {
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  };
  navToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("is-open")));
  navMenu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && navMenu.classList.contains("is-open")) setMenu(false); });
  window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => e.matches && setMenu(false));

  // Scroll state, hide-on-scroll-down, back-to-top progress
  const toTop = $("#toTop");
  const ring = $(".to-top__ring circle");
  const RING_LEN = 138.2;
  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    const menuOpen = navMenu.classList.contains("is-open");
    nav.classList.toggle("is-hidden", !menuOpen && y > lastY && y > 600);
    lastY = y;

    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? y / max : 0;
    toTop.classList.toggle("is-visible", y > 700);
    ring.style.strokeDashoffset = String(RING_LEN * (1 - pct));
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  // Active link highlighting
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  /* ------------------------------------------------------------------------
     Pricing: billing toggle, selection, join buttons
     ------------------------------------------------------------------------ */
  const billingBtns = $$(".billing__opt");
  const pill = $(".billing__pill");
  let billing = "monthly";

  const movePill = () => {
    const active = $(".billing__opt.is-active");
    if (!active || !pill) return;
    pill.style.width = active.offsetWidth + "px";
    pill.style.transform = `translateX(${active.offsetLeft - 5}px)`;
  };

  const updatePrices = () => {
    $$(".plan__amount").forEach((el) => {
      const monthly = +el.dataset.monthly;
      const value = billing === "yearly" ? Math.round(monthly * 0.8) : monthly;
      if (animate) {
        const obj = { v: +el.textContent };
        gsap.to(obj, { v: value, duration: 0.6, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(obj.v)) });
      } else el.textContent = value;
      const billed = el.closest(".plan").querySelector(".plan__billed");
      billed.textContent = billing === "yearly" ? `Billed $${value * 12} yearly — save $${(monthly - value) * 12}` : "Billed monthly";
    });
  };

  billingBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      billing = btn.dataset.billing;
      billingBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      movePill();
      updatePrices();
    })
  );
  movePill();
  window.addEventListener("resize", movePill);
  document.fonts?.ready.then(movePill);

  const plans = $$(".plan");
  const selectPlan = (plan) => plans.forEach((p) => p.classList.toggle("is-selected", p === plan));
  plans.forEach((plan) => {
    plan.addEventListener("click", (e) => { if (!e.target.closest(".plan__join")) selectPlan(plan); });
    plan.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target === plan) { e.preventDefault(); selectPlan(plan); }
    });
  });

  $$(".plan__join").forEach((btn) =>
    btn.addEventListener("click", () => {
      selectPlan(btn.closest(".plan"));
      const interest = $("#interest");
      const msg = $("#message");
      interest.value = "membership";
      msg.value = `Hi! I'd like to join the ${btn.dataset.planName} plan (${billing} billing). Please get in touch with next steps.`;
      $("#contact").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(() => $("#name").focus({ preventScroll: true }), 900);
    })
  );

  /* ------------------------------------------------------------------------
     Gallery lightbox
     ------------------------------------------------------------------------ */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCap = $("#lbCap");
  let lbIndex = 0;
  let lastFocus = null;

  const showImage = (i) => {
    lbIndex = (i + GALLERY.length) % GALLERY.length;
    const g = GALLERY[lbIndex];
    lbImg.src = img(g.image, 1600, 80);
    lbImg.alt = g.title;
    lbCap.textContent = `${g.title}  ·  ${lbIndex + 1}/${GALLERY.length}`;
  };
  const openLB = (i) => {
    lastFocus = document.activeElement;
    showImage(i);
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("is-open"));
    document.body.classList.add("lightbox-open");
    $("#lbClose").focus();
  };
  const closeLB = () => {
    lb.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    setTimeout(() => { lb.hidden = true; }, 300);
    lastFocus?.focus();
  };

  $$(".g-item").forEach((item) => item.addEventListener("click", () => openLB(+item.dataset.index)));
  $("#lbClose").addEventListener("click", closeLB);
  $("#lbPrev").addEventListener("click", () => showImage(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => showImage(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") showImage(lbIndex - 1);
    if (e.key === "ArrowRight") showImage(lbIndex + 1);
  });

  /* ------------------------------------------------------------------------
     Testimonials slider (native scroll-snap + buttons)
     ------------------------------------------------------------------------ */
  const track = $("#testiTrack");
  const step = () => {
    const card = $(".testi", track);
    return card ? card.offsetWidth + 20 : 300;
  };
  const slide = (dir) => {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const atStart = track.scrollLeft <= 4;
    if (dir > 0 && atEnd) track.scrollTo({ left: 0 });
    else if (dir < 0 && atStart) track.scrollTo({ left: track.scrollWidth });
    else track.scrollBy({ left: dir * step() });
  };
  $("#testiPrev").addEventListener("click", () => slide(-1));
  $("#testiNext").addEventListener("click", () => slide(1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); slide(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); slide(-1); }
  });

  /* ------------------------------------------------------------------------
     Contact form validation
     ------------------------------------------------------------------------ */
  const form = $("#contactForm");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const rules = {
    name: (v) => (v.trim().length < 2 ? "Please enter your full name." : ""),
    email: (v) => (!v.trim() ? "Email is required." : !EMAIL_RE.test(v.trim()) ? "Please enter a valid email address." : ""),
    message: (v) => (v.trim().length < 10 ? "Message should be at least 10 characters." : ""),
  };

  const validateField = (input) => {
    const rule = rules[input.name];
    if (!rule) return true;
    const error = rule(input.value);
    const field = input.closest(".field");
    field.classList.toggle("is-invalid", !!error);
    field.classList.toggle("is-valid", !error);
    field.querySelector(".field__error").textContent = error;
    input.setAttribute("aria-invalid", String(!!error));
    return !error;
  };

  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => { if (input.closest(".field").classList.contains("is-invalid")) validateField(input); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = Object.keys(rules).map((n) => form.elements[n]);
    const results = inputs.map(validateField);
    const firstInvalid = inputs[results.indexOf(false)];
    if (firstInvalid) { firstInvalid.focus(); return; }

    const btn = form.querySelector('button[type="submit"]');
    const label = btn.querySelector(".btn__label");
    btn.classList.add("is-loading");
    label.textContent = "Sending…";

    // Simulated request — replace with your API / form service (Formspree, EmailJS, etc.)
    setTimeout(() => {
      btn.classList.remove("is-loading");
      label.textContent = "Send Message";
      form.reset();
      $$(".field", form).forEach((f) => f.classList.remove("is-valid", "is-invalid"));
      const ok = $("#formSuccess");
      ok.hidden = false;
      setTimeout(() => (ok.hidden = true), 6000);
    }, 1200);
  });

  /* Newsletter */
  const news = $("#newsletterForm");
  const newsMsg = $("#newsletterMsg");
  news.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = news.querySelector("input");
    const valid = EMAIL_RE.test(input.value.trim());
    newsMsg.textContent = valid ? "You're in! Check your inbox." : "Please enter a valid email.";
    newsMsg.className = "newsletter__msg " + (valid ? "is-ok" : "is-error");
    if (valid) input.value = "";
  });

  /* ------------------------------------------------------------------------
     Misc: opening status, year
     ------------------------------------------------------------------------ */
  (() => {
    const el = $("#openStatus");
    if (!el) return;
    const now = new Date();
    const day = now.getDay(); // 0 Sun … 6 Sat
    const h = now.getHours() + now.getMinutes() / 60;
    const [open, close] = day === 0 ? [8, 18] : day === 6 ? [7, 21] : [5, 23];
    const isOpen = h >= open && h < close;
    el.textContent = isOpen ? `Open now · closes ${String(close).padStart(2, "0")}:00` : "Closed now";
    el.classList.add(isOpen ? "is-open" : "is-closed");
  })();

  $("#year").textContent = new Date().getFullYear();
})();
