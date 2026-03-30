document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll('a[href^="#"]');
  const navbar = document.getElementById("mainNav");
  const navbarCollapse = document.getElementById("navbarLinks");
  const bsCollapse =
    navbarCollapse && window.bootstrap
      ? new window.bootstrap.Collapse(navbarCollapse, { toggle: false })
      : null;

  const setActivePageLink = () => {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const links = document.querySelectorAll('.navbar .nav-link[href$=".html"], .navbar .nav-link[href="index.html"]');
    links.forEach((a) => {
      if (!(a instanceof HTMLAnchorElement)) return;
      const href = (a.getAttribute("href") || "").toLowerCase();
      a.classList.toggle("active", href === file);
    });
  };
  setActivePageLink();

  const scrollToTarget = (target) => {
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const extraOffset = 12;
    const targetTop = target.offsetTop - navbarHeight - extraOffset;

    window.scrollTo({
      top: Math.max(targetTop, 0),
      behavior: "smooth",
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (!target) return;
      event.preventDefault();

      const isMenuExpanded =
        navbarCollapse && navbarCollapse.classList.contains("show") && bsCollapse;

      if (isMenuExpanded) {
        navbarCollapse.addEventListener(
          "hidden.bs.collapse",
          () => scrollToTarget(target),
          { once: true }
        );
        bsCollapse.hide();
      } else {
        scrollToTarget(target);
      }
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));

  const interactiveButtons = document.querySelectorAll(".btn, .project-link");
  interactiveButtons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
      button.style.transform = "translateY(-2px) scale(1.01)";
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "";
    });
  });

  const currentYear = document.getElementById("year");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
});
