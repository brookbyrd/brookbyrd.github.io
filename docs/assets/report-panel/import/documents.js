const assets = new URL("./", import.meta.url).href;
const extension = name => name.toLowerCase().split(".").pop();

async function recognize(image) {
  const {default: OCR} = await import("./tesseract.esm.min.js");
  const worker = await OCR.createWorker("eng", 1, {
    workerPath: assets + "worker.min.js", corePath: assets + "tesseract-core-lstm.wasm.js",
    langPath: assets, workerBlobURL: false
  });
  try { return (await worker.recognize(image)).data.text; }
  finally { await worker.terminate(); }
}

export async function extract(file) {
  const rows = [];
  function add(locator, value) {
    const words = value.trim().split(/\s+/);
    for (let i = 0; i < words.length; i += 150) {
      const excerpt = words.slice(i, i + 150).join(" ");
      if (excerpt) rows.push([file.name, locator, "", excerpt]);
    }
  }
  const ext = extension(file.name);
  if (ext === "pdf") {
    const pdf = await import("./pdf.min.mjs");
    pdf.GlobalWorkerOptions.workerSrc = assets + "pdf.worker.min.mjs";
    const doc = await pdf.getDocument({data: await file.arrayBuffer(), isEvalSupported: false}).promise;
    try {
      for (let n = 1; n <= doc.numPages; n++) {
        const page = await doc.getPage(n);
        let text = (await page.getTextContent()).items.map(item => item.str || "").join(" ");
        if (!text.trim()) {
          const viewport = page.getViewport({scale: 1.5});
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({canvasContext: canvas.getContext("2d"), viewport}).promise;
          text = await recognize(canvas);
        }
        add("Page " + n, text);
        page.cleanup();
      }
    } finally { await doc.destroy(); }
  } else if (/^(png|jpe?g|bmp|webp)$/.test(ext)) {
    add("Image text", await recognize(file));
  } else if (["docx","pptx"].includes(ext)) {
    const {unzipSync} = await import("./readers.js");
    const pattern = ext === "docx" ? /^word\/document\.xml$/ : /^ppt\/slides\/slide\d+\.xml$/;
    const entries = unzipSync(new Uint8Array(await file.arrayBuffer()), {filter: entry => pattern.test(entry.name)});
    for (const [path, bytes] of Object.entries(entries).sort(([a],[b]) => a.localeCompare(b, "en", {numeric:true}))) {
      const xml = new DOMParser().parseFromString(new TextDecoder().decode(bytes), "application/xml");
      const text = [...xml.getElementsByTagNameNS("*","t")].map(el => el.textContent).join(" ");
      add(ext === "docx" ? "Document" : "Slide " + path.match(/(\d+)\.xml$/)[1], text);
    }
  } else if (["xlsx","xls"].includes(ext)) {
    const {read,utils} = await import("./readers.js");
    const book = read(await file.arrayBuffer(), {type:"array"});
    for (const sheet of book.SheetNames) {
      const data = utils.sheet_to_json(book.Sheets[sheet], {header:1,raw:false,blankrows:true});
      data.forEach((row,i) => add(sheet + ", row " + (i+1), row.join(" ")));
    }
  } else if (["htm","html"].includes(ext)) {
    const {Parser} = await import("./readers.js");
    let hidden = 0, text = "";
    const exclude = name => ["script","style","head"].includes(name);
    const parser = new Parser({onopentag(name){if(exclude(name)) hidden++;},
      onclosetag(name){if(exclude(name)) hidden--;}, ontext(value){if(!hidden) text += value+" ";}});
    parser.end(await file.text());
    add("Document",text);
  } else if (["txt","md","csv","tsv"].includes(ext) || file.type.startsWith("text/")) {
    add("Document", await file.text());
  } else {
    throw new Error("Unsupported format. For archives, extract the documents first.");
  }
  if (!rows.length) throw new Error("No readable text found.");
  return rows;
}
