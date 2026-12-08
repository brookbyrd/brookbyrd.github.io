import {matchesPart, quizTurn, followUp, officialSource, directiveReply, composeReply, passageReply} from "./conversation.js";
import {getMember} from "../member/member.js";
const MODEL = "Qwen2.5-0.5B-Instruct-q4f32_1-MLC";
const HISTORY_LIMIT = 50;
const STOP_WORDS = new Set("a an and are as be can do does for from how in is it of on or say that the to under was were what when which with about".split(" "));
let records = [];
let sharedRecords = [];
let signedIn = false;
const publicUrl = "https://raw.githubusercontent.com/brookbyrd/brookbyrd.github.io/main/public-library/shared.json";
async function fetchJson(url) {
  const response = await fetch(url, {credentials:"omit", referrerPolicy:"no-referrer"});
  if (!response.ok) throw new Error("Could not load shared library.");
  return response.json();
}
let enginePromise;
let restored = false;
let savedOnDevice = false;

const panel = document.createElement("dialog");
panel.id = "private-report-panel";
panel.setAttribute("aria-labelledby", "private-report-title");
panel.innerHTML = `
  <header><h2 id="private-report-title">Ask Birdie, the AI assistant</h2><button type="button" data-close aria-label="Close">×</button></header>
  <div class="birdie-thread">
  <p>Shared answers cite your supplied TG reports and CFR documents.</p>
  <p data-library role="status">Checking this browser for a saved library…</p>
  <details data-manage-library hidden>
    <summary>Private report library</summary>
    <label data-scope-label hidden>Answer from
      <select data-scope><option value="shared">Shared TG and CFR reports</option><option value="private">My private files</option></select>
    </label>
    <label for="reports-bundle">Add reports</label>
    <input id="reports-bundle" type="file" multiple>
    <small>PDF, Office, text, images, or a Birdie library export.</small>
    <button type="button" data-forget hidden>Forget saved library</button>
  </details>
  <details data-publish hidden><summary>Publish shared reports</summary>
    <label>Choose reports for everyone <input type="file" accept=".pdf" multiple data-public-files></label>
    <p data-publish-status role="status"></p>
    <a href="https://github.com/brookbyrd/brookbyrd.github.io/upload/main/public-library" target="_blank" rel="noopener noreferrer">Publish shared.json on GitHub</a>
  </details>
  <details data-history>
    <summary>History</summary>
    <div class="report-history-controls">
      <p data-history-status role="status">No saved questions.</p>
      <button type="button" data-clear-history hidden>Clear history</button>
    </div>
    <ol data-history-entries></ol>
  </details>
  <div data-answer role="log" aria-label="Conversation with Birdie"></div>
  <button type="button" data-new-chat hidden>New conversation</button>
  <p data-status role="status"></p>


</div>
  <form data-question-form>
    <label for="reports-question">Message Birdie</label>
    <div class="birdie-composer"><input enterkeyhint="send" id="reports-question" aria-description="Press Tab in the empty field to use the example, or type your question. Press Enter to ask Birdie." required maxlength="500" placeholder="10 CFR 35.41 written directives">
    <button type="submit" data-send aria-label="Send message" title="Send message" disabled><span aria-hidden="true">↑</span></button></div>
  </form>`;
