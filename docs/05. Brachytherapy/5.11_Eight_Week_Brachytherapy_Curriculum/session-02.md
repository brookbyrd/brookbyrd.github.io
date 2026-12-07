# 5.2 TG-43U1, MBDCA, source exchange QA and well chambers

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

Week of 12/21/26 · Mentors: Mo Saki and Hardev Grewal

<section class="rotation-notes"><h2>From source assay to dose</h2><div class="notes-spread"><table><thead><tr><th scope="col">Quantity</th><th scope="col">Role in the calculation</th></tr></thead><tbody><tr><th scope="row">Air-kerma strength</th><td>Describes source output. Compare the well-chamber assay and the certificate at the same reference time.</td></tr><tr><th scope="row">TG-43U1</th><td>Calculates dose using source-specific data in a water reference geometry.</td></tr><tr><th scope="row">Model-based calculation</th><td>Accounts for material composition, applicator geometry and scatter conditions.</td></tr></tbody></table><figure class="chapter-figure"><a href="/assets/brachy-study/r5-slide-70.png" aria-label="Enlarge Inside a well chamber"><img loading="lazy" src="/assets/brachy-study/r5-slide-70.png" alt="Inside a well chamber"></a><figcaption><strong>Inside a well chamber.</strong> Follow the source insert into the chamber and locate the collecting electrode. <small>Brook Byrd, R5 Reading Notes, slide 70.</small></figcaption></figure></div></section>

