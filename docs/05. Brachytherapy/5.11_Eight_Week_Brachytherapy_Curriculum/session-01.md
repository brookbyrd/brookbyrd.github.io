# 5.1 Remote afterloaders, daily QA and vaginal cylinders

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

Week of 12/14/26 · Mentors: Mo Saki and Brook Byrd

<section class="rotation-notes"><h2>Cylinder geometry</h2><div class="notes-spread"><table><thead><tr><th scope="col">Term</th><th scope="col">What it describes</th></tr></thead><tbody><tr><th scope="row">Cylinder diameter</th><td>Applicator size and its contact with the vaginal wall.</td></tr><tr><th scope="row">Active length</th><td>Span of the programmed dwell positions along the source channel.</td></tr><tr><th scope="row">Prescription depth</th><td>Distance from the reference surface at which the prescribed dose is specified.</td></tr></tbody></table><figure class="chapter-figure"><a href="/assets/brachy-study/r5-slide-24.png" aria-label="Enlarge Cylinder reference points"><img loading="lazy" src="/assets/brachy-study/r5-slide-24.png" alt="Cylinder reference points"></a><figcaption><strong>Cylinder reference points.</strong> Trace the central source channel, then locate the points at the tip and along the cylinder wall. <small>Brook Byrd, R5 Reading Notes, slide 24.</small></figcaption></figure></div></section>

