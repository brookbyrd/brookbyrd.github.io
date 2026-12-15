# 12. ABR Part 3 Question Bank

<link rel="stylesheet" href="/assets/brachy-study/textbook.css?v=flip2">
<link rel="stylesheet" href="/assets/oral-practice.css?v=cards1">
<link rel="stylesheet" href="/assets/rotation-study.css">

<div id="oral-controls" hidden>
<div class="filters">
<label>Topic<select id="subject"><option value="">All topics</option><option value="1">Planning fundamentals</option><option value="2">Simulation and verification</option><option value="3">Clinical planning</option><option value="4">Electrons and inverse planning</option><option value="5">Reference dosimetry and protection</option><option value="6">Commissioning and machine QA</option><option value="7">Mock cases and electron dosimetry</option><option value="8">Volumes, algorithms and dose calculations</option><option value="9">QA and imaging</option></select></label>
<label>Search<input type="search" id="terms" placeholder="Topic, keyword or slide"></label>
<button id="reset" type="button">Clear</button>
</div>
<div class="actions">
<button id="previous" type="button">← Previous</button>
<label class="jump"><select id="jump" aria-label="Choose question"></select></label>
<button id="next" type="button">Next →</button>
<button id="random" type="button">Shuffle</button>
</div>
<div id="clock">
<time role="timer" id="remaining">05:00</time>
<span id="timer-status" role="status">Ready</span>
<button type="button" id="start">Start timer</button>
<button type="button" id="restart">Reset timer</button>
<progress id="elapsed" max="300" value="300" aria-label="Time remaining"></progress>
</div>
<output id="oral-count" aria-live="polite"></output>
</div>

