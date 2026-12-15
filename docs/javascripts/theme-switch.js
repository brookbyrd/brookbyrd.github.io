(() => {
  const storageKey = "dr-byrd-color-scheme";
  const header = document.querySelector(".md-header__inner");
  if (!header || header.querySelector("[data-theme-switch]")) return;
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  let dark = saved !== "light";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "md-header__button md-icon";
  button.dataset.themeSwitch = "";
  button.style.cssText = "white-space:nowrap;font-size:.65rem;cursor:pointer;";
  function render() {
    document.body.dataset.mdColorScheme = dark ? "slate" : "default";
    button.textContent = dark ? "☀ Light mode" : "☾ Dark mode";
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  button.addEventListener("click", () => {
    dark = !dark;
    render();
    try { localStorage.setItem(storageKey, dark ? "dark" : "light"); } catch {}
  });
  header.append(button);
  render();
})();

import("/assets/member/member.js").then(({installHeader}) =>
  installHeader(document.querySelector(".md-header__inner")));

if (decodeURI(location.pathname).replace(/(?:index\.html)?\/?$/, "") === "/05. Brachytherapy/5.0. Radiation Units") {
  const link = document.querySelector('article a[href="/01.%20Therapy%20Physics%20Basics/Flashcards/"]');
  if (link) link.href = "/05.%20Brachytherapy/Flashcards/#5.0-cards";
}
import("/javascripts/teaching-chapter.js");

// Keep the same floating launcher on pages without an embedded report panel.
if (!document.querySelector("[data-report-panel]")) {
  const styles = document.createElement("link");
  styles.rel = "stylesheet";
  styles.href = "/assets/report-panel/report-panel.css?v=6";
  document.head.append(styles);
  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.dataset.reportPanel = "";
  launcher.setAttribute("aria-haspopup", "dialog");
  launcher.setAttribute("aria-controls", "private-report-panel");
  launcher.textContent = "Ask Birdie";
  document.body.append(launcher);
  if (!document.querySelector('script[src*="/report-panel/report-panel.js"]')) {
    import("/assets/report-panel/report-panel.js?v=7");
  }
}

if (/^\/(?:0[1-9]|1[01])\./.test(location.pathname)) import("/javascripts/study-notes.js");
