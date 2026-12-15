(async () => {
  const widget = document.querySelector("#scholar-metrics");
  const sources = [
    "https://raw.githubusercontent.com/brookbyrd/brookbyrd.github.io/main/docs/research/scholar.json",
    "./scholar.json"
  ];
  for (const source of sources) {
    try {
      const response = await fetch(source, {cache: "no-cache", signal: AbortSignal.timeout(8000)});
      if (!response.ok) continue;
      const data = await response.json();
      const citations = data.metrics.Citations[0], h = data.metrics["h-index"][0];
      if (![citations,h].every(Number.isInteger)) continue;
      widget.querySelector("#citation-total").textContent = citations;
      widget.querySelector("#h-index").textContent = h;
      break;
    } catch { /* Try the snapshot bundled with this release. */ }
  }
})();
