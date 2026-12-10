/* Flashcards: chapter | front | back.  Glossary: term | meaning. */
window.FC = String.raw`
c01|Resolve F at angle θ from x|$F_x=F\cos\theta$, $F_y=F\sin\theta$
c01|Resultant of components|$R=\sqrt{R_x^2+R_y^2}$, $\theta=\tan^{-1}(R_y/R_x)$ (check the quadrant)
c01|Safest unit set|N, mm, MPa (1 MPa = 1 N/mm²); 1 kN·m = $10^6$ N·mm
c01|Newton's three laws (statics use)|1: at rest stays at rest if ΣF = 0. 2: F = ma. 3: action = reaction (equal and opposite forces on the two sides of a cut)
c01|Weight of mass m|$W=mg$, g = 9.81 m/s²
c02|Moment of a force|$M=Fd$, d = perpendicular distance from the point to the line of action. Anticlockwise +
c02|Moment by components (2D)|$M_O=xF_y-yF_x$ (Varignon)
c02|Moment in 3D|$\vec M=\vec r\times\vec F=(r_yF_z-r_zF_y,\;r_zF_x-r_xF_z,\;r_xF_y-r_yF_x)$
c02|Couple|Two equal, opposite, parallel forces: $M=Fd$, the same about every point; zero resultant force
c02|Moving a force to a new point|Add a couple equal to its moment about the new point
c03|Equilibrium in 2D|$\sum F_x=0$, $\sum F_y=0$, $\sum M=0$ (3 equations); 3D has 6
c03|Friction|$F\le\mu_sN$; equality only when slip is about to happen; F opposes the motion that would occur
c03|Hydrostatic pressure|$p=\rho gh$; acts normal to the surface; resultant = area of the pressure diagram, at its centroid
c03|Load types|Dead (permanent), imposed/live (use), environmental (wind, snow, temperature, earthquake)
c03|Two-force and three-force members|Two-force: forces collinear along the member. Three-force: lines of action meet at one point (or are parallel)
c04|Support reactions in 2D|Roller: 1 (normal). Pin: 2 ($x$, $y$). Fixed: 3 ($x$, $y$, $m$)
c04|Determinacy of a beam|Unknown reactions r vs 3 equations: r = 3 determinate (if stable), r > 3 indeterminate to degree r − 3, r < 3 mechanism
c04|Reaction-finding recipe|FBD, then $\sum M$ about one support (one unknown), then $\sum F_y$ and $\sum F_x$; check with a second moment equation
c04|Cantilever with tip load P|$y=P$, $m=PL$ at the fixed end
c05|N, V, M sign convention (lecture)|N + tension. V + downward on the right face of the left part (upward on the left face of the right part). M + sagging, plotted below the axis
c05|How to find internal forces|Cut, draw the FBD of one part with +N, +V, +M on the cut, then 3 equilibrium equations
c05|Differential relations|$dV/dx=-q$, $dM/dx=V$ (q positive downward)
c06|Truss determinacy|$m+r=2j$ (and stable); $m+r>2j$ indeterminate
c06|Zero-force rules|Unloaded joint with 2 non-collinear members: both zero. Unloaded joint with 3 members, 2 collinear: the third is zero
c06|Method of joints recipe|Reactions first; start at a joint with ≤ 2 unknowns; assume tension (arrows away from the joint); $\sum F_x$, $\sum F_y$
c07|Method of sections recipe|Cut ≤ 3 unknown members; take moments about the meeting point of two of them; use $\sum F_y$ for a diagonal
c07|Chord force from a section|$F=M/h$ (moment at the section ÷ truss depth); top chord compressed, bottom chord in tension under gravity
c08|Axial force diagram|Jumps by each point axial load; slope $dN/dx=-p$ under a distributed axial load
c08|Bar under its own weight|N grows linearly to $\rho gAL$ at the support
c09|SFD/BMD rules for point loads|V constant between loads, jumps by P at a load; M linear, kinks at loads; jumps in M only at applied couples
c09|Where is M a maximum?|Where V = 0 or changes sign (and at supports or ends of overhangs)
c09|Simply supported, central P|$y_A=y_B=P/2$, $M_{max}=PL/4$
c09|Simply supported, P at a from A (span L)|$y_A=P(L-a)/L$, $y_B=Pa/L$, $M_{max}=Pa(L-a)/L$
c10|Simply supported UDL q|$y=qL/2$ each; V linear; $M_{max}=qL^2/8$ at mid-span
c10|Cantilever UDL q|$V_{max}=qL$, $M_{max}=qL^2/2$ (hogging) at the support
c10|Triangular load (0 to $q_0$)|Resultant $q_0L/2$ at L/3 from the large end
c10|Area rules|ΔV = −(area of the load diagram); ΔM = area of the V diagram
c11|Frames: rigid corner|M carries round an unloaded rigid corner; N and V swap roles when the member turns 90°
c11|Inclined member|Resolve the loads along (N) and perpendicular to (V) the member axis
c11|Three-pin frame|4 reactions; the extra equation is M = 0 at the hinge (moments of one part about the hinge)
c12|Normal stress|$\sigma=N/A$ (tension +)
c12|Average shear stress|$\tau=V/A$; single shear uses A, double shear uses 2A
c12|Bearing stress|$\sigma_b=F/(dt)$ (projected area)
c12|Allowable stress|$\sigma_{allow}=\sigma_{fail}/\text{FoS}$
c13|Strain|$\varepsilon=\delta/L$ (no unit); $\gamma$ = change of a right angle (rad)
c13|Hooke's law|$\sigma=E\varepsilon$, $\tau=G\gamma$, $G=E/2(1+\nu)$
c13|Stress–strain curve points|Proportional limit, yield ($\sigma_Y$), strain hardening, UTS, necking, fracture
c14|Axial deformation|$\delta=NL/EA$; multi-segment: $\sum N_iL_i/E_iA_i$
c14|Poisson's ratio|$\nu=-\varepsilon_{lat}/\varepsilon_{axial}$; metals ≈ 0.3
c15|Rectangle I|$bh^3/12$ about the centroid; $bh^3/3$ about the base
c15|Circle I and J|$I=\pi d^4/64$, $J=\pi d^4/32$
c15|Parallel axis theorem|$I=I_c+Ad^2$, using each part's own centroid
c15|Centroid of a composite area|$\bar y=\sum A_i\bar y_i/\sum A_i$
c16|Bending stress|$\sigma=My/I$, $\sigma_{max}=M/Z$; NA through the centroid
c16|Rectangle section modulus|$Z=bh^2/6$
c16|Bending relation (Data Book p.119)|$\sigma/y=M/I=E/R$
c17|Elastic line (lecture, v up)|$EIv''=M$, $EIv'''=V$, $EIv''''=-q$
c17|Boundary conditions|Fixed: v = 0, v′ = 0. Pin/roller: v = 0, M = 0. Free: M = 0, V = 0
c17|Standard deflections|Cantilever tip P: $PL^3/3EI$. Cantilever UDL: $qL^4/8EI$. SS central P: $PL^3/48EI$. SS UDL: $5qL^4/384EI$
c18|Combined stress|$\sigma=N/A\pm My/I$; for an eccentric P, $M=Pe$
c18|Kern of a rectangle|No tension if $e\le h/6$ (middle third)
c19|Shear stress formula|$\tau=VQ/(It)$, $Q=A'\bar y'$ of the area beyond the cut
c19|Rectangle τ max|$1.5V/A$ at the NA; zero at the top and bottom; parabolic
c19|Circle τ max|$\tfrac43V/A$
c20|Torsion formulas|$\tau=Tr/J$, $\varphi=TL/GJ$ (Data Book p.125: $\tau/r=T/J=G\theta/L$)
c20|J of a hollow shaft|$\pi(D^4-d^4)/32$
c20|Torque sign|Right-hand rule; thumb out of the cut face is +
c21|Transformation equations|$\sigma_\theta=\tfrac{\sigma_x+\sigma_y}2+\tfrac{\sigma_x-\sigma_y}2\cos2\theta+\tau_{xy}\sin2\theta$; $\tau_\theta=-\tfrac{\sigma_x-\sigma_y}2\sin2\theta+\tau_{xy}\cos2\theta$
c21|Invariant|$\sigma_\theta+\sigma_{\theta+90}=\sigma_x+\sigma_y$
c22|Principal stresses|$\sigma_{1,2}=C\pm R$, $C=\tfrac{\sigma_x+\sigma_y}2$, $R=\sqrt{(\tfrac{\sigma_x-\sigma_y}2)^2+\tau_{xy}^2}$
c22|Principal angle|$\tan2\theta_p=2\tau_{xy}/(\sigma_x-\sigma_y)$; substitute back to see which angle gives σ₁
c22|Maximum shear|In-plane $\tau_{max}=R$ at 45° to the principal planes; absolute $\tau_{max}=(\sigma_{max}-\sigma_{min})/2$ including σ₃ = 0
c23|Mohr's circle construction|P(σx, τxy), Q(σy, −τxy), τ positive downward; centre C, radius R; element θ = circle 2θ, same sense
c24|Tresca|$\max(\lvert\sigma_1\rvert,\lvert\sigma_2\rvert,\lvert\sigma_1-\sigma_2\rvert)=\sigma_Y$ (plane stress)
c24|von Mises (plane stress)|$\sigma_v=\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}=\sigma_Y$
c24|Brittle criterion|Rankine (maximum normal stress): $\sigma_1=\sigma_{UTS}$
c25|Euler buckling|$P_{cr}=\pi^2EI_{min}/L_e^2$
c25|Effective lengths|Pin–pin L; fixed–free 2L; fixed–pin 0.7L; fixed–fixed 0.5L
c25|Slenderness|$\lambda=L_e/r$, $r=\sqrt{I/A}$; $\sigma_{cr}=\pi^2E/\lambda^2$
c26|Design check layout|Load → internal force/moment → stress (or $P_{cr}$) → compare with the allowable value → state OK / not OK
c26|ULS vs SLS|ULS: strength, collapse, buckling. SLS: deflection, cracking, vibration
c27|Exam plan (4 × 25 marks, 2 h)|≈ 30 min per question; FBD first; write units; underline final answers; Data Book open
`.trim().split('\n').map(l => { const a = l.split('|'); return { c: a[0].slice(1), f: a[1], b: a[2] }; });