document.body.append(panel);
const libraryStatus = panel.querySelector("[data-library]");
const status = panel.querySelector("[data-status]");
const answer = panel.querySelector("[data-answer]");
const turns = [];
let quiz;
const newChat = panel.querySelector("[data-new-chat]");
newChat.addEventListener("click", () => { clearResults(); questionInput.focus(); });
const form = panel.querySelector("[data-question-form]");
const questionInput = form.querySelector("#reports-question");
const sendButton = form.querySelector("[data-send]");
function updateSend() { sendButton.disabled = !canSubmit || !questionInput.value.trim(); }
questionInput.addEventListener("input", updateSend);
questionInput.addEventListener("keydown", event => {
  if (event.key !== "Tab" || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey ||
      event.isComposing || turns.length || questionInput.value || !questionInput.placeholder) return;
  event.preventDefault();
  questionInput.value = questionInput.placeholder;
  questionInput.setSelectionRange(questionInput.value.length, questionInput.value.length);
  questionInput.dispatchEvent(new Event("input", {bubbles: true}));
});
const libraryControls = panel.querySelector("[data-manage-library]");
const bundleInput = panel.querySelector("[type=file]");
const forgetButton = panel.querySelector("[data-forget]");
const historyStatus = panel.querySelector("[data-history-status]");
const historyEntries = panel.querySelector("[data-history-entries]");
const clearHistory = panel.querySelector("[data-clear-history]");
const historyChannel = typeof BroadcastChannel === "function" ? new BroadcastChannel("dr-byrd-report-history") : null;
historyChannel?.addEventListener("message", () => { if (panel.open) void refreshHistory(); });
let canSubmit = false;
const scope = panel.querySelector("[data-scope]");
function activeRecords() { return signedIn && scope.value === "private" ? records : sharedRecords; }
scope.addEventListener("change", () => { clearResults(); busy(false); });
let launcher;
document.querySelectorAll("[data-report-panel]").forEach(button => {
  button.addEventListener("click", async () => {
    try {
      const user = await getMember();
      signedIn = Boolean(user);
      panel.querySelector("[data-publish]").hidden = user?.profile.sub !== "01dbd5f0-2081-705d-6483-4b40e8f96961";
      panel.querySelector("[data-history]").hidden = !signedIn;
    } catch { window.alert("Sign-in is unavailable. Please try again."); return; }
    launcher = button;
    panel.showModal();
    if (!restored) void restoreLibrary();
    else if (signedIn) void refreshHistory();
  });
});
panel.querySelector("[data-close]").onclick = () => panel.close();
panel.addEventListener("close", () => launcher?.focus());



function regulationLink(value) {
  try {
    const parsed = new URL(value, location.origin);
    if (value && parsed.origin === location.origin && (value.startsWith("/") || value.startsWith(location.origin + "/"))) return parsed.href;
  } catch {}
  return /^https:\/\/www\.ecfr\.gov\/current\/title-10(?:\/[a-zA-Z0-9_.-]+)*$/.test(value) ? value : "";
}

async function importLibrary(file) {
  const bytes = file.stream();
  const stream = file.name.endsWith(".gz") ? bytes.pipeThrough(new DecompressionStream("gzip")) : bytes;
  const data = await new Response(stream).json();
  if (data.format !== "dr-byrd-report-library-v1" || !Array.isArray(data.passages) || !data.passages.length) {
    throw new Error("Choose a Dr. Byrd report library export.");
  }
  return data.passages;
}

// Owner-added shared sources must be original report PDFs with page citations.
function sharedReportRow(row) {
  if (!Array.isArray(row) || row.length !== 4) return false;
  const [title, locator, url] = row;
  return typeof title === "string" && /\.pdf$/i.test(title)
    && /\b(?:TG[\s_‐‑–-]*\d+|Task Group[ -]+\d+|\d+\s+CFR\b)/i.test(title)
    && !/flashcard|quiz|lecture|worksheet|study notes|questions and answers/i.test(title)
    && /^(?:PDF )?Page \d+$/i.test(locator) && url === "";
}

function indexRows(rows) {
  return rows.map(row => {
    if (!Array.isArray(row) || row.length !== 4 || row.some(value => typeof value !== "string")) {
      throw new Error("A library passage is invalid.");
    }
    const [title, locator, url, excerpt] = row;
    return {title, locator, url: regulationLink(url), excerpt, lowerTitle: title.toLowerCase(), lowerExcerpt: excerpt.toLowerCase()};
  });
}

async function libraryStorage(mode, operation) {
  const user = await getMember();
  if (!user || user.expired) throw new Error("Sign in to open your library.");
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open("eye-view-member:" + user.profile.sub, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("library");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction("library", mode);
      const request = operation(transaction.objectStore("library"));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error || request.error);
    });
  } finally {
    database.close();
  }
}

