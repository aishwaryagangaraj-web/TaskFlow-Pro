(function () {
  const saved = localStorage.getItem("taskflow-theme");
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.title = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;
    });
  };
  apply(saved || preferred);
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("taskflow-theme", next);
    apply(next);
    window.dispatchEvent(new CustomEvent("themechanged"));
  });
})();
