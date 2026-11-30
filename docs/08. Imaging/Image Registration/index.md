# 8.8 Imaging Metrics and Registration

## 1. Topic

- **Imaging metrics.** Contrast describes signal separation, resolution describes spatial detail, MTF describes transfer of contrast by spatial frequency, and DQE describes preservation of signal-to-noise performance.
- **Rigid and deformable registration.** A rigid transform uses translations and rotations. A deformable mapping allows local changes. Similarity metrics and constraints determine which transformations are favored.
- **Validation.** Check landmarks, target-region alignment, and deformation plausibility. Commission with known transformations and use evaluation criteria matched to the intended task.

## 2. Essential Readings

- [AAPM TG-132 — Image registration](https://www.aapm.org/pubs/reports/detail.asp?docid=164)

## 3. Additional Readings

- [AAPM TG-179 — CT-based image guidance QA](https://www.aapm.org/pubs/reports/detail.asp?docid=136)

## 4. Practice

- Estimate an MTF from a teaching edge profile. Perform a CT–MR or CT–PET fusion and compare landmarks used by the optimizer with landmarks near the target.

## 5. Study Resources

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. Questions for Understanding

<details>
<summary>Why can a high similarity score fail to detect a clinically meaningful mismatch?</summary>
<p>A global score can be dominated by anatomy outside the target region.</p>
</details>
