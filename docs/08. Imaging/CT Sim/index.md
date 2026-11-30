# 8.1 Computed Tomography Simulation

## 1. Topic

- **Image formation.** CT reconstructs spatial attenuation from many projections. Filtered back projection applies a frequency filter to compensate for blurring. Iterative reconstruction updates an image estimate using the measured data and a model.
- **Simulation QA.** Evaluate geometric accuracy, lasers and couch, CT-number accuracy, uniformity, noise, and resolution. Validate the full chain through image export and the treatment planning system.
- **Phantoms and motion.** Use tissue-equivalent inserts to support density calibration and a moving phantom to test 4D sorting and motion characterization. Review individual phases for duplication or gaps before relying on a projection image.

## 2. Essential Readings

- [AAPM TG-66 — CT simulation QA](https://www.aapm.org/pubs/reports/detail.asp?docid=83)

## 3. Additional Readings

- [AAPM TG-233 — CT performance evaluation](https://www.aapm.org/pubs/reports/detail.asp?docid=186)
- [AAPM TG-76 — Respiratory motion management](https://www.aapm.org/pubs/reports/detail.asp?docid=92)
- [AAPM TG-324 — Respiratory motion management survey](https://www.aapm.org/pubs/reports/detail.asp?docid=233)
- [AAPM MPPG 91.b / TG-324 — Respiratory motion management](https://doi.org/10.1002/mp.70677)

## 4. Practice

- Generate a DRR from a teaching CT and compare it with a portal image. On a phantom scan, measure uniformity and CT numbers and report the difference from baseline.

## 5. Study Resources

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. Questions for Understanding

<details>
<summary>Why do you need both image-quality and geometric checks for a CT simulator?</summary>
<p>A sharp, low-noise image can still locate anatomy incorrectly or transfer an incorrect patient origin.</p>
</details>
