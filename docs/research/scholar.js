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
      const chart = widget.querySelector("ol");
      const max = Math.max(...Object.values(data.annual), 1);
      const bars = Object.entries(data.annual).map(([year, count]) => {
        const bar = document.createElement("li");
        const value = document.createElement("strong");
        value.textContent = count;
        const fill = document.createElement("i");
        fill.style.height = (count / max * 4) + "rem";
        fill.setAttribute("aria-hidden", "true");
        bar.append(value, fill, document.createTextNode(year));
        return bar;
      });
      for (const row of widget.querySelectorAll("tbody tr")) {
        const values = data.metrics[row.cells[0].textContent];
        row.cells[1].textContent = values[0];
        row.cells[2].textContent = values[1];
      }
      widget.querySelector("thead th:last-child").textContent = data.period;
      chart.replaceChildren(...bars);
      widget.querySelector("time").textContent = new Date(data.checked).toLocaleString();
      widget.querySelector("time").dateTime = data.checked;
      const total = document.querySelector("#citation-total");
      if (total) total.textContent = data.metrics.Citations[0];
      widget.querySelector(".scholar-data").hidden = false;
      break;
    } catch { /* Try the snapshot bundled with this release. */ }
  }
})();
