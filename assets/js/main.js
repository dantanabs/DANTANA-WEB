document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const config = window.DANTANA_CONFIG || {};
  const online = document.querySelector("[data-demo-online]");
  const download = document.querySelector("[data-demo-download]");
  if (online && config.demoOnlineUrl) {
    online.href = config.demoOnlineUrl;
    online.hidden = false;
    online.previousElementSibling.hidden = true;
  }
  if (download && config.demoInstallerUrl) {
    download.href = config.demoInstallerUrl;
    download.setAttribute("download", "");
    download.hidden = false;
    download.previousElementSibling.hidden = true;
  }
});
