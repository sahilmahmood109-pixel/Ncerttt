import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "A cylindrical cork of uniform density floats in a liquid of density ${\\rho}_1$. If the cork is depressed slightly and released, it oscillates harmonically with time period $T$. If the same cork floats in another liquid of density ${\\rho}_2$, then the similar oscillation has time period $2T$. The value of ${\\rho}_2/{\\rho}_1$ is:",
    [
      "1/4",
      "4",
      "2",
      "$1/2$"
    ],
    1,
    "RE-NEET 2026 · Simple Harmonic Motion Shm",
    "Time period of a cylinder oscillating inside the liquid\n\n$$\\begin{aligned}&T=2\\pi\\sqrt{\\frac{{\\rho}_{s}l}{{\\rho}_{l}g}} \\\\ &\\frac{{T}_1}{{T}_2}=\\sqrt{\\frac{{\\rho}_2}{{\\rho}_1}}[\\because{\\rho}_{s}\\rightarrow\\text{constant}] \\\\ &\\frac{T}{2T}=\\sqrt{\\frac{{\\rho}_2}{{\\rho}_1}} \\\\ &\\frac{{\\rho}_2}{{\\rho}_1}=\\frac{1}{4}\\end{aligned}$$"
  ],
  [
    "Consider a spring-mass simple harmonic oscillator in one dimension. The mass of the particle is $m\\ \\mathrm{kg}$ and the spring constant is $k{\\mathrm{Nm}}^{-1}$. At a given instant, the extension of the spring is $x$-meter and the speed of the particle is $v{\\ \\mathrm{ms}}^{-1}$. On the $x-v$ plane, if the graph of $v$ as a function of $x$ is a circle, then the correct option is:",
    [
      "$k=\\sqrt{m}$",
      "$k=\\frac{1}{m}$",
      "$k=m$",
      "$k={m}^2$"
    ],
    3,
    "RE-NEET 2026 · Mathematical Representation of Shm",
    "Velocity $v$ as a function of $n$ is given by\n\n$$\\begin{aligned}&v=\\omega\\sqrt{{A}^2-{x}^2} \\\\ &{v}^2={\\omega}^2({A}^2-{x}^2) \\\\ &\\frac{{v}^2}{{\\omega}^2}+{x}^2={A}^2\\end{aligned}$$\n\nGiven that above equation is of a circle\n\nHence, ${\\omega}^2=1$\n\n$$\\begin{aligned}&\\frac{k}{m}=1 \\\\ &k=m\\end{aligned}$$"
  ],
  [
    "For a simple pendulum, having time period $T$, the variation of kinetic energy (K.E.) with time $(t)$ is represented by:",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2026_q140_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2026_q140_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2026_q140_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2026_q140_4.webp]]"
    ],
    3,
    "NEET 2026 · Energy in Shm",
    "$$\\begin{aligned}&\\text{Kinetic energy,}K=\\frac{1}{2}m{v}^2 \\\\ &\\begin{aligned}&=\\frac{1}{2}m{A}^2{\\omega}^2{\\cos}^2(\\omega t+\\phi) \\\\ &\\therefore K\\propto{\\cos}^2(\\omega t+\\phi)\\end{aligned}\\end{aligned}$$"
  ],
  [
    "The sum of kinetic energy and potential energy of a simple pendulum bob is 0.02 joule. The speed of the simple pendulum bob at equilibrium position is approximately:\n\n(Consider mass of the bob $=20\\ \\mathrm{g}$ )",
    [
      "$0.2\\ \\mathrm{m}/\\mathrm{s}$",
      "$1.41\\ \\mathrm{m}/\\mathrm{s}$",
      "$14.1\\ \\mathrm{m}/\\mathrm{s}$",
      "$2.0\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    2,
    "NEET 2026 · Energy in Shm",
    "At equilibrium position\n\nTotal energy = K.E\n\n$$\\begin{aligned}&\\frac{1}{2}m{v}^2=0.02 \\\\ &\\frac{1}{2}\\times 20\\times{v}^2\\times{10}^{-3}=2\\times{10}^{-2} \\\\ &v=\\sqrt{2} \\\\ &v=1.41\\ \\mathrm{m}/\\mathrm{s}\\end{aligned}$$"
  ],
  [
    "Savitha, a XI standard student, while conducting an experiment to determine the effective length of a simple pendulum $L$, notes down the data of time taken to complete 30 oscillations as 60 s and hence calculates the length of the simple pendulum as: (Take ${\\pi}^2=9.8$, and $g=9.8\\ \\mathrm{m}/{\\mathrm{s}}^2$ )",
    [
      "0.75 m",
      "1.5 m",
      "2 m",
      "1 m"
    ],
    4,
    "NEET 2026 · Simple Pendulum",
    "Time taken for 30 oscillations $=60\\ \\mathrm{s}$\n\nTime period of simple pendulum = Time taken for 1 oscillation\n\n$$\\begin{aligned}&\\Rightarrow T=\\frac{60}{30}=2\\ \\mathrm{s} \\\\ &T=2\\pi\\sqrt{\\frac{I}{g}}\\Rightarrow I=\\frac{g{T}^2}{4{\\pi}^2}=\\frac{9.8\\times 2\\times 2}{4\\times 9.8}=1\\ \\mathrm{m}\\end{aligned}$$"
  ],
  [
    "In an oscillating spring mass system, a spring is connected to a box filled with sand. As the box oscillates, sand leaks slowly out of the box vertically so that the average frequency $\\omega(t)$ and average amplitude $A(t)$ of the system change with time $t$. Which one of the following options schematically depicts these changes correctly?",
    [
      "[[IMG:/assets/pyq-diagrams/physics/diag_180c2c9c84d9.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_54b18746ec64.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_a0599ab0e6b9.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_5c08307a78c5.webp]]"
    ],
    4,
    "NEET 2025 · Spring Mass System",
    "At any point of time, time period is given by\n\n$T=2\\pi\\sqrt{\\frac{m}{k}}$\n\nHere $m$ is decreasing, so time period $T$ will be decreasing\n\nSince $\\omega=\\frac{2\\pi}{T}$\n\nHence as mass leaks, $\\omega$ will increase\n\nNow, at any instant\n\n$mg=k{x}_0$\n\nSo, equilibrium length ${x}_0=\\frac{mg}{k}$, where $m$ is decreasing\n\nSo, equilibrium length will decrease.\n\nSo, amplitude also go on decreasing."
  ],
  [
    "Two identical point masses $P$ and $Q$, suspended from two separate massless springs of spring constants ${k}_1$ and ${k}_2$, respectively, oscillate vertically. If their maximum speeds are the same, the ratio ( $AQ/{A}_{\\rho}$ ) of the amplitude $AQ$ of mass $Q$ to the amplitude ${A}_{\\rho}$ of mass $P$ is",
    [
      "$\\sqrt{\\frac{{k}_2}{{k}_1}}$",
      "$\\sqrt{\\frac{{k}_1}{{k}_2}}$",
      "$\\frac{{k}_2}{{k}_1}$",
      "$\\frac{{k}_1}{{k}_2}$"
    ],
    2,
    "NEET 2025 · Spring Mass System",
    "Two identical point masses, $P$ and $Q$, are suspended from two separate massless springs with spring constants ${k}_1$ and ${k}_2$, respectively. These masses oscillate vertically, and it is given that their maximum speeds are the same. We need to determine the ratio of the amplitude ${A}_{Q}$ of mass $Q$ to the amplitude ${A}_{P}$ of mass $P$.\n\nThe maximum velocity $V$ for an oscillating mass is given by the equation $V=A\\omega$, where $A$ is the amplitude and $\\omega$ is the angular frequency.\n\nGiven that the maximum velocities of $P$ and $Q$ are the same:\n\n${v}_{P}={v}_{Q}$\n\nThis implies:\n\n${A}_{P}{\\omega}_{P}={A}_{Q}{\\omega}_{Q}$\n\nFrom this, the ratio of the amplitudes can be expressed as:\n\n$\\frac{{A}_{Q}}{{A}_{P}}=\\frac{{\\omega}_{P}}{{\\omega}_{Q}}$\n\nThe angular frequency $\\omega$ of a mass-spring system is given by:\n\n$\\omega=\\sqrt{\\frac{k}{m}}$\n\nThus, for the two masses:\n\n${\\omega}_{P}=\\sqrt{\\frac{{k}_1}{m}}\\text{and}{\\omega}_{Q}=\\sqrt{\\frac{{k}_2}{m}}$\n\nSubstituting these into the ratio equation, we get:\n\n$\\frac{{A}_{Q}}{{A}_{P}}=\\frac{\\sqrt{\\frac{k1}{m}}}{\\sqrt{\\frac{k2}{m}}}=\\sqrt{\\frac{{k}_1}{{k}_2}}$\n\nHence, the ratio of the amplitude of mass $Q$ to the amplitude of mass $P$ is:\n\n$\\sqrt{\\frac{{k}_1}{{k}_2}}$"
  ],
  [
    "A particle executing simple harmonic motion with amplitude A has the same potential and kinetic energies at the displacement",
    [
      "$2\\sqrt{A}$",
      "$\\frac{A}{2}$",
      "$\\frac{A}{\\sqrt{2}}$",
      "$A\\sqrt{2}$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Energy in Shm",
    "In simple harmonic motion (SHM), the total mechanical energy of the system is conserved and is a combination of kinetic energy (KE) and potential energy (PE). The total energy (E) of the particle can be expressed as:\n\n$E=\\frac{1}{2}k{A}^2,$\n\nwhere $k$ is the spring constant, and $A$ is the amplitude of motion.\n\nAt a displacement $x$, the potential energy (PE) and kinetic energy (KE) of the particle are given by:\n\n$\\text{PE}=\\frac{1}{2}k{x}^2$\n\n$\\text{KE}=E-\\text{PE}=\\frac{1}{2}k{A}^2-\\frac{1}{2}k{x}^2=\\frac{1}{2}k({A}^2-{x}^2)$\n\nWe need to find the displacement where the potential and kinetic energies are equal. This implies:\n\n$\\text{PE}=\\text{KE}$\n\nThus, we get:\n\n$\\frac{1}{2}k{x}^2=\\frac{1}{2}k({A}^2-{x}^2)$\n\nBy simplifying, we get:\n\n${x}^2={A}^2-{x}^2$\n\nAdding ${x}^2$ to both sides:\n\n$2{x}^2={A}^2$\n\nNow, solving for $x$:\n\n$x=\\frac{A}{\\sqrt{2}}$\n\nTherefore, the displacement at which the potential and kinetic energies are equal is:\n\nOption C:\n\n$\\frac{A}{\\sqrt{2}}$"
  ],
  [
    "The two-dimensional motion of a particle, described by $\\vec{r}=(\\hat{i}+2\\hat{j})A\\cos\\omega t$ is a/an:\n\nA. parabolic path\n\nB. elliptical path\n\nC. periodic motion\n\nD. simple harmonic motion\n\nChoose the correct answer from the options given below:",
    [
      "B, C and D only",
      "A, B and C only",
      "A, C and D only",
      "C and D only"
    ],
    4,
    "NEET 2024 (Re-Examination) · Mathematical Representation of Shm",
    "$$\\begin{aligned}&\\vec{r}=(\\hat{i}+2\\hat{j})A\\cos\\omega t \\\\ &x=A\\cos\\omega t \\\\ &y=2A\\cos\\omega t \\\\ &y=2x\\end{aligned}$$\n\nThe path is straight line.\n\nThe motion is SHM and periodic as\n\n$$\\begin{aligned}&\\frac{dr}{dt}=-(\\hat{i}+2\\hat{j})\\omega A\\sin\\omega t \\\\ &\\frac{{d}^2r}{d{t}^2}=-(\\hat{i}+2\\hat{j}){\\omega}^2A\\cos\\omega t \\\\ &\\vec{a}=-{\\omega}^2\\vec{r}\\end{aligned}$$"
  ],
  [
    "If $x=5\\sin(\\pi t+\\frac{\\pi}{3})\\mathrm{m}$ represents the motion of a particle executing simple harmonic motion, the amplitude and time period of motion, respectively, are",
    [
      "5 cm, 2 s",
      "5 m, 2 s",
      "5 cm, 1 s",
      "5 m, 1 s"
    ],
    2,
    "NEET 2024 · Mathematical Representation of Shm",
    "In the equation for simple harmonic motion (SHM), $x=5\\sin(\\pi t+\\frac{\\pi}{3})\\mathrm{m},$ the general form $x=A\\sin(\\omega t+\\phi)$ can be used to identify the parameters of SHM, where:\n\n• A is the amplitude.\n\n• ω (omega) is the angular frequency.\n\n• φ (phi) is the phase constant.\n\n• t is the time.\n\nComparing the given equation with the standard form:\n\n• The amplitude A is 5 m, as that is the coefficient of sine in the equation.\n\n• The angular frequency ω is $\\pi$ rad/s.\n\nThe angular frequency $\\omega$ is related to the time period $T$ of the motion through the formula:\n\n$\\omega=\\frac{2\\pi}{T}$.\n\nGiven that $\\omega=\\pi$, we can substitute and solve for $T$:\n\n$$\\begin{aligned}\\pi=\\frac{2\\pi}{T} & \\Longrightarrow T=\\frac{2\\pi}{\\pi}=2\\text{seconds}.\\end{aligned}$$\n\nHence, the amplitude of the motion is 5 m and the time period is 2 s. Thus, the correct answer is:\n\nOption B: 5 m, 2 s"
  ],
  [
    "If the mass of the bob in a simple pendulum is increased to thrice its original mass and its length is made half its original length, then the new time period of oscillation is $\\frac{x}{2}$ times its original time period. Then the value of $x$ is:",
    [
      "$\\sqrt{3}$",
      "$\\sqrt{2}$",
      "$2\\sqrt{3}$",
      "4"
    ],
    2,
    "NEET 2024 · Simple Pendulum",
    "The period of oscillation, $T$, of a simple pendulum is determined by the formula:\n\n$T=2\\pi\\sqrt{\\frac{L}{g}}$\n\nwhere:\n\n• $L$ is the length of the pendulum\n\n• $g$ is the acceleration due to gravity\n\nThe mass of the bob does not factor into the equation for the period.\n\nLet's first denote the original length of the pendulum as $L$ and the original period of oscillation as ${T}_1$. Hence,\n\n${T}_1=2\\pi\\sqrt{\\frac{L}{g}}$\n\nWhen the length of the pendulum is halved, the new length $L'$ would be $\\frac{L}{2}$. Thus, the new period ${T}_2$ can be calculated as:\n\n${T}_2=2\\pi\\sqrt{\\frac{\\frac{L}{2}}{g}}=2\\pi\\sqrt{\\frac{L}{2g}}=2\\pi(\\frac{1}{\\sqrt{2}})\\sqrt{\\frac{L}{g}}=\\frac{1}{\\sqrt{2}}\\cdot 2\\pi\\sqrt{\\frac{L}{g}}=\\frac{{T}_1}{\\sqrt{2}}$\n\nWe are given that the new period ${T}_2$ is $\\frac{x}{2}{T}_1$. Therefore, we can set up the equation:\n\n$\\frac{{T}_1}{\\sqrt{2}}=\\frac{x}{2}{T}_1$\n\nTo find the value of $x$, we solve for $x$:\n\n$\\frac{1}{\\sqrt{2}}=\\frac{x}{2}$\n\nMultiplying both sides by 2:\n\n$\\frac{2}{\\sqrt{2}}=x$\n\nSimplify to:\n\n$x=\\sqrt{2}$\n\nHence, the correct answer is:\n\nOption B: $\\sqrt{2}$"
  ],
  [
    "A simple pendulum oscillating in air has a period of $\\sqrt{3}\\ \\mathrm{s}$. If it is completely immersed in non-viscous liquid, having density ${(\\frac{1}{4})}^{\\text{th}}$ of the material of the bob, the new period will be :-",
    [
      "$2\\sqrt{3}$ s",
      "$\\frac{2}{\\sqrt{3}}\\ \\mathrm{s}$",
      "$2\\ \\mathrm{s}$",
      "$\\frac{\\sqrt{3}}{2}\\ \\mathrm{s}$"
    ],
    3,
    "NEET 2023 Manipur · Simple Pendulum",
    "$$\\begin{aligned}&{\\mathrm{T}}_{\\text{air}}=2\\pi\\sqrt{\\frac{\\ell}{\\mathrm{g}}}=\\sqrt{3}\\ \\sec \\\\ &\\text{In Liquid}\\rightarrow{g}_{\\text{net}}=g(1-\\frac{\\rho}{\\sigma}) \\\\ &\\rho=\\text{density of liquid} \\\\ &\\sigma=\\text{density of material of bob} \\\\ &\\text{so}{\\mathrm{T}}_{\\text{Liq}}=2\\pi\\sqrt{(\\frac{\\ell}{{g}_{\\text{net}}})}=2\\pi\\sqrt{\\frac{\\ell}{g(1-\\frac{\\rho}{\\sigma})}} \\\\ &{\\mathrm{T}}_{\\text{Liq}}=\\frac{{\\mathrm{T}}_{\\text{air}}}{\\sqrt{1-\\frac{\\rho}{\\sigma}}}=\\frac{\\sqrt{3}}{\\sqrt{1-\\frac{1}{4}}}=\\frac{\\sqrt{3}}{\\frac{\\sqrt{3}}{2}}=2\\ \\sec\\end{aligned}$$"
  ],
  [
    "The $x$ - $t$ graph of a particle performing simple harmonic motion is shown in the figure. The acceleration of the particle at $t=2\\ \\mathrm{s}$ is :\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2023_q155_1.webp]]",
    [
      "$-\\frac{{\\pi}^2}{8}{\\ \\mathrm{ms}}^{-2}$",
      "$\\frac{{\\pi}^2}{16}{\\ \\mathrm{ms}}^{-2}$",
      "$-\\frac{{\\pi}^2}{16}{\\ \\mathrm{ms}}^{-2}$",
      "$\\frac{{\\pi}^2}{8}{\\ \\mathrm{ms}}^{-2}$"
    ],
    3,
    "NEET 2023 · Mathematical Representation of Shm",
    "$$\\begin{aligned}&\\mathrm{x}=\\mathrm{A}\\sin(\\omega\\mathrm{t}) \\\\ &\\frac{\\mathrm{dx}}{\\mathrm{dt}}=\\mathrm{v}=\\mathrm{A}\\omega\\cos(\\omega\\mathrm{t}) \\\\ &\\frac{\\mathrm{dv}}{\\mathrm{dt}}=\\mathrm{a}=-{\\omega}^2\\ \\mathrm{A}\\sin(\\omega\\mathrm{t}) \\\\ &\\mathrm{a}=-{(\\frac{2\\pi}{8})}^2\\times 1\\sin(\\frac{2\\pi}{8}\\times 2) \\\\ &\\Rightarrow\\mathrm{a}=-\\frac{{\\pi}^2}{16}\\times\\sin(\\frac{\\pi}{2}) \\\\ &\\therefore\\mathrm{a}=\\frac{-{\\pi}^2}{16}\\ \\mathrm{m}/{\\mathrm{s}}^2\\end{aligned}$$"
  ],
  [
    "Match List-I with List-II\n\n[[TABLE]]\n[[TH]]List-I (x-y graphs) || List-II (Situations)\n(a) [[IMG:/assets/pyq-diagrams/physics/diag_61312e064962.webp]] || (i) Total mechanical energy is conserved\n(b) [[IMG:/assets/pyq-diagrams/physics/diag_127a61bebcf4.webp]] || (ii) Bob of a pendulum is oscillating under negligible air friction\n(c) [[IMG:/assets/pyq-diagrams/physics/diag_e0c73d41761d.webp]] || (iii) Restoring force of a spring\n(d) [[IMG:/assets/pyq-diagrams/physics/diag_d7eb27a00efb.webp]] || (iv) Bob of a pendulum is oscillating along with air friction\n[[/TABLE]]\n\nChoose the correct answer from the options given below",
    [
      "(a) - (iii), (b) - (ii), (c) - (i), (d) - (iv)",
      "(a) - (iv), (b) - (ii), (c) - (iii), (d) - (i)",
      "(a) - (iv), (b) - (iii), (c) - (ii), (d) - (i)",
      "(a) - (i), (b) - (iv), (c) - (iii), (d) - (ii)"
    ],
    3,
    "NEET 2022 Phase 2 · Damped And Forced Oscillations",
    "(a)\n[[IMG:/assets/pyq-diagrams/physics/diag_61312e064962.webp]]\n\nAmplitude of oscillation is continuously decreasing. It means bob of pendulum oscillate with air friction.\n\n(b)\n[[IMG:/assets/pyq-diagrams/physics/diag_127a61bebcf4.webp]]\n\n$F=-kx$ (restoring force of a spring)\n\n(c)\n[[IMG:/assets/pyq-diagrams/physics/diag_e0c73d41761d.webp]]\n\nAmplitude of oscillation is remains same. It means bob of pendulum is oscillating under negligible air resistance.\n\n(d)\n[[IMG:/assets/pyq-diagrams/physics/diag_394b5e388383.webp]]\n\n$P.E.=\\frac{1}{2}k{x}^2,K.E.=\\frac{1}{2}m{\\omega}^2{A}^2-\\frac{1}{2}k{x}^2$\n\n$T.E.=\\frac{1}{2}m{\\omega}^2{A}^2=$ constant"
  ],
  [
    "Identify the function which represents a non-periodic motion.",
    [
      "$\\sin(\\omega t+\\pi/4)$",
      "${e}^{-\\omega t}$",
      "$\\sin\\omega t$",
      "$\\sin\\omega t+\\cos\\omega t$"
    ],
    2,
    "NEET 2022 Phase 2 · Simple Harmonic Motion Shm",
    "Here,\n\n$\\sin\\omega t$ and $\\sin(\\omega t+\\frac{\\pi}{4})$ clearly suggest a periodic sinusoidal function (SHM)\n\nAnd $\\sin\\omega t+\\cos\\omega t=\\sqrt{2}\\sin(\\omega t+\\frac{\\pi}{4})$ is also a periodic sinusoidal function (SHM)\n\nWhile, $y={e}^{-\\omega t}$ is an exponentially decreasing function and thus does not have periodicity."
  ],
  [
    "Two pendulums of length 121 cm and 100 cm start vibrating in phase. At some instant, the two are at their mean position in the same phase. The minimum number of vibrations of the shorter pendulum after which the two are again in phase at the mean position is :",
    [
      "11",
      "9",
      "10",
      "8"
    ],
    1,
    "NEET 2022 Phase 1 · Simple Pendulum",
    "$T=2\\pi\\sqrt{\\frac{L}{g}}$\n\nLet n[[SUB:1]] and n[[SUB:2]] be integer.\n\n${n}_1{T}_1={n}_2{T}_2$\n\n$2\\pi{n}_1\\sqrt{\\frac{1.21}{g}}=2\\pi{n}_2\\sqrt{\\frac{1.00}{g}}$\n\n$\\Rightarrow\\frac{{n}_2}{{n}_1}=\\frac{11}{10}$\n\n$\\therefore$ After completion of 11[[SUP:th]] oscillation of shorter pendulum, it will be in phase with longer pendulum."
  ],
  [
    "A body is executing simple harmonic motion with frequency 'n', the frequency of its potential energy is :",
    [
      "4n",
      "n",
      "2n",
      "3n"
    ],
    3,
    "NEET 2021 · Energy in Shm",
    "Displacement equation of SHM of frequency 'n'\n\nx = A sin ($\\omega$t) = A sin (2$\\pi$nt)\n\nNow,\n\nPotential energy\n\n$U=\\frac{1}{2}k{x}^2=\\frac{1}{2}K{A}^2{\\sin}^2(2\\pi nt)$\n\n$=\\frac{1}{2}k{A}^2[\\frac{1-\\cos(2\\pi(2n)t)}{2}]$\n\nSo frequency of potential energy = 2n"
  ],
  [
    "A spring is stretched by 5 cm by a force 10 N. The time period of the oscillations when a mass of 2 kg is suspended by it is -",
    [
      "0.628 s",
      "0.0628 s",
      "6.28 s",
      "3.14 s"
    ],
    1,
    "NEET 2021 · Spring Mass System",
    "F = Kx\n\n10 = K $\\times$ 0.05\n\nK = $\\frac{1000}{5}=200$\n\n$T=2\\pi\\sqrt{\\frac{m}{K}}=2\\pi\\sqrt{\\frac{2}{200}}$\n\n$=\\frac{2\\pi}{10}=\\frac{6.28}{10}$\n\n= .628 s"
  ],
  [
    "Identify the function which represents a periodic motion.",
    [
      "${e}^{-\\omega t}$",
      "${e}^{\\omega t}$",
      "${\\log}_{e}(\\omega t)$",
      "$\\sin\\omega t+\\cos\\omega t$"
    ],
    4,
    "NEET 2020 Phase 2 · Simple Harmonic Motion Shm",
    "A function is periodic if $f(t+T)=f(t)$ for some fixed $T$.\n\n$\\sin\\omega t+\\cos\\omega t=\\sqrt{2}\\sin(\\omega t+\\frac{\\pi}{4})$, which repeats after $T=\\frac{2\\pi}{\\omega}$.\n\n${e}^{-\\omega t}$ keeps decreasing, ${e}^{\\omega t}$ and ${\\log}_{e}(\\omega t)$ keep increasing, so they never repeat."
  ],
  [
    "The phase difference between displacement and acceleration of a particle in a simple harmonic motion is :",
    [
      "$\\frac{3\\pi}{2}rad$",
      "$\\frac{\\pi}{2}rad$",
      "zero",
      "$\\pi$\nrad"
    ],
    4,
    "NEET 2020 Phase 1 · Mathematical Representation of Shm",
    "Displacement, y = A.sin $\\omega$\nt\nVelocity, $\\upsilon$ = $\\frac{dy}{dt}=A\\omega.\\cos\\omega t$\n\nAcceleration, a = $-A{\\omega}^2.\\sin\\omega t$\n\n$=A{\\omega}^2.\\sin(\\omega t+\\pi)$\nSo the phase difference between y and a is $\\pi$."
  ],
  [
    "The distance covered by a particle undergoing SHM in one time period is (amplitude = $A$),",
    [
      "$4A$",
      "Zero",
      "$A$",
      "$2A$"
    ],
    1,
    "NEET 2019 (Odisha) · Simple Harmonic Motion Shm",
    "In one period the particle goes from the mean position to one extreme ($A$), back to the mean position ($A$), on to the other extreme ($A$) and back to the mean position ($A$).\n\nDistance $=A+A+A+A=4A$ (the displacement in one period is zero, but the distance is not)."
  ],
  [
    "The radius of circle, the period of revolution, initial position and sense of revolution are indicated is the figure.\n\ny- projection of the radius vector of rotating particle P is :\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2019_q121_1.webp]]",
    [
      "y(t) = 4sin$(\\frac{\\pi t}{2})$, where y in m",
      "y(t) = 3cos$(\\frac{3\\pi t}{2})$, where y in m",
      "y(t) = 3cos$(\\frac{\\pi t}{2})$, where y in m",
      "y(t) = -3cos2$\\pi$t, where y in m"
    ],
    3,
    "NEET 2019 · Mathematical Representation of Shm",
    "Angular velocity, ($\\omega$) = $\\frac{2\\pi}{T}=\\frac{2\\pi}{4}=\\frac{\\pi}{2}$ rad/s\n\nSince, at t = 0, displacement (y) is maximum, so\nequation will be cosine function.\n\ny = a cos $\\omega$t\n\n$\\Rightarrow$ y = 3 cos $(\\frac{\\pi t}{2})$"
  ],
  [
    "Average velocity of a particle executing SHM in one complete vibration is :",
    [
      "A$\\omega$",
      "$\\frac{A{\\omega}^2}{2}$",
      "$\\frac{A\\omega}{2}$",
      "zero"
    ],
    4,
    "NEET 2019 · Energy in Shm",
    "Since, net displacement in complete cycle ∆y = 0\n\nSo, Average velocity\n\n=\nDisplacement\n\nTime taken\n\n= $\\frac{{y}_{f}-{y}_{i}}{T}$ = $\\frac{\\Delta y}{T}=\\frac{0}{T}=0$"
  ],
  [
    "The displacement of a particle executing simple harmonic motion is given by\n\ny = A[[SUB:0]] + A sin$\\omega$t + B cos$\\omega$t.\n\nThen the amplitude of its oscillation is given by :",
    [
      "$\\sqrt{{A}^2+{B}^2}$",
      "A + B",
      "A + $\\sqrt{{A}^2+{B}^2}$",
      "$\\sqrt{{A}_0^2+{(A+B)}^2}$"
    ],
    1,
    "NEET 2019 · Simple Harmonic Motion Shm",
    "From the given displacement\n\ny = A[[SUB:0]] + A sin$\\omega$t + B cos$\\omega$t.\n\nLet assume, y - A[[SUB:0]] = $\\gamma$\n\n$\\gamma$ = A sin$\\omega$t + B cos$\\omega$t\n\n= $\\sqrt{{A}^2+{B}^2}\\sin(\\omega t+\\phi)$\n\nwhich is S.H.M\n\n$\\therefore$ Resultant amplitude of the particle,\n\n= $\\sqrt{{A}^2+{B}^2}$"
  ],
  [
    "A pendulum is hung from the roof of a\nsufficiently high building and is moving freely\nto and fro like a simple harmonic oscillator.\nThe acceleration of the bob of the pendulum\nis 20 m s[[SUP:–2]] at a distance of 5 m from the mean\nposition. The time period of oscillation is",
    [
      "2$\\pi$ s",
      "$\\pi$ s",
      "2 s",
      "1 s"
    ],
    2,
    "NEET 2018 · Simple Pendulum",
    "Given, acceleration, a = 20 m/s[[SUP:2]],\n\nand displacement, y = 5m\n\nMagnitude of acceleration of a particle\n\nmoving in a SHM is, |a| = ${\\omega}^2$y; where y is amplitude.\n\n$\\Rightarrow$ 20 = ${\\omega}^2$(5)\n\n$\\Rightarrow$ $\\omega=2$ rad/s\n\nTime period of pendulum,\n\nT = $\\frac{2\\pi}{\\omega}=\\frac{2\\pi}{2}$ = $\\pi$ s"
  ],
  [
    "A spring of force constant k is cut into lengths of ratio 1 : 2 : 3. They are connected in series and the new force constant is K'. Then they are connected in parallel and force constant is k''. Then k' : k'' is",
    [
      "1 : 9",
      "1 : 11",
      "1 : 14",
      "1 : 6"
    ],
    2,
    "NEET 2017 · Spring Mass System",
    "Let us assume, the length of spring be l.\n\nWhen we cut the spring into ratio of length 1 : 2 : 3, we\nget three springs of lengths $\\frac{l}{6},\\frac{2l}{6}$ and $\\frac{3l}{6}$ with force constant,\n\n$\\therefore$ ${k}_1=\\frac{kl}{{l}_1}=\\frac{kl}{l/6}=6k$\n\n${k}_2=\\frac{kl}{{l}_2}=\\frac{kl}{2l/6}=3k$\n\n${k}_3=\\frac{kl}{{l}_3}=\\frac{kl}{3l/6}=2k$\n\nWhen connected in series,\n\n$\\frac{1}{k'}=\\frac{1}{6k}+\\frac{1}{3k}+\\frac{1}{2k}=\\frac{1+2+3}{6k}=\\frac{1}{k}$\n\n$\\therefore k'=k$\n\nWhen connected in parallel,\n\nk'' = 6k + 3k + 2k = 11k\n\n$\\frac{k'}{k''}=\\frac{k}{11k}=\\frac{1}{11}$"
  ],
  [
    "A particle executes linear simple harmonic motion with an amplitude of 3 cm. When the particle is at 2 cm from the mean position, the magnitude of its velocity is equal to that of its acceleration. Then its time period in second is",
    [
      "$\\frac{\\sqrt{5}}{2\\pi}$",
      "$\\frac{4\\pi}{\\sqrt{5}}$",
      "$\\frac{2\\pi}{\\sqrt{3}}$",
      "$\\frac{\\sqrt{5}}{\\pi}$"
    ],
    2,
    "NEET 2017 · Simple Harmonic Motion Shm",
    "Given, Amplitude A = 3 cm\nWhen particle is at x = 2 cm\nAccording to question, magnitude of velocity = acceleration\n\n$\\omega\\sqrt{{A}^2-{x}^2}=x{\\omega}^2$\n\n$\\sqrt{{(3)}^2-{(2)}^2}=2(\\frac{2\\pi}{T})$\n\n$\\sqrt{5}=\\frac{4\\pi}{T}\\Rightarrow T=\\frac{4\\pi}{\\sqrt{5}}$"
  ],
  [
    "A body of mass m is attached to the lower end of a spring whose upper end is fixed. The spring has negligible mass. When the mass m is slightly pulled down and released, it oscillates with a time period of 3s. When the mass m is increased by 1 kg, the time period of oscillations becomes 5 s. The value of m in kg is",
    [
      "$\\frac{3}{4}$",
      "$\\frac{4}{3}$",
      "$\\frac{16}{9}$",
      "$\\frac{9}{16}$"
    ],
    4,
    "NEET 2016 Phase 2 · Spring Mass System",
    "The time period of oscillation is given by\n\n$T=2\\pi\\sqrt{m/k}$\n\n${T}_1=3=2\\pi\\sqrt{m/k}$\n\n${T}_2=5=2\\pi\\sqrt{(\\frac{m+1}{k})}$\n\nOn dividing :\n\n$3/5=\\sqrt{m/(m+1)}$\n\n$9/25=m/(m+1)$\n\n$9m+9=25m$\n\n$16m=9\\Rightarrow m=9/16$"
  ],
  [
    "A particle is executing a simple harmonic motion. Its maximum acceleration is $\\alpha$ and maximum velocity is $\\beta$. Then, its time period of vibration will be",
    [
      "$\\frac{{\\beta}^2}{\\alpha}$",
      "$\\frac{2\\pi\\beta}{\\alpha}$",
      "$\\frac{{\\beta}^2}{{\\alpha}^2}$",
      "$\\frac{\\alpha}{\\beta}$"
    ],
    2,
    "AIPMT 2015 · Simple Harmonic Motion Shm",
    "As, we know, in SHM\nMaximum acceleration of the particle, $\\alpha$ = A${\\omega}^2$\nMaximum velocity, $\\beta$ = A$\\omega$\n\n$\\Rightarrow\\omega=\\frac{\\alpha}{\\beta}$\n\n$\\Rightarrow T=\\frac{2\\pi}{\\omega}=\\frac{2\\pi\\beta}{\\alpha}$   $[\\because\\omega=\\frac{2\\pi}{T}]$"
  ],
  [
    "A particle is executing SHM along a straight line. Its velocities at distances x[[SUB:1]] and x[[SUB:2]] from the mean position are V[[SUB:1]] and V[[SUB:2]] respectively. Its time period is",
    [
      "$2\\pi\\sqrt{\\frac{{V}_1^2+{V}_2^2}{{x}_1^2+{x}_2^2}}$",
      "$2\\pi\\sqrt{\\frac{{V}_1^2-{V}_2^2}{{x}_1^2-{x}_2^2}}$",
      "$2\\pi\\sqrt{\\frac{{x}_1^2+{x}_2^2}{{V}_1^2+{V}_2^2}}$",
      "$2\\pi\\sqrt{\\frac{{x}_2^2-{x}_1^2}{{V}_1^2-{V}_2^2}}$"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Simple Harmonic Motion Shm",
    "As we know, for particle undergoing SHM,\n\n$V=\\omega\\sqrt{{A}^2-{X}^2}$\n\n${V}_1^2={\\omega}^2({A}^2-{x}_1^2)$\n\n${V}_2^2={\\omega}^2({A}^2-{x}_2^2)$\n\nSubstracting we get,\n\n$\\frac{{V}_1^2}{{\\omega}^2}+{x}_1^2=\\frac{{V}_2^2}{{\\omega}^2}+{x}_2^2$\n\n$\\Rightarrow\\frac{{V}_1^2-{V}_2^2}{{\\omega}^2}={x}_2^2-{x}_1^2$\n\n$\\Rightarrow w=\\sqrt{\\frac{{V}_1^2-{V}_2^2}{{x}_2^2-{x}_1^2}}$\n\n$\\Rightarrow T=2\\pi\\sqrt{\\frac{{x}_2^2-{x}_1^2}{{V}_1^2-{V}_2^2}}$"
  ],
  [
    "When two displacements represented by y[[SUB:1]] = a sin$(\\omega t)$ and y[[SUB:2]] = b cos$(\\omega t)$ aresuperimposed the motion is",
    [
      "simple harmonic with amplitude $\\sqrt{{a}^2+{b}^2}$",
      "simple harmonic with amplitude $\\frac{(a+b)}{2}$",
      "not a simple harmonic",
      "simple harmonic with amplitude $\\frac{a}{b}$"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Mathematical Representation of Shm",
    "Here, ${y}_1=a\\sin\\omega t$\n\n${y}_2=b\\cos\\omega=b\\sin(\\omega t+\\frac{\\pi}{2})$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_d6f1ac02a267.webp]]\n\nHence, resultant motion is SHM with amplitude $\\sqrt{{a}^2+{b}^2}$."
  ],
  [
    "The oscillation of a body on a smooth horizontal surface is represented by the equation,\n\nX = A cos$(\\omega t)$\n\nwhere X = displacement at time t\n\n$\\omega$ = frequency of oscillation\n\nWhich one of the following graphs shows correctly the variation of a with t?\n\nHere a = acceleration at time t\n\nT = time period",
    [
      "[[IMG:/assets/pyq-diagrams/physics/diag_4ce5b2bf8235.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_c13fe3565f63.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_51f8942b39d0.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_297af8dfc3b3.webp]]"
    ],
    3,
    "AIPMT 2014 · Mathematical Representation of Shm",
    "Here, X = Acos$\\omega$t\n\n$\\therefore$ Velocity, $v=\\frac{dX}{dt}=\\frac{d}{dt}(A\\cos\\omega t)$\n\n$=-A\\omega\\sin\\omega t$\n\nAcceleration, $a=\\frac{dv}{dt}=\\frac{d}{dt}(-A\\omega\\sin\\omega t)$\n\n$=-A{\\omega}^2\\cos\\omega t$\n\nHence the variation of a with t is correctly shown by graph (c)."
  ],
  [
    "A particle of mass m oscillates along x-axis according to equation x = asin$\\omega$t. The nature of the graph between momentum and displacement of the particle is",
    [
      "Circle",
      "Hyperbola",
      "Ellipse",
      "Straight line passing through origin"
    ],
    3,
    "NEET 2013 (Karnataka) · Simple Harmonic Motion Shm",
    "As $\\frac{{v}^2}{{a}^2{\\omega}^2}+\\frac{{y}^2}{{a}^2}=1$, This is the equation of ellipse. Hence the graph is an ellipse. P versus x graph is similar to V versus x graph."
  ],
  [
    "Two particles are oscillating along two close parallel straight lines side by side, with the same frequency and amplitudes. They pass each other, moving in opposite directions when their displacement is half of the amplitude. The mean positions of the two particles lie on a straight line perpendicular to the paths of the two particles. The phase difference is",
    [
      "$\\frac{\\pi}{6}$",
      "0",
      "$\\frac{2\\pi}{3}$",
      "$\\pi$"
    ],
    3,
    "AIPMT 2011 Mains · Mathematical Representation of Shm",
    "Equation of SHM is given by $x=A\\sin(\\omega t+\\delta)$\n$(\\omega t+\\delta)$ is called phase.\n\nWhen x = $\\frac{A}{2}$, then\n\n$\\sin(\\omega t+\\delta)=\\frac{1}{2}$\n\n$\\Rightarrow\\omega t+\\delta=\\frac{\\pi}{6}$\n\n$\\Rightarrow{\\phi}_1=\\frac{\\pi}{6}$\n\nFor second particle,\n\n[[IMG:/assets/pyq-diagrams/physics/diag_e6c0ea77bb93.webp]]\n\n${\\phi}_2=\\pi-\\frac{\\pi}{6}=\\frac{5\\pi}{6}$\n\n$\\therefore$ $\\phi={\\phi}_2-{\\phi}_1$\n\n$=\\frac{4\\pi}{6}=\\frac{2\\pi}{3}$"
  ],
  [
    "A particle of mass m is released from rest and follows a parabolic path as shown. Assuming that the displacement of the mass from the origin is small, which graph correctly depicts the position of the particle as a function of time ?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2011-prelims_q131_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2011-prelims_q131_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2011-prelims_q131_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2011-prelims_q131_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2011-prelims_q131_5.webp]]"
    ],
    2,
    "AIPMT 2011 Prelims · Simple Harmonic Motion Shm",
    "The potential energy curve is parabolic with its minimum at the origin, so it can be expressed as\n\n$V(x)=c{x}^2$\n\nwhere $c$ is a positive constant. The restoring force acting on the particle is\n\n$F=-\\frac{\\mathrm{d}V}{\\mathrm{d}x}=-2cx$\n\nSince the restoring force is directly proportional to displacement and directed towards the mean position, the particle executes simple harmonic motion about the origin.\n\nThe general solution for the displacement is\n\n$x(t)=A\\cos(\\omega t+\\phi)$\n\nThe particle is released from rest at $t=0$ from an initial positive displacement ${x}_0>0$. Applying the initial conditions $x(0)={x}_0$ and ${\\frac{\\mathrm{d}x}{\\mathrm{d}t}|}_{t=0}=0$,\n\n$x(t)={x}_0\\cos(\\omega t)$\n\nThe displacement varies cosinusoidally with time, starting from a positive maximum with zero initial slope at $t=0$. This corresponds to the curve shown in graph (B).\n\nHence, the correct option is (B)."
  ],
  [
    "Out of the following functions representing motion of a particle which represents SHM\n\n(1)  y = sin$\\omega$t $-$ cos$\\omega$t\n\n(2)  y = sin[[SUP:3]]$\\omega$t\n\n(3)  y = 5cos$(\\frac{3\\pi}{4}-3\\omega t)$\n\n(4)  y = 1 + $\\omega$t + $\\omega$[[SUP:2]]t[[SUP:2]]",
    [
      "Only (1)",
      "Only (4) does not represent SHM",
      "Only (1) and (3)",
      "Only (1) and (2)"
    ],
    3,
    "AIPMT 2011 Prelims · Mathematical Representation of Shm",
    "y = sin$\\omega$t – cos$\\omega$t\n\n$=\\sqrt{2}[\\frac{1}{\\sqrt{2}}\\sin\\omega t-\\frac{1}{\\sqrt{2}}\\cos\\omega t]$\n\n$=\\sqrt{2}\\sin(\\omega t-\\frac{\\pi}{4})$\n\nIt represents a SHM with time period, $T=\\frac{2\\pi}{\\omega}$\n\n$y={\\sin}^3\\omega t=\\frac{1}{4}[3\\sin\\omega t-\\sin 3\\omega t]$\n\nIt represents a periodic motion with time period\n\n$T=\\frac{2\\pi}{\\omega}$ but now SHM.\n\n$y=5\\cos(\\frac{3\\pi}{4}-3\\omega t)$\n\n$=5\\cos(3\\omega t-\\frac{3\\pi}{4})$   $[\\because\\cos(-\\theta)=\\cos\\theta]$\n\nIt represents a SHM with time period, $T=\\frac{2\\pi}{3\\omega}$\n\n$y=1+\\omega t+{\\omega}^2{t}^2$\n\nIt represents a non-periodic motion. Also it is not physically acceptable as y $\\rightarrow$ $\\infty$ as t $\\rightarrow$ $\\infty$."
  ],
  [
    "The displacement of a particle along the x-axis is given by x = asin[[SUP:2]]$\\omega$t. The motion of the particle corresponds to",
    [
      "simple harmonic motion of frequency $\\omega$/$\\pi$",
      "simple harmonic motion of frequency $3\\omega/2\\pi$",
      "non simple harmonic motion",
      "simple harmonic motion of frequency $\\omega/2\\pi$"
    ],
    3,
    "AIPMT 2010 Prelims · Simple Harmonic Motion Shm",
    "$x=a{\\sin}^2\\omega t=a(\\frac{1-\\cos 2\\omega t}{2})$\n\n$(\\because\\cos 2\\theta=1-2{\\sin}^2\\theta)$\n\n$=\\frac{a}{2}-\\frac{a\\cos 2\\omega t}{2}$\n\n$\\therefore$ Velocity, $v=\\frac{dx}{dt}=\\frac{2\\omega a\\sin 2\\omega t}{2}=\\omega\\alpha\\sin 2\\omega t$\n\nAcceleration, $a=\\frac{dv}{dt}=2{\\omega}^2a\\cos 2\\omega t$\n\nFor the given displacement x = $\\alpha\\sin 2\\omega t$,\n\n$a\\propto-x$ is not satisfied.\n\nHence, the motion of the particle is non simple harmonic motion.\n\nNote : The given motion is a periodic motion with a time period\n\n$T=\\frac{2\\pi}{2\\omega}=\\frac{\\pi}{\\omega}$"
  ],
  [
    "The period of oscillation of a mass M suspended from a spring of negligible mass is T. If along with it another mass M is also suspended, the period of oscillation will now be",
    [
      "T",
      "$\\frac{T}{\\sqrt{2}}$",
      "2T",
      "$\\sqrt{2}T$"
    ],
    4,
    "AIPMT 2010 Prelims · Spring Mass System",
    "$T=2\\pi\\sqrt{\\frac{m}{K}}$\n\n$\\therefore\\frac{{T}_1}{{T}_2}=\\sqrt{\\frac{{M}_1}{{M}_2}}$\n\n$\\therefore$ ${T}_2={T}_1\\sqrt{\\frac{{M}_2}{{M}_1}}={T}_1\\sqrt{\\frac{2M}{M}}$\n\n${T}_2={T}_1\\sqrt{2}=\\sqrt{2}T$     (where T[[SUB:1]] =T)"
  ],
  [
    "A simple pendulum performs simple harmonic motion about x = 0 with an amplitude a and time period T. The speed of the pendulum at x = a/2 will be",
    [
      "$\\frac{\\pi a}{T}$",
      "$\\frac{3{\\pi}^2a}{T}$",
      "$\\frac{\\pi a\\sqrt{3}}{T}$",
      "$\\frac{\\pi a\\sqrt{3}}{2T}$"
    ],
    3,
    "AIPMT 2009 · Simple Pendulum",
    "Speed $v=\\omega\\sqrt{{a}^2-{x}^2},x=\\frac{a}{2}$\n\n$\\therefore$ $v=\\omega\\sqrt{{a}^2-\\frac{{a}^2}{4}}=\\omega\\sqrt{\\frac{3{a}^2}{4}}$\n\n$=\\frac{2\\pi}{T}\\frac{a\\sqrt{3}}{2}=\\frac{\\pi a\\sqrt{3}}{T}$"
  ],
  [
    "Which one of the following equations of motion represents simple harmonic motion ?\n\nwhere k, k[[SUB:0]], k[[SUB:1]] and a are all positive.",
    [
      "Acceleration = $-$ k (x + a)",
      "Acceleration = k(x + a)",
      "Acceleration = $-$ $\\omega$[[SUP:2]]x",
      "Acceleration = $-$ k[[SUB:0]]x + k[[SUB:1]]x[[SUP:2]]"
    ],
    3,
    "AIPMT 2009 · Mathematical Representation of Shm",
    "Simple harmonic motion is defined as follows\n\nAcceleration $\\frac{{d}^2y}{d{t}^2}=-{\\omega}^2x$\n\nThe negative sign is very important in simple harmonic motion. Acceleration is independent of any initial displacement of equilibrium position.\n\nThen acceleration = $-{\\omega}^2x$."
  ],
  [
    "Two simple harmonic motions of angular frequency 100 and 1000 rad s[[SUP:$-$1]] have the same displacement amplitude. The ratio of their maximum acceleration is",
    [
      "$1:{10}^3$",
      "$1:{10}^4$",
      "$1:10$",
      "$1:{10}^2$"
    ],
    4,
    "AIPMT 2008 · Simple Harmonic Motion Shm",
    "Maximum acceleration of a particle in the simple harmonic motion is directly proportional to the square of angular frequency i.e. $a\\propto{\\omega}^2$\n\n$\\therefore$ $\\frac{{a}_1}{{a}_2}=\\frac{{\\omega}_1^2}{{\\omega}_2^2}=\\frac{{(100)}^2}{{(1000)}^2}=\\frac{1}{100}$\n\n$\\Rightarrow$ a[[SUB:1]] : a[[SUB:2]] = 1 : 10[[SUP:2]]."
  ],
  [
    "A point performs simple harmonic oscillation of period T and the equation of motion is given by x = a sin($\\omega$t + $\\pi$/6). After the elapse of what fraction of the time period the velocity of the point will be equal to half of its maximum velocity?",
    [
      "T/3",
      "T/12",
      "T/8",
      "T/6"
    ],
    2,
    "AIPMT 2008 · Simple Harmonic Motion Shm",
    "We have $x=a\\sin(\\omega t+\\frac{\\pi}{6})$\n\n$\\therefore$ Velocity, $v=\\frac{dx}{dt}=a\\omega\\cos(\\omega t+\\frac{\\pi}{6})$\n\nMaximum velocity = a$\\omega$\nAccording to question,\n\n$\\frac{a\\omega}{2}=a\\omega\\cos(\\omega t+\\frac{\\pi}{6})$\n\n$\\Rightarrow\\cos(\\omega t+\\frac{\\pi}{6})=\\frac{1}{2}=\\cos{60}^{o}$ or $\\cos\\frac{\\pi}{3}$\n\n$\\Rightarrow\\omega t=\\frac{\\pi}{3}-\\frac{\\pi}{6}\\Rightarrow\\omega t=\\frac{\\pi}{6}$\n\n$\\Rightarrow\\frac{2\\pi}{T}.t=\\frac{\\pi}{6}\\Rightarrow t=\\frac{T}{12}$"
  ],
  [
    "A particle executes simple harmonic oscillation with an amplitude $a$. The period of oscillation is T. The minimum time taken by the particle to travel half of the amplitude from the equilibrium position is",
    [
      "T/8",
      "T/12",
      "T/2",
      "T/4"
    ],
    2,
    "AIPMT 2007 · Simple Harmonic Motion Shm",
    "Displacement from the mean position\n\n$y=a\\sin(\\frac{2\\pi}{T})t$\n\nAccording to problem y = a/2\n\n$a/2=a\\sin(\\frac{2\\pi}{T})t$\n\n$\\Rightarrow\\frac{\\pi}{6}=(\\frac{2\\pi}{T})t\\Rightarrow t=T/12$\n\nThis is the minimum time taken by the particle to travel half of the amplitude from the equilibrium position."
  ],
  [
    "A mass of 2.0 kg is put on a flat pan attached to a vertical spring fixed on the ground as shown in the figure. The mass of the spring and the pan is negligible.\n\nWhen pressed slightly and released the mass executes a simple harmonic motion. The spring constant is 200 N/m. What should be the minimum amplitude of the motion so that the mass gets detached from the pan (take g = 10 m/s[[SUP:2]]).\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2007_q142_1.webp]]",
    [
      "10.0 cm",
      "any value less than 12.0 cm",
      "4.0 cm",
      "8.0 cm"
    ],
    1,
    "AIPMT 2007 · Spring Mass System",
    "Mass gets detached at the upper extreme position when pan returns to its mean position. At that point, $R=mg-m{\\omega}^2a=0$,\ni.e. $g={\\omega}^2a$\n\n$\\Rightarrow a=g/{\\omega}^2=mg/k$\n\n$\\Rightarrow a=\\frac{2\\times 10}{200}$   $[\\because As={\\omega}^2=\\frac{k}{m}]$\n\n$\\Rightarrow$ a = 1/10 m = 10 cm"
  ],
  [
    "The particle executing simple harmonic motion has a kinetic energy K[[SUB:0]]cos[[SUP:2]]$\\omega$t. The maximum values of the potential energy and the total energy are respectively",
    [
      "K[[SUB:0]]/2 and K[[SUB:0]]",
      "K[[SUB:0]] and 2K[[SUB:0]]",
      "K[[SUB:0]] and K[[SUB:0]]",
      "0 and 2K[[SUB:0]]"
    ],
    3,
    "AIPMT 2007 · Energy in Shm",
    "Kinetic energy + potential energy = total energy\nWhen kinetic energy is maximum, potential energy is zero and vice versa.\n\n$\\therefore$ Maximum potential energy = total energy.\n\n0 + K[[SUB:0]] = K[[SUB:0]] (K.E. + P.E. = total energy)."
  ],
  [
    "The phase difference between the instantaneous velocity and acceleration of a particle executing simple harmonic motion is",
    [
      "$\\pi$",
      "0.707 $\\pi$",
      "zero",
      "0.5 $\\pi$"
    ],
    4,
    "AIPMT 2007 · Simple Harmonic Motion Shm",
    "Let y = Asin$\\omega$t\n\n$\\frac{dy}{dt}=A\\omega\\cos\\omega t=A\\omega\\sin(\\omega t+\\frac{\\pi}{2})$\n\nAcceleration = $-A{\\omega}^2\\sin\\omega t$\n\nThe phase difference between acceleration and velocity is $\\pi/2$."
  ],
  [
    "A rectangular block of mass m and area of cross-section A floats in a liquid of density $\\rho$. If it is given a small vertical displacement from equilibrium it undergoes with a time period T, then",
    [
      "$T\\propto\\frac{1}{\\sqrt{m}}$",
      "$T\\propto\\sqrt{\\rho}$",
      "$T\\propto\\frac{1}{\\sqrt{A}}$",
      "$T\\propto\\frac{1}{\\rho}$"
    ],
    3,
    "AIPMT 2006 · Simple Harmonic Motion Shm",
    "Let l be the length of block immersed in liquid as shown in the figure. When the block is floating,\n\n[[IMG:/assets/pyq-diagrams/physics/diag_5852a5936a70.webp]]\n\n$\\therefore$ mg = Al$\\rho$m\n\nIf the block is given vertical displacement y then the effective restoring force is\n\n$F=-[A(l+y)\\rho g-mg]$\n\n$=-[A(l+y)\\rho g-Al\\rho g]=-Al\\rho gy$\n\nRestoring force = $-[Al\\rho g]y$. As this F is directed towards its equilibrium position of block, so if the block is left free, it will execute simple harmonic motion.\n\nHere inertia factor = mass of block = m\n\nSpring factor = $A\\rho g$\n\n$\\therefore$ Time period = $T=2\\pi\\sqrt{\\frac{m}{A\\rho g}}$   i.e. $T\\propto\\frac{1}{\\sqrt{A}}$"
  ],
  [
    "The circular motion of a particle with constant speed is",
    [
      "periodic but not simple harmonic",
      "simple harmonic but not periodic",
      "period and simple harmonic",
      "neither periodic not simple harmonic."
    ],
    1,
    "AIPMT 2005 · Simple Harmonic Motion Shm",
    "In circular motion of a particle with constant speed, particle repeats its motion after a regular interval of time but does not oscillate about a fixed point. So, motion of particle is periodic but not simple harmonic."
  ],
  [
    "A particle executing simple harmonic motion of amplitude $5\\ \\mathrm{cm}$ has maximum speed of $31.4\\ \\mathrm{cm}/\\mathrm{s}$. The frequency of its oscillation is",
    [
      "$2\\ \\mathrm{Hz}$",
      "$1.5\\ \\mathrm{Hz}$",
      "$0.5\\ \\mathrm{Hz}$",
      "$1\\ \\mathrm{Hz}$"
    ],
    4,
    "AIPMT 2005 · Simple Harmonic Motion Shm",
    "Given: $A=5\\ \\mathrm{cm}$, ${v}_{\\max}=31.4\\ \\mathrm{cm}/\\mathrm{s}$.\n\nIn SHM the maximum speed is ${v}_{\\max}=A\\omega=2\\pi fA$.\n\n$f=\\frac{{v}_{\\max}}{2\\pi A}=\\frac{31.4}{2\\times 3.14\\times 5}=\\frac{31.4}{31.4}=1\\ \\mathrm{Hz}$"
  ],
  [
    "Two springs of spring constants k[[SUB:1]] and k[[SUB:2]] are joined in series. The effective spring constant of the combination is given by",
    [
      "$\\sqrt{{k}_1{k}_2}$",
      "(k[[SUB:1]] + k[[SUB:2]])/2",
      "k[[SUB:1]] + k[[SUB:2]]",
      "k[[SUB:1]]k[[SUB:2]]/(k[[SUB:1]] + k[[SUB:2]])"
    ],
    4,
    "AIPMT 2004 · Spring Mass System",
    "$\\frac{1}{{k}_{eq}}=\\frac{1}{{k}_1}+\\frac{1}{{k}_2}\\Rightarrow\\frac{1}{{k}_{eq}}=\\frac{{k}_1+{k}_2}{{k}_1{k}_2}$\n\n$\\Rightarrow{k}_{eq}=\\frac{{k}_1{k}_2}{{k}_1+{k}_2}$"
  ],
  [
    "Which one of the following statements is true for the speed v and the acceleration a of a particle executing simple harmonic motion?",
    [
      "When v is maximum, $a$ is maximum",
      "Value of $a$ is zero, whatever may be the value of v.",
      "When v is zero, $a$ is zero",
      "When v is maximum, $a$ is zero."
    ],
    4,
    "AIPMT 2004 · Simple Harmonic Motion Shm",
    "In simple harmonic motion velocity\n\n$=A\\omega\\sin(\\omega t+\\pi/2)$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_991e42e1c86f.webp]]\n\nacceleration $=A{\\omega}^2\\sin(\\omega t+\\pi)$ from this we can easily find out that when v is maximum, then $a$ is zero."
  ],
  [
    "The potential energy of a simple harmonic oscillator when the particle is half way to its end point is",
    [
      "$\\frac{2}{3}$E",
      "$\\frac{1}{8}$E",
      "$\\frac{1}{4}$E",
      "$\\frac{1}{2}$E"
    ],
    3,
    "AIPMT 2003 · Energy in Shm",
    "Potential energy of simple harmonic oscillator = $\\frac{1}{2}m{\\omega}^2{y}^2$\n\nfor $y=\\frac{a}{2},P.E=\\frac{1}{2}m{\\omega}^2\\frac{{a}^2}{4}$\n\n$\\Rightarrow P.E=\\frac{1}{4}(\\frac{1}{2}m{\\omega}^2{a}^2)=\\frac{E}{4}$"
  ],
  [
    "A particle of mass m oscillates with simple harmonic motion between points x[[SUB:1]] and x[[SUB:2]][[SUB:]], the equilibrium position being O. Its potential energy is plotted. It will be as given below in the graph",
    [
      "[[IMG:/assets/pyq-diagrams/physics/diag_8514364f1836.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_5afcadd37496.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_07ded487064c.webp]]",
      "[[IMG:/assets/pyq-diagrams/physics/diag_650378876ea1.webp]]"
    ],
    1,
    "AIPMT 2003 · Energy in Shm",
    "Potential energy of particle performing SHM varies parabolically in such a way that at mean position it becomes zero and maximum at extreme position."
  ],
  [
    "The time period of mass suspended from a spring is T. If the spring is cut into four equal parts and the same mass is suspended from one of the parts, then the new time period will be",
    [
      "T/4",
      "T",
      "T/2",
      "2T"
    ],
    3,
    "AIPMT 2003 · Spring Mass System",
    "Let k be the force constant of spring. If k' is the force constant of each part, then\n\n$\\frac{1}{l}=\\frac{4}{k'}\\Rightarrow k'=4k$\n\n$\\therefore$ Time period\n\n= $2\\pi\\sqrt{\\frac{m}{4k}}=\\frac{1}{2}\\times 2\\pi\\sqrt{\\frac{m}{k}}=\\frac{T}{2}$"
  ],
  [
    "In case of a forced vibration, the resonance peak becomes very sharp when the",
    [
      "damping force is small",
      "restoring force is small",
      "applied periodic force is small",
      "quality factor is small"
    ],
    1,
    "AIPMT 2003 · Resonance",
    "The resonance wave becomes very sharp when damping force is small."
  ],
  [
    "Displacement between maximum potential energy position and maximum kinetic energy position for a particle executing simple harmonic motion is",
    [
      "$\\pm$ $a$/2",
      "+ $a$",
      "$\\pm$ $a$",
      "$-$ 1"
    ],
    3,
    "AIPMT 2002 · Simple Harmonic Motion Shm",
    "For a simple harmonic motion between A and B, with O as the mean position, maximum kinetic energy of the particle executing SHM will be at O and maximum potential energy will be at A and B.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_47103cc53268.webp]]\n\n$\\therefore$ Displacement between maximum potential energy and maximum kinetic energy is $\\pm a$."
  ],
  [
    "A mass is suspended separately by two different springs in (successive order then time periods is t[[SUB:1]] and t[[SUB:2]] respectively, If it is connected by both spring as shown in figure then time period is t[[SUB:0]] , the correct relation is\n\n[[IMG:/assets/pyq-diagrams/physics/diag_1d09b006f265.webp]]",
    [
      "${t}_0^2={t}_1^2+{t}_2^2$",
      "${t}_0^{-2}={t}_1^{-2}+{t}_2^{-2}$",
      "${t}_0^{-1}={t}_1^{-1}+{t}_2^{-1}$",
      "${t}_0={t}_1+{t}_2$"
    ],
    2,
    "AIPMT 2002 · Spring Mass System",
    "[[IMG:/assets/pyq-diagrams/physics/diag_3e4a81996bd9.webp]]\n\nThe time period of a spring mass system as shown in figure 1 is given by $T=2\\pi\\sqrt{m/k}$, where k is the spring constant.\n\n$\\therefore$ ${t}_1=2\\pi\\sqrt{m/{k}_1}$   ...(i)\n\nand ${t}_2=2\\pi\\sqrt{m/{k}_2}$   ...(ii)\n\n[[IMG:/assets/pyq-diagrams/physics/diag_32b992be838c.webp]]\n\nNow, when they are connected in parallel as shown in figure 2(a), the system can be replaced by a single spring of spring constant, k[[SUB:eff]] = k[[SUB:1]] + k[[SUB:2]].\n\n[Since mg = k[[SUB:1]]x + k[[SUB:2]]x = k[[SUB:eff]]x]\n\n$\\therefore$ ${t}_0=2\\pi\\sqrt{m/{k}_{eff}}=2\\pi\\sqrt{m/({k}_1+{k}_2)}$   ...(iii)\n\nFrom (i), $\\frac{1}{{t}_1^2}=\\frac{1}{4{\\pi}^2}\\times\\frac{{k}_1}{m}$   ...(iv)\n\nFrom (ii), $\\frac{1}{{t}_2^2}=\\frac{1}{4{\\pi}^2}\\times\\frac{{k}_2}{m}$   ...(v)\n\nFrom (ii), $\\frac{1}{{t}_0^2}=\\frac{1}{4{\\pi}^2}\\times\\frac{{k}_1+{k}_2}{m}$   ...(vi)\n\nNow (iv) + (v)\n\n$\\frac{1}{{t}_1^2}+\\frac{1}{{t}_2^2}=\\frac{1}{4{\\pi}^2m}({k}_1+{k}_2)=\\frac{1}{{t}_0^2}$\n\n$\\therefore$ ${t}_0^{-2}={t}_1^{-2}+{t}_2^{-2}$"
  ],
  [
    "The total energy of particle performing SHM depend on",
    [
      "k, a, m",
      "k, a",
      "k, a, x",
      "k, x"
    ],
    2,
    "AIPMT 2001 · Energy in Shm",
    "Energy = $\\frac{1}{2}m{\\omega}^2{a}^2=\\frac{1}{2}k{a}^2$"
  ],
  [
    "Two masses $M$[[SUB:A]] and $M$[[SUB:B]] are hung from two strings of length $l$[[SUB:A]] and $l$[[SUB:B]] respectively. They are executing SHM with frequency relation $f$[[SUB:A]] = 2$f$[[SUB:B]], then relation",
    [
      "${l}_{A}=\\frac{{l}_{B}}{4}$ does not depend on mass",
      "${l}_{A}=4{l}_{B}$, does not depend on mass",
      "${l}_{A}=2{l}_{B}$ and ${M}_{A}=2{M}_{B}$",
      "${l}_{A}=\\frac{{l}_{B}}{2}$ and ${M}_{A}=\\frac{{M}_{B}}{2}$."
    ],
    1,
    "AIPMT 2000 · Simple Harmonic Motion Shm",
    "${f}_{A}=2{f}_{B}$\n\n$\\Rightarrow\\frac{1}{2\\pi}\\sqrt{\\frac{g}{{l}_{A}}}=2\\times\\frac{1}{2\\pi}\\sqrt{\\frac{g}{{l}_{B}}}$\n\n$\\Rightarrow\\frac{1}{{l}_{A}}=4\\times\\frac{1}{{l}_{B}}$\n\n$\\Rightarrow{l}_{A}=\\frac{{l}_{B}}{4}$ , which does not depend on mass."
  ],
  [
    "The bob of simple pendulum having length $l$, is displaced from mean position to an angular position q with respect to vertical. If it is released, then velocity of bob at equilibrium position",
    [
      "$\\sqrt{2gl(1-\\cos\\theta)}$",
      "$\\sqrt{2gl(1+\\cos\\theta)}$",
      "$\\sqrt{2gl\\cos\\theta}$",
      "$\\sqrt{2gl}$"
    ],
    1,
    "AIPMT 2000 · Simple Pendulum",
    "[[IMG:/assets/pyq-diagrams/physics/diag_877bc2d2c984.webp]]\n\nIn $\\Delta OAC,\\cos\\theta=A/l$\n\n$\\Rightarrow OA=lcos\\theta$\n\n$\\therefore$ $AB=l(1-\\cos\\theta)=h$\n\nAt point, C the velocity of bob = 0. The vertical acceleration = g\n\n$\\therefore$ ${v}^2=2gh$\n\n$\\Rightarrow v=\\sqrt{2gl(1-\\cos\\theta)}$"
  ],
  [
    "The time period of a simple pendulum is $2\\ \\mathrm{s}$. If its length is increased by 4 times, then its period becomes",
    [
      "$16\\ \\mathrm{s}$",
      "$12\\ \\mathrm{s}$",
      "$8\\ \\mathrm{s}$",
      "$4\\ \\mathrm{s}$"
    ],
    4,
    "AIPMT 1999 · Simple Pendulum",
    "$T=2\\pi\\sqrt{\\frac{l}{g}}\\Rightarrow T\\propto\\sqrt{l}$\n\nNew length $l'=4l$: $T'=T\\sqrt{\\frac{l'}{l}}=2\\times\\sqrt{4}=4\\ \\mathrm{s}$"
  ],
  [
    "Two simple pendulums of length $0.5\\ \\mathrm{m}$ and $2.0\\ \\mathrm{m}$ respectively are given small linear displacement in one direction at the same time. They will again be in the same phase when the pendulum of shorter length has completed oscillations",
    [
      "5",
      "1",
      "2",
      "3"
    ],
    3,
    "AIPMT 1998 · Simple Pendulum",
    "$T=2\\pi\\sqrt{\\frac{l}{g}}$, so $\\frac{{T}_1}{{T}_2}=\\sqrt{\\frac{0.5}{2.0}}=\\frac{1}{2}$, i.e. ${T}_2=2{T}_1$.\n\nThey are again in the same phase at the first instant when both have completed whole numbers of oscillations.\n\nThis first happens at $t={T}_2=2{T}_1$: the longer pendulum completes 1 oscillation and the shorter one completes 2 oscillations."
  ],
  [
    "A mass $m$ is vertically suspended from a spring of negligible mass; the system oscillates with a frequency $n$. What will be the frequency of the system, if a mass $4m$ is suspended from the same spring?",
    [
      "$\\frac{n}{4}$",
      "$4n$",
      "$\\frac{n}{2}$",
      "$2n$"
    ],
    3,
    "AIPMT 1998 · Spring Mass System",
    "For a spring-mass system, $n=\\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$, so $n\\propto\\frac{1}{\\sqrt{m}}$ for the same spring.\n\n$\\frac{n'}{n}=\\sqrt{\\frac{m}{4m}}=\\frac{1}{2}$\n\n$n'=\\frac{n}{2}$"
  ],
  [
    "If the length of a simple pendulum is increased by $2\\%$, then the time period",
    [
      "increases by $1\\%$",
      "decreases by $1\\%$",
      "increases by $2\\%$",
      "decreases by $2\\%$"
    ],
    1,
    "AIPMT 1997 · Simple Pendulum",
    "$T=2\\pi\\sqrt{\\frac{l}{g}}\\Rightarrow T\\propto{l}^{1/2}$\n\nFor a small change, $\\frac{\\Delta T}{T}=\\frac{1}{2}\\frac{\\Delta l}{l}=\\frac{1}{2}\\times 2\\%=1\\%$\n\nThe length increases, so the time period increases by $1\\%$."
  ],
  [
    "Two SHM’s with same amplitude and time period, when acting together in perpendicular directions with a phase difference of $\\pi/2$, give rise to",
    [
      "straight motion",
      "elliptical motion",
      "circular motion",
      "none of these"
    ],
    3,
    "AIPMT 1997 · Mathematical Representation of Shm",
    "$x=a\\sin\\omega t$ and $y=a\\sin(\\omega t+\\pi/2)=a\\cos\\omega t$\n\nSquaring and adding: ${x}^2+{y}^2={a}^2({\\sin}^2\\omega t+{\\cos}^2\\omega t)={a}^2$\n\nThis is a circle of radius $a$, so the resultant motion is circular."
  ],
  [
    "A particle starts with S.H.M. from the mean position as shown in the figure. Its amplitude is $A$ and its time period is $T$. At one time, its speed is half that of the maximum speed. What is this displacement?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1996_q134_1.webp]]",
    [
      "$\\frac{2A}{\\sqrt{3}}$",
      "$\\frac{3A}{\\sqrt{2}}$",
      "$\\frac{\\sqrt{2}A}{3}$",
      "$\\frac{\\sqrt{3}A}{2}$"
    ],
    4,
    "AIPMT 1996 · Simple Harmonic Motion Shm",
    "In SHM, $v=\\omega\\sqrt{{A}^2-{x}^2}$ and ${v}_{max}=\\omega A$\n\nGiven $v=\\frac{{v}_{max}}{2}$: $\\omega\\sqrt{{A}^2-{x}^2}=\\frac{\\omega A}{2}$\n\n${A}^2-{x}^2=\\frac{{A}^2}{4}\\Rightarrow{x}^2=\\frac{3{A}^2}{4}$\n\n$x=\\frac{\\sqrt{3}A}{2}$"
  ],
  [
    "A linear harmonic oscillator of force constant $2\\times{10}^6\\ \\mathrm{N}/\\mathrm{m}$ and amplitude $0.01\\ \\mathrm{m}$ has a total mechanical energy of $160\\ \\mathrm{J}$. Its",
    [
      "P.E. is $160\\ \\mathrm{J}$",
      "P.E. is zero",
      "P.E. is $100\\ \\mathrm{J}$",
      "P.E. is $120\\ \\mathrm{J}$"
    ],
    3,
    "AIPMT 1996 · Energy in Shm",
    "Potential energy due to the oscillation is maximum at the extreme position $x=A$:\n\n$U=\\frac{1}{2}k{A}^2=\\frac{1}{2}\\times 2\\times{10}^6\\times(0.01{)}^2=100\\ \\mathrm{J}$\n\nThe given total of $160\\ \\mathrm{J}$ exceeds $\\frac{1}{2}k{A}^2$; the extra $60\\ \\mathrm{J}$ is present even at the mean position and takes no part in the oscillation."
  ],
  [
    "A simple pendulum with a bob of mass $m$ oscillates from $A$ to $C$ and back to $A$ such that $PB$ is $H$. If the acceleration due to gravity is $g$, then the velocity of the bob as it passes through $B$ is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1995_q128_1.webp]]",
    [
      "$mgH$",
      "$\\sqrt{2gH}$",
      "zero",
      "$2gH$"
    ],
    2,
    "AIPMT 1995 · Simple Pendulum",
    "At the extreme position $A$ the bob is momentarily at rest; $B$ is a height $H$ below the level of $A$.\n\nEnergy conservation: $mgH=\\frac{1}{2}m{v}_{B}^2$\n\n${v}_{B}=\\sqrt{2gH}$"
  ],
  [
    "In a simple harmonic motion, when the displacement is one-half the amplitude, what fraction of the total energy is kinetic?",
    [
      "$1/2$",
      "$3/4$",
      "zero",
      "$1/4$"
    ],
    2,
    "AIPMT 1995 · Energy in Shm",
    "Total energy $E=\\frac{1}{2}m{\\omega}^2{a}^2$; kinetic energy $K=\\frac{1}{2}m{\\omega}^2({a}^2-{x}^2)$\n\n$\\frac{K}{E}=1-\\frac{{x}^2}{{a}^2}$\n\nFor $x=\\frac{a}{2}$: $\\frac{K}{E}=1-\\frac{1}{4}=\\frac{3}{4}$"
  ],
  [
    "A body of mass $5\\ \\mathrm{kg}$ hangs from a spring and oscillates with a time period of $2\\pi$ seconds. If the ball is removed, the length of the spring will decrease by",
    [
      "$g/k$ metres",
      "$k/g$ metres",
      "$2\\pi$ metres",
      "$g$ metres"
    ],
    4,
    "AIPMT 1994 · Spring Mass System",
    "$T=2\\pi\\sqrt{\\frac{m}{k}}=2\\pi\\Rightarrow\\frac{m}{k}=1\\ {\\mathrm{s}}^2$ (so $k=5\\ \\mathrm{N}/\\mathrm{m}$)\n\nExtension produced by the hanging mass: $x=\\frac{mg}{k}=g\\times\\frac{m}{k}=g\\times 1$\n\nOn removing the mass the spring shortens by this extension, i.e. by $g$ metres."
  ],
  [
    "A particle executes S.H.M. along $x$-axis. The force acting on it is given by",
    [
      "$A\\cos(kx)$",
      "$A{e}^{-kx}$",
      "$Akx$",
      "$-Akx$"
    ],
    4,
    "AIPMT 1994 · Simple Harmonic Motion Shm",
    "In SHM the force is a restoring force proportional to the displacement: $F\\propto-x$\n\nOf the given forms only $F=-Akx$ is linear in $x$ and always directed towards the mean position.\n\n$Akx$ points away from the mean position, and $A\\cos(kx)$, $A{e}^{-kx}$ are not proportional to $x$."
  ],
  [
    "A seconds pendulum is mounted in a rocket. Its period of oscillation will decrease when rocket is",
    [
      "moving down with uniform acceleration",
      "moving around the earth in geostationary orbit",
      "moving up with uniform velocity",
      "moving up with uniform acceleration"
    ],
    4,
    "AIPMT 1994 · Simple Pendulum",
    "$T=2\\pi\\sqrt{\\frac{l}{{g}_{eff}}}$, so $T$ decreases when ${g}_{eff}$ increases.\n\nMoving up with acceleration $a$: ${g}_{eff}=g+a>g$, hence $T$ decreases.\n\nMoving down with acceleration: ${g}_{eff}=g-a$ ($T$ increases); uniform velocity: ${g}_{eff}=g$ (no change); in orbit: ${g}_{eff}=0$ (no oscillation)."
  ],
  [
    "A loaded vertical spring executes S.H.M. with a time period of $4\\ \\sec$. The difference between the kinetic energy and potential energy of this system varies with a period of",
    [
      "$2\\ \\sec$",
      "$1\\ \\sec$",
      "$8\\ \\sec$",
      "$4\\ \\sec$"
    ],
    1,
    "AIPMT 1994 · Energy in Shm",
    "With $x=A\\sin\\omega t$: $K=\\frac{1}{2}k{A}^2{\\cos}^2\\omega t$ and $U=\\frac{1}{2}k{A}^2{\\sin}^2\\omega t$\n\n$K-U=\\frac{1}{2}k{A}^2({\\cos}^2\\omega t-{\\sin}^2\\omega t)=\\frac{1}{2}k{A}^2\\cos 2\\omega t$\n\nIts angular frequency is $2\\omega$, so its period is $\\frac{T}{2}=\\frac{4}{2}=2\\ \\sec$"
  ],
  [
    "A body executes simple harmonic motion with an amplitude $A$. At what displacement from the mean position is the potential energy of the body is one fourth of its total energy?",
    [
      "$A/4$",
      "$A/2$",
      "$3A/4$",
      "Some other fraction of $A$"
    ],
    2,
    "AIPMT 1993 · Energy in Shm",
    "$U=\\frac{1}{2}k{x}^2$ and $E=\\frac{1}{2}k{A}^2$\n\n$U=\\frac{E}{4}\\Rightarrow\\frac{1}{2}k{x}^2=\\frac{1}{4}\\times\\frac{1}{2}k{A}^2\\Rightarrow{x}^2=\\frac{{A}^2}{4}$\n\n$x=\\frac{A}{2}$"
  ],
  [
    "A simple harmonic oscillator has an amplitude $A$ and time period $T$. The time required by it to travel from $x=A$ to $x=A/2$ is",
    [
      "$T/6$",
      "$T/4$",
      "$T/3$",
      "$T/2$"
    ],
    1,
    "AIPMT 1992 · Mathematical Representation of Shm",
    "Measuring time from the extreme position: $x=A\\cos\\omega t$, with $\\omega=\\frac{2\\pi}{T}$\n\nAt $x=\\frac{A}{2}$: $\\cos\\omega t=\\frac{1}{2}\\Rightarrow\\omega t=\\frac{\\pi}{3}$\n\n$t=\\frac{\\pi}{3}\\times\\frac{T}{2\\pi}=\\frac{T}{6}$"
  ],
  [
    "If a simple harmonic oscillator has got a displacement of $0.02\\ \\mathrm{m}$ and acceleration equal to $2.0\\ \\mathrm{m}/{\\mathrm{s}}^2$ at any time, the angular frequency of the oscillator is equal to",
    [
      "$10\\ \\mathrm{rad}/\\mathrm{s}$",
      "$0.1\\ \\mathrm{rad}/\\mathrm{s}$",
      "$100\\ \\mathrm{rad}/\\mathrm{s}$",
      "$1\\ \\mathrm{rad}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1992 · Simple Harmonic Motion Shm",
    "In SHM, the magnitude of acceleration is $a={\\omega}^2x$\n\n${\\omega}^2=\\frac{a}{x}=\\frac{2.0}{0.02}=100\\ {\\mathrm{s}}^{-2}$\n\n$\\omega=10\\ \\mathrm{rad}/\\mathrm{s}$"
  ],
  [
    "A simple pendulum is suspended from the roof of a trolley which moves in a horizontal direction with an acceleration $a$, then the time period is given by $T=2\\pi\\sqrt{(l/g)}$, where $g$ is equal to",
    [
      "$g$",
      "$g-a$",
      "$g+a$",
      "$\\sqrt{({g}^2+{a}^2)}$"
    ],
    4,
    "AIPMT 1991 · Simple Pendulum",
    "In the trolley's frame the bob experiences gravity $g$ vertically downward and a pseudo acceleration $a$ horizontally (opposite to the trolley's acceleration).\n\nThe two are perpendicular, so the effective acceleration is ${g}_{eff}=\\sqrt{{g}^2+{a}^2}$\n\n$T=2\\pi\\sqrt{\\frac{l}{\\sqrt{{g}^2+{a}^2}}}$"
  ],
  [
    "A body is executing simple harmonic motion. When the displacements from the mean position is $4\\ \\mathrm{cm}$ and $5\\ \\mathrm{cm}$, the corresponding velocities of the body is $10\\ \\mathrm{cm}/\\sec$ and $8\\ \\mathrm{cm}/\\sec$. Then the time period of the body is",
    [
      "$2\\pi\\ \\sec$",
      "$\\pi/2\\ \\sec$",
      "$\\pi\\ \\sec$",
      "$3\\pi/2\\ \\sec$"
    ],
    3,
    "AIPMT 1991 · Simple Harmonic Motion Shm",
    "${v}^2={\\omega}^2({A}^2-{x}^2)$\n\n$100={\\omega}^2({A}^2-16)$ and $64={\\omega}^2({A}^2-25)$\n\nSubtracting: $36=9{\\omega}^2\\Rightarrow\\omega=2\\ \\mathrm{rad}/\\mathrm{s}$\n\n$T=\\frac{2\\pi}{\\omega}=\\pi\\ \\sec$"
  ],
  [
    "The angular velocity and the amplitude of a simple pendulum is $\\omega$ and $a$ respectively. At a displacement $x$ from the mean position if its kinetic energy is $T$ and potential energy is $V$, then the ratio of $T$ to $V$ is",
    [
      "$\\frac{({a}^2-{x}^2{\\omega}^2)}{{x}^2{\\omega}^2}$",
      "$\\frac{{x}^2{\\omega}^2}{({a}^2-{x}^2{\\omega}^2)}$",
      "$\\frac{({a}^2-{x}^2)}{{x}^2}$",
      "$\\frac{{x}^2}{({a}^2-{x}^2)}$"
    ],
    3,
    "AIPMT 1991 · Energy in Shm",
    "$T=\\frac{1}{2}m{\\omega}^2({a}^2-{x}^2)$ and $V=\\frac{1}{2}m{\\omega}^2{x}^2$\n\n$\\frac{T}{V}=\\frac{{a}^2-{x}^2}{{x}^2}$"
  ],
  [
    "The composition of two simple harmonic motions of equal periods at right angle to each other and with a phase difference of $\\pi$ results in the displacement of the particle along",
    [
      "circle",
      "figure of eight",
      "straight line",
      "ellipse"
    ],
    3,
    "AIPMT 1990 · Mathematical Representation of Shm",
    "$x=a\\sin\\omega t$ and $y=b\\sin(\\omega t+\\pi)=-b\\sin\\omega t$\n\n$\\frac{x}{a}=-\\frac{y}{b}\\Rightarrow y=-\\frac{b}{a}x$\n\nThis is a straight line through the origin, so the particle moves along a straight line."
  ],
  [
    "A mass $m$ is suspended from the two coupled springs connected in series. The force constant for springs are ${k}_1$ and ${k}_2$. The time period of the suspended mass will be",
    [
      "$T=2\\pi\\sqrt{\\frac{m}{{k}_1-{k}_2}}$",
      "$T=2\\pi\\sqrt{\\frac{m{k}_1{k}_2}{{k}_1+{k}_2}}$",
      "$T=2\\pi\\sqrt{\\frac{m}{{k}_1+{k}_2}}$",
      "$T=2\\pi\\sqrt{\\frac{m({k}_1+{k}_2)}{{k}_1{k}_2}}$"
    ],
    4,
    "AIPMT 1990 · Spring Mass System",
    "In series the same force acts on both springs and the extensions add: $\\frac{1}{k}=\\frac{1}{{k}_1}+\\frac{1}{{k}_2}\\Rightarrow k=\\frac{{k}_1{k}_2}{{k}_1+{k}_2}$\n\n$T=2\\pi\\sqrt{\\frac{m}{k}}=2\\pi\\sqrt{\\frac{m({k}_1+{k}_2)}{{k}_1{k}_2}}$"
  ],
  [
    "A particle, with restoring force proportional to displacement and resisting force proportional to velocity is subjected to a force $F\\sin\\omega t$. If the amplitude of the particle is maximum for $\\omega={\\omega}_1$ and the energy of the particle is maximum for $\\omega={\\omega}_2$, then",
    [
      "${\\omega}_1\\neq{\\omega}_0$ and ${\\omega}_2={\\omega}_0$",
      "${\\omega}_1={\\omega}_0$ and ${\\omega}_2={\\omega}_0$",
      "${\\omega}_1={\\omega}_0$ and ${\\omega}_2\\neq{\\omega}_0$",
      "${\\omega}_1\\neq{\\omega}_0$ and ${\\omega}_2\\neq{\\omega}_0$"
    ],
    2,
    "AIPMT 1989 · Resonance",
    "The particle performs forced damped oscillations; ${\\omega}_0$ is its natural angular frequency.\n\nResonance occurs when the driving frequency equals the natural frequency; the particle then absorbs energy from the driving force at the greatest rate.\n\nAt resonance both the amplitude and the energy of the particle are maximum (for small damping), so ${\\omega}_1={\\omega}_0$ and ${\\omega}_2={\\omega}_0$."
  ],
  [
    "A particle executes S.H.M. along $x$-axis. The force acting on it is given by",
    [
      "$A\\cos(kx)$",
      "$A{e}^{-kx}$",
      "$Akx$",
      "$-Akx$"
    ],
    4,
    "AIPMT 1988 · Simple Harmonic Motion Shm",
    "In SHM the force is a restoring force proportional to the displacement: $F\\propto-x$\n\nOf the given forms only $F=-Akx$ is linear in $x$ and always directed towards the mean position.\n\n$Akx$ points away from the mean position, and $A\\cos(kx)$, $A{e}^{-kx}$ are not proportional to $x$."
  ],
  [
    "When an oscillator completes 100 oscillations its amplitude is reduced to $\\frac{1}{3}$ of initial value. What will be its amplitude, when it completes 200 oscillations ?",
    [
      "$\\frac{1}{8}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{6}$",
      "$\\frac{1}{9}$"
    ],
    4,
    "AIPMT 2002 · Damped And Forced Oscillations · Out of Syllabus",
    "This is a case of damped vibration as the amplitude of vibration is decreasing with time.\nAmplitude of vibrations at any instant t is given by $a={a}_0{e}^{-bt}$, where ${a}_0$ is the initial amplitude of vibrations and b is the damping constant.\n\nNow, when t = 100T, $a={a}_0/3$  [T is time period]\n\nLet the amplitude be $a'$ at t = 200T.\n\ni.e. after completing 200 oscillations.\n\n$\\therefore$ $a={a}_0/3={a}_0{e}^{-100Tb}$   ...(i)\n\nand $a'={a}_0{e}^{-200Tb}$ ...(ii)\n\nFrom (i), $\\frac{1}{3}={e}^{-100Tb}$\n$\\therefore$ ${e}^{-200Tb}=1/9$\n\nFrom (ii), $a'={a}_0\\times\\frac{1}{9}=\\frac{{a}_0}{9}$\n\n$\\therefore$ The amplitude will be reduced to 1/9 of initial value."
  ],
  [
    "A particle, with restoring force proportional to displacement and resisting force proportional to velocity is subjected to a force $F\\sin\\omega t$. If the amplitude of the particle is maximum for $\\omega={\\omega}_1$ and the energy of the particle is maximum for $\\omega={\\omega}_2$, then\n\n(where ${\\omega}_0\\rightarrow$ natural angular frequency of oscillations of particle)",
    [
      "${\\omega}_1={\\omega}_0$ and ${\\omega}_2\\neq{\\omega}_0$",
      "${\\omega}_1={\\omega}_0$ and ${\\omega}_2={\\omega}_0$",
      "${\\omega}_1\\neq{\\omega}_0$ and ${\\omega}_2={\\omega}_0$",
      "${\\omega}_1\\neq{\\omega}_0$ and ${\\omega}_2\\neq{\\omega}_0$"
    ],
    3,
    "AIPMT 1998 · Damped And Forced Oscillations · Out of Syllabus",
    "For a damped driven oscillator (damping constant $b$), the amplitude is $A=\\frac{F/m}{\\sqrt{({\\omega}_0^2-{\\omega}^2{)}^2+(b\\omega/m{)}^2}}$.\n\n$A$ is maximum at ${\\omega}_1=\\sqrt{{\\omega}_0^2-\\frac{{b}^2}{2{m}^2}}<{\\omega}_0$, so ${\\omega}_1\\neq{\\omega}_0$ (amplitude resonance).\n\nThe velocity amplitude $\\omega A=\\frac{F/m}{\\sqrt{({\\omega}_0^2/\\omega-\\omega{)}^2+(b/m{)}^2}}$ is maximum exactly at $\\omega={\\omega}_0$.\n\nSo the energy of the particle is maximum at ${\\omega}_2={\\omega}_0$ (energy resonance)."
  ]
];

export const phy11Pyqs: Question[] = buildChapterPyqs('phy-ch11', RAW_PYQS);
