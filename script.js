(function () {
  const links = document.querySelectorAll("[data-track]");
  const counter = document.querySelectorAll("[data-local-count]");
  const pageKey = document.body.getAttribute("data-page") || "home";

  const saved = Number(localStorage.getItem("sd_visit_" + pageKey) || "0") + 1;
  localStorage.setItem("sd_visit_" + pageKey, String(saved));

  counter.forEach(el => {
    const key = el.getAttribute("data-local-count");
    if (key) {
      const val = Number(localStorage.getItem(key) || "0");
      el.textContent = val;
    }
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      const key = link.getAttribute("data-track");
      const current = Number(localStorage.getItem(key) || "0") + 1;
      localStorage.setItem(key, String(current));
      document.querySelectorAll(`[data-local-count="${key}"]`).forEach(el => {
        el.textContent = current;
      });
    });
  });

  const visitTag = document.querySelector("[data-page-visits]");
  if (visitTag) visitTag.textContent = saved;
})();
