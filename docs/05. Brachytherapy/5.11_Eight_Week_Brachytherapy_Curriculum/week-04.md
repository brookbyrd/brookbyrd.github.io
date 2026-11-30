# Source Exchange, QA, Risk Analysis, and Shielding

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Explain how source-strength measurement, workflow failure analysis, and shielding address different safety questions.

## Readings

- [AAPM TG-40, Comprehensive QA for Radiation Oncology](https://www.aapm.org/pubs/reports/detail.asp?docid=45)
- [AAPM TG-56, Code of Practice for Brachytherapy Physics](https://www.aapm.org/pubs/reports/detail.asp?docid=58)
- [AAPM TG-100, Risk Analysis Methods for Radiation Therapy Quality Management](https://www.aapm.org/pubs/reports/detail.asp?docid=156)
- [NCRP Report 151](https://ncrponline.org/wp-content/themes/ncrp/PDFs/Rept_151_Press_Release.pdf)
- [10 CFR Part 20](https://www.ecfr.gov/current/title-10/chapter-I/part-20)

### Additional reading

- AAPM TG-40, Comprehensive QA for Radiation Oncology; TG-56, Code of Practice for Brachytherapy Physics; TG-59, HDR Brachytherapy Treatment Delivery; MPPG 13.a Parts A and B; TG-100, Application of Risk Analysis Methods to Radiation Therapy Quality Management.
- AAPM TG-138, AAPM/GEC-ESTRO Report on the Uncertainty in Brachytherapy Source Strength Specification; AAPM Report 98 for its specific low-energy third-party calibration scope.
- NCRP Reports 49 and 151; McGinley, Shielding Techniques for Radiation Oncology Facilities.
- 10 CFR Parts 20 and 35; current state license and local procedures.

## Practice

- Sketch an independent source-strength comparison and identify the records that must use the same reference date.
- Pick a simulated transfer-tube mismatch and write one FMEA row with the failure mode, effect, and control.
- Explain how occupancy and distance change a shielding estimate before substituting numbers.

## Study Summary

![Source-exchange verification compares the certificate, independent assay, treatment planning and console records, and QA documentation.](../../assets/brachy-study/week-04.png)

*Conceptual diagram. Geometry is illustrative.*

### Source exchange and independent verification

- A source exchange changes the physical source and the source data used by the planning and delivery systems.
- The source certificate, radionuclide, source model, serial or lot identifier, calibration date, reference date/time, and stated strength must be reconciled with the unit configuration and written records.
- Decay correction should be independently checked using the correct half-life and reference time.
- The exchange procedure also tests source-position accuracy, timer behavior, transfer path, applicator/connector fit, safety interlocks, and radiation survey response according to the current manufacturer and institutional procedures.
- Well-chamber measurements depend on the chamber, insert, electrometer, setup geometry, calibration coefficient, environmental corrections when applicable, and correct reference position.
- A well chamber used for brachytherapy source measurements should not be conflated with a radionuclide dose calibrator used to assay nuclear-medicine doses.
- Independent measurements and review help identify transcription, timing, geometry, and equipment errors.
- The applicable acceptance limits are the current guideline and local procedure, not a generic value from an old checklist.

**Read alongside** [AAPM TG-40, Comprehensive QA for Radiation Oncology](https://www.aapm.org/pubs/reports/detail.asp?docid=45) · [AAPM TG-56, Code of Practice for Brachytherapy Physics](https://www.aapm.org/pubs/reports/detail.asp?docid=58)

### FMEA and event learning

- AAPM TG-100 frames quality management around the actual clinical process.
- Start with a process map; list failure modes at each step; identify causes and effects; review existing controls; and prioritize additional actions by risk.
- A traditional risk priority number combines occurrence, severity, and detectability, but the number is a discussion aid rather than a substitute for clinical judgment.
- A low-frequency catastrophic failure can still deserve strong controls.
- Useful HDR failure-mode examples include wrong patient or treatment site, incorrect applicator or source channel, stale source strength, inaccurate reconstruction, mismatched plan-to-console transfer, incomplete source retraction, and failure to recognize a radiation monitor alarm.
- For each, ask: where could the failure begin, which independent check can detect it, and what system change would prevent recurrence?
- Near misses and good catches should be reviewed for process learning, not simply assigned blame.
- Regulatory reporting is separate from internal quality improvement and must be evaluated under current requirements.

**Read alongside** [AAPM TG-100, Risk Analysis Methods for Radiation Therapy Quality Management](https://www.aapm.org/pubs/reports/detail.asp?docid=156)

### HDR shielding principles

- Shielding design starts with the room layout, source travel range, workload, treatment time, occupancy, distance to occupied locations, neighboring area classification, and the applicable dose-design goals.
- Unlike a fixed radiotherapy beam, an HDR source may travel through a variety of dwell positions, so the design must evaluate the credible positions and directions that could send radiation toward each barrier.
- Include primary radiation, leakage, scatter, penetrations, and the source’s decay over the workload period.
- Barrier transmission and material data should follow the selected shielding methodology and current report.
- A simplified inverse-square relationship helps explain why distance matters: unshielded dose rate falls approximately as 1/r² for a point source in free space.
- Barrier attenuation then reduces transmission according to the material and beam quality.
- This relation is not a room-design calculation by itself.
- Use NCRP shielding methodology and a qualified shielding designer; verify the completed installation with a radiation survey and document assumptions and occupancy.

**Read alongside** [NCRP Report 151](https://ncrponline.org/wp-content/themes/ncrp/PDFs/Rept_151_Press_Release.pdf) · [10 CFR Part 20](https://www.ecfr.gov/current/title-10/chapter-I/part-20)

[← Prostate HDR and LDR and Ultrasound QA](week-03.md) · [All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md) · [Interstitial GYN, MRI, and EQD2 →](week-05.md)