function citationTitle(source) {
  const url = regulationLink(source.url);
  const title = document.createElement(url ? "a" : "strong");
  title.textContent = source.title;
  if (url) {
    title.href = url;
    title.target = "_blank";
    title.rel = "noopener noreferrer";
  }
  return title;
}

function renderHistory(entries) {
  clearHistory.hidden = entries.length === 0;
  historyStatus.textContent = entries.length ? `${entries.length} saved ${entries.length === 1 ? "question" : "questions"}` : "No saved questions.";
  historyEntries.replaceChildren();
  for (const entry of entries) {
    const item = document.createElement("li");
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = entry.question;
    const label = document.createElement("small");
    label.textContent = `${entry.label} · ${new Date(entry.date).toLocaleString()}`;
    details.append(summary, label);
    if (entry.quote) {
      const quote = document.createElement("blockquote");
      quote.textContent = entry.quote;
      details.append(quote);
    }
    if (entry.citations.length) {
      const citations = document.createElement("ul");
      for (const source of entry.citations) {
        const line = document.createElement("li");
        line.append(citationTitle(source), document.createTextNode(` · ${source.locator}`));
        citations.append(line);
      }
      details.append(citations);
    }
    item.append(details);
    historyEntries.append(item);
  }
}

let historyRefresh = 0;
async function refreshHistory() {
  const revision = ++historyRefresh;
  try {
    const saved = await libraryStorage("readonly", store => store.get("question-history"));
    if (revision === historyRefresh) renderHistory(saved?.entries || []);
  } catch {
    if (revision === historyRefresh) historyStatus.textContent = "History is unavailable in this browser.";
  }
}

async function rememberQuestion(entry) {
  const key = "question-history";
  try {
    await libraryStorage("readwrite", store => {
      const request = store.get(key);
      request.onsuccess = () => {
        const saved = request.result || {entries: [], clearedAt: 0};
        if (entry.date <= saved.clearedAt) return;
        const entries = [entry, ...saved.entries].sort((a, b) => b.date - a.date).slice(0, HISTORY_LIMIT);
        store.put({entries, clearedAt: saved.clearedAt}, key);
      };
      return request;
    });
    await refreshHistory();
    historyChannel?.postMessage("changed");
  } catch {
    historyStatus.textContent = "This question could not be saved in browser history.";
  }
}

clearHistory.addEventListener("click", async () => {
  const key = "question-history";
  busy(true);
  try {
    await libraryStorage("readwrite", store => store.put({entries: [], clearedAt: Date.now()}, key));
    historyRefresh += 1;
    renderHistory([]);
    historyStatus.textContent = "History cleared.";
    historyChannel?.postMessage("changed");
  } catch {
    historyStatus.textContent = "Could not clear history. Try again or clear this site’s browser data.";
  } finally {
    busy(false);
  }
});

function busy(value) {
  clearHistory.disabled = value;
  newChat.disabled = value;
  bundleInput.disabled = value;
  forgetButton.disabled = value;
  scope.disabled = value;
  canSubmit = !value && activeRecords().length > 0;
  updateSend();
}

function libraryMessage() {
  libraryControls.hidden = !signedIn;
  panel.querySelector("[data-scope-label]").hidden = !signedIn || !records.length;
  if (!records.length || !signedIn) scope.value = "shared";
  libraryControls.open = !records.length;
  forgetButton.hidden = !savedOnDevice && !records.length;
  if (!records.length) return sharedRecords.length ? "Shared library ready." : "No library loaded.";
  const count = records.length.toLocaleString();
  return savedOnDevice ? `${count} passages loaded. Library saved in this browser.`
    : `${count} passages loaded for this tab. Browser storage was unavailable.`;
}

function clearResults() {
  quiz = undefined;
  turns.length = 0;
  newChat.hidden = true;
  questionInput.placeholder = "10 CFR 35.41 written directives";
  answer.replaceChildren();
  status.textContent = "";
}

