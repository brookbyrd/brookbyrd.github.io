# 5.8 Ultrasound QA

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Ultrasound QA phantom</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#practice">3 Suggested Practicum:</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#ultrasound-image-formation-and-qa">4.1 Ultrasound image formation and QA</a></li>
<li><a href="#tg-128-test-groups">4.2 TG-128 test groups</a></li>
<li><a href="#study-resources">5 Study Resources</a></li>
<li><a href="#chapter-practice">6 ABR-style practice questions</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }
- Explain how TRUS image geometry, volume accuracy, and needle-grid alignment affect prostate planning.




<figure class="chapter-figure" id="source-figure"><figcaption><strong>1.1 Ultrasound QA phantom</strong> The schematic identifies the test objects used to measure image geometry and resolution. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a>.</small></figcaption><a aria-label="Enlarge Ultrasound QA phantom" href="/assets/brachy-study/tg128-fig3.png"><img alt="Ultrasound QA phantom" loading="lazy" src="/assets/brachy-study/tg128-fig3.png"/></a></figure>

## 2 Readings { #readings }
1. [AAPM TG-128 prostate ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)
1. [ABS TRUS-guided permanent prostate implants](https://doi.org/10.1016/j.brachy.2011.07.005)
1. [AAPM TG-64 — Permanent prostate seed implant physics](https://www.aapm.org/pubs/reports/detail.asp?docid=67)
1. [AAPM TG-137 — Postimplant dosimetry and reporting](https://www.aapm.org/pubs/reports/detail.asp?docid=122)
1. [AAPM TG-192 — Image-guided robotic brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=139)


## 3 Suggested Practicum: { #practice }
1. For the prostate practicum, review TRUS acquisition and template registration in a supervised or training case.
1. Use a QA phantom or sample QA record to compare axial and lateral distances, volume, and grid alignment. Include the transfer to the planning system.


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
- <a href="#chapter-practice">ABR Part 2 Question Bank</a>

## 6 ABR-style practice questions { #chapter-practice }

<details><summary>How does increasing ultrasound frequency change the resolution–penetration trade-off?</summary><p>Higher frequency generally improves spatial resolution and reduces penetration.</p></details>

<details><summary>How could the electronic grid be shifted while a phantom distance measurement still passes?</summary><p>A distance check measures image scale. A template test compares the physical needle path with its displayed location.</p></details>

<div data-prompt><p><strong>3. If ultrasound distance measurements pass, which separate TG-128 test checks whether the needle template corresponds to the displayed grid?</strong></p><details><summary>Show answer and source</summary><p>Needle-template/electronic-grid alignment. Correct image scale alone does not establish registration of the physical template to the displayed grid.</p><figure class="chapter-figure"><figcaption><a href="https://drive.google.com/file/d/1CePZ8RwhafmEyVWT7AoPP_u792aC1ay1/view?usp=drivesdk">AAPM TG-128 · Prostate ultrasound QA, PDF p. 1</a> · <a href="/assets/brachy-study/review/5-4-3.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-4-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-4-3.png" alt="Source excerpt from AAPM TG-128 · Prostate ultrasound QA, PDF p. 1"></a></figure></details></div>
