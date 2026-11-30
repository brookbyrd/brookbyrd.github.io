# 6.3 Range Uncertainty

## 1. Topic

- **Sources.** CT-to-stopping-power calibration, anatomy changes, and setup changes can shift where protons stop.
- **Robust optimization.** Include selected uncertainty scenarios in the objective calculation. Document how the optimizer combines them.
- **Robust evaluation.** Recompute complete scenario doses. Distinguish a voxelwise worst-case map from the dose distribution of any one physically coherent scenario.

## 2. Essential Readings

- [AAPM TG-224 — Proton machine QA](https://www.aapm.org/pubs/reports/detail.asp?docid=187)

## 3. Additional Readings

- [Research and practice resources in the 06 overview](../index.md)

## 4. Practice

- Compare a nominal DVH with setup and range scenario DVHs on a teaching case. Record which scenario drives the worst coverage.

## 5. Study Resources

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. Questions for Understanding

<details>
<summary>Why can a margin alone miss a range-related failure?</summary>
<p>A geometric expansion does not reproduce a beam-path-dependent shift of the distal falloff.</p>
</details>
