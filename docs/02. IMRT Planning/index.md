# IMRT Planning study guide

<link rel="stylesheet" href="/assets/rotation-study.css">
<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">

Follow a case from simulation through inverse planning and dose review. Keep the planning CT, prescription, final dose and delivery constraints together as you work through the examples.

[Chapters](#topics) · [Mock oral exam](#exam-review) · [ABR Part 3 Question Bank](/12.%20ABR%20Part%203%20Question%20Bank/)

## Chapters { #topics }

<ol class="brachy-topics">
<li><a href="2.1%20Planning%20Basics/"><span class="chapter-number">2.1</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-120.webp" alt="" loading="lazy"><span>Planning basics<small>Which scan owns the coordinates?</small></span></a></li>
<li><a href="2.2%20Objective%20Functions/"><span class="chapter-number">2.2</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-125.webp" alt="" loading="lazy"><span>Objective functions<small>How does a clinical goal become a cost?</small></span></a></li>
<li><a href="2.3%20How%20VMAT%20works/"><span class="chapter-number">2.3</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-121.webp" alt="" loading="lazy"><span>VMAT delivery<small>Can the machine deliver the planned fluence?</small></span></a></li>
<li><a href="2.4%20Dose%20Calculation%20Algorithms/"><span class="chapter-number">2.4</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-118.webp" alt="" loading="lazy"><span>Dose calculation algorithms<small>What does a density correction miss?</small></span></a></li>
<li><a href="2.5%20MLCs/"><span class="chapter-number">2.5</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-200.webp" alt="" loading="lazy"><span>Multileaf collimators<small>How does a leaf become a dosimetric edge?</small></span></a></li>
<li><a href="2.6%20Dose%20Constraints/"><span class="chapter-number">2.6</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-125.webp" alt="" loading="lazy"><span>Dose constraints<small>What does each DVH number mean?</small></span></a></li>
<li><a href="2.7%20SBRT%20Planning/"><span class="chapter-number">2.7</span><img class="chapter-thumb" src="/assets/chapter-figures/figure-123.webp" alt="" loading="lazy"><span>SBRT planning<small>Where does the dose fall outside the target?</small></span></a></li>
<li><a href="2.8%20Relevant%20RTOGs/"><span class="chapter-number">2.8</span><span>Reading RTOG and NRG protocols<small>Which version governs the review?</small></span></a></li>
<li><a href="ICRU%2050-62/"><span class="chapter-number">2.9</span><span>Standardization and ICRU volumes<small>What information belongs in a structure name?</small></span></a></li>
</ol>

## Mock oral exam { #exam-review }

Pick a case. State your assumptions, describe the check and explain which result would change your decision. Open the question to compare your reasoning.

<details class="rotation-notes"><summary>2.1 · Two plans have the same PTV D95. What breaks the tie?</summary><p>Locate the coldest 5% in three planes. A cold region in an expansion into air differs from one through gross disease. Compare high dose outside the target, organ endpoints, setup sensitivity and delivery complexity before presenting the trade-off.</p></details>

<details class="rotation-notes"><summary>2.2 · Why did increasing an organ weight reduce target coverage?</summary><p>Inspect target–organ overlap and competing objectives. The optimizer may have traded the same voxels between terms. Map the affected voxels and review clinical priorities before accepting that trade. Recheck the final sequenced dose.</p></details>

<details class="rotation-notes"><summary>2.3 · Why might two arcs outperform one?</summary><p>A second pass permits different leaf positions at similar angles, especially around concave targets. Compare dose improvement with extra modulation and delivery time. Verify the resulting motion with dynamic tests and patient-specific QA.</p></details>

<details class="rotation-notes"><summary>2.4 · A small target sits just beyond lung. How would you test the calculation?</summary><p>Measure a uniform reference field and repeat with a lung-equivalent slab. Compare central depth dose and lateral profiles near both boundaries. Repeat on a finer grid to separate numerical sampling from the underlying transport model.</p></details>

<details class="rotation-notes"><summary>2.5 · A picket fence passes while narrow sliding gaps disagree with calculation. Why?</summary><p>Static alignment and dynamic dosimetry test different behavior. Compare integrated readings across several gap widths, directions and speeds. Verify closed-leaf transmission and tip modeling before adjusting any model parameter.</p></details>

<details class="rotation-notes"><summary>2.6 · Can a conventional constraint be used for five fractions?</summary><p>Check the actual fractionation, organ definition, endpoint and prior treatment. Use the applicable protocol. A biologic conversion requires assumptions about tissue response and cannot establish a new clinical limit by itself.</p></details>

<details class="rotation-notes"><summary>2.7 · What if R50% improves but bowel dose worsens?</summary><p>A global gradient can improve while dose is redirected toward a critical structure. Trace the relevant isodoses across the bowel wall and reconsider beam paths and priorities using the specific protocol and motion envelope.</p></details>

<details class="rotation-notes"><summary>2.8 · The target lies between rows of a volume-based table. What now?</summary><p>Read the table footnotes for the specific interpolation rule. Record the bounding rows and method if interpolation is allowed. If unspecified, seek protocol clarification and document the resolution.</p></details>

<details class="rotation-notes"><summary>2.9 · A script reports a favorable cord dose after import. How do you validate it?</summary><p>Confirm the exact structure identifier, contour extent, units and sampling. Compare an independently queried DVH with the source. Test the script with a missing structure and a similarly named PRV to verify it flags ambiguity.</p></details>

## Study Resources { #study-resources }

R2 Advanced Planning Notes · inverse planning, heterogeneity corrections and IMRT commissioning

[Practice the Master Question Bank](/12.%20ABR%20Part%203%20Question%20Bank/) · [Review Part 2 questions](/01.%20Therapy%20Physics%20Basics/Question%20Bank/)
