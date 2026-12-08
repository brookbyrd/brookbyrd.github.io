// One reading layout for chapter pages, including pages with older heading IDs.
const article = document.querySelector("article.md-typeset");
let outline = article?.querySelector(".chapter-outline");
const library = article?.querySelector('a[download][href$=".ris"]');
if (article && (outline || library) && !article.querySelector(".brachy-topics")) formatChapter();

function formatChapter() {
  article.classList.add("eyeview-chapter");
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/stylesheets/teaching-chapter.css";
  document.head.append(css);

  if (!outline) {
    const sections = [...article.querySelectorAll(":scope > h2[id]")];
    if (sections.length) {
      const title = document.createElement("h2");
      title.id = "content-outline";
      title.textContent = "Content Outline";
      outline = document.createElement("ol");
      outline.className = "chapter-outline";
      for (const section of sections) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#" + section.id;
        link.textContent = section.textContent;
        item.append(link);
        outline.append(item);
      }
      sections[0].before(title,outline);
    }
  }
  const headings = [...article.querySelectorAll(":scope > h2")];
  const clean = text => text.replace(/^\s*(?:\d+(?:\.\d+)*\.?|[IVXLCDM]+\.|[a-z]\.)\s+/,"").replace(/¶$/,"").trim();
  const kind = heading => {
    const title = clean(heading.textContent);
    if (/^Content Outline$/i.test(title)) return 0;
    if (/^(Required |Essential )?Readings?$/i.test(title)) return 1;
    if (/^(Recommended|Additional|Supplemental) Readings?$/i.test(title)) return 2;
    if (/^(Suggested )?Practicum:?$/i.test(title)) return 3;
    if (/^(Source questions and exercises|Practice questions|Questions for understanding)$/i.test(title)) return 5;
    return 4;
  };
  const groups = headings.map(heading => {
    const nodes = [heading];
    for (let n = heading.nextSibling; n && !headings.includes(n); n = n.nextSibling) nodes.push(n);
    return {heading,nodes,order:kind(heading)};
  });
  groups.sort((a,b) => a.order-b.order);
  for (const group of groups) article.append(...group.nodes);

  function label(node,text) {
    if (!node) return;
    const permalink = node.querySelector(":scope > .headerlink");
    node.replaceChildren(document.createTextNode(text));
    if (permalink) node.append(permalink);
  }
  const labels = ["Content Outline","Required Readings","Recommended Readings","Suggested Practicum:"];
  for (const {heading,order} of groups) {
    if (order < 4) label(heading,labels[order]);
  }
  const roman = n => {
    let value = "";
    for (const [size,symbol] of [[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]]) {
      while (n >= size) { value += symbol; n -= size; }
    }
    return value;
  };
  let major = 0, minor = 0;
  const anchors = [...(outline?.querySelectorAll('a[href^="#"]') || [])];
  for (const link of anchors) {
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) continue;
    const title = clean(link.textContent);
    const group = groups.find(g => g.heading === target);
    const isMain = target.tagName === "H2";
    let text;
    if (group && group.order < 4) text = labels[group.order];
    else if (isMain) { text = roman(++major) + ". " + title; minor = 0; }
    else { if (!major) major = 1; text = String.fromCharCode(97+minor++) + ". " + title; }
    label(link,text);
    if (/^H[2-4]$/.test(target.tagName)) label(target,text);
    else label(target.querySelector("figcaption strong"),text);
    const toc = [...document.querySelectorAll('[data-md-component="toc"] a')].find(a => a.hash === link.hash);
    if (toc) label(toc.querySelector(".md-ellipsis") || toc,text);
  }
  for (const fig of article.querySelectorAll("figure")) {
    const cap = fig.querySelector(":scope > figcaption");
    if (cap) fig.prepend(cap);
  }
}
