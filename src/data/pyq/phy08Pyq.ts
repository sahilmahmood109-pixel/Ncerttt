import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Two planets ${P}_1$ and ${P}_2$ with equal mass have radii ${R}_1$ and ${R}_2$, respectively, where ${R}_2=\\frac{{R}_1}{2}$. The escape speeds of ${P}_1$ and ${P}_2$ are ${v}_1$ and ${v}_2$, respectively. Then $\\frac{{v}_2}{{v}_1}$ is:",
    [
      "2",
      "$\\frac{1}{\\sqrt{2}}$",
      "1",
      "$\\sqrt{2}$"
    ],
    4,
    "RE-NEET 2026 · Escape Speed And Motion of Satellites",
    "$$\\begin{aligned}&{V}_{e}=\\sqrt{2gR}=\\sqrt{\\frac{2GM}{R}} \\\\ &{V}_{e}\\propto\\frac{1}{\\sqrt{R}}[\\because M=\\text{constant}] \\\\ &\\frac{{V}_{e2}}{{V}_{e1}}=\\sqrt{\\frac{{R}_1}{{R}_2}}=\\sqrt{2}\\end{aligned}$$"
  ],
  [
    "In a solar system, the time-period of revolution of a planet tracing a circular orbit of radius $R$ is proportional to:",
    [
      "${R}^3$",
      "${R}^{1/2}$",
      "${R}^{3/2}$",
      "${R}^2$"
    ],
    3,
    "RE-NEET 2026 · Keplers Law And Universal Law of Gravitation",
    "In planetary motion\n\n$$\\begin{aligned}&{T}^2\\propto{R}^3 \\\\ &T\\propto{R}^{3/2}\\end{aligned}$$"
  ],
  [
    "The amount of work done to raise a mass ' $m$ ' from the surface of the Earth to a height equal to the radius of the Earth ' $R$ ' will be",
    [
      "$2mgR$",
      "$mg\\frac{R}{4}$",
      "$mgR$",
      "$mg\\frac{R}{2}$"
    ],
    4,
    "NEET 2026 · Gravitational Potential And Gravitational Potential Energy",
    "W.D. $={U}_2-{U}_1$\n\n$$\\begin{aligned}&=-\\frac{GMm}{R+R}-(\\frac{-GMm}{R}) \\\\ &=-\\frac{GMm}{2R}+\\frac{GMm}{R} \\\\ &=\\frac{GMm}{2R}=\\frac{mgR}{2}\\end{aligned}$$"
  ],
  [
    "The radius of Martian orbit around the Sun is about 4 times the radius of the orbit of Mercury. The Martian year is 687 Earth days. Then which of the following is the length of 1 year on Mercury?",
    [
      "172 earth days",
      "124 earth days",
      "88 earth days",
      "225 earth days"
    ],
    3,
    "NEET 2025 · Keplers Law And Universal Law of Gravitation",
    "To determine the length of one year on Mercury, we use Kepler's Third Law, which states that the square of the orbital period $T$ is proportional to the cube of the mean radius $R$ of the orbit:\n\n${T}^2\\propto{R}^3$\n\nGiven:\n\nThe radius of Mars' orbit around the Sun, $R'=4R$, where $R$ is the radius of Mercury's orbit.\n\nThe Martian year $T'=687$ Earth days.\n\nFirst, apply Kepler's Third Law to find the ratio of the orbital periods:\n\n${(\\frac{T'}{T})}^2={(\\frac{R'}{R})}^3={(\\frac{4R}{R})}^3={4}^3=64$\n\nFrom this, we can solve for the ratio of the periods:\n\n$\\frac{T'}{T}=8$\n\nThis means that Mars takes 8 times longer to orbit the Sun compared to Mercury. Therefore, the length of one year on Mercury is:\n\n$T=\\frac{T'}{8}=\\frac{687}{8}\\approx 85.88\\text{days}$\n\nHence, one year on Mercury is approximately 86 Earth days."
  ],
  [
    "A body weighs 48 N on the surface of the earth. The gravitational force experienced by the body due to the earth at a height equal to one-third the radius of the earth from its surface is:",
    [
      "32 N",
      "36 N",
      "16 N",
      "27 N"
    ],
    4,
    "NEET 2025 · Acceleration Due to Gravity And Its Variation",
    "To find the gravitational force on a body at a height equal to one-third the Earth's radius from its surface, we start with the weight of the body on the Earth’s surface, which is 48 N.\n\nThe gravitational force at the surface, $W$, is given by:\n\n$W=mg$\n\nWhere $g=\\frac{GM}{{R}^2}$.\n\nAt a height $h$ above the Earth's surface, the gravitational force ${g}_{h}$ is:\n\n${g}_{h}=\\frac{GM}{(R+h{)}^2}$\n\nTo find the weight ${W}_{h}$ at this height, the ratio of gravitational forces at height $h$ and at the surface is:\n\n$\\frac{{W}_{h}}{W}=\\frac{{g}_{h}}{g}=\\frac{{R}^2}{(R+h{)}^2}$\n\nGiven $h=\\frac{R}{3}$, substitute $h$ into the equation:\n\n$\\frac{{W}_{h}}{W}=\\frac{{R}^2}{{(R+\\frac{R}{3})}^2}=\\frac{{R}^2}{{(\\frac{4R}{3})}^2}=\\frac{9}{16}$\n\nThus, the new weight ${W}_{h}$ is:\n\n${W}_{h}=\\frac{9}{16}\\times W=\\frac{9}{16}\\times 48\\text{N}$\n\n${W}_{h}=27\\text{N}$\n\nTherefore, at this height, the gravitational force experienced by the body is 27 N."
  ],
  [
    "The escape velocity for earth is $v$. A planet having 9 times mass that of earth and radius, 16 times that of earth, has the escape velocity of:",
    [
      "$\\frac{v}{3}$",
      "$\\frac{2v}{3}$",
      "$\\frac{3v}{4}$",
      "$\\frac{9v}{4}$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Escape Speed And Motion of Satellites",
    "Escape velocity of object from planet is given by\n\n$$\\begin{aligned}&{({v}_{e})}_{p}=\\sqrt{\\frac{2G{M}_{p}}{{R}_{p}}} \\\\ &\\therefore{({v}_{e})}_{p}\\propto\\sqrt{\\frac{{M}_{p}}{{R}_{p}}}\\end{aligned}$$\n\nNow, ${M}_{p}=9{M}_{e}$ and ${R}_{\\rho}=16{R}_{e}$ (given)\n\n$$\\begin{aligned}&\\frac{{({v}_{e})}_{p}}{{({v}_{e})}_{e}}=\\sqrt{\\frac{{M}_{p}}{{R}_{p}}\\times\\frac{{R}_{e}}{{M}_{e}}}=\\sqrt{\\frac{9{M}_{e}}{16{R}_{e}}\\times\\frac{{R}_{e}}{{M}_{e}}}=\\sqrt{\\frac{9}{16}}=\\frac{3}{4} \\\\ &\\Rightarrow{({v}_{e})}_{p}=\\frac{3}{4}v\\end{aligned}$$"
  ],
  [
    "An object of mass 100 kg falls from point A to B as shown in figure. The change in its weight, corrected to the nearest integer is (R_e is the radius of the earth, g = 10 m s⁻²):\n\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/neet-2024-re-examination_q189_1.svg]]",
    [
      "49 N",
      "89 N",
      "5 N",
      "10 N"
    ],
    1,
    "NEET 2024 (Re-Examination) · Acceleration Due to Gravity And Its Variation",
    "At A (h = 2Rₑ), g_A = g/9. At B (h = 1.5Rₑ), g_B = g/(2.5)² = 4g/25. ΔW = m(g_B − g_A) = 100 × 10 × (4/25 − 1/9) = 1000 × 11/225 ≈ 48.9 N ≈ 49 N."
  ],
  [
    "The mass of a planet is $\\frac{1}{10}$th that of the earth and its diameter is half that of the earth. The acceleration due to gravity on that planet is:",
    [
      "$19.6\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$",
      "$9.8\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$",
      "$4.9\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$",
      "$3.92\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$"
    ],
    4,
    "NEET 2024 · Acceleration Due to Gravity And Its Variation",
    "The acceleration due to gravity (g) on a planet is given by the formula:\n\n$g=G\\frac{M}{{R}^2}$\n\nwhere:\n\n• $G$ is the universal gravitational constant,\n\n• $M$ is the mass of the planet, and\n\n• $R$ is the radius of the planet.\n\nIn this question, we know that:\n\n• The mass of the planet ${M}_{p}$ is $\\frac{1}{10}$ of the mass of the earth ${M}_{e}$, so ${M}_{p}=\\frac{{M}_{e}}{10}$.\n\n• The diameter of the planet is half that of earth. Since the diameter is twice the radius, a diameter half that of earth implies the radius ${R}_{p}$ is also half the radius of the earth ${R}_{e}$. Therefore, ${R}_{p}=\\frac{{R}_{e}}{2}$.\n\nUsing the formula for acceleration due to gravity and substituting the above information:\n\n${g}_{p}=G\\frac{{M}_{p}}{{R}_{p}^2}=G\\frac{\\frac{Me}{10}}{{(\\frac{Re}{2})}^2}$\n\nSimplify the expression:\n\n${g}_{p}=G\\frac{{M}_{e}}{10}\\cdot\\frac{4}{{R}_{e}^2}=\\frac{4}{10}G\\frac{{M}_{e}}{{R}_{e}^2}$\n\nKnowing that $G\\frac{{M}_{e}}{{R}_{e}^2}$ is the acceleration due to gravity on Earth ${g}_{e}\\approx 9.8{\\mathrm{m}/\\mathrm{s}}^2$, we substitute this value into the equation:\n\n${g}_{p}=\\frac{4}{10}\\cdot 9.8{\\mathrm{m}/\\mathrm{s}}^2=3.92{\\mathrm{m}/\\mathrm{s}}^2$\n\nThus, the acceleration due to gravity on the planet is $3.92{\\mathrm{m}/\\mathrm{s}}^2$, which corresponds to:\n\nOption D: $3.92{\\ \\mathrm{m}/\\mathrm{s}}^2$"
  ],
  [
    "The minimum energy required to launch a satellite of mass $m$ from the surface of earth of mass $M$ and radius $R$ in a circular orbit at an altitude of $2R$ from the surface of the earth is:",
    [
      "$\\frac{5GmM}{6R}$",
      "$\\frac{2GmM}{3R}$",
      "$\\frac{GmM}{2R}$",
      "$\\frac{GmM}{3R}$"
    ],
    1,
    "NEET 2024 · Escape Speed And Motion of Satellites",
    "Apply energy conservation,\n\n$$\\begin{aligned}&{U}_{i}+{K}_{i}={U}_{f}+{K}_{f} \\\\ &\\Rightarrow-\\frac{GMm}{R}+{K}_{i}=-\\frac{GMm}{3R}+\\frac{1}{2}m{v}^2 \\\\ &\\Rightarrow-\\frac{GMm}{R}+{K}_{i}=-\\frac{GMm}{3R}+\\frac{1}{2}\\times m\\times\\frac{GM}{3R} \\\\ &\\Rightarrow{K}_{i}=-\\frac{1}{6}\\frac{GMm}{R}+\\frac{GMm}{R} \\\\ &{K}_{i}=\\frac{5}{6}\\frac{GMm}{R}\\end{aligned}$$"
  ],
  [
    "The escape velocity of a body on the earth surface is $11.2\\ \\mathrm{km}/\\mathrm{s}$. If the same body is projected upward with velocity $22.4\\ \\mathrm{km}/\\mathrm{s}$, the velocity of this body at infinite distance from the centre of the earth will be:",
    [
      "$11.2\\sqrt{2}\\ \\mathrm{km}/\\mathrm{s}$",
      "Zero",
      "$11.2\\ \\mathrm{km}/\\mathrm{s}$",
      "$11.2\\sqrt{3}\\ \\mathrm{km}/\\mathrm{s}$"
    ],
    4,
    "NEET 2023 Manipur · Escape Speed And Motion of Satellites",
    "${V}_{\\infty}=\\sqrt{{V}^2-{V}_{e}^2}$\n\nGiven than\n\n$\\mathrm{V}=2{\\ \\mathrm{V}}_{e}$\n\nSo,\n\n$$\\begin{aligned}&{\\mathrm{V}}_{\\infty}=\\sqrt{{(2{\\ \\mathrm{V}}_{e})}^2-{\\mathrm{V}}_{e}^2} \\\\ &{\\ \\mathrm{V}}_{\\infty}=\\sqrt{3}{\\ \\mathrm{V}}_{e}=11.2\\sqrt{3}\\ \\mathrm{km}/\\mathrm{s}\\end{aligned}$$"
  ],
  [
    "If $\\mathrm{R}$ is the radius of the earth and $\\mathrm{g}$ is the acceleration due to gravity on the earth surface. Then the mean density of the earth will be :",
    [
      "$\\frac{\\pi\\mathrm{RG}}{12\\ \\mathrm{g}}$",
      "$\\frac{3\\pi R}{4gG}$",
      "$\\frac{3g}{4\\pi RG}$",
      "$\\frac{4\\pi\\mathrm{G}}{3gR}$"
    ],
    3,
    "NEET 2023 Manipur · Acceleration Due to Gravity And Its Variation",
    "$$\\begin{aligned}&g=\\frac{4}{3}\\pi\\mathrm{GR}\\rho \\\\ &\\rho=\\frac{3g}{4\\pi\\mathrm{GR}}\\end{aligned}$$"
  ],
  [
    "Two bodies of mass $m$ and $9m$ are placed at a distance $R$. The gravitational potential on the line joining the bodies where the gravitational field equals zero, will be ($G=$ gravitational constant) :",
    [
      "$-\\frac{12Gm}{R}$",
      "$-\\frac{16Gm}{R}$",
      "$-\\frac{20Gm}{R}$",
      "$-\\frac{8Gm}{R}$"
    ],
    2,
    "NEET 2023 · Gravitational Potential And Gravitational Potential Energy",
    "[[IMG:/assets/pyq-diagrams/physics/diag_90a363b47fe0.webp]]\n\nPosition of Neutral point (Zero Gravitational Field)\n\n${r}_1=\\frac{\\sqrt{{m}_1}R}{\\sqrt{{m}_1}+\\sqrt{{m}_2}}=\\frac{\\sqrt{m}R}{\\sqrt{m}+\\sqrt{9m}}=\\frac{R}{4}$\n\n${\\mathrm{r}}_2=\\mathrm{R}-\\mathrm{R}/4=3\\mathrm{R}/4$\n\nNow Gravitational potential at point $\\mathrm{P}$\n\n$$\\begin{aligned}&{V}_{P}=-\\frac{GM}{R/4}-\\frac{9(\\mathrm{GM})}{3\\mathrm{R}/4} \\\\ &=\\frac{-16\\mathrm{GM}}{\\mathrm{R}}\\end{aligned}$$"
  ],
  [
    "A satellite is orbiting just above the surface of the earth with period $T$. If $d$ is the density of the earth and $G$ is the universal constant of gravitation, the quantity $\\frac{3\\pi}{Gd}$ represents :",
    [
      "${T}^2$",
      "${T}^3$",
      "$\\sqrt{T}$",
      "$T$"
    ],
    1,
    "NEET 2023 · Keplers Law And Universal Law of Gravitation",
    "For a satellite orbiting just above the surface of the Earth, we can use the formula for the period T of the satellite in terms of the Earth's density d and the gravitational constant G:\n\n$T=2\\pi\\sqrt{\\frac{{a}^3}{GM}}$\n\nwhere a is the semi-major axis of the orbit (which is approximately equal to the Earth's radius R for a satellite orbiting just above the surface) and M is the mass of the Earth.\n\nWe can express the mass of the Earth M in terms of its density d and volume:\n\n$M=dV=d\\times\\frac{4}{3}\\pi{R}^3$\n\nNow, substitute this expression for M into the equation for T:\n\n$T=2\\pi\\sqrt{\\frac{{a}^3}{Gd\\times\\frac{4}{3}\\pi{R}^3}}$\n\nSince the satellite is orbiting just above the Earth's surface, we can approximate a ≈ R:\n\n$T=2\\pi\\sqrt{\\frac{{R}^3}{Gd\\times\\frac{4}{3}\\pi{R}^3}}$\n\nSimplify the equation:\n\n$T=2\\pi\\sqrt{\\frac{1}{Gd\\times\\frac{4}{3}\\pi}}$\n\nNow, square both sides of the equation:\n\n${T}^2=4{\\pi}^2\\frac{1}{Gd\\times\\frac{4}{3}\\pi}$\n\nSimplify further:\n\n${T}^2=\\frac{3\\pi}{Gd}$\n\nThus, the quantity $\\frac{3\\pi}{Gd}$ represents ${T}^2$."
  ],
  [
    "A gravitational field is present in a region and a mass is shifted from A to B through different paths as shown. If W[[SUB:1]], W[[SUB:2]] and W[[SUB:3]] represent the work done by the gravitational force along the respective paths, then :\n\n[[IMG:/assets/pyq-diagrams/physics/diag_463fe6a9e970.webp]]",
    [
      "W[[SUB:1]] < W[[SUB:2]] < W[[SUB:3]]",
      "W[[SUB:1]] = W[[SUB:2]] = W[[SUB:3]]",
      "W[[SUB:1]] > W[[SUB:2]] > W[[SUB:3]]",
      "W[[SUB:1]] > W[[SUB:3]] > W[[SUB:2]]"
    ],
    2,
    "NEET 2022 Phase 2 · Gravitational Potential And Gravitational Potential Energy",
    "Since the gravitational field is conservative in nature hence the work done would depend only on the initial and final positions and not on the path followed by the mass.\n\nHence, W[[SUB:1]] = W[[SUB:2]] = W[[SUB:3]]"
  ],
  [
    "In a gravitational field, the gravitational potential is given by, $V=-\\frac{K}{x}$ (J/Kg). The gravitational field intensity at point (2, 0, 3) m is",
    [
      "$+\\frac{K}{4}$",
      "$+\\frac{K}{2}$",
      "$-\\frac{K}{2}$",
      "$-\\frac{K}{4}$"
    ],
    4,
    "NEET 2022 Phase 2 · Gravitational Potential And Gravitational Potential Energy",
    "Gravitational field intensity $=\\frac{-\\partial V}{\\partial x}\\hat{i}+\\frac{-\\partial V}{\\partial y}\\hat{j}+\\frac{-\\partial V}{\\partial z}\\hat{k}$\n\nwhere V is gravitational potential\n\n$\\Rightarrow$ Gravitational field intensity $=\\frac{-\\partial}{\\partial x}[\\frac{-K}{x}]=\\frac{-K}{{x}^2}\\hat{i}$\n\nat (2, 0, 3)\n\n${E}_{G}\\rightarrow\\leftarrow=\\frac{-K}{{2}^2}=\\frac{-K}{4}\\hat{i}$"
  ],
  [
    "A body of mass 60 g experiences a gravitational force of 3.0 N, when placed at a particular point. The magnitude of the gravitational field intensity at that point is",
    [
      "0.05 N/kg",
      "50 N/kg",
      "20 N/kg",
      "180 N/kg"
    ],
    2,
    "NEET 2022 Phase 1 · Gravitational Potential And Gravitational Potential Energy",
    "$F=m{E}_{G}$\n\n$3=\\frac{60}{1000}{E}_{G}$\n\n${E}_{G}=50$ N/kg"
  ],
  [
    "Match List - I with List - II\n\n[[TABLE]]\n[[TH]]List - I || List - II\n(a) Gravitational constant (G) || (i) $[{L}^2{T}^{-2}]$\n(b) Gravitational potential energy || (ii) $[{M}^{-1}{L}^3{T}^{-2}]$\n(c) Gravitational potential || (iii) $[L{T}^{-2}]$\n(d) Gravitational intensity || (iv) $[M{L}^2{T}^{-2}]$\n[[/TABLE]]\n\nChoose the correct answer from the options given below",
    [
      "(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)",
      "(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)",
      "(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)",
      "(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)"
    ],
    2,
    "NEET 2022 Phase 1 · Gravitational Potential And Gravitational Potential Energy",
    "(a) $[G]=\\frac{F{r}^2}{{m}_1{m}_2}$\n\n$[G]=\\frac{F{r}^2}{{m}_1{m}_2}=\\frac{[ML{T}^{-2}]{L}^2}{[MM]}=[{M}^{-1}{L}^3{T}^{-2}]$\n\n(b) Gravitational potential energy $=[M{L}^2{T}^{-2}]$\n\n(c) Gravitational potential $=\\frac{PE}{m}=[{L}^2{T}^{-2}]$\n\n(d) Gravitational field intensity $=\\frac{F}{m}=[L{T}^{-2}]$"
  ],
  [
    "The escape velocity from the Earth's surface is v. The escape velocity from the surface of another planet having a radius, four times that of Earth and same mass density is :",
    [
      "4$\\upsilon$",
      "$\\upsilon$",
      "2$\\upsilon$",
      "3$\\upsilon$"
    ],
    1,
    "NEET 2021 · Escape Speed And Motion of Satellites",
    "${v}_{e}=\\sqrt{\\frac{2GM}{R}}=\\sqrt{\\frac{2G}{R}\\times\\frac{4}{3}\\pi{R}^3\\rho}$\n\n$=\\sqrt{\\frac{8\\pi G\\rho}{3}{R}^2}$\n\n$\\Rightarrow{v}_{e}\\propto R$\n\n$\\Rightarrow\\frac{{v}_{e}}{\\upsilon}=\\frac{4R}{R}\\Rightarrow{v}_{e}=4v$"
  ],
  [
    "A particle of mass 'm' is projected with a velocity $\\upsilon$ = kV[[SUB:e]] = (k < 1) from the surface of the earth. (V[[SUB:e]] = escape velocity)\n\nThe maximum height above the surface reached by the particle is :",
    [
      "$\\frac{R{k}^2}{1-{k}^2}$",
      "$R{(\\frac{k}{1-{k}^2})}^2$",
      "$R{(\\frac{k}{1+{k}^2})}^2$",
      "$\\frac{{R}^2k}{1+k}$"
    ],
    1,
    "NEET 2021 · Escape Speed And Motion of Satellites",
    "$-\\frac{GMm}{R}+\\frac{1}{2}m{k}^2{{v}_{e}}^2=-\\frac{GMm}{r}$\n\n$-\\frac{GMm}{R}+\\frac{1}{2}m{k}^2\\frac{2GM}{R}=-\\frac{GMm}{r}$\n\n$-\\frac{1}{R}+\\frac{{k}^2}{R}=-\\frac{1}{r}$\n\n$\\frac{1}{r}=\\frac{1}{R}-\\frac{{k}^2}{R}$\n\n$\\frac{1}{r}=\\frac{1-{k}^2}{R}$\n\n$r=\\frac{R}{1-{k}^2}$\n\n$R+h=\\frac{R}{1-{k}^2}$\n\n$h=\\frac{R}{1-{k}^2}-R=\\frac{{k}^2}{1-{k}^2}R$"
  ],
  [
    "What is the depth at which the value of acceleration due to gravity becomes $1/n$ times the value that at the surface of earth? (radius of earth $=R$)",
    [
      "$R/n$",
      "$R/{n}^2$",
      "$R(n-1)/n$",
      "$Rn/(n-1)$"
    ],
    3,
    "NEET 2020 Phase 2 · Acceleration Due to Gravity And Its Variation",
    "At depth $d$: ${g}_{d}=g(1-\\frac{d}{R})$\n\nGiven ${g}_{d}=\\frac{g}{n}$: $1-\\frac{d}{R}=\\frac{1}{n}$\n\n$d=R(1-\\frac{1}{n})=\\frac{R(n-1)}{n}$"
  ],
  [
    "A body weighs 72 N on the surface of the earth. What is the gravitational force on it, at a height equal to half the radius of the earth?",
    [
      "32 N",
      "30 N",
      "24 N",
      "48 N"
    ],
    1,
    "NEET 2020 Phase 1 · Acceleration Due to Gravity And Its Variation",
    "We know W = mg\n\nAt a height h, above the surface of earth, weight is given as,\n\n$mgh=\\frac{mg}{[{(1+\\frac{h}{R})}^2]}$\n\n$=\\frac{72}{{(1+\\frac{R/2}{R})}^2}$\n\n$=\\frac{72}{{(\\frac{3}{2})}^2}$\n\n$=\\frac{4}{9}\\times 72=32N$"
  ],
  [
    "Assuming that the gravitational potential energy of an object at infinity is zero, the change in potential energy (final $-$ initial) of an object of mass $m$, when taken to a height $h$ from the surface of earth (of radius $R$), is given by,",
    [
      "$\\frac{GMm}{R+h}$",
      "$-\\frac{GMm}{R+h}$",
      "$\\frac{GMmh}{R(R+h)}$",
      "$mgh$"
    ],
    3,
    "NEET 2019 (Odisha) · Gravitational Potential And Gravitational Potential Energy",
    "${U}_{i}=-\\frac{GMm}{R}$ (on the surface), ${U}_{f}=-\\frac{GMm}{R+h}$ (at height $h$).\n\n$\\Delta U={U}_{f}-{U}_{i}=GMm(\\frac{1}{R}-\\frac{1}{R+h})=\\frac{GMmh}{R(R+h)}$\n\n($mgh$ is only the approximation for $h\\ll R$.)"
  ],
  [
    "A mass falls from a height '$h$' and its time of fall '$t$' is recorded in terms of time period $T$ of a simple pendulum. On the surface of earth it is found that $t=2T$. The entire set up is taken on the surface of another planet whose mass is half of that of earth and radius the same. Same experiment is repeated and corresponding times noted as $t'$ and $T'$.\n\nThen we can say",
    [
      "$t'=2T'$",
      "$t'=\\sqrt{2}T'$",
      "$t'>2T'$",
      "$t'<2T'$"
    ],
    1,
    "NEET 2019 (Odisha) · Acceleration Due to Gravity And Its Variation",
    "Time of fall $t=\\sqrt{\\frac{2h}{g}}$ and pendulum period $T=2\\pi\\sqrt{\\frac{l}{g}}$; both vary as $\\frac{1}{\\sqrt{g}}$.\n\nSo $\\frac{t}{T}=\\frac{1}{2\\pi}\\sqrt{\\frac{2h}{l}}$ does not depend on $g$.\n\nOn the planet $g'=\\frac{G(M/2)}{{R}^2}=\\frac{g}{2}$, so $t'=\\sqrt{2}t$ and $T'=\\sqrt{2}T$.\n\n$\\frac{t'}{T'}=\\frac{t}{T}=2\\Rightarrow t'=2T'$"
  ],
  [
    "The time period of a geostationary satellite is 24 h, at a height $6{R}_{E}$ (${R}_{E}$ is radius of earth) from surface of earth. The time period of another satellite whose height is $2.5{R}_{E}$ from surface will be,",
    [
      "$\\frac{12}{2.5}\\ \\mathrm{h}$",
      "$6\\sqrt{2}\\ \\mathrm{h}$",
      "$12\\sqrt{2}\\ \\mathrm{h}$",
      "$\\frac{24}{2.5}\\ \\mathrm{h}$"
    ],
    2,
    "NEET 2019 (Odisha) · Escape Speed And Motion of Satellites",
    "By Kepler's third law ${T}^2\\propto{r}^3$, where $r={R}_{E}+h$ is the radius of the orbit.\n\n${r}_1={R}_{E}+6{R}_{E}=7{R}_{E}$, ${r}_2={R}_{E}+2.5{R}_{E}=3.5{R}_{E}$\n\n$\\frac{{T}_2}{{T}_1}={(\\frac{{r}_2}{{r}_1})}^{3/2}={(\\frac{1}{2})}^{3/2}=\\frac{1}{2\\sqrt{2}}$\n\n${T}_2=\\frac{24}{2\\sqrt{2}}=6\\sqrt{2}\\ \\mathrm{h}$"
  ],
  [
    "The work done to raise a mass m from the surface of the earth to a height h, which is equal to the radius of the earth, is :",
    [
      "mgR",
      "2mgR",
      "$\\frac{1}{2}$mgR",
      "$\\frac{3}{2}$mgR"
    ],
    3,
    "NEET 2019 · Gravitational Potential And Gravitational Potential Energy",
    "Initial potential energy at Earths\nsurface is\n\nU[[SUB:i]] = $-\\frac{GMm}{R}$\n\nFinal potential energy at height h = R :\n\nU[[SUB:f]] = $-\\frac{GMm}{2R}$\n\nwork done = change in PE\n\nw = U[[SUB:f]] - U[[SUB:i]]\n\n= $\\frac{GMm}{2R}$\n\n= $\\frac{g{R}^2m}{2R}$\n\n= $\\frac{1}{2}$mgR"
  ],
  [
    "A body weighs 200 N on the surface of earth. How much will it weigh half way down to the centre of the earth?",
    [
      "200 N",
      "250 N",
      "100 N",
      "150 N"
    ],
    3,
    "NEET 2019 · Acceleration Due to Gravity And Its Variation",
    "Acceleration due to gravity at a depth d from\nsurface of Earth\n\n$g$' = $g(1-\\frac{d}{R})$ ....(1)\n\nMultiplying by mass 'm' on both sides of equation (1)\n\nm$g$' = m$g(1-\\frac{d}{R})$\n\n= $200(1-\\frac{R}{2R})$    ($\\because$ $d=\\frac{R}{2}$)\n\n= $\\frac{200}{2}=100$ N"
  ],
  [
    "The kinetic energies of\na planet in an elliptical\norbit about the Sun, at\npositions A, B and C are\nK[[SUB:A]], K[[SUB:B]] and K[[SUB:C]], respectively. AC is the major\naxis and SB is perpendicular to AC at the position\nof the Sun S as shown in the figure. Then\n\n[[IMG:/assets/pyq-diagrams/physics/diag_a4055fdff244.webp]]",
    [
      "K[[SUB:A]] < K[[SUB:B]] < K[[SUB:C]]",
      "K[[SUB:A]] > K[[SUB:B]] > K[[SUB:C]]",
      "K[[SUB:B]] < K[[SUB:A]] < K[[SUB:C]]",
      "K[[SUB:B]] > K[[SUB:A]] > K[[SUB:C]]"
    ],
    2,
    "NEET 2018 · Keplers Law And Universal Law of Gravitation",
    "Speed of the planet will be maximum when\nits distance from the sun is minimum as mvr =\nconstant.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_c481a66fc578.webp]]\n\nPoint A is perihelion and C is aphelion.\n\nClearly, V[[SUB:A]]\n> V[[SUB:B]]\n> V[[SUB:C]]\n\nSo, K[[SUB:A]]\n> K[[SUB:B]]\n> K[[SUB:C]]"
  ],
  [
    "If the mass of the Sun were ten times smaller\nand the universal gravitational constant were\nten times larger in magnitude, which of the\nfollowing is not correct?",
    [
      "Raindrops will fall faster.",
      "Walking on the ground would become more\ndifficult.",
      "Time period of a simple pendulum on the\nEarth would decrease.",
      "g on the Earth will not change."
    ],
    4,
    "NEET 2018 · Keplers Law And Universal Law of Gravitation",
    "If universal gravitational constant becomes\nten times, then G' = 10 G\n\nAcceleration due to gravity, g = $\\frac{GM}{{R}^2}$\n\nSo,\nacceleration due to gravity increases, hence ‘g’ on\nthe Earth will not change is not correct."
  ],
  [
    "The acceleration due to gravity at a height 1 km above the earth is the same as at a depth d below the surface of earth. Then",
    [
      "d = 1 km",
      "d = $\\frac{3}{2}$ km",
      "d = 2 km",
      "d = $\\frac{1}{2}$ km"
    ],
    3,
    "NEET 2017 · Acceleration Due to Gravity And Its Variation",
    "Above earth surface\n\n${g}_{h}=g(1-\\frac{2h}{{R}_{e}})$\n\nBelow earth surface\n\n${g}_{d}=g(1-\\frac{d}{{R}_{e}})$\n\nAccording to question, g[[SUB:h]] = g[[SUB:d]]\n\n$g(1-\\frac{2h}{{R}_{e}})$ = $g(1-\\frac{d}{{R}_{e}})$\n\nClearly, d = 2h = 2 km"
  ],
  [
    "Two astronauts are floating in gravitational free space after having lost contact with their spaceship. The two will",
    [
      "move towards each other.",
      "move away from each other.",
      "will become stationary.",
      "keep floating at the same distance between them."
    ],
    1,
    "NEET 2017 · Acceleration Due to Gravity And Its Variation",
    "Since two astronauts are floating in gravitational free space. The only force acting on the two astronauts is the gravitational pull of their masses, $F=\\frac{G{m}_1{m}_2}{{r}^2}$\n\nwhich is attractive in nature.\nHence they move towards each other."
  ],
  [
    "Starting from the centre of the Earth of radius R, the variation of acceleration due to gravity g with distance r is shown by:\n\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/neet-2016-phase-2_q125_1.svg]]",
    [
      "Triangular peak at R $\\text{linear both sides}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/neet-2016-phase-2_q125_opt1.svg]]",
      "Linear rise to R, then 1/r² decay $g\\propto r\\to 1/r^2$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/neet-2016-phase-2_q125_opt2.svg]]",
      "Constant inside, drop outside $\\text{const inside}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/neet-2016-phase-2_q125_opt3.svg]]",
      "Curved rise, curved drop $\\text{curved inside}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/neet-2016-phase-2_q125_opt4.svg]]"
    ],
    2,
    "NEET 2016 Phase 2 · Acceleration Due to Gravity And Its Variation",
    "For a uniform solid sphere, g increases linearly inside (0 to R) and falls off as 1/r² outside."
  ],
  [
    "A satellite of mass m is orbiting the earth (of radius R) at a height h from its surface. The total energy of the satellite in terms of g[[SUB:0]], the value of acceleration due to gravity at the earth's surface, is",
    [
      "$\\frac{m{g}_0{R}^2}{2(R+h)}$",
      "$-\\frac{m{g}_0{R}^2}{2(R+h)}$",
      "$\\frac{2m{g}_0{R}^2}{R+h}$",
      "$-\\frac{2m{g}_0{R}^2}{R+h}$"
    ],
    2,
    "NEET 2016 Phase 2 · Escape Speed And Motion of Satellites",
    "Total mechanical energy of satellite is given by\n\nE = – GMm/2r\n\nHere, r = R + h\n\nAnd, GM = g[[SUB:o]]R[[SUP:2]]\n\nSo, E = – mg[[SUB:o]]R[[SUP:2]]/2(R+h)"
  ],
  [
    "At what height from the surface of earth the gravitation potential and the value of g are $-$5.4 $\\times$ 10[[SUP:7]] J kg[[SUP:$-$1]] and 6.0 m s[[SUP:$-$2]] respectively? Take the radius of earth as 6400 km.",
    [
      "1400 km",
      "2000 km",
      "2600 km",
      "1600 km"
    ],
    3,
    "NEET 2016 Phase 1 · Gravitational Potential And Gravitational Potential Energy",
    "As we know, gravitational potential (v) and acceleration due to gravity (g) with height\n\n$V=\\frac{-GM}{R+h}=-5.4\\times{10}^7$   ...(i)\n\nand $g=\\frac{GM}{{(R+h)}^2}=6$   ...(ii)\n\nDividing (i) by (ii)\n\n$\\frac{\\frac{-GM}{R+h}}{\\frac{GM}{(R+h)2}}=\\frac{-5.4\\times{10}^7}{6}$\n\n$\\Rightarrow\\frac{-5.4\\times{10}^7}{(R+h)}=6$\n\n$\\Rightarrow$ R + h = 9000 km so, h = 2600 km"
  ],
  [
    "The ratio of escape velocity at earth (v[[SUB:e]]) to the escape velocity at a planet (v[[SUB:p]]) whose radius and mean density are twice as that of earth is",
    [
      "1 : 4",
      "1 : $\\sqrt{2}$",
      "1 : 2",
      "1 : 2$\\sqrt{2}$"
    ],
    4,
    "NEET 2016 Phase 1 · Escape Speed And Motion of Satellites",
    "As we know, escape velocity,\n\n${V}_{e}=\\sqrt{\\frac{2GM}{R}}=\\sqrt{\\frac{2G}{R}.(\\frac{4}{3}\\pi{R}^3\\rho)}\\propto R\\sqrt{\\rho}$\n\n$\\therefore$ $\\frac{{V}_{e}}{{V}_{p}}=\\frac{{R}_{e}}{{R}_{p}}\\sqrt{\\frac{{\\rho}_{e}}{{\\rho}_{p}}}$\n\n$\\Rightarrow\\frac{{V}_{e}}{{V}_{p}}=\\frac{{R}_{e}}{2{R}_{e}}\\sqrt{\\frac{{\\rho}_{e}}{2{\\rho}_{e}}}$\n\n$\\therefore$ Ration $\\frac{{V}_{e}}{{V}_{p}}=1:2\\sqrt{2}$"
  ],
  [
    "A remote-sensing satellite of earth revolves in a circular orbit at a height of 0.25 $\\times$ 10[[SUP:6]] m above the surface of earth. If earth's radius is 6.38 $\\times$ 10[[SUP:6]] m and g = 9.8 ms[[SUP:$-$2]], then the orbital speed of the satellite is",
    [
      "9.13 km s[[SUP:$-$1]]",
      "6.67 km s[[SUP:$-$1]]",
      "7.76 km s[[SUP:$-$1]]",
      "8.56 km s[[SUP:$-$1]]"
    ],
    3,
    "AIPMT 2015 · Escape Speed And Motion of Satellites",
    "The orbital speed of the satellite is\n\n${v}_{o}=R\\sqrt{\\frac{g}{(R+h)}}$\n\nwhere R is the earth’s radius, g is the acceleration due to gravity on earth’s surface and h is the height above the surface of earth.\n\nHere, R = 6.38 × 10[[SUP:6]]m, g = 9.8 m s[[SUP:–2]] and h = 0.25 × 10[[SUP:6]] m\n\n${v}_{o}=(6.38\\times{10}^6m)\\sqrt{\\frac{9.8m{s}^{-2}}{(6.38\\times{10}^6m+0.25\\times{10}^6m)}}$\n\n= 7.76 × 10[[SUP:3]] m s[[SUP:–1]] = 7.76 km s[[SUP:–1]]"
  ],
  [
    "A satellite S is moving in an elliptical orbit around the earth. The mass of the satellite is very small compared to the mass of the earth. Then,",
    [
      "the linear momentum of S remains constant in magnitude.",
      "the acceleration of S is always directed towards the centre of the earth.",
      "the angular momentum of S about the centre of the earth changes in direction, but its magnitude remains constant.",
      "the total mechanical energy of S varies periodically with time."
    ],
    2,
    "AIPMT 2015 · Escape Speed And Motion of Satellites",
    "The gravitational force on the satellite will be aiming towards the centre of the earth so acceleration of the satellite will also be aiming towards the centre of the earth."
  ],
  [
    "Kepler's third law states that square of period of revoluation (T) of a planet around the sun, is proportional to third power of average distance r between sun and planet i.e. T[[SUP:2]] = Kr[[SUP:3]] here K is constant. If the masses of sun and planet are M and m respectively then as per Newton's law of gravitation force of attraction between them is F = $\\frac{GMm}{{r}^2}$, here G is gravitational constant. The relation between G and K is described as",
    [
      "K = G",
      "K = $\\frac{1}{G}$",
      "GK = 4$\\pi$[[SUP:2]]",
      "GMK = 4$\\pi$[[SUP:2]]"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Keplers Law And Universal Law of Gravitation",
    "Gravitational force of attraction between planet and sun gives centripetal force,\n\nGMm/r[[SUP:2]] = mv[[SUP:2]]/r\n\nNow velocity v = $\\sqrt{GM/r}$\n\nTime period of planet T = 2$\\pi$r/v\n\n$\\Rightarrow$ T[[SUP:2]] = 4${\\pi}^2$r[[SUP:3]]/GM\n\nFrom Kepler’s third law, T[[SUP:2]] = Kr[[SUP:3]]\n\nUsing equations, we see 4$\\pi$[[SUP:2]]r[[SUP:3]]/GM = Kr[[SUP:3]],\n\nso relation between G and K is GMK = 4${\\pi}^2$"
  ],
  [
    "A black hole is an object whose gravitational field is so strong that even light cannot escape from it. To what approximate radius would earth (mass = 5.98 $\\times$ 10[[SUP:24]] kg) have to be compressed to be a black hole?",
    [
      "10[[SUP:$-$9]] m",
      "10[[SUP:$-$6]] m",
      "10[[SUP:$-$2]] m",
      "100 m"
    ],
    3,
    "AIPMT 2014 · Escape Speed And Motion of Satellites",
    "From question, Escape velocity\n\n$=\\sqrt{\\frac{2GM}{R}}=c$ = speed of light\n\n$\\Rightarrow R=\\frac{2GM}{{c}^2}$\n\n$=\\frac{2\\times 6.6\\times{10}^{-11}\\times 5.98\\times{10}^{24}}{{(3\\times{10}^8)}^2}m$\n\n= 10[[SUP:-2]] m"
  ],
  [
    "Dependence of intensity of gravitational field (E) of Earth with distance (r) from the centre of Earth is correctly represented by:\n\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2014_q131_1.svg]]",
    [
      "Negative linear inside, negative 1/r² outside $E(r) < 0$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2014_q131_opt1.svg]]",
      "Positive linear inside, positive 1/r² outside $E(r) > 0$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2014_q131_opt2.svg]]",
      "Curved negative both sides $\\text{curved}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2014_q131_opt3.svg]]",
      "Curved positive both sides $\\text{curved}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2014_q131_opt4.svg]]"
    ],
    1,
    "AIPMT 2014 · Acceleration Due to Gravity And Its Variation",
    "Gravitational field is attractive (negative along outward r): E = −(GM/R³)r for r ≤ R and E = −GM/r² for r > R."
  ],
  [
    "The radius of a planet is twice the radius of earth. Both have almost equal average mass densities. V[[SUB:P]] and V[[SUB:E]] are escape velocities of the planet and the earth, respectively, then",
    [
      "V[[SUB:P]] = 1.5 V[[SUB:E]]",
      "V[[SUB:P]] = 2 V[[SUB:E]]",
      "V[[SUB:E]] = 3 V[[SUB:P]]",
      "V[[SUB:E]] = 1.5 V[[SUB:P]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Escape Speed And Motion of Satellites",
    "Here, R[[SUB:P]] = 2R[[SUB:E]] , ${\\rho}_{E}={\\rho}_{P}$\n\nEscape velocity of the earth,\n\n${V}_{E}=\\sqrt{\\frac{2G{M}_{E}}{{R}_{E}}}=\\sqrt{\\frac{2G}{{R}_{E}}(\\frac{4}{3}\\pi{R}_{E}^3{\\rho}_{E})}$\n\n$={R}_{E}\\sqrt{\\frac{8}{3}\\pi G{\\rho}_{E}}$   ...(i)\n\nEscape velocity of the planet\n\n${V}_{P}=\\sqrt{\\frac{2G{M}_{P}}{{R}_{P}}}=\\sqrt{\\frac{2G}{{R}_{P}}(\\frac{4}{3}\\pi{R}_{P}^3{\\rho}_{P})}$\n\n$={R}_{P}\\sqrt{\\frac{8}{3}\\pi G{\\rho}_{P}}$   ...(ii)\n\nDivide (i) by (ii), we get\n\n$\\frac{{V}_{E}}{{V}_{P}}=\\frac{{R}_{E}}{{R}_{P}}\\sqrt{\\frac{{\\rho}_{E}}{{\\rho}_{P}}}=\\frac{{R}_{E}}{2{R}_{E}}\\sqrt{\\frac{{\\rho}_{E}}{{\\rho}_{E}}}=\\frac{1}{2}$\n\n$\\Rightarrow{V}_{P}=2{V}_{E}$"
  ],
  [
    "A particle of mass 'm' is kept at rest at a height 3R from the surface of earth, where 'R' is radius of earth and 'M' is mass of earth. The minimum speed with which it should be projected , so that it does not return back, is\n\n(g is acceleration due to gravity on the surface of earth)",
    [
      "${(\\frac{GM}{2R})}^{1/2}$",
      "${(\\frac{gR}{4})}^{1/2}$",
      "${(\\frac{2g}{R})}^{1/2}$",
      "${(\\frac{GM}{R})}^{1/2}$"
    ],
    1,
    "NEET 2013 (Karnataka) · Escape Speed And Motion of Satellites",
    "The minimum speed with which the particle should be projected from the surface of the earth so that it does not return back is known as escape speed and it is given by\n\n${v}_{e}=\\sqrt{\\frac{2GM}{(R+h)}}$\n\nHere, h = 3R\n\n$\\therefore$ ${v}_{e}=\\sqrt{\\frac{2GM}{(R+3R)}}=\\sqrt{\\frac{2GM}{4R}}=\\sqrt{\\frac{GM}{2R}}$\n\n$=\\sqrt{\\frac{gR}{2}}$   $(\\because g=\\frac{GM}{{R}^2})$"
  ],
  [
    "Infinite number of bodies, each of mass 2 kg are situated on x-axis at distance 1 m, 2 m, 4 m, 8 m, . . . , respectively, from the origin. The resulting gravitational potential due to this system at the origin will be",
    [
      "$-\\frac{4}{3}$ G",
      "$-$ 4G",
      "$-$ G",
      "$-\\frac{8}{3}$ G"
    ],
    2,
    "NEET 2013 · Gravitational Potential And Gravitational Potential Energy",
    "Gravitational potential V = $\\frac{-Gm}{r}$\n\n${V}_0=-\\frac{G\\times 2}{1}-\\frac{G\\times 2}{2}-\\frac{G\\times 2}{4}-\\frac{G\\times 2}{8}$\n\n= $-2G[1+\\frac{1}{2}+\\frac{1}{4}+\\frac{1}{8}+...\\infty]$\n\n$=-2G\\times\\frac{1}{1-\\frac{1}{2}}$\n\n$=-2G\\times\\frac{1}{\\frac{1}{2}}=-4G$"
  ],
  [
    "A body of mass 'm' is taken from the earth's surface to the height equal to twice the radius (R) of the earth. The change in potential energy of body will be",
    [
      "3mgR",
      "$\\frac{1}{3}$mgR",
      "mg2R",
      "$\\frac{2}{3}$ mgR"
    ],
    4,
    "NEET 2013 · Gravitational Potential And Gravitational Potential Energy",
    "Gravitational potential energy at any point at a distance r from the centre of the earth is\n\n$U=-\\frac{GMm}{r}$\n\nwhere M and m be masses of the earth and the body respectively.\n\nAt the surface of the earth, r = R\n\n${U}_{i}=-\\frac{GMm}{R}$\n\nAt a height h from the surface,\n\nr = R + h = R + 2R = 3R    ( h = 2R (Given))\n\n$\\therefore$ ${U}_{f}=-\\frac{GMm}{3R}$\n\nChange in potential energy,\n\n$\\Delta U={U}_{f}-{U}_{i}$\n\n$=-\\frac{GMm}{3R}-(-\\frac{GMm}{R})=\\frac{GMm}{R}(1-\\frac{1}{3})$\n\n$=\\frac{2}{3}\\frac{GMm}{R}=\\frac{2}{3}mgR$  $(\\because g=\\frac{GM}{{R}^2})$"
  ],
  [
    "If ${v}_{e}$ is escape velocity and ${v}_{o}$ is orbital velocity of a satellite for orbit close to the earth's surface, then these are related by",
    [
      "${v}_{o}=\\sqrt{2{v}_{e}}$",
      "v[[SUB:o]] $=$ v[[SUB:e]]",
      "${v}_{e}=\\sqrt{2{v}_{o}}$",
      "${v}_{e}=\\sqrt{2}{v}_{o}$"
    ],
    4,
    "AIPMT 2012 Mains · Escape Speed And Motion of Satellites",
    "Escape velocity, ${v}_{e}=\\sqrt{\\frac{2GM}{R}}$    ...(i)\n\nwhere M and R be the mass and radius of the earth respectively. The orbital velocity of a satellite close to the earth’s surface is\n\n${v}_0=\\sqrt{\\frac{GM}{R}}$   ...(ii)\n\nFrom (i) and (ii), we get\n\n${v}_{e}=\\sqrt{2}{v}_0$"
  ],
  [
    "Which one of the following plots represents the variation of gravitational field on a particle with distance r due to a thin spherical shell of radius R?\n\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2012-mains_q087_1.svg]]",
    [
      "Linear rise to R, then decay $\\text{solid sphere}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2012-mains_q087_opt1.svg]]",
      "Zero for r < R, jump at R, then 1/r² decay $F = 0\\;(r<R)$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2012-mains_q087_opt2.svg]]",
      "Constant inside, decay outside $\\text{const inside}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2012-mains_q087_opt3.svg]]",
      "Triangular peak at R $\\text{linear decay}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2012-mains_q087_opt4.svg]]"
    ],
    2,
    "AIPMT 2012 Mains · Gravitational Potential And Gravitational Potential Energy",
    "Inside a thin spherical shell (r < R) the gravitational field is zero; at r = R it jumps to GM/R² and decays as 1/r² for r > R."
  ],
  [
    "The height at which the weight of a body becomes ${(\\frac{1}{16})}^{th}$, its weight on the surface of earth (radius R), is",
    [
      "5R",
      "15R",
      "3R",
      "4R"
    ],
    3,
    "AIPMT 2012 Prelims · Acceleration Due to Gravity And Its Variation",
    "Let at h height, the weight of a body becomes 1/16th of its weight on the surface.\n\n${W}_{h}=\\frac{{W}_{s}}{16}$   ...(i)\n\n$\\Rightarrow$ $16{W}_{h}={W}_{s}$   ...(ii)\n\n${W}_{h}=mg'=\\frac{GMm}{{({R}_{e}+h)}^2}$\n\n$g'=\\frac{GM}{{({R}_{e}+h)}^2}$\n\nSimilarly, $g=\\frac{GM}{{R}_{e}^2}$\n\n$\\frac{g'}{g}=\\frac{{R}_{e}^2}{{({R}_{e}+h)}^2}\\Rightarrow g'=g{(1+\\frac{h}{R})}^{-2}$\n\n$\\Rightarrow{W}_{h}=\\frac{{W}_{s}}{16}$\n\n$\\Rightarrow g'=\\frac{g}{16}$\n\n$\\frac{1}{16}={(1+\\frac{h}{R})}^{-2}\\Rightarrow 4=1+\\frac{h}{R}$\n\nh = 3R"
  ],
  [
    "A spherical planet has a mass M[[SUB:P]] and diameter D[[SUB:P]]. A particle of mass m falling freely near the surface of this planet will experience an acceleration due to gravity, equal to",
    [
      "$\\frac{4G{M}_{P}}{{D}_{P}^2}$",
      "$\\frac{G{M}_{P}m}{{D}_{P}^2}$",
      "$\\frac{G{M}_{P}}{{D}_{P}^2}$",
      "$\\frac{4G{M}_{P}m}{{D}_{P}^2}$"
    ],
    1,
    "AIPMT 2012 Prelims · Acceleration Due to Gravity And Its Variation",
    "Gravitational attraction force on particle B,\n\n${F}_{g}=\\frac{G{M}_{P}m}{{({D}_{P}/2)}^2}$\n\nAcceleration of particle due to gravity\n\n$a=\\frac{{F}_{g}}{m}=\\frac{4G{M}_{P}}{{D}_{P}^2}$"
  ],
  [
    "A geostationary satellite is orbiting the earth at a height of 5R above the surface of the earth, R being the radius of the earth. The time period of another satellite in hours at a height of 2R from the surface of the earth is",
    [
      "5",
      "10",
      "6$\\sqrt{2}$",
      "$\\frac{6}{\\sqrt{2}}$"
    ],
    3,
    "AIPMT 2012 Prelims · Escape Speed And Motion of Satellites",
    "According to Kepler’s law of period T[[SUP:2]] $\\propto$ R[[SUP:3]]\n\n$\\frac{{T}_1^2}{{T}_2^2}=\\frac{{R}_1^3}{{R}_2^3}=\\frac{{(6R)}^3}{{(3R)}^3}=8$\n\n$\\frac{24\\times 24}{{T}_2^2}=8$\n\n${T}_2^2=\\frac{24\\times 24}{8}=72=36\\times 2$\n\n$\\therefore$ ${T}_2=6\\sqrt{2}$"
  ],
  [
    "A particle of mass m is thrown upwards from the surface of the earth, with a velocity u. The mass and the radius of the earth are, respectively, M and R. G is gravitational constant and g is acceleration due to gravity on the surface of the earth. The minimum value of u so that the particle does not return back to earth, is",
    [
      "$\\sqrt{\\frac{2GM}{{R}^2}}$",
      "$\\sqrt{\\frac{2GM}{R}}$",
      "$\\sqrt{\\frac{2gM}{{R}^2}}$",
      "$\\sqrt{2g{R}^2}$"
    ],
    2,
    "AIPMT 2011 Mains · Escape Speed And Motion of Satellites",
    "According to law of conservation of mechanical energy\n\n$\\frac{1}{2}m{u}^2-\\frac{GMm}{R}=0$\n\n$\\Rightarrow$ ${u}^2=\\frac{2GM}{R}$\n\n$\\therefore$ $u=\\sqrt{\\frac{2GM}{R}}=\\sqrt{2gR}$   $(\\because g=\\frac{GM}{{R}^2})$"
  ],
  [
    "A particle of mass M is situated at the centre of a spherical shell of same mass and radius a. The magnitude of the gravitational potential at a point situated at a/2 distance from the centre, will be :",
    [
      "$\\frac{GM}{a}$",
      "$\\frac{2GM}{a}$",
      "$\\frac{3GM}{a}$",
      "$\\frac{4GM}{a}$"
    ],
    3,
    "AIPMT 2011 Mains · Gravitational Potential And Gravitational Potential Energy",
    "Here, Mass of a particle = M\nMass of a spherical shell = M\nRadius of a spherical shell = a\nLet O be centre of a spherical shell.\nGravitational potential at point P due to particle at O is\n\n${V}_1=-\\frac{GM}{a/2}$\n\nGravitational potential at point P due to spherical shell is\n\n${V}_2=-\\frac{GM}{a}$\n\nHence, total gravitational potential at point P is V = V[[SUB:1]] + V[[SUB:2]]\n\n$=-\\frac{GM}{a/2}+(-\\frac{GM}{a})=-\\frac{2GM}{a}-\\frac{GM}{a}=-\\frac{3GM}{a}$\n\n$|V|=\\frac{3GM}{a}$"
  ],
  [
    "A planet moving along an elliptical orbit is closest to the sun at a distance r[[SUB:1]] and farthest away at a distance of r[[SUB:2]]. If $v$[[SUB:1]] and $v$[[SUB:2]] are the linear velocities at these points respectively, then the ratio $\\frac{{v}_1}{{v}_2}$ is",
    [
      "(r[[SUB:1]] /r[[SUB:2]])[[SUP:2]]",
      "r[[SUB:2]]/r[[SUB:1]]",
      "(r[[SUB:2]]/r[[SUB:1]])[[SUP:2]]",
      "r[[SUB:1]]/r[[SUB:2]]"
    ],
    2,
    "AIPMT 2011 Prelims · Keplers Law And Universal Law of Gravitation",
    "Angular momentum is conserved\n\n$\\therefore$ L[[SUB:1]] = L[[SUB:2]]\n\n$\\Rightarrow$ mr[[SUB:1]]v[[SUB:1]] = mr[[SUB:2]]v[[SUB:2]]\n\n$\\Rightarrow$ r[[SUB:1]]v[[SUB:1]] = r[[SUB:2]]v[[SUB:2]]\n\n$\\Rightarrow\\frac{{v}_1}{{v}_2}=\\frac{{r}_2}{{r}_1}$"
  ],
  [
    "The additional kinetic energy to be provided to a satellite of mass m revolving around a planet of mass M, to transfer it from a circular orbit of radius R[[SUB:1]] to another of radius R[[SUB:2]](R[[SUB:2]] > R[[SUB:1]]) is",
    [
      "GmM $(\\frac{1}{{R}_1^2}-\\frac{1}{{R}_2^2})$",
      "GmM $(\\frac{1}{{R}_1}-\\frac{1}{{R}_2})$",
      "2GmM $(\\frac{1}{{R}_1}-\\frac{1}{{R}_2})$",
      "$\\frac{1}{2}$GmM $(\\frac{1}{{R}_1}-\\frac{1}{{R}_2})$"
    ],
    4,
    "AIPMT 2010 Mains · Escape Speed And Motion of Satellites",
    "Total energy of the orbiting satellite of mass m having orbital radius r is\n\n$E=-\\frac{GMm}{2r}$\n\nwhere M is the mass of the planet.\n\nAdditional kinetic energy required to transfer the satellite from a circular orbit of radius R[[SUB:1]] to another radius R[[SUB:2]] is E[[SUB:2]]−E[[SUB:1]]\n\n$=-\\frac{GMm}{2{R}_2}-(-\\frac{GMm}{2{R}_1})=-\\frac{GMm}{2{R}_2}+\\frac{GMm}{2{R}_1}$\n\n$=\\frac{GMm}{2}(\\frac{1}{{R}_1}-\\frac{1}{{R}_2})$"
  ],
  [
    "The dependence of acceleration due to gravity g on distance r from the centre of a uniform solid Earth of radius R is correctly represented by which plot?\n\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2010-mains_q090_1.svg]]",
    [
      "(4) Linear rise to R, then 1/r² decay $g(r)\\text{ plot (4)}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2010-mains_q090_opt1.svg]]",
      "(1) Constant inside, drop outside $g(r)\\text{ plot (1)}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2010-mains_q090_opt2.svg]]",
      "(2) Zero inside, jump at R $g(r)\\text{ plot (2)}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2010-mains_q090_opt3.svg]]",
      "(3) 1/r² from origin $g(r)\\text{ plot (3)}$\n[[IMG:/assets/pyq-diagrams/neet-phy-vec/aipmt-2010-mains_q090_opt4.svg]]"
    ],
    1,
    "AIPMT 2010 Mains · Acceleration Due to Gravity And Its Variation",
    "Inside a uniform solid sphere g = (GM/R³)r (linear rise from 0 to R), and outside g = GM/r² (inverse-square decay)."
  ],
  [
    "(1) Centre of gravity (C.G) of a body is the point at which the weight of the body acts\n\n(2) Centre of mass coincides with the centre of gravity if the earth is assumed to have infinitely large radius.\n\n(3) To evaluate the gravitational field intensity due to any body at an external point, the entire mass of the body can be considered to be concentrated at its C.G.\n\n(4) The radius of gyration of any body rotating about an axis is the length of the perpendicular dropped from the C.G. of the body to the axis.\n\nWhich one of the following pairs of statements is correct ?",
    [
      "(4) and (1)",
      "(1) and (2)",
      "(2) and (3)",
      "(3) and (4)"
    ],
    1,
    "AIPMT 2010 Mains · Gravitational Potential And Gravitational Potential Energy",
    "Centre of gravity of a body is the point at which the weight of the body acts and the radius of gyration of any body rotating about an axis is the length of the perpendicular dropped from the CG of the body to the axis."
  ],
  [
    "A particle of mass M is situated at the centre of a spherical shell of same mass and radius a. The magnitude of the gravitational potential at a point sutuated at a/2 distance from the centre, will be :",
    [
      "$\\frac{GM}{a}$",
      "$\\frac{2GM}{a}$",
      "$\\frac{3GM}{a}$",
      "$\\frac{4GM}{a}$"
    ],
    3,
    "AIPMT 2010 Prelims · Gravitational Potential And Gravitational Potential Energy",
    "Here, Mass of a particle = M\nMass of a spherical shell = M\nRadius of a spherical shell = a\nLet O be centre of a spherical shell.\nGravitational potential at point P due to particle at O is\n\n${V}_1=-\\frac{GM}{a/2}$\n\nGravitational potential at point P due to spherical shell is\n\n${V}_2=-\\frac{GM}{a}$\n\nHence, total gravitational potential at point P is V = V[[SUB:1]] + V[[SUB:2]]\n\n$=-\\frac{GM}{a/2}+(-\\frac{GM}{a})=-\\frac{2GM}{a}-\\frac{GM}{a}=-\\frac{3GM}{a}$\n\n$|V|=\\frac{3GM}{a}$"
  ],
  [
    "The radii of circular orbits of two satellites A and B of the earth, are 4R and R, respectively. If the speed of satellite A is 3V, then the speed of satellite B will be",
    [
      "$\\frac{3V}{4}$",
      "6$V$",
      "12$V$",
      "$\\frac{3V}{2}$"
    ],
    2,
    "AIPMT 2010 Prelims · Escape Speed And Motion of Satellites",
    "Orbital velocity of a satellite in a circular orbit of radius a is given by\n\n$v=\\sqrt{\\frac{GM}{a}}$\n\n$\\Rightarrow v\\propto\\sqrt{\\frac{1}{a}}$\n\n$\\Rightarrow\\frac{{v}_2}{{v}_1}=\\sqrt{\\frac{{a}_1}{{a}_2}}$\n\n$\\therefore$ ${v}_2={v}_1\\sqrt{\\frac{4R}{R}}$ = 2v[[SUB:1]] = 6V"
  ],
  [
    "The figure shows elliptical orbit of a planet m about the sun S. The shaded area SCD is twice the shaded area SAB. If t[[SUB:1]] is the time for the planet to move from C to D and t[[SUB:2]] is the time to move from A to B then\n\n[[IMG:/assets/pyq-diagrams/physics/diag_f410a5fec182.webp]]",
    [
      "t[[SUB:1]] = 4t[[SUB:2]]",
      "t[[SUB:1]] = 2t[[SUB:2]]",
      "t[[SUB:1]] = t[[SUB:2]]",
      "t[[SUB:1]] > t[[SUB:2]]"
    ],
    2,
    "AIPMT 2009 · Keplers Law And Universal Law of Gravitation",
    "According to Kepler’s law, the areal velocity of a planet around the sun always remains constant.\n\nSCD : A[[SUB:1]]– t[[SUB:1]] (areal velocity constant)\nSAB : A[[SUB:2]] – t[[SUB:2]]\n\n$\\frac{{A}_1}{{t}_1}=\\frac{{A}_2}{{t}_2}$\n\n${t}_1={t}_2.\\frac{{A}_1}{{A}_2}$   (given A[[SUB:1]] = 2A[[SUB:2]])\n\n$={t}_2.\\frac{2{A}_2}{{A}_2}$\n\n$\\therefore$ ${t}_1=2{t}_2$"
  ],
  [
    "Two satellites of earth, S[[SUB:1]] and S[[SUB:2]] are moving in the same orbit. The mass of S[[SUB:1]] is four times the mass of S[[SUB:2]]. Which one of the following statements is true ?",
    [
      "The potential energies of earth and satellite in the two cases are equal.",
      "S[[SUB:1]] and S[[SUB:2]] are moving with the same speed.",
      "The kinetic energies of the two satellites are equal.",
      "The time period of S[[SUB:1]] is four times that of S[[SUB:2]]."
    ],
    2,
    "AIPMT 2007 · Escape Speed And Motion of Satellites",
    "Since orbital velocity of satellite is $v=\\sqrt{\\frac{GM}{r}}$\n\nit does not depend upon the mass of the satellite.\n\nTherefore, both satellites will move with same speed."
  ],
  [
    "The earth is assumed to be a sphere of radius R. A platform is arranged at a height R from the surface of the earth. The escape velocity of a body from this platform is fv, where v is its escape velocity from the surface of the Earth. The value of f is",
    [
      "1/2",
      "$\\sqrt{2}$",
      "1/$\\sqrt{2}$",
      "1/3"
    ],
    3,
    "AIPMT 2006 · Escape Speed And Motion of Satellites",
    "Escape velocity of the body from the surface of earth is v = $\\sqrt{2gR}$\n\nFor escape velocity of the body from the platform potential energy + kinetic energy = 0\n\n$-\\frac{GMm}{2R}+\\frac{1}{2}m{v}^2=0$\n\n$\\Rightarrow f{v}_{escape}=\\sqrt{\\frac{GM}{{R}^2}.R}=\\sqrt{gR}=fv$\n\nFrom the surface of the earth, ${v}_{escape}=\\sqrt{2gR}$\n\n$\\therefore f{v}_{escape}=\\frac{{v}_{escape}}{\\sqrt{2}}$, $\\therefore$ $f=\\frac{1}{\\sqrt{2}}$"
  ],
  [
    "Imagine a new planet having the same density as that of earth but it is 3 times bigger than the earth in size. If the acceleration due to gravity on the surface of earth is g and that on the surface of the new planet is g', then",
    [
      "g' = g/9",
      "g' = 27g",
      "g' = 9g",
      "g' = 3g"
    ],
    4,
    "AIPMT 2005 · Acceleration Due to Gravity And Its Variation",
    "We know that\n\n$g=\\frac{GM}{{R}^2}=\\frac{G(\\frac{4}{3}\\pi{R}^3)}{{R}^2}=\\frac{4}{3}\\pi GR\\rho$\n\n$\\frac{g'}{g}=\\frac{R'}{R}=\\frac{3R}{R}=3$\n\n$\\therefore$ g' = 3g"
  ],
  [
    "For a satellite moving in an orbit around the earth, the ratio of kinetic energy to potential energy is",
    [
      "1/2",
      "1/$\\sqrt{2}$",
      "2",
      "$\\sqrt{2}$"
    ],
    1,
    "AIPMT 2005 · Escape Speed And Motion of Satellites",
    "K.E. of satellite moving in an orbit around the earth is\n\n$K=\\frac{1}{2}m{v}^2=\\frac{1}{2}m{(\\sqrt{\\frac{GM}{r}})}^2=\\frac{GMm}{2r}$\n\nP.E. of satellite and earth system is\n\n$U=\\frac{GMm}{r}$\n\n$\\Rightarrow\\frac{K}{U}=\\frac{\\frac{GMm}{2r}}{\\frac{GMm}{r}}=\\frac{1}{2}$"
  ],
  [
    "The density of a newly discovered planet is twice that of earth. The acceleration due to gravity at the surface of the planet is equal to that at the surface of the earth. If the radius of the earth is R, the radius of the planet would be",
    [
      "2R",
      "4R",
      "$\\frac{1}{4}$R",
      "$\\frac{1}{2}$R"
    ],
    4,
    "AIPMT 2004 · Acceleration Due to Gravity And Its Variation",
    "From equation of acceleration due to gravity.\n\n${g}_{e}=\\frac{G{M}_{e}}{{R}_{e}^2}=\\frac{G(4/3)\\pi{R}_{e}^3}{{R}_{e}^2}{\\rho}_{e}$\n\n${g}_{e}\\propto{R}_{e}{\\rho}_{e}$\n\nAcceleration due to gravity of planet\n\n${g}_{p}\\propto{R}_{p}{\\rho}_{p}$\n\n$\\therefore$ ${R}_{e}{\\rho}_{e}={R}_{p}{\\rho}_{p}\\Rightarrow{R}_{e}{\\rho}_{e}={R}_{p}2{\\rho}_{e}$\n\n$\\Rightarrow{R}_{e}=\\frac{1}{2}R$   ($\\because$ R[[SUB:e]] = R)"
  ],
  [
    "Two spheres of masses m and M are situated in air and the gravitational force between them is F. The space around the masses is now filled with a liquid of specific gravity 3. The gravitational force will now be",
    [
      "3 F",
      "F",
      "F/3",
      "F/9"
    ],
    2,
    "AIPMT 2003 · Keplers Law And Universal Law of Gravitation",
    "Gravitational force is independent of medium, Hence, this will remain same."
  ],
  [
    "The acceleration due to gravity on the planet A is 9 times the acceleration due to gravity on planet B. A man jumps to a height of 2 m on the surface of A. What is the height of jump by the same person on the planet B?",
    [
      "(2/9) m",
      "18 m",
      "6 m",
      "(2/3) m"
    ],
    2,
    "AIPMT 2003 · Acceleration Due to Gravity And Its Variation",
    "The velocity of the mass while reaching the surface of both the planets will be same.\n\ni.e., $\\sqrt{2g'h'}=\\sqrt{2gh}$\n\n$\\sqrt{2\\times g\\times h'}=\\sqrt{2\\times 9g\\times 2}$\n\n$\\Rightarrow 2h'=36$\n\n$\\Rightarrow h'=18m$"
  ],
  [
    "A body of mass m is placed on earth's surface which is taken from earth surface to a height of h = 3R, then change in gravitational potential energy is",
    [
      "$\\frac{mgR}{4}$",
      "$\\frac{2}{3}mgR$",
      "$\\frac{3}{4}mgR$",
      "$\\frac{mgR}{2}$"
    ],
    3,
    "AIPMT 2002 · Gravitational Potential And Gravitational Potential Energy",
    "Gravitational potential energy on earth’s surface = $-\\frac{GMm}{R}$, where M and R are the mass and radius of the earth respectively, m is the mass of the body and G is the universal gravitational constant.\n\nGravitational potential energy at a height h = 3R\n\n$=-\\frac{GMm}{R+h}=-\\frac{GMm}{R+3R}=-\\frac{GMm}{4R}$\n\n$\\therefore$ Change in potential energy\n\n$=-\\frac{GMm}{4R}-(-\\frac{GMm}{R})$\n\n$=-\\frac{GMm}{4R}+\\frac{GMm}{R}$\n\n$=\\frac{3}{4}\\frac{GMm}{R}$ $=\\frac{3}{4}mgR$"
  ],
  [
    "With what velocity should a particle be projected so that its height becomes equal to radius of earth?",
    [
      "${(\\frac{GM}{R})}^{1/2}$",
      "${(\\frac{8GM}{R})}^{1/2}$",
      "${(\\frac{2GM}{R})}^{1/2}$",
      "${(\\frac{4GM}{R})}^{1/2}$"
    ],
    1,
    "AIPMT 2001 · Escape Speed And Motion of Satellites",
    "Using ${v}^2=\\frac{2gh}{1+\\frac{h}{R}}$ and given h = R\n\n$\\therefore$ $v=\\sqrt{gR}=\\sqrt{\\frac{GM}{R}}$"
  ],
  [
    "For a planet having mass equal to mass of the earth but radius is one fourth of radius of the earth. Then escape velocity for this planet will be",
    [
      "11.2 km/sec",
      "22.4 km/sec",
      "5.6 km/sec",
      "44.8 km/sec."
    ],
    2,
    "AIPMT 2000 · Escape Speed And Motion of Satellites",
    "${v}_{earth}=\\sqrt{\\frac{2G{M}_{e}}{{R}_{e}}}$\n\n${v}_{planet}=\\sqrt{\\frac{2G{M}_{p}}{{R}_{p}}}=\\sqrt{\\frac{2G{M}_{e}}{{R}_{e}/4}}=\\sqrt{\\frac{8G{M}_{e}}{{R}_{e}}}$\n\n$\\frac{{v}_{planet}}{{v}_{earth}}=\\sqrt{\\frac{8G{M}_{e}}{{R}_{e}}}\\times\\sqrt{\\frac{{R}_{e}}{2G{M}_{e}}}=2$\n\n$\\therefore$ ${v}_{planet}=2\\times{v}_{earth}$\n\n= 2 $\\times$ 11.2 = 22.4 km/s"
  ],
  [
    "A body of weight 72 N moves from the surface of earth at a height half of the radius of earth, then gravitational force exerted on it will be",
    [
      "36 N",
      "32 N",
      "144 N",
      "50 N"
    ],
    2,
    "AIPMT 2000 · Acceleration Due to Gravity And Its Variation",
    "${F}_{surface}=G\\frac{Mm}{{R}_{e}^2}$\n\n${F}_{{R}_{e}/2}=G\\frac{Mm}{{({R}_{e}+{R}_{e}/2)}^2}=\\frac{4}{9}\\times{F}_{surface}$\n\n$=\\frac{4}{9}\\times 72=32N$"
  ],
  [
    "The escape velocity of a sphere of mass $m$ is given by ($G$ = universal gravitational constant, ${M}_{e}$ = mass of earth and ${R}_{e}$ = radius of earth)",
    [
      "$\\sqrt{\\frac{G{M}_{e}}{{R}_{e}}}$",
      "$\\sqrt{\\frac{2G{M}_{e}}{{R}_{e}}}$",
      "$\\sqrt{\\frac{2Gm}{{R}_{e}}}$",
      "$\\frac{G{M}_{e}}{{R}_{e}^2}$"
    ],
    2,
    "AIPMT 1999 · Escape Speed And Motion of Satellites",
    "To escape, the kinetic energy given at the surface must equal the magnitude of the gravitational potential energy there.\n\n$\\frac{1}{2}m{v}_{e}^2=\\frac{G{M}_{e}m}{{R}_{e}}$\n\n${v}_{e}=\\sqrt{\\frac{2G{M}_{e}}{{R}_{e}}}$, independent of the mass $m$ of the sphere."
  ],
  [
    "The escape velocity of a body on the surface of the earth is $11.2\\ \\mathrm{km}/\\mathrm{s}$. If the earth's mass increases to twice its present value and radius of the earth becomes half, the escape velocity becomes",
    [
      "$22.4\\ \\mathrm{km}/\\mathrm{s}$",
      "$44.8\\ \\mathrm{km}/\\mathrm{s}$",
      "$5.6\\ \\mathrm{km}/\\mathrm{s}$",
      "$11.2\\ \\mathrm{km}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1997 · Escape Speed And Motion of Satellites",
    "Escape velocity ${v}_{e}=\\sqrt{\\frac{2GM}{R}}$, so ${v}_{e}\\propto\\sqrt{\\frac{M}{R}}$.\n\nWith $M'=2M$ and $R'=\\frac{R}{2}$: $\\frac{{v}_{e}^{'}}{{v}_{e}}=\\sqrt{\\frac{2M}{M}\\times\\frac{R}{R/2}}=\\sqrt{4}=2$.\n\n${v}_{e}^{'}=2\\times 11.2=22.4\\ \\mathrm{km}/\\mathrm{s}$."
  ],
  [
    "The period of revolution of planet $A$ around the sun is 8 times that of $B$. The distance of $A$ from the sun is how many times greater than that of $B$ from the sun?",
    [
      "4",
      "5",
      "2",
      "3"
    ],
    1,
    "AIPMT 1997 · Keplers Law And Universal Law of Gravitation",
    "Kepler's third law: ${T}^2\\propto{r}^3$.\n\n${(\\frac{{r}_{A}}{{r}_{B}})}^3={(\\frac{{T}_{A}}{{T}_{B}})}^2={8}^2=64$.\n\n$\\frac{{r}_{A}}{{r}_{B}}=\\sqrt[64]{64}=4$."
  ],
  [
    "What will be the formula of mass of the earth in terms of $g$, $R$ and $G$?",
    [
      "$G\\frac{R}{g}$",
      "$g\\frac{{R}^2}{G}$",
      "${g}^2\\frac{R}{G}$",
      "$G\\frac{g}{R}$"
    ],
    2,
    "AIPMT 1996 · Acceleration Due to Gravity And Its Variation",
    "On the earth's surface the weight of a body equals the gravitational pull of the earth: $mg=\\frac{GMm}{{R}^2}$.\n\nSo $g=\\frac{GM}{{R}^2}$, which gives $M=\\frac{g{R}^2}{G}$."
  ],
  [
    "A ball is dropped from a spacecraft revolving around the earth at a height of 120 km. What will happen to the ball?",
    [
      "it will fall down to the earth gradually",
      "it will go very far in the space",
      "it will continue to move with the same speed along the original orbit of spacecraft",
      "it will move with the same speed, tangentially to the spacecraft"
    ],
    3,
    "AIPMT 1996 · Escape Speed And Motion of Satellites",
    "At the moment of release the ball has the same velocity as the spacecraft, i.e. the orbital velocity ${v}_0=\\sqrt{\\frac{GM}{r}}$ of that orbit.\n\nThe only force on it is the earth's gravity, $\\frac{GMm}{{r}^2}$, which is exactly the centripetal force $\\frac{m{v}_0^2}{r}$ needed for that orbit at that speed.\n\nSo the ball itself becomes a satellite: it neither falls nor flies off, but continues to move with the same speed along the original orbit of the spacecraft."
  ],
  [
    "The acceleration due to gravity $g$ and mean density of the earth $\\rho$ are related by which of the following relations? (where $G$ is the gravitational constant and $R$ is the radius of the earth.)",
    [
      "$\\rho=\\frac{3g}{4\\pi GR}$",
      "$\\rho=\\frac{3g}{4\\pi G{R}^3}$",
      "$\\rho=\\frac{4\\pi g{R}^2}{3G}$",
      "$\\rho=\\frac{4\\pi g{R}^3}{3G}$"
    ],
    1,
    "AIPMT 1995 · Acceleration Due to Gravity And Its Variation",
    "$g=\\frac{GM}{{R}^2}$ with $M=\\frac{4}{3}\\pi{R}^3\\rho$.\n\n$g=\\frac{G}{{R}^2}\\times\\frac{4}{3}\\pi{R}^3\\rho=\\frac{4}{3}\\pi GR\\rho$.\n\n$\\rho=\\frac{3g}{4\\pi GR}$."
  ],
  [
    "Two particles of equal mass go around a circle of radius $R$ under the action of their mutual gravitational attraction. The speed $v$ of each particle is",
    [
      "$\\frac{1}{2}\\sqrt{\\frac{Gm}{R}}$",
      "$\\sqrt{\\frac{4Gm}{R}}$",
      "$\\frac{1}{2R}\\sqrt{\\frac{1}{Gm}}$",
      "$\\sqrt{\\frac{Gm}{R}}$"
    ],
    1,
    "AIPMT 1995 · Keplers Law And Universal Law of Gravitation",
    "Let each particle have mass $m$. They stay at opposite ends of a diameter, so their separation is $2R$ and each moves on the circle of radius $R$ about the common centre of mass.\n\nForce on each particle: $F=\\frac{Gm\\cdot m}{(2R{)}^2}=\\frac{G{m}^2}{4{R}^2}$.\n\nThis force provides the centripetal force: $\\frac{m{v}^2}{R}=\\frac{G{m}^2}{4{R}^2}$.\n\n${v}^2=\\frac{Gm}{4R}\\Rightarrow v=\\frac{1}{2}\\sqrt{\\frac{Gm}{R}}$."
  ],
  [
    "The earth (mass $=6\\times{10}^{24}\\ \\mathrm{kg}$) revolves around the sun with an angular velocity of $2\\times{10}^{-7}\\ \\mathrm{rad}/\\mathrm{s}$ in a circular orbit of radius $1.5\\times{10}^8\\ \\mathrm{km}$. The force exerted by the sun on the earth, in newton, is",
    [
      "$36\\times{10}^{21}$",
      "$27\\times{10}^{39}$",
      "zero",
      "$18\\times{10}^{25}$"
    ],
    1,
    "AIPMT 1995 · Keplers Law And Universal Law of Gravitation",
    "The sun's gravitational pull provides the centripetal force: $F=m{\\omega}^2r$.\n\n$r=1.5\\times{10}^8\\ \\mathrm{km}=1.5\\times{10}^{11}\\ \\mathrm{m}$.\n\n$F=6\\times{10}^{24}\\times(2\\times{10}^{-7}{)}^2\\times 1.5\\times{10}^{11}=(6\\times 4\\times 1.5)\\times{10}^{24-14+11}$.\n\n$F=36\\times{10}^{21}\\ \\mathrm{N}$."
  ],
  [
    "The radius of earth is about 6400 km and that of mars is 3200 km. The mass of the earth is about 10 times mass of mars. An object weighs 200 N on the surface of earth. Its weight on the surface of mars will be",
    [
      "$20\\ \\mathrm{N}$",
      "$8\\ \\mathrm{N}$",
      "$80\\ \\mathrm{N}$",
      "$40\\ \\mathrm{N}$"
    ],
    3,
    "AIPMT 1994 · Acceleration Due to Gravity And Its Variation",
    "$g=\\frac{GM}{{R}^2}$, so $\\frac{{g}_{m}}{{g}_{e}}=\\frac{{M}_{m}}{{M}_{e}}\\times{(\\frac{{R}_{e}}{{R}_{m}})}^2=\\frac{1}{10}\\times{(\\frac{6400}{3200})}^2=\\frac{4}{10}=0.4$.\n\nThe mass of the object is unchanged, so ${W}_{m}=0.4\\times{W}_{e}=0.4\\times 200=80\\ \\mathrm{N}$."
  ],
  [
    "The distance of two planets from the sun are ${10}^{13}\\ \\mathrm{m}$ and ${10}^{12}\\ \\mathrm{m}$ respectively. The ratio of time periods of the planets is",
    [
      "$\\sqrt{10}$",
      "$10\\sqrt{10}$",
      "$10$",
      "$\\frac{1}{\\sqrt{10}}$"
    ],
    2,
    "AIPMT 1994 · Keplers Law And Universal Law of Gravitation",
    "Kepler's third law: ${T}^2\\propto{r}^3$, so $T\\propto{r}^{3/2}$.\n\n$\\frac{{T}_1}{{T}_2}={(\\frac{{10}^{13}}{{10}^{12}})}^{3/2}={10}^{3/2}=10\\sqrt{10}$."
  ],
  [
    "If the gravitational force between two objects were proportional to $1/R$ (and not as $1/{R}^2$), where $R$ is the distance between them, then a particle in a circular path (under such a force) would have its orbital speed $v$, proportional to",
    [
      "$R$",
      "${R}^0$ (independent of $R$)",
      "$1/{R}^2$",
      "$1/R$"
    ],
    2,
    "AIPMT 1994 · Escape Speed And Motion of Satellites",
    "Let the force be $F=\\frac{k}{R}$, where $k$ is a constant.\n\nFor circular motion this force is the centripetal force: $\\frac{m{v}^2}{R}=\\frac{k}{R}$.\n\n${v}^2=\\frac{k}{m}$, so $v$ does not depend on $R$, i.e. $v\\propto{R}^0$."
  ],
  [
    "The escape velocity from earth is $11.2\\ \\mathrm{km}/\\mathrm{s}$. If a body is to be projected in a direction making an angle ${45}^{\\circ}$ to the vertical, then the escape velocity is",
    [
      "$11.2\\times 2\\ \\mathrm{km}/\\mathrm{s}$",
      "$11.2\\ \\mathrm{km}/\\mathrm{s}$",
      "$11.2/\\sqrt{2}\\ \\mathrm{km}/\\mathrm{s}$",
      "$11.2\\sqrt{2}\\ \\mathrm{km}/\\mathrm{s}$"
    ],
    2,
    "AIPMT 1993 · Escape Speed And Motion of Satellites",
    "A body escapes when its kinetic energy is at least the magnitude of its potential energy at the surface: $\\frac{1}{2}m{v}_{e}^2=\\frac{GMm}{R}$, so ${v}_{e}=\\sqrt{\\frac{2GM}{R}}$.\n\nEnergy is a scalar, so this condition does not involve the direction of projection.\n\nThe escape velocity is $11.2\\ \\mathrm{km}/\\mathrm{s}$ at any angle, including ${45}^{\\circ}$ to the vertical."
  ],
  [
    "A satellite $A$ of mass $m$ is at a distance of $r$ from the surface of the earth. Another satellite $B$ of mass $2m$ is at a distance of $2r$ from the earth's centre. Their time periods are in the ratio of",
    [
      "$1:2$",
      "$1:16$",
      "$1:32$",
      "$1:2\\sqrt{2}$"
    ],
    4,
    "AIPMT 1993 · Escape Speed And Motion of Satellites",
    "The period of a satellite, $T=2\\pi\\sqrt{\\frac{{r}^3}{GM}}$, does not depend on the satellite's mass; $T\\propto{r}^{3/2}$, where $r$ is the orbit radius.\n\nTaking the orbit radii as $r$ and $2r$: $\\frac{{T}_{A}}{{T}_{B}}={(\\frac{r}{2r})}^{3/2}=\\frac{1}{2\\sqrt{2}}$.\n\nSo ${T}_{A}:{T}_{B}=1:2\\sqrt{2}$."
  ],
  [
    "The mean radius of earth is $R$, its angular speed on its own axis is $\\omega$ and the acceleration due to gravity at earth's surface is $g$. What will be the radius of the orbit of a geostationary satellite?",
    [
      "$({R}^2g/{\\omega}^2{)}^{1/3}$",
      "$(Rg/{\\omega}^2{)}^{1/3}$",
      "$({R}^2{\\omega}^2/g{)}^{1/3}$",
      "$({R}^2g/\\omega{)}^{1/3}$"
    ],
    1,
    "AIPMT 1992 · Escape Speed And Motion of Satellites",
    "A geostationary satellite revolves with the earth's angular speed $\\omega$.\n\nGravity provides the centripetal force: $\\frac{GMm}{{r}^2}=m{\\omega}^2r\\Rightarrow{r}^3=\\frac{GM}{{\\omega}^2}$.\n\nAt the surface $g=\\frac{GM}{{R}^2}$, so $GM=g{R}^2$.\n\n${r}^3=\\frac{g{R}^2}{{\\omega}^2}\\Rightarrow r={(\\frac{{R}^2g}{{\\omega}^2})}^{1/3}$."
  ],
  [
    "The satellite of mass $m$ is orbiting around the earth in a circular orbit with a velocity $v$. What will be its total energy?",
    [
      "$(3/4)m{v}^2$",
      "$(1/2)m{v}^2$",
      "$m{v}^2$",
      "$-(1/2)m{v}^2$"
    ],
    4,
    "AIPMT 1991 · Escape Speed And Motion of Satellites",
    "In a circular orbit of radius $r$: $\\frac{m{v}^2}{r}=\\frac{GMm}{{r}^2}\\Rightarrow\\frac{GMm}{r}=m{v}^2$.\n\nKinetic energy $K=\\frac{1}{2}m{v}^2$; potential energy $U=-\\frac{GMm}{r}=-m{v}^2$.\n\nTotal energy $E=K+U=\\frac{1}{2}m{v}^2-m{v}^2=-\\frac{1}{2}m{v}^2$."
  ],
  [
    "A planet is moving in an elliptical orbit around the sun. If $T$, $V$, $E$ and $L$ stand respectively for its kinetic energy, gravitational potential energy, total energy and magnitude of angular momentum about the centre of force, which of the following is correct?",
    [
      "$T$ is conserved",
      "$V$ is always positive",
      "$E$ is always negative",
      "$L$ is conserved but direction of vector $L$ changes continuously"
    ],
    3,
    "AIPMT 1990 · Keplers Law And Universal Law of Gravitation",
    "Gravity is a central force, so its torque about the sun is zero: the angular momentum is conserved in magnitude and direction (the orbit stays in one plane), so (4) is wrong.\n\n$V=-\\frac{GMm}{r}$ is always negative, so (2) is wrong.\n\nThe planet moves fastest at perihelion and slowest at aphelion, so $T$ changes; (1) is wrong.\n\nThe orbit is bound (closed), so $E=T+V=-\\frac{GMm}{2a}$ is always negative; (3) is correct."
  ],
  [
    "If the gravitational force between two objects were proportional to $1/R$ (and not as $1/{R}^2$), where $R$ is the distance between them, then a particle in a circular path (under such a force) would have its orbital speed $v$, proportional to",
    [
      "$R$",
      "${R}^0$ (independent of $R$)",
      "$1/{R}^2$",
      "$1/R$"
    ],
    2,
    "AIPMT 1989 · Escape Speed And Motion of Satellites",
    "Let the force be $F=\\frac{k}{R}$, where $k$ is a constant.\n\nFor circular motion this force is the centripetal force: $\\frac{m{v}^2}{R}=\\frac{k}{R}$.\n\n${v}^2=\\frac{k}{m}$, so $v$ does not depend on $R$, i.e. $v\\propto{R}^0$."
  ],
  [
    "For a satellite escape velocity is $11\\ \\mathrm{km}/\\mathrm{s}$. If the satellite is launched at an angle of ${60}^{\\circ}$ with the vertical, then escape velocity will be",
    [
      "$11\\ \\mathrm{km}/\\mathrm{s}$",
      "$11\\sqrt{3}\\ \\mathrm{km}/\\mathrm{s}$",
      "$\\frac{11}{\\sqrt{3}}\\ \\mathrm{km}/\\mathrm{s}$",
      "$33\\ \\mathrm{km}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1989 · Escape Speed And Motion of Satellites",
    "The escape condition is an energy condition: $\\frac{1}{2}m{v}_{e}^2=\\frac{GMm}{R}\\Rightarrow{v}_{e}=\\sqrt{\\frac{2GM}{R}}$.\n\nKinetic energy depends only on the speed, not on the direction of launch.\n\nSo the escape velocity stays $11\\ \\mathrm{km}/\\mathrm{s}$ for a launch at ${60}^{\\circ}$ with the vertical."
  ],
  [
    "The distance of two planets from the sun are ${10}^{13}\\ \\mathrm{m}$ and ${10}^{12}\\ \\mathrm{m}$ respectively. The ratio of time periods of the planets is",
    [
      "$\\sqrt{10}$",
      "$10\\sqrt{10}$",
      "$10$",
      "$\\frac{1}{\\sqrt{10}}$"
    ],
    2,
    "AIPMT 1988 · Keplers Law And Universal Law of Gravitation",
    "Kepler's third law: ${T}^2\\propto{r}^3$, so $T\\propto{r}^{3/2}$.\n\n$\\frac{{T}_1}{{T}_2}={(\\frac{{10}^{13}}{{10}^{12}})}^{3/2}={10}^{3/2}=10\\sqrt{10}$."
  ],
  [
    "The largest and the shortest distance of the earth from the sun are ${r}_1$ and ${r}_2$. Its distance from the sun when it is at perpendicular to the major-axis of the orbit drawn from the sun is",
    [
      "$\\frac{{r}_1+{r}_2}{4}$",
      "$\\frac{{r}_1+{r}_2}{{r}_1-{r}_2}$",
      "$\\frac{2{r}_1{r}_2}{{r}_1+{r}_2}$",
      "$\\frac{{r}_1+{r}_2}{3}$"
    ],
    3,
    "AIPMT 1988 · Keplers Law And Universal Law of Gravitation",
    "The sun is at a focus of the elliptical orbit. With semi-major axis $a$ and eccentricity $e$: ${r}_1=a(1+e)$ and ${r}_2=a(1-e)$.\n\nThe required distance (measured along the perpendicular to the major axis through the focus) is the semi-latus rectum $l=a(1-{e}^2)$.\n\n${r}_1+{r}_2=2a$ and ${r}_1{r}_2={a}^2(1-{e}^2)$.\n\n$l=\\frac{{a}^2(1-{e}^2)}{a}=\\frac{{r}_1{r}_2}{({r}_1+{r}_2)/2}=\\frac{2{r}_1{r}_2}{{r}_1+{r}_2}$."
  ]
];

export const phy08Pyqs: Question[] = buildChapterPyqs('phy-ch8', RAW_PYQS);