async function restoreLibrary() {
  restored = true;
  busy(true);
  libraryStatus.textContent = "Checking this browser for a saved library…";
  const sharedErrors = [];
  try {
    const response = await fetch(new URL("./shared-reports.json.gz", import.meta.url));
    if (!response.ok) throw new Error();
    const data = await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).json();
    sharedRecords = indexRows(data.passages);
  } catch { sharedErrors.push("The TG and CFR report collection could not be loaded."); }
  try {
    const data = await fetchJson(publicUrl);
    sharedRecords = sharedRecords.concat(indexRows(data.passages.filter(sharedReportRow)));
  } catch { sharedErrors.push("Additional shared reports unavailable."); }
  try {
    if (!signedIn) { libraryStatus.textContent = libraryMessage(); return; }
    const file = await libraryStorage("readonly", store => store.get("current"));
    if (file) {
      savedOnDevice = true;
      records = indexRows(await importLibrary(file));
    }
    const imports = await libraryStorage("readonly", store => store.getAll(importRange()));
    for (const entry of imports) {
      records = records.concat(indexRows(entry.rows));
      loadedImports.add(entry.id);
      savedOnDevice = true;
    }
    libraryStatus.textContent = libraryMessage();
  } catch {
    libraryMessage();
    libraryStatus.textContent = savedOnDevice ? "The saved library could not be opened. Import a fresh copy or forget the saved library."
      : "Could not check for a saved library. You can import it for this tab.";
  } finally {
    if (signedIn) await refreshHistory();
    if (sharedErrors.length) libraryStatus.textContent += " " + sharedErrors.join(" ");
    busy(false);
  }
}

const loadedImports = new Set();
const importRange = () => IDBKeyRange.bound("import:", "import:~");
bundleInput.addEventListener("change", async () => {
  const files = [...bundleInput.files];
  if (!files.length) return;
  bundleInput.value = "";
  busy(true);
  clearResults();
  const messages = [];
  let duplicates = 0;
  try {
    const {extract} = await import("./import/documents.js");
    for (const file of files) {
      libraryStatus.textContent = "Reading " + file.name + "…";
      try {
        const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", await file.arrayBuffer()));
        const id = "import:" + [...hash].map(n => n.toString(16).padStart(2,"0")).join("");
        if (loadedImports.has(id)) { duplicates++; continue; }
        const rows = /\.(json|gz)$/i.test(file.name) ? await importLibrary(file) : await extract(file);
        const indexed = indexRows(rows);
        await libraryStorage("readwrite", store => store.put({id, rows}, id));
        loadedImports.add(id);
        records = records.concat(indexed);
        savedOnDevice = true;
      } catch (error) {
        messages.push(file.name + " — " + (error.name === "QuotaExceededError"
          ? "Browser storage is full." : error.message || "Could not read this file."));
      }
    }
  } catch { messages.push("Could not load the local document reader. Reload and try again."); }
  finally {
    libraryStatus.textContent = [libraryMessage(), duplicates ? duplicates + " already imported." : "", ...messages].filter(Boolean).join(" ");
    busy(false);
  }
});

forgetButton.addEventListener("click", async () => {
  busy(true);
  try {
    if (savedOnDevice) await libraryStorage("readwrite", store => {
      store.delete(importRange());
      return store.delete("current");
    });
    loadedImports.clear();
    savedOnDevice = false;
    records = [];
    clearResults();
    libraryStatus.textContent = libraryMessage();
  } catch {
    libraryStatus.textContent = "Could not remove the saved library. Try again or clear this site’s browser data.";
  } finally {
    busy(false);
  }
});

