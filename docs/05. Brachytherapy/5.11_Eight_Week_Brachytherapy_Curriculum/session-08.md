# 5.8 HDR shielding, program safeguards, FMEA and brachytherapy plan checks

<link rel="stylesheet" href="/assets/brachy-study/textbook.css">

<link rel="stylesheet" href="/assets/report-panel/report-panel.css?v=6">
<button type="button" data-report-panel aria-haspopup="dialog" aria-controls="private-report-panel">Ask Birdie, the AI assistant</button>
<script type="module" src="/assets/report-panel/report-panel.js?v=7"></script>

Week of 02/01/27 · Mentors: Perry Johnson and Brook Byrd

<section class="rotation-notes"><h2>Risk analysis</h2><div class="notes-spread"><table><thead><tr><th scope="col">FMEA factor</th><th scope="col">Question to ask</th></tr></thead><tbody><tr><th scope="row">Occurrence</th><td>How often might the failure happen?</td></tr><tr><th scope="row">Severity</th><td>What would the consequence be if the failure reached the patient?</td></tr><tr><th scope="row">Detectability</th><td>How likely is the failure to escape the existing checks?</td></tr></tbody></table><figure class="chapter-figure"><a href="/assets/brachy-study/r5-slide-124.png" aria-label="Enlarge Ranking failure modes"><img loading="lazy" src="/assets/brachy-study/r5-slide-124.png" alt="Ranking failure modes"></a><figcaption><strong>Ranking failure modes.</strong> Compare the occurrence, severity and detectability scales. Huq et al., TG-100, Table II, p. 4222. <small>Brook Byrd, R5 Reading Notes, slide 124.</small></figcaption></figure></div></section>

[Study notes](#study-notes) · [Readings](#essential-readings) · [Practicum](#practicum) · [Questions](../Flashcards/index.md#5.8-questions) · [Flashcards](../Flashcards/index.md#5.8-cards)

## Study notes

### HDR Shielding

State workload, source position, distance, occupancy, barrier material and design goal for each occupied location in the assigned problems.

<details markdown="1">
<summary>Detailed study notes</summary>

- Shielding design starts with the room layout, source travel range, workload, treatment time, occupancy, distance to occupied locations, neighboring area classification, and the applicable dose-design goals.

- Unlike a fixed radiotherapy beam, an HDR source may travel through a variety of dwell positions, so the design must evaluate the credible positions and directions that could send radiation toward each barrier.

- Include primary radiation, leakage, scatter, penetrations, and the source’s decay over the workload period.

- Barrier transmission and material data should follow the selected shielding methodology and current report.

- A simplified inverse-square relationship helps explain why distance matters: unshielded dose rate falls approximately as 1/r² for a point source in free space.

- Barrier attenuation then reduces transmission according to the material and beam quality.

- This relation is not a room-design calculation by itself.

- Use NCRP shielding methodology and a qualified shielding designer; verify the completed installation with a radiation survey and document assumptions and occupancy.

</details>

Read alongside [NCRP Report 151](https://ncrponline.org/wp-content/themes/ncrp/PDFs/Rept_151_Press_Release.pdf) · [10 CFR Part 20](https://www.ecfr.gov/current/title-10/chapter-I/part-20)

### Safety considerations and safeguards for starting an HDR program.

Trace normal and interrupted treatments through access controls, source monitoring, surveys and the local emergency procedure. Identify who checks each safeguard before the program starts.



### FMEA, Brachytherapy events and program safety

Score severity, occurrence and detectability for each of two workflow failures. Calculate RPN as their product and explain which control changes which score.

<details markdown="1">
<summary>Detailed study notes</summary>

- AAPM TG-100 frames quality management around the actual clinical process.

- Start with a process map; list failure modes at each step; identify causes and effects; review existing controls; and prioritize additional actions by risk.

- A traditional risk priority number combines occurrence, severity, and detectability, but the number is a discussion aid rather than a substitute for clinical judgment.

- A low-frequency catastrophic failure can still deserve strong controls.

- Useful HDR failure-mode examples include wrong patient or treatment site, incorrect applicator or source channel, stale source strength, inaccurate reconstruction, mismatched plan-to-console transfer, incomplete source retraction, and failure to recognize a radiation monitor alarm.

- For each, ask: where could the failure begin, which independent check can detect it, and what system change would prevent recurrence?

- Near misses and good catches should be reviewed for process learning, not simply assigned blame.

- Regulatory reporting is separate from internal quality improvement and must be evaluated under current requirements.

</details>

<figure class="chapter-figure"><a href="/assets/brachy-study/tg100-fig1.png" aria-label="Enlarge Reading a fault tree"><img loading="lazy" src="/assets/brachy-study/tg100-fig1.png" alt="Reading a fault tree"></a><figcaption><strong>Reading a fault tree.</strong> Follow the inputs through their quality checks to see how failures can reach the process output. <small><a href="https://doi.org/10.1118/1.4947547">AAPM TG-100, Figure 1, PDF p. 9</a>.</small></figcaption></figure>

Read alongside [AAPM TG-100, Risk Analysis Methods for Radiation Therapy Quality Management](https://www.aapm.org/pubs/reports/detail.asp?docid=156)

### FMEA-derived Brachy planning second check list.

For each failure mode, specify an independent input, a check, the point in the workflow and the action if the check fails. Examples include reconstructing the channel map from the insertion record and reconciling treatment parameters with the written directive.



## Essential readings

- Powerpoint: McGill HDR Shielding_2_final
- [TG 100](https://www.aapm.org/pubs/reports/detail.asp?docid=156)
- Brachytherapy events powerpoint
- Brachy events – Fact sheet from US NRC

## Additional readings

- McGinley Shielding Techniques for Rad Onc Facilities (Ch8)
- [NCRP 151](https://ncrponline.org/wp-content/themes/ncrp/PDFs/Rept_151_Press_Release.pdf)
- NCRP 49
- TG-275 Brachy Chart Checks (Perry wrote this!)

## Practicum

- Complete the problems listed in “Brachy Shielding Problems” powerpoint.

- Think of 2 possible failure modes in our clinical HDR workflow. Assign each an RPN score. Are there any checks we currently have and should do to reduce the occurrence or increase the detectability of these failure modes?

## Radiation safety summary

- Connect each safeguard to a failure mode and an independent check. Record the assumptions supporting the shielding design and survey.

## Detailed topic resources

- [Radiation Safety](../5.10.%20Radiation%20Safety/index.md)

## Study resources

- [🧠 Brachytherapy flashcards on Quizlet](https://quizlet.com/1239115656/05-brachytherapy-flash-cards/?i=3ekvu6&x=1jqt)

### Penn seminar discussion

Place patient identification, independent plan review and the post-treatment survey on a timeline. Name a different failure that each check can detect.

Emily Hubley, MPHY 606, *Brachytherapy Dose Calculation 2*, class 9, slides 12–13 (2023).

## Questions for understanding

[Practice this chapter with answers and sources](../Flashcards/index.md#5.8-questions)

<details markdown="1">
<summary>How would you turn a high-risk failure mode into an independent plan check?</summary>

For each failure mode, specify an independent input, a check, the point in the workflow and the action if the check fails. Examples include reconstructing the channel map from the insertion record and reconciling treatment parameters with the written directive.

</details>
