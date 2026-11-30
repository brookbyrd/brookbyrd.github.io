# 5.1 TG-43 Dosimetry Formalism

<link rel="stylesheet" href="/assets/brachy-study/study-page.css" data-brachy-study>

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## 1. Topic { #topic }

- Explain how TG-43 turns source strength and source-specific data into dose rate in water.

## 2. Readings { #readings }

1. [AAPM TG-43U1](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
1. [AAPM TG-186](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
1. [AAPM Report 372](https://aapm.org/pubs/reports/detail.asp?docid=272)
1. [AAPM TG-43 (1995) — Original formalism](https://www.aapm.org/pubs/reports/detail.asp?docid=50)
1. [TG-43U1 Supplement 1 — Low-energy source datasets](https://doi.org/10.1118/1.2736790)
1. [TG-43U1 Supplement 2 — Additional source datasets](https://doi.org/10.1002/mp.12430)
1. [AAPM Report 229 — High-energy sources including Ir-192](https://www.aapm.org/pubs/reports/detail.asp?docid=148)
1. [AAPM TG-138 — Dosimetric uncertainty](https://www.aapm.org/pubs/reports/detail.asp?docid=123)

## 3. Practicum { #practice }

1. Complete a 1D and 2D TG-43 calculation for one teaching source using its tabulated dataset.
1. Identify each parameter in the report and show a unit check at the transverse reference point.
1. Compare the water-based result with the assumptions of a model-based calculation for an illustrative air gap or shielded applicator.

## 4. Study Summary { #study-summary }

![Source axis, polar angle, and transverse reference point in TG-43.](../../assets/brachy-study/tg43.png)

- **Figure source** Original diagram of the coordinate convention. Compare [TG-43U1, Figure 1, and §III](https://www.aapm.org/pubs/reports/detail.asp?docid=85) and [Report 229, high-energy source geometry](https://www.aapm.org/pubs/reports/detail.asp?docid=148).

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

## 5. Study Resources { #study-resources }

- <a href="/01.%20Therapy%20Physics%20Basics/Flashcards/">Flashcards</a>
- <a href="/01.%20Therapy%20Physics%20Basics/Question%20Bank/">ABR Part 2 Question Bank</a>
