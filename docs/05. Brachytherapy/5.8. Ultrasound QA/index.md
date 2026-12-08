# 5.8 Ultrasound QA

<span id="content-outline"></span>

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Ultrasound QA phantom</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#practice">3 Suggested Practicum:</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#ultrasound-image-formation-and-qa">4.1 Ultrasound image formation and QA</a></li>
<li><a href="#tg-128-test-groups">4.2 TG-128 test groups</a></li>
<li><a href="#study-resources">5 Study Resources</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }
- Explain how TRUS image geometry, volume accuracy, and needle-grid alignment affect prostate planning.




<figure class="chapter-figure" id="source-figure"><figcaption><strong>1.1 Ultrasound QA phantom</strong> The schematic identifies the test objects used to measure image geometry and resolution. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a>.</small></figcaption><a aria-label="Enlarge Ultrasound QA phantom" href="/assets/brachy-study/tg128-fig3.png"><img alt="Ultrasound QA phantom" loading="lazy" src="/assets/brachy-study/tg128-fig3.png"/></a></figure>

## 2 Readings { #readings }

<a download href="/assets/chapter-references/5-8-ultrasound-qa-91ecba.ris">Download reference library (.ris)</a>
1. [AAPM TG-128 prostate ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)
1. [ABS TRUS-guided permanent prostate implants](https://doi.org/10.1016/j.brachy.2011.07.005)
1. [AAPM TG-64 — Permanent prostate seed implant physics](https://www.aapm.org/pubs/reports/detail.asp?docid=67)
1. [AAPM TG-137 — Postimplant dosimetry and reporting](https://www.aapm.org/pubs/reports/detail.asp?docid=122)
1. [AAPM TG-192 — Image-guided robotic brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=139)


## 3 Suggested Practicum: { #practice }

- US Lab
- Meet with UFHPTI physicists who have done prostate LDR (Prostate HDR should be covered at Gainesville)

<small>Source: Brachytherapy Rotation Schedule v3, plan / assignment.</small>

## 4 Study Summary { #study-summary }
- **Related references** Compare the published [TG-128 phantom and setup Figures 2–3, measurement Figures 8–12, and Table II](https://www.aapm.org/pubs/reports/detail.asp?docid=117).


### 4.1 Ultrasound image formation and QA { #ultrasound-image-formation-and-qa }
- Ultrasound images result from transmitted pulses and echoes at tissue boundaries.
- Acoustic impedance is Z = density × speed of sound.
- Reflection is stronger when adjacent tissues have different impedances.
- In soft tissue, systems commonly assume a sound speed near 1540 m/s; the assumption can produce range error when actual tissue properties differ.
- Higher frequency generally improves spatial resolution but reduces penetration.
- TG-128 describes QA for prostate brachytherapy ultrasound systems.
- Tests should be performed in the clinical configuration and include image uniformity/grayscale, penetration depth, axial and lateral resolution, distance and area/volume accuracy, probe characterization, grid alignment, and needle visibility.
- A physical needle or a suitable phantom test can reveal misregistration between the electronic grid and the actual needle path.
- Artifacts such as reverberation or ringdown around needles can obscure the needle tip or distort apparent anatomy.
- The imaging QA program is useful only if its results are tied to an action: identify the affected probe or system, determine whether data transfer or planning is affected, document the deviation, and obtain physicist approval before clinical use.

- **Read alongside** [AAPM TG-128, Prostate Brachytherapy Ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)


### 4.2 TG-128 test groups { #tg-128-test-groups }
| Test group | What to compare |
| --- | --- |
| Image quality | Grayscale visibility, penetration depth and axial/lateral resolution |
| Measurement accuracy | Known phantom distances, areas and volumes versus displayed measurements |
| Template alignment | Physical needle trajectories versus the electronic grid |
| Planning-system transfer | Geometry and volume consistency after transfer |

- **TG-128 Table II:** Distinguish periodic probe and grid tests from acceptance checks of the treatment-planning system. Read the test-specific action levels and setup in the original table.
- **Teaching sequence:** Confirm the probe and phantom configuration, record the baseline and compare measurements, then repeat the test after a suspected setup error.
- **Failure mode:** A shifted grid can lead to correct-looking contour measurements with incorrect predicted needle coordinates.

---


## 5 Study Resources { #study-resources }
- <a href="/05.%20Brachytherapy/Flashcards/">🧠 Brachytherapy Flashcards</a>
