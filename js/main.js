/* =========================================================
   MAIN — builds sections from data.js and runs animations.
   You normally don't need to edit this file.
   ========================================================= */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#year").textContent = new Date().getFullYear();

/* ---------- 1. Icons for services ---------- */
const ICONS = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  building: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/></svg>',
  hammer: '<svg viewBox="0 0 24 24"><path d="m14 7 3-3 3 3-3 3"/><path d="M15.5 8.5 5 19a1.4 1.4 0 0 1-2-2L13.5 6.5"/><path d="M11 4h5"/></svg>',
  ruler: '<svg viewBox="0 0 24 24"><path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>',
  calc: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>',
  road: '<svg viewBox="0 0 24 24"><path d="M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v2"/></svg>',
};

/* ---------- 2. Build content from data.js ---------- */
$("#servicesGrid").innerHTML = SERVICES.map((s) => {
  const href = s.filter ? "#projects" : "#contact";
  const label = s.filter ? "View Projects" : "Inquire Now";
  return `
  <a class="service reveal" href="${href}" ${s.filter ? `data-show="${s.filter}"` : ""}>
    <div class="service__icon">${ICONS[s.icon] || ICONS.building}</div>
    <h3>${s.name}</h3>
    <p>${s.text}</p>
    <span class="service__link">${label} <span class="service__arrow">→</span></span>
  </a>`;
}).join("");

$("#projectsGrid").innerHTML = PROJECTS.map(
  (p, i) => `
  <article class="project reveal" data-index="${i}" data-category="${p.category}">
    <div class="project__media">
      <img src="${p.image}" alt="${p.title}" loading="lazy" />
      <div class="project__overlay"><span>View Project</span></div>
    </div>
    <div class="project__body">
      <span class="project__type">${p.type}</span>
      <h3>${p.title}</h3>
      <p>${p.location}</p>
    </div>
  </article>`
).join("");

/* ---------- 3. Scroll reveal (with small stagger in grids) ---------- */
$$(".services__grid, .projects__grid, .contact__grid, .stats").forEach((grid) => {
  [...grid.children].forEach((el, i) => (el.style.transitionDelay = `${(i % 3) * 0.1}s`));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("is-visible");
      // remove the stagger delay after it appears so hover effects respond instantly
      setTimeout(() => (el.style.transitionDelay = ""), 1200);
      revealObserver.unobserve(el);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
$$(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- 4. Number counters ---------- */
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      const dur = reduceMotion ? 0 : 1500;
      const start = performance.now();
      (function step(now) {
        const t = dur ? Math.min((now - start) / dur, 1) : 1;
        el.textContent = Math.round((1 - Math.pow(1 - t, 3)) * target);
        if (t < 1) requestAnimationFrame(step);
      })(start);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
$$("[data-count]").forEach((el) => counterObserver.observe(el));

/* ---------- 5. Header: solid on scroll + active link ---------- */
const header = $("#header");
const navLinks = $$(".nav a:not(.btn)");
const sections = navLinks.map((a) => $(a.getAttribute("href")));

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 40);

  const pos = window.scrollY + window.innerHeight * 0.35;
  let current = 0;
  sections.forEach((sec, i) => {
    if (sec && sec.offsetTop <= pos) current = i;
  });
  navLinks.forEach((a, i) => a.classList.toggle("is-active", i === current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 6. Mobile menu ---------- */
function setMenu(open) {
  header.classList.toggle("menu-open", open);
  document.body.classList.toggle("no-scroll", open);
}
$("#menuBtn").addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
$$(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

/* ---------- 7. Project filters ---------- */
function applyFilter(f) {
  $$(".filter").forEach((b) => b.classList.toggle("is-active", b.dataset.filter === f));

  $$(".project").forEach((card) => {
    const show = f === "all" || card.dataset.category.split(" ").includes(f);
    card.classList.toggle("is-hidden", !show);
    if (show) {
      card.classList.remove("is-visible");
      requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add("is-visible")));
    }
  });
}

$$(".filter").forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));

// Service cards (and footer links) with data-show jump to Projects already filtered
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-show]");
  if (link) applyFilter(link.dataset.show);
});

/* ---------- 8. Project lightbox ---------- */
const modal = $("#modal");
let current = 0;

function fillModal(i) {
  const p = PROJECTS[i];
  current = i;
  $("#modalImg").src = p.image;
  $("#modalImg").alt = p.title;
  $("#modalTitle").textContent = p.title;
  $("#modalLocation").textContent = p.location;
  $("#modalType").textContent = p.type;
}

