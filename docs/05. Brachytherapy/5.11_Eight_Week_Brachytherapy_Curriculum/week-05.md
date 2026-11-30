# Interstitial GYN, MRI, and EQD2

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Connect interstitial geometry and MRI reconstruction to dose reporting, then use EQD2 to compare fractionation schedules.

## Readings

- [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)
- [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)
- [AAPM TG-186, Model-Based Dose Calculation in Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=138)
- [AAPM/ESTRO/ABG/ABS Report 372, MBDCA Commissioning](https://aapm.org/pubs/reports/detail.asp?docid=272)

### Additional reading

- ABS Consensus Guidelines for Interstitial Vaginal Cancer Brachytherapy.
- AAPM TG-303, MRI Implementation in HDR Brachytherapy: Considerations from Simulation to Treatment; AAPM TG-284 for MRI simulation QA context.
- ICRU Report 89; GEC-ESTRO/EMBRACE target and OAR contouring/reporting resources.

## Practice

- Sketch an interstitial or hybrid applicator and identify how each channel would be reconstructed and verified.
- Calculate BED and EQD2 for two example fractionation schedules using stated α/β assumptions.
- Explain how MRI distortion or an incorrect needle tip would propagate into the dose calculation.

## Study Summary

![MRI localization feeds source-path reconstruction and physical dose reporting. EQD2 compares fractionation schedules.](../../assets/brachy-study/week-05.png)

*Conceptual diagram. Geometry is illustrative.*

### When interstitial geometry is useful

- Interstitial brachytherapy places source channels or needles within tissue rather than relying only on a cavity applicator.
- It can be useful for vaginal tumors, recurrent disease, bulky or asymmetric targets, and anatomy that cannot be adequately covered with a cylinder or intracavitary applicator.
- Template-based systems such as Syed or Kelowna help organize needle spacing and orientation; hybrid devices combine intracavitary and interstitial channels.
- Applicator choice is clinical and should reflect target depth, length, geometry, prior irradiation, and OAR location.
- The image set must support reliable localization of every catheter and needle.
- Reconstruction errors directly change dwell coordinates and dose.
- Confirm applicator model, template orientation, needle labels, channel mapping, proximal/distal positions, dwell step size, and any displacement between imaging and treatment.
- Check plan geometry against the operative or simulation record and review the 3D dose distribution.

**Read alongside** [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

### MRI implementation and geometric accuracy

- MRI offers strong soft-tissue contrast for GYN target and OAR delineation.
- A safe MRI workflow includes an MR safety screen, confirmation that applicators and accessories are MR Safe or MR Conditional under the stated conditions, selection of appropriate coils and sequences, geometric-accuracy QA, distortion review, and a validated reconstruction method.
- T2-weighted sequences are commonly used for target definition.
- Susceptibility artifacts can obscure metallic needles or distort local anatomy; the sequence and applicator model determine whether model-based, marker-based, CT/MR fusion, or another validated reconstruction method is appropriate.
- The MRI image is not an infallible coordinate system.
- Geometric distortion, gradient nonlinearity, patient motion, applicator susceptibility, and image registration can all shift a reconstructed source path.
- Check that the distortion QA volume covers the relevant anatomy and that the planning geometry stays within a commissioned range.
- Record the sequence, coil, applicator, reconstruction method, and any limitations.

**Read alongside** [AAPM TG-303, MRI Implementation in HDR Brachytherapy](https://www.aapm.org/pubs/reports/detail.asp?docid=226)

### EQD2 and cumulative dose

- The linear-quadratic model expresses biologically effective dose as BED = n × d × [1 + d/(α/β)], where n is the number of fractions and d is dose per fraction.
- Equivalent dose in 2-Gy fractions is EQD2 = D × (d + α/β)/(2 + α/β), where D = n × d.
- For a mixed course, calculate each component with the stated α/β assumption and sum the component EQD2 values for the same tissue or target.
- The common teaching assumptions are α/β = 10 Gy for tumor and α/β = 3 Gy for late-responding OAR tissue, but the selected clinical protocol may specify otherwise.
- Cumulative EQD2 depends on accurate fraction records, organ/target mapping, prior treatment, and consistent assumptions.
- It is a biological comparison tool, not a substitute for contour review, DVH assessment, clinical judgment, or protocol constraints.
- The LQ model has limits at very large dose per fraction, and simple summation may not represent organ motion, dose heterogeneity, repair, or spatial overlap perfectly.
- Document the data source, formula, assumptions, and uncertainty.

**Read alongside** [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/)

[← Source Exchange, QA, Risk Analysis, and Shielding](week-04.md) · [All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Breast APBI, IORT, and Surface Brachytherapy →](week-06.md)
