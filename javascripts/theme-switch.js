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
