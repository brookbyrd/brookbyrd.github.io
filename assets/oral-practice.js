(() => {
  const $ = id => document.getElementById(id);
  const cards = [...document.querySelectorAll(".oral-card")];
  const subject = $("subject"), terms = $("terms"), jump = $("jump");
  let matches = cards, current, remaining = 300000, deadline = 0, interval;
  const controls = $("oral-controls");
  const stage = document.createElement("div");
  stage.id = "practice-stage";
  controls.before(stage);
  stage.append(controls, $("oral-bank"));
  controls.insertAdjacentHTML("afterbegin", `
    <div class="practice-tools">
      <button id="exam">Start 5-question exam</button>
      <button id="advance" hidden>Next question</button>
      <button id="focus-mode" aria-pressed="false">Full screen</button>
      <select id="progress-filter" aria-label="Filter study progress">
        <option value="">All cards</option><option value="flagged">Marked for review</option><option>Saved</option><option>Unfamiliar</option>
        <option>Needs review</option><option>Mastered</option><option>Unrated</option>
      </select>
    </div>
    <div id="practice-note" role="status"></div>`);
  $("oral-count").insertAdjacentHTML("afterend", `<div class="practice-tools" id="rating">
    <button id="flag-card" aria-pressed="false">⚐ Mark for review</button>
    <button id="save-card">Save card</button>
    <select id="level" aria-label="Rate this question"><option value="">Rate this card</option>
    <option>Unfamiliar</option><option>Needs review</option><option>Mastered</option></select>
    <span id="mastered"></span></div>`);
  const key = "byrd-study-v1";
  let progress = {}, mode = "study", stored = true;
  try { progress = JSON.parse(localStorage.getItem(key)) || {}; } catch { stored=false; }
  const note = $("practice-note");
  function refreshProgress() {
    $("rating").hidden = !current;
    const entry = progress[current?.id] || {};
    $("flag-card").setAttribute("aria-pressed",!!entry.flagged);
    $("flag-card").textContent = entry.flagged ? "⚑ Marked for review" : "⚐ Mark for review";
    $("progress-filter").querySelector('[value="flagged"]').textContent =
      "Marked for review ("+cards.filter(c=>progress[c.id]?.flagged).length+")";
    $("save-card").textContent = entry.saved ? "Unsave card" : "Save card";
    $("level").value = entry.level || "";
    $("mastered").textContent = cards.filter(c=>progress[c.id]?.level==="Mastered").length+" / "+cards.length+" mastered";
    note.textContent = mode==="exam" ? "Oral exam · 5 minutes per question. Answers unlock after question 5." :
      mode==="review" ? "Exam review · Open each answer and rate your recall." :
      stored ? "Exam draws five random cards from the full bank. Progress stays in this browser." : "Storage unavailable. Progress lasts for this tab only.";
  }
  function updateProgress(change) {
    progress[current.id] = {...progress[current.id], ...change};
    try { localStorage.setItem(key,JSON.stringify(progress)); } catch { stored=false; }
    const active = $("progress-filter").value;
    if (mode==="study" && active && (active==="flagged" ? "flagged" in change :
        active==="Saved" ? "saved" in change : "level" in change)) filter(current);
    else refreshProgress();
  }
  $("flag-card").onclick = () => updateProgress({flagged:!progress[current.id]?.flagged});
  $("save-card").onclick = () => updateProgress({saved:!progress[current.id]?.saved});
  $("level").onchange = () => updateProgress({level:$("level").value});
  $("progress-filter").onchange = () => filter();
  function focusMode(on) {
    document.body.classList.toggle("study-focus",on);
    $("focus-mode").textContent = on ? "Exit full screen" : "Full screen";
    $("focus-mode").setAttribute("aria-pressed",on);
    stage.scrollTop=0;
    if (!on) stage.scrollIntoView({block:"nearest"});
  }
  $("focus-mode").onclick = () => focusMode(!document.body.classList.contains("study-focus"));
  document.addEventListener("keydown", e=> {
    if (e.key==="Escape" && document.body.classList.contains("study-focus")) focusMode(false);
  });
  function changeMode(value) {
    mode=value;
    stage.dataset.mode=value;
    $("exam").textContent = mode==="study" ? "Start 5-question exam" : mode==="review" ? "Finish review" : "End exam";
    $("advance").hidden = mode!=="exam";
    $("progress-filter").hidden = mode!=="study";
    $("progress-filter").value="";
  }
  function examQuestion(index) {
    select(index);
    $("advance").textContent=index===4 ? "Review answers" : "Next question →";
    $("start").click();
    stage.scrollTop=0;
    if (!document.body.classList.contains("study-focus")) controls.scrollIntoView();
  }
  function advance() {
    if (jump.selectedIndex < 4) return examQuestion(jump.selectedIndex+1);
    changeMode("review");
    select(0);
    stage.scrollTop=0;
    controls.scrollIntoView({block:"nearest"});
  }
  $("advance").onclick = advance;
  $("exam").onclick = () => {
    if (mode!=="study") {
      changeMode("study");
      return load(current);
    }
    changeMode("exam");
    const pool = [...cards];
    matches = Array.from({length:5},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    populate();
    examQuestion(0);
  };

  function paint() {
    const seconds = Math.ceil(remaining / 1000);
    $("remaining").textContent = String(Math.floor(seconds/60)).padStart(2,"0") + ":" + String(seconds%60).padStart(2,"0");
    $("elapsed").value = seconds;
    $("clock").classList.toggle("low",seconds<=30);
  }
  function pause() {
    if (deadline) remaining = Math.max(0,deadline-Date.now());
    deadline = 0;
    clearInterval(interval);
    paint();
    $("start").textContent = remaining ? "Resume" : "Start again";
    $("timer-status").textContent = remaining ? "Paused" : "Time’s up";
  }
  function tick() {
    if (!deadline) return;
    remaining = Math.max(0,deadline-Date.now());
    if (!remaining && mode==="exam") advance();
    else if (!remaining) pause();
    else paint();
  }
  function resetTimer() {
    pause();
    remaining = 300000;
    $("start").textContent = "Start timer";
    $("timer-status").textContent = "Ready";
    paint();
  }
  $("start").onclick = () => {
    if (deadline) return pause();
    if (!remaining) resetTimer();
    current.querySelector("details").open = false;
    deadline = Date.now()+remaining;
    interval = setInterval(tick,200);
    $("start").textContent = "Pause";
    $("timer-status").textContent = "Running";
  };
  $("restart").onclick = resetTimer;
  document.addEventListener("visibilitychange",tick);

  for (const card of cards) {
    card.hidden = true;
    const answer = card.querySelector("details");
    answer.addEventListener("toggle", () => {
      if (answer.open && card === current && deadline) pause();
      answer.querySelector("summary").textContent = answer.open ? "Hide study answer" : "Show study answer";
    });
  }
  function select(index) {
    if (current) { current.hidden = true; current.querySelector("details").open = false; }
    current = matches[index];
    jump.selectedIndex = index;
    $("previous").disabled = index<=0;
    $("next").disabled = index>=matches.length-1;
    $("random").disabled = matches.length<2;
    $("clock").hidden = !current;
    $("oral-count").textContent = current ? "Card "+(index+1)+" of "+matches.length : "No matches. Clear your filters to try again.";
    resetTimer();
    if (current) {
      current.querySelector("details").open = false;
      current.hidden = false;
      for (const img of current.querySelectorAll("img")) img.loading="eager";
    }
    refreshProgress();
    if (location.hash || current !== cards[0]) history.replaceState(null,"",location.pathname+location.search+(current ? "#"+current.id : ""));
  }
  function filter(target) {
    const query = terms.value.toLowerCase().trim();
    const number = query.match(/^(?:slide\s*)?(\d+)$/);
    matches = cards.filter(card => {
      const rating = $("progress-filter").value;
      const item = progress[card.id] || {};
      if (rating==="flagged") { if (!item.flagged) return false; }
      else if (rating && (rating==="Saved" ? !item.saved : (item.level || "Unrated")!==rating)) return false;
      if (subject.value && subject.value !== card.dataset.topic) return false;
      if (number) {
        const [a,b=a] = card.querySelector("small").textContent.match(/\d+(?:–\d+)?$/)[0].split("–").map(Number);
        return +number[1]>=a && +number[1]<=b;
      }
      const text = ["small","h3",".answer-points"].map(tag=>card.querySelector(tag).textContent).join(" ").toLowerCase();
      return query.split(/\s+/).every(word=>text.includes(word));
    });
    populate();
    select(Math.max(0,matches.indexOf(target)));
  }
  function populate() {
    jump.replaceChildren(...matches.map(card=>new Option(card.querySelector("small").textContent.slice(0,3)+" · "+card.querySelector("h3").textContent,card.id)));
    jump.disabled = !matches.length;
  }
  terms.oninput = subject.onchange = () => filter();
  jump.onchange = () => select(jump.selectedIndex);
  $("previous").onclick = () => select(jump.selectedIndex-1);
  $("next").onclick = () => select(jump.selectedIndex+1);
  $("random").onclick = () => select((jump.selectedIndex+1+Math.floor(Math.random()*(matches.length-1)))%matches.length);
  function load(target) {
    $("progress-filter").value=terms.value=subject.value="";
    filter(target);
  }
  $("reset").onclick = () => load();
  function followLink() {
    if (mode!=="study") return;
    const target = $(location.hash.slice(1));
    load(target);
    if (target && cards.includes(target)) requestAnimationFrame(()=>$("oral-controls").scrollIntoView());
  }
  window.addEventListener("hashchange",followLink);
  $("oral-controls").hidden=false;
  followLink();

  // Only decode reviewed image entries from the exact source file, locally.
  const input=$("source-file"), status=$("load-status");
  $("local-tools").hidden=false;
  for (const button of document.querySelectorAll(".load-local")) {
    button.onclick=()=>input.click();
  }
  const urls=new Map();
  function detach() {
    for (const url of urls.values()) URL.revokeObjectURL(url);
    urls.clear();
    for (const el of document.querySelectorAll(".local-image")) el.remove();
    for (const el of document.querySelectorAll(".related,.load-local")) el.hidden=false;
    $("attach").textContent="Load private figures";
    status.textContent="Optional · Load MASTER_QUESTION_BANK.pptx locally for private figures.";
  }
  $("attach").onclick=()=>urls.size ? detach() : input.click();
  input.onchange=async () => {
    const file=input.files[0];
    if (!file) return;
    input.value="";
    status.textContent="Checking PowerPoint on this device…";
    const buttons=document.querySelectorAll("#attach,.load-local");
    buttons.forEach(b=>b.disabled=true);
    try {
      const manifest=await (await fetch("/assets/oral-figures/local.json")).json();
      const mismatch="Select the December 2026 MASTER_QUESTION_BANK.pptx used for these questions.";
      if (file.size!==manifest.size) throw Error(mismatch);
      const digest=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
      if ([...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("")!==manifest.hash) throw Error(mismatch);
      for (const [key,[offset,size,method,ext]] of Object.entries(manifest.entries)) {
        const raw=file.slice(offset,offset+size);
        const data=method===8 ? await new Response(raw.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob() : raw;
        urls.set(key,URL.createObjectURL(new Blob([data],{type:"image/"+ext})));
      }
      for (const group of document.querySelectorAll(".visuals[data-local]:not([data-local=''])")) {
        group.querySelectorAll(".related,.load-local").forEach(el=>el.hidden=true);
        group.dataset.local.split(",").forEach((key,i)=>{
          const a=document.createElement("a"),img=new Image(),caption=document.createElement("span");
          a.className="graphic local-image";
          a.href=img.src=urls.get(key);
          a.target="_blank"; a.rel="noopener";
          img.alt="Original PowerPoint figure "+(i+1)+" for "+group.parentElement.querySelector("h3").textContent;
          caption.textContent="Original figure "+(i+1)+" ↗";
          a.append(img,caption);
          group.append(a);
        });
      }
      $("attach").textContent="Remove private figures";
      status.textContent="Private figures loaded for this tab only.";
    } catch (error) {
      detach();
      status.textContent=error.message.startsWith("Select the") ? error.message : "Could not load images. Try the original file in a current browser.";
      status.scrollIntoView({block:"nearest"});
    } finally {buttons.forEach(b=>b.disabled=false);}
  };
})();
