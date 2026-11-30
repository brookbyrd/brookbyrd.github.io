# 2.2 Objective Functions

## 1. Topic

- **Inverse planning.** Set dose or volume goals, then solve for beam intensities or deliverable control points that reduce the cost function.
- **Weights and priorities.** A penalty changes the optimizer’s preference when goals conflict. Clinical evaluation still requires checking the final calculated plan against the applicable objectives.
- **Trade-off diagnosis.** Inspect where coverage was lost and whether the competing organ overlaps the target. Reassess geometry or the relationship between goals before increasing weights.

## 2. Essential Readings

- [AAPM TG-119 — IMRT commissioning](https://www.aapm.org/pubs/reports/detail.asp?docid=112)

## 3. Additional Readings

- [AAPM TG-120 — IMRT dosimetry tools](https://www.aapm.org/pubs/reports/detail.asp?docid=113)

## 4. Practice

- Run a paired phantom optimization with one priority changed. Compare the change in overlap-region dose and the rest of the target.

## 5. Study Resources

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. Questions for Understanding

<details>
<summary>Can increasing one objective weight make another metric worse?</summary>
<p>Yes. The optimizer may gain more by improving the newly weighted objective than it loses from worsening a competing one.</p>
</details>
