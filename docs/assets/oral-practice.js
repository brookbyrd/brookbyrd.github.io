(() => {
  const byId = id => document.getElementById(id);
  const deck = byId("master-deck");
  const preview = deck.querySelector("iframe");
  deck.addEventListener("toggle", () => {
    if (deck.open && !preview.src) preview.src = preview.dataset.src;
  });
  const cards = Array.from(document.querySelectorAll(".oral-card"));
  const subject = byId("subject");
  const terms = byId("terms");
  const mode = byId("mode");
  let matches = cards;
  let single = false;
  let index = 0;
  for (const card of cards) {
    const answer = card.querySelector("details");
    answer.addEventListener("toggle", () => {
      answer.querySelector("summary").textContent = answer.open ? "Hide study answer" : "Show study answer";
    });
  }
  function render() {
    const visible = new Set(single ? matches.slice(index,index+1) : matches);
    for (const card of cards) {
      card.hidden = !visible.has(card);
      card.querySelector("details").open = false;
    }
    mode.textContent = single ? "Show list" : "One at a time";
    byId("previous").hidden = byId("next").hidden = !single;
    byId("previous").disabled = index === 0;
    byId("next").disabled = index >= matches.length - 1;
    byId("random").disabled = mode.disabled = !matches.length;
    byId("oral-count").textContent = !matches.length ? "No questions found. Try another term or reset." :
      single ? "Question " + (index+1) + " of " + matches.length :
      matches.length + (matches.length === 1 ? " question" : " questions");
  }
  function filter() {
    const words = terms.value.trim().toLowerCase().split(/\s+/);
    matches = cards.filter(card => (!subject.value || card.dataset.topic === subject.value) &&
      words.every(word => card.textContent.toLowerCase().includes(word)));
    index = 0;
    render();
  }
  terms.addEventListener("input", filter);
  subject.addEventListener("change", filter);
  mode.onclick = () => { single = !single; render(); };
  byId("previous").onclick = () => { index--; render(); };
  byId("next").onclick = () => { index++; render(); };
  byId("random").onclick = () => {
    const count = matches.length;
    index = single && count > 1 ? (index + 1 + Math.floor(Math.random()*(count-1))) % count : Math.floor(Math.random()*count);
    single = true;
    render();
  };
  function reset() {
    single = false;
    subject.value = terms.value = "";
    filter();
  }
  byId("reset").onclick = () => { history.replaceState(null,"",location.pathname); reset(); };
  function jump() {
    const card = byId(location.hash.slice(1));
    if (!cards.includes(card)) return;
    if (card.hidden) reset();
    card.scrollIntoView();
  }
  byId("oral-controls").hidden = false;
  window.addEventListener("hashchange", jump);
  filter();
  jump();
})();
