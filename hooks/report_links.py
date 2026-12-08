"""Add source links to TG citations in rendered brachytherapy chapter text."""
import re
from html import escape
from html.parser import HTMLParser

REPORTS = {
    40: ('https://www.aapm.org/pubs/reports/detail.asp?docid=45', 'Comprehensive quality assurance in radiation oncology'),
    43: ('https://www.aapm.org/pubs/reports/detail.asp?docid=50', 'Dose calculation for interstitial brachytherapy sources'),
    48: ('https://doi.org/10.1016/0360-3016(95)00280-C', 'Electron intraoperative radiation therapy'),
    56: ('https://www.aapm.org/pubs/reports/detail.asp?docid=58', 'Code of practice for brachytherapy physics'),
    59: ('https://www.aapm.org/pubs/reports/detail.asp?docid=60', 'HDR brachytherapy treatment delivery'),
    60: ('https://www.aapm.org/pubs/reports/detail.asp?docid=65', 'Intravascular brachytherapy physics'),
    64: ('https://www.aapm.org/pubs/reports/detail.asp?docid=67', 'Permanent prostate seed implant physics'),
    72: ('https://www.aapm.org/pubs/reports/detail.asp?docid=93', 'Commissioning and QA of mobile electron IORT systems'),
    100: ('https://www.aapm.org/pubs/reports/detail.asp?docid=156', 'Risk analysis and failure modes in radiation therapy'),
    126: ('https://www.aapm.org/pubs/reports/detail.asp?docid=193', 'PET/CT acceptance testing and QA'),
    128: ('https://www.aapm.org/pubs/reports/detail.asp?docid=117', 'QA of prostate brachytherapy ultrasound systems'),
    129: ('https://www.aapm.org/pubs/reports/detail.asp?docid=118', 'Dosimetry of iodine-125 and palladium-103 COMS eye plaques'),
    137: ('https://www.aapm.org/pubs/reports/detail.asp?docid=122', 'Prescribing and reporting dose for permanent prostate implants'),
    138: ('https://www.aapm.org/pubs/reports/detail.asp?docid=123', 'Uncertainty in photon-emitting source dosimetry'),
    144: ('https://www.aapm.org/pubs/reports/detail.asp?docid=126', 'Yttrium-90 liver microsphere dosimetry, imaging and QA'),
    149: ('https://www.aapm.org/pubs/reports/detail.asp?docid=129', 'Dose calculation for intravascular brachytherapy'),
    160: ('https://www.aapm.org/pubs/reports/detail.asp?docid=133', 'Radiation safety officer qualifications'),
    167: ('https://www.aapm.org/pubs/reports/detail.asp?docid=158', 'Evaluating innovative brachytherapy devices'),
    181: ('https://www.aapm.org/pubs/reports/detail.asp?docid=137', 'Selecting, calibrating and testing radionuclide calibrators'),
    186: ('https://www.aapm.org/pubs/reports/detail.asp?docid=138', 'Model-based brachytherapy dose calculations'),
    192: ('https://www.aapm.org/pubs/reports/detail.asp?docid=139', 'Image-guided robotic brachytherapy'),
    221: ('https://www.aapm.org/pubs/reports/detail.asp?docid=196', 'Clinical physics and QA for ocular plaque brachytherapy'),
    253: ('https://www.aapm.org/pubs/reports/detail.asp?docid=205', 'Surface brachytherapy applicators and dosimetry'),
    275: ('https://www.aapm.org/pubs/reports/detail.asp?docid=198', 'Physics plan and chart review'),
    284: ('https://www.aapm.org/pubs/reports/detail.asp?docid=211', 'MRI simulation in radiation therapy'),
    303: ('https://www.aapm.org/pubs/reports/detail.asp?docid=226', 'MRI implementation in HDR brachytherapy'),
    372: ('https://www.aapm.org/pubs/reports/detail.asp?docid=272', 'Commissioning model-based brachytherapy dose algorithms'),
}

CITATION = re.compile(r"\bTG[ ‐‑–-]*(\d+)(?:\s*(U1))?(?:\s+Supplement\s+([12]))?\b", re.I)
SKIP = {"a", "script", "style", "code", "pre", "summary", "button", "textarea", "option"}


def reference(match):
    number = int(match[1])
    if number not in REPORTS:
        return match[0]
    url, topic = REPORTS[number]
    if number == 43 and match[2]:
        suffix = match[3]
        docid = {"1": 84, "2": 167}.get(suffix, 85)
        url = f"https://www.aapm.org/pubs/reports/detail.asp?docid={docid}"
        topic = "Updated dose calculation protocol" if not suffix else "Supplemental source dosimetry datasets"
    return f'<a href="{url}" title="{escape(topic, quote=True)}">{match[0]}</a>'


class TextLinks(HTMLParser):
    def __init__(self, content):
        super().__init__(convert_charrefs=False)
        self.offsets = [0] + [m.end() for m in re.finditer("\n", content)]
        self.skipped = []
        self.changes = []

    def handle_starttag(self, tag, attrs):
        if tag in SKIP:
            self.skipped.append(tag)

    def handle_endtag(self, tag):
        if self.skipped and self.skipped[-1] == tag:
            self.skipped.pop()

    def handle_data(self, text):
        if self.skipped or not CITATION.search(text):
            return
        line, column = self.getpos()
        start = self.offsets[line - 1] + column
        self.changes.append((start, start + len(text), CITATION.sub(reference, text)))


def on_page_content(html, page, **kwargs):
    if not page.file.src_uri.startswith("05. Brachytherapy/"):
        return html
    if page.file.src_uri.startswith(("05. Brachytherapy/Flashcards/", "05. Brachytherapy/5.0. Radiation Units/")):
        return html
    parser = TextLinks(html)
    parser.feed(html)
    parser.close()
    for start, end, replacement in reversed(parser.changes):
        html = html[:start] + replacement + html[end:]
    return html
