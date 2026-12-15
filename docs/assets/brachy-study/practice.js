const bank = document.querySelector("[data-brachy-bank]");
const chapter = bank.querySelector("select");
const modes = [...bank.querySelectorAll("[data-mode]")];
const decks = [...bank.querySelectorAll("[data-deck]")];
const pager = bank.querySelector("[data-pager]");
const previous = pager.querySelector("[data-previous]");
const next = pager.querySelector("[data-next]");
const counter = pager.querySelector("output");
let position = 0;

function button(text, label = text) {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = text;
  element.setAttribute("aria-label", label);
  return element;
}

function getMark(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function setMark(key, value) {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch { /* The controls still work for this session. */ }
}

function prepareCard(item, deckId) {
  const heading = item.querySelector("h3");
  const details = item.querySelector("details");
  const key = "eyeview.card." + deckId + "." + heading.textContent;
  const flip = button("", "Show answer");
  flip.className = "study-flip";
  const faces = document.createElement("span");
  faces.className = "study-faces";
  for (const [side, text] of [["front", heading.textContent], ["back", details.querySelector("p").textContent]]) {
    const face = document.createElement("span");
    face.className = "study-face " + side;
    face.textContent = text;
    faces.append(face);
  }
  flip.append(faces);
  function showAnswer(open) {
    flip.setAttribute("aria-pressed", String(open));
    flip.setAttribute("aria-label", faces.children[open ? 1 : 0].textContent + (open ? ". Show front" : ". Show answer"));
    faces.children[0].setAttribute("aria-hidden", String(open));
    faces.children[1].setAttribute("aria-hidden", String(!open));
  }
  flip.onclick = () => showAnswer(flip.getAttribute("aria-pressed") !== "true");
  heading.replaceWith(flip);
  details.remove();
  const marks = document.createElement("div");
  marks.className = "study-marks";
  const star = button("☆ Star", "Star card for review");
  let starred = getMark(key + ".star") === "1";
  function renderStar() {
    star.textContent = starred ? "★ Starred" : "☆ Star";
    star.setAttribute("aria-pressed", String(starred));
  }
  star.onclick = () => {
    starred = !starred;
    setMark(key + ".star", starred ? "1" : null);
    renderStar();
  };
  let rating = getMark(key);
  const ratings = ["Still learning", "Know it"].map(label => button(label));
  function renderRating() {
    ratings.forEach(control => control.setAttribute("aria-pressed", String(rating === control.textContent)));
  }
  for (const control of ratings) {
    control.onclick = () => {
      rating = rating === control.textContent ? null : control.textContent;
      setMark(key, rating);
      renderRating();
    };
  }
  renderStar();
  renderRating();
  marks.append(...ratings, star);
  flip.after(marks);
  showAnswer(false);
  return () => showAnswer(false);
}

const resetCard = new Map();
for (const deck of decks.filter(deck => deck.id.endsWith("-cards"))) {
  for (const item of deck.querySelectorAll("[data-prompt]")) resetCard.set(item, prepareCard(item, deck.id));
}

const shuffle = bank.querySelector("[data-shuffle]");
let selection = "";
let items = [];
function display() {
  const route = location.hash.slice(1);
  const valid = decks.some(deck => deck.id === route) || ["all-cards","all-questions"].includes(route);
  const [section, mode] = (valid ? route : bank.dataset.defaultDeck || "5.0-cards").split("-");
  chapter.value = section;
  modes.forEach(control => control.setAttribute("aria-pressed", String(control.dataset.mode === mode)));
  const key = section + "-" + mode + "-" + shuffle.getAttribute("aria-pressed");
  const pool = decks.filter(deck => deck.id.endsWith("-" + mode) && (section === "all" || deck.id === section + "-" + mode));
  if (key !== selection) {
    items = pool.flatMap(deck => [...deck.querySelectorAll("[data-prompt]")]);
    if (shuffle.getAttribute("aria-pressed") === "true") {
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
      }
    }
    selection = key;
    position = 0;
  }
  const current = items[position];
  const deck = current?.closest("[data-deck]") || pool[0];
  decks.forEach(entry => { entry.hidden = entry !== deck; });
  shuffle.disabled = items.length < 2;
  pager.hidden = !current;
  if (!current) return;
  deck.querySelectorAll("[data-prompt]").forEach(item => { item.hidden = item !== current; });
  if (resetCard.has(current)) resetCard.get(current)();
  else current.querySelector("details").open = false;
  counter.textContent = (mode === "cards" ? "Card " : "Question ") + (position + 1) + " of " + items.length;
  previous.disabled = position === 0;
  next.disabled = position === items.length - 1;
}
function choose(mode) {
  history.pushState(null, "", "#" + chapter.value + "-" + mode);
  position = 0;
  display();
}
shuffle.onclick = () => {
  shuffle.setAttribute("aria-pressed", String(shuffle.getAttribute("aria-pressed") !== "true"));
  display();
};
chapter.onchange = () => choose(modes.find(control => control.getAttribute("aria-pressed") === "true").dataset.mode);
modes.forEach(control => { control.onclick = () => choose(control.dataset.mode); });
previous.onclick = () => { position--; display(); };
next.onclick = () => { position++; display(); };
window.addEventListener("hashchange", () => { position = 0; display(); });
bank.querySelector("[data-bank-controls]").hidden = false;
display();