<div id="oral-bank">
<section class="oral-card" data-topic="1" id="slide-2">
<small>001 · Planning fundamentals · Slide 2</small>
<h3>How do the depth-dose curves for 6 and 15 MeV electrons differ?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-0.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 2. How do the depth-dose curves for 6 and 15 MeV electrons differ?" src="/assets/oral-figures/graphic-0.webp"><span>Slide 2 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Sketch surface dose, maximum, distal falloff and the photon tail. Higher energy generally increases surface dose and extends the range. Verify the actual R90 in the measured field, especially over a curved nose.</p></details>
<a class="permalink" href="#slide-2" aria-label="Link to question 1">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-3">
<small>002 · Planning fundamentals · Slides 3–4</small>
<h3>What changes when an electron field crosses the cheek toward an internal shield?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-2.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 3. What changes when an electron field crosses the cheek toward an internal shield?" src="/assets/oral-figures/graphic-2.webp"><span>Slide 3 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Include the full target thickness, bolus and obliquity in the beam path. Check distal dose and backscatter from the shield. Verify the low-Z spacer and shield configuration in a representative phantom.</p></details>
<a class="permalink" href="#slide-3" aria-label="Link to question 2">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-5">
<small>003 · Planning fundamentals · Slide 5</small>
<h3>Why can a high-energy photon depth-dose curve dip in lung and rise again in tissue?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-3.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 5. Why can a high-energy photon depth-dose curve dip in lung and rise again in tissue?" src="/assets/oral-figures/graphic-3.webp"><span>Slide 5 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-4.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 5. Why can a high-energy photon depth-dose curve dip in lung and rise again in tissue?" src="/assets/oral-figures/graphic-4.webp"><span>Slide 5 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-5.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 5. Why can a high-energy photon depth-dose curve dip in lung and rise again in tissue?" src="/assets/oral-figures/graphic-5.webp"><span>Slide 5 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Longer electron paths in lung can remove lateral equilibrium. Beyond the interface, secondary electron fluence builds up again. A simple attenuation correction misses this local effect.</p></details>
<a class="permalink" href="#slide-5" aria-label="Link to question 3">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-6">
<small>004 · Planning fundamentals · Slide 6</small>
<h3>How would you separate the contributions to a measured output curve?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-6.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 6. How would you separate the contributions to a measured output curve?" src="/assets/oral-figures/graphic-6.webp"><span>Slide 6 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Measure total scatter in water and head scatter with a suitable in-air miniphantom under consistent geometry. Their normalized ratio estimates phantom scatter.</p></details>
<a class="permalink" href="#slide-6" aria-label="Link to question 4">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-7">
<small>005 · Planning fundamentals · Slides 7–8</small>
<h3>How do you construct an isocentric monitor-unit calculation?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-10.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 7. How do you construct an isocentric monitor-unit calculation?" src="/assets/oral-figures/graphic-10.webp"><span>Slide 7 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Start with calibrated dose per MU at the reference point. Apply output, depth, distance, off-axis and modifier factors consistent with that reference. Divide the field’s prescribed dose by the resulting dose per MU. Avoid counting an output factor twice.</p></details>
<a class="permalink" href="#slide-7" aria-label="Link to question 5">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-9">
<small>006 · Planning fundamentals · Slide 9</small>
<h3>How would you audit a photon field calculation independently?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-13.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 9. How would you audit a photon field calculation independently?" src="/assets/oral-figures/graphic-13.webp"><span>Slide 9 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Reconstruct the depth and field size from geometry, confirm the calibration convention, then compare effective depth and modifiers with the treatment plan before comparing MU.</p></details>
<a class="permalink" href="#slide-9" aria-label="Link to question 6">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-10">
<small>007 · Planning fundamentals · Slide 10</small>
<h3>Why might a diode and a chamber disagree on a photon depth scan?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-14.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 10. Why might a diode and a chamber disagree on a photon depth scan?" src="/assets/oral-figures/graphic-14.webp"><span>Slide 10 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A chamber averages over its volume and requires appropriate effective point placement. A diode has a smaller sensitive region but may respond differently to low-energy scatter. Compare alignment and detector corrections before interpreting the difference.</p></details>
<a class="permalink" href="#slide-10" aria-label="Link to question 7">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-11">
<small>008 · Planning fundamentals · Slide 11</small>
<h3>How would you review paired breast tangents?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-47.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 40. How would you review paired breast tangents?" src="/assets/oral-figures/graphic-47.webp"><span>Related figure · Slide 40 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Inspect posterior borders, flash, breast coverage, lung and heart exposure and high-dose regions. Check the simulation breathing state against the intended delivery and image guidance.</p></details>
<a class="permalink" href="#slide-11" aria-label="Link to question 8">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-13">
<small>009 · Planning fundamentals · Slide 13</small>
<h3>Why does absorbed dose rise near the surface as photon fluence falls?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-16.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 13. Why does absorbed dose rise near the surface as photon fluence falls?" src="/assets/oral-figures/graphic-16.webp"><span>Slide 13 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Secondary electrons generated upstream accumulate through the buildup region. Collision kerma and dose diverge where energy carried into and out of a volume differs.</p></details>
<a class="permalink" href="#slide-13" aria-label="Link to question 9">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-14">
<small>010 · Planning fundamentals · Slide 14</small>
<h3>How does photon energy change a family of PDD curves?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-17.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 14. How does photon energy change a family of PDD curves?" src="/assets/oral-figures/graphic-17.webp"><span>Slide 14 ↗</span></a></div>
<details><summary>Show study answer</summary><p>For fixed geometry, increasing energy generally shifts the maximum deeper and increases relative dose at depth. State where each curve is normalized before comparing them.</p></details>
<a class="permalink" href="#slide-14" aria-label="Link to question 10">Link to question</a>
</section>
<section class="oral-card" data-topic="1" id="slide-15">
<small>011 · Planning fundamentals · Slide 15</small>
<h3>Why does scatter change with field size and depth?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-18.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 15. Why does scatter change with field size and depth?" src="/assets/oral-figures/graphic-18.webp"><span>Slide 15 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A larger irradiated volume contributes more scattered radiation to the point. Compare curves at matched depth, energy and distance to separate geometry from phantom scatter.</p></details>
<a class="permalink" href="#slide-15" aria-label="Link to question 11">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-17">
<small>012 · Simulation and verification · Slide 17</small>
<h3>Why can two CT calibration curves agree near water but diverge in bone?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-19.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 17. Why can two CT calibration curves agree near water but diverge in bone?" src="/assets/oral-figures/graphic-19.webp"><span>Slide 17 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Bone attenuation depends strongly on spectrum. Check kVp, reconstruction, insert composition and the scanner-specific density or stopping-power conversion.</p></details>
<a class="permalink" href="#slide-17" aria-label="Link to question 12">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-18">
<small>013 · Simulation and verification · Slide 18</small>
<h3>What distinguishes a radiotherapy CT simulator from a diagnostic scanner?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-20.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 18. What distinguishes a radiotherapy CT simulator from a diagnostic scanner?" src="/assets/oral-figures/graphic-20.webp"><span>Slide 18 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A flat indexed couch, treatment-position clearance and calibrated localization lasers support reproducible coordinates. Test the full transfer from a scan to the planned isocenter.</p></details>
<a class="permalink" href="#slide-18" aria-label="Link to question 13">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-19">
<small>014 · Simulation and verification · Slide 19</small>
<h3>How do you check an immobilization device before planning?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-21.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 19. How do you check an immobilization device before planning?" src="/assets/oral-figures/graphic-21.webp"><span>Slide 19 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-22.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 19. How do you check an immobilization device before planning?" src="/assets/oral-figures/graphic-22.webp"><span>Slide 19 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Confirm the index, fit, reproducibility and clearance. Include attenuating parts in the scan and calculation when beams cross them.</p></details>
<a class="permalink" href="#slide-19" aria-label="Link to question 14">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-20">
<small>015 · Simulation and verification · Slide 20</small>
<h3>Does changing the CT window change calculated dose?</h3>
<div class="visuals" data-local="23"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Window and level change display. Dose depends on stored values after rescaling and the assigned calibration curve. Check for clipping or extended-range values.</p></details>
<a class="permalink" href="#slide-20" aria-label="Link to question 15">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-21">
<small>016 · Simulation and verification · Slide 21</small>
<h3>How would you evaluate an automated CT–MR registration?</h3>
<div class="visuals" data-local="24"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Choose a region relevant to the target, review landmarks in all three planes and look for distortion or posture changes. A similarity score alone cannot establish local accuracy.</p></details>
<a class="permalink" href="#slide-21" aria-label="Link to question 16">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-22">
<small>017 · Simulation and verification · Slide 22</small>
<h3>How do you investigate a discontinuous diaphragm on a respiratory CT?</h3>
<div class="visuals" data-local="25"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Compare the breathing trace with phase bins and adjacent slices. Check for missing or duplicated anatomy before relying on a motion envelope.</p></details>
<a class="permalink" href="#slide-22" aria-label="Link to question 17">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-23">
<small>018 · Simulation and verification · Slide 23</small>
<h3>How do GTV, CTV, ITV and PTV differ?</h3>
<div class="visuals" data-local="26"><a class="graphic related" href="/assets/oral-figures/graphic-199.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 175. How do GTV, CTV, ITV and PTV differ?" src="/assets/oral-figures/graphic-199.webp"><span>Related figure · Slide 175 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>GTV is visible or demonstrable disease. CTV includes suspected microscopic extent. ITV accounts for internal variation of the CTV. PTV adds a geometric allowance for treatment uncertainties.</p></details>
<a class="permalink" href="#slide-23" aria-label="Link to question 18">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-24">
<small>019 · Simulation and verification · Slide 24</small>
<h3>Why is bone usually easier to see on kV than MV projections?</h3>
<div class="visuals" data-local="27"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>At kV energies photoelectric absorption increases material contrast. MV attenuation in tissue is dominated by Compton interactions and follows electron density more closely.</p></details>
<a class="permalink" href="#slide-24" aria-label="Link to question 19">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-26">
<small>020 · Simulation and verification · Slide 26</small>
<h3>What could a cylindrical detector array miss in arc QA?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-28.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 26. What could a cylindrical detector array miss in arc QA?" src="/assets/oral-figures/graphic-28.webp"><span>Slide 26 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Finite detector spacing can miss narrow peaks or alternating leaf errors. Check setup, angular response and sampling, then investigate a suspect region with higher-resolution dosimetry.</p></details>
<a class="permalink" href="#slide-26" aria-label="Link to question 20">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-27">
<small>021 · Simulation and verification · Slide 27</small>
<h3>Why standardize the delay before reading an OSL dosimeter?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-29.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 27. Why standardize the delay before reading an OSL dosimeter?" src="/assets/oral-figures/graphic-29.webp"><span>Slide 27 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Signal can change soon after exposure. Use the commissioned delay, reader calibration and energy correction. Repeated stimulation can deplete the stored signal.</p></details>
<a class="permalink" href="#slide-27" aria-label="Link to question 21">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-28">
<small>022 · Simulation and verification · Slide 28</small>
<h3>How would you test the geometric accuracy of a CT phantom image?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-30.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 28. How would you test the geometric accuracy of a CT phantom image?" src="/assets/oral-figures/graphic-30.webp"><span>Slide 28 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-31.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 28. How would you test the geometric accuracy of a CT phantom image?" src="/assets/oral-figures/graphic-31.webp"><span>Slide 28 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-32.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 28. How would you test the geometric accuracy of a CT phantom image?" src="/assets/oral-figures/graphic-32.webp"><span>Slide 28 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-33.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 4 from slide 28. How would you test the geometric accuracy of a CT phantom image?" src="/assets/oral-figures/graphic-33.webp"><span>Slide 28 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Measure known marker separations in multiple directions and off axis. Check slice position and distinguish a scaling error from a rigid translation.</p></details>
<a class="permalink" href="#slide-28" aria-label="Link to question 22">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-29">
<small>023 · Simulation and verification · Slide 29</small>
<h3>How are DICOM and PACS related?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-34.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 29. How are DICOM and PACS related?" src="/assets/oral-figures/graphic-34.webp"><span>Slide 29 ↗</span></a></div>
<details><summary>Show study answer</summary><p>DICOM defines objects and communication services. A PACS stores and retrieves studies. Check frame of reference, object references, orientation and pixel scaling after transfer.</p></details>
<a class="permalink" href="#slide-29" aria-label="Link to question 23">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-30">
<small>024 · Simulation and verification · Slide 30</small>
<h3>What makes a second dose calculation independent?</h3>
<div class="visuals" data-local="35"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>A separate algorithm or independently verified beam data can expose systematic errors. Identify shared inputs, because both systems may accept the same wrong prescription.</p></details>
<a class="permalink" href="#slide-30" aria-label="Link to question 24">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-31">
<small>025 · Simulation and verification · Slide 31</small>
<h3>Where would you place a point for an independent MU check?</h3>
<div class="visuals" data-local="36"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Choose a well-covered low-gradient region away from interfaces and field edges. For complex modulation, inspect a dose distribution as well as a point.</p></details>
<a class="permalink" href="#slide-31" aria-label="Link to question 25">Link to question</a>
</section>
<section class="oral-card" data-topic="2" id="slide-32">
<small>026 · Simulation and verification · Slide 32</small>
<h3>Why is a small lung field particularly challenging for a dose algorithm?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-37.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 32. Why is a small lung field particularly challenging for a dose algorithm?" src="/assets/oral-figures/graphic-37.webp"><span>Slide 32 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-38.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 32. Why is a small lung field particularly challenging for a dose algorithm?" src="/assets/oral-figures/graphic-38.webp"><span>Slide 32 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Low density increases electron range while a narrow field limits replenishment from adjacent tissue. Check a transport-capable calculation against small-field heterogeneity measurements.</p></details>
<a class="permalink" href="#slide-32" aria-label="Link to question 26">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-34">
<small>027 · Clinical planning · Slide 34</small>
<h3>Can you infer a prescription from an isodose color alone?</h3>
<div class="visuals" data-local="40"><a class="graphic" href="/assets/oral-figures/graphic-39.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 34. Can you infer a prescription from an isodose color alone?" src="/assets/oral-figures/graphic-39.webp"><span>Slide 34 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Read absolute units, normalization, fractions, dose levels and target labels. Verify these against the signed prescription. A color represents only a display level.</p></details>
<a class="permalink" href="#slide-34" aria-label="Link to question 27">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-35">
<small>028 · Clinical planning · Slide 35</small>
<h3>How would you evaluate a head and neck beam arrangement near dental work?</h3>
<div class="visuals" data-local="41"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Trace paths through artifact, inspect density assignments and assess sensitivity to uncertain material. Compare alternatives against target coverage and nearby serial organs.</p></details>
<a class="permalink" href="#slide-35" aria-label="Link to question 28">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-36">
<small>029 · Clinical planning · Slide 36</small>
<h3>How do you review an elongated spine target?</h3>
<div class="visuals" data-local="42"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Confirm vertebral levels against diagnostic landmarks, inspect cord or thecal sac contours and evaluate junctions and immobilization over the full target length.</p></details>
<a class="permalink" href="#slide-36" aria-label="Link to question 29">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-37">
<small>030 · Clinical planning · Slide 37</small>
<h3>What setup changes can affect a pelvic plan?</h3>
<div class="visuals" data-local="43"><a class="graphic" href="/assets/oral-figures/graphic-44.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 37. What setup changes can affect a pelvic plan?" src="/assets/oral-figures/graphic-44.webp"><span>Slide 37 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Bladder and rectal filling can move the target relative to bone. Compare soft tissue and bony matches and apply the site-specific preparation and escalation policy.</p></details>
<a class="permalink" href="#slide-37" aria-label="Link to question 30">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-38">
<small>031 · Clinical planning · Slide 38</small>
<h3>What can a cumulative brain DVH conceal?</h3>
<div class="visuals" data-local="45"><a class="graphic related" href="/assets/oral-figures/graphic-39.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 34. What can a cumulative brain DVH conceal?" src="/assets/oral-figures/graphic-39.webp"><span>Related figure · Slide 34 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>It cannot locate a hot spot. Display the high-dose region relative to the optic apparatus, brainstem and target, and check which structures contributed to the histogram.</p></details>
<a class="permalink" href="#slide-38" aria-label="Link to question 31">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-39">
<small>032 · Clinical planning · Slide 39</small>
<h3>Why compare free breathing with breath hold for a left breast plan?</h3>
<div class="visuals" data-local="46"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Inspiration may separate the heart from the tangents. Compare actual cardiac exposure, target coverage and reproducibility of the monitored breathing position.</p></details>
<a class="permalink" href="#slide-39" aria-label="Link to question 32">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-40">
<small>033 · Clinical planning · Slide 40</small>
<h3>Which nodal regions matter for regional breast irradiation?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-47.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 40. Which nodal regions matter for regional breast irradiation?" src="/assets/oral-figures/graphic-47.webp"><span>Slide 40 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Review axillary levels relative to pectoralis minor, the supraclavicular region and internal mammary chain. Verify the selected volumes in the prescription and inspect field junctions.</p></details>
<a class="permalink" href="#slide-40" aria-label="Link to question 33">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-41">
<small>034 · Clinical planning · Slide 41</small>
<h3>How does a tissue interface affect dose beyond simple attenuation?</h3>
<div class="visuals" data-local="49"><a class="graphic" href="/assets/oral-figures/graphic-48.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 41. How does a tissue interface affect dose beyond simple attenuation?" src="/assets/oral-figures/graphic-48.webp"><span>Slide 41 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Density changes alter electron transport and scatter. Inspect buildup and loss of equilibrium on either side of the interface with an appropriate algorithm and grid.</p></details>
<a class="permalink" href="#slide-41" aria-label="Link to question 34">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-42">
<small>035 · Clinical planning · Slide 42</small>
<h3>What simulation variables matter for an upper abdominal target?</h3>
<div class="visuals" data-local="50"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Document fasting or filling instructions, motion assessment, immobilization and contrast timing. Check target motion relative to stomach, bowel and kidneys.</p></details>
<a class="permalink" href="#slide-42" aria-label="Link to question 35">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-43">
<small>036 · Clinical planning · Slide 43</small>
<h3>What would you check around a pelvic field border?</h3>
<div class="visuals" data-local="51"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Review the target extent on each slice, bowel, bladder, rectum and femoral heads. Check field divergence, shielding and any junction with another field.</p></details>
<a class="permalink" href="#slide-43" aria-label="Link to question 36">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-45">
<small>037 · Clinical planning · Slide 45</small>
<h3>Why does craniospinal irradiation require a junction test?</h3>
<div class="visuals" data-local="52"><a class="graphic related" href="/assets/oral-figures/graphic-137.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 129. Why does craniospinal irradiation require a junction test?" src="/assets/oral-figures/graphic-137.webp"><span>Related figure · Slide 129 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Relative shifts can produce cold or hot bands where fields meet. Perturb the fields relative to each other and inspect summed dose along the neuraxis.</p></details>
<a class="permalink" href="#slide-45" aria-label="Link to question 37">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-46">
<small>038 · Clinical planning · Slide 46</small>
<h3>How do you verify lung compensation in total body irradiation?</h3>
<div class="visuals" data-local="53"><a class="graphic" href="/assets/oral-figures/graphic-54.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 46. How do you verify lung compensation in total body irradiation?" src="/assets/oral-figures/graphic-54.webp"><span>Slide 46 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Check projected block position and transmission at treatment distance. Compare the expected composite lung dose with independent measurements in representative geometry.</p></details>
<a class="permalink" href="#slide-46" aria-label="Link to question 38">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-47">
<small>039 · Clinical planning · Slide 47</small>
<h3>How does total skin treatment cover a curved surface?</h3>
<div class="visuals" data-local="55"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Multiple orientations spread entrance dose over the skin. Evaluate overlap, obliquity and self-shielded regions with surface dosimeters and document areas requiring review.</p></details>
<a class="permalink" href="#slide-47" aria-label="Link to question 39">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-48">
<small>040 · Clinical planning · Slide 48</small>
<h3>An in-vivo detector detaches during treatment. Can the partial reading represent the full fraction?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-56.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 48. An in-vivo detector detaches during treatment. Can the partial reading represent the full fraction?" src="/assets/oral-figures/graphic-56.webp"><span>Slide 48 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-57.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 48. An in-vivo detector detaches during treatment. Can the partial reading represent the full fraction?" src="/assets/oral-figures/graphic-57.webp"><span>Slide 48 ↗</span></a></div>
<details><summary>Show study answer</summary><p>No. Record the loss of contact, delivered portion and detector location. Review independent delivery data and remaining measurements with the team. Do not adjust treatment from the incomplete signal alone. Arrange repeat verification under the local protocol.</p></details>
<a class="permalink" href="#slide-48" aria-label="Link to question 40">Link to question</a>
</section>
<section class="oral-card" data-topic="3" id="slide-49">
<small>041 · Clinical planning · Slide 49</small>
<h3>Why measure more than one site during total body irradiation?</h3>
<div class="visuals" data-local="58"><a class="graphic related" href="/assets/oral-figures/graphic-54.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 46. Why measure more than one site during total body irradiation?" src="/assets/oral-figures/graphic-54.webp"><span>Related figure · Slide 46 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Body thickness and scatter vary along the patient. Compare corrected measurements at representative locations against their own predictions, including the effect of compensators.</p></details>
<a class="permalink" href="#slide-49" aria-label="Link to question 41">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-51">
<small>042 · Electrons and inverse planning · Slide 51</small>
<h3>Which features let you estimate electron energy from a depth scan?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-59.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 51. Which features let you estimate electron energy from a depth scan?" src="/assets/oral-figures/graphic-59.webp"><span>Slide 51 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Use R50 in water as the quality specifier. The approximate mean surface energy in MeV is 2.33 times R50 in cm for a broad clinical beam. Use measured R90 for coverage.</p></details>
<a class="permalink" href="#slide-51" aria-label="Link to question 42">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-52">
<small>043 · Electrons and inverse planning · Slide 52</small>
<h3>How would you distinguish shallow and deep electron isodose distributions?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-60.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 52. How would you distinguish shallow and deep electron isodose distributions?" src="/assets/oral-figures/graphic-60.webp"><span>Slide 52 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Compare the depth of the distal 50% contour, lateral spread and bremsstrahlung tail at the same scale and normalization. Check field size and SSD before attributing changes to energy.</p></details>
<a class="permalink" href="#slide-52" aria-label="Link to question 43">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-53">
<small>044 · Electrons and inverse planning · Slide 53</small>
<h3>What makes a superficial lesion on a curved surface difficult to treat?</h3>
<div class="visuals" data-local="61"><a class="graphic related" href="/assets/oral-figures/graphic-189.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 161. What makes a superficial lesion on a curved surface difficult to treat?" src="/assets/oral-figures/graphic-189.webp"><span>Related figure · Slide 161 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Oblique incidence and air gaps change surface dose and effective depth. Evaluate custom bolus fit, lateral coverage and the depth of underlying sensitive structures.</p></details>
<a class="permalink" href="#slide-53" aria-label="Link to question 44">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-54">
<small>045 · Electrons and inverse planning · Slide 54</small>
<h3>Why bring an electron applicator close to the patient?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-62.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 54. Why bring an electron applicator close to the patient?" src="/assets/oral-figures/graphic-62.webp"><span>Slide 54 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Air scatter broadens the beam. The applicator and insert provide final collimation. Increasing the gap changes output and penumbra, requiring measured corrections.</p></details>
<a class="permalink" href="#slide-54" aria-label="Link to question 45">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-55">
<small>046 · Electrons and inverse planning · Slide 55</small>
<h3>What can cause cold spots in an electron field over the ear?</h3>
<div class="visuals" data-local="63"><a class="graphic related" href="/assets/oral-figures/graphic-190.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 162. What can cause cold spots in an electron field over the ear?" src="/assets/oral-figures/graphic-190.webp"><span>Related figure · Slide 162 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Folds, irregular air cavities and bolus gaps disturb scatter. Inspect the geometry in treatment position and verify the surface and distal dose distribution.</p></details>
<a class="permalink" href="#slide-55" aria-label="Link to question 46">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-56">
<small>047 · Electrons and inverse planning · Slide 56</small>
<h3>Why might a calculation through the nose be unreliable?</h3>
<div class="visuals" data-local="64,65"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Thin tissue, air cavities and rapid changes in contour challenge electron transport models. Review voxel resolution, material assignments and validation for similar interfaces.</p></details>
<a class="permalink" href="#slide-56" aria-label="Link to question 47">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-57">
<small>048 · Electrons and inverse planning · Slide 57</small>
<h3>Is nominal electron energy enough to cover a 2 cm target?</h3>
<div class="visuals" data-local="66"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>No. Compare the deepest water-equivalent target depth including bolus with the measured R90 for that cutout, SSD and incidence. Check skin and distal dose together.</p></details>
<a class="permalink" href="#slide-57" aria-label="Link to question 48">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-58">
<small>049 · Electrons and inverse planning · Slide 58</small>
<h3>How could you test an electron calculation near an interface?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-67.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 58. How could you test an electron calculation near an interface?" src="/assets/oral-figures/graphic-67.webp"><span>Slide 58 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Compare measured and calculated profiles and depth doses in a phantom with a known step, cavity or density insert. Include a uniform control and report positional uncertainty.</p></details>
<a class="permalink" href="#slide-58" aria-label="Link to question 49">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-59">
<small>050 · Electrons and inverse planning · Slide 59</small>
<h3>How does convolution/superposition differ from a deterministic transport solver?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-37.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 32. How does convolution/superposition differ from a deterministic transport solver?" src="/assets/oral-figures/graphic-37.webp"><span>Related figure · Slide 32 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Superposition spreads released energy through density-scaled deposition kernels. A deterministic solver discretizes the transport equation in space, energy and direction. Compare both at interfaces using the same dose-reporting convention.</p></details>
<a class="permalink" href="#slide-59" aria-label="Link to question 50">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-60">
<small>051 · Electrons and inverse planning · Slide 60</small>
<h3>How do you address variable bladder filling at simulation?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-44.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 37. How do you address variable bladder filling at simulation?" src="/assets/oral-figures/graphic-44.webp"><span>Related figure · Slide 37 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Specify a reproducible preparation and imaging schedule, review bowel position and assess the motion envelope. Define the response to an out-of-range bladder before treatment.</p></details>
<a class="permalink" href="#slide-60" aria-label="Link to question 51">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-61">
<small>052 · Electrons and inverse planning · Slide 61</small>
<h3>Which leaf features influence a modulated field?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-109.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 102. Which leaf features influence a modulated field?" src="/assets/oral-figures/graphic-109.webp"><span>Related figure · Slide 102 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Rounded tips affect the effective opening, tongue-and-groove reduces interleaf leakage but can underdose asynchronous edges, and transmission contributes even under closed leaves.</p></details>
<a class="permalink" href="#slide-61" aria-label="Link to question 52">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-62">
<small>053 · Electrons and inverse planning · Slide 62</small>
<h3>What changes when moving from conventional IMRT to lung SBRT?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-39.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 34. What changes when moving from conventional IMRT to lung SBRT?" src="/assets/oral-figures/graphic-39.webp"><span>Related figure · Slide 34 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The larger dose per fraction places greater weight on localization, motion management, small-field validation and fraction-specific organ limits. Review intermediate-dose spill as well as coverage.</p></details>
<a class="permalink" href="#slide-62" aria-label="Link to question 53">Link to question</a>
</section>
<section class="oral-card" data-topic="4" id="slide-63">
<small>054 · Electrons and inverse planning · Slide 63</small>
<h3>How would you report a gamma result under TG-218?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-28.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 26. How would you report a gamma result under TG-218?" src="/assets/oral-figures/graphic-28.webp"><span>Related figure · Slide 26 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Specify global normalization, absolute dose, 3%/2 mm and 10% dose threshold for the common universal benchmark. Distinguish the 95% tolerance and 90% action levels. Review failure location and local limits.</p></details>
<a class="permalink" href="#slide-63" aria-label="Link to question 54">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-66">
<small>055 · Reference dosimetry and protection · Slide 66</small>
<h3>Explain the TG-51 absorbed dose equation.</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-68.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 66. Explain the TG-51 absorbed dose equation." src="/assets/oral-figures/graphic-68.webp"><span>Slide 66 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Dose to water equals corrected chamber reading times the absorbed-dose-to-water calibration coefficient times kQ. The coefficient links the chamber to a reference standard and kQ transfers it to clinical beam quality.</p></details>
<a class="permalink" href="#slide-66" aria-label="Link to question 55">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-67">
<small>056 · Reference dosimetry and protection · Slide 67</small>
<h3>Which corrections convert raw collected charge into the TG-51 reading?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-68.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 66. Which corrections convert raw collected charge into the TG-51 reading?" src="/assets/oral-figures/graphic-68.webp"><span>Related figure · Slide 66 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Evaluate leakage, temperature and pressure for vented chambers, polarity, collection efficiency and electrometer calibration. Check whether the chamber and electrometer were calibrated together.</p></details>
<a class="permalink" href="#slide-67" aria-label="Link to question 56">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-68">
<small>057 · Reference dosimetry and protection · Slide 68</small>
<h3>Why does kQ depend on the chamber model?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-69.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 68. Why does kQ depend on the chamber model?" src="/assets/oral-figures/graphic-69.webp"><span>Slide 68 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Stopping-power ratios and perturbation effects vary with spectrum and chamber construction. Use the correct quality metric, chamber model and applicable protocol data.</p></details>
<a class="permalink" href="#slide-68" aria-label="Link to question 57">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-69">
<small>058 · Reference dosimetry and protection · Slide 69</small>
<h3>What does the two-voltage measurement estimate?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-70.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 69. What does the two-voltage measurement estimate?" src="/assets/oral-figures/graphic-70.webp"><span>Slide 69 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-71.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 69. What does the two-voltage measurement estimate?" src="/assets/oral-figures/graphic-71.webp"><span>Slide 69 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Incomplete collection lowers charge. Compare readings at two voltages with stable exposure and the same polarity. Apply the equation for the beam time structure and verify the chamber operates in its valid region.</p></details>
<a class="permalink" href="#slide-69" aria-label="Link to question 58">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-70">
<small>059 · Reference dosimetry and protection · Slide 70</small>
<h3>Why place lead in a photon quality measurement?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-72.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 70. Why place lead in a photon quality measurement?" src="/assets/oral-figures/graphic-72.webp"><span>Slide 70 ↗</span></a></div>
<details><summary>Show study answer</summary><p>High-energy beams can have contaminant electrons. For the applicable TG-51 method a temporary foil permits estimation of the photon-only depth-dose component. Remove it for reference output measurement.</p></details>
<a class="permalink" href="#slide-70" aria-label="Link to question 59">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-71">
<small>060 · Reference dosimetry and protection · Slide 71</small>
<h3>How can an electrometer measure either charge or current?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-73.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 71. How can an electrometer measure either charge or current?" src="/assets/oral-figures/graphic-73.webp"><span>Slide 71 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A feedback capacitor integrates current into a voltage proportional to charge. A feedback resistor produces a voltage proportional to current. Check zero, leakage and range.</p></details>
<a class="permalink" href="#slide-71" aria-label="Link to question 60">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-72">
<small>061 · Reference dosimetry and protection · Slide 72</small>
<h3>What are the functions of a cylindrical chamber’s electrodes?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-74.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 72. What are the functions of a cylindrical chamber’s electrodes?" src="/assets/oral-figures/graphic-74.webp"><span>Slide 72 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The applied voltage establishes a collecting field in the gas. The central electrode collects charge and the guard reduces leakage into the measured signal.</p></details>
<a class="permalink" href="#slide-72" aria-label="Link to question 61">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-73">
<small>062 · Reference dosimetry and protection · Slide 73</small>
<h3>Why choose a smaller chamber for a steep profile?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-75.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 73. Why choose a smaller chamber for a steep profile?" src="/assets/oral-figures/graphic-75.webp"><span>Slide 73 ↗</span></a></div>
<details><summary>Show study answer</summary><p>It averages over a shorter distance when oriented correctly. The smaller signal makes leakage, noise and positioning uncertainty relatively more important.</p></details>
<a class="permalink" href="#slide-73" aria-label="Link to question 62">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-74">
<small>063 · Reference dosimetry and protection · Slide 74</small>
<h3>What makes a triaxial cable useful in chamber measurements?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-76.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 74. What makes a triaxial cable useful in chamber measurements?" src="/assets/oral-figures/graphic-76.webp"><span>Slide 74 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A guard around the signal conductor limits leakage. The outer conductor shields against interference. Verify the instrument-specific connector and bias configuration.</p></details>
<a class="permalink" href="#slide-74" aria-label="Link to question 63">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-75">
<small>064 · Reference dosimetry and protection · Slide 75</small>
<h3>Why does the sensitive point of a compact detector matter?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-77.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 75. Why does the sensitive point of a compact detector matter?" src="/assets/oral-figures/graphic-77.webp"><span>Slide 75 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The housing tip need not coincide with the active volume. Use the manufacturer’s reference position and confirm centering against profiles before acquiring depth data.</p></details>
<a class="permalink" href="#slide-75" aria-label="Link to question 64">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-76">
<small>065 · Reference dosimetry and protection · Slide 76</small>
<h3>When would you choose a plane-parallel chamber?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-78.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 76. When would you choose a plane-parallel chamber?" src="/assets/oral-figures/graphic-78.webp"><span>Slide 76 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A shallow cavity and thin entrance window support measurements near the surface and in low-energy electrons. Check the window’s water-equivalent thickness and the applicable calibration method.</p></details>
<a class="permalink" href="#slide-76" aria-label="Link to question 65">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-77">
<small>066 · Reference dosimetry and protection · Slide 77</small>
<h3>Can the detector determine whether a field counts as small?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-80.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 79. Can the detector determine whether a field counts as small?" src="/assets/oral-figures/graphic-80.webp"><span>Related figure · Slide 79 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Yes. Even with adequate source visibility, a sensitive volume comparable to the field can perturb and average the signal. Source occlusion and loss of lateral equilibrium are the other key conditions.</p></details>
<a class="permalink" href="#slide-77" aria-label="Link to question 66">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-78">
<small>067 · Reference dosimetry and protection · Slide 78</small>
<h3>What physical signal does an optically stimulated dosimeter record?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-79.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 78. What physical signal does an optically stimulated dosimeter record?" src="/assets/oral-figures/graphic-79.webp"><span>Slide 78 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Radiation populates traps. Light releases trapped carriers and the resulting luminescence relates to dose through calibration. Check fading, angular response and prior exposure.</p></details>
<a class="permalink" href="#slide-78" aria-label="Link to question 67">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-79">
<small>068 · Reference dosimetry and protection · Slide 79</small>
<h3>Why do detector ratios drift as field size decreases?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-80.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 79. Why do detector ratios drift as field size decreases?" src="/assets/oral-figures/graphic-80.webp"><span>Slide 79 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The detector changes the local fluence and samples a finite volume. Use a detector- and field-specific output correction and compare an independent detector type.</p></details>
<a class="permalink" href="#slide-79" aria-label="Link to question 68">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-80">
<small>069 · Reference dosimetry and protection · Slide 80</small>
<h3>What is a thermoluminescent glow curve?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-81.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 80. What is a thermoluminescent glow curve?" src="/assets/oral-figures/graphic-81.webp"><span>Slide 80 ↗</span></a></div>
<details><summary>Show study answer</summary><p>It plots emitted light against temperature during controlled heating. Trap populations empty at different temperatures. Integrate the calibrated region and account for fading and annealing history.</p></details>
<a class="permalink" href="#slide-80" aria-label="Link to question 69">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-81">
<small>070 · Reference dosimetry and protection · Slide 81</small>
<h3>Compare the signal of two ion chambers of different volume.</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-82.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 81. Compare the signal of two ion chambers of different volume." src="/assets/oral-figures/graphic-82.webp"><span>Slide 81 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-83.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 81. Compare the signal of two ion chambers of different volume." src="/assets/oral-figures/graphic-83.webp"><span>Slide 81 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-84.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 81. Compare the signal of two ion chambers of different volume." src="/assets/oral-figures/graphic-84.webp"><span>Slide 81 ↗</span></a></div>
<details><summary>Show study answer</summary><p>For comparable gas, fluence and collection efficiency, charge roughly scales with sensitive mass. Predict charge from dose divided by the applicable calibration coefficient and correction factors.</p></details>
<a class="permalink" href="#slide-81" aria-label="Link to question 70">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-82">
<small>071 · Reference dosimetry and protection · Slide 82</small>
<h3>Why use a moderated survey meter outside a high-energy treatment room?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-85.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 82. Why use a moderated survey meter outside a high-energy treatment room?" src="/assets/oral-figures/graphic-85.webp"><span>Slide 82 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-86.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 82. Why use a moderated survey meter outside a high-energy treatment room?" src="/assets/oral-figures/graphic-86.webp"><span>Slide 82 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-87.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 82. Why use a moderated survey meter outside a high-energy treatment room?" src="/assets/oral-figures/graphic-87.webp"><span>Slide 82 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-88.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 4 from slide 82. Why use a moderated survey meter outside a high-energy treatment room?" src="/assets/oral-figures/graphic-88.webp"><span>Slide 82 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A moderator slows neutrons for detection. Check spectral response and limitations in pulsed mixed fields. A photon meter cannot by itself characterize the neutron component.</p></details>
<a class="permalink" href="#slide-82" aria-label="Link to question 71">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-83">
<small>072 · Reference dosimetry and protection · Slide 83</small>
<h3>How do you select a meter for a pulsed radiation field?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-89.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 83. How do you select a meter for a pulsed radiation field?" src="/assets/oral-figures/graphic-89.webp"><span>Slide 83 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-90.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 83. How do you select a meter for a pulsed radiation field?" src="/assets/oral-figures/graphic-90.webp"><span>Slide 83 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Match radiation type, rate range, time response and calibration. Check saturation or dead time. Confirm an unexpected low reading with a suitable integrating instrument.</p></details>
<a class="permalink" href="#slide-83" aria-label="Link to question 72">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-84">
<small>073 · Reference dosimetry and protection · Slide 84</small>
<h3>What should be reviewed when a service duct crosses a treatment-room boundary?</h3>
<div class="visuals" data-local="91"><a class="graphic related" href="/assets/oral-figures/graphic-96.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 89. What should be reviewed when a service duct crosses a treatment-room boundary?" src="/assets/oral-figures/graphic-96.webp"><span>Related figure · Slide 89 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Have the shielding physicist review the proposed route, occupied spaces and scattered radiation paths. Verify the finished installation with a documented survey.</p></details>
<a class="permalink" href="#slide-84" aria-label="Link to question 73">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-85">
<small>074 · Reference dosimetry and protection · Slide 85</small>
<h3>Can a former PET/CT room automatically serve as an HDR suite?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-92.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 85. Can a former PET/CT room automatically serve as an HDR suite?" src="/assets/oral-figures/graphic-92.webp"><span>Slide 85 ↗</span></a></div>
<details><summary>Show study answer</summary><p>No. Reassess source spectrum, maximum activity, time at each position, distances, occupancy and licensing. Verify the room for its new use before clinical release.</p></details>
<a class="permalink" href="#slide-85" aria-label="Link to question 74">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-86">
<small>075 · Reference dosimetry and protection · Slide 86</small>
<h3>Why can two treatment units require different shielding in similar rooms?</h3>
<div class="visuals" data-local="94"><a class="graphic" href="/assets/oral-figures/graphic-93.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 86. Why can two treatment units require different shielding in similar rooms?" src="/assets/oral-figures/graphic-93.webp"><span>Slide 86 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Compare beam energy, workload, permitted directions, head leakage and scatter, then evaluate each adjacent occupied area against its design goal.</p></details>
<a class="permalink" href="#slide-86" aria-label="Link to question 75">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-87">
<small>076 · Reference dosimetry and protection · Slide 87</small>
<h3>What changes when adding a stereotactic program to an existing room?</h3>
<div class="visuals" data-local="91"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Reassess treatment and QA workload, directions, MU per delivered dose and noncoplanar clearances. Evaluate the resulting survey and commissioning needs before first use.</p></details>
<a class="permalink" href="#slide-87" aria-label="Link to question 76">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-88">
<small>077 · Reference dosimetry and protection · Slide 88</small>
<h3>Why does the sequence of materials matter in a mixed-field barrier?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-95.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 88. Why does the sequence of materials matter in a mixed-field barrier?" src="/assets/oral-figures/graphic-95.webp"><span>Slide 88 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Different layers attenuate photons, slow neutrons or capture them. Capture can generate additional photons. Have the complete design evaluated for both incident and secondary radiation.</p></details>
<a class="permalink" href="#slide-88" aria-label="Link to question 77">Link to question</a>
</section>
<section class="oral-card" data-topic="5" id="slide-89">
<small>078 · Reference dosimetry and protection · Slide 89</small>
<h3>What information is missing from a floor plan alone?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-96.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 89. What information is missing from a floor plan alone?" src="/assets/oral-figures/graphic-96.webp"><span>Slide 89 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Check spaces above and below, occupancy and changes of use. Obtain section drawings, actual construction materials, workload and the location of the nearest occupied points.</p></details>
<a class="permalink" href="#slide-89" aria-label="Link to question 78">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-90">
<small>079 · Commissioning and machine QA · Slide 90</small>
<h3>Two scans show different penumbra widths. What do you investigate first?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-97.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 90. Two scans show different penumbra widths. What do you investigate first?" src="/assets/oral-figures/graphic-97.webp"><span>Slide 90 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Match depth, field, orientation and scan step. A large chamber or excessive smoothing broadens the measured transition. Repeat with an appropriate high-resolution detector.</p></details>
<a class="permalink" href="#slide-90" aria-label="Link to question 79">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-91">
<small>080 · Commissioning and machine QA · Slide 91</small>
<h3>What should a scanning water tank demonstrate before beam acquisition?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-98.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 92. What should a scanning water tank demonstrate before beam acquisition?" src="/assets/oral-figures/graphic-98.webp"><span>Related figure · Slide 92 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Verify coordinate signs, travel, leveling, origin, repeatability and synchronized acquisition. Compare forward and reverse scans to expose lag or backlash.</p></details>
<a class="permalink" href="#slide-91" aria-label="Link to question 80">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-92">
<small>081 · Commissioning and machine QA · Slide 92</small>
<h3>How would you independently test scanner travel?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-98.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 92. How would you independently test scanner travel?" src="/assets/oral-figures/graphic-98.webp"><span>Slide 92 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Compare commanded movements with a traceable external scale at several distances and directions. Check both zero return and off-axis displacement.</p></details>
<a class="permalink" href="#slide-92" aria-label="Link to question 81">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-93">
<small>082 · Commissioning and machine QA · Slide 93</small>
<h3>How do acceptance and commissioning differ?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-98.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 92. How do acceptance and commissioning differ?" src="/assets/oral-figures/graphic-98.webp"><span>Related figure · Slide 92 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Acceptance checks contracted specifications. Commissioning establishes clinical performance, models and baselines across intended uses. Document exceptions and clinical limits.</p></details>
<a class="permalink" href="#slide-93" aria-label="Link to question 82">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-94">
<small>083 · Commissioning and machine QA · Slide 94</small>
<h3>What non-dose functions need TPS testing?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-34.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 29. What non-dose functions need TPS testing?" src="/assets/oral-figures/graphic-34.webp"><span>Related figure · Slide 29 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Test patient orientation, contour transfer, registration, geometric tools, couch coordinates, plan approval, export and record-and-verify interpretation with known cases.</p></details>
<a class="permalink" href="#slide-94" aria-label="Link to question 83">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-95">
<small>084 · Commissioning and machine QA · Slide 95</small>
<h3>Trace the energy and electron paths through a medical linac.</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-99.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 95. Trace the energy and electron paths through a medical linac." src="/assets/oral-figures/graphic-99.webp"><span>Slide 95 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The RF source powers an accelerating structure. Injected electrons gain energy and are directed toward a target for photons or an electron scattering system. Monitoring and collimation shape the clinical beam.</p></details>
<a class="permalink" href="#slide-95" aria-label="Link to question 84">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-96">
<small>085 · Commissioning and machine QA · Slide 96</small>
<h3>How do pulse width and repetition rate affect average output?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-100.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 96. How do pulse width and repetition rate affect average output?" src="/assets/oral-figures/graphic-100.webp"><span>Slide 96 ↗</span></a></div>
<details><summary>Show study answer</summary><p>For constant pulse amplitude, average output scales with pulse width times repetition frequency. Dose per pulse can change independently of average rate and affects detector recombination.</p></details>
<a class="permalink" href="#slide-96" aria-label="Link to question 85">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-97">
<small>086 · Commissioning and machine QA · Slide 97</small>
<h3>What changes after replacement of an RF component?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-101.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 97. What changes after replacement of an RF component?" src="/assets/oral-figures/graphic-101.webp"><span>Slide 97 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Identify affected energies and modes. Recheck stability, dose rate, beam quality, profiles and output against commissioning baselines before authorized return to use.</p></details>
<a class="permalink" href="#slide-97" aria-label="Link to question 86">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-98">
<small>087 · Commissioning and machine QA · Slide 98</small>
<h3>Compare standing-wave and traveling-wave accelerating structures.</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-102.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 98. Compare standing-wave and traveling-wave accelerating structures." src="/assets/oral-figures/graphic-102.webp"><span>Slide 98 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A traveling wave transfers energy as it propagates along the guide. A standing-wave system uses resonant cavities with fixed field patterns. Both require correct electron timing.</p></details>
<a class="permalink" href="#slide-98" aria-label="Link to question 87">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-99">
<small>088 · Commissioning and machine QA · Slide 99</small>
<h3>Why does replacing a beam-shaping component require profile checks?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-103.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 99. Why does replacing a beam-shaping component require profile checks?" src="/assets/oral-figures/graphic-103.webp"><span>Slide 99 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Beam symmetry, off-axis spectrum and output may change. Compare profiles at several depths and field sizes along with reference output and beam quality.</p></details>
<a class="permalink" href="#slide-99" aria-label="Link to question 88">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-100">
<small>089 · Commissioning and machine QA · Slide 100</small>
<h3>How do you distinguish RF generation from amplification?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-104.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 100. How do you distinguish RF generation from amplification?" src="/assets/oral-figures/graphic-104.webp"><span>Slide 100 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-105.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 100. How do you distinguish RF generation from amplification?" src="/assets/oral-figures/graphic-105.webp"><span>Slide 100 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-106.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 100. How do you distinguish RF generation from amplification?" src="/assets/oral-figures/graphic-106.webp"><span>Slide 100 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-107.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 4 from slide 100. How do you distinguish RF generation from amplification?" src="/assets/oral-figures/graphic-107.webp"><span>Slide 100 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A magnetron generates microwave power. A klystron amplifies an input RF signal. The waveguide couples RF power to the accelerating structure.</p></details>
<a class="permalink" href="#slide-100" aria-label="Link to question 89">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-101">
<small>090 · Commissioning and machine QA · Slide 101</small>
<h3>A daily output array reports a shift. What do you do?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-108.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 101. A daily output array reports a shift. What do you do?" src="/assets/oral-figures/graphic-108.webp"><span>Slide 101 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Follow the local hold criteria. Check setup and device stability, repeat under controlled conditions and confirm independently before considering machine adjustment.</p></details>
<a class="permalink" href="#slide-101" aria-label="Link to question 90">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-102">
<small>091 · Commissioning and machine QA · Slide 102</small>
<h3>What does an irregular picket fence line suggest?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-109.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 102. What does an irregular picket fence line suggest?" src="/assets/oral-figures/graphic-109.webp"><span>Slide 102 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A local discontinuity suggests a leaf positioning issue. A systematic shift can arise from setup, calibration or panel registration. Quantify the error and repeat at relevant gantry angles.</p></details>
<a class="permalink" href="#slide-102" aria-label="Link to question 91">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-103">
<small>092 · Commissioning and machine QA · Slide 103</small>
<h3>How do you separate imaging geometry QA from image quality QA?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-110.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 103. How do you separate imaging geometry QA from image quality QA?" src="/assets/oral-figures/graphic-110.webp"><span>Slide 103 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Compare a known displacement against the reported couch shift for geometry. Test resolution, contrast, noise and uniformity separately with a suitable phantom.</p></details>
<a class="permalink" href="#slide-103" aria-label="Link to question 92">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-104">
<small>093 · Commissioning and machine QA · Slide 104</small>
<h3>How would you test a known-shift phantom end to end?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-111.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 104. How would you test a known-shift phantom end to end?" src="/assets/oral-figures/graphic-111.webp"><span>Slide 104 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Start with known offsets, image and register, apply corrections, then independently verify the final position. Include signs and rotations supported clinically.</p></details>
<a class="permalink" href="#slide-104" aria-label="Link to question 93">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-105">
<small>094 · Commissioning and machine QA · Slide 105</small>
<h3>Why compare light and radiation field edges on film?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-112.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 105. Why compare light and radiation field edges on film?" src="/assets/oral-figures/graphic-112.webp"><span>Slide 105 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The light field guides setup while the radiation field delivers dose. Mark the optical borders and compare each with the defined radiation edge at a known distance.</p></details>
<a class="permalink" href="#slide-105" aria-label="Link to question 94">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-106">
<small>095 · Commissioning and machine QA · Slide 106</small>
<h3>What does a star shot measure?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-113.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 106. What does a star shot measure?" src="/assets/oral-figures/graphic-113.webp"><span>Slide 106 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Narrow beams acquired at different angles bound the rotational locus in the measurement plane. Report the radius or diameter explicitly and distinguish the tested rotation axis.</p></details>
<a class="permalink" href="#slide-106" aria-label="Link to question 95">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-107">
<small>096 · Commissioning and machine QA · Slide 107</small>
<h3>How can a graticule reveal a magnification error?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-114.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 107. How can a graticule reveal a magnification error?" src="/assets/oral-figures/graphic-114.webp"><span>Slide 107 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Compare projected marker separations with expected separations at the same plane. A uniform scale error differs from an offset that moves all markers together.</p></details>
<a class="permalink" href="#slide-107" aria-label="Link to question 96">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-108">
<small>097 · Commissioning and machine QA · Slide 108</small>
<h3>How does an implanted cardiac device change planning?</h3>
<div class="visuals" data-local="115,116,117"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Identify device type, pacing dependence, generator location and neutron-producing beams. Estimate generator dose, verify when needed and coordinate monitoring with cardiology under TG-203 and local policy.</p></details>
<a class="permalink" href="#slide-108" aria-label="Link to question 97">Link to question</a>
</section>
<section class="oral-card" data-topic="6" id="slide-109">
<small>098 · Commissioning and machine QA · Slide 109</small>
<h3>How would you evaluate fetal exposure from a thoracic plan?</h3>
<div class="visuals" data-local="118"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Confirm gestational age and distance to the field. Estimate and measure out-of-field dose in representative geometry including imaging. Communicate uncertainty and alternatives through the clinical team.</p></details>
<a class="permalink" href="#slide-109" aria-label="Link to question 98">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-111">
<small>099 · Mock cases and electron dosimetry · Slide 111</small>
<h3>How would you choose fields for an apical lung target?</h3>
<div class="visuals" data-local="119"><a class="graphic" href="/assets/oral-figures/graphic-120.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 111. How would you choose fields for an apical lung target?" src="/assets/oral-figures/graphic-120.webp"><span>Slide 111 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Compare paths through lung, shoulders and spine. Review plexus, cord, esophagus and lung exposure. Include motion and heterogeneity in the final calculation.</p></details>
<a class="permalink" href="#slide-111" aria-label="Link to question 99">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-112">
<small>100 · Mock cases and electron dosimetry · Slide 112</small>
<h3>How can you tell whether two beam profiles differ by output or shape?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-122.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 112. How can you tell whether two beam profiles differ by output or shape?" src="/assets/oral-figures/graphic-122.webp"><span>Slide 112 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Compare absolute values first, then normalize at a common central point. A remaining difference near the shoulders or penumbra suggests a shape or measurement issue.</p></details>
<a class="permalink" href="#slide-112" aria-label="Link to question 100">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-113">
<small>101 · Mock cases and electron dosimetry · Slides 113–119</small>
<h3>How does replacing a physical wedge with a moving jaw affect MU verification?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-124.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 114. How does replacing a physical wedge with a moving jaw affect MU verification?" src="/assets/oral-figures/graphic-124.webp"><span>Slide 114 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A physical wedge attenuates and hardens the beam. A dynamic wedge shapes fluence by jaw motion versus cumulative MU. Use its commissioned field- and orientation-dependent factors and verify the jaw trajectory.</p></details>
<a class="permalink" href="#slide-113" aria-label="Link to question 101">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-120">
<small>102 · Mock cases and electron dosimetry · Slides 120–122</small>
<h3>Why might a breast nodal plan require more than a pair of tangents?</h3>
<div class="visuals" data-local="126"><a class="graphic" href="/assets/oral-figures/graphic-127.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 121. Why might a breast nodal plan require more than a pair of tangents?" src="/assets/oral-figures/graphic-127.webp"><span>Slide 121 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Supraclavicular, axillary and internal mammary targets can extend beyond tangent coverage. Match adjacent fields with controlled divergence and inspect the composite distribution through the junction.</p></details>
<a class="permalink" href="#slide-120" aria-label="Link to question 102">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-124">
<small>103 · Mock cases and electron dosimetry · Slide 124</small>
<h3>Walk through simulation to delivery for a thoracic case with visible motion.</h3>
<div class="visuals" data-local="119"><a class="graphic" href="/assets/oral-figures/graphic-120.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 124. Walk through simulation to delivery for a thoracic case with visible motion." src="/assets/oral-figures/graphic-120.webp"><span>Slide 124 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Assess respiration and immobilization, obtain a suitable motion study, select an image set consistent with delivery, evaluate target and organ motion, then verify localization and breathing conditions at treatment.</p></details>
<a class="permalink" href="#slide-124" aria-label="Link to question 103">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-125">
<small>104 · Mock cases and electron dosimetry · Slide 125</small>
<h3>How would you identify an electron beam from the distal 50% point?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-131.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 125. How would you identify an electron beam from the distal 50% point?" src="/assets/oral-figures/graphic-131.webp"><span>Slide 125 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Read the water depth at half maximum on the falling side of the curve. Estimate mean incident energy with 2.33 × R50 and compare with commissioned curves rather than equating the estimate to nominal energy.</p></details>
<a class="permalink" href="#slide-125" aria-label="Link to question 104">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-126">
<small>105 · Mock cases and electron dosimetry · Slides 126–134</small>
<h3>How would you verify a multi-isocenter craniospinal plan?</h3>
<div class="visuals" data-local="132,133,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160"><a class="graphic" href="/assets/oral-figures/graphic-137.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 129. How would you verify a multi-isocenter craniospinal plan?" src="/assets/oral-figures/graphic-137.webp"><span>Slide 129 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-138.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 130. How would you verify a multi-isocenter craniospinal plan?" src="/assets/oral-figures/graphic-138.webp"><span>Slide 130 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Confirm the cranial and spinal targets are continuous through the junction. Check couch offsets, rotations and imaging at each isocenter. Evaluate relative displacements and verify the accumulated dose across junction shifts.</p></details>
<a class="permalink" href="#slide-126" aria-label="Link to question 105">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-135">
<small>106 · Mock cases and electron dosimetry · Slides 135–136</small>
<h3>A portal image suggests the wrong vertebral level. What comes first?</h3>
<div class="visuals" data-local="161,162,163"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Pause delivery, preserve the images and compare the reference and setup using an unambiguous anatomic landmark. Involve the physician and physicist, reconstruct any delivered dose and follow incident procedures.</p></details>
<a class="permalink" href="#slide-135" aria-label="Link to question 106">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-139">
<small>107 · Mock cases and electron dosimetry · Slide 139</small>
<h3>What does a larger photon field do to depth dose?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-171.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 139. What does a larger photon field do to depth dose?" src="/assets/oral-figures/graphic-171.webp"><span>Slide 139 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Additional scatter generally increases PDD beyond the maximum and increases surface dose. Hold SSD and energy fixed and compare the same normalization point.</p></details>
<a class="permalink" href="#slide-139" aria-label="Link to question 107">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-140">
<small>108 · Mock cases and electron dosimetry · Slides 140–141</small>
<h3>Why does a higher-energy photon beam usually have a deeper maximum?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-172.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 140. Why does a higher-energy photon beam usually have a deeper maximum?" src="/assets/oral-figures/graphic-172.webp"><span>Slide 140 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The secondary electrons have greater range. Compare the measured buildup regions and penetrating tails. Head design, field size and electron contamination also affect the maximum.</p></details>
<a class="permalink" href="#slide-140" aria-label="Link to question 108">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-142">
<small>109 · Mock cases and electron dosimetry · Slide 142</small>
<h3>How do kerma and absorbed dose differ?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-173.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 142. How do kerma and absorbed dose differ?" src="/assets/oral-figures/graphic-173.webp"><span>Slide 142 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Kerma measures energy transferred from uncharged particles to charged particles per unit mass. Dose measures energy imparted locally. Charged-particle transport separates them at boundaries.</p></details>
<a class="permalink" href="#slide-142" aria-label="Link to question 109">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-143">
<small>110 · Mock cases and electron dosimetry · Slide 143</small>
<h3>What is a miniphantom for?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-174.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 143. What is a miniphantom for?" src="/assets/oral-figures/graphic-174.webp"><span>Slide 143 ↗</span></a></div>
<details><summary>Show study answer</summary><p>It provides sufficient buildup and lateral material for head-scatter measurements while limiting phantom scatter. Verify that the field covers it and that its axis and detector position are reproducible.</p></details>
<a class="permalink" href="#slide-143" aria-label="Link to question 110">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-145">
<small>111 · Mock cases and electron dosimetry · Slides 145–146</small>
<h3>How do R90, R50 and practical range differ?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-175.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 145. How do R90, R50 and practical range differ?" src="/assets/oral-figures/graphic-175.webp"><span>Slide 145 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-176.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 146. How do R90, R50 and practical range differ?" src="/assets/oral-figures/graphic-176.webp"><span>Slide 146 ↗</span></a></div>
<details><summary>Show study answer</summary><p>R90 and R50 are distal depths at 90% and 50% of maximum dose. Practical range is the intersection of the falloff tangent with the extrapolated photon background. They answer different coverage and quality questions.</p></details>
<a class="permalink" href="#slide-145" aria-label="Link to question 111">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-147">
<small>112 · Mock cases and electron dosimetry · Slide 147</small>
<h3>For a 1 cm lip lesion with 5 mm of water-equivalent bolus, what depth matters?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-2.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 3. For a 1 cm lip lesion with 5 mm of water-equivalent bolus, what depth matters?" src="/assets/oral-figures/graphic-2.webp"><span>Related figure · Slide 3 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The distal edge is approximately 1.5 cm water equivalent for normal incidence and water-like tissue. Check measured coverage, mucosal dose and backscatter. A range rule alone cannot establish safety.</p></details>
<a class="permalink" href="#slide-147" aria-label="Link to question 112">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-148">
<small>113 · Mock cases and electron dosimetry · Slides 148–149</small>
<h3>Why can matching electron and photon fields at the skin still create a hot spot?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-177.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 148. Why can matching electron and photon fields at the skin still create a hot spot?" src="/assets/oral-figures/graphic-177.webp"><span>Slide 148 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-178.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 149. Why can matching electron and photon fields at the skin still create a hot spot?" src="/assets/oral-figures/graphic-178.webp"><span>Slide 149 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Electron scatter and photon divergence change field edges with depth. Compare several depths and perturb the gap and setup to locate both overlap and underdose.</p></details>
<a class="permalink" href="#slide-148" aria-label="Link to question 113">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-151">
<small>114 · Mock cases and electron dosimetry · Slides 151–154</small>
<h3>Why does a narrow electron cutout change the PDD?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-179.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 151. Why does a narrow electron cutout change the PDD?" src="/assets/oral-figures/graphic-179.webp"><span>Slide 151 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-180.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 152. Why does a narrow electron cutout change the PDD?" src="/assets/oral-figures/graphic-180.webp"><span>Slide 152 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-181.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 153. Why does a narrow electron cutout change the PDD?" src="/assets/oral-figures/graphic-181.webp"><span>Slide 153 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-182.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 4 from slide 154. Why does a narrow electron cutout change the PDD?" src="/assets/oral-figures/graphic-182.webp"><span>Slide 154 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Electrons scatter away without equal replacement from neighboring tracks. Output can fall and the maximum can shift toward the surface. Measure the clinical combination.</p></details>
<a class="permalink" href="#slide-151" aria-label="Link to question 114">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-155">
<small>115 · Mock cases and electron dosimetry · Slides 155–157</small>
<h3>How do applicator size and air gap affect an electron edge?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-183.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 155. How do applicator size and air gap affect an electron edge?" src="/assets/oral-figures/graphic-183.webp"><span>Slide 155 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-184.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 156. How do applicator size and air gap affect an electron edge?" src="/assets/oral-figures/graphic-184.webp"><span>Slide 156 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-185.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 157. How do applicator size and air gap affect an electron edge?" src="/assets/oral-figures/graphic-185.webp"><span>Slide 157 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-186.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 4 from slide 157. How do applicator size and air gap affect an electron edge?" src="/assets/oral-figures/graphic-186.webp"><span>Slide 157 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The applicator controls scattered fluence. Air travel magnifies angular spread, often widening the penumbra. Compare profiles at matched depths for the actual cone and gap.</p></details>
<a class="permalink" href="#slide-155" aria-label="Link to question 115">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-158">
<small>116 · Mock cases and electron dosimetry · Slides 158–159</small>
<h3>Why can a simple inverse-square calculation fail for electrons?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-187.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 158. Why can a simple inverse-square calculation fail for electrons?" src="/assets/oral-figures/graphic-187.webp"><span>Slide 158 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-188.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 159. Why can a simple inverse-square calculation fail for electrons?" src="/assets/oral-figures/graphic-188.webp"><span>Slide 159 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The effective source depends on energy, cone and field. Use measured air-gap factors or a validated effective SSD method within its commissioned range.</p></details>
<a class="permalink" href="#slide-158" aria-label="Link to question 116">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-160">
<small>117 · Mock cases and electron dosimetry · Slides 160–163</small>
<h3>How can an irregular entrance surface alter electron dose?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-189.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 161. How can an irregular entrance surface alter electron dose?" src="/assets/oral-figures/graphic-189.webp"><span>Slide 161 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-190.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 162. How can an irregular entrance surface alter electron dose?" src="/assets/oral-figures/graphic-190.webp"><span>Slide 162 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-191.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 163. How can an irregular entrance surface alter electron dose?" src="/assets/oral-figures/graphic-191.webp"><span>Slide 163 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Surface slope changes effective path length and lateral scatter. Inspect hot and cold regions near steps and folds. Test a reproducible compensating surface in the intended geometry.</p></details>
<a class="permalink" href="#slide-160" aria-label="Link to question 117">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-164">
<small>118 · Mock cases and electron dosimetry · Slides 164–165</small>
<h3>How do bone and air affect electron penetration?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-192.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 164. How do bone and air affect electron penetration?" src="/assets/oral-figures/graphic-192.webp"><span>Slide 164 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-193.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 165. How do bone and air affect electron penetration?" src="/assets/oral-figures/graphic-193.webp"><span>Slide 165 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Bone generally increases stopping per unit path while an air gap reduces it. Scattering changes locally as well. Check both distal range and lateral redistribution at interfaces.</p></details>
<a class="permalink" href="#slide-164" aria-label="Link to question 118">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-166">
<small>119 · Mock cases and electron dosimetry · Slides 166–168</small>
<h3>How do you choose an electron field junction?</h3>
<div class="visuals" data-local="195"><a class="graphic" href="/assets/oral-figures/graphic-194.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 166. How do you choose an electron field junction?" src="/assets/oral-figures/graphic-194.webp"><span>Slide 166 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-196.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 168. How do you choose an electron field junction?" src="/assets/oral-figures/graphic-196.webp"><span>Slide 168 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Inspect composite profiles at surface and target depth. Compare gaps and overlaps including realistic positioning error. A junction that looks uniform at one depth may fail elsewhere.</p></details>
<a class="permalink" href="#slide-166" aria-label="Link to question 119">Link to question</a>
</section>
<section class="oral-card" data-topic="7" id="slide-169">
<small>120 · Mock cases and electron dosimetry · Slides 169–172</small>
<h3>What causes an elevated dose near an internal metal shield?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-2.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 171. What causes an elevated dose near an internal metal shield?" src="/assets/oral-figures/graphic-2.webp"><span>Slide 171 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-198.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 169. What causes an elevated dose near an internal metal shield?" src="/assets/oral-figures/graphic-198.webp"><span>Slide 169 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Electron backscatter from high-Z material raises the upstream dose. Evaluate a low-Z interface layer and measure under the intended clinical conditions.</p></details>
<a class="permalink" href="#slide-169" aria-label="Link to question 120">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-175">
<small>121 · Volumes, algorithms and dose calculations · Slides 175–176</small>
<h3>What distinction did ICRU 62 add to a simple CTV-to-PTV expansion?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-199.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 175. What distinction did ICRU 62 add to a simple CTV-to-PTV expansion?" src="/assets/oral-figures/graphic-199.webp"><span>Slide 175 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Separate internal changes in target position and shape from setup uncertainty. Consider correlations and image guidance when combining them. An organ at risk may need a planning risk volume.</p></details>
<a class="permalink" href="#slide-175" aria-label="Link to question 121">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-177">
<small>122 · Volumes, algorithms and dose calculations · Slide 177</small>
<h3>How is wedge angle defined?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-201.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 177. How is wedge angle defined?" src="/assets/oral-figures/graphic-201.webp"><span>Slide 177 ↗</span></a></div>
<details><summary>Show study answer</summary><p>At a specified depth it describes the tilt of an isodose line relative to a line perpendicular to the central axis. State the depth and field conditions.</p></details>
<a class="permalink" href="#slide-177" aria-label="Link to question 122">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-178">
<small>123 · Volumes, algorithms and dose calculations · Slide 178</small>
<h3>How does the hinge angle relate to two equally weighted wedged fields?</h3>
<div class="visuals" data-local="202,203"><a class="graphic related" href="/assets/oral-figures/graphic-201.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 177. How does the hinge angle relate to two equally weighted wedged fields?" src="/assets/oral-figures/graphic-201.webp"><span>Related figure · Slide 177 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>The hinge angle is the angle between central axes. For ideal symmetric geometry the approximate wedge angle is 90° minus half the hinge angle. Check the actual composite dose.</p></details>
<a class="permalink" href="#slide-178" aria-label="Link to question 123">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-179">
<small>124 · Volumes, algorithms and dose calculations · Slide 179</small>
<h3>Why can two equally weighted opposed pairs yield different midpoint doses?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-204.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 179. Why can two equally weighted opposed pairs yield different midpoint doses?" src="/assets/oral-figures/graphic-204.webp"><span>Slide 179 ↗</span></a></div>
<details><summary>Show study answer</summary><p>An SSD plan may be weighted at each beam’s dose maximum. An isocentric plan may assign weights at a shared point. Convert both to the same reference before comparing.</p></details>
<a class="permalink" href="#slide-179" aria-label="Link to question 124">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-181">
<small>125 · Volumes, algorithms and dose calculations · Slides 181–186</small>
<h3>Why do dose changes at a dense interface depend on beam energy?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-4.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 181. Why do dose changes at a dense interface depend on beam energy?" src="/assets/oral-figures/graphic-4.webp"><span>Slide 181 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-205.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 181. Why do dose changes at a dense interface depend on beam energy?" src="/assets/oral-figures/graphic-205.webp"><span>Slide 181 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Interaction probabilities and secondary particle ranges change with energy and material. Compton scattering predominates in soft tissue at clinical MV energies, with increasing pair production at higher energies and atomic numbers.</p></details>
<a class="permalink" href="#slide-181" aria-label="Link to question 125">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-187">
<small>126 · Volumes, algorithms and dose calculations · Slides 187–190</small>
<h3>What does a Batho correction approximate?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-211.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 187. What does a Batho correction approximate?" src="/assets/oral-figures/graphic-211.webp"><span>Slide 187 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-215.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 190. What does a Batho correction approximate?" src="/assets/oral-figures/graphic-215.webp"><span>Slide 190 ↗</span></a></div>
<details><summary>Show study answer</summary><p>It uses powers of tissue–air ratios to correct for layers of different density along the ray. It cannot model lateral electron transport adequately in a narrow lung field.</p></details>
<a class="permalink" href="#slide-187" aria-label="Link to question 126">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-191">
<small>127 · Volumes, algorithms and dose calculations · Slides 191–194</small>
<h3>Why can dose rebuild after an air cavity?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-216.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 191. Why can dose rebuild after an air cavity?" src="/assets/oral-figures/graphic-216.webp"><span>Slide 191 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-217.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 191. Why can dose rebuild after an air cavity?" src="/assets/oral-figures/graphic-217.webp"><span>Slide 191 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-218.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 3 from slide 192. Why can dose rebuild after an air cavity?" src="/assets/oral-figures/graphic-218.webp"><span>Slide 192 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-219.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 4 from slide 193. Why can dose rebuild after an air cavity?" src="/assets/oral-figures/graphic-219.webp"><span>Slide 193 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-220.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 5 from slide 194. Why can dose rebuild after an air cavity?" src="/assets/oral-figures/graphic-220.webp"><span>Slide 194 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The cavity contributes fewer upstream electrons. Re-entering tissue restores production over a finite distance. Check grid resolution and transport modeling near the distal boundary.</p></details>
<a class="permalink" href="#slide-191" aria-label="Link to question 127">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-196">
<small>128 · Volumes, algorithms and dose calculations · Slide 196</small>
<h3>Why might two organs need different DVH endpoints?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-39.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 34. Why might two organs need different DVH endpoints?" src="/assets/oral-figures/graphic-39.webp"><span>Related figure · Slide 34 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A small high-dose region can compromise a serial pathway such as cord. In a parallel organ such as lung, mean dose and irradiated volume can better represent loss of function. Match endpoint and fractionation.</p></details>
<a class="permalink" href="#slide-196" aria-label="Link to question 128">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-197">
<small>129 · Volumes, algorithms and dose calculations · Slide 197</small>
<h3>What would you verify before applying a lung V20 limit?</h3>
<div class="visuals" data-local="225"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Confirm fractionation, lung definition and target subtraction, whether the metric is relative or absolute, and whether the plan includes all courses specified in the protocol.</p></details>
<a class="permalink" href="#slide-197" aria-label="Link to question 129">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-198">
<small>130 · Volumes, algorithms and dose calculations · Slides 198–199</small>
<h3>Two fields deliver 200 cGy in a 3 to 1 dose ratio. At 0.98 cGy/MU each, what are their MU values?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-226.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 198. Two fields deliver 200 cGy in a 3 to 1 dose ratio. At 0.98 cGy/MU each, what are their MU values?" src="/assets/oral-figures/graphic-226.webp"><span>Slide 198 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The fields contribute 150 and 50 cGy. Divide separately by 0.98 to obtain 153.06 and 51.02 MU before rounding. Check the reconstructed dose after rounding.</p></details>
<a class="permalink" href="#slide-198" aria-label="Link to question 130">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-200">
<small>131 · Volumes, algorithms and dose calculations · Slides 200–201</small>
<h3>How would you determine MU for a rectangular electron insert at the maximum?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-228.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 200. How would you determine MU for a rectangular electron insert at the maximum?" src="/assets/oral-figures/graphic-228.webp"><span>Slide 200 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Divide prescribed dose by the reference dose per MU and the commissioned cone and insert factors. Check whether the tabulated factor already includes the cone and whether the maximum shifted.</p></details>
<a class="permalink" href="#slide-200" aria-label="Link to question 131">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-202">
<small>132 · Volumes, algorithms and dose calculations · Slide 202</small>
<h3>With field size at the surface and energy fixed, how does increasing SSD affect photon PDD at depth?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-17.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 14. With field size at the surface and energy fixed, how does increasing SSD affect photon PDD at depth?" src="/assets/oral-figures/graphic-17.webp"><span>Related figure · Slide 14 ↗</span></a></div>
<details><summary>Show study answer</summary><p>PDD usually increases because the distance ratio between the maximum and the deeper point approaches one. Absolute dose per MU can still decrease.</p></details>
<a class="permalink" href="#slide-202" aria-label="Link to question 132">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-203">
<small>133 · Volumes, algorithms and dose calculations · Slide 203</small>
<h3>What is the TG-51 reference measurement depth for a 6 MV photon beam?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-68.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 66. What is the TG-51 reference measurement depth for a 6 MV photon beam?" src="/assets/oral-figures/graphic-68.webp"><span>Related figure · Slide 66 ↗</span></a></div>
<details><summary>Show study answer</summary><p>10 cm in water. Transferring a calibration to the clinical normalization point is a separate step.</p></details>
<a class="permalink" href="#slide-203" aria-label="Link to question 133">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-204">
<small>134 · Volumes, algorithms and dose calculations · Slides 204–205</small>
<h3>A photon beam is calibrated at 90 cm SSD and 10 cm depth. At 94 cm SSD, which distance enters a PDD-based calculation normalized at 10 cm?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-13.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 9. A photon beam is calibrated at 90 cm SSD and 10 cm depth. At 94 cm SSD, which distance enters a PDD-based calculation normalized at 10 cm?" src="/assets/oral-figures/graphic-13.webp"><span>Related figure · Slide 9 ↗</span></a></div>
<details><summary>Show study answer</summary><p>At the new SSD the normalization depth is 104 cm from the source. Apply (100/104)² ≈ 0.925 to transfer the reference output to that plane, then apply the appropriate depth ratio to reach 6 cm. An isocentric TPR method uses a different convention. Do not combine both corrections.</p></details>
<a class="permalink" href="#slide-204" aria-label="Link to question 134">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-206">
<small>135 · Volumes, algorithms and dose calculations · Slide 206</small>
<h3>Which field size goes into a blocked whole-brain MU check?</h3>
<div class="visuals" data-local="236"><a class="graphic related" href="/assets/oral-figures/graphic-226.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 198. Which field size goes into a blocked whole-brain MU check?" src="/assets/oral-figures/graphic-226.webp"><span>Related figure · Slide 198 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Account separately for the collimator setting and the irradiated phantom area where the method requires it. Confirm the equivalent square and the plane at which it is defined.</p></details>
<a class="permalink" href="#slide-206" aria-label="Link to question 135">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-207">
<small>136 · Volumes, algorithms and dose calculations · Slide 207</small>
<h3>A ray crosses 4 cm of water and 6 cm of lung at relative electron density 0.3. What is its radiological depth?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-37.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 32. A ray crosses 4 cm of water and 6 cm of lung at relative electron density 0.3. What is its radiological depth?" src="/assets/oral-figures/graphic-37.webp"><span>Related figure · Slide 32 ↗</span></a></div>
<details><summary>Show study answer</summary><p>The line integral is 4 + 6 × 0.3 = 5.8 cm of water equivalent for this approximation. It does not predict lateral scatter or interface dose.</p></details>
<a class="permalink" href="#slide-207" aria-label="Link to question 136">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-208">
<small>137 · Volumes, algorithms and dose calculations · Slide 208</small>
<h3>How would you check an electron treatment at extended SSD?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-241.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 208. How would you check an electron treatment at extended SSD?" src="/assets/oral-figures/graphic-241.webp"><span>Slide 208 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Use the measured gap factor or validated effective-source correction for the actual energy, insert and cone. Verify the depth and profile changes separately.</p></details>
<a class="permalink" href="#slide-208" aria-label="Link to question 137">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-209">
<small>138 · Volumes, algorithms and dose calculations · Slide 209</small>
<h3>An electron field delivers 1.015 cGy/MU at its maximum. How many MU give 240 cGy at 85%?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-10.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 7. An electron field delivers 1.015 cGy/MU at its maximum. How many MU give 240 cGy at 85%?" src="/assets/oral-figures/graphic-10.webp"><span>Related figure · Slide 7 ↗</span></a></div>
<details><summary>Show study answer</summary><p>At the prescription depth output is 1.015 × 0.85 = 0.86275 cGy/MU. Divide 240 by 0.86275 to get 278.18 MU before rounding.</p></details>
<a class="permalink" href="#slide-209" aria-label="Link to question 138">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-210">
<small>139 · Volumes, algorithms and dose calculations · Slide 210</small>
<h3>Can a 3 cm circular cutout use the open 6 cm cone data unchanged?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-181.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 153. Can a 3 cm circular cutout use the open 6 cm cone data unchanged?" src="/assets/oral-figures/graphic-181.webp"><span>Related figure · Slide 153 ↗</span></a></div>
<details><summary>Show study answer</summary><p>No. Restricted scatter can change output and depth dose. Check the commissioned range and obtain patient-specific measurements if needed.</p></details>
<a class="permalink" href="#slide-210" aria-label="Link to question 139">Link to question</a>
</section>
<section class="oral-card" data-topic="8" id="slide-211">
<small>140 · Volumes, algorithms and dose calculations · Slide 211</small>
<h3>How does the square-root method estimate output for a rectangular electron field?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-187.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 158. How does the square-root method estimate output for a rectangular electron field?" src="/assets/oral-figures/graphic-187.webp"><span>Related figure · Slide 158 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Use the geometric mean of the two corresponding square-field factors under identical conditions. Validate the approximation for the aspect ratio, energy and cone before use.</p></details>
<a class="permalink" href="#slide-211" aria-label="Link to question 140">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-213">
<small>141 · QA and imaging · Slide 213</small>
<h3>How do TG-40, TG-142 and MPPG 8 relate?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-108.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 101. How do TG-40, TG-142 and MPPG 8 relate?" src="/assets/oral-figures/graphic-108.webp"><span>Related figure · Slide 101 ↗</span></a></div>
<details><summary>Show study answer</summary><p>TG-40 outlined broad QA practice. TG-142 extended accelerator tests to modern delivery systems. Use current MPPG 8.b guidance and technique-specific risk assessment to define the local program.</p></details>
<a class="permalink" href="#slide-213" aria-label="Link to question 141">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-214">
<small>142 · QA and imaging · Slide 214</small>
<h3>What should daily readiness checks establish?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-244.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 214. What should daily readiness checks establish?" src="/assets/oral-figures/graphic-244.webp"><span>Slide 214 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-245.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 214. What should daily readiness checks establish?" src="/assets/oral-figures/graphic-245.webp"><span>Slide 214 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Confirm safety functions, output constancy, localization and relevant imaging functions against baseline. Identify who reviews an exception and when a mode must be held.</p></details>
<a class="permalink" href="#slide-214" aria-label="Link to question 142">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-215">
<small>143 · QA and imaging · Slide 215</small>
<h3>Give examples of four machine QA categories.</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-246.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 215. Give examples of four machine QA categories." src="/assets/oral-figures/graphic-246.webp"><span>Slide 215 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Dosimetry includes output. Mechanics includes jaw positions. Imaging includes registration accuracy. Safety includes interlock checks. Match test frequencies to applicable guidance and local use.</p></details>
<a class="permalink" href="#slide-215" aria-label="Link to question 143">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-216">
<small>144 · QA and imaging · Slide 216</small>
<h3>What does a comprehensive annual review add to frequent constancy tests?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-98.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 92. What does a comprehensive annual review add to frequent constancy tests?" src="/assets/oral-figures/graphic-98.webp"><span>Related figure · Slide 92 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Re-establish traceable reference dosimetry, compare depth and profile data with commissioning, evaluate delivery performance and review trends, service and outstanding deviations.</p></details>
<a class="permalink" href="#slide-216" aria-label="Link to question 144">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-217">
<small>145 · QA and imaging · Slide 217</small>
<h3>Which instruments would you choose for reference output and image quality?</h3>
<div class="visuals" data-local=""><a class="graphic related" href="/assets/oral-figures/graphic-75.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 73. Which instruments would you choose for reference output and image quality?" src="/assets/oral-figures/graphic-75.webp"><span>Related figure · Slide 73 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Use a calibrated chamber and electrometer in water with temperature and pressure measurements for reference dosimetry. Use a phantom with known geometry and contrast inserts for imaging.</p></details>
<a class="permalink" href="#slide-217" aria-label="Link to question 145">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-218">
<small>146 · QA and imaging · Slide 218</small>
<h3>A 720 mm CT field uses 512 pixels across. What does that imply?</h3>
<div class="visuals" data-local="249"><a class="graphic related" href="/assets/oral-figures/graphic-19.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 17. A 720 mm CT field uses 512 pixels across. What does that imply?" src="/assets/oral-figures/graphic-19.webp"><span>Related figure · Slide 17 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Pixel spacing is 1.40625 mm. Finer sampling alone does not guarantee better resolution. In extended fields check contour integrity and CT-number fidelity before calculation.</p></details>
<a class="permalink" href="#slide-218" aria-label="Link to question 146">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-219">
<small>147 · QA and imaging · Slide 219</small>
<h3>Why register brain MR to planning CT?</h3>
<div class="visuals" data-local="250"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>MR can delineate soft tissue. CT supplies geometry and density information. Check distortion, acquisition position and landmark alignment near the target.</p></details>
<a class="permalink" href="#slide-219" aria-label="Link to question 147">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-220">
<small>148 · QA and imaging · Slide 220</small>
<h3>What does a modulation transfer curve describe?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-251.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 220. What does a modulation transfer curve describe?" src="/assets/oral-figures/graphic-251.webp"><span>Slide 220 ↗</span></a><a class="graphic" href="/assets/oral-figures/graphic-252.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 2 from slide 220. What does a modulation transfer curve describe?" src="/assets/oral-figures/graphic-252.webp"><span>Slide 220 ↗</span></a></div>
<details><summary>Show study answer</summary><p>It plots transferred contrast against spatial frequency. Compare frequencies at the same modulation level. High-frequency response alone does not predict low-contrast visibility in noise.</p></details>
<a class="permalink" href="#slide-220" aria-label="Link to question 148">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-221">
<small>149 · QA and imaging · Slide 221</small>
<h3>How does an indirect MV portal detector form an image?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-253.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 221. How does an indirect MV portal detector form an image?" src="/assets/oral-figures/graphic-253.webp"><span>Slide 221 ↗</span></a></div>
<details><summary>Show study answer</summary><p>A metal layer generates secondary electrons, a scintillator converts deposited energy to light, and photodiodes convert light to charge for array readout. Scatter and optical spread affect resolution.</p></details>
<a class="permalink" href="#slide-221" aria-label="Link to question 149">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-222">
<small>150 · QA and imaging · Slide 222</small>
<h3>Define helical pitch and explain a motion artifact.</h3>
<div class="visuals" data-local="254,255"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Pitch equals table travel per rotation divided by nominal total collimation. Irregular breathing can cause missing or duplicated anatomy in reconstructed bins. Check temporal coverage and the trace.</p></details>
<a class="permalink" href="#slide-222" aria-label="Link to question 150">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-223">
<small>151 · QA and imaging · Slide 223</small>
<h3>How do a radiograph and a digitally reconstructed radiograph differ?</h3>
<div class="visuals" data-local="256"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>A radiograph measures transmitted radiation. A DRR projects CT data through a virtual imaging geometry. Verify magnification, orientation and the anatomy represented in the CT.</p></details>
<a class="permalink" href="#slide-223" aria-label="Link to question 151">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-224">
<small>152 · QA and imaging · Slide 224</small>
<h3>When is a maximum-intensity projection misleading for lung motion?</h3>
<div class="visuals" data-local="257,258,259,260,261"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>It retains the highest voxel value across phases. Adjacent dense tissue can obscure a lesion, and missing respiratory phases can truncate the apparent envelope. Inspect each phase.</p></details>
<a class="permalink" href="#slide-224" aria-label="Link to question 152">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-225">
<small>153 · QA and imaging · Slide 225</small>
<h3>How would you interpret a CT quality phantom?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-262.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 225. How would you interpret a CT quality phantom?" src="/assets/oral-figures/graphic-262.webp"><span>Slide 225 ↗</span></a></div>
<details><summary>Show study answer</summary><p>Match inserts to their known geometry and materials. Measure uniformity, noise, number accuracy and resolution separately. Compare with the same acquisition and reconstruction settings.</p></details>
<a class="permalink" href="#slide-225" aria-label="Link to question 153">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-226">
<small>154 · QA and imaging · Slide 226</small>
<h3>How would you commission optical surface guidance?</h3>
<div class="visuals" data-local="263"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Test known translations and rotations, field of view, region selection, occlusion, latency and beam hold. Verify agreement with independent internal imaging and document where the surface is a poor surrogate.</p></details>
<a class="permalink" href="#slide-226" aria-label="Link to question 154">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-227">
<small>155 · QA and imaging · Slide 227</small>
<h3>How do you distinguish common brain MR contrasts?</h3>
<div class="visuals" data-local="264"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>CSF usually appears dark on T1, bright on T2 and suppressed on FLAIR. Compare matched pre- and postcontrast T1 images to identify enhancement. Verify sequence metadata.</p></details>
<a class="permalink" href="#slide-227" aria-label="Link to question 155">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-228">
<small>156 · QA and imaging · Slide 228</small>
<h3>What can two windows of the same head CT reveal?</h3>
<div class="visuals" data-local="265,266"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>A narrow brain window emphasizes small soft-tissue differences. A broader bone window preserves detail at high attenuation. Stored HU remain unchanged.</p></details>
<a class="permalink" href="#slide-228" aria-label="Link to question 156">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-229">
<small>157 · QA and imaging · Slide 229</small>
<h3>Why use a bowtie filter in CT?</h3>
<div class="visuals" data-local=""><a class="graphic" href="/assets/oral-figures/graphic-267.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 229. Why use a bowtie filter in CT?" src="/assets/oral-figures/graphic-267.webp"><span>Slide 229 ↗</span></a></div>
<details><summary>Show study answer</summary><p>It attenuates peripheral rays more strongly to match a typical patient contour, reduce peripheral exposure and moderate detector signal variation. Off-centering degrades that match.</p></details>
<a class="permalink" href="#slide-229" aria-label="Link to question 157">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-230">
<small>158 · QA and imaging · Slide 230</small>
<h3>For detector pitch of 1 mm, what is the Nyquist frequency?</h3>
<div class="visuals" data-local="268"><a class="graphic related" href="/assets/oral-figures/graphic-251.webp" target="_blank" rel="noopener"><img loading="lazy" alt="Masterbank figure 1 from slide 220. For detector pitch of 1 mm, what is the Nyquist frequency?" src="/assets/oral-figures/graphic-251.webp"><span>Related figure · Slide 220 ↗</span></a><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>One divided by twice the pitch gives 0.5 cycles/mm. Higher frequencies can alias to lower apparent frequencies without adequate pre-sampling filtering.</p></details>
<a class="permalink" href="#slide-230" aria-label="Link to question 158">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-231">
<small>159 · QA and imaging · Slide 231</small>
<h3>What matters in proton planning near the posterior fossa?</h3>
<div class="visuals" data-local="269"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Use reproducible immobilization and accurate CT–MR registration. Evaluate range and setup scenarios near the brainstem and cochleae, including uncertainty at bone and air interfaces.</p></details>
<a class="permalink" href="#slide-231" aria-label="Link to question 159">Link to question</a>
</section>
<section class="oral-card" data-topic="9" id="slide-232">
<small>160 · QA and imaging · Slide 232</small>
<h3>How would you assess an abdominal target near a moving bowel loop?</h3>
<div class="visuals" data-local="270"><button type="button" class="load-local">Load original images from your PowerPoint</button></div>
<details><summary>Show study answer</summary><p>Review motion, filling and day-to-day anatomy. Trace beam paths, inspect high-dose gradients around bowel and identify the imaging finding that would trigger clinical reassessment.</p></details>
<a class="permalink" href="#slide-232" aria-label="Link to question 160">Link to question</a>
</section>
</div>


<p id="local-tools" hidden><button id="attach" type="button">Load private figures</button> <input type="file" id="source-file" accept=".pptx" hidden><span id="load-status" role="status">Choose MASTER_QUESTION_BANK.pptx to display clinical images in this tab. The file stays on your device.</span></p>

<details id="master-deck">
<summary>View the original PowerPoint · 233 slides</summary>
<p>Use the slide numbers on each question to find the original figures. The deck requires Google Drive access. You can use all practice questions without signing in.</p>
<a href="https://drive.google.com/file/d/1Y3Fh86cfWghpglM3Qb72ycRlqivYbi3e/view" target="_blank" rel="noopener noreferrer">Open the Master Question Bank in Google Drive</a>
<iframe title="Master Question Bank PowerPoint preview" data-src="https://drive.google.com/file/d/1Y3Fh86cfWghpglM3Qb72ycRlqivYbi3e/preview" referrerpolicy="no-referrer" allowfullscreen></iframe>
</details>

Practice aloud before revealing each answer. These 160 unofficial practice cards follow the Master Question Bank slide order. Related slides share a card. Some answers supplement the original material. Verify current guidance and local policy before clinical use.

<script defer src="/assets/oral-practice.js?v=cards1"></script>
