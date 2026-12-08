# 2.2 Objective Functions

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#1-topic">1. Objective Functions</a></li>
<li><a href="#concept-1">1.1 Inverse planning</a></li>
<li><a href="#concept-2">1.2 Weights and priorities</a></li>
<li><a href="#concept-3">1.3 Trade-off diagnosis</a></li>
<li><a href="#source-figure">1.4 Cumulative dose–volume histograms</a></li>
<li><a href="#2-essential-readings">2. Required Readings</a></li>
<li><a href="#3-additional-readings">3. Recommended Readings</a></li>
<li><a href="#4-practice">4. Suggested Practicum:</a></li>
<li><a href="#5-study-resources">5. Study Resources</a></li>
<li><a href="#6-questions-for-understanding">6. ABR-style practice questions</a></li>
</ol>

## 1. Objective Functions { #1-topic }

### 1.1 Inverse planning { #concept-1 }

Set dose or volume goals, then solve for beam intensities or deliverable control points that reduce the cost function.

### 1.2 Weights and priorities { #concept-2 }

A penalty changes the optimizer’s preference when goals conflict. Clinical evaluation still requires checking the final calculated plan against the applicable objectives.

### 1.3 Trade-off diagnosis { #concept-3 }

Inspect where coverage was lost and whether the competing organ overlaps the target. Reassess geometry or the relationship between goals before increasing weights.

<figure id="source-figure" class="chapter-figure"><figcaption><strong>1.4 Cumulative dose–volume histograms</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=298">IAEA, Radiation Oncology Physics, FIG. 7.27, PDF p. 298</a></figcaption><a href="/assets/chapter-figures/figure-125.webp"><img src="/assets/chapter-figures/figure-125.webp" loading="lazy" alt="Cumulative dose–volume histograms"></a></figure>

## 2. Required Readings { #2-essential-readings }

- [AAPM TG-119 — IMRT commissioning](https://www.aapm.org/pubs/reports/detail.asp?docid=112)

## 3. Recommended Readings { #3-additional-readings }

- [AAPM TG-120 — IMRT dosimetry tools](https://www.aapm.org/pubs/reports/detail.asp?docid=113)

## 4. Suggested Practicum: { #4-practice }

- Run a paired phantom optimization with one priority changed. Compare the change in overlap-region dose and the rest of the target.

## 5. Study Resources { #5-study-resources }

- [Flashcards](/01.%20Therapy%20Physics%20Basics/Flashcards/)
- [ABR Part 2 Question Bank](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)

## 6. ABR-style practice questions { #6-questions-for-understanding }

<details>
<summary>Can increasing one objective weight make another metric worse?</summary>
<p>Yes. The optimizer may gain more by improving the newly weighted objective than it loses from worsening a competing one.</p>
</details>

<details><summary>What quantities does the inverse planner vary to reduce its cost function?</summary><p>Set dose or volume goals, then solve for beam intensities or deliverable control points that reduce the cost function.</p></details>

<details><summary>An optimizer meets a higher-priority goal. What still needs evaluation on the final plan?</summary><p>A penalty changes the optimizer’s preference when goals conflict. Clinical evaluation still requires checking the final calculated plan against the applicable objectives.</p></details>
