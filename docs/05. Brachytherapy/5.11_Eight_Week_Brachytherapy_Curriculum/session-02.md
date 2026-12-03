# 2. TG-43 dosimetry and interstitial implant systems

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

Week of 12/21/26 · Brook Byrd, PhD

## Meeting topics

- Source data, geometry, anisotropy and radial dose
- Water-based versus model-based dose calculation
- Manchester, Quimby, and Paris implant systems

## Essential readings

- TG-43U1; original TG-43 section III
- TG-186
- Khan Ch. 15.4 or Perez & Brady Ch. 22

## Additional readings

- TG-138; TG-372; ICRU 58
- [AAPM TG-43 (1995) — Original formalism](https://www.aapm.org/pubs/reports/detail.asp?docid=50)
- [AAPM TG-43U1 (2004) — Revised formalism](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
- [TG-43U1 update (2005) — Pd-103 and I-125 dose specification](https://doi.org/10.1118/1.1884925)
- [TG-43U1 Supplement 1 (2007)](https://doi.org/10.1118/1.2736790)
- [TG-43U1 Supplement 2 (2017)](https://doi.org/10.1002/mp.12430)
- [AAPM TG-138 — Source dosimetry uncertainty](https://www.aapm.org/pubs/reports/detail.asp?docid=123)
- [AAPM TG-186 — Model-based dose calculation](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
- [AAPM Report 372 — Commissioning model-based dose algorithms](https://www.aapm.org/pubs/reports/detail.asp?docid=272)
- [AAPM Report 229 — High-energy photon source dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=148)
- Brachy dose calculation assignment — local 1D and 2D exercise
- AAPM TG-138, AAPM/GEC-ESTRO Report on the Uncertainty in Brachytherapy Source Strength Specification; AAPM Report 98 for its specific low-energy third-party calibration scope.
- [ICRU Report 58 — Interstitial brachytherapy reporting](https://www.icru.org/)
- Khan Chapters 15.4 and 25, or Perez & Brady Chapter 22 for implant systems — textbook readings

## Practicum

- Complete TG-43 1D and 2D calculation exercises
- Compare the Manchester, Quimby, and Paris implant systems.
1. Complete a 1D and 2D TG-43 calculation for one teaching source using its tabulated dataset.
1. Identify each parameter in the report and show a unit check at the transverse reference point.
1. Compare the water-based result with the assumptions of a model-based calculation for an illustrative air gap or shielded applicator.

## Study notes

- **Related references** Compare [TG-43U1, Figure 1, and §III](https://www.aapm.org/pubs/reports/detail.asp?docid=85) and [Report 229, high-energy source geometry](https://www.aapm.org/pubs/reports/detail.asp?docid=148).

### The line-source dose-rate equation { #the-line-source-dose-rate-equation }

**Ḋ(r, θ) = Sₖ Λ × [Gᴸ(r, θ) / Gᴸ(r₀, θ₀)] × gᴸ(r) × F(r, θ)**

| Term | What it represents |
| --- | --- |
| Sₖ | Air-kerma strength in U, at the reference time for the calculation. |
| Λ | Dose-rate constant in cGy/h/U at the reference point in water. |
| Gᴸ ratio | Relative geometric falloff for the line-source approximation. |
| gᴸ(r) | Radial dose function accounting for attenuation and scatter in water after removing geometric falloff. |
| F(r, θ) | Anisotropy function describing angular variation for the source model. |

### Interpretation and limitations { #interpretation-and-limitations }

- **Reference point:** r₀ = 1 cm and θ₀ = 90° from the source axis. By normalization, the geometry ratio, radial dose function, and 2D anisotropy function equal one there.
- **Unit check:** At the reference point, Sₖ × Λ gives cGy/h. For an HDR dwell of fixed strength, multiplying dose rate by time in hours gives dose in cGy.
- **Superposition:** At a point, add the contributions from individual dwell positions or sources.
- **Model specificity:** Use the dataset for the actual radionuclide and source design. Geometry, encapsulation, and active length influence the tabulated parameters.
- **Water assumption:** TG-43 calculations use a water reference medium. Model-based methods can account for effects such as air, shielding, and finite patient boundaries, subject to validation and commissioning.

### One-dimensional and two-dimensional calculations { #one-dimensional-and-two-dimensional-calculations }

| Choice | Geometry | Angular correction |
| --- | --- | --- |
| 1D | Use the geometry convention supplied with the dataset. | Use the distance-dependent 1D anisotropy function for that model. |
| 2D | Use the line-source geometry factor when the dataset is line-source based. | Use F(r, θ) for the calculation point. |

- **Worked reference-point check:** For an illustrative Sₖ of 10 U and Λ of 1 cGy/h/U, the reference rate is 10 cGy/h. A fixed-strength dwell of 0.1 h contributes 1 cGy at that point.
- **Dataset consistency:** Keep Λ, active length, geometry convention, radial dose function, and anisotropy data from the same source model. Verify interpolation and any permitted extrapolation against the applicable report.
- **High-energy HDR:** AAPM Report 229 supplies TG-43–based recommendations and datasets for high-energy sources, including Ir-192. The original TG-43U1 consensus tables are chiefly low-energy examples.
- **Model-based comparison:** Keep the same dwell configuration when comparing algorithms. Identify air, shielding, finite scatter, material assignment, and dose reporting convention as potential contributors to differences.

### Interstitial implant systems

- The Manchester, Quimby, and Paris systems are historical frameworks for specifying interstitial implant geometry and dose.
- Manchester emphasizes dose at a defined basal point, Quimby uses a more uniform source distribution with a central hot region, and Paris system implants rely on linear, parallel, equidistant sources with a reference isodose prescription.
- Modern image-guided planning adds 3D volumes and explicit source reconstruction.


## Radiation safety summary

- Check the source model, dose units and reference time before comparing independent calculations.

## Detailed topic resources

- [TG-43 Dosimetry Formulism](../5.1.%20TG-43%20Dosimetry%20Formulism/index.md)

## Questions for understanding

<details markdown="1">
<summary>1. Why should the geometry factor and anisotropy function come from the same source model?</summary>

- Their definitions depend on the active geometry and normalization convention. Mixing datasets can change the calculated dose even when the source strength is correct.

</details>

