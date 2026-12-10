/* Chapter list, sections and thumbnail art */
(function () {
  const bg = (a, b) => `<defs><linearGradient id="g${a.slice(1)}${b.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="150" fill="url(#g${a.slice(1)}${b.slice(1)})"/>`;
  const S = (a, b, body) => `<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg(a, b)}${body}</svg>`;
  const W = 'stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"';
  const arrow = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 11; return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M${x2} ${y2}L${x2 - L * Math.cos(a - .45)} ${y2 - L * Math.sin(a - .45)}L${x2 - L * Math.cos(a + .45)} ${y2 - L * Math.sin(a + .45)}Z" fill="${c}"/>`; };
  const tri = (x, y) => `<path d="M${x} ${y}l-12 18h24z" fill="#fff" opacity=".9"/>`;
  const beam = (y = 90) => `<path d="M30 ${y}H170" ${W}/>${tri(30, y + 3)}${tri(170, y + 3)}`;
  const T = {
    vec: S('#ff9a8b', '#ff6a88', `${arrow(40, 120, 150, 40, '#fff')}<path d="M40 120H150V40" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 5" fill="none"/><text x="95" y="140" fill="#fff" font-size="16" font-weight="800">Fx</text><text x="156" y="88" fill="#fff" font-size="16" font-weight="800">Fy</text>`),
    mom: S('#a18cd1', '#fbc2eb', `<path d="M30 100H160" ${W}/><circle cx="30" cy="100" r="7" fill="#fff"/>${arrow(160, 40, 160, 98, '#e63946')}<path d="M60 60 A45 45 0 0 0 30 55" stroke="#fff" stroke-width="4" fill="none"/>${arrow(42, 54, 30, 56, '#fff')}<text x="70" y="128" fill="#fff" font-size="16" font-weight="800">M = F·d</text>`),
    eq: S('#84fab0', '#8fd3f4', `<rect x="70" y="55" width="60" height="45" rx="6" fill="#fff" opacity=".9"/>${arrow(100, 55, 100, 15, '#139a74')}${arrow(100, 100, 100, 140, '#e63946')}${arrow(130, 78, 180, 78, '#2f6fe4')}${arrow(70, 78, 20, 78, '#2f6fe4')}<text x="12" y="30" fill="#fff" font-size="17" font-weight="800">ΣF = 0</text>`),
    sup: S('#f6d365', '#fda085', `${beam(80)}${arrow(80, 30, 80, 76, '#e63946')}${arrow(30, 140, 30, 104, '#139a74')}${arrow(170, 140, 170, 104, '#139a74')}`),
    fbd: S('#4facfe', '#00f2fe', `<path d="M25 80H95" ${W}/><path d="M110 80H175" ${W}/><path d="M95 60V100M110 60V100" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>${arrow(95, 80, 70, 80, '#e63946')}${arrow(110, 80, 135, 80, '#e63946')}<text x="70" y="128" fill="#fff" font-size="15" font-weight="800">N  V  M</text>`),
    truss: S('#43e97b', '#38f9d7', `<path d="M25 110L65 50L105 110L145 50L180 110Z M25 110H180 M65 50H145" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/>${[25, 65, 105, 145, 180].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 50 : 110}" r="6" fill="#fff"/>`).join('')}${arrow(105, 20, 105, 44, '#e63946')}`),
    sect: S('#30cfd0', '#330867', `<path d="M25 110L65 50L105 110L145 50L180 110Z M25 110H180 M65 50H145" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M95 30L125 135" stroke="#ff385c" stroke-width="4" stroke-dasharray="8 6"/>`),
    axial: S('#fccb90', '#d57eeb', `<path d="M20 60H180" ${W}/>${arrow(90, 60, 130, 60, '#e63946')}<path d="M20 100H100V125H20Z" fill="#fff" opacity=".85"/><path d="M100 115H180V125H100Z" fill="#fff" opacity=".6"/><text x="22" y="140" fill="#fff" font-size="14" font-weight="800">N(x)</text>`),
    sfd: S('#667eea', '#764ba2', `${beam(45)}${arrow(100, 8, 100, 42, '#ffb3c1')}<path d="M30 95H100V115H170" stroke="#fff" stroke-width="3" fill="none"/><path d="M30 95V80H100V95M100 115V130H170V115" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="2"/><text x="150" y="88" fill="#fff" font-size="14" font-weight="800">V</text>`),
    udl: S('#f093fb', '#f5576c', `${beam(60)}${[40, 62, 84, 106, 128, 150].map(x => arrow(x, 25, x, 55, '#fff')).join('')}<path d="M30 25H170" stroke="#fff" stroke-width="2"/><path d="M30 100Q100 160 170 100" stroke="#fff" stroke-width="4" fill="rgba(255,255,255,.3)"/><text x="150" y="138" fill="#fff" font-size="14" font-weight="800">M</text>`),
    frame: S('#fa709a', '#fee140', `<path d="M40 125V45H160V125" stroke="#fff" stroke-width="6" stroke-linejoin="round" fill="none"/>${tri(40, 128)}${tri(160, 128)}${arrow(100, 10, 100, 40, '#7b2cbf')}`),
    stress: S('#ff758c', '#ff7eb3', `<rect x="65" y="45" width="70" height="60" rx="4" fill="#fff" opacity=".9"/>${arrow(135, 75, 185, 75, '#7b2cbf')}${arrow(65, 75, 15, 75, '#7b2cbf')}<text x="82" y="82" fill="#e63946" font-size="18" font-weight="900">σ=F/A</text>`),
    strain: S('#89f7fe', '#66a6ff', `<rect x="30" y="55" width="100" height="40" rx="4" fill="#fff" opacity=".55"/><rect x="30" y="55" width="130" height="40" rx="4" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/><text x="45" y="125" fill="#fff" font-size="17" font-weight="900">ε = δ/L</text>`),
    pois: S('#a1c4fd', '#c2e9fb', `<rect x="55" y="50" width="90" height="50" fill="none" stroke="#2f6fe4" stroke-width="3" stroke-dasharray="6 4"/><rect x="40" y="57" width="120" height="36" fill="#fff" opacity=".85"/>${arrow(160, 75, 190, 75, '#e63946')}${arrow(40, 75, 10, 75, '#e63946')}<text x="70" y="130" fill="#2f6fe4" font-size="17" font-weight="900">ν = −εlat/εax</text>`),
    smoa: S('#d4fc79', '#96e6a1', `<path d="M60 30H140V48H110V102H140V120H60V102H90V48H60Z" fill="#fff" opacity=".9" stroke="#139a74" stroke-width="2"/><path d="M40 75H160" stroke="#e63946" stroke-width="2.5" stroke-dasharray="7 5"/><text x="150" y="70" fill="#e63946" font-size="16" font-weight="900">I</text>`),
    bend: S('#fbc2eb', '#a6c1ee', `<path d="M25 70Q100 110 175 70" stroke="#fff" stroke-width="7" fill="none"/><path d="M100 30V130" stroke="#fff" stroke-width="2"/><path d="M100 40L140 40L60 120L100 120Z" fill="rgba(230,57,70,.5)"/><text x="130" y="138" fill="#fff" font-size="15" font-weight="900">σ=My/I</text>`),
    defl: S('#5ee7df', '#b490ca', `<path d="M30 50H170" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/><path d="M30 50Q100 120 170 50" stroke="#fff" stroke-width="6" fill="none"/>${tri(30, 53)}${tri(170, 53)}${arrow(100, 88, 100, 120, '#e63946')}<text x="110" y="118" fill="#fff" font-size="16" font-weight="900">v(x)</text>`),
    ecc: S('#fdfbfb', '#ebedee', `<rect x="80" y="40" width="40" height="100" fill="#2f6fe4" opacity=".3" stroke="#2f6fe4" stroke-width="2"/>${arrow(112, 5, 112, 38, '#e63946')}<path d="M100 40V140" stroke="#8a8f98" stroke-dasharray="5 4"/><text x="128" y="30" fill="#e63946" font-size="15" font-weight="900">P, e</text>`),
    shear: S('#ffecd2', '#fcb69f', `<path d="M60 30H140M60 120H140M100 30V120" stroke="#c2410c" stroke-width="5"/><path d="M100 30Q160 75 100 120" fill="rgba(230,57,70,.35)" stroke="#e63946" stroke-width="2.5"/><text x="20" y="80" fill="#c2410c" font-size="16" font-weight="900">τ=VQ/Ib</text>`),
    tors: S('#c471f5', '#fa71cd', `<rect x="20" y="60" width="160" height="34" rx="17" fill="#fff" opacity=".85"/><ellipse cx="180" cy="77" rx="10" ry="17" fill="#fff"/><path d="M150 40 A40 40 0 0 1 150 115" stroke="#fff" stroke-width="4" fill="none"/>${arrow(152, 110, 145, 118, '#fff')}<text x="30" y="135" fill="#fff" font-size="16" font-weight="900">τ = Tr/J</text>`),
    trans: S('#fddb92', '#d1fdff', `<rect x="70" y="45" width="60" height="60" fill="#fff" stroke="#2f6fe4" stroke-width="3" transform="rotate(30 100 75)"/><rect x="70" y="45" width="60" height="60" fill="none" stroke="#8a8f98" stroke-dasharray="5 4"/><text x="12" y="140" fill="#8e44ad" font-size="17" font-weight="900">σx′ , τx′y′</text>`),
    princ: S('#f6d365', '#fda085', `<rect x="70" y="45" width="60" height="60" fill="#fff" opacity=".9" transform="rotate(25 100 75)"/>${arrow(140, 55, 185, 33, '#e63946')}${arrow(60, 95, 15, 117, '#e63946')}<text x="20" y="30" fill="#fff" font-size="18" font-weight="900">σ1, σ2</text>`),
    mohr: S('#a8edea', '#fed6e3', `<path d="M15 80H190M40 20V140" stroke="#555" stroke-width="2"/><circle cx="110" cy="80" r="50" fill="rgba(142,68,173,.2)" stroke="#8e44ad" stroke-width="4"/><path d="M80 40L140 120" stroke="#e63946" stroke-width="3"/><circle cx="80" cy="40" r="5" fill="#e63946"/><circle cx="140" cy="120" r="5" fill="#e63946"/>`),
    fail: S('#e0c3fc', '#8ec5fc', `<path d="M20 130Q60 30 100 45T180 70" stroke="#fff" stroke-width="5" fill="none"/><path d="M20 130L60 40" stroke="#e63946" stroke-width="4"/><text x="64" y="38" fill="#e63946" font-size="14" font-weight="900">brittle</text><text x="130" y="95" fill="#fff" font-size="14" font-weight="900">ductile</text>`),
    buck: S('#ff9a9e', '#fecfef', `<path d="M100 25Q140 80 100 135" stroke="#fff" stroke-width="7" fill="none"/><path d="M100 25V135" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/>${arrow(100, 2, 100, 22, '#e63946')}<text x="20" y="80" fill="#fff" font-size="15" font-weight="900">π²EI/L²</text>`),
    rev: S('#fbd786', '#f7797d', `<rect x="30" y="30" width="140" height="95" rx="10" fill="#fff" opacity=".85"/><text x="52" y="72" fill="#e63946" font-size="22" font-weight="900">W1–W9</text><text x="60" y="105" fill="#555" font-size="15" font-weight="800">revision</text>`),
    design: S('#96fbc4', '#f9f586', `<rect x="40" y="35" width="120" height="85" rx="10" fill="#fff" opacity=".85"/><path d="M60 60h80M60 80h60M60 100h40" stroke="#139a74" stroke-width="5" stroke-linecap="round"/><path d="M130 95l8 8 16-18" stroke="#e63946" stroke-width="5" fill="none"/>`)
  };
  window.PARTS = [
    { id: 'A', t: 'Part A · Statics foundations', s: 'Weeks 1–2' },
    { id: 'B', t: 'Part B · Trusses', s: 'Week 2' },
    { id: 'C', t: 'Part C · Internal forces: N, V, M', s: 'Weeks 3–4' },
    { id: 'D', t: 'Part D · Stress, strain & sections', s: 'Week 5' },
    { id: 'E', t: 'Part E · Bending, deflection, axial & shear', s: 'Weeks 6–7' },
    { id: 'F', t: 'Part F · Stress transformation', s: 'Week 8' },
    { id: 'G', t: 'Part G · Failure, buckling, design & revision', s: 'Weeks 9–10' }
  ];
  const c = (id, n, t, wk, lec, part, th, blurb) => ({ id, n, t, wk, lec, part, thumb: T[th], blurb });
  window.CH = [
    c('01', 1, 'Forces & vectors', 1, 'L01', 'A', 'vec', 'Units, scalars vs vectors, resolving forces, Newton\'s laws'),
    c('02', 2, 'Moments & couples', 1, 'L02', 'A', 'mom', 'M = F·d, sign trick, couples, cross product'),
    c('03', 3, 'Equilibrium & loads', 1, 'L03', 'A', 'eq', 'ΣF = 0, ΣM = 0, friction, dead/live/environmental loads'),
    c('04', 4, 'Supports & determinate beams', 1, 'L04', 'A', 'sup', 'Roller, pin, fixed; reactions of simply supported and cantilever beams'),
    c('05', 5, 'Free body diagrams & internal forces', 2, 'L05', 'A', 'fbd', 'Cutting a body, N, V and M, sign convention'),
    c('06', 6, 'Trusses: method of joints', 2, 'L06 · L08b', 'B', 'truss', 'Pin-jointed trusses, determinacy, zero-force members'),
    c('07', 7, 'Trusses: method of sections', 2, 'L07 · L08b', 'B', 'sect', 'Cut three members, take moments cleverly'),
    c('08', 8, 'Axial force distributions', 3, 'L10', 'C', 'axial', 'N(x) along bars and columns, axial force diagrams'),
    c('09', 9, 'Shear force & bending moment diagrams', 3, 'L11', 'C', 'sfd', 'V(x), M(x) for point loads, SFD and BMD'),
    c('10', 10, 'Distributed loads & q–V–M relations', 3, 'L12', 'C', 'udl', 'UDL, triangular loads, dV/dx = −q, dM/dx = V'),
    c('11', 11, 'Internal forces in frames', 4, 'L13–L15', 'C', 'frame', 'Inclined and bent members, three-pin frames'),
    c('12', 12, 'Stress', 5, 'L16', 'D', 'stress', 'Normal, shear and bearing stress; allowable stress'),
    c('13', 13, 'Strain & Hooke\'s law', 5, 'L17', 'D', 'strain', 'Normal and shear strain, stress–strain curve, E and G'),
    c('14', 14, 'Deformation & Poisson\'s ratio', 5, 'L18', 'D', 'pois', 'δ = NL/EA, multi-segment bars, lateral strain'),
    c('15', 15, 'Second moment of area', 5, 'L19', 'D', 'smoa', 'Centroids, I of shapes, parallel axis theorem'),
    c('16', 16, 'Direct stress & bending', 6, 'L20 · L21', 'E', 'bend', 'σ = My/I, neutral axis, section modulus'),
    c('17', 17, 'Euler–Bernoulli & the elastic line', 6, 'L22', 'E', 'defl', 'EI v⁗ = q, integrate, boundary conditions'),
    c('18', 18, 'Axially loaded bars & eccentricity', 6, 'L23 · L24', 'E', 'ecc', 'Combined axial + bending, kern, no-tension'),
    c('19', 19, 'Shear stress due to shear force', 7, 'L25 · L27', 'E', 'shear', 'τ = VQ/(It), parabolic distribution, I-sections'),
    c('20', 20, 'Torsion of circular shafts', 7, 'L26 · L27', 'E', 'tors', 'τ = Tr/J, φ = TL/GJ, stepped shafts'),
    c('21', 21, 'Stress transformation', 8, 'L28 · L31', 'F', 'trans', 'Stresses on a rotated plane, sign conventions'),
    c('22', 22, 'Principal stresses', 8, 'L29 · L31', 'F', 'princ', 'σ1, σ2, θp, maximum shear stress'),
    c('23', 23, 'Mohr\'s circle', 8, 'L30 · L31', 'F', 'mohr', 'Centre, radius, rotating 2θ on the circle'),
    c('24', 24, 'Ductile & brittle failure', 9, 'L32', 'G', 'fail', 'Yield, Tresca, von Mises, Rankine'),
    c('25', 25, 'Buckling & instability', 9, 'L33', 'G', 'buck', 'Euler load, effective length, slenderness'),
    c('26', 26, 'Design principles', 9, 'L34', 'G', 'design', 'Safety factors, actions, allowable stress design checks'),
    c('27', 27, 'Term 1 revision examples', 10, 'L35', 'G', 'rev', 'Four exam-style problems linking the whole module')
  ];
  window.DOCS = {
    tutorials: { t: 'Tutorials', s: 'Your lecturer\'s tutorial sheets, every question solved step by step, with a mark scheme and the Data Book pages you need. Writable PDF copies are in the <b>pdf</b> folder of your study guide.', items: [
      { id: 'w1', t: 'Week 1 Tutorial', s: 'Moments, couples, components, 3D moments (r × F)', tag: 'W1', col: '#FF385C', f: 'tut/w1.html' },
      { id: 'w2', t: 'Week 2 Tutorial', s: 'Reactions, resultants, trusses by joints and sections', tag: 'W2', col: '#E07912', f: 'tut/w2.html' },
      { id: 'w3', t: 'Week 3 Tutorial', s: 'N, V, M equations and diagrams for beams', tag: 'W3', col: '#D4A017', f: 'tut/w3.html' },
      { id: 'w4', t: 'Week 4 Tutorial', s: 'Inclined beams and frames, hinge frames', tag: 'W4', col: '#2E9E5B', f: 'tut/w4.html' },
      { id: 'w5', t: 'Week 5 Tutorial', s: 'Stress, strain, shear, Poisson, second moment of area', tag: 'W5', col: '#1A8FA0', f: 'tut/w5.html' },
      { id: 'w6', t: 'Week 6 Tutorial', s: 'Axial deformation, flexure formula, deflection', tag: 'W6', col: '#2B6CD8', f: 'tut/w6.html' },
      { id: 'w7', t: 'Week 7 Tutorial', s: 'Shear stress VQ/It and torsion of shafts', tag: 'W7', col: '#6A4CD8', f: 'tut/w7.html' },
      { id: 'w8', t: 'Week 8 Tutorial', s: 'Stress transformation, principal stresses, Mohr', tag: 'W8', col: '#A43FC4', f: 'tut/w8.html' },
      { id: 'w9', t: 'Week 9 Tutorial', s: 'Buckling, Tresca/von Mises, design check', tag: 'W9', col: '#C23A7A', f: 'tut/w9.html' },
      { id: 'ss', t: 'Stress–Strain exercises (with procedure)', s: 'Lecturer worked procedure: ε, G, transformation, principal', tag: 'SS', col: '#555B6E', f: 'tut/ss.html' }
    ] },
    textbook: { t: 'Textbook exercises', s: 'Every exercise in Krenk &amp; Høgsberg <i>Statics and Mechanics of Structures</i> (186), sorted into the same parts as your study notes, so you can practise straight after reading. Each has the question as printed, Prof. Krenk\'s handwritten solution where released, typed step-by-step solutions (✓), and a slot for photos of your own working.', items: [
      { id: 'partA', t: 'Part A · Statics foundations', s: 'Krenk 1.1–1.20 · after notes Ch 1–5', tag: 'A', col: '#FF385C', f: 'tb/partA.html' },
      { id: 'partB', t: 'Part B · Trusses', s: 'Krenk 2.1–2.23 · after notes Ch 6–7', tag: 'B', col: '#FC642D', f: 'tb/partB.html' },
      { id: 'partC', t: 'Part C · Internal forces: N, V, M', s: 'Krenk 3.1–3.22 · after notes Ch 8–11', tag: 'C', col: '#E0A800', f: 'tb/partC.html' },
      { id: 'partD', t: 'Part D · Stress, strain & sections', s: 'Krenk 4.1, 8.1–8.4, 8.7–8.9, 9.1–9.5, 10.1–10.4 · after notes Ch 12–15', tag: 'D', col: '#00A699', f: 'tb/partD.html' },
      { id: 'partE', t: 'Part E · Bending, deflection, axial & shear', s: 'Krenk 4.2–4.17, 10.5–10.7, 11.1–11.17 · after notes Ch 16–20', tag: 'E', col: '#2B6CD8', f: 'tb/partE.html' },
      { id: 'partF', t: 'Part F · Stress transformation', s: 'Krenk 8.5, 8.6, 8.10–8.15, 9.6, 10.8 · after notes Ch 21–23', tag: 'F', col: '#7B61FF', f: 'tb/partF.html' },
      { id: 'partG', t: 'Part G · Failure, buckling, design', s: 'Krenk 5.1–5.14, 9.7–9.13 · after notes Ch 24–26', tag: 'G', col: '#C2185B', f: 'tb/partG.html' },
      { id: 'partX', t: 'Beyond ES196 (extra)', s: 'Krenk 6.1–6.16, 7.1–7.19, 10.9–10.10 · not examinable in Term 1', tag: '+', col: '#6A6A6A', f: 'tb/partX.html' }
    ] },
    exams: { t: 'Past papers & mock exams', s: 'Real ES196 past papers (2018, 2019, 2020) with full worked solutions, a pattern analysis, the official mock with its mark scheme and an original practice paper (4 × 25 marks).', items: [
      { id: 'analysis', t: 'Past-paper analysis: what always comes up', s: 'Question-by-question pattern for 2018–2020 + mock, topic frequency, exam technique', tag: 'TREND', col: '#FC642D', f: 'exam/analysis.html' },
      { id: 'y2020', t: 'Past Paper January 2020 (2 h)', s: 'Frame with UDL on column, 60° truss + strain, wind-loaded cantilever σ/τ, I-section buckling + Mohr', tag: '2020', col: '#484848', f: 'exam/y2020.html' },
      { id: 'y2019', t: 'Past Paper January 2019', s: 'Overhanging beam, truss + strain, Mohr + von Mises + eccentric load, cantilever elastic line', tag: '2019', col: '#914669', f: 'exam/y2019.html' },
      { id: 'y2018', t: 'Past Paper January 2018', s: 'Beam with couple, truss + virtual work, Mohr + Poisson, Euler buckling + tube–rod assembly', tag: '2018', col: '#007A87', f: 'exam/y2018.html' },
      { id: 'mock', t: 'Official Mock Exam', s: 'Frame, truss + buckling, Mohr + shear deflection, cantilever deflection + torsion. Full mark scheme and errata', tag: 'MOCK', col: '#FF385C', f: 'exam/mock.html' },
      { id: 'p1', t: 'Practice Paper 1 (original)', s: 'Overhanging beam, truss with a buckling member, Mohr + Tresca/von Mises, T-beam bending, shear and deflection', tag: 'P1', col: '#00A699', f: 'exam/p1.html' }
    ] }
  };
  window.PAGES = [
    { r: 'methods', f: 'pages/methods.html', t: 'Step-by-step methods' },
    { r: 'cheat', f: 'pages/cheat.html', t: 'Exam cheat sheet' },
    { r: 'databook', f: 'pages/databook.html', t: 'Data Book map' },
    { r: 'ref', f: 'pages/ref.html', t: 'Reference: glossary, corrections, sources' }
  ];
})();
