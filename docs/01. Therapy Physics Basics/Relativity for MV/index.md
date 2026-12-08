# Appendix A - Relativity for MV

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#relativity-primer">1 Relativity Primer</a></li>
<li><a href="#source-figure">1.1 Electron acceleration in a betatron</a></li>
<li><a href="#chapter-practice">2 ABR-style practice questions</a></li>
</ol>




## 1 Relativity Primer { #relativity-primer }
Define:

$$
\beta = \frac{v}{c}
$$

The exact time dilation equation is:

$$
t' = t\sqrt{1-\beta^2}
$$

The moving clock falls behind by:

$$
\Delta t = t - t'
$$

Substitute:

$$
\Delta t = t - t\sqrt{1-\beta^2}
$$

Factor out \(t\):

$$
\Delta t = t\left(1-\sqrt{1-\beta^2}\right)
$$

For \(\beta \ll 1\), use the binomial approximation:

$$
\sqrt{1-\beta^2}
\approx
1-\frac{\beta^2}{2}
$$

Therefore:

$$
\Delta t
\approx
t\left(1-\left(1-\frac{\beta^2}{2}\right)\right)
$$

$$
\boxed{
\Delta t \approx \frac{1}{2}\beta^2 t
}
$$

So the moving clock loses approximately:

$$
\frac{\Delta t}{t}   = \frac{1}{2}\beta^2
$$

of its elapsed time relative with the stationary clock.




<figure id="source-figure" class="chapter-figure"><a href="/assets/chapter-figures/figure-50.webp"><img src="/assets/chapter-figures/figure-50.webp" loading="lazy" alt="Electron acceleration in a betatron"></a><figcaption><strong>1.1 Electron acceleration in a betatron</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=173">IAEA, Radiation Oncology Physics, FIG. 5.3, PDF p. 173</a></figcaption></figure>

## 2 ABR-style practice questions { #chapter-practice }

<details><summary>What does beta equal for an electron moving at 0.8 times the speed of light?</summary><p>Beta is the speed divided by the speed of light, so it is 0.8.</p></details>

<details><summary>For beta equal to 0.8, what is the Lorentz factor?</summary><p>One divided by the square root of one minus beta squared gives about 1.67.</p></details>

<details><summary>What proper time elapses on this moving clock during a 10 ns lab interval?</summary><p>The proper interval is the lab interval divided by the Lorentz factor, or 6 ns.</p></details>
