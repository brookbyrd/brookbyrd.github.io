// All questions and citations are readable in the document without JavaScript.
const bank = document.querySelector("[data-brachy-bank]");
const controls = bank.querySelector("[data-bank-controls]");
const chapter = controls.querySelector("select");
const modes = [...controls.querySelectorAll("[data-mode]")];
const entries = [...bank.querySelectorAll("[data-deck]")];
const previous = bank.querySelector("[data-previous]");
const next = bank.querySelector("[data-next]");
const counter = bank.querySelector("[data-counter]");
let position = 0;

function display() {
  const deck = entries.find(entry => entry.id === location.hash.slice(1)) || document.getElementById("5.0-cards");
  const [section, mode] = deck.id.split("-");
  chapter.value = section;
  for (const button of modes) button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  for (const entry of entries) entry.hidden = entry !== deck;
  const items = [...deck.querySelectorAll("[data-prompt]")];
  position = Math.min(Math.max(position, 0), items.length - 1);
  items.forEach((item, i) => {
    item.hidden = i !== position;
    item.querySelector("details").open = false;
  });
  counter.textContent = (mode === "cards" ? "Card " : "Question ") + (position + 1) + " of " + items.length;
  previous.disabled = position === 0;
  next.disabled = position === items.length - 1;
}

function choose(mode) {
  history.pushState(null, "", "#" + chapter.value + "-" + mode);
  position = 0;
  display();
}

chapter.addEventListener("change", () => choose(modes.find(button => button.getAttribute("aria-pressed") === "true").dataset.mode));
for (const button of modes) button.addEventListener("click", () => choose(button.dataset.mode));
previous.addEventListener("click", () => { position--; display(); });
next.addEventListener("click", () => { position++; display(); });
window.addEventListener("hashchange", () => { position = 0; display(); });
controls.hidden = false;
bank.querySelector("[data-pager]").hidden = false;
display();
