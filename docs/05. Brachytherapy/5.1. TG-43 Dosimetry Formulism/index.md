# 5.1 TG-43 Dosimetry Formalism

<span id="content-outline"></span>

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Line-source geometry</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#practice">3 Suggested Practicum:</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#the-line-source-dose-rate-equation">4.1 The line-source dose-rate equation</a></li>
<li><a href="#interpretation-and-limitations">4.2 Interpretation and limitations</a></li>
<li><a href="#one-dimensional-and-two-dimensional-calculations">4.3 One-dimensional and two-dimensional calculations</a></li>
<li><a href="#study-resources">5 Study Resources</a></li>
<li><a href="#chapter-practice">6 Source questions and exercises</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }
- Explain how TG-43 turns source strength and source-specific data into dose rate in water.




<figure class="chapter-figure" id="source-figure"><figcaption><strong>1.1 Line-source geometry</strong> The distance and polar angle specify the calculation point. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a>.</small></figcaption><a href="/assets/brachy-study/tg43u1-fig1.png"><img alt="TG-43 line-source coordinate system" src="/assets/brachy-study/tg43u1-fig1.png"/></a></figure>

## 2 Readings { #readings }

<a download href="/assets/chapter-references/5-1-tg-43-dosimetry-formalism-3b70d5.ris">Download reference library (.ris)</a>
1. [AAPM TG-43U1](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
1. [AAPM TG-186](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
1. [AAPM Report 372](https://aapm.org/pubs/reports/detail.asp?docid=272)
1. [AAPM TG-43 (1995) — Original formalism](https://www.aapm.org/pubs/reports/detail.asp?docid=50)
1. [TG-43U1 Supplement 1 — Low-energy source datasets](https://doi.org/10.1118/1.2736790)
1. [TG-43U1 Supplement 2 — Additional source datasets](https://doi.org/10.1002/mp.12430)
1. [AAPM Report 229 — High-energy sources including Ir-192](https://www.aapm.org/pubs/reports/detail.asp?docid=148)
1. [AAPM TG-138 — Dosimetric uncertainty](https://www.aapm.org/pubs/reports/detail.asp?docid=123)


## 3 Suggested Practicum: { #practice }

- Complete TG-43 1D and 2D calculation exercises
- Perform one source exchange (this will happen at some point during the rotation, not necessarily this week)

<small>Source: Brachytherapy Rotation Schedule v3, plan / assignment.</small>

## 4 Study Summary { #study-summary }
- **Related references** Compare [TG-43U1, Figure 1, and §III](https://www.aapm.org/pubs/reports/detail.asp?docid=85) and [Report 229, high-energy source geometry](https://www.aapm.org/pubs/reports/detail.asp?docid=148).


### 4.1 The line-source dose-rate equation { #the-line-source-dose-rate-equation }
**Ḋ(r, θ) = Sₖ Λ × [Gᴸ(r, θ) / Gᴸ(r₀, θ₀)] × gᴸ(r) × F(r, θ)**

| Term | What it represents |
| --- | --- |
| Sₖ | Air-kerma strength in U, at the reference time for the calculation. |
| Λ | Dose-rate constant in cGy/h/U at the reference point in water. |
| Gᴸ ratio | Relative geometric falloff for the line-source approximation. |
| gᴸ(r) | Radial dose function accounting for attenuation and scatter in water after removing geometric falloff. |
| F(r, θ) | Anisotropy function describing angular variation for the source model. |


### 4.2 Interpretation and limitations { #interpretation-and-limitations }
- **Reference point:** r₀ = 1 cm and θ₀ = 90° from the source axis. By normalization, the geometry ratio, radial dose function, and 2D anisotropy function equal one there.
- **Unit check:** At the reference point, Sₖ × Λ gives cGy/h. For an HDR dwell of fixed strength, multiplying dose rate by time in hours gives dose in cGy.
- **Superposition:** At a point, add the contributions from individual dwell positions or sources.
- **Model specificity:** Use the dataset for the actual radionuclide and source design. Geometry, encapsulation, and active length influence the tabulated parameters.
- **Water assumption:** TG-43 calculations use a water reference medium. Model-based methods can account for effects such as air, shielding, and finite patient boundaries, subject to validation and commissioning.


### 4.3 One-dimensional and two-dimensional calculations { #one-dimensional-and-two-dimensional-calculations }
| Choice | Geometry | Angular correction |
| --- | --- | --- |
| 1D | Use the geometry convention supplied with the dataset. | Use the distance-dependent 1D anisotropy function for that model. |
| 2D | Use the line-source geometry factor when the dataset is line-source based. | Use F(r, θ) for the calculation point. |

- **Worked reference-point check:** For an illustrative Sₖ of 10 U and Λ of 1 cGy/h/U, the reference rate is 10 cGy/h. A fixed-strength dwell of 0.1 h contributes 1 cGy at that point.
- **Dataset consistency:** Keep Λ, active length, geometry convention, radial dose function, and anisotropy data from the same source model. Verify interpolation and any permitted extrapolation against the applicable report.
- **High-energy HDR:** AAPM Report 229 supplies TG-43–based recommendations and datasets for high-energy sources, including Ir-192. The original TG-43U1 consensus tables are chiefly low-energy examples.
- **Model-based comparison:** Keep the same dwell configuration when comparing algorithms. Identify air, shielding, finite scatter, material assignment, and dose reporting convention as potential contributors to differences.

---


## 5 Study Resources { #study-resources }
- <a href="/05.%20Brachytherapy/Flashcards/">🧠 Brachytherapy Flashcards</a>
- <a href="#chapter-practice">Source questions and exercises</a>

## 6 Source questions and exercises { #chapter-practice }

<div data-prompt><p class="card-context">From exposure to TG-43</p><h3>What was wrong with the old way?</h3><details><summary>Show answer</summary><p>The old way is based on exposure (measured in air) What we care about is dose (in tissue)</p></details><p class="card-source"><small>R5 Reading Notes, slide 85</small></p></div>
<div data-prompt><p class="card-context">TG 43 – Geometry Function, G</p><h3>Why is this separate from g or F?</h3><details><summary>Show answer</summary><p>So we can interpolate more accurately</p></details><p class="card-source"><small>R5 Reading Notes, slide 96</small></p></div>
<div data-prompt><p class="card-context">TG 43</p><h3>When do you use 1D vs 2D?</h3><details><summary>Show answer</summary><p>2D when you know the source orientation during the delivery of the dose (in HDR, the source has a fixed orientation during the entire dose delivery) 1D when you don’t know the source orientation. (In prostate seed implants, the seed orientation at time of placement is known, but the seeds move around over the delivery time (months))</p></details><p class="card-source"><small>R5 Reading Notes, slide 101</small></p></div>
<div data-prompt><p class="card-context">TG 43: Consensus data</p><h3>What is consensus data?</h3><details><summary>Show answer</summary><p>Averages of measurement and Monte Carlo data published in the literature</p></details><p class="card-source"><small>R5 Reading Notes, slide 102</small></p></div>

[QUIZ 8- TG43_TG186_Dose_Algorithms](/01.%20Therapy%20Physics%20Basics/QUIZZES/QUIZ%208-%20TG43_TG186_Dose_Algorithms.pdf)
