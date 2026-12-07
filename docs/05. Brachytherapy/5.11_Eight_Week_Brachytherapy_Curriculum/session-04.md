# 5.4 Prostate brachytherapy (LDR and HDR) and ultrasound QA

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

Week of 01/04/27 · Mentors: Hardev Grewal and Mo Saki

<section class="rotation-notes"><h2>Prostate implants</h2><div class="notes-spread"><table><thead><tr><th scope="col">Technique</th><th scope="col">What determines the dose distribution</th></tr></thead><tbody><tr><th scope="row">Permanent LDR seeds</th><td>Seed strength and final implant geometry. Postimplant imaging shows where the seeds settled.</td></tr><tr><th scope="row">Temporary HDR catheters</th><td>Reconstructed catheter paths, dwell positions and dwell times. The source retracts after delivery.</td></tr><tr><th scope="row">Ultrasound QA</th><td>Distance accuracy, image resolution and alignment of the needle template with the image grid.</td></tr></tbody></table><figure class="chapter-figure"><a href="/assets/brachy-study/r5-slide-59.png" aria-label="Enlarge Peripheral seed loading"><img loading="lazy" src="/assets/brachy-study/r5-slide-59.png" alt="Peripheral seed loading"></a><figcaption><strong>Peripheral seed loading.</strong> Compare the peripheral seed positions with the urethra in the center of this planning illustration. <small>Brook Byrd, R5 Reading Notes, slide 59.</small></figcaption></figure></div></section>

