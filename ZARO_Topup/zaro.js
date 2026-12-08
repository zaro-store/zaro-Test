
document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelector(".nav-links");

  if (navbar && navLinks) {
    const menuButton = document.createElement("button");

    menuButton.className = "mobile-menu-button";
    menuButton.type = "button";
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-label", "فتح القائمة");
    menuButton.setAttribute("aria-expanded", "false");

    navbar.insertBefore(menuButton, navLinks);

    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("menu-open");
      menuButton.textContent = isOpen ? "✕" : "☰";
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("menu-open");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal elements on scroll
  const revealElements = document.querySelectorAll(
    ".game-card, .section-heading, .promo-content, .hero-content"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => {
      element.classList.add("revealed");
    });
  }

  // Interactive game cards
  document.querySelectorAll(".game-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.setProperty("--hover-scale", "1");
    });

    card.addEventListener("mouseleave", () => {
      card.style.removeProperty("--hover-scale");
    });
  });

  // Platform-wide maintenance mode, controlled from the admin dashboard.
  import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm")
    .then(async ({ createClient }) => {
      const client = createClient("https://rtqdcbkttrxbmglzllmv.supabase.co", "sb_publishable_iqwtKiJMmx9QEO4l1Zo7iQ_kHvZZH0c");
      const { data, error } = await client.from("app_settings").select("setting_value").eq("setting_key", "maintenance_mode").maybeSingle();
      if (error || data?.setting_value !== true) return;
      const overlay = document.createElement("main");
      overlay.setAttribute("role", "alert");
      overlay.style.cssText = "position:fixed;inset:0;z-index:999999;background:#080808;color:#fff;display:grid;place-content:center;text-align:center;padding:28px;font-family:Cairo,sans-serif";
      overlay.innerHTML = '<div style="color:#ff7900;font-size:34px;font-weight:900;letter-spacing:3px">ZARO.</div><h1 style="color:#ffc400">نرجعلك قريب</h1><p style="max-width:440px;line-height:2;color:#ddd">المتجر تحت الصيانة حاليًا لتحسين الخدمة. حاول مرة تانية بعد قليل.</p>';
      document.body.appendChild(overlay);
    })
    .catch(error => console.warn("ZARO platform settings unavailable", error));


  // Cinematic smoke and rising embers, rendered as real animated elements.
  if (!document.getElementById("zaro-cinematic-fx")) {
    const fx = document.createElement("div");
    fx.id = "zaro-cinematic-fx";
    fx.setAttribute("aria-hidden", "true");
    ["smoke-a","smoke-b","smoke-c"].forEach(name => {
      const smoke = document.createElement("span");
      smoke.className = "zaro-smoke " + name;
      fx.appendChild(smoke);
    });
    for (let i = 0; i < 54; i++) {
      const spark = document.createElement("i");
      spark.className = "zaro-spark";
      const x = (i * 37 + 11) % 100;
      const drift = ((i * 29) % 150) - 75;
      const size = 1 + ((i * 7) % 3);
      const duration = 5 + ((i * 13) % 90) / 10;
      const delay = -((i * 17) % 90) / 10;
      spark.style.setProperty("--x", x + "%");
      spark.style.setProperty("--drift", drift + "px");
      spark.style.setProperty("--s", size + "px");
      spark.style.setProperty("--t", duration + "s");
      spark.style.setProperty("--d", delay + "s");
      fx.appendChild(spark);
    }
    document.body.prepend(fx);
  }

  // Current year
  document.querySelectorAll(".footer p").forEach(footer => {
    footer.textContent = footer.textContent.replace(
      /©\s*\d{4}/,
      `© ${new Date().getFullYear()}`
    );
  });

});