[Study notes](#study-notes) · [Readings](#essential-readings) · [Practicum](#practicum) · [Questions](../Flashcards/index.md#5.1-questions) · [Flashcards](../Flashcards/index.md#5.1-cards)

## Study notes

### Remote afterloaders

Follow the source from its shielded safe through the drive assembly, transfer tube and applicator to each programmed dwell position.

<details markdown="1">
<summary>Detailed study notes</summary>

- Anatomy of an afterloader

- HDR brachytherapy places a high-activity sealed source near or within the target for a controlled dwell time.

- In a remote afterloader, the source remains shielded in the unit until a treatment command sends it through a transfer tube into a planned channel.

- The source advances through programmed dwell positions; dose at each position is proportional to source strength and dwell time, modified by source geometry and attenuation/scatter in the patient and applicator.

- After the final dwell, the source retracts into the shielded safe.

- A useful mental model is a chain of linked records and physical components: patient identity and written directive → applicator and channel map → image set and contours → plan and dwell positions → transfer tubes and afterloader channels → delivery record → post-treatment survey and documentation.

- A mismatch anywhere in that chain can cause a wrong-site, wrong-channel, or wrong-dose event.

- For Ir-192, the half-life is about 73.8 days, so source strength decreases continuously.

- The source date and expected activity must agree across the certificate, treatment-planning system, console, and treatment record.

- Clinical source exchange schedules and strength entries are unit-specific.

</details>

<figure class="chapter-figure"><a href="/assets/brachy-study/tg59-fig2.png" aria-label="Enlarge HDR procedure flow"><img loading="lazy" src="/assets/brachy-study/tg59-fig2.png" alt="HDR procedure flow"></a><figcaption><strong>HDR procedure flow.</strong> TG-59 shows how imaging, planning and independent checks fit into one staffing model. <small><a href="https://www.aapm.org/pubs/reports/detail.asp?docid=60">AAPM TG-59, Figure 2, PDF p. 8</a>.</small></figcaption></figure>

Read alongside [AAPM MPPG 13.a Part A (2023)](https://doi.org/10.1002/acm2.13829) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

### Daily QA

For each TG-59 or MPPG check, record the observable result, the locally approved tolerance and the action taken for a failed check. Separate treatment-day tests from checks after a source change.

<details markdown="1">
<summary>Detailed study notes</summary>

- Tests and tolerances

- Daily QA is a risk-control layer before the first treatment.

- The local checklist should verify the correct source and source date, displayed activity or decay information, timer performance, source-position accuracy, channel identification, transfer-tube integrity, applicator compatibility, door and console interlocks, emergency stop/retract functions, audiovisual communication, and radiation monitor operation.

- Each test has a defined method, frequency, acceptance criterion, and record in the local procedure.

- Do not substitute a remembered tolerance for the current procedure or the current AAPM practice guideline.

- A failed check is a stop condition.

- Secure the room and notify the supervising physicist or RSO according to procedure.

- For a suspected failure to retract, use the facility’s written emergency procedure: protect staff and patient, call for assistance, use a survey meter from the prescribed location, and follow the approved recovery steps.

- Never improvise source handling.

- A source should be handled only by trained authorized personnel using the specified emergency tools and method.

</details>

Read alongside [AAPM MPPG 13.a Part B (2025)](https://doi.org/10.1002/acm2.70118) · [AAPM TG-59, HDR Brachytherapy Treatment Delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)

<figure class="source-table"><figcaption><strong>Afterloader QA</strong><br>Use the frequency column to distinguish daily tests from source-exchange and after-service checks.</figcaption><a href="/assets/brachy-study/mppg13a-t4.png" aria-label="Open full-size AAPM MPPG 13.a, HDR brachytherapy, Part A (2023), Table 4"><img loading="lazy" src="/assets/brachy-study/mppg13a-t4.png" alt="Afterloader QA, Table 4 from AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)"></a><p>Richardson et al. <a href="https://doi.org/10.1002/acm2.13829">AAPM MPPG 13.a, HDR brachytherapy, Part A (2023)</a>, Table 4, p. 10. <a href="/assets/brachy-study/mppg13a-t4.png">View full size</a></p></figure>

### Vaginal cylinders

Compare prescription depth, cylinder diameter, treatment length and contact on the two library plans.

<details markdown="1">
<summary>Detailed study notes</summary>

- Anatomy and clinical background

- Template-based planning and manual planning

- Dose fractionations and prescription points

- A vaginal cylinder is most often used to treat the vaginal cuff or a superficial vaginal target.

- Cylinder diameter and seating are chosen to obtain stable, close contact without unacceptable discomfort or trauma.

- The treatment length, active length, prescription depth, and source path must be distinguished: the active source positions are the dwell region, while the clinical treatment length describes the intended treated segment.

- A common planning concept is to prescribe at a defined depth from the applicator surface, but the exact depth and fractionation are diagnosis- and protocol-specific.

- Planning checks include cylinder model and diameter, channel orientation, distal end and active length, applicator reconstruction, dwell positions and times, prescription point or surface, target coverage, bladder/rectum dose, prior radiation, and any gap or air pocket that could alter geometry.

- Compare the written directive, image set, applicator record, plan, and treatment console before delivery.

- Template plans are useful starting points; they must be checked against the actual applicator and patient anatomy.

</details>

Read alongside [ABS GYN consensus statements](https://www.americanbrachytherapy.org/learning-resources/consensus-statements/gyn/) · [AAPM TG-43U1 brachytherapy dosimetry](https://www.aapm.org/pubs/reports/detail.asp?docid=85)

## Essential readings

- [TG 59 – HDR treatment delivery](https://www.aapm.org/pubs/reports/detail.asp?docid=60)
- MPPG 13.a Parts A/B · [Part A](https://www.aapm.org/pubs/mppg/detail.asp?docid=266) · [Part B](https://www.aapm.org/pubs/mppg/detail.asp?docid=304)
- Khan 5e, Ch. 15.8; Ch. 23.1–23.2 A/B
- [ABS Guidelines Adjuvant Vaginal Cuff Brachytherapy after Hysterectomy](https://www.sciencedirect.com/science/article/pii/S1538472111003874)

## Additional readings

- [Compendium of fractionation choices for gynecologic HDR brachytherapy-An ABS Task Group Report.](https://www.sciencedirect.com/science/article/abs/pii/S1538472118306305)
- [PORTEC-2: Nout et al., Lancet 2010; 375:816–823 (vaginal brachytherapy versus pelvic EBRT)](https://pubmed.ncbi.nlm.nih.gov/20206777/)

## Practicum

- Plan 1-2 library vaginal cylinder cases.

- Compare TG-59/MPPG 13a Daily QA procedures with our daily QA.

## Radiation safety summary

- Check applicator identity, channel connection, source retraction and the required post-treatment survey.

## Detailed topic resources

- [Radiation Units](../5.0.%20Radiation%20Units/index.md)
- [Brachy QA](../5.2.%20Brachy%20QA/index.md)
- [Vaginal Cylinder](../5.4.%20Vaginal%20Cylinder/index.md)

## Study resources

- [🧠 Brachytherapy flashcards on Quizlet](https://quizlet.com/1239115656/05-brachytherapy-flash-cards/?i=3ekvu6&x=1jqt)

### Penn seminar discussion

If two fractions have the same prescription, what evidence tells you the applicator is in the same position? Explain what an independent dose calculation checks and what requires a new placement assessment.

Emily Hubley, MPHY 606, *Brachytherapy Dose Calculation 1*, class 8, slides 42–44 (2023).

## Questions for understanding

[Practice this chapter with answers and sources](../Flashcards/index.md#5.1-questions)

<details markdown="1">
<summary>Which daily check would help identify a source-path problem, and how would you document the result?</summary>

For each TG-59 or MPPG check, record the observable result, the locally approved tolerance and the action taken for a failed check. Separate treatment-day tests from checks after a source change.

</details>
