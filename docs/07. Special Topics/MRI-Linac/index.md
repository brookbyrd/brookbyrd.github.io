# 7.5 MR-linac

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

[Study guide](../index.md) · [Clinical discussion](#practice) · [Practice questions](#practice-questions)

<span id="content-outline"></span>

<ol class="chapter-outline" role="list" style="list-style:none">
<li><a href="#2-essential-readings">Required Readings</a></li>
<li><a href="#3-additional-readings">Recommended Readings</a></li>
<li><a href="#practicum">Suggested Practicum</a></li>
<li><a href="#1-topic">Why do air cavities matter in a magnetic field?</a></li>
<li><a href="#comparison">MR-guided checks</a></li>
<li><a href="#concepts">Key concepts</a></li>
<li><a href="#practice">Clinical discussion</a></li>
<li><a href="#5-study-resources">Study Resources</a></li>
<li><a href="#chapter-citations">References</a></li>
<li><a href="#practice-questions">Practice questions</a></li>
</ol>

## Required Readings { #2-essential-readings }

<a download href="/assets/chapter-references/rotation-7-5.ris">Download reference library (.ris)</a>

- [AAPM TG-351 — MR-guided reference dosimetry · literature search](https://pubmed.ncbi.nlm.nih.gov/?term=MR+guided+reference+dosimetry+TG+351)

## Recommended Readings { #3-additional-readings }

- [AAPM TG-284 — MRI simulation for radiotherapy](https://doi.org/10.1002/mp.14695)

## Suggested Practicum { #practicum }

Identify a tissue–air boundary on MR. Trace its representation on the density image, then inspect dose on both sides.

## Why do air cavities matter in a magnetic field? { #1-topic }

The Lorentz force curves secondary electron trajectories. At tissue–air boundaries some electrons return to tissue and alter local dose. Use a calculation model commissioned for the actual magnetic field, orientation and materials.

<details class="rotation-notes"><summary>Detailed study notes</summary><p>MR signal does not provide CT density directly. Review synthetic CT, bulk assignments or mapped CT for gas, bone, truncation and changing anatomy. Check geometric distortion over the treatment volume and chamber orientation for reference dosimetry.</p></details>

<figure id="source-figure" class="chapter-figure"><figcaption><strong>MR image geometry in treatment planning</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=277">IAEA, Radiation Oncology Physics, FIG. 7.13, PDF p. 277</a> <sup><a href="#source-1" aria-label="Reference 1">[1]</a></sup></figcaption><a href="/assets/chapter-figures/figure-106.webp"><img src="/assets/chapter-figures/figure-106.webp" loading="lazy" alt="MR image geometry in treatment planning"></a></figure>

## MR-guided checks { #comparison }

<table class="comparison"><thead><tr><th scope="col">Concept</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Geometric integrity</th><td>Evaluate spatial distortion and registration at the target and field edges using relevant sequences.</td></tr><tr><th scope="row">Dose integrity</th><td>Verify density mapping, air interfaces, magnetic-field modeling and reference chamber corrections.</td></tr></tbody></table>

## Key concepts { #concepts }

### Magnetic-field effects { #concept-1 }

The Lorentz force changes secondary-electron trajectories. At tissue–air interfaces, electrons can curve back into tissue and change local dose.

### Imaging and delivery { #concept-2 }

Review image geometry, cine tracking where used, adaptive plan transfer, and dose calculation in the magnetic field as a connected workflow.

### Commissioning and safety { #concept-3 }

Validate detector response and orientation in the magnetic field. Include MR screening and checks for all equipment entering the controlled environment.

## Clinical discussion { #practice }

<details class="rotation-notes"><summary>A rectal gas pocket appears after adaptation. Which checks matter?</summary><p>Review the boundary relative to the high-dose gradient, the current density representation and any electron return effect. Verify target localization and follow the local re-evaluation workflow before proceeding.</p></details>

## Study Resources { #5-study-resources }

[Question bank · slide 227](/12.%20ABR%20Part%203%20Question%20Bank/#slide-227) · [ABR Part 2 practice](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

[Compare the key concepts](#comparison) · [Return to the practicum](#practicum)

## References { #chapter-citations }

Special procedures review · TBI and TSET quiz, MR-linac course and Adaptive RT Summer Course notes

<ol class="chapter-references-list">
<li id="source-1"><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=277">IAEA, Radiation Oncology Physics, FIG. 7.13, PDF p. 277</a></li>
</ol>

## Practice questions { #practice-questions }

<details class="rotation-notes"><summary>How do you distinguish common brain MR contrasts?</summary><p>CSF usually appears dark on T1, bright on T2 and suppressed on FLAIR. Compare matched pre- and postcontrast T1 images to identify enhancement. Verify sequence metadata.</p></details>
