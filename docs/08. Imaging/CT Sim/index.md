# 8.1 CT Sim

<span id="content-outline"></span>

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. CT Sim</a></li>
<li><a href="#concept-1">1.1 Image formation</a></li>
<li><a href="#concept-2">1.2 Simulation QA</a></li>
<li><a href="#concept-3">1.3 Phantoms and motion</a></li>
<li><a href="#source-figure">1.4 CT simulator geometry</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
</ol>

## 1. CT Sim { #1-topic }

### 1.1 Image formation { #concept-1 }

CT reconstructs spatial attenuation from many projections. Filtered back projection applies a frequency filter to compensate for blurring. Iterative reconstruction updates an image estimate using the measured data and a model.

### 1.2 Simulation QA { #concept-2 }

Evaluate geometric accuracy, lasers and couch, CT-number accuracy, uniformity, noise, and resolution. Validate the full chain through image export and the treatment planning system.

### 1.3 Phantoms and motion { #concept-3 }

Use tissue-equivalent inserts to support density calibration and a moving phantom to test 4D sorting and motion characterization. Review individual phases for duplication or gaps before relying on a projection image.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 CT simulator geometry</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=272">IAEA, Radiation Oncology Physics, FIG. 7.9, PDF p. 272</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-102.webp"><img src="/assets/chapter-figures/figure-102.webp" loading="lazy" alt="CT simulator geometry"></a></figure>

## 2. Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/8-1-ct-sim-62e085.ris">Download reference library (.ris)</a>

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-233 — CT performance evaluation](https://www.aapm.org/pubs/reports/detail.asp?docid=186)
- [AAPM TG-76 — Respiratory motion management](https://www.aapm.org/pubs/reports/detail.asp?docid=92)
- [AAPM TG-324 — Respiratory motion management survey](https://www.aapm.org/pubs/reports/detail.asp?docid=233)
- [AAPM MPPG 91.b / TG-324 — Respiratory motion management](https://doi.org/10.1002/mp.70677)

- [AAPM TG-111 — CT dosimetry methodology](https://www.aapm.org/pubs/reports/detail.asp?docid=109)
- [AAPM TG-126 — PET/CT acceptance and QA](https://www.aapm.org/pubs/reports/detail.asp?docid=193)
- [AAPM TG-198 — Implementation of accelerator QA](https://www.aapm.org/pubs/reports/detail.asp?docid=215)

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=272">IAEA, Radiation Oncology Physics, FIG. 7.9, PDF p. 272</a></li>
</ol>
