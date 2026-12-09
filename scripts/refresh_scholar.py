"""Refresh the portfolio's citation metrics from Brook's public Scholar profile."""
import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path

from bs4 import BeautifulSoup

source = "https://scholar.google.com/citations?user=aRO_5N0AAAAJ&hl=en"
page = subprocess.check_output(["curl", "--fail", "--location", "--silent", "--show-error",
                                "--max-time", "45", source])
doc = BeautifulSoup(page, "html.parser")
table = doc.select_one("#gsc_rsb_st")
period = table.select("th")[-1].get_text(strip=True)
if not period.startswith("Since ") or not period[6:].isdigit():
    raise ValueError("Unrecognized Scholar reporting period")
metrics = {}
for row in table.select("tbody tr"):
    label, total, recent = [cell.get_text(strip=True) for cell in row.select("td")]
    metrics[label] = [int(value.replace(",", "")) for value in (total, recent)]
years = [int(el.get_text()) for el in doc.select(".gsc_g_t")]
counts = [int(el.get_text().replace(",", "")) for el in doc.select(".gsc_g_al")]
if set(metrics) != {"Citations", "h-index", "i10-index"} or not years or len(years) != len(counts):
    raise ValueError("Incomplete Google Scholar response")
data = dict(period=period, metrics=metrics, annual=dict(zip(years, counts)),
            checked=datetime.now(timezone.utc).isoformat(timespec="minutes"))
Path("docs/research/scholar.json").write_text(json.dumps(data, indent=2) + "\n")
