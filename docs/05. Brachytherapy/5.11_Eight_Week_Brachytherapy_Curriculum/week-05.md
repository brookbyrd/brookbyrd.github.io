# Week 5 · Interstitial GYN, MRI, and EQD2

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

January 11–17, 2027

[← Week 4](week-04.md) · [All eight weeks](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Week 6 →](week-06.md)

## 1. When interstitial geometry is useful

Interstitial brachytherapy places source channels or needles within tissue rather than relying only on a cavity applicator. It can be useful for vaginal tumors, recurrent disease, bulky or asymmetric targets, and anatomy that cannot be adequately covered with a cylinder or intracavitary applicator. Template-based systems such as Syed or Kelowna help organize needle spacing and orientation; hybrid devices combine intracavitary and interstitial channels. Applicator choice is clinical and should reflect target depth, length, geometry, prior irradiation, and OAR location.

The image set must support reliable localization of every catheter and needle. Reconstruction errors directly change dwell coordinates and dose. Confirm applicator model, template orientation, needle labels, channel mapping, proximal/distal positions, dwell step size, and any displacement between imaging and treatment. Check plan geometry against the operative or simulation record and review the 3D dose distribution.

## 2. MRI implementation and geometric accuracy

MRI offers strong soft-tissue contrast for GYN target and OAR delineation. A safe MRI workflow includes an MR safety screen, confirmation that applicators and accessories are MR Safe or MR Conditional under the stated conditions, selection of appropriate coils and sequences, geometric-accuracy QA, distortion review, and a validated reconstruction method. T2-weighted sequences are commonly used for target definition. Susceptibility artifacts can obscure metallic needles or distort local anatomy; the sequence and applicator model determine whether model-based, marker-based, CT/MR fusion, or another validated reconstruction method is appropriate.

The MRI image is not an infallible coordinate system. Geometric distortion, gradient nonlinearity, patient motion, applicator susceptibility, and image registration can all shift a reconstructed source path. Check that the distortion QA volume covers the relevant anatomy and that the planning geometry stays within a commissioned range. Record the sequence, coil, applicator, reconstruction method, and any limitations.

## 3. EQD2 and cumulative dose

The linear-quadratic model expresses biologically effective dose as BED = n × d × [1 + d/(α/β)], where n is the number of fractions and d is dose per fraction. Equivalent dose in 2-Gy fractions is EQD2 = D × (d + α/β)/(2 + α/β), where D = n × d. For a mixed course, calculate each component with the stated α/β assumption and sum the component EQD2 values for the same tissue or target. The common teaching assumptions are α/β = 10 Gy for tumor and α/β = 3 Gy for late-responding OAR tissue, but the selected clinical protocol may specify otherwise.

Cumulative EQD2 depends on accurate fraction records, organ/target mapping, prior treatment, and consistent assumptions. It is a biological comparison tool, not a substitute for contour review, DVH assessment, clinical judgment, or protocol constraints. The LQ model has limits at very large dose per fraction, and simple summation may not represent organ motion, dose heterogeneity, repair, or spatial overlap perfectly. Document the data source, formula, assumptions, and uncertainty.

## 4. Fifth-week learning task

Plan two interstitial or hybrid library cases. For each, present the applicator and needle geometry, imaging and reconstruction method, target/OAR metrics, and independent checks. Complete a sample EQD2 worksheet and show how changing α/β changes the interpretation without changing the physical dose.

## Core Readings

- ABS Consensus Guidelines for Interstitial Vaginal Cancer Brachytherapy.
- AAPM TG-303, MRI Implementation in HDR Brachytherapy: Considerations from Simulation to Treatment; AAPM TG-284 for MRI simulation QA context.
- ICRU Report 89; GEC-ESTRO/EMBRACE target and OAR contouring/reporting resources.

## Online References

- [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)
- [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)
- [AAPM TG-186, Model-Based Dose Calculation in Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
- [AAPM/ESTRO/ABG/ABS Report 372, MBDCA Commissioning](https://aapm.org/pubs/reports/detail.asp?docid=272)

[← Week 4](week-04.md) · [All eight weeks](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Week 6 →](week-06.md)
