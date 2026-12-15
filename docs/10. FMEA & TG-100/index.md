# FMEA and TG-100

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">Where can the treatment process fail?</a></li>
<li><a href="#comparison">Choosing the analysis</a></li>
<li><a href="#map-the-treatment-process">Process map and fault tree</a></li>
<li><a href="#score-failure-modes">Worked FMEA</a></li>
<li><a href="#select-and-reassess-safeguards">Reassessment</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-10-1.ris">Download reference library (.ris)</a>

- [AAPM TG-100 · risk analysis in radiotherapy](https://doi.org/10.1118/1.4947547)

## Recommended Readings { #3-additional-readings }

- [RO-ILS · case studies and education](https://www.astro.org/practice-support/quality-and-safety/ro-ils)
- [FMEA implementation guide](/assets/brachy-readings/week-8-tg100-2-fmea-guide.pdf)
- [TG-100 full report](/assets/brachy-readings/week-8-tg-100-risk-analysis-methods.pdf)

## Suggested Practicum { #practicum }

Map one local handoff. Ask two team members to score the same failure independently and record why they disagree before choosing a control.

## Where can the treatment process fail? { #1-topic }

Map a specific workflow with the people who perform each step. For a plan revision, identify the approved plan, export, record-and-verify selection, independent review and delivery. A failure mode is selection of a superseded plan. A cause could be two active versions. The effect could be delivery of the wrong distribution.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>Rate severity, occurrence and difficulty of detection using defined local scales. A score of S = 9, O = 2 and D = 5 gives RPN = 90. A second failure with S = 5, O = 6 and D = 3 also scores 90. Review both the individual ratings and the product so that rare catastrophic effects remain visible.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>Reading a fault tree</strong> <small><a href="https://doi.org/10.1118/1.4947547">AAPM TG-100, Figure 1, PDF p. 9</a>.</small> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/brachy-study/tg100-fig1.png" aria-label="Enlarge Reading a fault tree"><img loading="lazy" src="/assets/brachy-study/tg100-fig1.png" alt="Reading a fault tree"></a></figure>

## Choosing the analysis { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">FMEA</th><td>Start with a process step and ask how it might fail. Follow the possible effects forward.</td></tr><tr><th scope="row">Fault tree</th><td>Start with an unwanted outcome and work backward through the combinations of events that could cause it.</td></tr></tbody></table>

## Process map and fault tree { #map-the-treatment-process }

**Prescription → planning → approval → export → selection → verification → delivery**

At each handoff identify the owner, expected information and evidence of completion. Start a fault tree with the unwanted outcome. An OR gate represents alternative paths. An AND gate requires every input. For example, a superseded plan must be available **and** selected **and** escape verification to reach the patient. Two checks that read the same incorrect record can fail together.

## Worked FMEA { #score-failure-modes }

<table><thead><tr><th>Mode</th><th>S × O × D</th><th>Control</th><th>Residual example</th></tr></thead><tbody><tr><td>Superseded plan selected</td><td>9 × 2 × 5 = 90</td><td>Retire obsolete versions and verify the active UID</td><td>9 × 1 × 2 = 18</td></tr><tr><td>Imaging instructions omitted</td><td>5 × 6 × 3 = 90</td><td>Require review before approval</td><td>5 × 2 × 2 = 20</td></tr></tbody></table>

Scores illustrate the method. Use local evidence and team consensus. Higher D means a greater chance of escaping detection.

## Reassessment { #select-and-reassess-safeguards }

Test both the normal and exception paths, such as an urgent replan. Record the reviewer, software version, results and response to a failed test. Review near misses after implementation to check the assumed reduction in risk.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>How would you test whether a new control works?</summary><p>In a test environment try to select a superseded plan. Verify that the workflow prevents use or flags the mismatch before delivery. Assign an owner, audit exceptions and reassess occurrence and detectability. Keep severity unchanged unless the possible consequence itself changes.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 94](/12.%20ABR%20Part%203%20Question%20Bank/#slide-94) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

TG-100 implementation guide · FMEA exercise and local process mapping

<ol class="chapter-references-list">
<li id="source-1"><a href="https://doi.org/10.1118/1.4947547">AAPM TG-100, Figure 1, PDF p. 9</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>What non-dose functions need TPS testing?</summary><p>Test patient orientation, contour transfer, registration, geometric tools, couch coordinates, plan approval, export and record-and-verify interpretation with known cases.</p></details>
