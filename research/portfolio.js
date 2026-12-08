const mode = document.querySelector("#theme");
let dark = matchMedia("(prefers-color-scheme: dark)").matches;
try { const saved = localStorage.getItem("dr-byrd-color-scheme"); if (saved) dark = saved === "dark"; } catch {}
function render() {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  mode.textContent = dark ? "Light mode" : "Dark mode";
}
render();
mode.onclick = () => { dark = !dark; render(); try { localStorage.setItem("dr-byrd-color-scheme", dark ? "dark" : "light"); } catch {} };
const viewer = document.querySelector("#viewer");
for (const link of document.querySelectorAll(".enlarge")) {
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || !viewer.showModal) return;
    event.preventDefault();
    const image = viewer.querySelector("img");
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    viewer.showModal();
  };
}
viewer.querySelector("button").onclick = () => viewer.close();

for (const detail of document.querySelectorAll("details[data-player]")) {
  detail.addEventListener("toggle", () => {
    const slot = detail.querySelector(".player-slot");
    if (!detail.open) { slot.replaceChildren(); return; }
    const frame = document.createElement("iframe");
    frame.title = detail.dataset.title;
    frame.src = detail.dataset.player;
    frame.allow = "encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    slot.replaceChildren(frame);
  });
}
