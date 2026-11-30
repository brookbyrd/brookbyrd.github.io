# 8.1 CT Sim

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

- [AAPM TG-111 — CT dosimetry methodology](https://www.aapm.org/pubs/reports/detail.asp?docid=109)
- [AAPM TG-126 — PET/CT acceptance and QA](https://www.aapm.org/pubs/reports/detail.asp?docid=193)
- [AAPM TG-198 — Implementation of accelerator QA](https://www.aapm.org/pubs/reports/detail.asp?docid=215)

## 4. Practice

- Generate a DRR from a teaching CT and compare it with a portal image. On a phantom scan, measure uniformity and CT numbers and report the difference from baseline.

## 5. Study Resources

### 🧠 Flashcards { #flashcards }

<details>
<summary>What does a CT number describe?</summary>
<p>A voxel’s reconstructed X-ray attenuation relative to water, on the Hounsfield scale.</p>
</details>

<details>
<summary>Why does filtered back projection use a filter?</summary>
<p>Simple back projection blurs the image. Filtering compensates for that blur while shaping the noise–resolution trade-off.</p>
</details>

<details>
<summary>How does a DRR differ from a portal image?</summary>
<p>A DRR is a synthetic projection calculated from the planning CT. A portal image is acquired with the treatment imaging system.</p>
</details>

<details>
<summary>Why check both the scan and the planning-system import?</summary>
<p>Scanner image quality can pass while patient orientation, geometric coordinates, or transferred data are wrong.</p>
</details>

<details>
<summary>What can irregular breathing do to a 4DCT?</summary>
<p>It can lead to phase-sorting artifacts such as duplicated or missing anatomy. Inspect individual phases as well as derived images.</p>
</details>

## 6. ❓ Questions for Understanding { #6-questions-for-understanding }

<details>
<summary>Why do you need both image-quality and geometric checks for a CT simulator?</summary>
<p>A sharp, low-noise image can still locate anatomy incorrectly or transfer an incorrect patient origin.</p>
</details>
