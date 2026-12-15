// Short review prompts for the eleven rotations, indexed by chapter number.
const reviews = [
  null,
  ["Trace a photon interaction from energy transfer to energy deposition. Explain when collision kerma approximates absorbed dose and how field size changes a depth-dose curve.",
   "Near a surface or tissue interface, charged particles can carry energy across the boundary. Check the assumption of charged-particle equilibrium before equating kerma and dose."],
  ["Compare forward and inverse planning. Explain how optimization objectives, dose calculation and delivery constraints each affect an IMRT or VMAT plan.",
   "A dose–volume histogram omits position. Locate the hot and cold regions on the dose distribution before comparing two plans."],
  ["Distinguish calibration, commissioning and constancy testing. Match each test to its detector, baseline and the error it can reveal.",
   "For an unexpected trend, compare the setup and measurement conditions with the baseline. An independent detector can help distinguish measurement drift from output drift."],
  ["Separate occupational exposure from public exposure. Review how workload, occupancy, use factor and distance enter a shielding calculation.",
   "A change in how an adjacent space is used can change the shielding assessment even when machine output stays constant."],
  ["Compare source strength with absorbed dose. Trace the path from applicator reconstruction and dwell positions to the final dose distribution. Review TG-43 assumptions and the role of model-based calculations.",
   "A small displacement near a source can produce a large dose difference. Check reconstruction against the images before attributing a discrepancy to dwell times."],
  ["Explain the Bragg peak, water-equivalent path length and the difference between setup and range uncertainty. Compare nominal dose with robustness scenarios.",
   "An anatomical change upstream of the target can shift the distal edge. Review the entire beam path when comparing images."],
  ["Contrast the geometry and dosimetry of total body, total skin and intraoperative treatments. Identify which assumptions from a conventional setup no longer apply.",
   "For an extended-distance setup, explain which measurements represent the actual treatment geometry and where a standard reference measurement falls short."],
  ["Connect CT image formation, reconstruction and artifacts to simulation QA. Contrast geometric accuracy, contrast resolution and registration accuracy across imaging modalities.",
   "A visually sharp image can still contain geometric distortion. Assess alignment near the target and structures at risk, especially when anatomy has changed."],
  ["Explain small-field detector selection, source occlusion and lateral disequilibrium. Relate end-to-end testing to targeting accuracy for SRS and SBRT.",
   "For a fixed rotation, displacement grows with distance from isocenter. Consider the most distant target when evaluating a multi-target setup."],
  ["Map the process before listing failure modes. Distinguish severity, occurrence and detectability, then identify where an independent check could interrupt the sequence.",
   "Two failure modes with the same risk priority number may have very different consequences. Review high-severity events separately."],
  ["Orient axial, coronal and sagittal views. Follow a structure across adjacent slices and connect its anatomy to function, motion and potential treatment effects.",
   "Compare nearby landmarks in more than one plane. Changes in filling or respiration can move an organ even when the bony anatomy aligns."]
];
const parts = location.pathname.split("/").filter(p=>p && p!=="index.html");
const article = document.querySelector("article.md-typeset");
const title = article?.querySelector("h1");
if (title) initialize();

function initialize() {
  const css = document.createElement("link");
  css.rel="stylesheet";
  css.href="/stylesheets/study-notes.css";
  document.head.append(css);
  const key="eyeview-bookmarks-v1";
  let saved = {};
  try { saved=JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const panel = document.createElement("div");
  panel.className="study-notes";
  panel.innerHTML='<div class="study-actions"><details><summary>Saved pages and figures</summary><ul></ul></details></div><small role="status"></small>';
  title.after(panel);
  const actions = panel.querySelector(".study-actions");
  const list = panel.querySelector("ul");
  const buttons = new Map();
  function render() {
    list.replaceChildren();
    for (const [path,label] of Object.entries(saved)) {
      if (!/^\/(?:0[1-9]|1[01])\./.test(path)) continue;
      const item=document.createElement("li"), link=document.createElement("a");
      link.href=path;
      link.textContent=label;
      const remove=document.createElement("button");
      remove.textContent="Remove";
      remove.onclick=()=>toggle(path,label);
      item.append(link,remove);
      list.append(item);
    }
    if (!list.children.length) list.textContent="No bookmarks in this browser yet.";
    for (const [button,{path,type}] of buttons) {
      button.textContent=(saved[path]?"Unsave ":"Save ")+type;
      button.setAttribute("aria-pressed",Boolean(saved[path]));
    }
  }
  function toggle(path,label) {
    if (saved[path]) delete saved[path];
    else saved[path]=label;
    try {
      localStorage.setItem(key,JSON.stringify(saved));
      panel.querySelector("small").textContent=saved[path]?"Saved in this browser.":"Bookmark removed.";
    } catch { panel.querySelector("small").textContent="Storage unavailable. Bookmarks last for this page only."; }
    render();
  }
  function control(path,label,type) {
    const b=document.createElement("button");
    b.className="save-study";
    b.onclick=()=>toggle(path,label);
    buttons.set(b,{path,label,type});
    return b;
  }
  const name=title.textContent.replace(/¶$/,"").trim();
  actions.prepend(control(location.pathname,name,"page"));
  article.querySelectorAll("figure").forEach((fig,i)=>{
    const img=fig.querySelector("img");
    if (!img || fig.closest("a,button")) return;
    if (!fig.id) fig.id="study-figure-"+(i+1);
    const label=img.alt || fig.querySelector("figcaption")?.textContent || "Figure "+(i+1);
    fig.append(control(location.pathname+"#"+fig.id,name+" · "+label.slice(0,90),"figure"));
    if (location.hash==="#"+fig.id) {
      for (let el=fig.parentElement;el;el=el.parentElement) if (el.tagName==="DETAILS") el.open=true;
      requestAnimationFrame(()=>fig.scrollIntoView());
    }
  });
  render();
  const review=reviews[parseInt(parts[0],10)];
  if (parts.length===1 && review) {
    panel.insertAdjacentHTML("beforeend",'<div class="quick-study"><div><b>High-yield review</b><p>'+review[0]+'</p></div><div><b>Clinical pearl</b><p>'+review[1]+'</p></div></div>');
  }
}
