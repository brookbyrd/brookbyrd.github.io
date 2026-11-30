# 5.1 TG-43 Dosimetry Formalism

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Explain how TG-43 turns source strength and source-specific data into dose rate in water.

## Readings

- [AAPM TG-43U1](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
- [AAPM TG-186](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
- [AAPM Report 372](https://aapm.org/pubs/reports/detail.asp?docid=272)

## Practice

- Show which terms reduce to unity at the reference position.
- With geometry and source model fixed, explain what happens to calculated dose rate if the source strength doubles.
- Explain which TG-43 assumption an air gap or high-density applicator violates.

## Study Summary

![Source axis, polar angle, and transverse reference point in TG-43.](../../assets/brachy-study/tg43.png)

### The line-source dose-rate equation

**Ḋ(r, θ) = Sₖ Λ × [Gᴸ(r, θ) / Gᴸ(r₀, θ₀)] × gᴸ(r) × F(r, θ)**

| Term | What it represents |
| --- | --- |
| Sₖ | Air-kerma strength in U, at the reference time for the calculation. |
| Λ | Dose-rate constant in cGy/h/U at the reference point in water. |
| Gᴸ ratio | Relative geometric falloff for the line-source approximation. |
| gᴸ(r) | Radial dose function accounting for attenuation and scatter in water after removing geometric falloff. |
| F(r, θ) | Anisotropy function describing angular variation for the source model. |

### Interpretation and limitations

- **Reference point:** r₀ = 1 cm and θ₀ = 90° from the source axis. By normalization, the geometry ratio, radial dose function, and 2D anisotropy function equal one there.
- **Unit check:** At the reference point, Sₖ × Λ gives cGy/h. For an HDR dwell of fixed strength, multiplying dose rate by time in hours gives dose in cGy.
- **Superposition:** At a point, add the contributions from individual dwell positions or sources.
- **Model specificity:** Use the dataset for the actual radionuclide and source design. Geometry, encapsulation, and active length influence the tabulated parameters.
- **Water assumption:** TG-43 calculations use a water reference medium. Model-based methods can account for effects such as air, shielding, and finite patient boundaries, subject to validation and commissioning.
