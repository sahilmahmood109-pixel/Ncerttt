import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Consider that ${\\sigma}_{s},{k}_{B},b$ represents Stefan-Boltzmann constant, Boltzmann constant and Wien's displacement law constant, respectively. The dimension of ${\\sigma}_{s}{k}_{B}^{-1}b$ is",
    [
      "$[{\\mathrm{L}}^{-1}{\\ \\mathrm{T}}^{-1}{\\ \\mathrm{K}}^{-4}]$",
      "$[{\\mathrm{L}}^{-1}{\\ \\mathrm{T}}^{-1}{\\ \\mathrm{K}}^{-2}]$",
      "$[{\\mathrm{L}}^{-1}{\\ \\mathrm{K}}^{-2}]$",
      "$[{\\mathrm{L}}^{-1}{\\ \\mathrm{T}}^{-1}{\\ \\mathrm{K}}^{-3}]$"
    ],
    2,
    "RE-NEET 2026 · Dimensions of Physical Quantities",
    "$$\\begin{aligned}&{\\sigma}_{s}={\\mathrm{MT}}^{-3}{\\ \\mathrm{K}}^{-4} \\\\ &{k}_{B}={\\mathrm{M}}^1{\\ \\mathrm{L}}^2{\\ \\mathrm{T}}^{-2}{\\ \\mathrm{K}}^{-1} \\\\ &b={\\mathrm{M}}^0{\\mathrm{LT}}^0\\ \\mathrm{K} \\\\ &{\\sigma}_{s}{k}_{B}^{-1}b=[{\\mathrm{MT}}^{-3}{\\ \\mathrm{K}}^{-4}][{\\mathrm{M}}^{-1}{\\ \\mathrm{L}}^{-2}{\\ \\mathrm{T}}^2\\ \\mathrm{K}][{\\mathrm{M}}^0{\\mathrm{LT}}^0\\ \\mathrm{K}] \\\\ &={\\mathrm{T}}^{-1}{\\ \\mathrm{K}}^{-2}{\\ \\mathrm{L}}^{-1} \\\\ &={\\mathrm{L}}^{-1}{\\ \\mathrm{T}}^{-1}{\\ \\mathrm{K}}^{-2}\\end{aligned}$$"
  ],
  [
    "One main scale division of a Vernier calliper is equal to 1 mm and the number of divisions on the Vernier scale is 10 . When both the jaws touch each other, the Vernier scale shifts to the left of zero of the main scale in such a way that ${4}^{\\text{th}}$ Vernier division coincides with a division of the main scale. If this Vernier calliper measures the length of the wire to be 1 cm , the actual length of the wire is :",
    [
      "1.04 cm",
      "0.60 cm",
      "0.96 cm",
      "1.00 cm"
    ],
    1,
    "RE-NEET 2026 · Vernier Calipers",
    "The least count of the Vernier calliper is\n\n$\\text{L.C.}=1\\ \\text{MSD}-1\\ \\text{VSD}=\\frac{1\\ \\text{mm}}{10}=0.1\\ \\text{mm}=0.01\\ \\text{cm}$\n\nWhen the jaws are closed, the zero of the Vernier scale should coincide with the zero of the main scale. Here the Vernier zero has shifted to the left of the main scale zero. This means the instrument has a negative zero error.\n\nThe 4th Vernier division coincides with a main scale division, so\n\n$\\text{Zero error}=-4\\times\\text{L.C.}=-4\\times 0.01\\ \\text{cm}=-0.04\\ \\text{cm}$\n\nThe zero correction is therefore $+0.04$ cm.\n\nThe calliper reads 1 cm for the wire, so\n\n$\\text{Actual length}=\\text{Observed reading}-\\text{Zero error}=1.00-(-0.04)=1.04\\ \\text{cm}$\n\nThe actual length of the wire is 1.04 cm, which is Option A."
  ],
  [
    "The speed of light in vacuum is taken as unity. If light takes 6 min 40 s to reach the Earth from the Sun, the distance between the Sun and the Earth in new unit is:",
    [
      "$3\\times{10}^8$",
      "500",
      "$3\\times{10}^{10}$",
      "400"
    ],
    4,
    "NEET 2026 · Unit of Physical Quantities",
    "Time, $t=6\\min 40\\ \\mathrm{s}$\n\n$$\\begin{aligned}&=360+40 \\\\ &=400\\ \\mathrm{s}\\end{aligned}$$\n\nDistance in new system $d=vt$\n\n$=1\\times 400=400$"
  ],
  [
    "Each side of a metallic cube of mass 5.580 kg is measured to the 9.0 cm . Keeping the significant figures in view, the density of the material of the cube can be best expressed as $X\\times{10}^3\\ \\mathrm{kg}{\\ \\mathrm{m}}^{-3}$ where the value of $X$ is:",
    [
      "7.654",
      "7.6",
      "7.65",
      "7.7"
    ],
    4,
    "NEET 2026 · Significant Figures",
    "The side of the cube is\n\n$a=9.0\\ \\text{cm}=9.0\\times{10}^{-2}\\ \\text{m}$\n\nThe volume of the cube is\n\n$V={a}^3$\n\n$V=(9.0\\times{10}^{-2}{)}^3\\ {\\text{m}}^3$\n\n$V=7.29\\times{10}^{-4}\\ {\\text{m}}^3$\n\nDensity is\n\n$\\rho=\\frac{\\text{mass}}{\\text{volume}}$\n\n$\\rho=\\frac{5.580}{7.29\\times{10}^{-4}}$\n\n$\\rho=7.654\\times{10}^3\\ {\\text{kg m}}^{-3}$\n\nNow we apply significant figures.\n\nMass $5.580\\ \\text{kg}$ has $4$ significant figures.\n\nSide $9.0\\ \\text{cm}$ has $2$ significant figures.\n\nSince density involves multiplication/division, the final answer should have the least number of significant figures, which is $2$.\n\nSo,\n\n$7.654\\times{10}^3\\approx 7.7\\times{10}^3\\ {\\text{kg m}}^{-3}$\n\nHence,\n\n$X=7.7$\n\nCorrect option: D."
  ],
  [
    "In a vernier calliper, 20 VSD coincide with 16 MSD (each division of length 1 mm ). The least count of the vernier callipers is:",
    [
      "0.2 cm",
      "0.01 cm",
      "0.02 cm",
      "0.1 cm"
    ],
    3,
    "NEET 2026 · Vernier Calipers",
    "Least count of a vernier calliper\n\nThe least count (L.C.) is the smallest measurement a vernier calliper can read. It is given by:\n\n$\\text{L.C.}=1\\text{MSD}-1\\text{VSD}...(i)$\n\nIt is given that 20 vernier scale divisions (VSD) coincide with 16 main scale divisions (MSD). Each MSD is 1 mm long.\n\nSo,\n\n$20\\text{VSD}=16\\text{MSD}$\n\nDividing both sides by 20, we get\n\n$1\\text{VSD}=\\frac{16}{20}\\text{MSD}$\n\nSubstitute this value in equation (i):\n\n$\\text{L.C.}=1\\text{MSD}-\\frac{16}{20}\\text{MSD}$\n\nSimplifying,\n\n$\\text{L.C.}=\\frac{4}{20}\\text{MSD}$\n\nSince 1 MSD = 1 mm,\n\n$\\text{L.C.}=\\frac{1}{5}\\text{mm}=0.2\\text{mm}$\n\nIn centimetre, the least count is:\n\n$\\text{L.C.}=0.02\\text{cm}$"
  ],
  [
    "A balloon is made of a material of surface tension $S$ and its inflation outlet (from where gas is filled in it) has small area $A$. It is filled with a gas of density $\\rho$ and takes a spherical shape of radius $R$. When the gas is allowed to flow freely out of it, its radius $r$ changes from $R$ to 0 (zero) in time $T$. If the speed $v(r)$ of gas coming out of the balloon depends on $r$ as ${r}^{a}$ and $T\\propto{S}^{\\alpha}{A}^{\\beta}{\\rho}^{\\gamma}{R}^{\\delta}$ then",
    [
      "$a=-\\frac{1}{2},\\alpha=-\\frac{1}{2},\\beta=-1,\\gamma=\\frac{1}{2},\\delta=\\frac{7}{2}$",
      "$a=\\frac{1}{2},\\alpha=\\frac{1}{2},\\beta=-\\frac{1}{2},\\gamma=\\frac{1}{2},\\delta=\\frac{7}{2}$",
      "$a=\\frac{1}{2},\\alpha=\\frac{1}{2},\\beta=-1,\\gamma=+1,\\delta=\\frac{3}{2}$",
      "$a=-\\frac{1}{2},\\alpha=-\\frac{1}{2},\\beta=-1,\\gamma=-\\frac{1}{2},\\delta=\\frac{5}{2}$"
    ],
    1,
    "NEET 2025 · Dimensions of Physical Quantities",
    "The relationship for $T$ is given by:\n\n$T\\propto{S}^{\\alpha}{A}^{\\beta}{\\rho}^{\\gamma}{R}^{\\delta}$\n\nTo find constants $\\alpha$, $\\beta$, $\\gamma$, and $\\delta$, analyze the dimensional formulae:\n\nDimension analysis for Time $T$:\n\n${\\text{M}}^0{\\text{L}}^0{\\text{T}}^1={(\\text{M}{\\text{T}}^{-2})}^{\\alpha}{({\\text{L}}^2)}^{\\beta}{(\\text{M}{\\text{L}}^{-3})}^{\\gamma}{\\text{L}}^{\\delta}$\n\nEquate dimensions:\n\n${\\text{M}}^0{\\text{L}}^0{\\text{T}}^1={\\text{M}}^{\\alpha+\\gamma}{\\text{L}}^{2\\beta-3\\gamma+\\delta}{\\text{T}}^{-2\\alpha}$\n\nFrom comparing dimensions:\n\nFor mass (M): $\\alpha+\\gamma=0$\n\nFor length (L): $2\\beta-3\\gamma+\\delta=0$\n\nFor time (T): $-2\\alpha=1\\Rightarrow\\alpha=-\\frac{1}{2}$\n\nSolving equations:\n\nUsing $\\alpha=-\\frac{1}{2}$,\n\n$\\alpha+\\gamma=0\\Rightarrow-\\frac{1}{2}+\\gamma=0\\Rightarrow\\gamma=\\frac{1}{2}$\n\nSubstituting these into the equation for length:\n\n$2\\beta-3(\\frac{1}{2})+\\delta=0$\n\nAssume $\\beta=-1$ to solve for $\\delta$:\n\n$2(-1)-\\frac{3}{2}+\\delta=0\\Rightarrow\\delta=\\frac{7}{2}$\n\nBy this analysis, the values are $\\alpha=-\\frac{1}{2}$, $\\beta=-1$, $\\gamma=\\frac{1}{2}$, and $\\delta=\\frac{7}{2}$."
  ],
  [
    "A physical quantity $P$ is related to four observations $a,b,c$ and $d$ as follows:\n\n$P={a}^3{b}^2/c\\sqrt{d}$\n\nThe percentage errors of measurement in $a,b,c$ and $d$ are $1\\%,3\\%,2\\%$, and $4\\%$ respectively. The percentage error in the quantity $P$ is",
    [
      "$13\\%$",
      "$15\\%$",
      "$10\\%$",
      "$2\\%$"
    ],
    1,
    "NEET 2025 · Errors in Measurement",
    "The physical quantity $P$ is defined in terms of four observations $a,b,c,$ and $d$ by the formula:\n\n$P=\\frac{{a}^3{b}^2}{c\\sqrt{d}}$\n\nTo find the percentage error in $P$, we use the formula for maximum percentage error. The general rule for percentage errors when a quantity is a product or a quotient is to add the percentage errors, while for powers, multiply the error by the power.\n\nThe percentage error for $P$ is calculated using:\n\n$\\text{Maximum}\\%\\text{error in}P=3(\\frac{\\Delta a}{a}\\times 100)+2(\\frac{\\Delta b}{b}\\times 100)+(\\frac{\\Delta c}{c}\\times 100)+\\frac{1}{2}(\\frac{\\Delta d}{d}\\times 100)$\n\nGiven the percentage errors:\n\n$a$ has a percentage error of $1\\%$\n\n$b$ has a percentage error of $3\\%$\n\n$c$ has a percentage error of $2\\%$\n\n$d$ has a percentage error of $4\\%$\n\nSubstituting these into the formula:\n\n$=3\\times(1)+2\\times(3)+(2)+\\frac{1}{2}\\times(4)$\n\n$=3+6+2+2$\n\n$=13\\%$\n\nThus, the percentage error in the quantity $P$ is $13\\%$."
  ],
  [
    "Consider the diameter of a spherical object being measured with the help of a Vernier callipers. Suppose its 10 Vernier Scale Divisions (V.S.D.) are equal to its 9 Main Scale Divisions (M.S.D.). The least division in the M.S. is 0.1 cm and the zero of V.S. is at $x=0.1\\ \\mathrm{cm}$ when the jaws of Vernier callipers are closed.\nIf the main scale reading for the diameter is $M=5\\ \\mathrm{cm}$ and the number of coinciding vernier division is 8 , the measured diameter after zero error correction, is",
    [
      "4.98 cm",
      "5.00 cm",
      "5.18 cm",
      "5.08 cm"
    ],
    1,
    "NEET 2025 · Vernier Calipers",
    "To measure the diameter of a spherical object with Vernier calipers, consider the following details:\n\nVernier Scale and Main Scale Relationship: 10 Vernier Scale Divisions (V.S.D.) are equivalent to 9 Main Scale Divisions (M.S.D.).\n\nLeast Value on Main Scale: 0.1 cm\n\nZero Error: The zero marking on the Vernier Scale (V.S.) is at 0.1 cm when the caliper jaws are closed.\n\nGiven measurements:\n\nMain Scale Reading: $M=5\\text{cm}$\n\nCoinciding Vernier Division: 8\n\nCalculations:\n\nDetermining the Least Count:\n\n$\\text{Least Count}=\\text{1 MSD}-\\text{1 VSD}$\n\n$=1\\times 0.1\\text{cm}-\\frac{9}{10}\\times 0.1\\text{cm}$\n\n$=0.1\\text{cm}-0.09\\text{cm}=0.01\\text{cm}$\n\nAccounting for Zero Error:\n\nZero Error = +0.1 cm\n\nVernier Scale Reading Calculation:\n\n$=8\\times 0.01\\text{cm}=0.08\\text{cm}$\n\nFinal Diameter Measurement After Zero Error Correction:\n\n$\\text{Measured Diameter}=\\text{Main Scale Reading}+\\text{Vernier Reading}-\\text{Zero Error}$\n\n$=5\\text{cm}+0.08\\text{cm}-0.1\\text{cm}$\n\n$=4.98\\text{cm}$\n\nThus, the corrected measurement for the diameter is 4.98 cm."
  ],
  [
    "In an electrical circuit, the voltage is measured as $V=(200\\pm 4)$ volt and the current is measured as $I=(20\\pm 0.2)$ A. The value of the resistance is:",
    [
      "$(10\\pm 4.2)\\Omega$",
      "$(10\\pm 0.3)\\Omega$",
      "$(10\\pm 0.1)\\Omega$",
      "$(10\\pm 0.8)\\Omega$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Errors in Measurement",
    "To determine the resistance $R$ using Ohm's law, we use the formula:\n\n$R=\\frac{V}{I}$\n\nGiven:\n\n$V=(200\\pm 4)$ volts\n\n$I=(20\\pm 0.2)$ amperes\n\nFirst, calculate the nominal value of the resistance:\n\n$R=\\frac{200}{20}=10\\Omega$\n\nNext, we need to calculate the uncertainty in the resistance. For division, the relative uncertainties add up. The relative uncertainty for voltage is:\n\n$\\frac{\\Delta V}{V}=\\frac{4}{200}=0.02$\n\nand for current:\n\n$\\frac{\\Delta I}{I}=\\frac{0.2}{20}=0.01$\n\nAdding these relative uncertainties gives us the relative uncertainty for the resistance:\n\n$\\frac{\\Delta R}{R}=\\frac{\\Delta V}{V}+\\frac{\\Delta I}{I}=0.02+0.01=0.03$\n\nNow, we calculate the absolute uncertainty for the resistance:\n\n$\\Delta R=R\\times 0.03=10\\times 0.03=0.3\\Omega$\n\nTherefore, the resistance with its uncertainty is:\n\n$R=10\\pm 0.3\\Omega$\n\nThus, the correct answer is:\n\nOption B $(10\\pm 0.3)\\Omega$"
  ],
  [
    "The pitch of an error free screw gauge is $1\\ \\mathrm{mm}$ and there are 100 divisions on the circular scale. While measuring the diameter of a thick wire, the pitch scale reads $1\\ \\mathrm{mm}$ and ${63}^{\\text{rd}}$ division on the circular scale coincides with the reference line. The diameter of the wire is:",
    [
      "$1.63\\ \\mathrm{cm}$",
      "$0.163\\ \\mathrm{cm}$",
      "$0.163\\ \\mathrm{m}$",
      "$1.63\\ \\mathrm{m}$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Screw Gauge",
    "To determine the diameter of the wire using the screw gauge, we need to consider both the pitch scale reading and the circular scale reading. The formula to calculate the diameter is:\n\n$D=P+(C\\times L)$\n\nWhere:\n\n• $D$ is the diameter of the wire.\n\n• $P$ is the pitch scale reading.\n\n• $C$ is the circular scale reading.\n\n• $L$ is the least count of the screw gauge.\n\nGiven:\n\n• Pitch of the screw gauge, $P=1\\ \\mathrm{mm}$\n\n• Number of divisions on the circular scale = 100\n\n• Pitch scale reading, $P=1\\ \\mathrm{mm}$\n\n• The circular scale reads ${63}^{\\text{rd}}$ division.\n\nFirst, we calculate the least count of the screw gauge:\n\n$L=\\frac{\\text{Pitch}}{\\text{Number of divisions}}=\\frac{1\\ \\mathrm{mm}}{100}=0.01\\ \\mathrm{mm}$\n\nNext, we substitute the values into the formula for the diameter:\n\n$D=1\\ \\mathrm{mm}+(63\\times 0.01\\ \\mathrm{mm})$\n\nCalculate the product:\n\n$63\\times 0.01\\ \\mathrm{mm}=0.63\\ \\mathrm{mm}$\n\nNow, add the pitch scale reading and the circular scale reading:\n\n$D=1\\ \\mathrm{mm}+0.63\\ \\mathrm{mm}=1.63\\ \\mathrm{mm}$\n\nConvert $1.63\\ \\mathrm{mm}$ to centimeters:\n\n$1.63\\ \\mathrm{mm}=0.163\\ \\mathrm{cm}$\n\nTherefore, the diameter of the wire is:\n\nOption B: $0.163\\ \\mathrm{cm}$"
  ],
  [
    "The potential energy of a particle moving along $x$-direction varies as $V=\\frac{A{x}^2}{\\sqrt{x}+B}$. The dimensions of $\\frac{{A}^2}{B}$ are:",
    [
      "$[{\\mathrm{M}}^{3/2}{\\ \\mathrm{L}}^{1/2}{\\ \\mathrm{T}}^{-3}]$",
      "$[{\\mathrm{M}}^{1/2}{\\mathrm{LT}}^{-3}]$",
      "$[{M}^2{L}^{1/2}{T}^{-4}]$",
      "$[{\\mathrm{ML}}^2{\\ \\mathrm{T}}^{-4}]$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Dimensions of Physical Quantities",
    "To determine the dimensions of $\\frac{{A}^2}{B}$, we start with the given potential energy expression:\n\n$V=\\frac{A{x}^2}{\\sqrt{x}+B}$\n\nThe dimensions of potential energy ($V$) are $[M{L}^2{T}^{-2}]$. So, we need to consider the dimensions of the other terms in the expression to match these dimensions. Let's break it down step-by-step.\n\nFor the term $\\sqrt{x}$, where $x$ represents distance:\n\n$\\sqrt{x}$ has dimensions $[{L}^{1/2}]$\n\nSince both terms in the denominator $\\sqrt{x}+B$ have to be of the same dimensions for them to be added together, the dimensions of $B$ must also be $[{L}^{1/2}]$.\n\nNow the expression becomes:\n\n$V=\\frac{A{x}^2}{{L}^{1/2}}$\n\nThus, the dimensions must be:\n\n$[V]=[\\frac{A{x}^2}{{L}^{1/2}}]$\n\nSubstitute the dimensions of $V$, $x$, and $L$:\n\n$[M{L}^2{T}^{-2}]=[\\frac{A{L}^2}{{L}^{1/2}}]$\n\nSimplifying the right-hand side:\n\n$[M{L}^2{T}^{-2}]=[A{L}^{3/2}]$\n\nTherefore, the dimensions of $A$ must be:\n\n$[A]=[M{L}^2{T}^{-2}]\\cdot[{L}^{-3/2}]$\n\n$[A]=[M{L}^{1/2}{T}^{-2}]$\n\nWe have dimensions of $A$ and $B$. Now we need to find the dimensions of $\\frac{{A}^2}{B}$:\n\n$[{A}^2]=[M{L}^{1/2}{T}^{-2}{]}^2$\n\n$[{A}^2]=[{M}^2L{T}^{-4}]$\n\nDivide by the dimensions of $B$:\n\n$[\\frac{{A}^2}{B}]=[\\frac{{M}^2L{T}^{-4}}{{L}^{1/2}}]$\n\n$[\\frac{{A}^2}{B}]=[{M}^2{L}^{1/2}{T}^{-4}]$\n\nThus, the dimensions of $\\frac{{A}^2}{B}$ are:\n\nOption C: $[{M}^2{L}^{1/2}{T}^{-4}]$"
  ],
  [
    "In a vernier callipers, $(N+1)$ divisions of vernier scale coincide with $N$ divisions of main scale. If $1\\ \\mathrm{MSD}$ represents $0.1\\ \\mathrm{mm}$, the vernier constant (in $\\mathrm{cm}$) is:",
    [
      "$\\frac{1}{10\\ \\mathrm{N}}$",
      "$\\frac{1}{100(N+1)}$",
      "$100\\ \\mathrm{N}$",
      "$10(N+1)$"
    ],
    2,
    "NEET 2024 · Vernier Calipers",
    "V.C = MSD $-$ VSD ..... (1)\n\ngiven : $(N+1)\\mathrm{VSD}=N$ MSD\n\n$\\mathrm{VSD}=(\\frac{N}{N+1})\\mathrm{MSD}$ ..... (2)\n\nFrom (1) and (2)\n\n$$\\begin{aligned}&V.C=(MSD)-\\frac{N}{N+1}(MSD) \\\\ &=MSD(1-\\frac{N}{N+1})=\\frac{MSD}{N+1} \\\\ &=\\frac{0.01}{N+1}=\\frac{1}{100(N+1)}\\end{aligned}$$"
  ],
  [
    "The quantities which have the same dimensions as those of solid angle are:",
    [
      "strain and angle",
      "stress and angle",
      "strain and arc",
      "angular speed and stress"
    ],
    1,
    "NEET 2024 · Dimensions of Physical Quantities",
    "Solid angle $d\\Omega=\\frac{dA}{{r}^2}$ has dimensions $[{\\mathrm{M}}^0{\\ \\mathrm{L}}^0{\\ \\mathrm{T}}^0]$\n\nStrain $=\\frac{\\Delta l}{l}$ has dimensions $[{\\mathrm{M}}^0{\\ \\mathrm{L}}^0{\\ \\mathrm{T}}^0]$\n\nAngle measured in radians is also dimensionless $[{\\mathrm{M}}^0{\\ \\mathrm{L}}^0{\\ \\mathrm{T}}^0]$\n\n$\\theta=\\frac{l}{r}$"
  ],
  [
    "A force defined by $F=\\alpha{t}^2+\\beta t$ acts on a particle at a given time $t$. The factor which is dimensionless, if $\\alpha$ and $\\beta$ are constants, is:",
    [
      "$\\beta t/\\alpha$",
      "$\\alpha t/\\beta$",
      "$\\alpha\\beta t$",
      "$\\alpha\\beta/t$"
    ],
    2,
    "NEET 2024 · Dimensions of Physical Quantities",
    "The force acting on a particle at a given time $t$ is defined as $F=\\alpha{t}^2+\\beta t$, where $\\alpha$ and $\\beta$ are constants. We need to determine which factor is dimensionless if $\\alpha$ and $\\beta$ are constants.\n\nUsing the principle of homogeneity of dimensions:\n\n$$\\begin{aligned}&[F]=[\\alpha{t}^2]=[\\beta t] \\\\ &[\\alpha]=\\frac{[F]}{[{t}^2]}\\text{and}[\\beta]=\\frac{[F]}{[t]} \\\\ &\\therefore[\\alpha][t]=[\\beta] \\\\ &\\therefore\\frac{\\alpha t}{\\beta}=\\text{dimensionless}\\end{aligned}$$"
  ],
  [
    "The diameter of a spherical bob, when measured with vernier callipers yielded the following values : $3.33\\ \\mathrm{cm},3.32\\ \\mathrm{cm},3.34\\ \\mathrm{cm},3.33\\ \\mathrm{cm}$ and $3.32\\ \\mathrm{cm}$. The mean diameter to appropriate significant figures is :",
    [
      "$3.328\\ \\mathrm{cm}$",
      "$3.3\\ \\mathrm{cm}$",
      "$3.33\\ \\mathrm{cm}$",
      "$3.32\\ \\mathrm{cm}$"
    ],
    3,
    "NEET 2023 Manipur · Significant Figures",
    "$\\ \\begin{aligned}\\text{Mean diameter} & =\\frac{{\\mathrm{d}}_1+{\\mathrm{d}}_2+{\\mathrm{d}}_3+{\\mathrm{d}}_4+{\\mathrm{d}}_5}{5} \\\\ &=\\frac{3.33+3.32+3.34+3.33+3.32}{5} \\\\ &=3.328\\approx 3.33\\end{aligned}$"
  ],
  [
    "The mechanical quantity, which has dimensions of reciprocal of mass $({\\mathrm{M}}^{-1})$ is :",
    [
      "angular momentum",
      "coefficient of thermal conductivity",
      "torque",
      "gravitational constant"
    ],
    4,
    "NEET 2023 Manipur · Dimensions of Physical Quantities",
    "Angular momentum $=[{\\mathrm{ML}}^2{\\ \\mathrm{T}}^{-1}]$\n\nCoeff of thermal conductivity $=[{\\mathrm{MLT}}^{-3}{\\ \\mathrm{K}}^{-1}]$\n\nTorque $=[{\\mathrm{ML}}^2{\\ \\mathrm{T}}^{-2}]$\n\nGravitational constant $=[{\\mathrm{M}}^{-1}{\\ \\mathrm{L}}^3{\\ \\mathrm{T}}^{-2}]$\n\nSo, gravitational constant has power of $(-1)$ of $\\mathrm{M}$."
  ],
  [
    "The errors in the measurement which arise due to unpredictable fluctuations in temperature and voltage supply are :",
    [
      "Personal errors",
      "Least count errors",
      "Random errors",
      "Instrumental errors"
    ],
    3,
    "NEET 2023 · Errors in Measurement",
    "Error arise due to unpredictable fluctuation in temperature and voltage supply are $\\rightarrow$ random errors."
  ],
  [
    "A metal wire has mass $(0.4\\pm 0.002)\\ \\mathrm{g}$, radius $(0.3\\pm 0.001)\\ \\mathrm{mm}$ and length $(5\\pm 0.02)\\ \\mathrm{cm}$. The maximum possible percentage error in the measurement of density will nearly be :",
    [
      "1.3%",
      "1.6%",
      "1.4%",
      "1.2%"
    ],
    2,
    "NEET 2023 · Errors in Measurement",
    "$\\rho=\\frac{M}{V}$\n\n$\\rho=\\frac{M}{\\pi{r}^2\\ell}$\n\n$\\frac{\\Delta\\rho}{\\rho}=\\frac{\\Delta\\mathrm{M}}{\\mathrm{M}}+\\frac{2\\Delta\\mathrm{r}}{\\mathrm{r}}+\\frac{\\Delta\\ell}{\\ell}$\n\n$\\frac{\\Delta\\rho}{\\rho}\\%=[\\frac{0.002}{0.4}+\\frac{2(0.001)}{(0.3)}+\\frac{0.02}{5}]\\times 100\\%$\n\n$=\\frac{1}{2}\\%+\\frac{2}{3}\\%+\\frac{2}{5}\\%$\n\n$=1.6\\%$"
  ],
  [
    "The physical quantity that has the same dimensional formula as pressure is",
    [
      "Coefficient of viscosity",
      "Force",
      "Momentum",
      "Young's modulus of elasticity"
    ],
    4,
    "NEET 2022 Phase 2 · Dimensions of Physical Quantities",
    "Pressure $[P]=[\\frac{F}{A}]=[\\frac{ML{T}^{-2}}{{L}^2}]=[M{L}^{-1}{T}^{-2}]$\n\nAnd, dimensions of Young's modulus $[Y]=[\\frac{Stress}{Strain}]=[M{L}^{-1}{T}^{-2}]$\n\n[Force] $=[ML{T}^{-2}]$\n\n[Momentum] $=[ML{T}^{-1}]$\n\n[Coefficient of viscosity] $=[M{L}^{-1}{T}^{-1}]$"
  ],
  [
    "The percentage error in the measurement of g is : (Given that $g=\\frac{4{\\pi}^2L}{{T}^2}$, $L=(10\\pm 0.1)$ cm, $T=(100\\pm 1)$ s)",
    [
      "7%",
      "2%",
      "5%",
      "3%"
    ],
    4,
    "NEET 2022 Phase 2 · Errors in Measurement",
    "Given $g=\\frac{4{\\pi}^2L}{{T}^2}$\n\nFractional error in value of g\n\n$\\frac{\\Delta g}{g}=\\frac{\\Delta L}{L}+2\\frac{\\Delta T}{T}$\n\n$\\Rightarrow\\frac{\\Delta g}{g}\\times 100=\\frac{\\Delta L}{L}\\times 100+2\\frac{\\Delta T}{T}\\times 100$\n\n$\\Rightarrow\\frac{\\Delta g}{g}\\times 100=\\frac{0.1}{10}\\times 100+2\\times\\frac{1}{100}\\times 100=3\\%$\n\nHence, percentage error in measurement of g is 3%"
  ],
  [
    "The dimensions [MLT[[SUP:$-$2]]A[[SUP:$-$2]]] belong to the",
    [
      "Magnetic flux",
      "Self inductance",
      "Magnetic permeability",
      "Electric permittivity"
    ],
    3,
    "NEET 2022 Phase 1 · Dimensions of Physical Quantities",
    "Dimensional formula of magnetic permeability is [MLT[[SUP:$-$2]]A[[SUP:$-$2]]]"
  ],
  [
    "Plane angle and solid angle have",
    [
      "Units but no dimensions",
      "Dimensions but no units",
      "No units and no dimensions",
      "Both units and dimensions"
    ],
    1,
    "NEET 2022 Phase 1 · Dimensions of Physical Quantities",
    "Plane angle = $\\frac{Arc}{Radius}=\\frac{[L]}{[L]}{\\longrightarrow}^{}$ Unit = Radian\n\n$=[{M}^0{L}^0{T}^0]$\nSolid angle = $\\frac{Area}{{(Radius)}^2}{\\longrightarrow}^{}$ Unit = Steradian\n\n$=\\frac{{L}^2}{{L}^2}=[{M}^0{L}^0{T}^0]$\n\n$\\therefore$ Both have units but no dimensions."
  ],
  [
    "The area of a rectangular field (in m[[SUP:2]]) of length 55.3 m and breadth 25 m after rounding off the value for correct significant digits is",
    [
      "138 $\\times$ 10[[SUP:1]]",
      "1382",
      "1382.5",
      "14 $\\times$ 10[[SUP:2]]"
    ],
    4,
    "NEET 2022 Phase 1 · Significant Figures",
    "Area = Length $\\times$ Breadth\n\n= 55.3 $\\times$ 25 m[[SUP:2]]\n\n= 1382.5 m[[SUP:2]]\n\n= 14 $\\times$ 10[[SUP:2]] m[[SUP:2]] (Rounding off of two significant figures)"
  ],
  [
    "If E and G respectively denote energy and gravitational constant, then $\\frac{E}{G}$ has the dimensions of :",
    [
      "[M[[SUP:2]]] [L[[SUP:$-$2]]] [T[[SUP:$-$1]]]",
      "[M[[SUP:2]]] [L[[SUP:$-$1]]] [T[[SUP:0]]]",
      "[M] [L[[SUP:$-$1]]] [T[[SUP:$-$1]]]",
      "[M] [L[[SUP:0]]] [T[[SUP:0]]]"
    ],
    2,
    "NEET 2021 · Dimensions of Physical Quantities",
    "E = energy = [ML[[SUP:2]]T[[SUP:$-$2]]]\n\nG = Gravitational constant = [M[[SUP:$-$1]]L[[SUP:3]]T[[SUP:$-$2]]]\n\nSo, $\\frac{E}{G}=\\frac{[E]}{[G]}=\\frac{M{L}^2{T}^{-2}}{{M}^{-1}{L}^3{T}^{-2}}=[{M}^2{L}^{-1}{T}^0]$"
  ],
  [
    "A screw gauge gives the following readings when used to measure the diameter of a wire\n\nMain scale reading : 0 mm\n\nCircular scale reading : 52 divisions\n\nGiven that 1 mm on main scale corresponds to 100 divisions on the circular scale. The diameter of the wire from the above data is :",
    [
      "0.052 cm",
      "0.52 cm",
      "0.026 cm",
      "0.26 cm"
    ],
    1,
    "NEET 2021 · Screw Gauge",
    "L.C. = $\\frac{Pitch}{CSD}$\n\n$=\\frac{1mm}{100}$ = 0.01 mm = 0.001 cm\n\nDiameter = M.S. + CSR(L.C)\n\n= 0 + 52 (0.001)\n\n= 0.052 cm"
  ],
  [
    "If force [F], acceleration [A] and time [T] are chosen as the fundamental physical quantities. Find the dimensions of energy.",
    [
      "[F] [A[[SUP:$-$1]]] [T]",
      "[F] [A] [T]",
      "[F] [A] [T[[SUP:2]]]",
      "[F] [A] [T[[SUP:$-$1]]]"
    ],
    3,
    "NEET 2021 · Dimensions of Physical Quantities",
    "E $\\propto$ F[[SUP:a]] A[[SUP:b]] T[[SUP:c]]\n\n[M[[SUP:1]]L[[SUP:2]]T[[SUP:$-$2]]] $\\propto$ [M[[SUP:1]]L[[SUP:1]]T[[SUP:$-$2]]][[SUP:a]] [LT[[SUP:$-$2]]][[SUP:b]] [T][[SUP:c]]\n\n[ML[[SUP:2]]T[[SUP:–2]]] $\\propto$ [M[[SUP:a]] L[[SUP:a + b]] T[[SUP:–2a – 2b + c]]]\n\na = 1\n\na + b = 2 $\\Rightarrow$ b = 1\n\n$-$2a $-$ 2b + c = $-$ 2\n\n$\\Rightarrow$ c = 2\n\na = 1, b = 1, c = 2\n\nE $\\propto$ [F] [A] [T[[SUP:2]]]"
  ],
  [
    "Time intervals measured by a clock give the following readings :\n\n1.25 s, 1.24 s, 1.27 s, 1.21 s and 1.28 s\n\nWhat is the percentage relative error of the observations?",
    [
      "$1.6\\%$",
      "$2\\%$",
      "$4\\%$",
      "$16\\%$"
    ],
    1,
    "NEET 2020 Phase 2 · Errors in Measurement",
    "Mean value: $\\bar{t}=\\frac{1.25+1.24+1.27+1.21+1.28}{5}=\\frac{6.25}{5}=1.25\\ \\mathrm{s}$.\n\nAbsolute errors: $0,\\ 0.01,\\ 0.02,\\ 0.04,\\ 0.03\\ \\mathrm{s}$.\n\nMean absolute error: $\\Delta\\bar{t}=\\frac{0.10}{5}=0.02\\ \\mathrm{s}$.\n\nPercentage relative error $=\\frac{\\Delta\\bar{t}}{\\bar{t}}\\times 100=\\frac{0.02}{1.25}\\times 100=1.6\\%$."
  ],
  [
    "The angle of 1′ (minute of arc) in radian is nearly equal to",
    [
      "$1.75\\times{10}^{-2}\\ \\mathrm{rad}$",
      "$2.91\\times{10}^{-4}\\ \\mathrm{rad}$",
      "$4.85\\times{10}^{-4}\\ \\mathrm{rad}$",
      "$4.80\\times{10}^{-6}\\ \\mathrm{rad}$"
    ],
    2,
    "NEET 2020 Phase 2 · Unit of Physical Quantities",
    "$1'={(\\frac{1}{60})}^{\\circ}$ and ${1}^{\\circ}=\\frac{\\pi}{180}\\ \\mathrm{rad}$\n\n$1'=\\frac{1}{60}\\times\\frac{\\pi}{180}\\ \\mathrm{rad}=\\frac{3.1416}{10800}\\ \\mathrm{rad}$\n\n$1'\\approx 2.91\\times{10}^{-4}\\ \\mathrm{rad}$"
  ],
  [
    "A screw gauge has least count of 0.01 mm and there are 50 divisions in its circular scale.\nThe pitch of the screw gauge is :",
    [
      "0.25 mm",
      "0.5 mm",
      "1.0 mm",
      "0.01 mm"
    ],
    2,
    "NEET 2020 Phase 1 · Screw Gauge",
    "Least count of screw gauge\n\n= $\\frac{Pitch}{No\\ of\\ divisions\\ on\\ circular\\ scale}$\n\n0.01 mm = $\\frac{Pitch}{50}$\n\nPitch = 0.5 mm"
  ],
  [
    "Taking into account of the significant figures, what is the value of $9.99m-0.0099m$?",
    [
      "9.98 m",
      "9.980 m",
      "9.9 m",
      "9.9801 m"
    ],
    1,
    "NEET 2020 Phase 1 · Significant Figures",
    "$9.99-0.0099$ = 9.9801 m\nHere, 9.99 is having the least number of decimal places of two, so answer should also have only two decimal places. So answer is 9.98 m."
  ],
  [
    "Dimensions of stress are :",
    [
      "$[M{L}^2{T}^{-2}]$",
      "$[M{L}^0{T}^{-2}]$",
      "$[M{L}^{-1}{T}^{-2}]$",
      "$[M{L}^{}{T}^{-2}]$"
    ],
    3,
    "NEET 2020 Phase 1 · Dimensions of Physical Quantities",
    "$Stress=\\frac{Force}{Area}$\n\n$=[\\frac{ML{T}^{-2}}{{L}^2}]=[M{L}^{-1}{T}^{-2}]$"
  ],
  [
    "The energy required to break one bond in DNA is 10[[SUP:-20]] J. This value in eV is nearly :",
    [
      "0.6",
      "0.06",
      "0.006",
      "6"
    ],
    2,
    "NEET 2020 Phase 1 · Unit of Physical Quantities",
    "$1eV=1.6\\times{10}^{-19}J$\n\n$1J=\\frac{1}{1.6\\times{10}^{-19}}eV$\n\n${10}^{-20}J=\\frac{{10}^{-20}}{1.6\\times{10}^{-19}}eV$\n\n= 0.06 eV"
  ],
  [
    "The main scale of a vernier callipers has $n$ divisions/cm. $n$ divisions of the vernier scale coincide with $(n-1)$ divisions of main scale. The least count of the vernier callipers is,",
    [
      "$\\frac{1}{n(n+1)}\\ \\mathrm{cm}$",
      "$\\frac{1}{(n+1)(n-1)}\\ \\mathrm{cm}$",
      "$\\frac{1}{n}\\ \\mathrm{cm}$",
      "$\\frac{1}{{n}^2}\\ \\mathrm{cm}$"
    ],
    4,
    "NEET 2019 (Odisha) · Vernier Calipers",
    "$1\\ \\mathrm{MSD}=\\frac{1}{n}\\ \\mathrm{cm}$\n\n$n\\ \\mathrm{VSD}=(n-1)\\ \\mathrm{MSD}\\Rightarrow 1\\ \\mathrm{VSD}=\\frac{n-1}{n}\\ \\mathrm{MSD}$\n\n$\\mathrm{LC}=1\\ \\mathrm{MSD}-1\\ \\mathrm{VSD}=\\frac{1}{n}\\ \\mathrm{MSD}=\\frac{1}{n}\\times\\frac{1}{n}\\ \\mathrm{cm}=\\frac{1}{{n}^2}\\ \\mathrm{cm}$"
  ],
  [
    "In an experiment, the percentage of error occurred in the measurement of physical quantities A, B, C and D are 1%, 2 %, 3 % and 4 % respectively. Then the maximum percentage of error in the measurement X, where\n\nX = $\\frac{{A}^2{B}^{1/2}}{{C}^{1/3}{D}^3}$, will be :",
    [
      "16%",
      "-10%",
      "10%",
      "$(\\frac{3}{13})$%"
    ],
    1,
    "NEET 2019 · Errors in Measurement",
    "Given,\n\nX = $\\frac{{A}^2{B}^{1/2}}{{C}^{1/3}{D}^3}$\n\n$\\frac{\\Delta X}{X}=\\frac{2\\Delta A}{A}+\\frac{1}{2}\\frac{\\Delta B}{B}+\\frac{1}{3}\\frac{\\Delta C}{C}+3\\frac{\\Delta D}{D}$\n\n$\\Rightarrow$ $\\frac{\\Delta X}{X}\\times 100=2(1\\%)+\\frac{1}{2}(2\\%)+\\frac{1}{3}(3\\%)+3(4\\%)$ = 16 %"
  ],
  [
    "A student measured the diameter of a small\nsteel ball using a screw gauge of least count\n0.001 cm. The main scale reading is 5 mm and\nzero of circular scale division coincides with\n25 divisions above the reference level. If screw\ngauge has a zero error of –0.004 cm, the correct\ndiameter of the ball is",
    [
      "0.521 cm",
      "0.525 cm",
      "0.053 cm",
      "0.529 cm"
    ],
    4,
    "NEET 2018 · Screw Gauge",
    "Diameter of the ball\n\n= MSR + CSR × (Least count) – Zero error\n\n= 5 mm + 25 × 0.001 cm – (–0.004) cm\n\n= 0.5 cm + 25 × 0.001 cm – (–0.004) cm = 0.529 cm."
  ],
  [
    "A physical quantity of the dimensions of length that can be formed out of c, G and $\\frac{{e}^2}{4\\pi{\\varepsilon}_0}$ is [c is velocity of light, G is the universal constant of gravitation and e is charge]",
    [
      "${c}^2{[G-\\frac{{e}^2}{4\\pi{\\varepsilon}_0}]}^{1/2}$",
      "$\\frac{1}{{c}^2}{[\\frac{{e}^2}{G4\\pi{\\varepsilon}_0}]}^{1/2}$",
      "$\\frac{1}{c}G\\frac{{e}^2}{4\\pi{\\varepsilon}_0}$",
      "$\\frac{1}{{c}^2}{[G\\frac{{e}^2}{4\\pi{\\varepsilon}_0}]}^{1/2}$"
    ],
    4,
    "NEET 2017 · Dimensions of Physical Quantities",
    "Dimension of\n\n$\\frac{{e}^2}{4\\pi{\\varepsilon}_0}$ = [ F$\\times$ d[[SUP:2]] ] = [ML[[SUP:3]]T[[SUP:-2]]]\n\nDimension of G = [M[[SUP:-1]]L[[SUP:3]]T[[SUP:-2]]],\n\nDimension of c = [LT[[SUP:-1]]]\n\nNow assume dimension of length is related as,\n\nL = [c][[SUP:x]][G][[SUP:y]][$\\frac{{e}^2}{4\\pi{\\varepsilon}_0}$][[SUP:z]]\n\n$\\therefore$ [L[[SUP:1]]] = [ML[[SUP:3]]T[[SUP:-2]]][[SUP:z]]\n[M[[SUP:-1]]L[[SUP:3]]T[[SUP:-2]]][[SUP:y]] [LT[[SUP:-1]]][[SUP:x]]\n\nComparing both sides and solving we get,\n\nx = -2, y = $\\frac{1}{2}$, z = $\\frac{1}{2}$\n\n$\\therefore$ L = $\\frac{1}{{c}^2}{[G\\frac{{e}^2}{4\\pi{\\varepsilon}_0}]}^{1/2}$"
  ],
  [
    "Planck's constant (h), speed of light in vacuum (c) and Newton's gravitional constant (G) are three fundamental constants. Which of the following combinations of these has the dimension of length ?",
    [
      "$\\frac{\\sqrt{hG}}{{c}^{3/2}}$",
      "$\\frac{\\sqrt{hG}}{{c}^{5/2}}$",
      "$\\sqrt{\\frac{hc}{G}}$",
      "$\\sqrt{\\frac{Gc}{{h}^{3/2}}}$"
    ],
    1,
    "NEET 2016 Phase 2 · Dimensions of Physical Quantities",
    "According to question,\n\nL $\\propto$ h[[SUP:p]] c[[SUP:q]] G[[SUP:r]]\n\n[M[[SUP:0]]LT[[SUP:0]]] = [ML[[SUP:2]]T[[SUP:-1]]][[SUP:p]] [LT[[SUP:-1]]][[SUP:q]] [M[[SUP:-1]]L[[SUP:3]]T[[SUP:-2]]][[SUP:r]]\n\nEquating power both sides, we get\n\np - r = 0        ......(1)\n\n2p + q + 3r = 1        ......(2)\n\n- p - q - 2r = 0        ......(3)\n\nSolving equation (1), (2), (3), we get\n\np = r = $\\frac{1}{2}$, q = $-\\frac{3}{2}$\n\n$\\therefore$ L = $\\frac{\\sqrt{hG}}{{c}^{3/2}}$"
  ],
  [
    "If dimensions of critical velocity $\\upsilon$[[SUB:c]] of a liquid flowing through a tube are expressed as $[{\\eta}^{x}{\\rho}^{y}{r}^{z}]$ where $\\eta,\\rho$ and r are the coefficient of viscosity of liquid, density of liquid and radius of the tube respectively, then the values of x, y and z are given by",
    [
      "$-$1, $-$1, $-$1",
      "1, 1, 1",
      "1, $-$1, $-$1",
      "$-$1, $-$1, 1"
    ],
    3,
    "AIPMT 2015 · Dimensions of Physical Quantities",
    "$\\upsilon$[[SUB:c]] = $[{\\eta}^{x}{\\rho}^{y}{r}^{z}]$\n\nPut dimensions of various quantities,\n\n[M[[SUP:0]]LT[[SUP:-1]]] = [ML[[SUP:-1]]T[[SUP:-1]]][[SUP:x]] [ML[[SUP:-3]]T[[SUP:0]]][[SUP:y]] [M[[SUP:0]]LT[[SUP:0]]][[SUP:z]]\n\n= [M[[SUP:x + y]] L[[SUP:- x - 3y + z]] T[[SUP:- x]]]\n\nEquating power both sides, we get\n\nx + y = 0;\n\n- x - 3y + z = 1;\n\n- x = - 1\n\nOn solving, we get\n\nx = 1, y = -1, z = -1"
  ],
  [
    "If energy (E), velocity (V) and time (T) are chosen as the fundamental quantities, the dimensional formula of surface tension will be",
    [
      "$[E{V}^{-2}{T}^{-2}]$",
      "$[{E}^{-2}{V}^{-1}{T}^{-3}]$",
      "$[E{V}^{-2}{T}^{-1}]$",
      "$[E{V}^{-1}{T}^{-2}]$"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Dimensions of Physical Quantities",
    "Let surface tension\n\nS =kE[[SUP:$a$]]V[[SUP:b]]T[[SUP:c]]\n\nwhere k is a dimensionless constant\n\nWriting the dimensions on both sides,\n\n$[\\frac{ML{T}^{-2}}{L}]$ = ${[M{L}^2{T}^{-2}]}^{a}$${[L{T}^{-1}]}^{b}$${[T]}^{c}$\n\n$[M{L}^0{T}^{-2}]$ = $[{M}^{a}{L}^{2a+b}{T}^{-2a-b+c}]$\n\nComparing both sides of the equation we get,\n\n$a$ = 1                   ....(1)\n\n2$a$ + b = 0            ....(2)\n\n-2$a$ - b + c = - 2            ....(3)\n\nSolving equation (1), (2) and (3), we get\n\n$a$ = 1, b = - 2, c = - 2\n\n$\\therefore$ Dimension of surface tension = $[E{V}^{-2}{T}^{-2}]$"
  ],
  [
    "If force (F), velocity (V) and time (T) are taken as fundamental units, then dimensions of mass are",
    [
      "$[FV{T}^{-1}]$",
      "$[FV{T}^{-2}]$",
      "$[F{V}^{-1}{T}^{-1}]$",
      "$[F{V}^{-1}T]$"
    ],
    4,
    "AIPMT 2014 · Dimensions of Physical Quantities",
    "Let mass\n\nm =kF[[SUP:$a$]]V[[SUP:b]]T[[SUP:c]]\n\nwhere k is a dimensionless constant\n\nWriting the dimensions on both sides, we get\n\n$[M{L}^0{T}^0]$ = ${[ML{T}^{-2}]}^{a}$${[L{T}^{-1}]}^{b}$${[T]}^{c}$\n\n$[M{L}^0{T}^0]$ = $[{M}^{a}{L}^{a+b}{T}^{-2a-b+c}]$\n\nComparing both sides of the equation we get,\n\n$a$ = 1                   ....(1)\n\n2$a$ + b = 0            ....(2)\n\n-2$a$ - b + c = 0            ....(3)\n\nSolving equation (1), (2) and (3), we get\n\n$a$ = 1, b = - 1, c = 1\n\n$\\therefore$ Dimension of mass = $[F{V}^{-1}T]$"
  ],
  [
    "The pair of quantities having same dimensions is",
    [
      "Impulse and Surface Tension",
      "Angular momentum and Work",
      "Work and Torque",
      "Young's modulus and Energy"
    ],
    3,
    "NEET 2013 (Karnataka) · Dimensions of Physical Quantities",
    "Work = Force $\\times$ distance = [MLT[[SUP:-2]]][L] = [ML[[SUP:2]]T[[SUP:-2]]]\n\nTorque = Force $\\times$ Force arm = [MLT[[SUP:-2]]][L] = [ML[[SUP:2]]T[[SUP:-2]]]"
  ],
  [
    "If an experiment four quantities a, b, c and d are measured with percentage error 1%, 2%, 3% and 4% respectively.\n\nQuantity P is calculated as follows P $=\\frac{{a}^3{b}^2}{cd}$ % error in P is",
    [
      "7%",
      "4%",
      "14%",
      "10%"
    ],
    3,
    "NEET 2013 · Errors in Measurement",
    "Given P $=\\frac{{a}^3{b}^2}{cd}$\n\n% error in P :\n\n$\\frac{\\Delta P}{P}\\times 100$ = $[3\\frac{\\Delta a}{a}+2\\frac{\\Delta b}{b}+\\frac{\\Delta c}{c}+\\frac{\\Delta d}{d}]\\times 100$\n\n= 3 $\\times$ 1% + 2 $\\times$ 2% + 3% + 4% = 14%"
  ],
  [
    "The dimensions of ${({\\mu}_0{\\varepsilon}_0)}^{-1/2}$ are",
    [
      "$[{L}^{1/2}{T}^{-1/2}]$",
      "$[{L}^{-1}T]$",
      "$[L{T}^{-1}]$",
      "$[{L}^{1/2}{T}^{1/2}]$"
    ],
    3,
    "AIPMT 2012 Mains · Dimensions of Physical Quantities",
    "${({\\mu}_0{\\varepsilon}_0)}^{-1/2}$ = $\\frac{1}{\\sqrt{{\\mu}_0{\\varepsilon}_0}}$ = Speed of light in vacuum = c\n\nSo the dimension of ${({\\mu}_0{\\varepsilon}_0)}^{-1/2}$ = [c] =[LT[[SUP:-1]]]"
  ],
  [
    "The damping force on an oscillator is directly proportional to the velocity. The units of the constant of proportionality are",
    [
      "kg m s[[SUP:$-$1]]",
      "kg m s[[SUP:$-$2]]",
      "kg s[[SUP:$-$1]]",
      "kg s"
    ],
    3,
    "AIPMT 2012 Prelims · Unit of Physical Quantities",
    "According to the question,\n\nDamping force, F $\\propto$ v\n\n$\\Rightarrow$ F = kv\n\nwhere k is constant of proportionality.\n\n$\\therefore$ k = $\\frac{F}{v}$ = $\\frac{N}{m{s}^{-1}}$ = $\\frac{kgm{s}^{-2}}{m{s}^{-1}}$ = $kg{s}^{-1}$"
  ],
  [
    "The density of a material in CGS system of units is 4 g cm[[SUP:$-$3]]. In a system of units in which unit of length is 10 cm and unit of mass is 100 g, the value of density of material will be",
    [
      "0.04",
      "0.4",
      "40",
      "400"
    ],
    3,
    "AIPMT 2011 Mains · Unit of Physical Quantities",
    "In CGS system,\n\nDensity = 4$\\frac{g}{c{m}^3}$\n\nWhen unit of mass is 100g and unit of length is 10 cm, then\n\nDensity = x $\\frac{100g}{{(10cm)}^3}$\n\n$\\therefore$ 4$\\frac{g}{c{m}^3}$ = x $\\frac{100g}{{(10cm)}^3}$\n\n$\\Rightarrow$ x = 40 unit"
  ],
  [
    "The dimensions of ${({\\mu}_0{\\varepsilon}_0)}^{-1/2}$ are",
    [
      "$[{L}^{1/2}{T}^{-1/2}]$",
      "$[{L}^{-1}T]$",
      "$[L{T}^{-1}]$",
      "$[{L}^{1/2}{T}^{1/2}]$"
    ],
    3,
    "AIPMT 2011 Prelims · Dimensions of Physical Quantities",
    "${({\\mu}_0{\\varepsilon}_0)}^{-1/2}$ = $\\frac{1}{\\sqrt{{\\mu}_0{\\varepsilon}_0}}$ = Speed of light in vacuum = c\n\nSo the dimension of ${({\\mu}_0{\\varepsilon}_0)}^{-1/2}$ = [c] =[LT[[SUP:-1]]]"
  ],
  [
    "A student measures the distance traversed in free fall of a body, initially at rest, in a given time. He uses this data to estimate g, the acceleration due to gravity. If the maximum percentage errors in measurement of the distance and the time are e[[SUB:1]] and e[[SUB:2]] respectively, the percentage error in the estimation of g is",
    [
      "e[[SUB:2]] $-$ e[[SUB:1]]",
      "e[[SUB:1]] + 2e[[SUB:2]]",
      "e[[SUB:1]] + e[[SUB:2]]",
      "e[[SUB:1]] $-$ 2e[[SUB:2]]"
    ],
    2,
    "AIPMT 2010 Mains · Errors in Measurement",
    "Initially body is at rest.\n\n$\\therefore$ $h=\\frac{1}{2}g{t}^2$\n\n$\\Rightarrow$ $g=\\frac{2h}{{t}^2}$\n\nMaximum percentage error,\n\n$\\frac{\\Delta g}{g}\\times 100=[\\frac{\\Delta h}{h}+2\\frac{\\Delta t}{t}]\\times 100$\n\nGiven that\n\n$\\frac{\\Delta h}{h}\\times 100$ = e[[SUB:1]]\n\nand $\\frac{\\Delta t}{t}\\times 100$ = e[[SUB:2]]\n\n$\\therefore$ $\\frac{\\Delta g}{g}\\times 100$ = e[[SUB:1]] + 2e[[SUB:2]]"
  ],
  [
    "The dimension of $\\frac{1}{2}{\\varepsilon}_0{E}^2$, where ${\\varepsilon}_0$ is permittivity of free space and E is electric field, is",
    [
      "ML[[SUP:2]]T[[SUP:$-$2]]",
      "ML[[SUP:$-$1]]T[[SUP:$-$2]]",
      "ML[[SUP:2]]T[[SUP:$-$1]]",
      "MLT[[SUP:$-$1]]"
    ],
    2,
    "AIPMT 2010 Prelims · Dimensions of Physical Quantities",
    "$\\frac{1}{2}{\\varepsilon}_0{E}^2$ = Energy density of an electric field E\n\nAlso Energy density = $\\frac{Energy}{Volume}$ = $\\frac{[M{L}^2{T}^{-2}]}{[{L}^3]}$ = $[M{L}^{-1}{T}^{-2}]$"
  ],
  [
    "If the dimensions of a physical quantity are given by M[[SUP:a]]L[[SUP:b]]T[[SUP:c]], then the physical quantity will be",
    [
      "velocity if   a = 1, b = 0, c = $-$1",
      "acceleration if   a = 1, b = 1, c = $-$2",
      "force if   a = 0, b = $-$1, c = $-$2",
      "pressure if   a = 1, b = $-$1, c = $-$2"
    ],
    4,
    "AIPMT 2009 · Dimensions of Physical Quantities",
    "Velocity = [LT[[SUP:-1]]] so a = 0, b = 1, c = -1\n\nAcceleration = [LT[[SUP:-2]]] so a = 0, b = 1, c = -2\n\nForce = [MLT[[SUP:-2]]] so a = 1, b = 1, c = -2\n\nPressure = $\\frac{force}{Area}=\\frac{[ML{T}^{-2}]}{[{L}^2]}=[M{L}^{-1}{T}^{-2}]$,\n\nso a = 1, b = - 1, c = - 2"
  ],
  [
    "If the error in the measurement of radius of a sphere is 2%, then the error in the determination of volume of the sphere will be",
    [
      "8%",
      "2%",
      "4%",
      "6%"
    ],
    4,
    "AIPMT 2008 · Errors in Measurement",
    "As we know,\n\n$V=\\frac{4}{3}\\pi{R}^3$\n\n$\\therefore$ $\\frac{dV}{V}=3\\frac{dR}{R}$\n\nError in the dimension of the volume is = 3 $\\times$ 2% = 6 %"
  ],
  [
    "Which two of the following five physical parameters have the same dimensions ?\n\n1. Energy density\n\n2. Refractive index\n\n3. Dielectric constant\n\n4. Young's modulus\n\n5. Magnetic field",
    [
      "1 and 4",
      "1 and 5",
      "2 and 4",
      "3 and 5"
    ],
    1,
    "AIPMT 2008 · Dimensions of Physical Quantities",
    "Energy density = $\\frac{[M{L}^2{T}^{-2}]}{[{L}^3]}=[M{L}^{-1}{T}^{-2}]$\n\nYoung's Modulus(Y) = $\\frac{F}{A}\\times\\frac{l}{\\Delta l}$\n\n$\\Rightarrow$ [Y] = $\\frac{[ML{T}^{-2}]}{[{L}^2]}\\frac{[L]}{[L]}$ = $[M{L}^{-1}{T}^{-2}]$"
  ],
  [
    "Dimensions of resistance in an electrical circuit, in terms of dimension of mass M, of length L, of time T and of current I, would be",
    [
      "[ML[[SUP:2]]T[[SUP:$-$2]]]",
      "[ML[[SUP:2]]T[[SUP:$-$1]]I[[SUP:$-$1]]]",
      "[ML[[SUP:2]]T[[SUP:$-$3]]I[[SUP:$-$2]]]",
      "[ML[[SUP:2]]T[[SUP:$-$3]]I[[SUP:$-$1]]]"
    ],
    3,
    "AIPMT 2007 · Dimensions of Physical Quantities",
    "We know,\n\n$R=\\frac{V}{I}$\n\n$\\therefore$ $[R]=\\frac{[V]}{[I]}$ = $\\frac{[M{L}^2{T}^{-3}{I}^{-1}]}{[I]}$ = $[M{L}^2{T}^{-3}{I}^{-2}]$"
  ],
  [
    "The velocity v of a particle at time t is given by v = at + $\\frac{b}{t+c}$, where a, b and c are constants. The dimensions of a, b and c are",
    [
      "[L], [LT] and [LT[[SUP:$-$2]]]",
      "[LT[[SUP:$-$2]]], [L] and [T]",
      "[L[[SUP:2]]], [T] and [LT[[SUP:$-$2]]]",
      "[LT[[SUP:$-$2]]], and [LT] and [L]"
    ],
    2,
    "AIPMT 2006 · Dimensions of Physical Quantities",
    "Given, v = at + $\\frac{b}{t+c}$\n\nDimension of at = Dimension of velocity v\n\n$\\therefore$ [at] = [LT[[SUP:-1]]]\n\n$\\Rightarrow$ [a] = $\\frac{[L{T}^{-1}]}{[T]}$ = [LT[[SUP:-2]]]\n\nAs c is added to t,\n\n$\\therefore$ [c] = [T]\n\n$\\frac{[b]}{[T]}$ = [LT[[SUP:-1]]]\n\n$\\therefore$ [b] = [L]"
  ],
  [
    "The ratio of the dimensions of Planck's constant and that of moment of inertia is the dimensions of",
    [
      "time",
      "frequency",
      "angular momentum",
      "velocity"
    ],
    2,
    "AIPMT 2005 · Dimensions of Physical Quantities",
    "Planck constant (h) = $\\frac{E\\lambda}{c}$ = $\\frac{[M{L}^2{T}^{-2}][L]}{[L{T}^{-1}]}$ = [ML[[SUP:2]]T[[SUP:-1]]]\n\nMoment of inertia (I) = mr[[SUP:2]] = [ML[[SUP:2]]]\n\n$\\therefore$ $\\frac{h}{I}=$ $\\frac{[M{L}^2{T}^{-1}]}{[M{L}^2]}$ = [T[[SUP:-1]]] = frequency"
  ],
  [
    "The dimensions of universal gravitational constant are",
    [
      "[M[[SUP:$-$1]]L[[SUP:3]]T[[SUP:$-$2]]]",
      "[ML[[SUP:2]]T[[SUP:$-$1]]]",
      "[M[[SUP:$-$2]]L[[SUP:3]]T[[SUP:$-$2]]]",
      "[M[[SUP:$-$2]]L[[SUP:2]]T[[SUP:$-$1]]]"
    ],
    1,
    "AIPMT 2004 · Dimensions of Physical Quantities",
    "F = $\\frac{G{m}_1{m}_2}{{r}^2}$\n\n$\\Rightarrow$ G = $\\frac{F\\times{r}^2}{{m}_1{m}_2}$\n\n$\\therefore$ Dimension of G = $\\frac{[ML{T}^{-2}][{L}^2]}{[M][M]}$ = $[{M}^{-1}{L}^3{T}^{-2}]$"
  ],
  [
    "The unit of permittivity of free space, ${\\varepsilon}_0$, is",
    [
      "coulomb/newton-metre",
      "newton-metre[[SUP:2]]/coulomb[[SUP:2]]",
      "coulomb[[SUP:2]]/newton-metre[[SUP:2]]",
      "coulomb[[SUP:2]]/(newton-metre)[[SUP:2]]"
    ],
    3,
    "AIPMT 2004 · Unit of Physical Quantities",
    "F = $\\frac{1}{4\\pi{\\varepsilon}_0}\\frac{{q}^2}{{r}^2}$\n\n$\\Rightarrow$ ${\\varepsilon}_0=\\frac{{q}^2}{4\\pi F{r}^2}$\n\n$\\therefore$ Unit of ${\\varepsilon}_0$ = coulomb[[SUP:2]]/newton-metre[[SUP:2]]"
  ],
  [
    "The dimensions of Planck's constant equals to that of",
    [
      "energy",
      "momentum",
      "angular momentum",
      "power"
    ],
    3,
    "AIPMT 2001 · Dimensions of Physical Quantities",
    "Planck constant (h) = $\\frac{E\\lambda}{c}$ = $\\frac{[M{L}^2{T}^{-2}][L]}{[L{T}^{-1}]}$ = [ML[[SUP:2]]T[[SUP:-1]]]\n\nAngular momentum (L) = I$\\times$$\\omega$ = [ML[[SUP:2]]][T[[SUP:-1]]] = [ML[[SUP:2]]T[[SUP:-1]]]"
  ],
  [
    "Which pair do not have equal dimensions ?",
    [
      "Energy and torque",
      "Force and impulse",
      "Angular momentum and Planck constant",
      "Elastic modulus and pressure."
    ],
    2,
    "AIPMT 2000 · Dimensions of Physical Quantities",
    "Dimension of force = [MLT[[SUP:-2]]]\n\nDimension of impulse = [MLT[[SUP:-1]]]\n\nSo both of them have different dimensions."
  ],
  [
    "The dimensional formula for magnetic flux is",
    [
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}{\\mathrm{A}}^{-1}]$",
      "$[{\\mathrm{ML}}^3{\\mathrm{T}}^{-2}{\\mathrm{A}}^{-2}]$",
      "$[{\\mathrm{M}}^0{\\mathrm{L}}^{-2}{\\mathrm{T}}^2{\\mathrm{A}}^{-2}]$",
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-1}{\\mathrm{A}}^2]$"
    ],
    1,
    "AIPMT 1999 · Dimensions of Physical Quantities",
    "Magnetic flux $\\phi=BA$, and from $F=qvB$: $B=\\frac{F}{qv}$.\n\n$[B]=\\frac{[{\\mathrm{MLT}}^{-2}]}{[\\mathrm{AT}][{\\mathrm{LT}}^{-1}]}=[{\\mathrm{MT}}^{-2}{\\mathrm{A}}^{-1}]$\n\n$[\\phi]=[B][A]=[{\\mathrm{MT}}^{-2}{\\mathrm{A}}^{-1}][{\\mathrm{L}}^2]=[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}{\\mathrm{A}}^{-1}]$"
  ],
  [
    "An equation is given here $(P+\\frac{a}{{V}^2})=b\\frac{\\theta}{V}$ where $P$ = Pressure, $V$ = Volume and $\\theta$ = Absolute temperature. If $a$ and $b$ are constants, the dimensions of $a$ will be",
    [
      "$[{\\mathrm{ML}}^{-5}{\\mathrm{T}}^{-1}]$",
      "$[{\\mathrm{ML}}^5{\\mathrm{T}}^1]$",
      "$[{\\mathrm{ML}}^5{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{M}}^{-1}{\\mathrm{L}}^5{\\mathrm{T}}^2]$"
    ],
    3,
    "AIPMT 1996 · Dimensions of Physical Quantities",
    "Only quantities of the same dimensions can be added, so $\\frac{a}{{V}^2}$ has the dimensions of pressure.\n\n$[a]=[P][{V}^2]=[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}][{\\mathrm{L}}^6]=[{\\mathrm{ML}}^5{\\mathrm{T}}^{-2}]$"
  ],
  [
    "The density of a cube is measured by measuring its mass and length of its sides. If the maximum error in the measurement of mass and lengths are 3% and 2% respectively, the maximum error in the measurement of density would be",
    [
      "12%",
      "14%",
      "7%",
      "9%"
    ],
    4,
    "AIPMT 1996 · Errors in Measurement",
    "Density of the cube: $\\rho=\\frac{m}{{L}^3}$\n\nMaximum fractional error: $\\frac{\\Delta\\rho}{\\rho}=\\frac{\\Delta m}{m}+3\\frac{\\Delta L}{L}$\n\nPercentage error $=3\\%+3\\times 2\\%=9\\%$"
  ],
  [
    "The dimensions of impulse are equal to that of",
    [
      "pressure",
      "linear momentum",
      "force",
      "angular momentum"
    ],
    2,
    "AIPMT 1996 · Dimensions of Physical Quantities",
    "Impulse $=F\\Delta t$, which equals the change in linear momentum.\n\n$[F\\Delta t]=[{\\mathrm{MLT}}^{-2}][\\mathrm{T}]=[{\\mathrm{MLT}}^{-1}]$, the dimensions of linear momentum $mv$.\n\nPressure $[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$, force $[{\\mathrm{MLT}}^{-2}]$ and angular momentum $[{\\mathrm{ML}}^2{\\mathrm{T}}^{-1}]$ are different."
  ],
  [
    "Which of the following dimensions will be the same as that of time?",
    [
      "$\\frac{L}{R}$",
      "$\\frac{C}{L}$",
      "$LC$",
      "$\\frac{R}{L}$"
    ],
    1,
    "AIPMT 1996 · Dimensions of Physical Quantities",
    "In an $L$-$R$ circuit the current grows as $I={I}_0(1-{e}^{-Rt/L})$; the exponent is dimensionless, so $[\\frac{L}{R}]=[\\mathrm{T}]$.\n\n$\\frac{R}{L}$ therefore has dimensions $[{\\mathrm{T}}^{-1}]$.\n\nIn an $L$-$C$ circuit $\\omega=\\frac{1}{\\sqrt{LC}}$, so $[LC]=[{\\mathrm{T}}^2]$.\n\n$\\sqrt{L/C}$ has the dimensions of resistance, so $[\\frac{C}{L}]=[{R}^{-2}]$, not time."
  ],
  [
    "Which of the following is a dimensional constant?",
    [
      "Relative density",
      "Gravitational constant",
      "Refractive index",
      "Poisson ratio"
    ],
    2,
    "AIPMT 1995 · Dimensions of Physical Quantities",
    "Relative density, refractive index and Poisson's ratio are ratios of two like quantities, so they are dimensionless.\n\nGravitational constant $G=\\frac{F{r}^2}{{m}_1{m}_2}$ has a fixed value with dimensions $[{\\mathrm{M}}^{-1}{\\mathrm{L}}^3{\\mathrm{T}}^{-2}]$, so it is a dimensional constant."
  ],
  [
    "The dimensions of $RC$ is",
    [
      "square of time",
      "square of inverse time",
      "time",
      "inverse time"
    ],
    3,
    "AIPMT 1995 · Dimensions of Physical Quantities",
    "$R=\\frac{V}{I}$ and $C=\\frac{q}{V}$, so $RC=\\frac{V}{I}\\cdot\\frac{q}{V}=\\frac{q}{I}$\n\nSince $q=It$, $\\frac{q}{I}$ has the dimensions of time: $[RC]=[\\mathrm{T}]$ (the time constant of an $RC$ circuit)."
  ],
  [
    "Percentage errors in the measurement of mass and speed are 2% and 3% respectively. The error in the estimate of kinetic energy obtained by measuring mass and speed will be",
    [
      "8%",
      "2%",
      "12%",
      "10%"
    ],
    1,
    "AIPMT 1995 · Errors in Measurement",
    "$K=\\frac{1}{2}m{v}^2\\Rightarrow\\frac{\\Delta K}{K}=\\frac{\\Delta m}{m}+2\\frac{\\Delta v}{v}$\n\nPercentage error in $K=2\\%+2\\times 3\\%=8\\%$"
  ],
  [
    "Which of the following has the dimensions of pressure?",
    [
      "$[{\\mathrm{MLT}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-2}{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{M}}^{-1}{\\mathrm{L}}^{-1}]$"
    ],
    2,
    "AIPMT 1994 · Dimensions of Physical Quantities",
    "Pressure $=\\frac{\\text{Force}}{\\text{Area}}$\n\n$[P]=\\frac{[{\\mathrm{MLT}}^{-2}]}{[{\\mathrm{L}}^2]}=[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$"
  ],
  [
    "Turpentine oil is flowing through a tube of length $l$ and radius $r$. The pressure difference between the two ends of the tube is $P$. The viscosity of oil is given by $\\eta=\\frac{P({r}^2-{x}^2)}{4vl}$ where $v$ is the velocity of oil at a distance $x$ from the axis of the tube. The dimensions of $\\eta$ are",
    [
      "$[{\\mathrm{M}}^0{\\mathrm{L}}^0{\\mathrm{T}}^0]$",
      "$[{\\mathrm{MLT}}^{-1}]$",
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-1}]$"
    ],
    4,
    "AIPMT 1993 · Dimensions of Physical Quantities",
    "$P$ is a pressure, $({r}^2-{x}^2)$ has the dimensions of area, $v$ is a velocity and $l$ is a length.\n\n$[\\eta]=\\frac{[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}][{\\mathrm{L}}^2]}{[{\\mathrm{LT}}^{-1}][\\mathrm{L}]}=[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-1}]$"
  ],
  [
    "The time dependence of a physical quantity $p$ is given by $p={p}_0\\exp(-a{t}^2)$, where $a$ is a constant and $t$ is the time. The constant $a$",
    [
      "is dimensionless",
      "has dimensions $[{\\mathrm{T}}^{-2}]$",
      "has dimensions $[{\\mathrm{T}}^2]$",
      "has dimensions of $p$"
    ],
    2,
    "AIPMT 1993 · Dimensions of Physical Quantities",
    "The exponent of an exponential function must be dimensionless: $[a{t}^2]=[{\\mathrm{M}}^0{\\mathrm{L}}^0{\\mathrm{T}}^0]$\n\n$[a]=\\frac{1}{[{\\mathrm{T}}^2]}=[{\\mathrm{T}}^{-2}]$"
  ],
  [
    "$P$ represents radiation pressure, $c$ represents speed of light and $S$ represents radiation energy striking per unit area per sec. The non zero integers $x$, $y$, $z$ such that ${P}^{x}{S}^{y}{c}^{z}$ is dimensionless are",
    [
      "$x=1,\\ y=1,\\ z=1$",
      "$x=-1,\\ y=1,\\ z=1$",
      "$x=1,\\ y=-1,\\ z=1$",
      "$x=1,\\ y=1,\\ z=-1$"
    ],
    3,
    "AIPMT 1992 · Dimensions of Physical Quantities",
    "$[P]=[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$, $[S]=\\frac{[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}]}{[{\\mathrm{L}}^2][\\mathrm{T}]}=[{\\mathrm{MT}}^{-3}]$, $[c]=[{\\mathrm{LT}}^{-1}]$\n\n$[{P}^{x}{S}^{y}{c}^{z}]=[{\\mathrm{M}}^{\\mathrm{x}+\\mathrm{y}}{\\mathrm{L}}^{-\\mathrm{x}+\\mathrm{z}}{\\mathrm{T}}^{-2\\mathrm{x}-3\\mathrm{y}-\\mathrm{z}}]=[{\\mathrm{M}}^0{\\mathrm{L}}^0{\\mathrm{T}}^0]$\n\n$x+y=0$, $z=x$ and $2x+3y+z=0$; these give $y=-x$, $z=x$.\n\nTaking $x=1$: $x=1,\\ y=-1,\\ z=1$"
  ],
  [
    "The dimensions of universal gravitational constant are",
    [
      "$[{\\mathrm{M}}^{-1}{\\mathrm{L}}^3{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-1}]$",
      "$[{\\mathrm{M}}^{-2}{\\mathrm{L}}^3{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{M}}^{-2}{\\mathrm{L}}^2{\\mathrm{T}}^{-1}]$"
    ],
    1,
    "AIPMT 1992 · Dimensions of Physical Quantities",
    "Newton's law of gravitation: $F=\\frac{G{m}_1{m}_2}{{r}^2}\\Rightarrow G=\\frac{F{r}^2}{{m}_1{m}_2}$\n\n$[G]=\\frac{[{\\mathrm{MLT}}^{-2}][{\\mathrm{L}}^2]}{[{\\mathrm{M}}^2]}=[{\\mathrm{M}}^{-1}{\\mathrm{L}}^3{\\mathrm{T}}^{-2}]$"
  ],
  [
    "A certain body weighs 22.42 g and has a measured volume of 4.7 cc. The possible error in the measurement of mass and volume are 0.01 g and 0.1 cc. Then maximum error in the density will be",
    [
      "22%",
      "2%",
      "0.2%",
      "0.02%"
    ],
    2,
    "AIPMT 1991 · Errors in Measurement",
    "$\\rho=\\frac{m}{V}\\Rightarrow\\frac{\\Delta\\rho}{\\rho}=\\frac{\\Delta m}{m}+\\frac{\\Delta V}{V}$\n\n$\\frac{\\Delta m}{m}=\\frac{0.01}{22.42}\\approx 0.00045$, $\\frac{\\Delta V}{V}=\\frac{0.1}{4.7}\\approx 0.0213$\n\nPercentage error $\\approx(0.00045+0.0213)\\times 100\\approx 2.2\\%\\approx 2\\%$"
  ],
  [
    "The dimensional formula of permeability of free space ${\\mu}_0$ is",
    [
      "$[{\\mathrm{MLT}}^{-2}{\\mathrm{A}}^{-2}]$",
      "$[{\\mathrm{M}}^0{\\mathrm{L}}^1\\mathrm{T}]$",
      "$[{\\mathrm{M}}^0{\\mathrm{L}}^2{\\mathrm{T}}^{-1}{\\mathrm{A}}^2]$",
      "none of these"
    ],
    1,
    "AIPMT 1991 · Dimensions of Physical Quantities",
    "Force per unit length between two long parallel currents: $\\frac{F}{l}=\\frac{{\\mu}_0{I}_1{I}_2}{2\\pi d}\\Rightarrow{\\mu}_0=\\frac{2\\pi Fd}{{I}_1{I}_2l}$\n\n$[{\\mu}_0]=\\frac{[{\\mathrm{MLT}}^{-2}][\\mathrm{L}]}{[{\\mathrm{A}}^2][\\mathrm{L}]}=[{\\mathrm{MLT}}^{-2}{\\mathrm{A}}^{-2}]$"
  ],
  [
    "Which of the following has the dimensions of pressure?",
    [
      "$[{\\mathrm{MLT}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-2}{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{M}}^{-1}{\\mathrm{L}}^{-1}]$"
    ],
    2,
    "AIPMT 1990 · Dimensions of Physical Quantities",
    "Pressure $=\\frac{\\text{Force}}{\\text{Area}}$\n\n$[P]=\\frac{[{\\mathrm{MLT}}^{-2}]}{[{\\mathrm{L}}^2]}=[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$"
  ],
  [
    "The frequency of vibration $f$ of a mass $m$ suspended from a spring of spring constant $k$ is given by a relation $f=a{m}^{x}{k}^{y}$, where $a$ is a dimensionless constant. The values of $x$ and $y$ are",
    [
      "$x=\\frac{1}{2},\\ y=\\frac{1}{2}$",
      "$x=-\\frac{1}{2},\\ y=-\\frac{1}{2}$",
      "$x=\\frac{1}{2},\\ y=-\\frac{1}{2}$",
      "$x=-\\frac{1}{2},\\ y=\\frac{1}{2}$"
    ],
    4,
    "AIPMT 1990 · Dimensions of Physical Quantities",
    "$[f]=[{\\mathrm{T}}^{-1}]$, $[m]=[\\mathrm{M}]$, $[k]=\\frac{[\\text{force}]}{[\\text{length}]}=[{\\mathrm{MT}}^{-2}]$\n\n$[{\\mathrm{M}}^0{\\mathrm{T}}^{-1}]=[\\mathrm{M}{]}^{x}[{\\mathrm{MT}}^{-2}{]}^{y}=[{\\mathrm{M}}^{\\mathrm{x}+\\mathrm{y}}{\\mathrm{T}}^{-2\\mathrm{y}}]$\n\n$-2y=-1\\Rightarrow y=\\frac{1}{2}$; $x+y=0\\Rightarrow x=-\\frac{1}{2}$\n\nThis agrees with $f=\\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$."
  ],
  [
    "According to Newton, the viscous force acting between liquid layers of area $A$ and velocity gradient $\\Delta v/\\Delta Z$ is given by $F=-\\eta A\\frac{\\Delta v}{\\Delta Z}$, where $\\eta$ is constant called coefficient of viscosity. The dimensional formula of $\\eta$ is",
    [
      "$[{\\mathrm{ML}}^{-2}{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{M}}^0{\\mathrm{L}}^0{\\mathrm{T}}^0]$",
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-1}]$"
    ],
    4,
    "AIPMT 1990 · Dimensions of Physical Quantities",
    "$\\eta=\\frac{F}{A(\\Delta v/\\Delta Z)}$ (in magnitude)\n\n$[\\frac{\\Delta v}{\\Delta Z}]=\\frac{[{\\mathrm{LT}}^{-1}]}{[\\mathrm{L}]}=[{\\mathrm{T}}^{-1}]$\n\n$[\\eta]=\\frac{[{\\mathrm{MLT}}^{-2}]}{[{\\mathrm{L}}^2][{\\mathrm{T}}^{-1}]}=[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-1}]$"
  ],
  [
    "If $x=at+b{t}^2$, where $x$ is the distance travelled by the body in kilometers while $t$ is the time in seconds, then the units of $b$ is",
    [
      "$\\mathrm{km}/\\mathrm{s}$",
      "$\\mathrm{km}\\mathrm{s}$",
      "$\\mathrm{km}/{\\mathrm{s}}^2$",
      "$\\mathrm{km}{\\mathrm{s}}^2$"
    ],
    3,
    "AIPMT 1989 · Unit of Physical Quantities",
    "Every term on the right side must have the unit of $x$, i.e. km.\n\n$b{t}^2$ is in km and ${t}^2$ is in ${\\mathrm{s}}^2$, so the unit of $b$ is $\\frac{\\mathrm{km}}{{\\mathrm{s}}^2}=\\mathrm{km}/{\\mathrm{s}}^2$"
  ],
  [
    "Of the following quantities, which one has dimensions different from the remaining three?",
    [
      "Energy per unit volume",
      "Force per unit area",
      "Product of voltage and charge per unit volume",
      "Angular momentum"
    ],
    4,
    "AIPMT 1989 · Dimensions of Physical Quantities",
    "Energy per unit volume: $\\frac{[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}]}{[{\\mathrm{L}}^3]}=[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$\n\nForce per unit area: $\\frac{[{\\mathrm{MLT}}^{-2}]}{[{\\mathrm{L}}^2]}=[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$\n\nVoltage $\\times$ charge is energy ($W=qV$), so its value per unit volume is also $[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$.\n\nAngular momentum: $[mvr]=[{\\mathrm{ML}}^2{\\mathrm{T}}^{-1}]$, which is different from the other three."
  ],
  [
    "Dimensional formula of self inductance is",
    [
      "$[{\\mathrm{MLT}}^{-2}{\\mathrm{A}}^{-2}]$",
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-1}{\\mathrm{A}}^{-2}]$",
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}{\\mathrm{A}}^{-2}]$",
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}{\\mathrm{A}}^{-1}]$"
    ],
    3,
    "AIPMT 1989 · Dimensions of Physical Quantities",
    "Energy stored in an inductor: $U=\\frac{1}{2}L{I}^2\\Rightarrow L=\\frac{2U}{{I}^2}$\n\n$[L]=\\frac{[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}]}{[{\\mathrm{A}}^2]}=[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}{\\mathrm{A}}^{-2}]$"
  ],
  [
    "The dimensional formula of torque is",
    [
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{MLT}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-1}{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-2}{\\mathrm{T}}^{-2}]$"
    ],
    1,
    "AIPMT 1989 · Dimensions of Physical Quantities",
    "Torque $\\tau=rF\\sin\\theta$\n\n$[\\tau]=[\\mathrm{L}][{\\mathrm{MLT}}^{-2}]=[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}]$ (the same as work, though torque is a vector)."
  ],
  [
    "If $C$ and $R$ denote capacitance and resistance, the dimensional formula of $CR$ is",
    [
      "$[{\\mathrm{M}}^0{\\mathrm{L}}^0{\\mathrm{T}}^1]$",
      "$[{\\mathrm{M}}^0{\\mathrm{L}}^0{\\mathrm{T}}^0]$",
      "$[{\\mathrm{M}}^0{\\mathrm{L}}^0{\\mathrm{T}}^{-1}]$",
      "not expressible in terms of MLT"
    ],
    1,
    "AIPMT 1988 · Dimensions of Physical Quantities",
    "$C=\\frac{q}{V}$ and $R=\\frac{V}{I}$, so $CR=\\frac{q}{I}$\n\nSince $q=It$, $[CR]=[\\mathrm{T}]=[{\\mathrm{M}}^0{\\mathrm{L}}^0{\\mathrm{T}}^1]$ (the time constant of an $RC$ circuit)."
  ],
  [
    "The dimensional formula of angular momentum is",
    [
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-2}]$",
      "$[{\\mathrm{ML}}^{-2}{\\mathrm{T}}^{-1}]$",
      "$[{\\mathrm{MLT}}^{-1}]$",
      "$[{\\mathrm{ML}}^2{\\mathrm{T}}^{-1}]$"
    ],
    4,
    "AIPMT 1988 · Dimensions of Physical Quantities",
    "Angular momentum $L=mvr$\n\n$[L]=[\\mathrm{M}][{\\mathrm{LT}}^{-1}][\\mathrm{L}]=[{\\mathrm{ML}}^2{\\mathrm{T}}^{-1}]$"
  ]
];

export const phy01Pyqs: Question[] = buildChapterPyqs('phy-ch1', RAW_PYQS);