function retrieve(question) {
  const terms = [...new Set((question.toLowerCase().replace(/(\d+)\s*cfr\s*(?:part\s*)?(\d+)/gi, "$1 cfr $2").match(/[a-z0-9]+(?:\.\d+)?/g) || [])
    .filter(word => !STOP_WORDS.has(word)))].slice(0, 12);
  const directive = /\bwritten[\s-]+directives?\b/i.test(question);
  const requestedPart = /\b(10|49)\s*cfr\s*(?:part\s*)?(\d+)/i.exec(question);
  const part35 = (directive || /\b10\s*CFR\s*(?:Part\s+|§\s*)?35\b/i.test(question));
  const sectionNumber = part35 && /\b(35\.\d+)\b/.exec(question)?.[1];
  if (directive && (!sectionNumber || sectionNumber === "35.40")
      && /\b(?:HDR|high[ -]dose[ -]rate)\b/i.test(question)
      && /\b(?:requir\w*|include\w*|contain\w*|fields|contents|elements)\b/i.test(question)
      && !/\b(?:revise\w*|revision|retain\w*|retention|emergenc\w*|verif\w*)\b/i.test(question)) {
    const clauses = ["35.40(b)(5)", "35.40(b)", "35.40(a)", "35.40(a)(1)"];
    const sources = clauses.map(clause => sharedRecords.find(row => row.title === "10 CFR § " + clause));
    return sources.every(Boolean) ? sources : [];
  }
  const definition = directive && !sectionNumber && /^(?:(?:what(?:['’]?s| is| are)|define|definition of)\s+(?:an? |the )?)?written[\s-]+directives?[?.! ]*$/i.test(question);
  const reference = /(?:10\s*cfr\s*|§\s*)(\d+\.\d+)/i.exec(question)?.[1];
  if (!terms.length) return [];
  const patterns = terms.map(term => new RegExp(`\\b${term.replace(".", "\\.")}\\b`));
  const top = [];
  for (const record of (part35 ? sharedRecords : activeRecords())) {
    if (requestedPart && !matchesPart(record.title, requestedPart[1], requestedPart[2])) continue;
    if (part35 && !record.title.startsWith("10 CFR § 35.")) continue;
    if (sectionNumber && record.title !== "10 CFR § " + sectionNumber) continue;
    const term = record.lowerExcerpt.match(/^([a-z][a-z ()-]{1,65}) means /)?.[1];
    let score = term && question.toLowerCase().includes(term) ? 45 : 0, matched = 0;
    for (const pattern of patterns) {
      const titleMatch = pattern.test(record.lowerTitle);
      const bodyMatch = pattern.test(record.lowerExcerpt);
      if (titleMatch || bodyMatch) matched += 1;
      score += titleMatch * 4 + bodyMatch * 2;
    }
    if (matched < Math.min(2, patterns.length) && !sectionNumber) continue;
    if (definition && record.title === "10 CFR § 35.2" && record.excerpt.startsWith("Written directive means ")) score += 1000;
    if (directive && (record.title === "10 CFR § 35.40" || record.title === "10 CFR § 35.41")) score += 12;
    if (reference && record.title.startsWith(`10 CFR ${reference} ·`)) score += 50;
    if (top.length === 30 && score <= top[29].score) continue;
    top.push({record, score});
    top.sort((a, b) => b.score - a.score);
    if (top.length > 30) top.pop();
  }
  const found = new Set();
  return top.flatMap(({record}) => {
    const id = record.title + "\n" + record.locator;
    if (found.has(id)) return [];
    found.add(id);
    return [record];
  }).slice(0, 5);
}

function message(role, value) {
  const group = document.createElement("section");
  group.className = role === "You" ? "birdie-user" : "birdie-reply";
  const label = document.createElement("strong");
  label.textContent = role;
  const text = document.createElement("p");
  text.textContent = value;
  group.append(label, text);
  answer.append(group);
  group.scrollIntoView({block:"nearest"});
  return group;
}

function displayTurn(reply) {
  const group = message("Birdie", reply.text);
  for (const source of reply.sources) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = source.title + " · " + source.locator;
    const passage = document.createElement("blockquote");
    passage.textContent = source.excerpt;
    details.append(summary, passage);
    const url = officialSource(source);
    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = source.url?.startsWith(location.origin + "/") ? "Open source" : "Open official source";
      details.append(link);
    }
    group.append(details);
  }
  group.scrollIntoView({block:"start"});
  newChat.hidden = false;
  questionInput.placeholder = "Ask a follow-up";
}

async function loadEngine() {
  if (!enginePromise) {
    status.textContent = "Loading the on-device model…";
    enginePromise = import("./webllm-runtime.js").then(({CreateMLCEngine}) =>
      CreateMLCEngine(MODEL, {initProgressCallback: () => {}})
    ).catch(error => { enginePromise = undefined; throw error; });
  }
  return enginePromise;
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!canSubmit) return;
  const question = form.querySelector("input").value.trim();
  if (!activeRecords().length || !question) return;
  const date = Date.now();
  const previous = turns.at(-1);
  const related = followUp(question, previous);
  const topic = related ? previous.topic : question;
  const query = related ? question + " " + topic : question;
  let reply;
  let modelStatus = "";
  message("You", question);
  busy(true);
  questionInput.value = "";
  status.textContent = "Checking sources…";
  try {
    const quizResult = quizTurn(question, quiz, activeRecords());
    quiz = quizResult.state;
    reply = quizResult.reply || directiveReply(question, query, sharedRecords);
    if (!reply) {
      let results = retrieve(query);
      if (!results.length && related) results = retrieve(topic);
      if (results.length && navigator.gpu) {
        try {
          status.textContent = "Preparing a source-based reply…";
          let timer;
          try {
            reply = await Promise.race([
              loadEngine().then(engine => composeReply(engine, question, related ? turns : [], results)),
              new Promise(resolve => { timer = setTimeout(resolve, 30000); })
            ]);
          } finally { clearTimeout(timer); }
        } catch (error) { console.warn("Birdie model unavailable:", error.name); }
      }
      if (!reply && results.length) {
        modelStatus = "Source lookup · The on-device model did not return a verified answer.";
        reply = passageReply(query, results);
      }
      if (!reply && results.length) {
        reply = {text:"I found a related passage, but couldn’t verify a short answer. Open the citation below to read it.",sources:[results[0]]};
      }
      if (!reply) reply = {text:"I couldn’t find support for that in this library. Which report or section should I check?",sources:[]};
    }
    displayTurn(reply);
    turns.push({question, topic, text:reply.text});
    status.textContent = modelStatus;
    const citations = reply.sources.map(({title,locator,url})=>({title,locator,url}));
    if (signedIn) await rememberQuestion({question,date,quote:reply.text,citations,label:"Birdie"});
  } catch {
    status.textContent = "Birdie couldn’t finish this reply. Please try again.";
    if (!questionInput.value) questionInput.value = question;
  } finally {
    busy(false);
    if (panel.open && !questionInput.value) questionInput.focus();
  }
});

panel.querySelector("[data-public-files]").addEventListener("change", async event => {
  const input = event.target;
  const files = [...input.files];
  input.value = "";
  if (!files.length) return;
  input.disabled = true;
  const message = panel.querySelector("[data-publish-status]");
  let name = "";
  try {
    const data = await fetchJson(publicUrl);
    const seen = new Set(data.passages.map(row => JSON.stringify(row)));
    const {extract} = await import("./import/documents.js");
    for (const file of files) {
      name = file.name;
      message.textContent = "Preparing " + name;
      const rows = await extract(file);
      if (!rows.length || !rows.every(sharedReportRow)) throw new Error("Choose an original TG or CFR report PDF.");
      indexRows(rows);
      for (const row of rows) {
        const key = JSON.stringify(row);
        if (!seen.has(key)) { seen.add(key); data.passages.push(row); }
      }
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data)], {type:"application/json"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "shared.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    message.textContent = "Upload the downloaded shared.json using the link below and commit it to make these passages public.";
  } catch (error) { message.textContent = (name ? name + " — " : "") + error.message; }
  finally { input.disabled = false; }
});