window.GLOSS = String.raw`
Scalar|A quantity with magnitude only (mass, length, temperature)
Vector|A quantity with magnitude and direction (force, moment, displacement)
Resultant|The single force (and couple) equivalent to a system of forces
Moment|The turning effect of a force about a point: $M=Fd$
Couple|Two equal, opposite, parallel forces; a pure moment
Free body diagram (FBD)|A sketch of a body cut free from its supports and neighbours, with every external force and reaction shown
Equilibrium|ΣF = 0 and ΣM = 0: the body is at rest or moving uniformly
Statically determinate|All reactions and internal forces follow from the equilibrium equations alone
Statically indeterminate|More unknowns than equilibrium equations; needs deformation (compatibility) conditions
Mechanism|An unstable structure that can move without resisting
Roller support|Resists movement normal to its surface only (1 reaction)
Pin (hinge) support|Resists movement in both directions but not rotation (2 reactions)
Fixed (built-in) support|Resists movement and rotation (3 reactions)
Dead load|A permanent load (self-weight, finishes)
Imposed (live) load|A variable load from use (people, furniture, vehicles)
UDL|Uniformly distributed load, q (N/m or kN/m)
Truss|A structure of straight bars joined by pins, loaded at the joints, so the members carry axial force only
Zero-force member|A truss member with no force under the given load case
Method of joints|Equilibrium of each joint ($\sum F_x$, $\sum F_y$)
Method of sections|Equilibrium of a part cut through ≤ 3 members
Axial force N|The internal force along the member axis (tension +)
Shear force V|The internal force perpendicular to the member axis
Bending moment M|The internal couple about the axis normal to the plane of bending (sagging +)
Sagging|Bending concave upward; bottom fibres in tension
Hogging|Bending concave downward; top fibres in tension
Point of contraflexure|Where M changes sign
SFD / BMD|Shear-force diagram / bending-moment diagram
Frame|A structure with rigid joints whose members carry N, V and M
Three-pin frame|A frame with two pinned supports and an internal hinge; M = 0 at the hinge
Stress|Internal force per unit area (Pa, MPa)
Strain|Deformation per unit length (dimensionless)
Bearing stress|Contact pressure between a pin and a plate, $F/(dt)$
Young's modulus E|Slope of the linear σ–ε graph
Shear modulus G|Slope of the linear τ–γ graph; $G=E/2(1+\nu)$
Poisson's ratio ν|−(lateral strain)/(axial strain)
Yield stress $\sigma_Y$|The stress at which permanent (plastic) deformation starts
Ultimate tensile strength|The maximum engineering stress in a tensile test
Ductile|Able to deform plastically a lot before fracture (mild steel, aluminium)
Brittle|Fractures with little plastic deformation (cast iron, glass, concrete in tension)
Factor of safety|Failure value ÷ working value
Centroid|The geometric centre of an area
Second moment of area I|$\int y^2\,dA$; resistance of a section to bending (mm⁴)
Polar moment J|$\int r^2\,dA$; resistance to torsion; $J=I_x+I_y$
Parallel axis theorem|$I=I_c+Ad^2$
Neutral axis|The line in a bent section where σ = 0; through the centroid in pure bending
Section modulus Z|$I/y_{max}$
Elastic line|The deflected shape v(x) of a beam axis
Flexural rigidity EI|The bending stiffness of a beam
Eccentricity e|The offset of an axial load from the centroid
Kern (core)|The zone where a compressive load gives no tension anywhere (middle third for a rectangle)
First moment of area Q|$A'\bar y'$ of the area beyond a level; used in $\tau=VQ/It$
Torque T|An internal moment about the member axis
Angle of twist φ|The relative rotation of two shaft sections, $TL/GJ$
Plane stress|$\sigma_z=\tau_{xz}=\tau_{yz}=0$
Principal stresses|The maximum and minimum normal stresses; zero shear on their planes
Principal planes|The planes on which the principal stresses act
Mohr's circle|A graphical picture of the stress transformation
Tresca criterion|Yield when the maximum shear stress reaches $\sigma_Y/2$
von Mises criterion|Yield when the distortion-energy (equivalent) stress reaches $\sigma_Y$
Rankine criterion|Brittle fracture when σ₁ reaches the tensile strength
Buckling|Sudden sideways instability of a compressed member
Critical load $P_{cr}$|The Euler load at which a perfect strut buckles
Effective length $L_e$|The length of the equivalent pin-ended strut (K × L)
Slenderness ratio|$L_e/r$, with $r=\sqrt{I/A}$ the radius of gyration
ULS / SLS|Ultimate limit state (strength) / serviceability limit state (deflection, cracking)
`.trim().split('\n').map(l => l.split('|'));
