# 5.1 TG-43 Dosimetry Formalism

<span id="content-outline"></span>

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#topic">1 Topic</a></li>
<li><a href="#source-figure">1.1 Line-source geometry</a></li>
<li><a href="#readings">2 Readings</a></li>
<li><a href="#study-summary">4 Study Summary</a></li>
<li><a href="#the-line-source-dose-rate-equation">4.1 The line-source dose-rate equation</a></li>
<li><a href="#interpretation-and-limitations">4.2 Interpretation and limitations</a></li>
<li><a href="#one-dimensional-and-two-dimensional-calculations">4.3 One-dimensional and two-dimensional calculations</a></li>
<li><a href="#study-resources">5 Study Resources</a></li>
</ol>



<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>


## 1 Topic { #topic }

<figure class="chapter-figure" id="source-figure"><figcaption><strong>1.1 Line-source geometry</strong> The distance and polar angle specify the calculation point. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a>.</small> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/brachy-study/tg43u1-fig1.png"><img alt="TG-43 line-source coordinate system" src="/assets/brachy-study/tg43u1-fig1.png"/></a></figure>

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


## 4 Study Summary { #study-summary }
- **Related references** Compare [TG-43U1, Figure 1, and §III](https://www.aapm.org/pubs/reports/detail.asp?docid=85) and [Report 229, high-energy source geometry](https://www.aapm.org/pubs/reports/detail.asp?docid=148).


### 4.1 The line-source dose-rate equation { #the-line-source-dose-rate-equation }

| Term | What it represents |
| --- | --- |
| Sₖ | Air-kerma strength in U, at the reference time for the calculation. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup> |
| Λ | Dose-rate constant in cGy/h/U at the reference point in water. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup> |
| Gᴸ ratio | Relative geometric falloff for the line-source approximation. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup> |
| gᴸ(r) | Radial dose function accounting for attenuation and scatter in water after removing geometric falloff. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup> |
| F(r, θ) | Anisotropy function describing angular variation for the source model. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup> |

The two-dimensional formalism locates a point by its distance from the source center and its angle to the source axis. The reference point is 1 cm from the center on the transverse plane, at 90°. <sup><a href="#source-3" aria-label="Reference 3">[3]</a></sup>

Air-kerma strength multiplied by the dose-rate constant gives the dose rate in water at the reference point. Away from that point the normalized geometry factor, radial dose function and anisotropy function account for geometry, attenuation and scatter, and angular variation. <sup><a href="#source-2" aria-label="Reference 2">[2]</a></sup>

### 4.2 Interpretation and limitations { #interpretation-and-limitations }

TG-43 uses a water reference geometry. Model-based calculations can account for the composition and geometry of the patient and applicator. Interpreting the reported dose also requires knowing the medium in which dose was scored. <sup><a href="#source-4" aria-label="Reference 4">[4]</a></sup>

### 4.3 One-dimensional and two-dimensional calculations { #one-dimensional-and-two-dimensional-calculations }

| Choice | Geometry | Angular correction |
| --- | --- | --- |
| 1D | Use the geometry convention supplied with the dataset. | Use the distance-dependent 1D anisotropy function for that model. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup> |
| 2D | Use the line-source geometry factor when the dataset is line-source based. | Use F(r, θ) for the calculation point. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup> |

The two-dimensional calculation retains the polar angle. The one-dimensional formalism uses an angularly averaged anisotropy function that varies with distance. <sup><a href="#source-5" aria-label="Reference 5">[5]</a></sup>

## 5 Study Resources { #study-resources }
- <a href="/05.%20Brachytherapy/Flashcards/">🧠 Brachytherapy Flashcards</a>

## References { #chapter-citations }

<ol class="chapter-references-list">
<li id="source-1"><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a></li>
<li id="source-2"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=5">AAPM TG-43U1, §III.A, PDF pp. 5–7</a></li>
<li id="source-3"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=5">AAPM TG-43U1, Eq. 1 and Figure 1, PDF p. 5</a></li>
<li id="source-4"><a href="/assets/brachy-readings/week-2-tg-186-model-based-brachy-dose-calc.pdf#page=1">AAPM TG-186, model-based dose calculation, PDF p. 1</a></li>
<li id="source-5"><a href="/assets/brachy-readings/week-2-tg-43-2004-revised-protocol-for-brachytherapy-dose-calculations.pdf#page=7">AAPM TG-43U1, §III.B, PDF pp. 7–8</a></li>
</ol>