function openModal(i) {
  fillModal(i);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function step(dir) {
  const list = $$(".project:not(.is-hidden)").map((c) => +c.dataset.index);
  const next = list[(list.indexOf(current) + dir + list.length) % list.length];
  const parts = [$("#modalImg"), $(".modal__info")];
  parts.forEach((el) => el.classList.add("is-fading"));
  setTimeout(() => {
    fillModal(next);
    parts.forEach((el) => el.classList.remove("is-fading"));
  }, 250);
}

$("#projectsGrid").addEventListener("click", (e) => {
  const card = e.target.closest(".project");
  if (card) openModal(+card.dataset.index);
});
$("#modalClose").addEventListener("click", closeModal);
$("#modalPrev").addEventListener("click", () => step(-1));
$("#modalNext").addEventListener("click", () => step(1));
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("is-open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

/* ---------- 9. Logo animation in Contact ---------- */
const logoVideo = $("#logoVideo");
if (logoVideo) {
  const playLogo = () => {
    if (reduceMotion) return;
    logoVideo.currentTime = 0;
    logoVideo.play().catch(() => {});
  };

  // play once each time the section scrolls into view
  new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && playLogo()),
    { threshold: 0.5 }
  ).observe(logoVideo);

  // click the panel to replay
  $("#logoBox").addEventListener("click", playLogo);

  // reduced motion: just show the finished logo
  if (reduceMotion) {
    logoVideo.addEventListener("loadedmetadata", () => (logoVideo.currentTime = logoVideo.duration - 0.05));
  }
}

/* ---------- 10. Cost calculator ---------- */
const peso = (n) => "₱" + Math.round(n).toLocaleString("en-PH");
const roundTo = (n, step = 1000) => Math.round(n / step) * step;
let lastEstimate = null;

const calcForm = $("#calcForm");
if (calcForm) {
  const C = CALCULATOR;
  const range = $("#areaRange");
  const number = $("#areaNumber");
  Object.assign(range, { min: C.area.min, max: C.area.max, step: C.area.step, value: C.area.default });
  Object.assign(number, { min: C.area.min, max: C.area.max, value: C.area.default });

  const labels = {
    type: { residential: "Residential", commercial: "Commercial" },
    service: { design: "Design Only", build: "Design & Build", renovation: "Renovation" },
    finish: { basic: "Basic", standard: "Standard", premium: "Premium", elegant: "Elegant" },
  };

  function calculate() {
    const data = new FormData(calcForm);
    const type = data.get("type");
    const service = data.get("service");
    const floors = +data.get("floors");
    const finish = data.get("finish");
    const area = Math.min(Math.max(+number.value || C.area.min, C.area.min), C.area.max);

    const factor = C.typeFactor[type] * (1 + (floors - 1) * C.extraFloorFactor);
    const design = area * C.designRate[finish] * C.typeFactor[type];
    let build = 0;
    if (service === "build") build = area * C.buildRate[finish] * factor;
    if (service === "renovation") build = area * C.buildRate[finish] * factor * C.renovationFactor;

    const total = design + build;
    const low = roundTo(total * (1 - C.rangeSpread));
    const high = roundTo(total * (1 + C.rangeSpread));

    // rough timeline in months
    let months;
    if (service === "design") months = area <= 150 ? "1–2 months" : "2–3 months";
    else {
      const m = Math.max(3, Math.round(area / (service === "renovation" ? 60 : 35) + floors));
      months = `${m}–${m + 2} months`;
    }

    // update the result card
    const totalEl = $("#calcTotal");
    totalEl.textContent = peso(roundTo(total));
    totalEl.classList.remove("bump");
    void totalEl.offsetWidth;
    totalEl.classList.add("bump");
    $("#calcRange").textContent = `Range: ${peso(low)} – ${peso(high)}`;
    $("#calcDesign").textContent = peso(design);
    $("#calcBuildLabel").textContent = service === "renovation" ? "Renovation Works" : "Construction";
    $("#calcBuild").textContent = build ? peso(build) : "Not included";
    $("#calcPerSqm").textContent = peso(total / area);
    $("#calcTime").textContent = months;

    lastEstimate = {
      type: labels.type[type],
      service: labels.service[service],
      area,
      floors: floors === 4 ? "4+" : floors,
      finish: labels.finish[finish],
      total: peso(roundTo(total)),
      range: `${peso(low)} – ${peso(high)}`,
      months,
    };
  }

  function syncArea(value) {
    range.value = value;
    number.value = value;
    range.style.setProperty("--fill", ((value - C.area.min) / (C.area.max - C.area.min)) * 100 + "%");
  }

  range.addEventListener("input", () => { syncArea(range.value); calculate(); });
  number.addEventListener("input", () => {
    range.value = number.value;
    range.style.setProperty("--fill", ((range.value - C.area.min) / (C.area.max - C.area.min)) * 100 + "%");
    calculate();
  });
  number.addEventListener("change", () => {
    syncArea(Math.min(Math.max(+number.value || C.area.min, C.area.min), C.area.max));
    calculate();
  });
  calcForm.addEventListener("change", calculate);

  syncArea(C.area.default);
  calculate();

  $("#calcSend").addEventListener("click", () => openInquiry(lastEstimate));
}

