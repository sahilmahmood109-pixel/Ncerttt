import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Water flows in a streamline motion through a horizontal pipe of circular cross-section as shown in the figure. The pressure difference of water between $P$ and $Q$ is $15{\\mathrm{Nm}}^{-2}$. The area of cross-section at $P$ and $Q$ are $40{\\ \\mathrm{cm}}^2$ and $20{\\ \\mathrm{cm}}^2$, respectively. The rate of flow of water through the pipe, in ${\\mathrm{cm}}^3{\\ \\mathrm{s}}^{-1}$, is:\n\n[Take density of water $=1000\\ \\mathrm{kg}{\\ \\mathrm{m}}^{-3}$ ]\n[[IMG:/assets/pyq-diagrams/physics/diag_bf88b36a1dc8.webp]]",
    [
      "400",
      "100",
      "200",
      "300"
    ],
    1,
    "RE-NEET 2026 · Fluid Flow Bernoullis Principle And Viscosity",
    "$$\\begin{aligned}&\\begin{aligned}&{A}_{P}{V}_{P}={A}_{Q}{V}_{Q} \\\\ &40{V}_{P}=20{V}_{Q},{V}_{Q}=2{V}_{P}\\end{aligned} \\\\ &\\text{Using Bernoulli’s equation:} \\\\ &\\begin{aligned}&{P}_{P}-{P}_{Q}=\\frac{1}{2}\\rho({V}_{Q}^2-{V}_{P}^2) \\\\ &15=\\frac{1}{2}\\times{10}^3(4{V}_{P}^2-{V}_{P}^2) \\\\ &{V}_{P}=\\sqrt{\\frac{15}{1500}}=0.1\\ \\mathrm{m}/\\mathrm{s} \\\\ &{V}_{Q}=0.2\\ \\mathrm{m}/\\mathrm{s} \\\\ &\\text{Rate}={A}_{P}{V}_{P}=40\\times{10}^{-4}\\times{10}^{-1}{\\ \\mathrm{m}}^3/\\mathrm{s} \\\\ &=4\\times{10}^{-4}{\\ \\mathrm{m}}^3/\\mathrm{s} \\\\ &=4\\times{10}^{-4}\\times{10}^6{\\ \\mathrm{cm}}^3/\\mathrm{s} \\\\ &=400{\\ \\mathrm{cm}}^3/\\mathrm{s}\\end{aligned}\\end{aligned}$$"
  ],
  [
    "In the measurement of viscosity of liquids using terminal velocity experiment, spherical balls of same radius but having different densities are used. The variation of the terminal velocity ( $v$ ) with the ratio of density of spherical ball ( $\\sigma$ ) to density of the liquid ( $\\rho$ ), is best represented by:",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/re-neet-2026_q144_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/re-neet-2026_q144_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/re-neet-2026_q144_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/re-neet-2026_q144_4.webp]]"
    ],
    2,
    "RE-NEET 2026 · Fluid Flow Bernoullis Principle And Viscosity",
    "Terminal velocity ${V}_{T}=\\frac{2{r}^2}{9h}(\\sigma-\\rho)$\n\n$$\\begin{aligned}&{V}_{T}=\\frac{2{r}^2}{9h}\\rho(\\frac{\\sigma}{\\rho}-1)...(i) \\\\ &y=mx+c...(ii)\\end{aligned}$$\n\nEquation number (I) is like equation number which is straight line with negative intercept.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_a6af7ca5ba1e.webp]]"
  ],
  [
    "$\\text{Match List I with List II:}$\n\n[[TABLE]]\n[[TH]]$\\text{List I}$ || $\\text{List I I}$\nA. Young's Modulus || I. $\\frac{\\Delta d}{\\Delta L}(\\frac{L}{d})$\nB. Compressibility || II. $\\frac{FL}{A(\\Delta L)}$\nC. Bulk Modulus || III. $-\\frac{1}{\\Delta P}(\\frac{\\Delta V}{V})$\nD. Poisson's Ratio || IV. $-P(\\frac{V}{\\Delta V})$\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-IV, B-I, C-II, D-III",
      "A-III, B-II, C-I, D-IV",
      "A-I, B-IV, C-III, D-II",
      "A-II, B-III, C-IV, D-I"
    ],
    4,
    "NEET 2026 · Mechanical Properties of Solids",
    "A. Young's Modulus $=\\frac{\\text{Stress}}{\\text{Strain}}=\\frac{FL}{A\\Delta L}$\n\nB. Compressibility $=\\frac{1}{\\text{Bulk modulus}}=-\\frac{1}{\\Delta P}(\\frac{\\Delta V}{V})$\n\nC. Bulk Modulus $=-P(\\frac{V}{\\Delta V})$\n\nD. Poisson's Ratio $=\\frac{\\text{Lateral strain}}{\\text{Longitudinal strain}}=\\frac{\\Delta d}{\\Delta L}(\\frac{L}{d})$"
  ],
  [
    "A submarine is designed to withstand an absolute pressure of 100 atm . How deep can it go below the water surface?\n\n(Consider the density of water $=1000\\ \\mathrm{kg}{\\ \\mathrm{m}}^{-3}$, $1\\ \\mathrm{atm}=1\\times{10}^5\\ \\mathrm{Pa}$ and gravitational acceleration $g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$ )",
    [
      "990 m",
      "9900 m",
      "99 m",
      "9000 m"
    ],
    1,
    "NEET 2026 · Pressure Density Pascals Law And Archimedes Principle",
    "$P={P}_0+\\rho gh$\n\n$$\\begin{aligned}&\\Rightarrow 100\\times{10}^5={10}^5+{10}^3\\times 10\\times h \\\\ &\\Rightarrow{10}^7={10}^5+{10}^4h \\\\ &\\Rightarrow{10}^3=10+h \\\\ &\\Rightarrow h=1000-10=990\\ \\mathrm{m}\\end{aligned}$$"
  ],
  [
    "Consider a water tank shown in the figure. It has one wall at $x=L$ and can be taken to be very wide in the $z$ direction. When filled with a liquid of surface tension $S$ and density $\\rho$, the liquid surface makes angle ${\\theta}_0({\\theta}_0\\ll 1)$ with the $x$-axis at $x=L$. If $y(x)$ is the height of the surface then the equation for $y(x)$ is:\n\n[[IMG:/assets/pyq-diagrams/physics/diag_a0fe70cdf500.webp]]\n\n(take $\\theta(x)=\\sin\\theta(x)=\\tan\\theta(x)=\\frac{dy}{dx},g$ is the acceleration due to gravity)",
    [
      "$\\frac{{d}^2y}{d{x}^2}=\\sqrt{\\frac{\\rho g}{S}}$",
      "$\\frac{dy}{dx}=\\sqrt{\\frac{\\rho g}{S}}x$",
      "$\\frac{{d}^2y}{d{x}^2}=\\frac{\\rho g}{S}x$",
      "$\\frac{{d}^2y}{d{x}^2}=\\frac{\\rho g}{S}y$"
    ],
    4,
    "NEET 2025 · Surface Tension Excess Pressure And Capillarity",
    "[[IMG:/assets/pyq-diagrams/physics/diag_ae7f016365d7.webp]]\n\n$$\\begin{aligned}&ROC=\\text{Radius of curvature at point}A \\\\ &\\text{Curvature}=\\frac{1}{ROC}=\\frac{|\\frac{{d}^2y}{d{x}^2}|}{{(1+{(\\frac{dy}{dx})}^2)}^{\\frac{3}{2}}}=\\frac{|\\frac{{d}^2y}{d{x}^2}|}{(1+0{)}^{\\frac{3}{2}}}=\\frac{{d}^2y}{d{x}^2}[\\because\\frac{dy}{dx}=\\tan\\theta=0] \\\\ &\\Delta P=S\\times\\text{curvature} \\\\ &\\Rightarrow\\rho gy=S\\frac{{d}^2y}{d{x}^2} \\\\ &\\therefore\\frac{{d}^2y}{d{x}^2}=\\frac{\\rho gy}{S}\\end{aligned}$$\n\nAlternate Solution :\n\n[[IMG:/assets/pyq-diagrams/physics/diag_2419204414f5.webp]]\n\nFor the given element, (consider length d in Z direction) Net force in upward direction $=$ Weight $(\\mathrm{S}\\sin(\\theta+\\mathrm{d}\\theta)-\\mathrm{S}\\sin\\theta)\\mathrm{d}=\\mathrm{mg}$\n\nAngle is small $\\therefore\\sin\\theta\\approx\\theta$\n\n$$\\begin{aligned}&\\Rightarrow\\frac{d\\theta}{ydx}=\\frac{\\rho g}{S} \\\\ &\\tan\\theta=\\frac{dy}{dx}\\Rightarrow\\text{Differentiating wrt}x \\\\ &{\\sec}^2\\theta\\frac{d\\theta}{dx}=\\frac{{d}^2y}{d{x}^2}\\end{aligned}$$\n\nPut $d\\theta$ from (2) in (1) $d$ take $\\cos\\theta\\approx 1$, we get\n\n$\\frac{{d}^2y}{d{x}^2}=\\frac{\\rho gy}{S}$"
  ],
  [
    "An ideal fluid is flowing in a non-uniform cross-sectional tube $XY$ (as shown in the figure) from end $X$ to end $Y$. If ${K}_1$ and ${K}_2$ are the kinetic energy per unit volume of the fluid at $X$ and $Y$ respectively, then the correct option is :\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024-re-examination_q155_1.webp]]",
    [
      "${K}_1={K}_2$",
      "$2{K}_1={K}_2$",
      "${K}_1>{K}_2$",
      "${K}_1<{K}_2$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Fluid Flow Bernoullis Principle And Viscosity",
    "According to Bernoulli's principle,\n\nKinetic energy per unit volume + Potential energy per unit volume + Pressure $=$ Constant\n\n$\\frac{1}{2}\\rho{V}^2+\\rho gh+P=\\text{constant}$\n\nApply Bernoulli's principle at point $X$ and $Y$,\n\n$$\\begin{aligned}&P+{K}_1+\\rho g(0)=P+{K}_2+\\rho g(\\ \\mathrm{h}) \\\\ &{K}_1={K}_2+\\rho gh \\\\ &{K}_1>{K}_2\\end{aligned}$$"
  ],
  [
    "The maximum elongation of a steel wire of $1\\ \\mathrm{m}$ length if the elastic limit of steel and its Young's modulus, respectively, are $8\\times{10}^8\\ \\mathrm{N}{\\ \\mathrm{m}}^{-2}$ and $2\\times{10}^{11}\\ \\mathrm{N}{\\ \\mathrm{m}}^{-2}$, is:",
    [
      "4 mm",
      "0.4 mm",
      "40 mm",
      "8 mm"
    ],
    1,
    "NEET 2024 · Stress Strain Curve Thermal Stress And Elastic Pe",
    "First, we need to find the maximum force that can be applied to the steel wire within its elastic limit. This force can be calculated using the given area under stress and the stress limit provided by the elastic limit of steel.\n\nLet's assume the area of cross-section of the wire is $A$. The force exerted can be given by:\n\n$F=\\sigma\\times A$\n\nwhere:\n\n$\\sigma=8\\times{10}^8{\\ \\mathrm{N}/\\mathrm{m}}^2$ (Elastic limit of steel)\n\nTo calculate the elongation ($\\Delta L$) under this force, we use Hooke's Law, which relates force, elongation, cross-sectional area, original length, and Young's modulus as follows:\n\n$F=\\frac{Y\\times A\\times\\Delta L}{L}$\n\nwhere:\n\n$Y=2\\times{10}^{11}{\\ \\mathrm{N}/\\mathrm{m}}^2$ (Young's modulus of steel),\n\n$L=1\\ \\mathrm{m}$ (original length of the wire).\n\nSubstituting for $F$ from the earlier expression and rearranging the formula, we get:\n\n$\\sigma\\times A=\\frac{Y\\times A\\times\\Delta L}{L}$\n\n$\\sigma=\\frac{Y\\times\\Delta L}{L}$\n\n$\\Delta L=\\frac{\\sigma\\times L}{Y}$\n\n$\\Delta L=\\frac{8\\times{10}^8\\times 1}{2\\times{10}^{11}}\\ \\mathrm{meters}$\n\n$\\Delta L=0.004\\ \\mathrm{meters}$\n\n$\\Delta L=4\\ \\mathrm{mm}$\n\nThus, the maximum elongation of the wire within the elastic limit is $4\\ \\mathrm{mm}$.\n\nThe answer is: Option A - 4 mm."
  ],
  [
    "A thin flat circular disc of radius $4.5\\ \\mathrm{cm}$ is placed gently over the surface of water. If surface tension of water is $0.07\\ \\mathrm{N}{\\ \\mathrm{m}}^{-1}$, then the excess force required to take it away from the surface is",
    [
      "19.8 mN",
      "198 N",
      "1.98 mN",
      "99 N"
    ],
    1,
    "NEET 2024 · Surface Tension Excess Pressure And Capillarity",
    "[[IMG:/assets/pyq-diagrams/physics/diag_c8198f7449cd.webp]]\n\n$$\\begin{aligned}&\\text{Excess force}=T\\times 2\\pi R \\\\ &=\\frac{7}{100}\\times 2\\times 3.14\\times\\frac{4.5}{100} \\\\ &=197.82\\times{10}^{-4} \\\\ &=19.8\\times{10}^{-3}\\ \\mathrm{N} \\\\ &=19.8\\ \\mathrm{mN}\\end{aligned}$$"
  ],
  [
    "A metallic bar of Young's modulus, $0.5\\times{10}^{11}\\ \\mathrm{N}{\\ \\mathrm{m}}^{-2}$ and coefficient of linear thermal expansion ${10}^{-5}{}^{\\circ}{\\mathrm{C}}^{-1}$, length $1\\ \\mathrm{m}$ and area of cross-section ${10}^{-3}{\\ \\mathrm{m}}^2$ is heated from ${0}^{\\circ}\\mathrm{C}$ to ${100}^{\\circ}\\mathrm{C}$ without expansion or bending. The compressive force developed in it is :",
    [
      "$5\\times{10}^3\\ \\mathrm{N}$",
      "$50\\times{10}^3\\ \\mathrm{N}$",
      "$100\\times{10}^3\\ \\mathrm{N}$",
      "$2\\times{10}^3\\ \\mathrm{N}$"
    ],
    2,
    "NEET 2024 · Stress Strain Curve Thermal Stress And Elastic Pe",
    "Given the properties and conditions of the metallic bar, we are required to calculate the compressive force developed due to heating. Key inputs include the Young's modulus (E), coefficient of linear thermal expansion (α), change in temperature ($\\Delta T$), and the original dimensions of the bar.\n\nFirst, compute the linear expansion of the bar if it were free to expand. The change in length ($\\Delta L$) due to thermal expansion can be computed through the formula:\n\n$\\Delta L=\\alpha{L}_0\\Delta T$\n\nGiven:\n\n• $\\alpha={10}^{-5}{}^{\\circ}{C}^{-1}$\n\n• ${L}_0=1\\text{m}$\n\n• $\\Delta T={100}^{\\circ}C$\n\nThus:\n\n$\\Delta L={10}^{-5}\\times 1\\times 100=0.001\\text{m}$\n\nThis is the change in length that the bar would undergo if not constrained.\n\nHowever, in this scenario, the bar is constrained and does not actually expand. This constraint induces a compressive stress (constrained thermal stress) in the bar, which can be calculated using the formula relating stress, Young's modulus, and strain:\n\n$\\sigma=E\\epsilon$\n\nWhere the strain ($\\epsilon$) under constrained conditions due to thermal expansion is:\n\n$\\epsilon=\\frac{\\Delta L}{{L}_0}=\\frac{0.001}{1}=0.001$\n\nTherefore:\n\n$\\sigma=0.5\\times{10}^{11}\\times 0.001=5\\times{10}^7{\\mathrm{N}/\\mathrm{m}}^2$\n\nThis stress is the force per unit area. To find the compressive force, we need to multiply this stress by the cross-sectional area of the bar:\n\n$F=\\sigma A=5\\times{10}^7{\\mathrm{N}/\\mathrm{m}}^2\\times{10}^{-3}{\\mathrm{m}}^2=5\\times{10}^4\\mathrm{N}$\n\nThus, the compressive force developed in the bar is $50\\times{10}^3\\ \\mathrm{N}$.\n\nHence, the correct answer is Option B:\n\n$50\\times{10}^3\\ \\mathrm{N}$"
  ],
  [
    "The amount of elastic potential energy per unit volume (in SI unit) of a steel wire of length $100\\ \\mathrm{cm}$ to stretch it by $1\\ \\mathrm{mm}$ is (if Young's modulus of the wire $=2.0\\times{10}^{11}{\\mathrm{Nm}}^{-2}$ ) :",
    [
      "${10}^{11}$",
      "${10}^{17}$",
      "${10}^7$",
      "${10}^5$"
    ],
    4,
    "NEET 2023 Manipur · Mechanical Properties of Solids",
    "$$\\begin{aligned}&\\frac{\\text{E.P.E}}{\\text{Volume}}=\\frac{1}{2}(\\text{stress)(strain)} \\\\ &=\\frac{1}{2}(Y)(\\text{strain}{)}^2 \\\\ &=\\frac{1}{2}(\\mathrm{Y}){(\\frac{\\Delta\\mathrm{L}}{\\mathrm{L}})}^2 \\\\ &=\\frac{1}{2}(2\\times{10}^{11}){(\\frac{1\\times{10}^{-3}}{100\\times{10}^{-2}})}^2 \\\\ &={10}^5\\end{aligned}$$"
  ],
  [
    "Which of the following statements is not true?",
    [
      "Coefficient of viscosity is a scalar quantity",
      "Surface tension is a scalar quantity",
      "Pressure is a vector quantity",
      "Relative density is a scalar quantity"
    ],
    3,
    "NEET 2023 Manipur · Pressure Density Pascals Law And Archimedes Principle",
    "Pressure is a scalar quantity."
  ],
  [
    "The viscous drag acting on a metal sphere of diameter $1\\ \\mathrm{mm}$, falling through a fluid of viscosity $0.8\\ \\mathrm{Pa}$ s with a velocity of $2\\ \\mathrm{m}{\\ \\mathrm{s}}^{-1}$ is equal to :",
    [
      "$15\\times{10}^{-3}\\ \\mathrm{N}$",
      "$30\\times{10}^{-3}\\ \\mathrm{N}$",
      "$1.5\\times{10}^{-3}\\ \\mathrm{N}$",
      "$20\\times{10}^{-3}\\ \\mathrm{N}$"
    ],
    1,
    "NEET 2023 Manipur · Fluid Flow Bernoullis Principle And Viscosity",
    "$$\\begin{aligned}&F=6\\pi\\mathrm{r}\\eta v \\\\ &=(6)(3.14)(\\frac{1\\times{10}^{-3}}{2})(0.8)(2) \\\\ &=15\\times{10}^{-3}\\ \\mathrm{N}\\end{aligned}$$"
  ],
  [
    "The amount of energy required to form a soap bubble of radius $2\\ \\mathrm{cm}$ from a soap solution is nearly: (surface tension of soap solution $=0.03\\ \\mathrm{N}{\\ \\mathrm{m}}^{-1}$ )",
    [
      "$5.06\\times{10}^{-4}\\ \\mathrm{J}$",
      "$3.01\\times{10}^{-4}\\ \\mathrm{J}$",
      "$50.1\\times{10}^{-4}\\ \\mathrm{J}$",
      "$30.16\\times{10}^{-4}\\ \\mathrm{J}$"
    ],
    2,
    "NEET 2023 · Surface Tension Excess Pressure And Capillarity",
    "$E=2T(4\\pi{\\mathrm{R}}^2)$\n\n$=2(0.03)(4)(3.14){(2\\times{10}^{-2})}^2$\n\n$=3.01\\times{10}^{-4}\\ \\mathrm{J}$"
  ],
  [
    "The venturi-meter works on :",
    [
      "Bernoulli's principle",
      "The principle of parallel axes",
      "The principle of perpendicular axes",
      "Huygen's principle"
    ],
    1,
    "NEET 2023 · Fluid Flow Bernoullis Principle And Viscosity",
    "A venturi meter is a device used to measure the flow rate of a fluid through a pipe. The venturi meter works on Bernoulli's principle, which states that for an incompressible, non-viscous fluid flowing through a pipe, the sum of the pressure energy, kinetic energy, and potential energy per unit volume remains constant."
  ],
  [
    "Let a wire be suspended from the ceiling (rigid support) and stretched by a weight $W$ attached at its free end. The longitudinal stress at any point of cross-sectional area $A$ of the wire is :",
    [
      "$W/A$",
      "$W/2A$",
      "Zero",
      "$2W/A$"
    ],
    1,
    "NEET 2023 · Mechanical Properties of Solids",
    "When a wire is suspended from the ceiling and stretched by a weight W attached at its free end, the force acting on the wire is equal to the weight W. This force causes longitudinal stress in the wire.\n\nLongitudinal stress is defined as the force acting on an object divided by its cross-sectional area. In this case, the force acting on the wire is W, and the cross-sectional area of the wire is A.\n\nThus, the longitudinal stress at any point of the wire with cross-sectional area A is given by :\n\n$\\text{Longitudinal Stress}=\\frac{\\text{Force}}{\\text{Area}}=\\frac{W}{A}$"
  ],
  [
    "Two copper vessels A and B have the same base area but of different shapes. A takes twice the volume of water as that B requires to fill upto a particular common height. Then the correct statement among the following is :",
    [
      "Vessel B weighs twice that of A.",
      "Pressure on the base area of vessels A and B is same.",
      "Pressure on the base area of vessels A and B is not same.",
      "Both vessels A and B weigh the same."
    ],
    2,
    "NEET 2022 Phase 2 · Pressure Density Pascals Law And Archimedes Principle",
    "In hydrostatic condition,\n\n$P={P}_0+\\rho gh$\n\nHere, P : absolute pressure at depth h, P[[SUB:0]] is atmospheric pressure\n\nSince, height of liquid in both vessel is same therefore pressure on the base of both vessel will be same."
  ],
  [
    "The terminal velocity of a copper ball of radius 5 mm falling through a tank of oil at room temperature is 10 cm s[[SUP:$-$1]]. If the viscosity of oil at room temperature is 0.9 kg m[[SUP:$-$1]] s[[SUP:$-$1]], the viscous drag force is :",
    [
      "4.23 $\\times$ 10[[SUP:$-$6]] N",
      "8.48 $\\times$ 10[[SUP:$-$3]] N",
      "8.48 $\\times$ 10[[SUP:$-$5]] N",
      "4.23 $\\times$ 10[[SUP:$-$3]] N"
    ],
    2,
    "NEET 2022 Phase 2 · Fluid Flow Bernoullis Principle And Viscosity",
    "F[[SUB:viscous]] = $-$6$\\pi$$\\eta$av\n\nF[[SUB:viscous]] = 6 $\\times$ 3.14 $\\times$ 0.9 $\\times$ 5 $\\times$ 10[[SUP:$-$3]] $\\times$ 10 $\\times$ 10[[SUP:$-$2]]\n\n= 84.78 $\\times$ 10[[SUP:$-$4]]\n\n= 8.478 $\\times$ 10[[SUP:$-$3]] N"
  ],
  [
    "A spherical ball is dropped in a long column of a highly viscous liquid. The curve in the graph shown, which represents the speed of the ball (v) as a function of time (t) is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022_q128_1.webp]]",
    [
      "A",
      "B",
      "C",
      "D"
    ],
    2,
    "NEET 2022 Phase 1 · Fluid Flow Bernoullis Principle And Viscosity",
    "Initial speed of ball is zero and it finally attains terminal speed\n\n[[IMG:/assets/pyq-diagrams/physics/diag_e245a03f21e6.webp]]"
  ],
  [
    "If a soap bubble expands, the pressure inside the bubble",
    [
      "Decreases",
      "Increases",
      "Remains the same",
      "Is equal to the atmospheric pressure"
    ],
    1,
    "NEET 2022 Phase 1 · Surface Tension Excess Pressure And Capillarity",
    "Excess pressure inside the bubble $=\\Delta P-\\frac{4T}{R}$\n\n${P}_{in}={P}_{out}+\\frac{4T}{R}$\n\nas 'R' increases 'P' decreases"
  ],
  [
    "Given below are two statements : One is labelled as Assertion (A) and the other is labelled as Reason (R).\n\nAssertion (A) : The stretching of a spring is determined by the shear modulus of the material of the spring.\n\nReason (R) : A coil spring of copper has more tensile strength than a steel spring of same dimensions.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Both (A) and (R) are true and (R) is the correct explanation of (A)",
      "Both (A) and (R) are true and (R) is not the correct explanation of (A)",
      "(A) is true but (R) is false",
      "(A) is false but (R) is true"
    ],
    3,
    "NEET 2022 Phase 1 · Mechanical Properties of Solids",
    "It is true that stretching of spring is determined by shear modulus of the spring as when coil spring is stretched neither its length nor its volume changes, there is only change in its shape.\n\nTensile strength of steel is more than that of copper.\n\nHence Assertion is true and Reason is false."
  ],
  [
    "A cup of coffee cools from 90${}^{\\circ}$C to 80${}^{\\circ}$C in t minutes, when the room temperature is 20${}^{\\circ}$C. The time taken by a similar cup of coffee to cool from 80${}^{\\circ}$C to 60${}^{\\circ}$C at a room temperature same at 20${}^{\\circ}$C is :",
    [
      "$\\frac{5}{13}$t",
      "$\\frac{13}{10}$t",
      "$\\frac{13}{5}$t",
      "$\\frac{10}{13}$t"
    ],
    3,
    "NEET 2021 · Newtons Law of Cooling",
    "$\\frac{dT}{dt}=K({T}_{av}-{T}_0)$\n\n$\\frac{10}{t}=K(85-20)$\n\n$\\frac{20}{t}=K(70-20)$\n\n$\\frac{t'}{2t}=\\frac{65}{50}$\n\n$\\frac{t'}{t}=\\frac{130}{50}$\n\n$t'=\\frac{13}{5}t$"
  ],
  [
    "The velocity of a small ball of mass M and density d, when dropped in a container filled with glycerin becomes constant after some time. If the density of glycerin is $\\frac{d}{2}$, then the viscous force acting on the ball will be :",
    [
      "2Mg",
      "$\\frac{Mg}{2}$",
      "Mg",
      "$\\frac{3}{2}$Mg"
    ],
    2,
    "NEET 2021 · Fluid Flow Bernoullis Principle And Viscosity",
    "Let F[[SUB:v]] be the viscous force and F[[SUB:B]] be the Buoyant\nforce acting on the ball.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_d343b391d7b7.webp]]\n\nThen, when body moves with constant velocity\n\nMg = F[[SUB:B]] + F[[SUB:v]]        [a = 0]\n\nF[[SUB:v]] = Mg – F[[SUB:B]]\n\n= $dVg-\\frac{d}{2}Vg$  (Mg = dVg)   V = volume of ball.\n\n= $\\frac{d}{2}Vg$\n\n$\\Rightarrow$ F[[SUB:v]] = $\\frac{Mg}{2}$"
  ],
  [
    "A barometer is constructed using a liquid (density = $760\\ \\mathrm{kg}/{\\mathrm{m}}^3$). What would be the height of the liquid column, when a mercury barometer reads 76 cm?\n\n(density of mercury = $13600\\ \\mathrm{kg}/{\\mathrm{m}}^3$)",
    [
      "0.76 m",
      "1.36 m",
      "13.6 m",
      "136 m"
    ],
    3,
    "NEET 2020 Phase 2 · Pressure Density Pascals Law And Archimedes Principle",
    "Both columns balance the same atmospheric pressure: ${h}_{l}{\\rho}_{l}g={h}_{Hg}{\\rho}_{Hg}g$.\n\n${h}_{l}=\\frac{{h}_{Hg}{\\rho}_{Hg}}{{\\rho}_{l}}=\\frac{0.76\\times 13600}{760}=13.6\\ \\mathrm{m}$."
  ],
  [
    "A liquid does not wet the solid surface if angle of contact is",
    [
      "zero",
      "equal to ${45}^{\\circ}$",
      "equal to ${60}^{\\circ}$",
      "greater than ${90}^{\\circ}$"
    ],
    4,
    "NEET 2020 Phase 2 · Surface Tension Excess Pressure And Capillarity",
    "If the angle of contact $\\theta{90}^{\\circ}$ (obtuse), the liquid does not wet the surface (e.g. mercury on glass)."
  ],
  [
    "A capillary tube of radius r is immersed in water and water rises in it to a height h. The mass of the water in the capillary is 5 g. Another capillary tube of radius 2r is immersed in water. The mass of water that will rise in this tube is :",
    [
      "5.0 g",
      "10.0 g",
      "20.0 g",
      "2.5 g"
    ],
    2,
    "NEET 2020 Phase 1 · Surface Tension Excess Pressure And Capillarity",
    "The weight of water in the capillary is balanced by the surface tension force.\n\nmg = 2$\\pi$r.T.cos$\\theta$\n\nSince T and θ are constant, m is directly proportional to r.\n\nm $\\propto$ r\n\n$\\frac{{m}_2}{{m}_1}=\\frac{{r}_2}{{r}_1}$\n\n$\\frac{{m}_2}{5}=\\frac{2r}{r}$\n\n$\\therefore$ ${m}_2$\n= 10 grams."
  ],
  [
    "A wire of length L, area of cross section A is hanging from a fixed support. The length of the wire changed to L[[SUB:1]] when mass M is suspended from its free end. The expression for Young's modulus is :",
    [
      "$\\frac{Mg({L}_1-L)}{AL}$",
      "$\\frac{MgL}{A{L}_1}$",
      "$\\frac{MgL}{A({L}_1-L)}$",
      "$\\frac{Mg{L}_1}{AL}$"
    ],
    3,
    "NEET 2020 Phase 1 · Mechanical Properties of Solids",
    "$Stress=\\frac{Mg}{A}$\n\n$Strain=\\frac{\\Delta L}{L}=\\frac{{L}_1-L}{L}$\n\nYoung's modulus = $\\frac{Stress}{Strain}$\n\n= $\\frac{MgL}{A({L}_1-L)}$"
  ],
  [
    "In a u-tube as shown in the fig. water and oil are in the left side and right side of the tube respectively. The heights from the bottom for water and oil columns are 15 cm and 20 cm respectively. The density of the oil is\n\n[take ${\\rho}_{\\mathrm{water}}=1000\\ \\mathrm{kg}/{\\mathrm{m}}^3$]\n\n[[IMG:/assets/pyq-diagrams/physics/diag_00befe658291.webp]]",
    [
      "$1333\\ \\mathrm{kg}/{\\mathrm{m}}^3$",
      "$1200\\ \\mathrm{kg}/{\\mathrm{m}}^3$",
      "$750\\ \\mathrm{kg}/{\\mathrm{m}}^3$",
      "$1000\\ \\mathrm{kg}/{\\mathrm{m}}^3$"
    ],
    3,
    "NEET 2019 (Odisha) · Pressure Density Pascals Law And Archimedes Principle",
    "The water–oil interface is at the bottom; points at this level in the two limbs are at equal pressure.\n\n${P}_{a}+{h}_{w}{\\rho}_{w}g={P}_{a}+{h}_{o}{\\rho}_{o}g$\n\n${\\rho}_{o}=\\frac{{h}_{w}}{{h}_{o}}{\\rho}_{w}=\\frac{15}{20}\\times 1000=750\\ \\mathrm{kg}/{\\mathrm{m}}^3$"
  ],
  [
    "An object kept in a large room having air temperature of $25{}^{\\circ}\\mathrm{C}$ takes 12 minutes to cool from $80{}^{\\circ}\\mathrm{C}$ to $70{}^{\\circ}\\mathrm{C}$.\n\nThe time taken to cool for the same object from $70{}^{\\circ}\\mathrm{C}$ to $60{}^{\\circ}\\mathrm{C}$ would be nearly,",
    [
      "15 min",
      "10 min",
      "12 min",
      "20 min"
    ],
    1,
    "NEET 2019 (Odisha) · Newtons Law of Cooling",
    "Newton's law of cooling (average form): $\\frac{{T}_1-{T}_2}{t}=K(\\frac{{T}_1+{T}_2}{2}-{T}_0)$, with ${T}_0=25{}^{\\circ}\\mathrm{C}$.\n\n$80\\rightarrow 70$: $\\frac{10}{12}=K(75-25)=50K$\n\n$70\\rightarrow 60$: $\\frac{10}{t}=K(65-25)=40K$\n\nDividing: $\\frac{t}{12}=\\frac{50}{40}\\Rightarrow t=15\\ \\min$"
  ],
  [
    "Two small spherical metal balls, having equal masses, are made from materials of densities ${\\rho}_1$ and ${\\rho}_2$ (${\\rho}_1=8{\\rho}_2$) and have radii of 1 mm and 2 mm, respectively. They are made to fall vertically (from rest) in a viscous medium whose coefficient of viscosity equals $\\eta$ and whose density is $0.1{\\rho}_2$. The ratio of their terminal velocities would be,",
    [
      "$\\frac{79}{36}$",
      "$\\frac{79}{72}$",
      "$\\frac{19}{36}$",
      "$\\frac{39}{72}$"
    ],
    1,
    "NEET 2019 (Odisha) · Fluid Flow Bernoullis Principle And Viscosity",
    "Terminal velocity: ${v}_{T}=\\frac{2{r}^2(\\rho-\\sigma)g}{9\\eta}$, with medium density $\\sigma=0.1{\\rho}_2$.\n\n$\\frac{{v}_1}{{v}_2}=\\frac{{r}_1^2({\\rho}_1-\\sigma)}{{r}_2^2({\\rho}_2-\\sigma)}=\\frac{(1{)}^2(8{\\rho}_2-0.1{\\rho}_2)}{(2{)}^2({\\rho}_2-0.1{\\rho}_2)}$\n\n$\\frac{{v}_1}{{v}_2}=\\frac{7.9}{4\\times 0.9}=\\frac{7.9}{3.6}=\\frac{79}{36}$"
  ],
  [
    "The stress-strain curves are drawn for two different materials X and Y. It is observed that the ultimate strength point and the fracture point are close to each other for material X but are far apart for material Y.\n\nWe can say that materials X and Y are likely to be (respectively),",
    [
      "Plastic and ductile",
      "Ductile and brittle",
      "Brittle and ductile",
      "Brittle and plastic"
    ],
    3,
    "NEET 2019 (Odisha) · Stress Strain Curve Thermal Stress And Elastic Pe",
    "Between the ultimate strength point and the fracture point the material deforms plastically.\n\nX: the two points are close, so it breaks soon after the ultimate stress with little plastic deformation; X is brittle.\n\nY: the two points are far apart, so it undergoes large plastic deformation (can be drawn into wires) before fracture; Y is ductile."
  ],
  [
    "When a block of mass M is suspended by a long wire of length L, the length of the wire becomes (L + $l$). The elastic potential energy stored in the extended wire is :",
    [
      "Mgl",
      "mgL",
      "$\\frac{1}{2}$Mgl",
      "$\\frac{1}{2}$MgL"
    ],
    3,
    "NEET 2019 · Stress Strain Curve Thermal Stress And Elastic Pe",
    "[[IMG:/assets/pyq-diagrams/physics/diag_43bbf90c8f2c.webp]]\n\nElastic potential energy\n\nU = $\\frac{1}{2}$ (work done due to gravity)\n\n= $\\frac{1}{2}$Mgl"
  ],
  [
    "A small hole of area of cross-section 2 mm[[SUP:2]] present near the bottom of a fully filled open tank of height 2 m. Taking g = 10 m/s[[SUP:2]], the rate of flow of water through the open hole would be nearly :",
    [
      "8.9 × 10[[SUP:–6]] m[[SUP:3]]/s",
      "2.23 × 10[[SUP:–6]] m[[SUP:3]]/s",
      "6.4 × 10[[SUP:–6]] m[[SUP:3]]/s",
      "12.6 × 10[[SUP:–6]] m[[SUP:3]]/s"
    ],
    4,
    "NEET 2019 · Fluid Flow Bernoullis Principle And Viscosity",
    "volume flow rate = Av = A$\\sqrt{2gh}$\n\n= 2 $\\times$ 10[[SUP:-6]] $\\times$ $\\sqrt{2\\times 10\\times 2}$\n\n= 2 $\\times$ 2 $\\times$ 3.14 $\\times$ 10[[SUP:-6]] m[[SUP:3]]/s\n\n= 12.56 $\\times$ 10[[SUP:-6]] m[[SUP:3]]/s\n\n= 12.6 $\\times$ 10[[SUP:-6]] m[[SUP:3]]/s"
  ],
  [
    "A soap bubble, having radius of 1 mm, is blown from a detergent solution having a surface tension of 2.5 $\\times$ 10[[SUP:–2]] N/m. The pressure inside the bubble equals the pressure at a point Z[[SUB:0]] below the free surface of water in a container. Taking g = 10 m/s[[SUP:2]], density of water = 10[[SUP:3]] kg/m[[SUP:3]], the value of Z[[SUB:0]] is :",
    [
      "1 cm",
      "10 cm",
      "100 cm",
      "0.5 cm"
    ],
    1,
    "NEET 2019 · Surface Tension Excess Pressure And Capillarity",
    "P = P[[SUB:0]] +\n$\\rho$gZ[[SUB:0]] .........(i)\n\nAlso, P = P[[SUB:0]] + $\\frac{4T}{R}$ .....(ii)\n\nFrom (i) and (ii),\n\n$\\rho$gZ[[SUB:0]] = $\\frac{4T}{R}$\n\n$\\therefore$ Z[[SUB:0]] = $\\frac{4T}{\\rho gR}$\n\n= $\\frac{4\\times 2.5\\times{10}^{-2}}{{10}^3\\times 10\\times{10}^{-3}}$\n\n= 10[[SUP:-2]] m = 1 cm"
  ],
  [
    "A small sphere of radius ‘r’ falls from rest in a\nviscous liquid. As a result, heat is produced\ndue to viscous force. The rate of production of\nheat when the sphere attains its terminal velocity,\nis proportional to",
    [
      "r[[SUP:3]]",
      "r[[SUP:2]]",
      "r[[SUP:5]]",
      "r[[SUP:4]]"
    ],
    3,
    "NEET 2018 · Fluid Flow Bernoullis Principle And Viscosity",
    "Power = rate of production of heat = F.V\n\n= 6$\\pi$$\\eta$rV[[SUB:T]].V[[SUB:T]] = = 6$\\pi$$\\eta$rV[[SUB:T]][[SUP:2]]\n\n[ As F = 6$\\pi$$\\eta$rV[[SUB:T]] from stoke’s formula ]\n\n$\\because$ Terminal velocity V[[SUB:T]] = $\\frac{2{r}^2(\\rho-\\sigma)g}{9\\eta}$\n\n$\\therefore$ V[[SUB:T]] $\\propto$ r[[SUP:2]]\n\n$\\therefore$ Power $\\propto$ 6$\\pi$$\\eta$r$[\\frac{4{r}^4{(\\rho-\\sigma)}^2{g}^2}{81{\\eta}^2}]$\n\n$\\Rightarrow$ Power $\\propto$ r[[SUP:5]]"
  ],
  [
    "Two wires are made of the same material and\nhave the same volume. The first wire has\ncross-sectional area A and the second wire has\ncross-sectional area 3A. If the length of the first\nwire is increased by $\\Delta$l on applying a force F,\nhow much force is needed to stretch the second\nwire by the same amount?",
    [
      "6F",
      "F",
      "9F",
      "4F"
    ],
    3,
    "NEET 2018 · Mechanical Properties of Solids",
    "Let the wire 1 is of length = l and wire 2 of\nlength = $\\frac{l}{3}$\n\nNow area of wire 1 = A while area of wire 2 = 3A\n\nFor wire 1,\n\n$\\Delta$l = $(\\frac{F}{AY})l$ ....(i)\n\nFor wire 2, let F' force is applied\n\n$\\Delta$l = $(\\frac{F'}{3AY})\\frac{l}{3}$ ....(ii)\n\nFrom equation (i) & (ii)\n\n$(\\frac{F}{AY})l$ = $(\\frac{F'}{3AY})\\frac{l}{3}$\n\n$\\Rightarrow$ F' = 9F"
  ],
  [
    "The bulk modulus of a spherical object is 'B'. If it is subjected to uniform pressure 'P', the fractional decrease in radius is",
    [
      "$\\frac{B}{3p}$",
      "$\\frac{3p}{B}$",
      "$\\frac{p}{3B}$",
      "$\\frac{p}{B}$"
    ],
    3,
    "NEET 2017 · Mechanical Properties of Solids",
    "Bulk modulus is given by\n\n$B=\\frac{P}{(\\frac{\\Delta V}{V})}\\Rightarrow\\frac{\\Delta V}{V}=\\frac{P}{B}$\n\n$3\\frac{\\Delta R}{R}=\\frac{P}{B}$   (here, $\\frac{\\Delta R}{R}$ = fractional decrease in radius)\n\n$\\Rightarrow\\frac{\\Delta R}{R}=\\frac{P}{3B}$"
  ],
  [
    "A U tube with both ends open to the atmosphere, is partially filled with water. Oil, which is immiscible with water, is poured into one side until it stands at a distance of 10 mm above the water level on the other side. Meanwhile the water rises by 65 mm from its original level (see diagram). The density of the oil is\n\n[[IMG:/assets/pyq-diagrams/physics/diag_a36b15336e3a.webp]]",
    [
      "425 kg m[[SUP:$-$3]]",
      "800 kg m[[SUP:$-$3]]",
      "928 kg m[[SUP:$-$3]]",
      "650 kg m[[SUP:$-$3]]"
    ],
    3,
    "NEET 2017 · Pressure Density Pascals Law And Archimedes Principle",
    "Here, ${h}_{oil}\\times{\\rho}_{oil}\\times g={h}_{water}\\times{\\rho}_{water}\\times g$\n\n${\\rho}_0g\\times 140\\times{10}^{-3}={\\rho}_{w}g\\times 130\\times{10}^{-3}$\n\n${\\rho}_{oil}=\\frac{130}{140}\\times{10}^3\\approx 928kg/{m}^3$\n\n$[\\because{\\rho}_{w}={10}^3kg{m}^{-3}]$"
  ],
  [
    "A rectangular film of liquid is extended from (4 cm $\\times$ 2 cm) to (5 cm $\\times$ 4 cm). If the work done is 3 $\\times$ 10[[SUP:$-$4]] J, the value of the surface tension of the liquid is",
    [
      "0.250 N m[[SUP:$-$1]]",
      "0.125 N m[[SUP:$-$1]]",
      "0.2 N m[[SUP:$-$1]]",
      "8.0 N m[[SUP:$-$1]]"
    ],
    2,
    "NEET 2016 Phase 2 · Surface Tension Excess Pressure And Capillarity",
    "Initial area = 4 cm × 2 cm = 8 cm[[SUP:2]], final area = 5 cm × 4 cm = 20 cm[[SUP:2]]\n\nIncrease in area, $\\Delta A$ = 12 cm[[SUP:2]] = 12 × 10[[SUP:$-$4]] m[[SUP:2]]\n\nA liquid film has two free surfaces, so work done $W=T\\times 2\\Delta A$\n\n$3\\times{10}^{-4}=T\\times 2\\times 12\\times{10}^{-4}$\n\n$\\therefore T=\\frac{3\\times{10}^{-4}}{24\\times{10}^{-4}}=0.125$ N m[[SUP:$-$1]]"
  ],
  [
    "Three liquids of densities $\\rho$[[SUB:1]], $\\rho$[[SUB:2]]  and $\\rho$[[SUB:3]] (with $\\rho$[[SUB:1]] > $\\rho$[[SUB:2]] > $\\rho$[[SUB:3]]), having the same value of surface tension T, rise to the same height in three identical capillaries. The angles of contact $\\theta$[[SUB:1]], $\\theta$[[SUB:2]] and $\\theta$[[SUB:3]] obey",
    [
      "$\\frac{\\pi}{2}>{\\theta}_1>{\\theta}_2>{\\theta}_3\\ge 0$",
      "0 $\\le$ $\\theta$[[SUB:1]] < $\\theta$[[SUB:2]] < $\\theta$[[SUB:3]] < $\\frac{\\pi}{2}$",
      "$\\frac{\\pi}{2}<{\\theta}_1<{\\theta}_2<{\\theta}_3<\\pi$",
      "$\\pi>{\\theta}_1>{\\theta}_2>{\\theta}_3>\\frac{\\pi}{2}$"
    ],
    2,
    "NEET 2016 Phase 2 · Surface Tension Excess Pressure And Capillarity",
    "Capillary rise, $h=\\frac{2T\\cos\\theta}{r\\rho g}$\n\nFor given value of T and $r,h\\propto\\frac{\\cos\\theta}{\\rho}$\n\nAlso, ${h}_1={h}_2={h}_3$\n\nor $\\frac{\\cos{\\theta}_1}{{\\rho}_1}=\\frac{\\cos{\\theta}_2}{{\\rho}_2}=\\frac{\\cos{\\theta}_3}{{\\rho}_3}$\n\nSince, ${\\rho}_1>{\\rho}_2>{\\rho}_3$, so $\\cos{\\theta}_1>\\cos{\\theta}_2>\\cos{\\theta}_3$\n\nFor $0\\le\\theta<\\frac{\\pi}{2},{\\theta}_1<{\\theta}_2<{\\theta}_3$\n\nHence, $0\\le{\\theta}_1<{\\theta}_2<{\\theta}_3<\\frac{\\pi}{2}$"
  ],
  [
    "Two non-mixing liquids of densities $\\rho$ and n$\\rho$ (n > 1) are put in a container. The height of each liquid is h. A solid cylinder of length L and density d is put in this container. The cylinder floats with its axis vertical and length pL (p < 1) in the denser liquid. The density d is equal to",
    [
      "$\\{2+(n-1)p\\}\\rho$",
      "$\\{1+(n-1)p\\}\\rho$",
      "$\\{1+(n+1)p\\}\\rho$",
      "$\\{2+(n+1)p\\}\\rho$"
    ],
    2,
    "NEET 2016 Phase 1 · Pressure Density Pascals Law And Archimedes Principle",
    "According to Archimedes principle,\n\nWeight of the cylinder = (upthrust)[[SUB:1]] + (upthrust)[[SUB:2]]\n\ni.e., $ALdg=(1-p)LA\\rho g+(pLA)n\\rho g$\n\n$\\Rightarrow d=(1-p)\\rho+pn\\rho$\n\n$=\\rho-p\\rho+np\\rho$\n\n$=\\rho+(n-1)p\\rho$\n\n$=\\rho[1+(n-1)p]$"
  ],
  [
    "The cylindrical tube of a spray pump has radius R, one end of which has n fine holes, each of radius r. If the speed of the liquid in the tube is V, the speed of the ejection of the liquid through the holes is",
    [
      "$\\frac{VR{}^2}{{n}^3{r}^2}$",
      "$\\frac{{V}^2R}{nr}$",
      "$\\frac{V{R}^2}{{n}^2{r}^2}$",
      "$\\frac{V{R}^2}{n{r}^2}$"
    ],
    4,
    "AIPMT 2015 · Fluid Flow Bernoullis Principle And Viscosity",
    "Let the speed of the ejection of the liquid through the holes be v. Then according to the equation of continuity,\n\n$\\pi{R}^2V=n\\pi{r}^2v$\n\n$\\Rightarrow v=\\frac{\\pi{R}^2V}{n\\pi{r}^2}=\\frac{V{R}^2}{n{r}^2}$"
  ],
  [
    "Water rises to a height h in capillary tube. If the length of capillary tube above the surface of water is made less than h, then",
    [
      "water rises upto a point a little below the top and stays there.",
      "water does not rise at all.",
      "water rises upto the tip of capillary tube and then starts overflowing like a fountain.",
      "water rises upto the top of capillary tube and stays there without overflowing."
    ],
    4,
    "AIPMT 2015 · Surface Tension Excess Pressure And Capillarity",
    "Water will not overflow but will change its radius of curvature."
  ],
  [
    "The Young's modulus of steel is twice that of brass. Two wires of same length and of same area of cross section, one of steel and another of brass are suspended from the same roof. If we want the lower ends of the wires to be at the same level, then the weights added to the steel and brass wires must be in the ratio of",
    [
      "4 : 1",
      "1 : 1",
      "1 : 2",
      "2 : 1"
    ],
    4,
    "AIPMT 2015 · Mechanical Properties of Solids",
    "[[IMG:/assets/pyq-diagrams/physics/diag_446f33bfde4f.webp]]\n\nYoung's modulus $Y=\\frac{W}{A}.\\frac{l}{\\Delta l}$\n\n$\\frac{{W}_1}{{Y}_1}=\\frac{{W}_2}{{Y}_2}$\n\n[$\\because A,l,\\Delta l$ same for both brass and steel]\n\n$\\frac{{W}_1}{{W}_2}=\\frac{{Y}_1}{{Y}_2}=2$\n\n$[\\frac{{Y}_{steel}}{{Y}_{brass}}=2given]$"
  ],
  [
    "The two ends of a metal rod are maintained at temperatures 100[[SUP:o]]C and 110[[SUP:o]]C. The rate of heat flow in the rod is found to be 4.0 J/s. If the ends are maintained at temperatures 200[[SUP:o]]C and 210[[SUP:o]]C, the rate of heat flow will be",
    [
      "8.0 J/s",
      "4.0 J/s",
      "44.0 J/s",
      "16.8 J/s"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Newtons Law of Cooling",
    "As the temperature difference $\\Delta T$ = 10°C as well as the thermal resistance is same for both the cases, so thermal current or rate of heat flow will also be same for both the cases."
  ],
  [
    "A wind with speed 40 m/s blows parallel to the roof of a house. The area of the roof is 250 m[[SUP:2]]. Assuming that the pressure inside the house is atmospheric pressure, the force exerted by the wind on the roof and the direction of the force will be $({\\rho}_{air}=1.2kg/{m}^3)$",
    [
      "2.4 $\\times$ 10[[SUP:5]] N, upwards",
      "2.4 $\\times$ 10[[SUP:5]] N, downwards",
      "4.8 $\\times$ 10[[SUP:5]] N, downwards",
      "4.8 $\\times$ 10[[SUP:5]] N, upwards"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Fluid Flow Bernoullis Principle And Viscosity",
    "Using Bernoulli's theorem and assuming density constant,\n\nP[[SUB:1]]+1/2ρv[[SUB:1]][[SUP:2]] = P[[SUB:2]]+1/2ρv[[SUB:2]][[SUP:2]]\n\nwhere:\nP[[SUB:2]] = pressure outside house\nP[[SUB:1]] = pressure inside house\nv[[SUB:1]] = speed of air inside house\nv[[SUB:2]] = speed of air outside house\n\nPressure difference,\n\nP[[SUB:1]] – P[[SUB:2]] = 1/2ρ [v[[SUB:2]][[SUP:2]] – v[[SUB:1]][[SUP:2]]]\n\nNow, P[[SUB:1]] – P[[SUB:2]] = 1/2 × 1.2 [40[[SUP:2]] – 0[[SUP:2]]]\n\nP[[SUB:1]] – P[[SUB:2]] = 960 N/m[[SUP:2]]\n\nSince Pressure P = Force/Area, so force acting on roof will be :\n\nF = P × A\n\nF = 960 × 250\n\nF = 960 × 1000/4\n\nF = 24×10[[SUP:4]] or 2.4×10[[SUP:5]] N\n\nwhich is acting upward."
  ],
  [
    "The approximate depth of an ocean is 2700 m. The compressiblity of water is 45.4 $\\times$ 10[[SUP:$-$11]] Pa[[SUP:$-$1]] and density of water is 10[[SUP:3]] kg/m[[SUP:3]]. What fractional compression of water will be obtained at the bottom of the ocean?",
    [
      "1.2 $\\times$ 10[[SUP:$-$2]]",
      "1.4 $\\times$ 10[[SUP:$-$2]]",
      "0.8 $\\times$ 10[[SUP:$-$2]]",
      "1.0 $\\times$ 10[[SUP:$-$2]]"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Pressure Density Pascals Law And Archimedes Principle",
    "Compressibility of water, K = 45.4 × 10[[SUP:–11]] Pa[[SUP:–1]]\n\ndensity of water P = 10[[SUP:3]] kg/m[[SUP:3]]\n\ndepth of ocean, h = 2700 m\n\nWe have to find $\\frac{\\Delta V}{V}=?$\n\nAs we know, compressibility,\n\n$K=\\frac{1}{B}=\\frac{(\\Delta V/V)}{P}(P=\\rho gh)$\n\nSo, $(\\frac{\\Delta V}{V})=K\\rho gh$\n\n= 45.4 × 10[[SUP:–11]] × 10[[SUP:3]] × 10 × 2700 = 1.2258 × 10[[SUP:–2]]"
  ],
  [
    "Copper of fixed volume V is drawn into wire of length $l$. When this wire is subjected to a constant force F, the extension produced in the wire is $\\Delta$$l$. Which of the following graphs is a straight line ?",
    [
      "$\\Delta$$l$ versus 1/$l$",
      "$\\Delta$$l$ versus $l$[[SUP:2]]",
      "$\\Delta$$l$ versus 1/$l$[[SUP:2]]",
      "$\\Delta$$l$ versus $l$"
    ],
    2,
    "AIPMT 2014 · Stress Strain Curve Thermal Stress And Elastic Pe",
    "From Young Modulus $Y=Fl/A\\Delta l=Fl/(V/l)\\Delta l$\n\nNow $\\Delta l=F{l}^2/VY$\n\nAlso $\\Delta l\\propto{l}^2$"
  ],
  [
    "A certain number of spherical drops of a liquid of radius r coalesce to form a single drop of radius R and volume V. If T is the surface tension of the liquid, then",
    [
      "energy = 4VT $(\\frac{1}{r}-\\frac{1}{R})$ is released.",
      "energy = 3VT$(\\frac{1}{r}+\\frac{1}{R})$ is absorbed.",
      "energy = 3VT$(\\frac{1}{r}-\\frac{1}{R})$ is released",
      "energy is neither released nor absorbed."
    ],
    3,
    "AIPMT 2014 · Surface Tension Excess Pressure And Capillarity",
    "As surface area decreases so energy is released.\n\nEnergy released = $4\\pi{R}^2T[{n}^{1/3}-1]$\n\nwhere R = n[[SUP:1/3]]r\n\n$=4\\pi{R}^3T[\\frac{1}{r}-\\frac{1}{R}]=3VT[\\frac{1}{r}-\\frac{1}{R}]$"
  ],
  [
    "Steam at 100[[SUP:o]]C is passed into 20 g of water at 10[[SUP:o]]C. When water acquires a temperature of 80[[SUP:o]]C, the mass of water present will be\n\n[Take specific heat of water = 1 cal g[[SUP:$-$1]] [[SUP:o]]C[[SUP:$-$1]] and latent heat of steam = 540 cal g[[SUP:$-$1]]]",
    [
      "24 g",
      "31.5 g",
      "42.5 g",
      "22.5 g"
    ],
    4,
    "AIPMT 2014 · Newtons Law of Cooling",
    "According to the principle of calorimetry.\n\nHeat lost = Heat gained\n\n$m{L}_{v}+m{s}_{w}\\Delta\\theta={m}_{w}{s}_{w}\\Delta\\theta$\n\n$\\Rightarrow$ m × 540 + m × 1 × (100 – 80)\n\n= 20 × 1 × (80 – 10)\n\n$\\Rightarrow$ m = 2.5 g\n\nTherefore total mass of water at 80°C\n\n= (20 + 2.5) g = 22.5 g"
  ],
  [
    "Certain quantity of water cools from 70[[SUP:o]]C to 60[[SUP:o]]C in the first 5 minutes and to 54[[SUP:o]]C in the next 5 minutes. The temperature of the surroundings is",
    [
      "45[[SUP:o]]C",
      "20[[SUP:o]]C",
      "42[[SUP:o]]C",
      "10[[SUP:o]]C"
    ],
    1,
    "AIPMT 2014 · Newtons Law of Cooling",
    "Let the temperature of surroundings be ${\\theta}_0$\nBy Newton's law of cooling\n\n$\\frac{{\\theta}_1-{\\theta}_2}{t}=k[\\frac{{\\theta}_1-{\\theta}_2}{2}-{\\theta}_0]$\n\n$\\Rightarrow\\frac{70-60}{5}=k[\\frac{70+60}{2}-{\\theta}_0]$\n\n$\\Rightarrow 2=k[65-{\\theta}_0]$\n\nSimilarly, $\\frac{60-54}{5}=k[\\frac{60+54}{2}-{\\theta}_0]$\n\n$\\Rightarrow\\frac{6}{5}=k[57-{\\theta}_0]$\n\nBy dividing (i) by (ii) we have\n\n$\\frac{10}{6}=\\frac{65-{\\theta}_0}{57-{\\theta}_0}\\Rightarrow{\\theta}_0={45}^{o}$"
  ],
  [
    "If the ratio of diameters, lengths and Young's modulus of steel and copper wires shown in the figure are p, q and s respectively, then the corresponding ratio of increase in their lengths would be\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2013-karnataka_q133_1.webp]]",
    [
      "$(\\frac{5q}{7s{p}^2})$",
      "$(\\frac{7q}{5s{p}^2})$",
      "$(\\frac{2q}{5sp})$",
      "$(\\frac{7q}{5sp})$"
    ],
    2,
    "NEET 2013 (Karnataka) · Mechanical Properties of Solids",
    "From formula,\n\nIncrease in length $\\Delta L=\\frac{FL}{AY}=\\frac{4FL}{\\pi{D}^2Y}$\n\n$\\frac{\\Delta{L}_{S}}{\\Delta{L}_{C}}=\\frac{{F}_{S}}{{F}_{C}}{(\\frac{{D}_{C}}{{D}_{S}})}^2\\frac{{Y}_{C}}{{Y}_{S}}\\frac{{L}_{S}}{{L}_{C}}$\n\n$=\\frac{7}{5}\\times{(\\frac{1}{p})}^2(\\frac{1}{s})q=\\frac{7q}{(5s{p}^2)}$"
  ],
  [
    "A fluid is in streamline flow across a horizontal pipe of variable area of cross section. For this which of the following statements is correct?",
    [
      "The velocity is maximum at the narrowest part of the pipe and pressure is maximum at the widest part of the pipe.",
      "Velocity and pressure both are maximum at the narrowest part of the pipe.",
      "velocity and pressure both are maximum at the widest part of the pipe.",
      "The velocity is minimum at the narrowest part of the pipe and the pressure is minimum at the widest part of the pipe."
    ],
    1,
    "NEET 2013 (Karnataka) · Fluid Flow Bernoullis Principle And Viscosity",
    "According to Bernoulli’s theorem,\n\n$P+\\frac{1}{2}\\rho{v}^2$ = constant and Av = constant\n\nIf A is minimum, v is maximum, P is minimum."
  ],
  [
    "The density of water at 20[[SUP:o]]C is 998 kg/m[[SUP:3]] and at 40[[SUP:o]]C is 992 kg/m[[SUP:3]]. The coefficient of volume expansion of water is",
    [
      "3 $\\times$ 10[[SUP:$-$4]]/[[SUP:o]]C",
      "2 $\\times$ 10[[SUP:$-$4]]/[[SUP:o]]C",
      "6 $\\times$ 10[[SUP:$-$4]]/[[SUP:o]]C",
      "10 $\\times$ 10[[SUP:$-$4]]/[[SUP:o]]C"
    ],
    1,
    "NEET 2013 (Karnataka) · Pressure Density Pascals Law And Archimedes Principle",
    "From question,\n\n$\\Delta\\rho$ = (998 – 992) kg/m[[SUP:3]] = 6 kg/m[[SUP:3]]\n\n$\\rho=\\frac{998+992}{2}kg/{m}^3=995kg/{m}^3$\n\n$\\rho=\\frac{m}{v}$\n\n$\\Rightarrow\\frac{\\Delta\\rho}{\\rho}=-\\frac{\\Delta V}{V}\\Rightarrow|\\frac{\\Delta\\rho}{\\rho}|=|\\frac{\\Delta V}{V}|$\n\n$\\therefore$ Coefficient of volume expansion of water,\n\n$\\frac{1}{V}\\frac{\\Delta V}{\\Delta t}=\\frac{1}{\\rho}\\frac{\\Delta\\rho}{\\Delta t}=\\frac{6}{995\\times 20}\\approx 3\\times{10}^{-4}{/}^{o}C$"
  ],
  [
    "The wettability of a surface by a liquid depends primarily on",
    [
      "density",
      "angle of contact between the surface and the liquid",
      "viscosity",
      "surface tension"
    ],
    2,
    "NEET 2013 · Surface Tension Excess Pressure And Capillarity",
    "The wettability of a surface by a liquid depends primarily on angle of contact between the surface and the liquid."
  ],
  [
    "The following four wires are made of the same material. Which of these will have the largest extension when the same tension is applied?",
    [
      "length = 200 cm, diameter = 2 mm",
      "length = 300 cm, diameter = 3 mm",
      "length = 50 cm, diameter = 0.5 mm",
      "length = 100 cm, diameter = 1 mm"
    ],
    3,
    "NEET 2013 · Mechanical Properties of Solids",
    "$F=\\frac{YA}{L}\\times\\ell$\n\nSo, extension, $\\ell\\propto\\frac{L}{A}\\propto\\frac{L}{{D}^2}$\n\n[$\\therefore$ F and Y are constant]\n\n${\\ell}_1\\propto\\frac{100}{{1}^2}\\propto 100$ and ${\\ell}_2\\propto\\frac{200}{{2}^2}\\propto 50$\n\n${\\ell}_3\\propto\\frac{300}{{3}^2}\\propto\\frac{100}{3}$ and ${\\ell}_4\\propto\\frac{50}{\\frac{1}{4}}\\propto 200$\n\nThe ratio of $\\frac{L}{{D}^2}$ is maximum for case (length = 50 cm, diameter = 0.5 mm)"
  ],
  [
    "If the radius of a star is R and it acts as a black body, what would be the temperature of the star, in which the rate of energy production is Q?",
    [
      "$\\frac{Q}{4\\pi{R}^2\\sigma}$",
      "${(\\frac{Q}{4\\pi{R}^2\\sigma})}^{-1/2}$",
      "${(\\frac{4\\pi{R}^2Q}{\\sigma})}^{1/4}$",
      "${(\\frac{Q}{4\\pi{R}^2\\sigma})}^{1/4}$"
    ],
    4,
    "AIPMT 2012 Prelims · Newtons Law of Cooling",
    "Stefan’s law for black body radiation\n\n$Q=\\sigma eA{T}^4$\n\n$\\therefore T={[\\frac{Q}{\\sigma(4\\pi{R}^2)}]}^{1/4}$"
  ],
  [
    "Liquid oxygen at 50 K is heated to 300 K at constant pressure of 1 atm. The rate of heating is constant. Which one of the following graphs represents the variation of temperature with time ?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q142_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q142_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q142_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q142_4.webp]]"
    ],
    1,
    "AIPMT 2012 Prelims · Newtons Law of Cooling",
    "Temperature of liquid oxygen will first increase in the same phase. Then, the liquid oxygen will change to gaseous phase during which temperature will remain constant, After that temperature of oxygen in gaseous state will increase. Hence option (a) represents corresponding temperature-time graph."
  ],
  [
    "The total radiant energy per unit area, normal to the direction of incidence, received at a distance R from the centre of a star of radius r, whose outer surface radiates as a black body at a temperature TK is given by",
    [
      "$\\frac{\\sigma{r}^2{T}^4}{{R}^2}$",
      "$\\frac{\\sigma{r}^2{T}^4}{4\\pi{R}^2}$",
      "$\\frac{\\sigma{r}^2{T}^4}{{R}^4}$",
      "$\\frac{4\\pi\\sigma{r}^2{T}^4}{{R}^2}$"
    ],
    1,
    "AIPMT 2010 Prelims · Newtons Law of Cooling",
    "According to the Stefan Boltzmann law, the power radiated by the star whose outer surface radiates as a black body at temperature T K is given by\n\n$P=\\sigma 4\\pi{r}^2{T}^4$\n\nwhere, r = radius of the star\n$\\sigma$ = Stefan’s constant\n\nThe radiant power per unit area received at a distance R from the centre of a star is\n\n$S=\\frac{P}{4\\pi{R}^2}=\\frac{\\sigma 4\\pi{r}^2{T}^4}{4\\pi{R}^2}=\\frac{\\sigma{r}^2{T}^4}{{R}^2}$"
  ],
  [
    "A black body at 227[[SUP:o]]C radiates heat at the rate of 7 cals/cm[[SUP:2]]s. At a temperature of 727[[SUP:o]]C, the rate of heat radiated in the same units will be",
    [
      "50",
      "112",
      "80",
      "60"
    ],
    2,
    "AIPMT 2009 · Newtons Law of Cooling",
    "Rate of heat radiated at (227 + 273) K = 7 cals/(cm[[SUP:2]]s)\n\nLet rate of heat radiated at (727 + 273) K = x cals/(cm[[SUP:2]]s)\n\nBy Stefan’s law, 7 $\\propto$ (500)[[SUP:4]] and x $\\propto$ (1000)[[SUP:4]]\n\n$\\therefore$ $\\frac{x}{7}={2}^4\\Rightarrow x=7\\times{2}^4=112$ cals/(cm[[SUP:2]]s)"
  ],
  [
    "Assuming the sun to have a spherical outer surface of radius r, radiating like a black body at temperature t[[SUP:o]]C, the power received by a unit surface, (normal to the incident rays) at a distance R from the centre of the sun is\n\nwhere $\\sigma$ is the Stefan's constant.",
    [
      "$\\frac{{r}^2\\sigma{(t+273)}^4}{4\\pi{R}^2}$",
      "$\\frac{16{\\pi}^2{r}^2\\sigma{t}^4}{{R}^2}$",
      "$\\frac{{r}^2\\sigma{(t+273)}^4}{{R}^2}$",
      "$\\frac{4\\pi{r}^2\\sigma{t}^4}{{R}^2}$"
    ],
    3,
    "AIPMT 2007 · Newtons Law of Cooling",
    "Power radiated by the sun at t°C\n\n$=\\sigma{(t+273)}^44\\pi{r}^2$\n\nPower received by a unit surface\n\n$=\\frac{\\sigma{(t+273)}^44\\pi{r}^2}{4\\pi{R}^2}=\\frac{{r}^2\\sigma{(t+273)}^4}{{R}^2}$"
  ],
  [
    "A black body is at 727[[SUP:o]]C. It emits energy at a rate which is proportional to",
    [
      "(1000)[[SUP:4]]",
      "(1000)[[SUP:2]]",
      "(727)[[SUP:4]]",
      "(727)[[SUP:2]]"
    ],
    1,
    "AIPMT 2007 · Newtons Law of Cooling",
    "According to Stefan’s law, rate of energy radiated $E\\propto{T}^4$\n\nwhere T is the absolute temperature of a black body.\n\n$\\therefore E\\propto{(727+273)}^4\\Rightarrow E\\propto{[1000]}^4$"
  ],
  [
    "If $\\lambda$[[SUB:m]] denotes the wavelength at which the radioactive amission from a black body at a temperature TK is maximum, then",
    [
      "${\\lambda}_{m}\\propto{T}^4$",
      "${\\lambda}_{m}$ is independent of T",
      "${\\lambda}_{m}$ $\\propto$ T",
      "${\\lambda}_{m}\\propto{T}^{-1}$"
    ],
    4,
    "AIPMT 2004 · Newtons Law of Cooling",
    "From Wein’s displacement law\n\n${\\lambda}_{m}T$ = constant\n\n$\\Rightarrow{\\lambda}_{m}\\propto{T}^{-1}$"
  ],
  [
    "Unit of Stefan's constant is",
    [
      "watt m[[SUP:2]] K[[SUP:4]]",
      "watt m[[SUP:2]]/K[[SUP:4]]",
      "watt/m[[SUP:2]] K",
      "watt/m[[SUP:2]]K[[SUP:4]]"
    ],
    4,
    "AIPMT 2002 · Newtons Law of Cooling",
    "Unit of Stefan’s constant is watt/m[[SUP:2]]K[[SUP:4]]."
  ],
  [
    "For a black body at temperature 727[[SUP:o]]C, its radiating power is 60 watt and temperature of surrounding is 227[[SUP:o]]C. If temperature of black body is changed to 1227[[SUP:o]]C then its radiating power will be",
    [
      "304 W",
      "320 W",
      "240 W",
      "120 W"
    ],
    2,
    "AIPMT 2002 · Newtons Law of Cooling",
    "Radiating power of a black body\n\n$={E}_0=\\sigma({T}^4-{T}_0^4)A$\n\nwhere $\\sigma$ is known as the Stefan-Boltzmann constant, A is the surface area of a black body, T is the temperature of the black body and T[[SUB:0]] is the temperature of the surrounding.\n\n$\\therefore$ 60 = $\\sigma$(1000[[SUP:4]] – 500[[SUP:4]])    ...(i)\n\n[T = 727[[SUP:o]]C = 727 + 273 = 1000 K, T0 = 227[[SUP:o]]C = 500 K].\n\nIn the second case, T = 1227[[SUP:o]]C = 1500 K and let E' be the radiating power.\n\n$\\therefore$ E' = $\\sigma$(1500[[SUP:4]] – 500[[SUP:4]])    ...(ii)\n\nFrom (i) and (ii) we have\n\n$\\frac{E'}{60}=\\frac{{1500}^4-{500}^4}{{1000}^4-{500}^4}=\\frac{{15}^4-{5}^4}{{10}^4-{5}^4}=\\frac{50000}{9375}$\n\n$\\therefore$ $E'=\\frac{50000}{9375}\\times 60=320W$"
  ],
  [
    "Which of the following is best close to an ideal black body?",
    [
      "black lamp",
      "cavity maintained at constant temperature",
      "platinium black",
      "a lump of charcoal heated to high temperature."
    ],
    2,
    "AIPMT 2002 · Newtons Law of Cooling",
    "[[IMG:/assets/pyq-diagrams/physics/diag_4a3454d63dd9.webp]]\n\nAn ideal black body is one which absorbs all the incident radiation without reflecting or transmitting any part of it. Black lamp absorbs approximately 96% of incident radiation.\n\nAn ideal black body can be realized in practice by a small hole in the wall of a hollow body (as shown in figure) which is at uniform temperature. Any radiation entering the hollow body through the holes suffers a number of reflections and ultimately gets completely absorbed. This can be facilitated by coating the interior surface with black so that about 96% of the radiation is absorbed at each reflection. The portion of the interior surface opposite to the hole is made conical to avoid the escape of the reflected ray after one reflection."
  ],
  [
    "The Wien's displacement law express relation between",
    [
      "wavelength corresponding to maximum energy and temperature",
      "radiation energy and wavelength",
      "temperature and wavelength",
      "colour of light and temperature."
    ],
    1,
    "AIPMT 2002 · Newtons Law of Cooling",
    "Wien’s displacement law states that the product of absolute temperature and the wavelength at which the emissive power is maximum is constant i.e. ${\\lambda}_{max}$ T = constant. Therefore it expresses relation between wavelength corresponding to maximum energy and temperature."
  ],
  [
    "A black body has maximum wavelength $\\lambda$[[SUB:m]] at 2000 K. Its corresponding wavelength at 3000 K will be",
    [
      "$\\frac{3}{2}{\\lambda}_{m}$",
      "$\\frac{2}{3}{\\lambda}_{m}$",
      "$\\frac{16}{81}{\\lambda}_{m}$",
      "$\\frac{81}{16}{\\lambda}_{m}$"
    ],
    2,
    "AIPMT 2001 · Newtons Law of Cooling",
    "According\nto Wein's displacement law,\n\n${\\lambda}_{m}T$ = 2.88 × 10[[SUP:–3]]\n\nWhen T = 2000 K,\n\n${\\lambda}_{m}$(2000) = 2.88 × 10[[SUP:–3]]   ....(1)\n\nWhen T = 3000 K,\n\n${\\lambda}_{m}^{'}$ (3000) = 2.88 × 10[[SUP:–3]]    ....(2)\n\nDividing (1) by (2),\n\n$\\frac{2}{3}\\frac{{\\lambda}_{m}}{{\\lambda}_{m}^{'}}=1$\n\n$\\Rightarrow\\frac{{\\lambda}_{m}}{{\\lambda}_{m}^{'}}=\\frac{3}{2}$\n\n$\\Rightarrow{\\lambda}_{m}^{'}=\\frac{2}{3}{\\lambda}_{m}$"
  ],
  [
    "A beaker full of hot water is kept in a room. If it cools from ${80}^{\\circ}\\mathrm{C}$ to ${75}^{\\circ}\\mathrm{C}$ in ${t}_1$ minutes, from ${75}^{\\circ}\\mathrm{C}$ to ${70}^{\\circ}\\mathrm{C}$ in ${t}_2$ minutes and from ${70}^{\\circ}\\mathrm{C}$ to ${65}^{\\circ}\\mathrm{C}$ in ${t}_3$ minutes, then",
    [
      "${t}_1<{t}_2<{t}_3$",
      "${t}_1>{t}_2>{t}_3$",
      "${t}_1={t}_2={t}_3$",
      "${t}_1<{t}_2={t}_3$"
    ],
    1,
    "AIPMT 1995 · Newtons Law of Cooling",
    "Newton's law of cooling: rate of cooling $-\\frac{dT}{dt}\\propto(T-{T}_0)$, where ${T}_0$ is the room temperature.\n\nEach interval is the same ${5}^{\\circ}\\mathrm{C}$ fall, but the mean temperature of the water in the three intervals is ${77.5}^{\\circ}\\mathrm{C}$, ${72.5}^{\\circ}\\mathrm{C}$ and ${67.5}^{\\circ}\\mathrm{C}$, so its excess over ${T}_0$ keeps decreasing.\n\nA smaller excess means slower cooling, so each successive ${5}^{\\circ}\\mathrm{C}$ fall takes longer: ${t}_1<{t}_2<{t}_3$."
  ]
];

export const phy09Pyqs: Question[] = buildChapterPyqs('phy-ch9', RAW_PYQS);