[Study notes](#study-notes) · [Readings](#essential-readings) · [Practicum](#practicum) · [Questions](../Flashcards/index.md#5.4-questions) · [Flashcards](../Flashcards/index.md#5.4-cards)

## Study notes

### Prostate Brachytherapy (LDR and HDR)

Compare permanent seed placement and postimplant imaging with temporary HDR catheter placement, reconstruction, optimization and removal.

<details markdown="1">
<summary>Detailed study notes</summary>

- Anatomy and clinical background for prostate brachy

- LDR & HDR (workflows, prescriptions, isotopes, pros and cons)

- HDR prostate brachytherapy uses temporary catheters or needles connected to a remote afterloader.

- The patient is positioned, the prostate and nearby structures are imaged, catheters are inserted through a template or freehand approach, and the applicator geometry is reconstructed for planning.

- The physicist checks catheter identity, tip locations, dwell positions, channel assignments, target/OAR contours, optimization, and delivery parameters.

- Each insertion and image set creates a geometry-specific plan; if the applicators are repositioned, the prior plan cannot simply be reused without verifying the geometry.

- Permanent seed implants use many low-activity sources left in the prostate.

- Isotope choice affects half-life, photon energy, dose-rate history, implant workflow, and follow-up.

- Common sources include I-125, Pd-103, and Cs-131.

- Source strength and dosimetry parameters must match the seed model and calibration convention.

- Post-implant imaging and dosimetry assess the delivered implant; ultrasound-based intraoperative planning and CT-based post-implant analysis answer different questions.

- HDR and LDR prescriptions, margins, and constraints are guideline- and protocol-specific.

- Avoid transplanting a numeric constraint from one regimen to another.

- Review the physician’s written prescription, risk group, prior treatment, target definition, urethra, rectum, bladder, and any relevant treatment history.

</details>

Read alongside [ABS prostate consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/prostate/) · [AAPM TG-64, Permanent Prostate Seed Implant Brachytherapy](https://www.aapm.org/pubs/reports/default.asp?s=Prostate+Seed) · [AAPM TG-137, Dose Prescription and Reporting for Permanent Prostate Implants](https://aapm.org/pubs/reports/default.asp?s=Dose+Prescription)

### Ultrasound QA

In the ultrasound lab, relate a phantom measurement to the clinical error it detects. Check scale, resolution, depth of visualization and grid alignment against the TG-128 test and the local baseline.

<details markdown="1">
<summary>Detailed study notes</summary>

- US Fundamentals

- TG-128 Tests and tolerances

- Ultrasound images result from transmitted pulses and echoes at tissue boundaries.

- Acoustic impedance is Z = density × speed of sound.

- Reflection is stronger when adjacent tissues have different impedances.

- In soft tissue, systems commonly assume a sound speed near 1540 m/s; the assumption can produce range error when actual tissue properties differ.

- Higher frequency generally improves spatial resolution but reduces penetration.

- TG-128 describes QA for prostate brachytherapy ultrasound systems.

- Tests should be performed in the clinical configuration and include image uniformity/grayscale, penetration depth, axial and lateral resolution, distance and area/volume accuracy, probe characterization, grid alignment, and needle visibility.

- A physical needle or a suitable phantom test can reveal misregistration between the electronic grid and the actual needle path.

- Artifacts such as reverberation or ringdown around needles can obscure the needle tip or distort apparent anatomy.

- The imaging QA program is useful only if its results are tied to an action: identify the affected probe or system, determine whether data transfer or planning is affected, document the deviation, and obtain physicist approval before clinical use.

</details>

<figure class="chapter-figure"><a href="/assets/brachy-study/tg128-fig3.png" aria-label="Enlarge Ultrasound QA phantom"><img loading="lazy" src="/assets/brachy-study/tg128-fig3.png" alt="Ultrasound QA phantom"></a><figcaption><strong>Ultrasound QA phantom.</strong> The schematic identifies the test objects used to measure image geometry and resolution. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128, Figure 3, PDF p. 4</a>.</small></figcaption></figure>

Read alongside [AAPM TG-128, Prostate Brachytherapy Ultrasound QA](https://aapm.org/pubs/reports/detail.asp?docid=117)

<figure class="source-table"><figcaption><strong>Prostate brachytherapy ultrasound QA</strong><br>Compare the minimum frequency and action level for each phantom measurement.</figcaption><a href="/assets/brachy-study/tg128-t2.png" aria-label="Open full-size AAPM TG-128 (2008), Table II"><img loading="lazy" src="/assets/brachy-study/tg128-t2.png" alt="Prostate brachytherapy ultrasound QA, Table II from AAPM TG-128 (2008)"></a><p>Pfeiffer et al. <a href="https://www.aapm.org/pubs/reports/detail.asp?docid=117">AAPM TG-128 (2008)</a>, Table II, p. 5475. <a href="/assets/brachy-study/tg128-t2.png">View full size</a></p></figure>

## Essential readings

- [TG 64 Permanent prostate seed implants](https://www.aapm.org/pubs/reports/detail.asp?docid=67)
- [TG 128 (QA for prostate brachy ultrasound)](https://aapm.org/pubs/reports/detail.asp?docid=117)
- [ABS consensus guidelines for HDR prostate brachy](https://cancer.ucsf.edu/node/64981)
- [ABS consensus guidelines for transrectal ultrasound-guided permanent prostate brachy.](https://doi.org/10.1016/j.brachy.2011.07.005)

## Additional readings

- Khan Ch 24
- NRC Fact Sheet: Failed Prostate LDR Procedures

## Practicum

- US Lab with Brook

- Meet with UFHPTI physicists who have done prostate LDR (Prostate HDR should be covered at Gainesville)

## Radiation safety summary

- Review ultrasound geometry and needle-grid alignment before relying on image-guided placement.

## Detailed topic resources

- [Prostate Brachy](../5.7.%20Prostate%20Brachy/index.md)
- [Ultrasound QA](../5.8.%20Ultrasound%20QA/index.md)

## Study resources

- [🧠 Brachytherapy flashcards on Quizlet](https://quizlet.com/1239115656/05-brachytherapy-flash-cards/?i=3ekvu6&x=1jqt)

### Penn seminar discussion

Compare two postimplant scans acquired at different times. Explain how edema can change the prostate contour and the interpretation of a dose–volume metric.

Emily Hubley, MPHY 606, *Brachytherapy Dose Calculation 2*, class 9, slides 33–35 (2023).

## Questions for understanding

[Practice this chapter with answers and sources](../Flashcards/index.md#5.4-questions)

<details markdown="1">
<summary>Which ultrasound measurements matter most for reliable needle localization?</summary>

In the ultrasound lab, relate a phantom measurement to the clinical error it detects. Check scale, resolution, depth of visualization and grid alignment against the TG-128 test and the local baseline.

</details>