[Study notes](#study-notes) · [Readings](#essential-readings) · [Practicum](#practicum) · [Questions](../Flashcards/index.md#5.2-questions) · [Flashcards](../Flashcards/index.md#5.2-cards)

## Study notes

### TG43 U1

Use the transverse reference point to locate the calculation point in the TG-43 coordinate system.

<details markdown="1">
<summary>Detailed study notes</summary>


- All terms in equation, definitions, where/how to find values, units, typical values

- Where does consensus data come from

- Uncertainty in TG 43

- Why AKS instead of Activity? (TG43 U1, appendix E)

- Differences between the original and the U1 protocols

At the transverse reference point the normalized geometry ratio, radial dose function and anisotropy function equal one. Air-kerma strength characterizes source output and accounts for differences in encapsulation and photon yield that activity alone misses.

Ḋ(r, θ) = Sₖ Λ × \[Gᴸ(r, θ) / Gᴸ(r₀, θ₀)\] × gᴸ(r) × F(r, θ)

| Term | What it represents |
|----|----|
| Sₖ | Air-kerma strength in U, at the reference time for the calculation. |
| Λ | Dose-rate constant in cGy/h/U at the reference point in water. |
| Gᴸ ratio | Relative geometric falloff for the line-source approximation. |
| gᴸ(r) | Radial dose function accounting for attenuation and scatter in water after removing geometric falloff. |
| F(r, θ) | Anisotropy function describing angular variation for the source model. |

- Reference point: r₀ = 1 cm and θ₀ = 90° from the source axis. By normalization, the geometry ratio, radial dose function, and 2D anisotropy function equal one there.

- Unit check: At the reference point, Sₖ × Λ gives cGy/h. For an HDR dwell of fixed strength, multiplying dose rate by time in hours gives dose in cGy.

- Superposition: At a point, add the contributions from individual dwell positions or sources.

- Model specificity: Use the dataset for the actual radionuclide and source design. Geometry, encapsulation, and active length influence the tabulated parameters.

- Water assumption: TG-43 calculations use a water reference medium. Model-based methods can account for effects such as air, shielding, and finite patient boundaries, subject to validation and commissioning.

| Choice | Geometry | Angular correction |
|----|----|----|
| 1D | Use the geometry convention supplied with the dataset. | Use the distance-dependent 1D anisotropy function for that model. |
| 2D | Use the line-source geometry factor when the dataset is line-source based. | Use F(r, θ) for the calculation point. |

- Worked reference-point check: For an illustrative Sₖ of 10 U and Λ of 1 cGy/h/U, the reference rate is 10 cGy/h. A fixed-strength dwell of 0.1 h contributes 1 cGy at that point.

- Dataset consistency: Keep Λ, active length, geometry convention, radial dose function, and anisotropy data from the same source model. Verify interpolation and any permitted extrapolation against the applicable report.

- High-energy HDR: AAPM Report 229 supplies TG-43–based recommendations and datasets for high-energy sources, including Ir-192. The original TG-43U1 consensus tables are chiefly low-energy examples.

- Model-based comparison: Keep the same dwell configuration when comparing algorithms. Identify air, shielding, finite scatter, material assignment, and dose reporting convention as potential contributors to differences.

</details>

<figure class="chapter-figure"><a href="/assets/brachy-study/tg43u1-fig1.png"><img src="/assets/brachy-study/tg43u1-fig1.png" alt="TG-43 line-source coordinate system"></a><figcaption><strong>Line-source geometry.</strong> The distance and polar angle specify the calculation point. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">Rivard et al., TG-43U1, Figure 1, p. 637</a>.</small></figcaption></figure>

<figure class="source-table"><figcaption><strong>Uncertainty in experimental and calculated dosimetry</strong><br>Compare the Type A and Type B columns, and distinguish the TLD measurements from the Monte Carlo calculations.</figcaption><a href="/assets/brachy-study/tg43u1-t12.png" aria-label="Open full-size AAPM TG-43U1 (2004), Table XII"><img loading="lazy" src="/assets/brachy-study/tg43u1-t12.png" alt="Uncertainty in experimental and calculated dosimetry, Table XII from AAPM TG-43U1 (2004)"></a><p>Rivard et al. <a href="https://www.aapm.org/pubs/reports/detail.asp?docid=85">AAPM TG-43U1 (2004)</a>, Table XII, p. 648. <a href="/assets/brachy-study/tg43u1-t12.png">View full size</a></p></figure>

### MBDCA

TG-43 assumes a water medium and reference scatter conditions. A model-based algorithm can use patient materials, applicator shielding and finite scatter. The size and direction of the difference depend on geometry and reporting medium. Commission against benchmark cases, then compare paired clinical calculations with identical dwell positions and times.

- Magnitude of differences between TG 43 and MBDCA

- How to implement MBDCA in clinic

<figure class="source-table"><figcaption><strong>TPS source validation and dose calculation</strong><br>Distinguish checks performed at commissioning from those repeated after source exchange.</figcaption><a href="/assets/brachy-study/mppg13a-t7.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 7"><img loading="lazy" src="/assets/brachy-study/mppg13a-t7.png" alt="TPS source validation and dose calculation, Table 7 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 7, p. 14. <a href="/assets/brachy-study/mppg13a-t7.png">View full size</a></p></figure>

### Source exchange QA

Compare the certificate and well-chamber assay at the same reference time. Record the source model, insert, position of maximum response, chamber calibration and independent check before clinical release. Coordinate the exchange when the source is available.

<details markdown="1">
<summary>Detailed study notes</summary>

[Review the source-exchange rows in MPPG 13.a Table 4](session-01.md#daily-qa).

- Tests and tolerances

- Air Kerma Strength measurement and calibrations for LDR and HDR sources

- A source exchange changes the physical source and the source data used by the planning and delivery systems.

- The source certificate, radionuclide, source model, serial or lot identifier, calibration date, reference date/time, and stated strength must be reconciled with the unit configuration and written records.

- Decay correction should be independently checked using the correct half-life and reference time.

- The exchange procedure also tests source-position accuracy, timer behavior, transfer path, applicator/connector fit, safety interlocks, and radiation survey response according to the current manufacturer and institutional procedures.

- Well-chamber measurements depend on the chamber, insert, electrometer, setup geometry, calibration coefficient, environmental corrections when applicable, and correct reference position.

- A well chamber used for brachytherapy source measurements should not be conflated with a radionuclide dose calibrator used to assay nuclear-medicine doses.

- Independent measurements and review help identify transcription, timing, geometry, and equipment errors.

- The applicable acceptance limits are the current guideline and local procedure, not a generic value from an old checklist.

</details>

Read alongside [AAPM TG-40, Comprehensive QA for Radiation Oncology](https://www.aapm.org/pubs/reports/detail.asp?docid=45) · [AAPM TG-56, Code of Practice for Brachytherapy Physics](https://www.aapm.org/pubs/reports/detail.asp?docid=58)

### Well chambers

The well surrounds the inserted source with a sensitive gas volume. The insert fixes geometry, and the electrode collects ionization charge. Use the HDR 1000 Plus manual to identify the electrode and wall materials in the specific chamber. A brachytherapy chamber measures source strength using a traceable calibration; a nuclear medicine dose calibrator reports activity for a selected radionuclide and container geometry.

- HDR 1000 Plus well chamber design and materials

- Well chambers vs. nuc med dose calibrators



## Essential readings

- [TG 43 U1 (2004)](https://www.aapm.org/pubs/reports/detail.asp?docid=85)
- [TG 43 original (1995) (section III only)](https://www.aapm.org/pubs/reports/detail.asp?docid=50)
- [TG 186 MBDCA](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
- Khan, Chapter 15.2
- [TG 40 – Comprehensive QA for Rad Onc (afterloader section only)](https://www.aapm.org/pubs/reports/detail.asp?docid=45)
- [TG 56 – Brachy code of practice](https://www.aapm.org/pubs/reports/detail.asp?docid=58)
- [TG 59 – HDR treatment delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)

## Additional readings

- [TG 181 – dose calibrators](https://www.aapm.org/pubs/reports/RPT_181.pdf)
- [AAPM report: Third‐party brachytherapy source calibrations and physicist responsibilities](https://doi.org/10.1118/1.2959723)

## Practicum

- Complete TG-43 1D and 2D calculation exercises

- Perform one source exchange (this will happen at some point during the rotation, not necessarily this week)

## Radiation safety summary

- Reconcile the certificate, independent source-strength measurement and console entry at a common reference time.

## Detailed topic resources

- [TG-43 Dosimetry Formulism](../5.1.%20TG-43%20Dosimetry%20Formulism/index.md)
- [Source exchange and independent verification](../5.3.%20Source%20Exchange/index.md)

## Study resources

- [🧠 Brachytherapy flashcards on Quizlet](https://quizlet.com/1239115656/05-brachytherapy-flash-cards/?i=3ekvu6&x=1jqt)

### Penn seminar discussion

For a shielded applicator, sketch what the TG-43 calculation treats as water. Then identify the source, applicator and patient information a model-based calculation would require.

Emily Hubley, MPHY 606, *Brachytherapy Dose Calculation 1*, class 8, slides 26–31 (2023).

## Questions for understanding

[Practice this chapter with answers and sources](../Flashcards/index.md#5.2-questions)

<details markdown="1">
<summary>Why might the same dwell sequence give different calculated doses in TG-43 and MBDCA?</summary>

TG-43 assumes a water medium and reference scatter conditions. A model-based algorithm can use patient materials, applicator shielding and finite scatter. The size and direction of the difference depend on geometry and reporting medium. Commission against benchmark cases, then compare paired clinical calculations with identical dwell positions and times.

</details>
