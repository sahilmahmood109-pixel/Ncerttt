import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "For sound waves, if the number of nodes for the ${5}^{\\text{th}}$ harmonic of an open-ended pipe is $n$ and that for the ${9}^{\\text{th}}$ harmonic of the same pipe with one of its ends closed is $m$, the ratio $\\frac{n}{m}$ is",
    [
      "$\\frac{3}{5}$",
      "$\\frac{5}{9}$",
      "$\\frac{9}{5}$",
      "1"
    ],
    4,
    "RE-NEET 2026 · Superposition And Reflection of Waves",
    "For open organ pipe\n\n→ Number of nodes are same as number of harmonics\n\n$\\therefore n=5$\n\nFor closed organ pipe\n\n→ There are only odd harmonics\n\nFor ${1}^{\\text{st}}$ harmonic → Number of node → 1\n\nFor ${3}^{\\text{rd}}$ harmonic → Number of node $\\rightarrow 2$\n\nFor ${5}^{\\text{th}}$ harmonic → Number of node $\\rightarrow 3$\n\nFor ${7}^{\\text{th}}$ harmonic → Number of node $\\rightarrow 4$\n\nFor ${\\mathbf{9}}^{\\text{th}}$ harmonic → Number of node $\\rightarrow\\mathbf{5}$\n\n$$\\begin{aligned}\\therefore & m=5 \\\\ \\rightarrow & \\frac{n}{m}=\\frac{5}{5}=1\\end{aligned}$$"
  ],
  [
    "For a travelling harmonic wave\n\n$y(x,t)=2.0\\cos 2\\pi(10t-0.0080x+0.35)$, where $x$ and $y$ are in cm and $t$ in $s$. The phase difference between oscillatory motion of two points separated by a distance of 0.5 m is:",
    [
      "$0.08\\pi\\mathrm{rad}$",
      "$0.8\\pi\\mathrm{rad}$",
      "$8\\pi\\mathrm{rad}$",
      "$0.008\\pi\\mathrm{rad}$"
    ],
    2,
    "NEET 2026 · Basic of Waves And Progressive Waves",
    "$y(x,t)=2.0\\cos 2\\pi(10t-0.008x+0.35)$\n\nTotal phase\n\n$$\\begin{aligned}&\\phi=20\\pi-2\\pi\\times 8\\times{10}^{-3}x+2\\pi\\times 0.35 \\\\ &\\Delta\\phi=k\\Delta x \\\\ &\\Delta\\phi=2\\pi\\times 8\\times{10}^{-3}\\Delta x \\\\ &=2\\pi\\times 8\\times{10}^{-3}\\times(\\frac{100}{2}) \\\\ &=8\\pi\\times{10}^{-1}=0.8\\pi\\end{aligned}$$"
  ],
  [
    "A pipe open at both ends has a fundamental frequency $f$ in air. The pipe is now dipped vertically in a water drum to half of its length. The fundamental frequency of the air column is now equal to:",
    [
      "$\\frac{3f}{2}$",
      "$2f$",
      "$\\frac{f}{2}$",
      "$f$"
    ],
    4,
    "NEET 2025 · Basic of Waves And Progressive Waves",
    "Fundamental frequency of open pipe (at both ends) $f=\\frac{V}{2L}\\ldots$ (i)\n\n[[IMG:/assets/pyq-diagrams/physics/diag_e620fb946f07.webp]]\n\nNow immersed in water open pipe behaves as closed pipe.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_682cb50a0ed9.webp]]\n\n$$\\begin{aligned}&f'=\\frac{v}{4(\\frac{L}{2})}=\\frac{v}{2L}\\text{..... (ii)} \\\\ &f=f'\\end{aligned}$$"
  ],
  [
    "The displacement of a travelling wave $y=C\\sin\\frac{2\\pi}{\\lambda}(at-x)$ where $t$ is time, $x$ is distance and $\\lambda$ is the wavelength, all in S.I. units. Then the frequency of the wave is",
    [
      "$\\frac{2\\pi\\lambda}{a}$",
      "$\\frac{2\\pi a}{\\lambda}$",
      "$\\frac{\\lambda}{a}$",
      "$\\frac{a}{\\lambda}$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Basic of Waves And Progressive Waves",
    "To find the frequency of the wave, we need to start by analyzing the given displacement equation of the wave:\n\n$y=C\\sin(\\frac{2\\pi}{\\lambda}(at-x))$\n\nWhere:\n\n• $y$ is the displacement of the wave\n\n• $C$ is the amplitude\n\n• $\\frac{2\\pi}{\\lambda}$ is the wave number (denoting how many wavelengths fit into a unit length)\n\n• $\\lambda$ is the wavelength\n\n• $a$ is some constant (likely representing the speed of the wave)\n\n• $t$ is time\n\n• $x$ is the distance\n\nBy comparing with the standard form of a travelling wave, we have:\n\n$y=C\\sin(k(at-x))$\n\nWhere $k$ is the wave number:\n\n$k=\\frac{2\\pi}{\\lambda}$\n\nFrom the standard wave equation, the argument of the sine function is usually written as:\n\n$k(at-x)$\n\nThis implies that $ka$ in the wave equation represents the angular frequency $\\omega$ of the wave:\n\n$\\omega=ka$\n\nSubstituting $k=\\frac{2\\pi}{\\lambda}$ into $\\omega$:\n\n$\\omega=(\\frac{2\\pi}{\\lambda})a=\\frac{2\\pi a}{\\lambda}$\n\nAngular frequency $\\omega$ is related to the frequency $f$ by:\n\n$\\omega=2\\pi f$\n\nSo:\n\n$2\\pi f=\\frac{2\\pi a}{\\lambda}$\n\nSolving for the frequency $f$:\n\n$f=\\frac{a}{\\lambda}$\n\nTherefore, the correct answer is:\n\nOption D: $\\frac{a}{\\lambda}$"
  ],
  [
    "The ${4}^{\\text{th}}$ overtone of a closed organ pipe is same as that of ${3}^{\\text{rd}}$ overtone of an open pipe. The ratio of the length of the closed pipe to the length of the open pipe is :",
    [
      "8 : 9",
      "9 : 7",
      "9 : 8",
      "7 : 9"
    ],
    3,
    "NEET 2023 Manipur · Superposition And Reflection of Waves",
    "$$\\begin{aligned}&{\\mathrm{n}}_{\\text{oop}}=(2\\mathrm{M}+1{)}^{\\text{th}}\\text{Har.}=(2\\times 4+1)\\times\\frac{\\mathrm{V}}{4{\\ell}_{\\mathrm{c}}}=\\frac{9\\ \\mathrm{V}}{4{\\ell}_{\\mathrm{c}}} \\\\ &{\\mathrm{n}}_{\\text{oop}}=(\\mathrm{M}+1{)}^{\\text{th}}\\text{Har.}=(3+1)\\frac{\\mathrm{V}}{2{\\ell}_0}=\\frac{4\\ \\mathrm{V}}{2{\\ell}_0} \\\\ &\\text{now}\\frac{9\\ \\mathrm{V}}{4{\\ell}_{\\mathrm{c}}}=\\frac{4\\ \\mathrm{V}}{2{\\ell}_0} \\\\ &\\frac{{\\ell}_{\\mathrm{c}}}{{\\ell}_0}=\\frac{18}{16}=\\frac{9}{8}\\end{aligned}$$"
  ],
  [
    "The ratio of frequencies of fundamental harmonic produced by an open pipe to that of closed pipe having the same length is",
    [
      "$2:1$",
      "$1:3$",
      "$3:1$",
      "$1:2$"
    ],
    1,
    "NEET 2023 · Basic of Waves And Progressive Waves",
    "The fundamental frequency of an open pipe, n[[SUB:oop]], is given by V / (2L), where V is the speed of sound and L is the length of the pipe.\n\nFor a closed pipe of the same length, the fundamental frequency, n[[SUB:cop]], is V / (4L) since only half as many wavelengths fit into the same length due to the closed end.\n\nTherefore, the ratio of frequencies of an open pipe to a closed pipe is:\n\n$\\frac{{n}_{\\text{oop}}}{{n}_{\\text{cop}}}=\\frac{V/(2L)}{V/(4L)}=\\frac{4L}{2L}=2:1$\n\nThis shows that the fundamental frequency of an open pipe is twice that of a closed pipe of the same length."
  ],
  [
    "An organ pipe filled with a gas at 27${}^{\\circ}$C resonates at 400 Hz in its fundamental mode. If it is filled with the same gas at 90${}^{\\circ}$C, the resonance frequency at the same mode will be",
    [
      "512 Hz",
      "420 Hz",
      "440 Hz",
      "484 Hz"
    ],
    3,
    "NEET 2022 Phase 2 · Basic of Waves And Progressive Waves",
    "${f}_0=\\frac{v}{2L}=\\frac{\\sqrt{\\frac{\\gamma RT}{M}}}{2L}$\n\n$\\frac{{f}_{01}}{{f}_{02}}=\\sqrt{\\frac{{T}_1}{{T}_2}}=\\sqrt{\\frac{300}{363}}=\\frac{1}{1.1}$\n\n${f}_{{0}_2}=1.1{f}_{{0}_1}=1.1(400)$\n\n$=440$ Hz"
  ],
  [
    "If the initial tension on a stretched string is doubled, then the ratio of the initial and final speeds of a transverse wave along the string is",
    [
      "1 : 1",
      "$\\sqrt{2}$ : 1",
      "1 : $\\sqrt{2}$",
      "1 : 2"
    ],
    3,
    "NEET 2022 Phase 1 · Basic of Waves And Progressive Waves",
    "We know, velocity of transverse wave\n\n$v=\\sqrt{\\frac{T}{\\mu}}$\n\n$\\therefore$ ${v}_{i}=\\sqrt{\\frac{T}{\\mu}}$ and ${v}_{f}=\\sqrt{\\frac{2T}{\\mu}}$\n\n$\\therefore$ $\\frac{{v}_{i}}{{v}_{f}}=\\frac{1}{\\sqrt{2}}$"
  ],
  [
    "The length of the string of a musical instrument is 90 cm and has a fundamental frequency of 120 Hz. Where should it be pressed to produce fundamental frequency of 180 Hz?",
    [
      "80 cm",
      "75 cm",
      "60 cm",
      "45 cm"
    ],
    3,
    "NEET 2020 Phase 2 · Superposition And Reflection of Waves",
    "Fundamental frequency of a stretched string: $f=\\frac{1}{2l}\\sqrt{\\frac{T}{\\mu}}$; for the same string and tension, $f\\propto\\frac{1}{l}$.\n\n$\\frac{l'}{l}=\\frac{f}{f'}\\Rightarrow l'=90\\times\\frac{120}{180}=60\\ \\mathrm{cm}$.\n\nThe string must be pressed so that the vibrating length is 60 cm."
  ],
  [
    "In a guitar, two strings A and B made of same material are slightly out of tune and produce beats of frequency 6 Hz. When tension in B is slightly decreased, the beat frequency increases. If the frequency of A is 530 Hz, the original frequency of B will be :",
    [
      "524 Hz",
      "536 Hz",
      "537 Hz",
      "523 Hz"
    ],
    1,
    "NEET 2020 Phase 1 · Superposition And Reflection of Waves",
    "Difference of ${f}_{A}>{f}_{B}$\n\n${f}_{A}-{f}_{B}$\n= 6 Hz\n\n${f}_{A}$\n= 530 Hz\n\n${f}_{B}$ = 524 Hz (original)"
  ],
  [
    "A tuning fork with frequency 800 Hz produces resonance in a resonance column tube with upper end open and lower end closed by water surface. Successive resonance are observed at lengths 9.75 cm, 31.25 cm and 52.75 cm. The speed of sound in air is,",
    [
      "$172\\ \\mathrm{m}/\\mathrm{s}$",
      "$500\\ \\mathrm{m}/\\mathrm{s}$",
      "$156\\ \\mathrm{m}/\\mathrm{s}$",
      "$344\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    4,
    "NEET 2019 (Odisha) · Superposition And Reflection of Waves",
    "In a tube closed at one end, successive resonance lengths differ by $\\frac{\\lambda}{2}$ (the end correction cancels).\n\n$\\frac{\\lambda}{2}=31.25-9.75=52.75-31.25=21.5\\ \\mathrm{cm}$\n\n$\\lambda=43\\ \\mathrm{cm}=0.43\\ \\mathrm{m}$\n\n$v=f\\lambda=800\\times 0.43=344\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "A tuning fork is used to produce resonance in\na glass tube. The length of the air column in\nthis tube can be adjusted by a variable piston.\nAt room temperature of 27°C two successive\nresonances are produced at 20 cm and 73 cm\nof column length. If the frequency of the tuning\nfork is 320 Hz, the velocity of sound in air at\n27°C is",
    [
      "330 m s[[SUP:–1]]",
      "339 m s[[SUP:–1]]",
      "350 m s[[SUP:–1]]",
      "300 m s[[SUP:–1]]"
    ],
    2,
    "NEET 2018 · Superposition And Reflection of Waves",
    "Two successive resonances are produced\nat 20 cm and 73 cm of column length\n\n$\\therefore$ $\\frac{\\lambda}{2}$ = (73 - 20) $\\times$ 10[[SUP:-2]] m\n\n$\\Rightarrow$ $\\lambda$ = 2$\\times$ (73 - 20) $\\times$ 10[[SUP:-2]] m\n\nVelocity of sound, v = n$\\lambda$\n\n= 2 $\\times$ 320 $\\times$(73 - 20) $\\times$ 10[[SUP:-2]] m\n\n= 339 m/s"
  ],
  [
    "The fundamental frequency in an open organ\npipe is equal to the third harmonic of a closed\norgan pipe. If the length of the closed organ\npipe is 20 cm, the length of the open organ\npipe is",
    [
      "13.2 cm",
      "8 cm",
      "12.5 cm",
      "16 cm"
    ],
    1,
    "NEET 2018 · Basic of Waves And Progressive Waves",
    "For a closed pipe of length $l$, the third harmonic is\n\n$\\nu=\\frac{3v}{4l}$\n\nFor an open pipe of length $l'$, the fundamental frequency is\n\n$\\nu'=\\frac{v}{2l'}$\n\nEquating the two,\n\n$\\frac{v}{2l'}=\\frac{3v}{4l}\\Rightarrow l'=\\frac{2l}{3}=\\frac{2\\times 20}{3}=13.33\\ \\text{cm}$\n\nThis length, about 13.3 cm, appears in option (A) as 13.2 cm; options (B), (C) and (D) are far from it.\n\nHence, the correct option is (A)."
  ],
  [
    "The two nearest harmonics of a tube closed at one end and open at other end are 220 Hz and 260 Hz. What is the fundamental frequency of the system ?",
    [
      "20 Hz",
      "30 Hz",
      "40 Hz",
      "10 Hz"
    ],
    1,
    "NEET 2017 · Superposition And Reflection of Waves",
    "The difference of frequencies of closed pipe\n\n$\\frac{2v}{4l}=260-220=40Hz$\n\nSo, the fundamental frequency $f'=\\frac{v}{4l}=20Hz$"
  ],
  [
    "The second overtone of an open organ pipe has the same frequency as the first overtone of a closed pipe L metre long. The length of the open pipe will be",
    [
      "L",
      "2L",
      "$\\frac{L}{2}$",
      "4L"
    ],
    2,
    "NEET 2016 Phase 2 · Basic of Waves And Progressive Waves",
    "Second overtone of an open organ pipe\n\n(Third harmonic) $=3\\times v{}_0^{'}=3\\times\\frac{v}{2L'}$\n\nFirst overtone of a closed organ pipe\n\n(Third harmonic) $=3\\times{v}_0=3\\times\\frac{v}{4L}$\n\nAccording to question,\n\n$3v{}_0^{'}=3{v}_0\\Rightarrow 3\\times\\frac{v}{2L'}=3\\times\\frac{v}{4L}$\n\n$\\therefore$ L' = 2L"
  ],
  [
    "Three sound waves of equal amplitudes have frequencies (n $-$ 1), n, (n + 1). They superimpose to give beats. The number of beats produced per second will be",
    [
      "1",
      "4",
      "3",
      "2"
    ],
    4,
    "NEET 2016 Phase 2 · Superposition And Reflection of Waves",
    "(n – 1) and (n + 1) suppose to form frequency n\n\nn and n will be at resonance\n\nn – 1 and n produce 1 beat\n\nn + 1 and n produce 1 beat\n\n$\\therefore$ Number of beats formed are ‘2’"
  ],
  [
    "An air column, closed at one end open at the other, resonates with a tuning fork when the smallest length of the column is 50 cm. The next larger length of the column resonating with the same tuning fork is",
    [
      "150 cm",
      "200 cm",
      "66.7 cm",
      "100 cm"
    ],
    1,
    "NEET 2016 Phase 1 · Basic of Waves And Progressive Waves",
    "From figure,\n\n[[IMG:/assets/pyq-diagrams/physics/diag_b70894b73309.webp]]\n\nFirst harmonic is obtained at\n\n$l=\\frac{\\lambda}{4}=50cm$\n\nThird harmonic is obtained for resonance,\n\n$l'=\\frac{3\\lambda}{4}=3\\times 50=150cm$"
  ],
  [
    "A uniform rope of length L and mass m[[SUB:1]] hangs vertically from a rigid support. A block of mass m[[SUB:2]] is attached to the free end of the rope. A transverse pulse of wavelength $\\lambda$[[SUB:1]] is produced at the lower end of the rope. The wavelength of the pulse when it reaches the top of the rope is $\\lambda$[[SUB:2]]. The ratio $\\lambda$[[SUB:2]]/$\\lambda$[[SUB:1]] is",
    [
      "$\\sqrt{\\frac{{m}_2}{{m}_1}}$",
      "$\\sqrt{\\frac{{m}_1+{m}_2}{{m}_1}}$",
      "$\\sqrt{\\frac{{m}_1}{{m}_2}}$",
      "$\\sqrt{\\frac{{m}_1+{m}_2}{{m}_2}}$"
    ],
    4,
    "NEET 2016 Phase 1 · Superposition And Reflection of Waves",
    "[[IMG:/assets/pyq-diagrams/physics/diag_31962ffbc722.webp]]\n\nWavelength of pulse at the lower end\n\n${\\lambda}_1\\propto velocity({v}_1)=\\sqrt{\\frac{{T}_1}{\\mu}}$\n\nSimilarly, ${\\lambda}_1\\propto{v}_2$ $=\\sqrt{\\frac{{T}_2}{\\mu}}$\n\n$\\therefore$ $\\frac{{\\lambda}_2}{{\\lambda}_1}=\\sqrt{\\frac{{T}_2}{{T}_1}}=\\sqrt{\\frac{({m}_1+{m}_2)g}{{m}_2g}}$\n\n$=\\sqrt{\\frac{{m}_1+{m}_2}{{m}_2}}$"
  ],
  [
    "A string is stretched between fixed points separated by 75.0 cm. It is observed to have resonant frequencies of 420 Hz and 315 Hz. There are no other resonant frequencies between these two. The lowest resonant frequency for this string is",
    [
      "10.5 Hz",
      "105 Hz",
      "155 Hz",
      "205 Hz"
    ],
    2,
    "AIPMT 2015 · Basic of Waves And Progressive Waves",
    "In a stretched string all multiples of frequencies can be obtained i.e., if fundamental frequency is n then higher frequencies will be 2n, 3n, 4n ...\n\n[[IMG:/assets/pyq-diagrams/physics/diag_3f84ae455827.webp]]\n\nSo, the difference between any two successive frequencies will be 'n'\n\nAccording to question, n = 420 – 315 = 105Hz\n\nSo the lowest frequency of the string is 105 Hz."
  ],
  [
    "The fundamental frequency of a closed organ pipe of length 20 cm is equal to the second overtone of an organ pipe open at both the ends. The length of organ pipe open at both the ends is",
    [
      "120 cm",
      "140 cm",
      "80 cm",
      "100 cm"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Basic of Waves And Progressive Waves",
    "Fundamental frequency of closed organ pipe\n\n${V}_{c}=\\frac{V}{4{l}_{c}}$\n\nFundamental frequency of open organ pipe\n\n${V}_0=\\frac{V}{2{l}_0}$\n\nSecond overtone frequency of open organ pipe\n\n$=\\frac{3V}{2{l}_0}$\n\n$\\frac{V}{4{l}_{c}}=\\frac{3V}{2{l}_0}$\n\n$\\Rightarrow{l}_0=6{l}_{c}=6\\times 20=120$ cm"
  ],
  [
    "If n[[SUB:1]], n[[SUB:2]] and n[[SUB:3]] are the fundamental frequencies of three segments into which a string is divided, then the original fundamental frequency n of the string is given by",
    [
      "$\\frac{1}{n}=\\frac{1}{{n}_1}+\\frac{1}{{n}_2}+\\frac{1}{{n}_3}$",
      "$\\frac{1}{\\sqrt{n}}=\\frac{1}{\\sqrt{{n}_1}}+\\frac{1}{\\sqrt{{n}_2}}+\\frac{1}{\\sqrt{{n}_3}}$",
      "$\\sqrt{n}=\\sqrt{{n}_1}+\\sqrt{{n}_2}+\\sqrt{{n}_3}$",
      "n $=$ n[[SUB:1]] + n[[SUB:2]] + n[[SUB:3]]"
    ],
    1,
    "AIPMT 2014 · Basic of Waves And Progressive Waves",
    "[[IMG:/assets/pyq-diagrams/physics/diag_37b5b9f2b93d.webp]]\n\n$n=\\frac{1}{2l}\\sqrt{\\frac{T}{m}}$\n\n$\\Rightarrow n\\propto\\frac{1}{l}\\Rightarrow nl=constant,K$\n\n$\\therefore$ ${n}_1{l}_1=K,{n}_2{l}_2=K,{n}_3{l}_3=K$\n\nAlso, $l={l}_1+{l}_2+{l}_3$\n\n$\\Rightarrow\\frac{K}{n}=\\frac{K}{{n}_1}+\\frac{K}{{n}_2}+\\frac{K}{{n}_3}$\n\n$\\Rightarrow\\frac{1}{n}=\\frac{1}{{n}_1}+\\frac{1}{{n}_2}+\\frac{1}{{n}_3}$"
  ],
  [
    "The number of possible natural oscillations of air column in a pipe closed at one end length 85 cm whose frequencies lie below 1250 Hz are (Velocity of sound = 340 m s[[SUP:$-$1]])",
    [
      "4",
      "5",
      "7",
      "6"
    ],
    4,
    "AIPMT 2014 · Basic of Waves And Progressive Waves",
    "Fundamental frequency of the closed organ pipe is\n\n$\\upsilon=\\frac{v}{4L}$\n\nHere, v = 340 m s[[SUP:–1]], L = 85 cm = 0.85 m\n\n$\\therefore$ $\\upsilon=\\frac{340m{s}^{-1}}{4\\times 0.85m}=100Hz$\n\nThe natural frequencies of the closed organ pipe will be\n\n${\\upsilon}_{n}=(2n-1)\\upsilon=\\upsilon,3\\upsilon,5\\upsilon,7\\upsilon,9\\upsilon,11\\upsilon....$\n\n= 100 Hz, 300 Hz, 500 Hz, 700 Hz, 900 Hz, 1100 Hz, 1300 Hz,... and so on\n\nThus, the natural frequencies lies below the 1250 Hz is 6."
  ],
  [
    "The length of the wire between two ends of a sonometer is 100 cm. What should be the positions of two bridges below the wire so that the three segments of the wire have their fundamental frequencies in the ratio 1 : 3 : 5.",
    [
      "$\\frac{1500}{23}cm,\\frac{500}{23}cm$",
      "$\\frac{1500}{23}cm,$ $\\frac{300}{23}cm$",
      "$\\frac{300}{23}cm,\\frac{1500}{23}cm$",
      "$\\frac{1500}{23}cm,\\frac{2000}{23}cm$"
    ],
    4,
    "NEET 2013 (Karnataka) · Basic of Waves And Progressive Waves",
    "From formula, $f=\\frac{1}{x}\\sqrt{\\frac{T}{m}}$\n\n$\\Rightarrow\\frac{1}{f}\\propto l$\n\n$\\therefore{l}_1:{l}_2:{l}_3=\\frac{1}{{f}_1}:\\frac{1}{{f}_2}:\\frac{1}{{f}_3}$\n\n= f[[SUB:2]]f[[SUB:3]] : f[[SUB:1]]f[[SUB:3]] : f[[SUB:1]]f[[SUB:2]]\n[Given: f[[SUB:1]] : f[[SUB:2]] : f[[SUB:3]] = 1 : 3 : 5]\n\n= 15 : 5 : 3\n\nTherefore the positions of two bridges below the wire are\n\n$\\frac{15\\times 100}{15+5+3}cm$ and $\\frac{15\\times 100+5\\times 100}{15+5+3}cm$\n\n$\\Rightarrow\\frac{1500}{23}cm,\\frac{2000}{23}cm$"
  ],
  [
    "If we study the vibration of a pipe open at both ends. then the following statement is not true.",
    [
      "All harmonics of the fundamental frequency will be generated.",
      "Pressure change will be maximum at both ends.",
      "Open end will be antinode.",
      "Odd harmonics of the fundamental frequency will be generated."
    ],
    2,
    "NEET 2013 · Superposition And Reflection of Waves",
    "Pressure change will be minimum at both ends."
  ],
  [
    "A wave travelling in the + ve x-direction having displacement along y-direction as 1 m, wavelength 2$\\pi$ m and frequency of $\\frac{1}{\\pi}$ Hz is represented by",
    [
      "y = sin(10$\\pi$x $-$ 20$\\pi$t)",
      "y = sin(2$\\pi$x + 2$\\pi$t)",
      "y = sin(x $-$ 2t)",
      "y $=$ sin(2$\\pi$x $-$ 2$\\pi$t)"
    ],
    3,
    "NEET 2013 · Basic of Waves And Progressive Waves",
    "The standard equation of a wave travelling along +ve x-direction is given by\n\n$\\mathrm{y}=\\mathrm{Asin}(\\mathrm{kx}-\\omega\\mathrm{t})$\n\nwhere A = Amplitude of the wave\nk = angular wave number\n$\\omega$ = angular frequency of the wave\n\nGiven: A = 1 m, $\\lambda=2\\pi m,\\upsilon=\\frac{1}{\\pi}Hz$\n\nAs $k=\\frac{2\\pi}{\\lambda}=\\frac{2\\pi}{2\\pi}=1$\n\n$\\omega=2\\pi\\upsilon=2\\pi\\times\\frac{1}{\\pi}=2$\n\n$\\therefore$ The equation of the given wave is\n\ny = 1 sin (1x – 2t) = sin(x – 2t)"
  ],
  [
    "A source of unknown frequency gives 4 beats/s when sounded with a source of known frequency 250 Hz. The second harmonic of the source of unknown frequency gives five beats per second, when sounded with a source of frequency 513 Hz. The unknown frequency is",
    [
      "240 Hz",
      "260 Hz",
      "254 Hz",
      "246 Hz"
    ],
    3,
    "NEET 2013 · Superposition And Reflection of Waves",
    "Let $\\upsilon$ be frequency of the unknown source. As it gives 4 beats per second when sounded with a source of frequency 250 Hz,\n\n$\\therefore\\upsilon=250\\pm 4=246Hzor254Hz$\n\nSecond harmonic of this unknown source = 492 Hz or 508 Hz which gives 5 beats per second, when sounded with a source of frequency 513 Hz.\n\nTherefore unknown frequency, $\\upsilon$ = 254 Hz."
  ],
  [
    "The equation of a simple harmonic wave is given by\n\ny = 3 sin$\\frac{\\pi}{2}$(50t $-$ x),\n\nwhere x and y are in metres and t is in seconds. The ratio of maximum particle velocity to the wave velocity is",
    [
      "2$\\pi$",
      "$\\frac{3}{2}\\pi$",
      "$3\\pi$",
      "$\\frac{2}{3}\\pi$"
    ],
    2,
    "AIPMT 2012 Mains · Basic of Waves And Progressive Waves",
    "$y=3\\sin\\frac{\\pi}{2}(50t-x)$\n\n$y=3\\sin(25\\pi t-\\frac{\\pi}{2}x)$ on comparing with the standard wave equation\n\n$y=a\\sin(\\omega t-kx)$\n\nWave velocity $v=\\frac{\\omega}{k}=\\frac{25\\pi}{\\pi/2}=50m/\\sec$\n\nThe velocity of particle\n\n${v}_{p}=\\frac{\\partial y}{\\partial t}=75\\pi\\cos(25\\pi t-\\frac{\\pi}{2}x)$\n\n${v}_{{p}_{\\max}}=75\\pi$\n\nthen $\\frac{{v}_{p\\max}}{v}=\\frac{75\\pi}{50}=\\frac{3\\pi}{2}$"
  ],
  [
    "When a string is divided into three segments of length $l$[[SUB:1]], $l$[[SUB:2]] and $l$[[SUB:3]] the fundamental frequencies of these three segments are ${\\upsilon}_1,{\\upsilon}_2$ and ${\\upsilon}_3$ respectively. The original fundamental frequency ($v$) of the string is",
    [
      "$\\sqrt{v}=\\sqrt{{v}_1}+\\sqrt{{v}_2}+\\sqrt{{v}_3}$",
      "$v={v}_1+{v}_2+{v}_3$",
      "$\\frac{1}{v}=\\frac{1}{{v}_1}+\\frac{1}{{v}_2}+\\frac{1}{{v}_3}$",
      "$\\frac{1}{\\sqrt{v}}=\\frac{1}{\\sqrt{{v}_1}}+\\frac{1}{\\sqrt{{v}_2}}+\\frac{1}{\\sqrt{{v}_3}}$"
    ],
    3,
    "AIPMT 2012 Prelims · Basic of Waves And Progressive Waves",
    "Let $l$ be the length of the string. Fundamental frequency is given by\n\n$\\upsilon=\\frac{1}{2l}\\sqrt{\\frac{T}{\\mu}}$\n\n$\\Rightarrow v\\propto\\frac{1}{l}$  ($\\because$ T and $\\mu$ are constants)\n\nHere, ${l}_1=\\frac{k}{{\\upsilon}_1},{l}_2=\\frac{k}{{\\upsilon}_2},{l}_3=\\frac{k}{{\\upsilon}_3}$ and $l=\\frac{k}{\\upsilon}$\n\nBut $l={l}_1+{l}_2+{l}_3$\n\n$\\frac{1}{\\upsilon}=\\frac{1}{{\\upsilon}_1}+\\frac{1}{{\\upsilon}_2}+\\frac{1}{{\\upsilon}_3}$"
  ],
  [
    "Two sources of sound placed close to each other, are emitting progressive waves given by\n\ny[[SUB:1]] = 4sin600$\\pi$t and y[[SUB:2]] = 5sin608$\\pi$t\n\nAn observer located near these two sources of sound will hear",
    [
      "4 beats per second with intensity ratio 25 : 16 between waxing and waning.",
      "8 beats per second with intensity ratio 25 : 16 between waxing and waning.",
      "8 beats per second with intensity ratio 81 : 1 between waxing and waning.",
      "4 beats per second with intensity ratio 81 : 1 between waxing and waning."
    ],
    4,
    "AIPMT 2012 Prelims · Superposition And Reflection of Waves",
    "$2\\pi{f}_1=600\\pi$\n\n${f}_1=300$   ...(i)\n\n$2\\pi{f}_2=608\\pi$\n\n${f}_2=304$   ...(ii)\n\n$|{f}_1-{f}_2|=4beats$\n\n$\\frac{{I}_{\\max}}{{I}_{\\min}}=\\frac{{({A}_1+{A}_2)}^2}{{({A}_1-{A}_2)}^2}=\\frac{{(5+4)}^2}{{(5-4)}^2}=\\frac{81}{1}$\n\nwhere A[[SUB:1]], A[[SUB:2]] are amplitudes of given two sound wave."
  ],
  [
    "Two identical piano wires, kept under the same tension T have a fundamental frequency of 600 Hz. The fractional increase in the tension of one of the wires which will lead to occurrence of 6 beats/s when both the wires oscillate together would be",
    [
      "0.01",
      "0.02",
      "0.03",
      "0.04"
    ],
    2,
    "AIPMT 2011 Mains · Superposition And Reflection of Waves",
    "As $\\upsilon=\\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}$\n\n$\\therefore\\frac{\\Delta\\upsilon}{\\upsilon}=\\frac{1}{2}\\frac{\\Delta T}{T}$\n\n$\\frac{\\Delta T}{T}=2\\frac{\\Delta\\upsilon}{\\upsilon}=2\\times\\frac{6}{600}=0.02$"
  ],
  [
    "Two waves are represented by the equations\n\ny[[SUB:1]] = $a$sin($\\omega$t + kx + 0.57) m and\n\ny[[SUB:2]] = acos($\\omega$t + kx) m, where x is in meter and t $in$ sec. The phase difference between them is",
    [
      "1.0 radian",
      "1.25 radian",
      "1.57 radian",
      "0.57 radian"
    ],
    1,
    "AIPMT 2011 Prelims · Superposition And Reflection of Waves",
    "Here, y[[SUB:1]] = a sin ($\\omega$t + kx + 0.57)\n\nand y[[SUB:2]] = a cos ($\\omega$t + kx)\n\n$=a\\sin[\\frac{\\pi}{2}+(\\omega t+kx)]$\n\nPhase difference, $\\Delta\\phi={\\phi}_2-{\\phi}_1$\n\n$=\\frac{\\pi}{2}-0.57$\n\n$=\\frac{3.14}{2}-0.57$\n\n= 1.57 – 0.57 = 1 radian"
  ],
  [
    "Sound waves travel at 350 m/s through a warm air and at 3500 m/s through brass. The wavelength of a 700 Hz acoustic wave as it enters brass from warm air",
    [
      "decrease by a factor 10",
      "increase by a factor 20",
      "increase by a factor 10",
      "decrease by a factor 20"
    ],
    3,
    "AIPMT 2011 Prelims · Basic of Waves And Progressive Waves",
    "We have, v = n$\\lambda$\n\n$\\Rightarrow v\\propto\\lambda$ (as n remains constant)\n\nThus, as v increases 10 times, $\\lambda$ also increases 10 times."
  ],
  [
    "A transverse wave is represented by\n\ny = Asin($\\omega$t $-$ kx). For what value of the wavelength is the wave velocity equal to the maximum particle velocity ?",
    [
      "$\\pi A/2$",
      "$\\pi A$",
      "2$\\pi A$",
      "$A$"
    ],
    3,
    "AIPMT 2010 Prelims · Basic of Waves And Progressive Waves",
    "y = A sin ($\\omega$t–kx)\n\nParticle velocity,\n\n${v}_{p}=\\frac{dy}{dt}=A\\omega\\cos(\\omega t-kx)$\n\n$\\therefore{v}_{p\\max}=A\\omega$\n\nwave velocity = $\\frac{\\omega}{k}$\n\n$\\therefore$ $A\\omega=\\frac{\\omega}{k}$\n\ni.e, $A=\\frac{1}{k}$ But $k=\\frac{2\\pi}{\\lambda}$\n\n$\\therefore\\lambda=2\\pi A$"
  ],
  [
    "A tuning fork of frequency 512 Hz makes 4 beats per second with the vibrating string of a piano. The beat frequency decreases to 2 beats per sec when the tension in the piano string is slightly increased. The frequency of the piano string before increasing the tension was",
    [
      "510 Hz",
      "514 Hz",
      "516 Hz",
      "508 Hz"
    ],
    4,
    "AIPMT 2010 Prelims · Superposition And Reflection of Waves",
    "Let the frequencies of tuning fork and piano string be ${\\upsilon}_1$ and ${\\upsilon}_2$ respectively.\n\n$\\therefore$ ${\\upsilon}_2={\\upsilon}_1\\pm 4=512Hz\\pm 4$\n\n= 516 Hz or 508 Hz\n\n[[IMG:/assets/pyq-diagrams/physics/diag_b778b9e9e6e0.webp]]\n\nIncrease in the tension of a piano string increases its frequency.\n\nIf ${\\upsilon}_2$ = 516 Hz, further increase in ${\\upsilon}_2$, resulted in an increase in the beat frequency. But this is not given in the question.\n\nIf ${\\upsilon}_2$ = 508 Hz, further increase in ${\\upsilon}_2$ resulted in decrease in the beat frequency. This is given in the question. When the beat frequency decreases to 2 beats per second. Therefore, the frequency of the piano string before increasing the tension was 508 Hz."
  ],
  [
    "Each of the two strings of length 51.6 cm and 49.1 cm are tensioned separately by 20 N force. Mass per unit length of both the strings is same and equal to 1 g/m. When both the strings vibrate simultaneously the number of beats is",
    [
      "7",
      "8",
      "3",
      "5"
    ],
    1,
    "AIPMT 2009 · Superposition And Reflection of Waves",
    "${l}_1$ = 0.516 m, ${l}_2$ = 0.491 m, T = 20 N.\n\nMass per unit length, $\\mu$ = 0.001 kg/m.\n\nFrequency, $\\upsilon=\\frac{1}{2l}\\sqrt{\\frac{T}{\\mu}}$\n\n${\\upsilon}_1=\\frac{1}{2\\times 0.516}\\sqrt{\\frac{20}{0.001}}$\n\n${\\upsilon}_2=\\frac{1}{2\\times 0.491}\\sqrt{\\frac{20}{0.001}}$\n\n$\\therefore$ Number of beats = ${\\upsilon}_1-{\\upsilon}_2=7$."
  ],
  [
    "A wave in a string has an amplitude of 2 cm. The wave travels in the +ve direction of x axis with a speed of 128 m/s. and it is noted that 5 complete waves fit in 4m length of the string. The equation describing the wave is",
    [
      "y = (0.02) m sin (15.7 x $-$ 2010t)",
      "y = (0.02) m sin (15.7 x + 2010t)",
      "y = (0.02) m sin (7.85 x $-$ 1005t)",
      "y = (0.02) m sin (7.85 x + 1005t)"
    ],
    3,
    "AIPMT 2009 · Basic of Waves And Progressive Waves",
    "As $A=2cm,\\frac{\\omega}{k}=128m{s}^{-1}$,\n\n$5\\lambda=4$, $\\lambda=\\frac{4}{5}m$\n\ny = A sin (kx – $\\omega$t)\n\n$k=\\frac{2\\pi}{\\lambda}=\\frac{2\\pi\\times 5}{4}=\\frac{31.4}{4}=7.85$\n\n$\\therefore$ $\\omega$ = 128 × 7.85 = 1005\n\nso y = 0.02 m sin (7.85x – 1005 t)"
  ],
  [
    "Two periodic waves of intensities $I$[[SUB:1]] and $I$[[SUB:2]] pass through a region at the same time in the same direction. The sum of the maximum and minimum intensities is",
    [
      "${(\\sqrt{{I}_1}-\\sqrt{{I}_2})}^2$",
      "$2({I}_1+{I}_2)$",
      "${I}_1+{I}_2$",
      "${(\\sqrt{{I}_1}+\\sqrt{{I}_2})}^2$"
    ],
    2,
    "AIPMT 2008 · Superposition And Reflection of Waves",
    "Other factors such as $\\omega$ and v remaining\nthe same, I = A[[SUP:2]] constant K, or A = $\\sqrt{\\frac{I}{K}}$\n\nOn superposition\n\n${A}_{\\max}={A}_1+{A}_2$ and ${A}_{\\min}={A}_1-{A}_2$\n\n$\\therefore{A}_{\\max}^2={A}_1^2+{A}_2^2+2{A}_1{A}_2$\n\n$\\Rightarrow\\frac{{I}_{\\max}}{K}=\\frac{{I}_1}{K}+\\frac{{I}_2}{K}+\\frac{2\\sqrt{{I}_1{I}_2}}{K}$\n\n${A}_{\\min}^2={A}_1^2+{A}_2^2-2{A}_1{A}_2$\n\n$\\Rightarrow\\frac{{I}_{\\min}}{K}=\\frac{{I}_1}{K}+\\frac{{I}_2}{K}-\\frac{2\\sqrt{{I}_1{I}_2}}{K}$\n\n$\\therefore{I}_{\\max}+{I}_{\\min}=2{I}_1+2{I}_2$"
  ],
  [
    "The wave described by y = 0.25 sin(10$\\pi$x $-$ 2$\\pi$t), where x and y are in metres and t in seconds, is a wave travelling along the",
    [
      "+ve x direction with frequency 1 Hz and wavelength $\\lambda$ = 0.2 m.",
      "$-$ve x direction with amplitude 0.25 m and wavelength $\\lambda$ = 0.2 m.",
      "$-$ve x direction with frequency 1 Hz.",
      "+ve x direction with frequency $\\pi$ Hz and wavelength $\\lambda$ = 0.2 m."
    ],
    1,
    "AIPMT 2008 · Basic of Waves And Progressive Waves",
    "y = 0.25sin(10$\\pi$x – 2$\\pi$t)\n\n${y}_{\\max}=0.25$\n\n$k=\\frac{2\\pi}{\\lambda}=10\\pi\\Rightarrow\\lambda=0.2m$\n\n$\\omega=2\\pi f=2\\pi\\Rightarrow f=1Hz$\n\nThe sign is negative inside the bracket. Therefore this wave travels in the positive x-direction."
  ],
  [
    "Two points are located at a distance of 10 m and 15 m from the source of oscillation. The period of oscillation is 0.05 sec and the velocity of the wave is 300 m/s. What is the phase difference between the oscillations of two points?",
    [
      "$\\pi$",
      "$\\pi/6$",
      "$\\pi/3$",
      "$2\\pi/3$"
    ],
    4,
    "AIPMT 2008 · Basic of Waves And Progressive Waves",
    "Given $T=0.05\\ \\mathrm{s}$ and $v=300\\ \\mathrm{m}{\\mathrm{s}}^{-1}$.\n\nWavelength $\\lambda=vT=300\\times 0.05=15\\ \\mathrm{m}$.\n\nPath difference between the two points $\\Delta x=15-10=5\\ \\mathrm{m}$.\n\nPhase difference $\\Delta\\phi=\\frac{2\\pi}{\\lambda}\\Delta x=\\frac{2\\pi}{15}\\times 5=\\frac{2\\pi}{3}$."
  ],
  [
    "Two sound waves with wavelengths 5.0 m and 5.5. m respectively, each propagate in a gas with velocity 330 m/s. We expect the following number of beats per second.",
    [
      "6",
      "12",
      "0",
      "1"
    ],
    1,
    "AIPMT 2006 · Superposition And Reflection of Waves",
    "Frequencies of sound waves are\n\n$\\frac{330}{5}$ & $\\frac{330}{5.5}$\n\ni.e., 66 Hz and 60 Hz\n\nFrequencies of beat = 66 – 60 = 6 per second"
  ],
  [
    "The time of reverberation of a room A is one second. What will be the time (in seconds of reverberation of a room, having all the dimensions double of those of room A ?",
    [
      "1",
      "2",
      "4",
      "1/2"
    ],
    2,
    "AIPMT 2006 · Superposition And Reflection of Waves",
    "Reverberation time is defined as the time during which the intensity of sound in the auditorium becomes one millionth of the initial intensity.\n\nSabine has shown that standard reverberation time for an auditorium is given by the formula\n\n${T}_{R}=K\\frac{V}{\\alpha S}$\n\nHere, V is volume of the auditorium, S is the surface area.\n\n$\\therefore{T}_{R}=\\frac{K.V}{\\alpha S}=1$ (given)\n\n$\\Rightarrow{T}_{R}=\\frac{K.{l}^3}{6\\alpha{l}^2}=\\frac{K}{6\\alpha}l$ ${T}_{R}=\\frac{K.{l}^3}{6\\alpha{l}^2}=\\frac{K}{6\\alpha}l$\n\n(Assuming auditorium to be cubic in shape)\n\n$\\therefore{T}_{R}\\propto l$\n\nIf dimension is doubled, reverberation time t will be doubled.\n\nSo, New T[[SUB:R]] = 2 sec."
  ],
  [
    "A transverse wave propagating along x-axis is represented by y(x, t) = 8.0 sin (0.5 $\\pi$x $-$ 4$\\pi$t $-$ $\\pi$/4) where x is in metres and t is in seconds. The speed of the wave is",
    [
      "8 m/s",
      "4$\\pi$ m/s",
      "0.5$\\pi$ m/s",
      "$\\pi$/4 m/s."
    ],
    1,
    "AIPMT 2006 · Basic of Waves And Progressive Waves",
    "$y(x,t)=8.0\\sin(0.5\\pi x-4\\pi t-\\frac{\\pi}{4})$\n\nCompare with a standard wave equation,\n\n$y=a\\sin(\\frac{2\\pi x}{\\lambda}-\\frac{2\\pi t}{T}+\\phi)$\n\nwe get $\\frac{2\\pi}{\\lambda}=0.5\\pi\\Rightarrow\\lambda=\\frac{2\\pi}{0.5\\pi}=4m$\n\n$\\frac{2\\pi}{T}=4\\pi\\Rightarrow T=\\frac{2\\pi}{4\\pi}=\\frac{1}{2}\\sec$\n\n$\\upsilon=1/T=2Hz$.\n\nWave velocity, $v=\\lambda\\upsilon=4\\times 2=8$ m/sec."
  ],
  [
    "Which one of the following statements is true ?",
    [
      "both light and sound waves can travel in vacuum",
      "both light and sound waves in air are transverse",
      "The sound waves in air are longitudinal while the light waves are transverse",
      "both light and sound waves in air are longitudinal"
    ],
    3,
    "AIPMT 2006 · Basic of Waves And Progressive Waves",
    "Light waves are electromagnetic waves. Light waves are transverse in nature and do not require a medium to travel, hence they can travel in vacuum. Sound waves are longitudinal waves and require a medium to travel. They do not travel in vacuum."
  ],
  [
    "Two vibrating tuning forks produce progressive waves given by ${y}_1=4\\sin 500\\pi t$ and ${y}_2=2\\sin 506\\pi t$. Number of beats produced per minute is",
    [
      "360",
      "180",
      "120",
      "30"
    ],
    2,
    "AIPMT 2005 · Superposition And Reflection of Waves",
    "Compare each wave with $y=a\\sin 2\\pi ft$.\n\n$2\\pi{f}_1=500\\pi\\Rightarrow{f}_1=250\\ \\mathrm{Hz}$; $2\\pi{f}_2=506\\pi\\Rightarrow{f}_2=253\\ \\mathrm{Hz}$.\n\nBeat frequency $={f}_2-{f}_1=3$ beats per second.\n\nBeats per minute $=3\\times 60=180$"
  ],
  [
    "A point source emits sound equally in all directions in a non-absorbing medium. Two points P and Q are at distances of 2 m and 3 m respectively from the source. The ratio of the intensities of the waves at P and Q is",
    [
      "3 : 2",
      "2 : 3",
      "9 : 4",
      "4 : 9"
    ],
    3,
    "AIPMT 2005 · Basic of Waves And Progressive Waves",
    "d[[SUB:1]] = 2 m, d[[SUB:2]] = 3 m\n\n$Intensity\\propto\\frac{1}{{(distance)}^2}$\n\n${I}_1\\propto\\frac{1}{{2}^2}$ and ${I}_2\\propto\\frac{1}{{3}^2}$\n\n$\\therefore\\frac{{I}_1}{{I}_2}=\\frac{9}{4}$"
  ],
  [
    "The phase difference between two waves. represented by\n\ny[[SUB:1]] = 10[[SUP:$-$6]] sin[100t + (x/50) + 0.5] m\n\ny[[SUB:2]] = 10[[SUP:$-$6]] cos[100t + (x/50)] m,\n\nwhere x is expressed in metres and t is exressed in secondss, is approximately.",
    [
      "1.07 radians",
      "2.07 radians",
      "0.5 radians",
      "1.5 radians"
    ],
    1,
    "AIPMT 2004 · Superposition And Reflection of Waves",
    "y[[SUB:1]] = 10[[SUP:–6]]sin[100t + (x/50) + 0.5]\n\ny[[SUB:2]] = 10[[SUP:–6]]cos[100t + (x/50)]\n\n[using cosx = sin(x + $\\pi$/2)]\n\n= 10[[SUP:–6]]sin[100t + (x/50) + $\\pi$/2]\n\n= 10[[SUP:–6]]sin[100t + (x/50) + 1.57]\n\nThe phase difference = 1.57 – 0.5 = 1.07\n\n[or using sinx = cos($\\pi$/2 – x). We get the same result.]"
  ],
  [
    "A wave travelling in positive X-direction with a $=$ 0.2 m, velocity = 360 ms[[SUP:$-$1]] and $\\lambda$ $=$ 60 m, then correct expression for the wave is",
    [
      "$y=0.2\\sin[2\\pi(6t+\\frac{x}{60})]$",
      "$y=0.2\\sin[\\pi(6t+\\frac{x}{60})]$",
      "$y=0.2\\sin[2\\pi(6t-\\frac{x}{60})]$",
      "$y=0.2\\sin[\\pi(6t-\\frac{x}{60})]$"
    ],
    3,
    "AIPMT 2002 · Basic of Waves And Progressive Waves",
    "The equation of progressive wave travelling in positive x-direction is given by\n\n$y=a\\sin\\frac{2\\pi}{\\lambda}(vt-x)$\n\nHere a = 0.2 m, v = 360 m/sec, $\\lambda$ = 60 m\n\n$\\therefore y=0.2\\sin\\frac{2\\pi}{60}(360t-x)$\n\n$=0.2sin[2\\pi(6t-\\frac{x}{60})]$"
  ],
  [
    "The equation of a wave is represented by\n\ny $=$ 10[[SUP:$-$4]] sin(100t $-$ $\\frac{x}{10}$) m. then the velocity of wave will be",
    [
      "100 m/s",
      "4 m/s",
      "1000 m/s",
      "10 m/s"
    ],
    3,
    "AIPMT 2001 · Basic of Waves And Progressive Waves",
    "Comparing the given equation with general equation,\n$y=a\\sin 2\\pi(\\frac{t}{T}-\\frac{x}{\\lambda})$, we get\n\n$T=\\frac{2\\pi}{100}$ and $\\lambda=20\\pi$\n\n$\\therefore v=\\upsilon\\lambda=\\frac{100}{2\\pi}\\times 20\\pi=1000m/s$"
  ],
  [
    "Two waves having equation x[[SUB:1]] = $a$sin($\\omega$t $-$ kx + $\\phi$[[SUB:1]]), x[[SUB:2]] = asin($\\omega$t $-$kx + $\\phi$[[SUB:2]]). If in the resultant wave the frequency and amplitude remain equal to amplitude of superimposing waves, the phase difference between them is",
    [
      "$\\frac{\\pi}{6}$",
      "$\\frac{2\\pi}{3}$",
      "$\\frac{\\pi}{4}$",
      "$\\frac{\\pi}{3}$"
    ],
    2,
    "AIPMT 2001 · Superposition And Reflection of Waves",
    "Resultant amplitude = 2a (1 + cos$\\phi$) = a\n\n$\\therefore$ $(1+\\cos\\phi)=1/2;$\n\n$cos\\phi=-\\frac{1}{2};\\phi=\\frac{2\\pi}{3}$"
  ],
  [
    "If the tension and diameter of a sonometer wire of fundamental frequency n is doubled and density is halved then its fundamental frequency will become",
    [
      "$\\frac{\\pi}{4}$",
      "$\\sqrt{2}n$",
      "n",
      "$\\frac{n}{\\sqrt{2}}$"
    ],
    3,
    "AIPMT 2001 · Basic of Waves And Progressive Waves",
    "$n=\\frac{1}{2l}\\sqrt{\\frac{T}{\\pi{r}^2\\rho}}$\n\n${\\rho}_1^{'}=\\frac{\\rho}{2};T'=2T$\n\nD' = 2D or r' = 2r\n\n$n'=\\frac{1}{2l}\\sqrt{\\frac{2T}{\\pi{(2r)}^2\\frac{\\rho}{2}}}$\n\nAfter solving, $n'=\\frac{1}{2l}\\sqrt{\\frac{2T}{\\pi{r}^2l}}=n$"
  ],
  [
    "The equations of two waves acting in perpendicular directions are given as\n\nx = $a$cos($\\omega$t +$\\delta$) and y = $a$cos($\\omega$t + $\\alpha$), where $\\delta$ = $\\alpha$ + $\\frac{\\pi}{2}$, the resultant wave represents",
    [
      "a parabola",
      "a circle",
      "an ellipse",
      "a straight line"
    ],
    2,
    "AIPMT 2000 · Superposition And Reflection of Waves",
    "Given : x = acos($\\omega$t + $\\delta$)\n\nand y = acos($\\omega$t + $\\alpha$)     ...(i)\n\nwhere, $\\delta=\\alpha+\\pi/2$\n\n$\\therefore\\mathrm{x}=\\mathrm{acos}(\\omega\\mathrm{t}+\\alpha+\\pi/2)$\n\n= –asin($\\omega$t + $\\alpha$) ...(ii)\n\nGiven the two waves are acting in perpendicular direction with the same frequency and phase difference $\\pi$/2.\n\nFrom equations (i) and (ii),\nx[[SUP:2]] + y[[SUP:2]] = a[[SUP:2]]\nwhich represents the equation of a circle."
  ],
  [
    "A string is cut into three parts, having fundamental frequencies n[[SUB:1]], n[[SUB:2]], n[[SUB:3]] respectively. Then original fundamental frequency n related by the expression as",
    [
      "$\\frac{1}{n}=\\frac{1}{{n}_1}+\\frac{1}{{n}_2}+\\frac{1}{{n}_3}$",
      "$n={n}_1\\times{n}_2\\times{n}_3$",
      "n $=$ n[[SUB:1]] + n[[SUB:2]] + n[[SUB:3]]",
      "$n=\\frac{{n}_1+{n}_2+{n}_3}{3}$"
    ],
    1,
    "AIPMT 2000 · Basic of Waves And Progressive Waves",
    "As $n\\propto(1/l)$\n\n$l={l}_1+{l}_2+{l}_3$\n\n$\\therefore\\frac{1}{n}=\\frac{1}{{n}_1}+\\frac{1}{{n}_2}+\\frac{1}{{n}_3}$"
  ],
  [
    "Two waves of wavelength $50\\ \\mathrm{cm}$ and $51\\ \\mathrm{cm}$ produce $12$ beats/s. The speed of sound is",
    [
      "$306\\ \\mathrm{m}/\\mathrm{s}$",
      "$331\\ \\mathrm{m}/\\mathrm{s}$",
      "$340\\ \\mathrm{m}/\\mathrm{s}$",
      "$360\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1999 · Superposition And Reflection of Waves",
    "Beat frequency $={f}_1-{f}_2=\\frac{v}{{\\lambda}_1}-\\frac{v}{{\\lambda}_2}$, with ${\\lambda}_1=0.50\\ \\mathrm{m}$, ${\\lambda}_2=0.51\\ \\mathrm{m}$.\n\n$v(\\frac{1}{0.50}-\\frac{1}{0.51})=12\\Rightarrow v\\times\\frac{0.01}{0.50\\times 0.51}=12$\n\n$v=\\frac{12\\times 0.255}{0.01}=306\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "A transverse wave is represented by the equation\n\n$y={y}_0\\sin\\frac{2\\pi}{\\lambda}(vt-x)$\n\nFor what value of $\\lambda$ is the maximum particle velocity equal to two times the wave velocity?",
    [
      "$\\lambda=2\\pi{y}_0$",
      "$\\lambda=\\frac{\\pi{y}_0}{3}$",
      "$\\lambda=\\frac{\\pi{y}_0}{2}$",
      "$\\lambda=\\pi{y}_0$"
    ],
    4,
    "AIPMT 1998 · Basic of Waves And Progressive Waves",
    "Particle velocity: $\\frac{\\partial y}{\\partial t}={y}_0\\frac{2\\pi v}{\\lambda}\\cos\\frac{2\\pi}{\\lambda}(vt-x)$, so its maximum is $\\frac{2\\pi v{y}_0}{\\lambda}$.\n\nCondition: $\\frac{2\\pi v{y}_0}{\\lambda}=2v$\n\n$\\lambda=\\pi{y}_0$"
  ],
  [
    "In a sinusoidal wave, the time required for a particular point, to move from maximum displacement to zero displacement is $0.170\\ \\mathrm{s}$. The frequency of the wave is",
    [
      "$1.47\\ \\mathrm{Hz}$",
      "$0.36\\ \\mathrm{Hz}$",
      "$0.73\\ \\mathrm{Hz}$",
      "$2.94\\ \\mathrm{Hz}$"
    ],
    1,
    "AIPMT 1998 · Basic of Waves And Progressive Waves",
    "Going from maximum displacement to zero displacement takes one quarter of the period: $\\frac{T}{4}=0.170\\ \\mathrm{s}$.\n\n$T=4\\times 0.170=0.68\\ \\mathrm{s}$\n\n$f=\\frac{1}{T}=\\frac{1}{0.68}\\approx 1.47\\ \\mathrm{Hz}$"
  ],
  [
    "A standing wave having 3 nodes and 2 antinodes is formed between two atoms having a distance $1.21\\ \\text{Å}$ between them. The wavelength of the standing wave is",
    [
      "$1.21\\ \\text{Å}$",
      "$1.42\\ \\text{Å}$",
      "$6.05\\ \\text{Å}$",
      "$3.63\\ \\text{Å}$"
    ],
    1,
    "AIPMT 1998 · Superposition And Reflection of Waves",
    "3 nodes and 2 antinodes form the pattern N A N A N, i.e. two loops, with nodes at the two atoms.\n\nEach loop is $\\frac{\\lambda}{2}$ long, so the distance between the atoms is $2\\times\\frac{\\lambda}{2}=\\lambda$.\n\n$\\lambda=1.21\\ \\text{Å}$"
  ],
  [
    "Standing waves are produced in $10\\ \\mathrm{m}$ long stretched string. If the string vibrates in 5 segments and wave velocity is $20\\ \\mathrm{m}/\\mathrm{s}$, the frequency is",
    [
      "$5\\ \\mathrm{Hz}$",
      "$10\\ \\mathrm{Hz}$",
      "$2\\ \\mathrm{Hz}$",
      "$4\\ \\mathrm{Hz}$"
    ],
    1,
    "AIPMT 1997 · Superposition And Reflection of Waves",
    "Each segment (loop) of a standing wave is $\\lambda/2$ long: $5\\times\\frac{\\lambda}{2}=10\\ \\mathrm{m}\\Rightarrow\\lambda=4\\ \\mathrm{m}$\n\n$f=\\frac{v}{\\lambda}=\\frac{20}{4}=5\\ \\mathrm{Hz}$"
  ],
  [
    "A cylindrical tube, open at both ends has fundamental frequency $f$ in air. The tube is dipped vertically in water, so that half of it is in water. The fundamental frequency of air column is now",
    [
      "$f/2$",
      "$3f/4$",
      "$2f$",
      "$f$"
    ],
    4,
    "AIPMT 1997 · Superposition And Reflection of Waves",
    "Open tube of length $l$: $f=\\frac{v}{2l}$\n\nWith half the tube in water, the air column of length $l/2$ is closed at one end by the water surface.\n\n$f'=\\frac{v}{4(l/2)}=\\frac{v}{2l}=f$"
  ],
  [
    "The equation of a sound wave is $y=0.0015\\sin(62.4x+316t)$. The wavelength of this wave is",
    [
      "$0.3$ unit",
      "$0.2$ unit",
      "$0.1$ unit",
      "cannot be calculated"
    ],
    3,
    "AIPMT 1996 · Basic of Waves And Progressive Waves",
    "Compare with $y=a\\sin(kx+\\omega t)$: $k=\\frac{2\\pi}{\\lambda}=62.4$\n\n$\\lambda=\\frac{2\\pi}{62.4}=\\frac{6.28}{62.4}\\approx 0.1$ unit"
  ],
  [
    "Two sound waves having a phase difference of ${60}^{\\circ}$ have path difference of",
    [
      "$\\frac{\\lambda}{6}$",
      "$\\frac{\\lambda}{3}$",
      "$2\\lambda$",
      "$\\frac{\\lambda}{2}$"
    ],
    1,
    "AIPMT 1996 · Basic of Waves And Progressive Waves",
    "$\\Delta\\phi={60}^{\\circ}=\\frac{\\pi}{3}\\ \\mathrm{rad}$\n\nPath difference $\\Delta x=\\frac{\\lambda}{2\\pi}\\Delta\\phi=\\frac{\\lambda}{2\\pi}\\times\\frac{\\pi}{3}$\n\n$\\Delta x=\\frac{\\lambda}{6}$"
  ],
  [
    "The length of a sonometer wire $AB$ is $110\\ \\mathrm{cm}$. Where should the two bridges be placed from $A$ to divide the wire in 3 segments whose fundamental frequencies are in the ratio of $1:2:3$?",
    [
      "$60\\ \\mathrm{cm}$ and $90\\ \\mathrm{cm}$",
      "$30\\ \\mathrm{cm}$ and $60\\ \\mathrm{cm}$",
      "$30\\ \\mathrm{cm}$ and $90\\ \\mathrm{cm}$",
      "$40\\ \\mathrm{cm}$ and $80\\ \\mathrm{cm}$"
    ],
    1,
    "AIPMT 1995 · Superposition And Reflection of Waves",
    "Same wire and tension: $f=\\frac{1}{2l}\\sqrt{\\frac{T}{\\mu}}\\Rightarrow l\\propto\\frac{1}{f}$\n\n${l}_1:{l}_2:{l}_3=1:\\frac{1}{2}:\\frac{1}{3}=6:3:2$\n\n${l}_1=\\frac{6}{11}\\times 110=60\\ \\mathrm{cm}$, ${l}_2=30\\ \\mathrm{cm}$, ${l}_3=20\\ \\mathrm{cm}$\n\nBridges from $A$: at $60\\ \\mathrm{cm}$ and $60+30=90\\ \\mathrm{cm}$"
  ],
  [
    "A hospital uses an ultrasonic scanner to locate tumours in a tissue. The operating frequency of the scanner is $4.2\\ \\mathrm{MHz}$. The speed of sound in a tissue is $1.7\\ \\mathrm{km}/\\mathrm{s}$. The wavelength of sound in the tissue is close to",
    [
      "$4\\times{10}^{-3}\\ \\mathrm{m}$",
      "$8\\times{10}^{-3}\\ \\mathrm{m}$",
      "$4\\times{10}^{-4}\\ \\mathrm{m}$",
      "$8\\times{10}^{-4}\\ \\mathrm{m}$"
    ],
    3,
    "AIPMT 1995 · Basic of Waves And Progressive Waves",
    "$f=4.2\\times{10}^6\\ \\mathrm{Hz}$, $v=1.7\\times{10}^3\\ \\mathrm{m}/\\mathrm{s}$\n\n$\\lambda=\\frac{v}{f}=\\frac{1.7\\times{10}^3}{4.2\\times{10}^6}\\approx 4\\times{10}^{-4}\\ \\mathrm{m}$"
  ],
  [
    "A source of sound gives 5 beats per second, when sounded with another source of frequency $100\\ {\\mathrm{second}}^{-1}$. The second harmonic of the source, together with a source of frequency $205\\ {\\sec}^{-1}$ gives 5 beats per second. What is the frequency of the source?",
    [
      "$105\\ {\\mathrm{second}}^{-1}$",
      "$205\\ {\\mathrm{second}}^{-1}$",
      "$95\\ {\\mathrm{second}}^{-1}$",
      "$100\\ {\\mathrm{second}}^{-1}$"
    ],
    1,
    "AIPMT 1995 · Superposition And Reflection of Waves",
    "From the first observation: $f=100\\pm 5=105$ or $95\\ {\\mathrm{s}}^{-1}$\n\nSecond harmonic: $2f=210$ or $190\\ {\\mathrm{s}}^{-1}$\n\nOnly $210\\ {\\mathrm{s}}^{-1}$ gives $|210-205|=5$ beats per second with the $205\\ {\\mathrm{s}}^{-1}$ source.\n\n$f=105\\ {\\mathrm{s}}^{-1}$"
  ],
  [
    "Which one of the following represents a wave?",
    [
      "$y=A\\sin(\\omega t-kx)$",
      "$y=A\\cos(at-bx+c)$",
      "$y=A\\sin kx$",
      "$y=A\\sin\\omega t$"
    ],
    1,
    "AIPMT 1994 · Basic of Waves And Progressive Waves",
    "A travelling wave is a function of $x$ and $t$ together in the form $(\\omega t-kx)$.\n\n$y=A\\sin(\\omega t-kx)$ is a harmonic wave moving along $+x$ with speed $\\omega/k$.\n\n$y=A\\cos(at-bx+c)$ is also such a wave (angular frequency $a$, wave number $b$, initial phase $c$).\n\n$y=A\\sin kx$ has no time dependence, and $y=A\\sin\\omega t$ is only an SHM of a single point."
  ],
  [
    "A wave of frequency $100\\ \\mathrm{Hz}$ travels along a string towards its fixed end. When this wave travels back, after reflection, a node is formed at a distance of $10\\ \\mathrm{cm}$ from the fixed end. The speed of the wave (incident and reflected) is",
    [
      "$20\\ \\mathrm{m}/\\mathrm{s}$",
      "$40\\ \\mathrm{m}/\\mathrm{s}$",
      "$5\\ \\mathrm{m}/\\mathrm{s}$",
      "$10\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1994 · Superposition And Reflection of Waves",
    "The fixed end is itself a node, and adjacent nodes are $\\lambda/2$ apart.\n\n$\\frac{\\lambda}{2}=10\\ \\mathrm{cm}\\Rightarrow\\lambda=0.2\\ \\mathrm{m}$\n\n$v=f\\lambda=100\\times 0.2=20\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "A stationary wave is represented by $y=A\\sin(100t)\\cos(0.01x)$, where $y$ and $A$ are in millimetres, $t$ is in seconds and $x$ is in metres. The velocity of the wave is",
    [
      "${10}^4\\ \\mathrm{m}/\\mathrm{s}$",
      "not derivable",
      "$1\\ \\mathrm{m}/\\mathrm{s}$",
      "${10}^2\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1994 · Superposition And Reflection of Waves",
    "Compare with $y=A\\sin\\omega t\\cos kx$: $\\omega=100\\ \\mathrm{rad}/\\mathrm{s}$, $k=0.01\\ {\\mathrm{m}}^{-1}$\n\nThe speed of the two travelling waves that form it: $v=\\frac{\\omega}{k}=\\frac{100}{0.01}={10}^4\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "A source of frequency $\\upsilon$ gives 5 beats/second when sounded with a source of frequency $200\\ \\mathrm{Hz}$. The second harmonic of frequency $2\\upsilon$ of source gives 10 beats/second when sounded with a source of frequency $420\\ \\mathrm{Hz}$. The value of $\\upsilon$ is",
    [
      "$205\\ \\mathrm{Hz}$",
      "$195\\ \\mathrm{Hz}$",
      "$200\\ \\mathrm{Hz}$",
      "$210\\ \\mathrm{Hz}$"
    ],
    1,
    "AIPMT 1994 · Superposition And Reflection of Waves",
    "First case: $\\upsilon=200\\pm 5=205$ or $195\\ \\mathrm{Hz}$\n\nSecond case: $2\\upsilon=420\\pm 10=430$ or $410\\ \\mathrm{Hz}$, i.e. $\\upsilon=215$ or $205\\ \\mathrm{Hz}$\n\nThe value common to both: $\\upsilon=205\\ \\mathrm{Hz}$"
  ],
  [
    "Wave has simple harmonic motion whose period is 4 seconds while another wave which also possesses simple harmonic motion has its period 3 second. If both are combined, then the resultant wave will have the period equal to",
    [
      "$4\\ \\mathrm{s}$",
      "$5\\ \\mathrm{s}$",
      "$12\\ \\mathrm{s}$",
      "$3\\ \\mathrm{s}$"
    ],
    3,
    "AIPMT 1993 · Superposition And Reflection of Waves",
    "The resultant repeats itself only after both waves have completed whole numbers of cycles.\n\nSmallest such time = LCM of $4\\ \\mathrm{s}$ and $3\\ \\mathrm{s}$ $=12\\ \\mathrm{s}$ (3 cycles of the first, 4 of the second).\n\nEquivalently, $\\frac{1}{3}-\\frac{1}{4}=\\frac{1}{12}\\ \\mathrm{Hz}$, so the period of the resultant is $12\\ \\mathrm{s}$."
  ],
  [
    "A stretched string resonates with tuning fork frequency $512\\ \\mathrm{Hz}$ when length of the string is $0.5\\ \\mathrm{m}$. The length of the string required to vibrate resonantly with a tuning fork of frequency $256\\ \\mathrm{Hz}$ would be",
    [
      "$0.25\\ \\mathrm{m}$",
      "$0.5\\ \\mathrm{m}$",
      "$1\\ \\mathrm{m}$",
      "$2\\ \\mathrm{m}$"
    ],
    3,
    "AIPMT 1993 · Superposition And Reflection of Waves",
    "For the same string and tension, $f=\\frac{1}{2l}\\sqrt{\\frac{T}{\\mu}}\\Rightarrow f\\propto\\frac{1}{l}$\n\n$\\frac{{l}_2}{{l}_1}=\\frac{{f}_1}{{f}_2}=\\frac{512}{256}=2$\n\n${l}_2=2\\times 0.5=1\\ \\mathrm{m}$"
  ],
  [
    "The temperature at which the speed of sound becomes double as was at ${27}^{\\circ}\\mathrm{C}$ is",
    [
      "${273}^{\\circ}\\mathrm{C}$",
      "${0}^{\\circ}\\mathrm{C}$",
      "${927}^{\\circ}\\mathrm{C}$",
      "${1027}^{\\circ}\\mathrm{C}$"
    ],
    3,
    "AIPMT 1993 · Basic of Waves And Progressive Waves",
    "$v=\\sqrt{\\frac{\\gamma RT}{M}}\\Rightarrow v\\propto\\sqrt{T}$ ($T$ in kelvin)\n\n$\\frac{{v}_2}{{v}_1}=2=\\sqrt{\\frac{{T}_2}{300}}\\Rightarrow{T}_2=4\\times 300=1200\\ \\mathrm{K}$\n\n${T}_2=1200-273={927}^{\\circ}\\mathrm{C}$"
  ],
  [
    "For production of beats the two sources must have",
    [
      "different frequencies and same amplitude",
      "different frequencies",
      "different frequencies, same amplitude and same phase",
      "different frequencies and same phase"
    ],
    2,
    "AIPMT 1992 · Superposition And Reflection of Waves",
    "Beats are the periodic rise and fall of loudness when two waves of slightly different frequencies superpose; beat frequency $=|{f}_1-{f}_2|$.\n\nOnly the difference in frequency is essential.\n\nEqual amplitudes only make the minima completely silent, and a common phase is not needed because the phase difference keeps changing anyway."
  ],
  [
    "The frequency of sinusodial wave $y=0.40\\cos[2000t+0.80]$ would be",
    [
      "$1000\\pi\\ \\mathrm{Hz}$",
      "$2000\\ \\mathrm{Hz}$",
      "$20\\ \\mathrm{Hz}$",
      "$\\frac{1000}{\\pi}\\ \\mathrm{Hz}$"
    ],
    4,
    "AIPMT 1992 · Basic of Waves And Progressive Waves",
    "Compare with $y=a\\cos(\\omega t+\\phi)$: $\\omega=2\\pi f=2000\\ \\mathrm{rad}/\\mathrm{s}$\n\n$f=\\frac{2000}{2\\pi}=\\frac{1000}{\\pi}\\ \\mathrm{Hz}$"
  ],
  [
    "With the propogation of a longitudinal wave through a material medium, the quantities transmitted in the propogation direction are",
    [
      "energy, momentum and mass",
      "energy",
      "energy and mass",
      "energy and linear momentum"
    ],
    2,
    "AIPMT 1992 · Basic of Waves And Progressive Waves",
    "In a mechanical wave the particles of the medium only oscillate about their mean positions; they do not travel with the wave.\n\nSo no mass is carried forward, and the average momentum of the particles over a cycle is zero.\n\nOnly the disturbance, i.e. energy, is transmitted in the direction of propagation."
  ],
  [
    "A closed organ pipe (closed at one end) is excited to support the third overtone. It is found that air in the pipe has",
    [
      "three nodes and three antinodes",
      "three nodes and four antinodes",
      "four nodes and three antinodes",
      "four nodes and four antinodes"
    ],
    4,
    "AIPMT 1991 · Superposition And Reflection of Waves",
    "A pipe closed at one end gives only odd harmonics: 1st overtone = 3rd harmonic, 2nd = 5th, 3rd overtone = 7th harmonic.\n\nFor the 7th harmonic, $l=\\frac{7\\lambda}{4}$, with a node at the closed end and an antinode at the open end.\n\nNodes and antinodes alternate every $\\lambda/4$: N A N A N A N A, i.e. four nodes and four antinodes."
  ],
  [
    "Velocity of sound waves in air is $330\\ \\mathrm{m}/\\mathrm{s}$. For a particular sound wave in air, a path difference of $40\\ \\mathrm{cm}$ is equivalent to phase difference of $1.6\\pi$. The frequency of this wave is",
    [
      "$165\\ \\mathrm{Hz}$",
      "$150\\ \\mathrm{Hz}$",
      "$660\\ \\mathrm{Hz}$",
      "$330\\ \\mathrm{Hz}$"
    ],
    3,
    "AIPMT 1990 · Basic of Waves And Progressive Waves",
    "$\\Delta\\phi=\\frac{2\\pi}{\\lambda}\\Delta x\\Rightarrow 1.6\\pi=\\frac{2\\pi\\times 0.40}{\\lambda}$\n\n$\\lambda=\\frac{0.80}{1.6}=0.5\\ \\mathrm{m}$\n\n$f=\\frac{v}{\\lambda}=\\frac{330}{0.5}=660\\ \\mathrm{Hz}$"
  ],
  [
    "A $5.5$ metre length of string has a mass of $0.035\\ \\mathrm{kg}$. If the tension in the string in $77\\ \\mathrm{N}$, the speed of a wave on the string is",
    [
      "$110\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$165\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$77\\ \\mathrm{m}{\\mathrm{s}}^{-1}$",
      "$102\\ \\mathrm{m}{\\mathrm{s}}^{-1}$"
    ],
    1,
    "AIPMT 1989 · Basic of Waves And Progressive Waves",
    "Mass per unit length: $\\mu=\\frac{0.035}{5.5}\\ \\mathrm{kg}/\\mathrm{m}$\n\n$v=\\sqrt{\\frac{T}{\\mu}}=\\sqrt{\\frac{77\\times 5.5}{0.035}}=\\sqrt{12100}$\n\n$v=110\\ \\mathrm{m}{\\mathrm{s}}^{-1}$"
  ],
  [
    "If the amplitude of sound is doubled and the frequency reduced to one fourth, the intensity of sound at the same point will be",
    [
      "increasing by a factor of 2",
      "decreasing by a factor of 2",
      "decreasing by a factor of 4",
      "unchanged"
    ],
    3,
    "AIPMT 1989 · Basic of Waves And Progressive Waves",
    "$I=2{\\pi}^2{f}^2{A}^2\\rho v\\Rightarrow I\\propto{A}^2{f}^2$\n\n$\\frac{I'}{I}=(2{)}^2\\times{(\\frac{1}{4})}^2=\\frac{4}{16}=\\frac{1}{4}$\n\nThe intensity decreases by a factor of 4."
  ],
  [
    "The velocity of sound in any gas depends upon",
    [
      "wavelength of sound only",
      "density and elasticity of gas",
      "intensity of sound waves only",
      "amplitude and frequency of sound"
    ],
    2,
    "AIPMT 1988 · Basic of Waves And Progressive Waves",
    "Speed of sound in a gas: $v=\\sqrt{\\frac{B}{\\rho}}=\\sqrt{\\frac{\\gamma P}{\\rho}}$ (Laplace)\n\nIt depends on the elasticity (bulk modulus $B$) and the density $\\rho$ of the gas.\n\nIt does not depend on the wavelength, frequency, amplitude or intensity of the sound."
  ],
  [
    "Equation of progressive wave is given by $y=4\\sin[\\pi(\\frac{t}{5}-\\frac{x}{9})+\\frac{\\pi}{6}]$ where $y,x$ are in cm and $t$ is in seconds. Then which of the following is correct?",
    [
      "$v=5\\ \\mathrm{cm}$",
      "$\\lambda=18\\ \\mathrm{cm}$",
      "$a=0.04\\ \\mathrm{cm}$",
      "$f=50\\ \\mathrm{Hz}$"
    ],
    2,
    "AIPMT 1988 · Basic of Waves And Progressive Waves",
    "Compare with $y=a\\sin(\\omega t-kx+\\phi)$: $a=4\\ \\mathrm{cm}$, $\\omega=\\frac{\\pi}{5}\\ \\mathrm{rad}/\\mathrm{s}$, $k=\\frac{\\pi}{9}\\ {\\mathrm{cm}}^{-1}$\n\n$\\lambda=\\frac{2\\pi}{k}=18\\ \\mathrm{cm}$ and $f=\\frac{\\omega}{2\\pi}=\\frac{1}{10}\\ \\mathrm{Hz}$\n\n$v=\\frac{\\omega}{k}=\\frac{9}{5}=1.8\\ \\mathrm{cm}/\\mathrm{s}$\n\nSo only $\\lambda=18\\ \\mathrm{cm}$ is correct."
  ],
  [
    "Two cars moving in opposite directions approach each other with speed of 22 m [[SUP:s$-$1]] and 16.5 m s[[SUP:$-$1]] respectively. The driver of the first car blows a horn having a frequency 400 Hz. The frequency heard by the driver of the second car is (velocity of sound is 340 m s[[SUP:$-$1]])",
    [
      "361 Hz",
      "411 Hz",
      "448 Hz",
      "350 Hz"
    ],
    3,
    "NEET 2017 · Doppler Effect · Out of Syllabus",
    "As we known from Doppler's Effect\n\n${f}_{apprent}={f}_0[\\frac{v+{v}_0}{v-{v}_{s}}]=400[\\frac{340+16.5}{340-22}]$\n\n$\\therefore$ f[[SUB:apprent]] = 448 Hz"
  ],
  [
    "A siren emitting a sound of frequency 800 Hz moves away from an observer towards a cliff at a speed of 15 m s[[SUP:$-$1]]. Then, the frequency of sound that the observer hears in the echo reflected from the cliff is\n\n(Take velocity of sound in air = 330 m s[[SUP:$-$1]])",
    [
      "838 Hz",
      "885 Hz",
      "765 Hz",
      "800 Hz"
    ],
    1,
    "NEET 2016 Phase 1 · Doppler Effect · Out of Syllabus",
    "According to Doppler's effect in sound\n\n[[IMG:/assets/pyq-diagrams/physics/diag_a5887ae2ebc7.webp]]\n\nApparent frequency,\n\n$n'=\\frac{v}{v-{v}_{S}}{n}_0$\n\n$=\\frac{330}{330-15}(800)=\\frac{330\\times 800}{315}=838Hz$\n\nThe frequency of sound observer hears in the echo reflected from the cliff is 838 Hz."
  ],
  [
    "A source of sound S emitting waves of frequency 100 Hz and an observer O are located at some distance from each other. The source is moving with a speed of 19.4 m s[[SUP:$-$1]] at an angle of 60[[SUP:o]] with the source observer line as shown in the figure. The observer is at rest. The apparent frequency observed by the observer (velocity of sound in air 330 m s[[SUP:$-$1]]), is\n\n[[IMG:/assets/pyq-diagrams/physics/diag_a227a08613b4.webp]]",
    [
      "106 Hz",
      "97 Hz",
      "100 Hz",
      "103 Hz"
    ],
    4,
    "AIPMT 2015 · Doppler Effect · Out of Syllabus",
    "Here, original frequency of sound, f[[SUB:0]] = 100 Hz\nSpeed of source V[[SUB:s]] = 19.4 cos 60° = 9.7\n\n[[IMG:/assets/pyq-diagrams/physics/diag_48cf0151daff.webp]]\n\nFrom Doppler's formula\n\n${f}^1={f}_0(\\frac{V-{V}_0}{V-{V}_{S}})$\n\n${f}^1=100(\\frac{V-0}{V-(+9.7)})$\n\n${f}^1=100\\frac{V}{V(1-\\frac{9.7}{V})}=\\frac{100}{(1-\\frac{9.7}{330})}$\n\n= 103Hz\n\nApparent frequency f[[SUP:1]] = 103 Hz"
  ],
  [
    "A speeding motorcyclist sees traffic jam ahead him. He slows down to 36 km hour[[SUP:$-$1]]. He finds that traffic has eased and a car moving ahead of him at 18 km hour[[SUP:$-$1]] is honking at a frequency of 1392 Hz. If the speed of sound is 343 m s[[SUP:$-$1]], the frequency of the honk as heard by him will be",
    [
      "1332 Hz",
      "1372 Hz",
      "1412 Hz",
      "1454 Hz"
    ],
    3,
    "AIPMT 2014 · Doppler Effect · Out of Syllabus",
    "Here, speed of motorcyclist, v[[SUB:m]] = 36 km hour[[SUP:–1]]\n\n$=36\\times\\frac{5}{18}=10m{s}^{-1}$\n\nSpeed of car,\n\n${v}_{c}=18kmhou{r}^{-1}=18\\times\\frac{5}{18}m{s}^{-1}=5m{s}^{-1}$\n\nFrequency of source, ${\\upsilon}_0$ = 1392 Hz\n\nSpeed of sound, v = 343 m s[[SUP:–1]]\n\nThe frequency of the honk heard by the motorcyclist is\n\n$v'={\\upsilon}_0(\\frac{v+{v}_{m}}{v+{v}_{C}})=1392(\\frac{343+10}{343+5})$\n\n$=\\frac{1392\\times 353}{348}=1412Hz$"
  ],
  [
    "Two sources P and Q produce notes of frequency 660 Hz. each. A listener moves from P to Q with a speed of 1 ms[[SUP:$-$1]]. If the speed of sound is 330 m/s, then the number of beats heard by the listener per second will be",
    [
      "4",
      "8",
      "2",
      "zero"
    ],
    1,
    "NEET 2013 (Karnataka) · Doppler Effect · Out of Syllabus",
    "$\\frac{\\Delta f}{f}=\\frac{v}{C}$\n\n$\\Rightarrow\\frac{(Beats)/2}{f}=\\frac{v}{C}$\n\n$\\Rightarrow Beats=\\frac{2fv}{C}=4$"
  ],
  [
    "A train moving at a speed of 220 m s[[SUP:$-$1]] towards a stationary object, emits a sound of frequency 1000 Hz. Some of the sound reaching the object gets reflected back to the train as echo. The frequency of the echo as detected by the driver of the train is\n\n(Speed of sound in air is 330 m s[[SUP:$-$1]])",
    [
      "3500 Hz",
      "4000 Hz",
      "5000 Hz",
      "3000 Hz"
    ],
    3,
    "AIPMT 2012 Mains · Doppler Effect · Out of Syllabus",
    "Here, Speed of the train, v[[SUB:T]] = 220 ms[[SUP:–1]]\nSpeed of sound in air, v = 330 ms[[SUP:–1]]\nThe frequency of the echo detected by the driver of the train is\n\n$\\upsilon'=\\upsilon(\\frac{v+{v}_{T}}{v-{v}_{T}})=1000(\\frac{330+220}{330-220})$\n\n$=1000\\times\\frac{550}{110}=5000Hz$"
  ],
  [
    "The driver of a car travelling with speed 30 m/s towards a hill sounds a horn of frequency 600 Hz. If the velocity of sound in air is 330 m/s, the frequency of reflected sound as heard by driver is",
    [
      "555.5 Hz",
      "720 Hz",
      "500 Hz",
      "550 Hz"
    ],
    2,
    "AIPMT 2009 · Doppler Effect · Out of Syllabus",
    "Car is the source and the hill is observer. Frequency heard at the hill, ${\\upsilon}_1$\n\n$\\therefore{\\upsilon}_1=\\frac{\\upsilon\\times v}{(v-V)}=\\frac{600\\times 330}{330-30}$\n\nNow for reflection, the hill is the source and the driver the observer.\n\n$\\therefore$ ${\\upsilon}_2={\\upsilon}_1\\times\\frac{(330+30)}{330}$\n\n$\\Rightarrow{\\upsilon}_2=\\frac{600\\times 330}{300}\\times\\frac{360}{330}\\Rightarrow{\\upsilon}_2=720$ Hz."
  ],
  [
    "A car is moving towards a high cliff. The driver sounds a horn of frequency $f$. The reflected sound heard by the driver has frequency $2f$. If v is the velocity of sound, then the velocity of the car, in the same velocity units, will be",
    [
      "v/$\\sqrt{2}$",
      "v/3",
      "v/4",
      "v/2"
    ],
    2,
    "AIPMT 2004 · Doppler Effect · Out of Syllabus",
    "Let f' be the frequency of sound heard by cliff.\n\n$\\therefore$ $f=\\frac{vf}{v-{v}_{c}}$   ...(1)\n\nNow, for the reflected wave, cliff acts as a source,\n\n$\\therefore$ $2f=\\frac{f'(v+{v}_{c})}{v}$   ...(2)\n\n$2f=\\frac{f(v+{v}_{c})}{v-{v}_{c}}$\n\n$\\Rightarrow 2v-2{v}_{c}=v+{v}_{c}$\n\n$\\Rightarrow\\frac{v}{3}={v}_{c}$"
  ],
  [
    "An observer moves towards a stationary source of sound with a speed 1/5[[SUP:th]] of the speed of sound. The wavelength and frequency of the source emitted are $\\lambda$ and $f$ respectively. The apparent frequency and wavelength recorded by the observer are respectively",
    [
      "1.2 $f$,   1.2 $\\lambda$",
      "1.2 $f$,  $\\lambda$",
      "$f$,  1.2 $\\lambda$",
      "0.8 $f$,   0.8 $\\lambda$"
    ],
    2,
    "AIPMT 2003 · Doppler Effect · Out of Syllabus",
    "Apparent frequency, $f'=\\frac{v+{v}_0}{v}f$\n\n$=\\frac{v+(1/5)v}{v}f=1.2f$\n\nWavelength does not change by motion of observer."
  ],
  [
    "A whistle revolves in a circle with angular speed $\\omega$ = 20 rad/s using a string of length 50 cm. If the frequency of sound from the whistle is 385 Hz, then what is the minimum frequency heard by an observer which is far away from the centre (velocity of sound $=$ 340 m/s)",
    [
      "385 Hz",
      "374 Hz",
      "394 Hz",
      "333 Hz."
    ],
    2,
    "AIPMT 2002 · Doppler Effect · Out of Syllabus",
    "The whistle is revolving in a circle of radius 50 cm. So the source (whistle) is moving and the observer is fixed.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_06ff4dad60ad.webp]]\n\nThe minimum frequency will be heard by the observer when the linear velocity of the whistle (source) will be in a direction as shown in the figure, i.e. when the source is receding.\n\nThe apparent frequency heard by the observer is then\ngiven by $\\upsilon'=\\upsilon(\\frac{v}{V+v})$\n\nwhere V and v are the velocities of sound and source respectively and $\\upsilon$ is the actual frequency.\n\nNow $v=r\\omega=0.5\\times 20=10m/s$\n\nV = 340 m/s, $\\upsilon$ = 385 Hz.\n\n$\\therefore$ $\\upsilon'=385\\times\\frac{340}{340+10}=374$ Hz"
  ],
  [
    "Two stationary sources each emitting waves of wavelength $\\lambda$, an observer moves from one source to another with velocity u. Then number of beats heard by him",
    [
      "$\\frac{2u}{\\lambda}$",
      "$\\frac{u}{\\lambda}$",
      "$\\sqrt{u\\lambda}$",
      "$\\frac{u}{2\\lambda}$"
    ],
    1,
    "AIPMT 2000 · Doppler Effect · Out of Syllabus",
    "$f'=\\frac{v-u}{v}f;f''=\\frac{v+u}{v}f$\n\nNumber of beats = $f''-f'=\\frac{2u}{\\lambda}$"
  ],
  [
    "A vehicle, with a horn of frequency $n$ is moving with a velocity of $30\\ \\mathrm{m}/\\mathrm{s}$ in a direction perpendicular to the straight line joining the observer and the vehicle. The observer perceives the sound to have a frequency $n+{n}_1$. Then (if the sound velocity in air is $300\\ \\mathrm{m}/\\mathrm{s}$)",
    [
      "${n}_1=10n$",
      "${n}_1=0$",
      "${n}_1=0.1n$",
      "${n}_1=-0.1n$"
    ],
    2,
    "AIPMT 1998 · Doppler Effect · Out of Syllabus",
    "The Doppler shift depends only on the component of the source velocity along the line joining the source and the observer.\n\nHere the vehicle moves perpendicular to that line, so this component is zero.\n\nThere is no Doppler effect: the apparent frequency is $n$, so ${n}_1=0$."
  ],
  [
    "Two trains move towards each other with the same speed. The speed of sound is $340\\ \\mathrm{m}/\\mathrm{s}$. If the height of the tone of the whistle of one of them heard on the other changes to $9/8$ times, then the speed of each train should be",
    [
      "$20\\ \\mathrm{m}/\\mathrm{s}$",
      "$2\\ \\mathrm{m}/\\mathrm{s}$",
      "$200\\ \\mathrm{m}/\\mathrm{s}$",
      "$2000\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1991 · Doppler Effect · Out of Syllabus",
    "Source and observer approach each other, each with speed $u$: $f'=f\\frac{v+u}{v-u}$\n\n$\\frac{9}{8}=\\frac{340+u}{340-u}\\Rightarrow 9(340-u)=8(340+u)$\n\n$17u=340\\Rightarrow u=20\\ \\mathrm{m}/\\mathrm{s}$"
  ]
];

export const phy12Pyqs: Question[] = buildChapterPyqs('phy-ch12', RAW_PYQS);
