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
if (viewer) viewer.querySelector("button").onclick = () => viewer.close();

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

const reel = document.getElementById("highlight-reel");
if (reel) {
  const controls = document.querySelector(".reel-controls");
  const [previous, next] = controls.querySelectorAll("button");
  const updateControls = () => {
    previous.disabled = reel.scrollLeft <= 1;
    next.disabled = reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 1;
  };
  function advance(direction) {
    const cards = reel.children;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    reel.scrollBy({left: direction * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }
  previous.onclick = () => advance(-1);
  next.onclick = () => advance(1);
  reel.addEventListener("scroll", updateControls, {passive:true});
  new ResizeObserver(updateControls).observe(reel);
  controls.hidden = false;
  updateControls();
}

const papers = document.querySelector(".publication-years");
if (papers) {
  const filters = document.createElement("div");
  filters.className = "paper-filter";
  filters.innerHTML = '<select aria-label="Authorship"><option value="">All authors</option><option value="lead">First author</option><option value="co">Co-author</option></select><select aria-label="Research topic"><option value="">All topics</option><option>Imaging</option><option>AI</option><option>Clinical translation</option></select><output></output>';
  papers.querySelector("figcaption").after(filters);
  const [author,topic] = filters.querySelectorAll("select");
  const rows = [...papers.querySelectorAll(".authorship li")];
  const topics = {
    Imaging: /imag|fluorescen|staining|cherenkov|mri|tumor contrast|shape of breast/i,
    AI: /artificial intelligence|deep learning|machine learning/i,
    "Clinical translation": /clinical|specimen|surgical|mri|planning|osteo|shape of breast|linear accelerator/i
  };
  const counts = document.querySelectorAll(".impact strong");
  counts[1].textContent = rows.length;
  counts[2].textContent = papers.querySelectorAll(".lead li").length;
  filters.onchange = () => {
    for (const row of rows) {
      row.hidden = (author.value && !row.closest("."+author.value)) ||
        (topic.value && !topics[topic.value].test(row.textContent));
    }
    for (const group of papers.querySelectorAll(".authorship section,.publication-years>ol>li"))
      group.hidden = !group.querySelector(".publication-list li:not([hidden])");
    const n = rows.filter(r=>!r.hidden).length;
    filters.querySelector("output").textContent = n ? n+" of "+rows.length+" papers" : "No matches. Try another filter.";
  };
  filters.onchange();
}

const slides = document.querySelector("#slides");
if (slides) {
  const img = slides.querySelector("img"), back = slides.querySelector("#back"), forward = slides.querySelector("#forward");
  let page, file, total;
  function show(n) {
    page = Math.min(total, Math.max(1,n));
    img.alt = slides.querySelector("strong").textContent+" · Slide "+page;
    img.src = file.replace(/\.pdf$/, "/"+page+".webp");
    slides.querySelector("output").textContent = page+" / "+total;
    back.disabled = page===1;
    forward.disabled = page===total;
  }
  for (const link of document.querySelectorAll("[data-pages]")) {
    link.onclick = e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || !slides.showModal) return;
      e.preventDefault();
      file = link.href;
      total = Number(link.dataset.pages);
      slides.querySelector("strong").textContent = link.closest("article").querySelector("h3,.tile-face span").textContent;
      slides.querySelector("a").href = file;
      show(1);
      slides.showModal();
    };
  }
  back.onclick = () => show(page-1);
  forward.onclick = () => show(page+1);
  slides.querySelector("#dismiss").onclick = () => slides.close();
  slides.onkeydown = e => {
    if (e.key==="ArrowLeft") show(page-1);
    if (e.key==="ArrowRight") show(page+1);
  };
}
