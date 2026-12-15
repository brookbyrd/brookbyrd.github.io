(() => {
  const $ = id => document.getElementById(id);
  const cards = [...document.querySelectorAll(".oral-card")];
  const subject = $("subject"), terms = $("terms"), jump = $("jump");
  let matches = cards, current, remaining = 300000, deadline = 0, interval;
  const deck = $("master-deck");
  deck.addEventListener("toggle", () => {
    const frame = deck.querySelector("iframe");
    if (deck.open && !frame.src) frame.src = frame.dataset.src;
  });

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
    if (!remaining) pause();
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
    if (location.hash || current !== cards[0]) history.replaceState(null,"",location.pathname+location.search+(current ? "#"+current.id : ""));
  }
  function filter(target) {
    const query = terms.value.toLowerCase().trim();
    const number = query.match(/^(?:slide\s*)?(\d+)$/);
    matches = cards.filter(card => {
      if (subject.value && subject.value !== card.dataset.topic) return false;
      if (number) {
        const [a,b=a] = card.querySelector("small").textContent.match(/\d+(?:–\d+)?$/)[0].split("–").map(Number);
        return +number[1]>=a && +number[1]<=b;
      }
      const text = ["small","h3","details p"].map(tag=>card.querySelector(tag).textContent).join(" ").toLowerCase();
      return query.split(/\s+/).every(word=>text.includes(word));
    });
    jump.replaceChildren(...matches.map(card=>new Option(card.querySelector("small").textContent.slice(0,3)+" · "+card.querySelector("h3").textContent,card.id)));
    jump.disabled = !matches.length;
    select(Math.max(0,matches.indexOf(target)));
  }
  terms.oninput = subject.onchange = () => filter();
  jump.onchange = () => select(jump.selectedIndex);
  $("previous").onclick = () => select(jump.selectedIndex-1);
  $("next").onclick = () => select(jump.selectedIndex+1);
  $("random").onclick = () => select((jump.selectedIndex+1+Math.floor(Math.random()*(matches.length-1)))%matches.length);
  function load(target) {
    terms.value=subject.value="";
    filter(target);
  }
  $("reset").onclick = () => load();
  function followLink() {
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
    status.textContent="Choose MASTER_QUESTION_BANK.pptx to view the original clinical images in this tab. Your file stays on this device.";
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
      status.textContent=error.message.startsWith("Select the") ? error.message : "Could not load images. Try a current browser or use the Drive preview.";
      status.scrollIntoView({block:"nearest"});
    } finally {buttons.forEach(b=>b.disabled=false);}
  };
})();
