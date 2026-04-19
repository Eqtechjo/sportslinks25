/* ===============================
   Sports Links – Subtle Animations
   =============================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ===== 1. Fade + Slide for Text ===== */
  const animatedText = document.querySelectorAll(
    "h1, h2, h3, h4, .title, .subtitle",
  );

  animatedText.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(14px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    el.style.willChange = "transform, opacity";
  });

  const textObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          entry.target.style.willChange = "auto";
          textObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  animatedText.forEach((el) => textObserver.observe(el));

  /* ===== 2. Section Reveal ===== */
  const sections = document.querySelectorAll(
    "section, .card, .info-box, .plan-card",
  );

  sections.forEach((sec) => {
    sec.style.opacity = "0";
    sec.style.transform = "translateY(20px)";
    sec.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    sec.style.willChange = "transform, opacity";
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          entry.target.style.willChange = "auto";
          sectionObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  /* ===== 3. Button Micro Interaction ===== */
  const buttons = document.querySelectorAll("button, a");

  buttons.forEach((btn) => {
    btn.style.transition = "transform 0.25s ease, box-shadow 0.25s ease";

    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "translateY(-2px)";
      btn.style.boxShadow = "0 6px 18px rgba(237,165,3,0.25)";
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translateY(0)";
      btn.style.boxShadow = "none";
    });
  });

  /* ===== 4. Cards Hover Lift ===== */
  const cards = document.querySelectorAll(".card, .plan-card, .info-box");

  cards.forEach((card) => {
    card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";

    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-6px)";
      card.style.boxShadow = "0 12px 28px rgba(0,0,0,0.4)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
      card.style.boxShadow = "none";
    });
  });
});
