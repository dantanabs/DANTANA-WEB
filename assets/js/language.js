(() => {
  const supported = ["es", "en"];
  const path = location.pathname;
  const isNested = path.includes("/pages/");
  const localePath = (lang) => `${isNested ? "../" : ""}locales/${lang}.json`;
  async function applyLanguage(lang) {
    const chosen = supported.includes(lang) ? lang : "es";
    try {
      const response = await fetch(localePath(chosen));
      if (!response.ok) throw new Error("Locale unavailable");
      const dictionary = await response.json();
      document.documentElement.lang = chosen;
      document.querySelectorAll("[data-i18n]").forEach(node => {
        const value = dictionary[node.dataset.i18n];
        if (typeof value === "string") node.textContent = value;
      });
      document.querySelectorAll("[data-i18n-aria]").forEach(node => {
        const value = dictionary[node.dataset.i18nAria];
        if (typeof value === "string") node.setAttribute("aria-label", value);
      });
      const select = document.getElementById("language-select");
      if (select) select.value = chosen;
      document.title = dictionary.pageTitle || document.title;
      try { localStorage.setItem("dantana-language", chosen); } catch (_) {}
    } catch (error) {
      console.warn("No se pudo cargar el idioma seleccionado.", error);
    }
  }
  document.addEventListener("DOMContentLoaded", () => {
    let saved = "es";
    try { saved = localStorage.getItem("dantana-language") || "es"; } catch (_) {}
    const selector = document.getElementById("language-select");
    if (selector) selector.addEventListener("change", event => applyLanguage(event.target.value));
    applyLanguage(saved);
  });
})();