/* ---------- 11. Inquiry form popup ---------- */
const inquiry = $("#inquiry");
const inquiryForm = $("#inquiryForm");
let inquiryEstimate = null;

function estimateText(e) {
  return [
    `Project Type: ${e.type}`,
    `Service: ${e.service}`,
    `Floor Area: ${e.area} sqm`,
    `Floors: ${e.floors}`,
    `Finish Level: ${e.finish}`,
    `Estimated Cost: ${e.total} (range ${e.range})`,
    `Est. Timeline: ${e.months}`,
  ].join("\n");
}

function openInquiry(estimate = null) {
  inquiryEstimate = estimate;
  const box = $("#inquiryEstimate");
  if (estimate) {
    box.innerHTML =
      `<strong>Your estimate:</strong> ${estimate.total}<br />` +
      `${estimate.service} · ${estimate.type} · ${estimate.area} sqm · ${estimate.floors} floor(s) · ${estimate.finish} finish`;
    box.hidden = false;
    if (!inquiryForm.message.value) inquiryForm.message.value = "Hi, I would like to request a detailed quotation for this project.";
  } else {
    box.hidden = true;
  }
  $("#inquiryBody").hidden = false;
  $("#inquiryDone").hidden = true;
  $("#inquiryError").hidden = true;
  inquiry.classList.add("is-open");
  inquiry.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  setTimeout(() => inquiryForm.name.focus(), 350);
}

function closeInquiry() {
  inquiry.classList.remove("is-open");
  inquiry.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

$$("[data-inquiry]").forEach((el) => el.addEventListener("click", () => openInquiry()));
$("#inquiryClose").addEventListener("click", closeInquiry);
$("#inquiryOk").addEventListener("click", closeInquiry);
inquiry.addEventListener("click", (e) => { if (e.target === inquiry) closeInquiry(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && inquiry.classList.contains("is-open")) closeInquiry();
});

function showDone(mode) {
  const mail = $("#inquiryMail");
  mail.href = `mailto:${CONTACT_EMAIL}`;
  mail.textContent = CONTACT_EMAIL;
  if (mode === "sent") {
    $("#inquiryDoneTitle").textContent = "Message sent!";
    $("#inquiryDoneText").textContent = "Thank you for reaching out. Our team will get back to you as soon as possible.";
    $(".inquiry__alt").hidden = true;
  } else {
    $("#inquiryDoneTitle").textContent = "Almost done!";
    $("#inquiryDoneText").innerHTML =
      "Your email app has opened with your message. Just press <strong>Send</strong> there and we’ll get back to you soon.";
    $(".inquiry__alt").hidden = false;
  }
  $("#inquiryBody").hidden = true;
  $("#inquiryDone").hidden = false;
  inquiryForm.reset();
}

inquiryForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = inquiryForm;
  const checks = [
    [f.name, f.name.value.trim() !== ""],
    [f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())],
    [f.message, f.message.value.trim() !== ""],
  ];
  checks.forEach(([input, ok]) => input.closest(".field").classList.toggle("is-invalid", !ok));
  const valid = checks.every(([, ok]) => ok);
  $("#inquiryError").hidden = valid;
  if (!valid) return;

  // build the email (opens the visitor's email app)
  const subject = `Project Inquiry from ${f.name.value.trim()}`;
  let body =
    `Name: ${f.name.value.trim()}\n` +
    `Email: ${f.email.value.trim()}\n` +
    `Phone: ${f.phone.value.trim() || "-"}\n` +
    `Project Location: ${f.location.value.trim() || "-"}\n\n` +
    `${f.message.value.trim()}\n`;
  if (inquiryEstimate) body += `\n--- Cost Calculator Estimate ---\n${estimateText(inquiryEstimate)}\n`;

  const openEmailApp = () => {
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showDone("email-app");
  };

  // No Formspree ID yet → use the visitor's email app
  if (!FORMSPREE_ID) return openEmailApp();

  // Automatic sending through Formspree
  const btn = $(".inquiry__submit");
  const btnText = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Sending...";
  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: subject,
        name: f.name.value.trim(),
        email: f.email.value.trim(), // lets you press "Reply" in Gmail
        phone: f.phone.value.trim() || "-",
        location: f.location.value.trim() || "-",
        message: f.message.value.trim(),
        estimate: inquiryEstimate ? estimateText(inquiryEstimate) : "-",
      }),
    });
    if (!res.ok) throw new Error("Send failed");
    showDone("sent");
  } catch (err) {
    openEmailApp(); // backup if sending fails (e.g. no internet)
  } finally {
    btn.disabled = false;
    btn.textContent = btnText;
  }
});
