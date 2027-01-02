/* Shafit Rides — progressive enhancement, accessible menus and local enquiry preparation. */
(() => {
  "use strict";
  document.documentElement.classList.add("js-ready");
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  const header = document.getElementById("siteHeader");
  if (toggle && nav) {
    const setMenu = (open, returnFocus = false) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation",
      );
      nav.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      if (!open && returnFocus) toggle.focus();
    };
    toggle.addEventListener("click", () =>
      setMenu(toggle.getAttribute("aria-expanded") !== "true"),
    );
    nav
      .querySelectorAll("a")
      .forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (
        e.key === "Escape" &&
        !e.defaultPrevented &&
        nav.classList.contains("open")
      )
        setMenu(false, true);
    });
    document.addEventListener("click", (e) => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(e.target) &&
        !toggle.contains(e.target)
      )
        setMenu(false);
    });
    const desktop = window.matchMedia("(min-width: 851px)");
    desktop.addEventListener?.("change", (e) => {
      if (e.matches) setMenu(false);
    });
  }
  // Native details makes Services usable on keyboard, touch and even without JS.
  const serviceMenu = document.querySelector(".service-menu");
  if (serviceMenu) {
    const summary = serviceMenu.querySelector("summary");
    const closeServices = () => {
      serviceMenu.open = false;
    };
    serviceMenu
      .querySelectorAll("a")
      .forEach((link) => link.addEventListener("click", closeServices));
    document.addEventListener("click", (event) => {
      if (serviceMenu.open && !serviceMenu.contains(event.target))
        closeServices();
    });
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape" && serviceMenu.open) {
          event.preventDefault();
          closeServices();
          summary.focus();
        }
      },
      true,
    );
    toggle?.addEventListener("click", closeServices);
    window
      .matchMedia("(min-width: 851px)")
      .addEventListener?.("change", closeServices);
    // Close the dropdown too when the whole mobile navigation closes.
    if (nav)
      new MutationObserver(() => {
        if (!nav.classList.contains("open") && window.innerWidth <= 850)
          closeServices();
      }).observe(nav, { attributes: true, attributeFilter: ["class"] });
  }
  if (header) {
    let scrollFrame = 0;
    const update = () => {
      scrollFrame = 0;
      const y = window.scrollY;
      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("scrolled", y > 8);
      header.style.setProperty(
        "--scroll-progress",
        String(distance > 0 ? Math.min(1, Math.max(0, y / distance)) : 0),
      );
    };
    const scheduleUpdate = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("load", scheduleUpdate, { once: true });
  }
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // The sticky header hands social shortcuts over to the footer as it enters view.
  const topSocials = document.querySelector(".top-socials");
  const footer = document.querySelector(".site-footer");
  if (topSocials && footer) {
    let pending = false;
    let hidden = null;
    const syncSocials = () => {
      pending = false;
      const next = footer.getBoundingClientRect().top < window.innerHeight - 12;
      if (next === hidden) return;
      hidden = next;
      topSocials.classList.toggle("socials-at-footer", next);
      topSocials.inert = next;
      if (next) topSocials.setAttribute("aria-hidden", "true");
      else topSocials.removeAttribute("aria-hidden");
    };
    const scheduleSocials = () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(syncSocials);
      }
    };
    syncSocials();
    window.addEventListener("scroll", scheduleSocials, { passive: true });
    window.addEventListener("resize", scheduleSocials, { passive: true });
    window.addEventListener("load", scheduleSocials, { once: true });
    window.addEventListener("pageshow", scheduleSocials);
    if ("ResizeObserver" in window) {
      const layoutObserver = new ResizeObserver(scheduleSocials);
      layoutObserver.observe(document.body);
    }
  }

  // Scroll choreography: each section receives motion appropriate to its content.
  // Entrances run once; hover interactions remain separate and responsive.
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !reduced.matches) {
    const mark = (element, variant = "rise", delay = 0) => {
      if (!element) return;
      element.setAttribute("data-reveal", "");
      element.dataset.motion = variant;
      element.style.setProperty("--reveal-delay", delay + "ms");
    };
    const markAll = (selector, variant, stagger = 0) => {
      document
        .querySelectorAll(selector)
        .forEach((element, index) => mark(element, variant, stagger * index));
    };

    // The booking bar appears field by field, directly beneath the hero.
    markAll(".quick-heading", "left");
    markAll(".quick-form > *", "rise", 65);

    // Editorial imagery reveals in from its outside edge; text follows.
    markAll(".image-editorial", "mask-left");
    markAll(".editorial-copy", "right", 80);
    markAll(".section-heading", "heading");
    document.querySelectorAll(".about-grid").forEach((grid) => {
      mark(grid.children[0], "left");
      mark(grid.children[1], "right", 85);
    });

    // Card grids use short staggered entrances rather than simultaneous fades.
    document
      .querySelectorAll(".service-grid, .fleet-grid, .steps, .values-grid")
      .forEach((grid) => {
        [...grid.children].forEach((item, index) =>
          mark(
            item,
            grid.matches(".steps,.values-grid") ? "step" : "card",
            (index % 4) * 90,
          ),
        );
      });

    // Alternating photo/copy direction follows the service page layout.
    document.querySelectorAll(".service-row").forEach((row, index) => {
      row.removeAttribute("data-reveal");
      const even = index % 2 === 1;
      mark(
        row.querySelector(".service-row-photo"),
        even ? "mask-right" : "mask-left",
      );
      mark(
        row.querySelector(".service-row-copy"),
        even ? "left" : "right",
        100,
      );
    });
    markAll(".section-note", "rise");
    markAll(".contact-form-panel", "rise");
    markAll(".contact-aside", "right", 90);
    markAll(".credits", "rise");
    document.querySelectorAll(".cta-inner").forEach((cta) => {
      cta.removeAttribute("data-reveal");
      mark(cta.children[0], "heading");
      mark(cta.querySelector(".button"), "right", 100);
    });

    const elements = [...document.querySelectorAll("[data-reveal]")];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px 55px 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-in-view");
            sectionObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 },
    );
    document
      .querySelectorAll(".quick-book,.section,.cta-band")
      .forEach((section) => sectionObserver.observe(section));
    document.documentElement.classList.add("motion-ready");
    const releaseMotion = (event) => {
      if (!event.matches) return;
      document.documentElement.classList.remove("motion-ready");
      observer.disconnect();
      sectionObserver.disconnect();
    };
    reduced.addEventListener?.("change", releaseMotion);
  }

  // Insert the complete profile URLs here when accounts are ready.
  const socialLinks = {
    instagram: "https://www.instagram.com/shafitrides/",
    facebook: "https://www.facebook.com/profile.php?id=61598325902213",
    tiktok: "https://www.tiktok.com/@shafitrides?lang=en",
    linkedin: "https://www.linkedin.com/company/shafit-rides/",
  };
  document.querySelectorAll("[data-social]").forEach((link) => {
    const url = socialLinks[link.dataset.social];
    if (!url) return;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
      link.href = parsed.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
      const name =
        link.dataset.social === "linkedin"
          ? "LinkedIn"
          : link.dataset.social === "tiktok"
            ? "TikTok"
            : link.dataset.social[0].toUpperCase() +
              link.dataset.social.slice(1);
      link.setAttribute("aria-label", name);
      link.title = name;
    } catch {
      /* Leave unconfigured links inactive. */
    }
  });

  const form = document.getElementById("enquiryForm");
  if (!form) return;
  const query = new URLSearchParams(location.search);
  const select = document.getElementById("serviceChoice");
  const service = query.get("service");
  if (service) {
    const option = [...select.options].find(
      (o) => o.value.toLowerCase() === service.toLowerCase(),
    );
    if (option) select.value = option.value;
  }
  ["pickup", "destination"].forEach((key) => {
    const value = query.get(key);
    if (value) form.elements.namedItem(key).value = value.slice(0, 250);
  });
  const dateEl = document.getElementById("travelDate");
  // Local date, not UTC, to avoid excluding today's journeys.
  const now = new Date();
  dateEl.min = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
  const note = document.getElementById("formNote");
  const getEnquiry = () => {
    const data = new FormData(form);
    const get = (name) => String(data.get(name) || "").trim();
    const fields = [
      ["Full name", "name"],
      ["Email", "email"],
      ["Phone", "phone"],
      ["Service or vehicle", "service"],
      ["Pickup", "pickup"],
      ["Destination", "destination"],
      ["Date", "date"],
      ["Passengers", "passengers"],
    ];
    const lines = fields.map(
      ([label, key]) => label + ": " + (get(key) || "Not provided"),
    );
    return {
      subject: "Shafit Rides enquiry — " + (get("service") || "Transport"),
      body:
        "Hello Shafit Rides,\n\nI would like to request a transport quote.\n\n" +
        lines.join("\n") +
        "\n\nJourney details:\n" +
        get("details") +
        "\n\nThank you.",
    };
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const { subject, body } = getEnquiry();
    note.textContent =
      "Your email application should open with the enquiry ready to review and send. If it does not, copy the enquiry or email shafitrides@gmail.com directly.";
    window.location.href =
      "mailto:shafitrides@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  });
  const copy = document.getElementById("copyEnquiry");
  copy.addEventListener("click", async () => {
    if (!form.reportValidity()) return;
    const { subject, body } = getEnquiry();
    const content = "Subject: " + subject + "\n\n" + body;
    try {
      await navigator.clipboard.writeText(content);
      note.textContent =
        "Enquiry copied. Paste it into an email or message to Shafit Rides.";
    } catch {
      // Works on local files and browsers which deny clipboard access.
      const field = document.createElement("textarea");
      field.value = content;
      field.setAttribute("aria-label", "Prepared enquiry text");
      field.rows = 10;
      note.textContent =
        "Copy the prepared enquiry below, then paste into your email or messaging app.";
      note.appendChild(field);
      field.focus();
      field.select();
    }
  });
})();
