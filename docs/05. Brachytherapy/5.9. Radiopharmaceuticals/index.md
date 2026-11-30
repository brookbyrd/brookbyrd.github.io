# 5.9 Radiopharmaceuticals

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Distinguish PET/CT image QA, radionuclide activity assay, and therapy verification.

## Readings

- [AAPM TG-126 PET/CT QA](https://www.aapm.org/pubs/reports/detail.asp?docid=193)
- [AAPM TG-181 radionuclide calibrator QA](https://www.aapm.org/pubs/reports/RPT_181.pdf)
- [AAPM MPPG 14.a Y-90 radioembolization](https://aapm.org/pubs/reports/detail.asp?docid=275)

## Practice

- Draw the line of response from a PET coincidence and explain what timing adds.
- Compare a radionuclide-calibrator constancy check with an HDR source-strength assay.
- Compare how the emissions of I-131, Lu-177, Ra-223, and Y-90 affect physics checks.

## Study Summary

![PET detectors measure two coincident photons along a line of response.](../../assets/brachy-study/week-08.png)

### PET/CT image formation and quantitation
- A positron-emitting radionuclide emits a positron that travels a short distance before annihilating with an electron, producing two photons of approximately 511 keV traveling in nearly opposite directions.
- PET detectors record coincidence events.
- The scanner uses timing and geometry to estimate the line of response; time-of-flight information narrows the likely location along that line.
- Image reconstruction must account for attenuation, scatter, random coincidences, detector normalization, dead time, and patient motion.
- CT data are commonly used for attenuation correction and anatomical localization; registration error between CT and PET can create misleading uptake localization or quantification.
- SUV is a normalized measure of tracer uptake, not a direct measurement of absorbed dose or tumor biology.
- It depends on acquisition timing, injected activity, body-size normalization, uptake conditions, reconstruction, scanner calibration, and region-of-interest definition.
- Quantitative comparison requires a standardized protocol and harmonized scanner performance.
- AAPM TG-126 recommends a PET/CT QA program with acceptance testing to establish baseline performance and periodic tests of resolution, alignment, sensitivity, count-rate behavior, correction accuracy, contrast, and uniformity.
- PET and CT subsystems each need suitable QA, and the registration between them must be assessed.

**Read alongside** [AAPM TG-126, PET/CT Acceptance Testing and QA](https://aapm.org/pubs/reports/detail.asp?docid=193) · [EANM FDG PET/CT Tumour Imaging Guideline, Version 3.0](https://doi.org/10.1016/J.EANMJ.2025.100006)

### Activity measurement and dose calibrators
- A radionuclide calibrator, often called a dose calibrator, measures activity in a geometry-dependent ionization chamber.
- Correct radionuclide setting, container type, volume, position, and calibration factors matter.
- Constancy, accuracy, linearity, and geometry dependence are core QA concepts.
- Record the measured activity and assay time, apply decay correction only with the correct reference time and radionuclide half-life, and reconcile the assay with the prescribed activity and written directive.
- AAPM TG-181 concerns radionuclide calibrators used in nuclear medicine.
- It is not the same device or calibration procedure as a brachytherapy source well chamber used to measure source strength.
- This distinction matters because the instruments, geometries, source models, and calibration conventions differ.

**Read alongside** [AAPM TG-181, Radionuclide Calibrators in Nuclear Medicine](https://www.aapm.org/pubs/reports/RPT_181.pdf)

### Therapeutic radiopharmaceutical examples
- Radiopharmaceutical therapies combine a radionuclide with a molecule that localizes to a tissue or target.
- The radiation type and emissions shape both biological effect and radiation-safety workflow.
- **I-131 sodium iodide** emits beta particles and photons and is used for selected thyroid indications. Administration requires the correct written directive, verified activity, contamination precautions, and release assessment with instructions as required.
- **Lu-177 DOTATATE** is a beta-emitting therapy with accompanying photons useful for imaging and verification. Workflow includes product and activity checks, an authorized treatment plan, patient-specific clinical monitoring, shielding and contamination precautions, and post-administration instructions under the applicable procedure.
- **Ra-223 dichloride** is an alpha-emitting radiopharmaceutical that localizes to areas of increased bone turnover. The radiation-protection plan must consider excretion and contamination pathways as well as external exposure.
- **Y-90 microsphere radioembolization** delivers beta-emitting microspheres to hepatic arterial territories. Medical-physics tasks include program support, mapping and planning, activity verification, dosimetry, delivery checks, and post-treatment imaging/assessment. AAPM MPPG 14.a describes minimum medical-physics practice elements. Product-specific dosimetry and physician judgment determine the clinical plan.
- For every therapy, the physicist verifies the activity assay, radionuclide and product, patient identity, route, written directive, dose calculation, assay time, and transfer of the correct information to the treatment record.
- Staff protection uses time, distance, shielding, contamination prevention, and appropriate survey or wipe testing.

**Read alongside** [AAPM MPPG 14.a, Y-90 Microsphere Radioembolization](https://aapm.org/pubs/reports/detail.asp?docid=275) · [SNMMI/EANM Lu-177 DOTATATE procedure standard](https://snmmi.org/common/Uploaded%20files/Web/Clinical%20Practice/Procedure%20Standards/2024/Somatostatin%20Receptor-Based%20Peptide%20Receptor%20Radionuclide%20Therapy%20with%20177LU_DOTATATE.pdf)
