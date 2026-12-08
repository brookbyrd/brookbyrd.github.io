# Effective Field Sizes & Field Matching

## Content Outline

<ol class="chapter-outline" style="list-style:none" role="list">
<li><a href="#effective-field-sizes">1 Effective Field Sizes</a></li>
<li><a href="#equivalent-square-field">1.1 Equivalent Square Field</a></li>
<li><a href="#equivalent-circular-field">1.2 Equivalent Circular Field</a></li>
<li><a href="#source-figure">1.3 Field size and scatter factors</a></li>
<li><a href="#field-matching-equations">2 Field Matching Equations</a></li>
<li><a href="#match-at-depth">2.1 Match-at-Depth</a></li>
<li><a href="#clinical-meaning">2.2 Clinical Meaning</a></li>
<li><a href="#hinge-angle">3 Hinge Angle</a></li>
<li><a href="#clinical-meaning_1">3.1 Clinical Meaning</a></li>
<li><a href="#half-beam-block-technique">3.2 Half-Beam Block Technique</a></li>
<li><a href="#spinal-field-collimator-rotation">3.3 Spinal Field Collimator Rotation</a></li>
<li><a href="#brain-field-couch-rotation">3.4 Brain Field Couch Rotation</a></li>
<li><a href="#clinical-meaning_2">3.5 Clinical Meaning</a></li>
<li><a href="#board-pearls">4 Board Pearls</a></li>
<li><a href="#chapter-practice">5 ABR-style practice questions</a></li>
</ol>




## 1 Effective Field Sizes { #effective-field-sizes }

### 1.1 Equivalent Square Field { #equivalent-square-field }
The equivalent square field size is used to convert a rectangular field into an equivalent square field for scatter calculations.

$$  
a = \frac{4A}{P}  
$$

where:

- $a$ = equivalent square side length
    
- $A$ = field area
    
- $P$ = field perimeter
    

---


### 1.2 Equivalent Circular Field { #equivalent-circular-field }
The equivalent circular field radius is:

$$  
r = \frac{4}{\sqrt{\pi}}\frac{A}{P}  
$$

where:

- $r$ = equivalent circle radius
    
- $A$ = field area
    
- $P$ = field perimeter
    

---




<figure id="source-figure" class="chapter-figure"><a href="/assets/chapter-figures/figure-70.webp"><img src="/assets/chapter-figures/figure-70.webp" loading="lazy" alt="Field size and scatter factors"></a><figcaption><strong>1.3 Field size and scatter factors</strong><br><a href="/Textbooks/IAEA%20Medical%20physics%20book.pdf#page=217">IAEA, Radiation Oncology Physics, FIG. 6.8, PDF p. 217</a></figcaption></figure>

## 2 Field Matching Equations { #field-matching-equations }

### 2.1 Match-at-Depth { #match-at-depth }
The gap required to achieve field matching at depth is:

$$  
S = \frac{L_1}{2}\left(\frac{z}{SSD}\right)  
+  
\frac{L_2}{2}\left(\frac{z}{SSD}\right)  
$$

where:

- $S$ = surface gap
    
- $L_1$ = length of first field
    
- $L_2$ = length of second field
    
- $z$ = depth of match
    
- $SSD$ = source-to-surface distance
    


### 2.2 Clinical Meaning { #clinical-meaning }
- Used when matching adjacent photon fields.
    
- Creates perfect field matching at a specified depth.
    
- Prevents overlap (hot spots) and separation (cold spots).
    

---


## 3 Hinge Angle { #hinge-angle }
For two intersecting beams:

$$  
\phi = 90^\circ - \frac{\theta}{2}  
$$

where:

- $\phi$ = hinge angle between central axes
    
- $\theta$ = desired wedge angle
    


### 3.1 Clinical Meaning { #clinical-meaning_1 }
- Used in wedge pair calculations.
    
- Commonly tested on board examinations.
    

---

# Craniospinal Irradiation (CSI)


### 3.2 Half-Beam Block Technique { #half-beam-block-technique }
Half-beam blocking (HBB) is used to eliminate beam divergence between the cranial and spinal fields.

---


### 3.3 Spinal Field Collimator Rotation { #spinal-field-collimator-rotation }
# $$  
\theta_{collimator}

\tan^{-1}  
\left(  
\frac{L_{spine}}  
{2 \times SSD_{spine}}  
\right)  
$$

where:

- $L_{spine}$ = spinal field length
    
- $SSD_{spine}$ = spinal field SSD
    

---


### 3.4 Brain Field Couch Rotation { #brain-field-couch-rotation }
# $$  
\theta_{couch}

\tan^{-1}  
\left(  
\frac{L_{brain}}  
{2 \times SAD_{brain}}  
\right)  
$$

where:

- $L_{brain}$ = brain field length
    
- $SAD_{brain}$ = brain field SAD
    


### 3.5 Clinical Meaning { #clinical-meaning_2 }
- Eliminates field divergence at the craniospinal junction.
    
- Produces geometric matching between brain and spine fields.
    
- Historically important for conventional CSI techniques.
    

---


## 4 Board Pearls { #board-pearls }
!!! tip "Exam Tip"


Equivalent Square:

$$
a = \frac{4A}{P}
$$

Match-at-Depth:

$$
S = \frac{L_1 z}{2SSD} + \frac{L_2 z}{2SSD}
$$

Hinge Angle:

$$
\phi = 90^\circ - \frac{\theta}{2}
$$

Craniospinal Junction Matching:

- Use half-beam blocking to eliminate divergence.

## 5 ABR-style practice questions { #chapter-practice }

<details><summary>What equivalent square does the area-to-perimeter method assign to a 5 by 20 cm rectangle?</summary><p>The area is 100 square centimeters and the perimeter is 50 cm. Four times area divided by perimeter gives 8 cm.</p></details>

<details><summary>If a rectangle is rotated by 90 degrees, what happens to its area-to-perimeter equivalent square?</summary><p>It stays the same because both area and perimeter are unchanged.</p></details>

<details><summary>Why can two adjacent fields that meet at the surface overlap at depth?</summary><p>The beam edges diverge. Matching at a chosen depth requires accounting for both fields’ divergence.</p></details>
