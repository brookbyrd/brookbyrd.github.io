# Radiopharmaceuticals and PET

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask ByrdsNest (AI agent)</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=6"></script>

## Topic

Trace PET image formation and separate imaging QA, activity assay, radiopharmaceutical delivery, and patient-release assessment.

## Readings

- [AAPM MPPG 14.a, Y-90 Microsphere Radioembolization](https://aapm.org/pubs/reports/detail.asp?docid=275)
- [AAPM TG-126, PET/CT Acceptance Testing and QA](https://aapm.org/pubs/reports/detail.asp?docid=193)
- [AAPM TG-181, Radionuclide Calibrators in Nuclear Medicine](https://www.aapm.org/pubs/reports/RPT_181.pdf)
- [EANM FDG PET/CT Tumour Imaging Guideline, Version 3.0](https://doi.org/10.1016/J.EANMJ.2025.100006)
- [SNMMI/EANM Lu-177 DOTATATE procedure standard](https://snmmi.org/common/Uploaded%20files/Web/Clinical%20Practice/Procedure%20Standards/2024/Somatostatin%20Receptor-Based%20Peptide%20Receptor%20Radionuclide%20Therapy%20with%20177LU_DOTATATE.pdf)
- [NRC patient-release guidance and Part 35 FAQs](https://www.nrc.gov/materials/miau/med-use-toolkit/faqs-part35)

### Additional reading

- AAPM TG-126, PET/CT Acceptance Testing and Quality Assurance; current EANM/SNMMI FDG PET/CT tumour-imaging procedure guideline, Version 3.0.
- AAPM TG-181, Selection, Use, Calibration, and Quality Assurance of Radionuclide Calibrators Used in Nuclear Medicine.
- AAPM MPPG 14.a, Yttrium-90 Microsphere Radioembolization; current SNMMI/EANM Lu-177 DOTATATE procedure standard; American Thyroid Association guidance on I-131 radiation safety; Ra-223 treatment recommendations.
- NRC 10 CFR Parts 20 and 35; NUREG-1556 Volume 9, current revision, including the patient-release guidance; current state agreement and facility procedures.

## Practice

- Draw a PET line of response and explain what time-of-flight information adds.
- Distinguish a PET/CT acceptance test, a radionuclide-calibrator constancy check, and an HDR source-strength assay.
- Compare how emissions and contamination pathways shape physics checks for I-131, Lu-177, Ra-223, and Y-90.

## Study Summary

![Two coincident 511 keV photon detections define a PET line of response.](../../assets/brachy-study/week-08.png)

*Conceptual diagram. Geometry is illustrative.*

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

### Patient release and written instructions

- Under 10 CFR 35.75, release is based on whether the projected dose to another individual is likely to exceed the regulatory threshold; when the applicable instruction threshold is reached, the licensee provides written instructions to maintain doses ALARA.
- Patient release is a patient-specific regulatory determination, not a universal activity cutoff or a simple “wait ten half-lives” rule.
- Consider the radionuclide, administered or retained activity, physical half-life, exposure geometry, likely contact and occupancy, caregiver circumstances, breastfeeding, and contamination pathways.
- Use current NRC guidance and the facility’s approved procedure.
- The authorized user and RSO retain their defined roles.

**Read alongside** [NRC patient-release guidance and Part 35 FAQs](https://www.nrc.gov/materials/miau/med-use-toolkit/faqs-part35)

[← Intravascular Brachytherapy, Licensing, and Source Safety](week-07.md) · [All study topics](../5.11_Eight_Week_Brachytherapy_Curriculum.md)
