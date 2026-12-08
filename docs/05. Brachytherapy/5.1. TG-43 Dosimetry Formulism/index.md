# 5.1 TG-43 Dosimetry Formalism

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Line-source geometry</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#practice">3 Practicum</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#the-line-source-dose-rate-equation">4.1 The line-source dose-rate equation</a></li>
<li><a href="#interpretation-and-limitations">4.2 Interpretation and limitations</a></li>
<li><a href="#one-dimensional-and-two-dimensional-calculations">4.3 One-dimensional and two-dimensional calculations</a></li>
<li><a href="#study-resources">5 Study Resources</a></li>
<li><a href="#chapter-practice">6 ABR-style practice questions</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }
- Explain how TG-43 turns source strength and source-specific data into dose rate in water.




<figure class="chapter-figure" id="source-figure"><figcaption><strong>1.1 Line-source geometry</strong> The distance and polar angle specify the calculation point. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a>.</small></figcaption><a href="/assets/brachy-study/tg43u1-fig1.png"><img alt="TG-43 line-source coordinate system" src="/assets/brachy-study/tg43u1-fig1.png"/></a></figure>

## 2 Readings { #readings }
1. [AAPM TG-43U1](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
1. [AAPM TG-186](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
1. [AAPM Report 372](https://aapm.org/pubs/reports/detail.asp?docid=272)
1. [AAPM TG-43 (1995) — Original formalism](https://www.aapm.org/pubs/reports/detail.asp?docid=50)
1. [TG-43U1 Supplement 1 — Low-energy source datasets](https://doi.org/10.1118/1.2736790)
1. [TG-43U1 Supplement 2 — Additional source datasets](https://doi.org/10.1002/mp.12430)
1. [AAPM Report 229 — High-energy sources including Ir-192](https://www.aapm.org/pubs/reports/detail.asp?docid=148)
1. [AAPM TG-138 — Dosimetric uncertainty](https://www.aapm.org/pubs/reports/detail.asp?docid=123)


## 3 Practicum { #practice }
1. Complete a 1D and 2D TG-43 calculation for one teaching source using its tabulated dataset.
1. Identify each parameter in the report and show a unit check at the transverse reference point.
1. Compare the water-based result with the assumptions of a model-based calculation for an illustrative air gap or shielded applicator.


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
- <a href="#chapter-practice">ABR Part 2 Question Bank</a>

## 6 ABR-style practice questions { #chapter-practice }

<div data-prompt><p><strong>1. Which effects belong to the TG-43 radial dose function, and which geometric effect is accounted for separately?</strong></p><details><summary>Show answer and source</summary><p>The radial dose function accounts for attenuation and scatter. Geometric falloff is handled by the geometry function.</p><figure class="chapter-figure"><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 93</a> · <a href="/assets/brachy-study/review/5-2-1.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-2-1.png"><img loading="lazy" src="/assets/brachy-study/review/5-2-1.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 93"></a></figure></details></div>

<div data-prompt><p><strong>2. Why can a TG-43 calculation miss the effects of an applicator or an air cavity?</strong></p><details><summary>Show answer and source</summary><p>Its water-medium assumption omits the different material properties of the applicator and the air cavity.</p><figure class="chapter-figure"><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 103</a> · <a href="/assets/brachy-study/review/5-2-2.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-2-2.png"><img loading="lazy" src="/assets/brachy-study/review/5-2-2.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 103"></a></figure></details></div>

<div data-prompt><p><strong>3. Which position is checked in the well chamber during the source-exchange exercise?</strong></p><details><summary>Show answer and source</summary><p>The position of maximum chamber response, called the sweet spot.</p><figure class="chapter-figure"><figcaption><a href="https://docs.google.com/presentation/d/1yC3C27AzSEKy00m_FDJBoeA9pYCZgRzh/edit">Brook Byrd, R5 Reading Notes, slide 68</a> · <a href="/assets/brachy-study/review/5-2-3.png">Enlarge excerpt</a></figcaption><a href="/assets/brachy-study/review/5-2-3.png"><img loading="lazy" src="/assets/brachy-study/review/5-2-3.png" alt="Source excerpt from Brook Byrd, R5 Reading Notes, slide 68"></a></figure></details></div>
