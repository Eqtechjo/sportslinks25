document.addEventListener("DOMContentLoaded", function () {
  /* ================== PAGE LOADER ================== */
  const loader = document.createElement("div");
  loader.style.cssText =
    "position:fixed;inset:0;background:#0b0e14;display:flex;align-items:center;justify-content:center;z-index:99999;transition:opacity .4s ease";
  loader.innerHTML = `<div style="width:55px;height:55px;border:4px solid rgba(255,255,255,.2);border-top:4px solid #00d4ff;border-radius:50%;animation:spin 1s linear infinite;"></div>`;
  document.body.appendChild(loader);

  const style = document.createElement("style");
  style.textContent = `
    html { scroll-behavior:smooth; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `;
  document.head.appendChild(style);

  window.addEventListener("load", function () {
    setTimeout(() => (loader.style.opacity = "0"), 300);
    setTimeout(() => loader.remove(), 700);
  });

  /* ================== PAGE TRANSITION ================== */
  document.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (
        href &&
        !href.startsWith("#") &&
        !href.startsWith("javascript") &&
        !this.target
      ) {
        e.preventDefault();
        loader.style.opacity = "1";
        setTimeout(() => {
          window.location.href = href;
        }, 300);
      }
    });
  });

  /* ================== BUTTON LOADER ================== */
  document.querySelectorAll("button[type='submit']").forEach((btn) => {
    btn.addEventListener("click", function () {
      if (btn.dataset.loading === "true") return;
      btn.dataset.loading = "true";
      const original = btn.innerHTML;
      btn.style.opacity = ".7";
      btn.innerHTML = "Loading...";
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.opacity = "1";
        btn.dataset.loading = "false";
      }, 1500);
    });
  });

  /* ================== FILTER CLICK MICRO ANIMATION ================== */
  document.querySelectorAll(".filter-item.toggle").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".card").forEach((card) => {
        card.style.transform = "scale(.96)";
      });
      setTimeout(
        () =>
          document.querySelectorAll(".card").forEach((card) => {
            card.style.transform = "scale(1)";
          }),
        150,
      );
    });
  });

  /* ================== DROPDOWN EFFECTS ================== */
  document
    .querySelectorAll(".filter-item.dropdown .dropdown-menu")
    .forEach((menu) => {
      menu.style.transition = "opacity .25s ease, transform .25s ease";
      menu.style.opacity = "0";
      menu.style.transform = "translateY(-8px)";

      const observer = new MutationObserver(() => {
        if (menu.style.display === "block") {
          setTimeout(() => {
            menu.style.opacity = "1";
            menu.style.transform = "translateY(0)";
          }, 10);
        } else {
          menu.style.opacity = "0";
          menu.style.transform = "translateY(-8px)";
        }
      });
      observer.observe(menu, { attributes: true, attributeFilter: ["style"] });
    });

  // Close dropdown on click outside
  document.addEventListener("click", function (e) {
    document
      .querySelectorAll(".filter-item.dropdown .dropdown-menu")
      .forEach((menu) => {
        if (
          menu.style.display === "block" &&
          !menu.closest(".filter-item.dropdown").contains(e.target)
        ) {
          menu.style.opacity = "0";
          menu.style.transform = "translateY(-8px)";
          setTimeout(() => {
            menu.style.display = "none";
          }, 200);
        }
      });
  });

  /* ================== CARDS ENTRANCE & HOVER ================== */
  function initCards(cards) {
    cards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      card.style.transition = "opacity .4s ease, transform .4s ease";
      card.style.willChange = "transform, opacity";

      setTimeout(
        () => {
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
          card.style.willChange = "auto";
        },
        200 + index * 80,
      );

      card.style.cursor = "pointer";
      card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(0) scale(1.02)";
        card.style.transition = "transform .2s ease";
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
        card.style.transition = "transform .2s ease";
      });
    });
  }

  // Initialize existing cards
  initCards(document.querySelectorAll(".card"));

  // Observe dynamic cards
  const cardsContainer = document.querySelector("#cards");
  if (cardsContainer) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          const newCards = Array.from(mutation.addedNodes).filter(
            (node) => node.classList && node.classList.contains("card"),
          );
          initCards(newCards);
        }
      });
    });
    observer.observe(cardsContainer, { childList: true });
  }

  /* ================== CURSOR POINTER ================== */
  const clickable = document.querySelectorAll(`
    button,
    .filter-item,
    .dropdown-menu div,
    .card,
    #logoutBtn,
    #accountIcon
  `);
  clickable.forEach((el) => (el.style.cursor = "pointer"));
});
function redirectLogoToHome() {
  const logoSrc =
    "https://res.cloudinary.com/dcbxuax2c/image/upload/v1768402660/Group_prrfzd.svg";
  document.querySelectorAll(`img[src="${logoSrc}"]`).forEach((img) => {
    img.style.cursor = "pointer"; // يظهر مؤشر الضغط
    img.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  });
}

// نفّذ الفانكشن بعد تحميل الصفحة
document.addEventListener("DOMContentLoaded", redirectLogoToHome);
