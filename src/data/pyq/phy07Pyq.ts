import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "A thin horizontal disc is rotating about a vertical axis passing through its fixed centre $O$. Its angular momentum is ${L}_{A}$ and ${L}_{B}$ computed about points $A$ and $B$, respectively, with $OB=2\\times OA$. The value of $\\frac{{L}_{A}}{{L}_{B}}$ is:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/re-neet-2026_q138_1.webp]]",
    [
      "2",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "1"
    ],
    4,
    "RE-NEET 2026 · Angular Momentum",
    "$\\vec{L}=\\vec{r}\\times\\vec{P}+{I}_{\\mathrm{cm}}\\vec{\\omega}$\n\n$\\vec{P}=0$ for both axis\n\nSo ${\\vec{L}}_{A}={\\vec{L}}_{B}={I}_{\\mathrm{cm}}\\vec{\\omega}$\n\n$\\frac{{\\vec{L}}_{A}}{{\\vec{L}}_{B}}=1$"
  ],
  [
    "A solid sphere $A$ of radius $R$ and mass $M$ is attached at a point to a smaller solid sphere $B$ of radius $r<R$ and mass $m<M$. Assume that the line joining their centres lies along the horizontal. The moment of inertia of the system calculated about a vertical axis passing through the centre of $A$ is ${I}_{A}$ and that about a vertical axis passing through the centre of $B$ is ${I}_{B}$. The difference ${I}_{A}-{I}_{B}$ is:\n\n[[IMG:/assets/pyq-diagrams/physics/diag_936d9d29c1b2.webp]]",
    [
      "0",
      "$(M-m)(R+r{)}^2$",
      "$(m-M)(R+r{)}^2$",
      "$(m-M)(R-r{)}^2$"
    ],
    3,
    "RE-NEET 2026 · Moment of Inertia",
    "Using ${I}_{C}=\\frac{2}{5}m{R}^2$ and parallel axis theorem, moment of inertia of system\n\n[[IMG:/assets/pyq-diagrams/physics/diag_ef0e035d21ef.webp]]\n\n$$\\begin{aligned}&{I}_{A}=\\frac{2}{5}M{R}^2+\\frac{2}{5}m{r}^2+m(R+r{)}^2...(1) \\\\ &\\text{Similarly,}\\end{aligned}$$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_91805198d93b.webp]]\n\n$$\\begin{aligned}&{I}_{B}=\\frac{2}{5}M{R}^2+M(R+r{)}^2+\\frac{2}{5}m{r}^2...(2) \\\\ &\\text{Now, subtracting (1) and (2)} \\\\ &{I}_{A}-{I}_{B}=(m-M)(R+r{)}^2\\end{aligned}$$"
  ],
  [
    "The angular speed of a flywheel is increased from 600 rpm to 1200 rpm in 10 s . The number of revolutions completed by the flywheel during this time is:",
    [
      "900",
      "600",
      "150",
      "300"
    ],
    3,
    "NEET 2026 · Torque",
    "$$\\begin{aligned}&\\ \\alpha=\\frac{{\\omega}_2-{\\omega}_1}{\\Delta t}=(\\frac{1200-600}{10})\\frac{2\\pi}{60}=2\\pi\\mathrm{rad}/{\\mathrm{s}}^2 \\\\ &\\begin{aligned}\\Rightarrow & \\text{Use equation of motion,}{\\omega}_2^2={\\omega}_1^2+2\\alpha\\theta \\\\ \\Rightarrow & {\\omega}_2=1200\\times\\frac{2\\pi}{60}=40\\pi \\\\ &{\\omega}_1=600\\times\\frac{2\\pi}{60}=20\\pi \\\\ &(40\\pi{)}^2=(20\\pi{)}^2+2\\times 2\\pi\\theta \\\\ \\Rightarrow & 1200{\\pi}^2=4\\pi\\theta \\\\ \\Rightarrow & \\theta=300\\pi\\text{radian} \\\\ \\Rightarrow & \\text{Number of revolution}=\\frac{\\theta}{2\\pi}=150\\end{aligned}\\end{aligned}$$"
  ],
  [
    "A thin wire of length ' $L$ ' and linear mass density ' $m$ ' is bent into a circular ring (in $x-y$ plane) with centre ' $C$ ' as shown in figure. The moment of inertia of the ring about an axis $yy'$ will be:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2026_q170_1.webp]]",
    [
      "$\\frac{3m{L}^3}{8\\pi}$",
      "$\\frac{3m{L}^3}{8{\\pi}^2}$",
      "$\\frac{3m{L}^2}{8\\pi}$",
      "$\\frac{3m{L}^2}{8{\\pi}^2}$"
    ],
    2,
    "NEET 2026 · Moment of Inertia",
    "Mass of thin wire $=($ Linear mass density $)\\times($ Length $)$\n\n$\\Rightarrow M=mL$\n\n$L=2\\pi r$, where $r=$ radius of circular ring $=\\frac{L}{2\\pi}$\n\nUsing parallel axis theorem,\n\n$$\\begin{aligned}&{I}_{yy'}={I}_{CM}+M{r}^2=\\frac{M{r}^2}{2}+M{r}^2=\\frac{3}{2}M{r}^2 \\\\ &\\Rightarrow{I}_{yy'}=\\frac{3}{2}\\times(mL)\\times{(\\frac{L}{2\\pi})}^2=\\frac{3m{L}^3}{8{\\pi}^2}\\end{aligned}$$"
  ],
  [
    "A uniform rod of mass 20 kg and length 5 m leans against a smooth vertical wall making an angle of ${60}^{\\circ}$ with it. The other end rests on a rough horizontal floor. The friction force that the floor exerts on the rod is (Take $g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$)",
    [
      "200 N",
      "$200\\sqrt{3}\\ \\mathrm{N}$",
      "100 N",
      "$100\\sqrt{3}\\ \\mathrm{N}$"
    ],
    4,
    "NEET 2025 · Torque",
    "[[IMG:/assets/pyq-diagrams/physics/diag_65c492c2155f.webp]]\n\nFor translational equilibrium\n\n$$\\begin{aligned}&{N}_1=Mg \\\\ &{N}_2=f\\end{aligned}$$\n\nFor rotational equilibrium\n\nTorque about $A,Mg\\frac{L}{2}\\cos\\theta={N}_2L\\sin\\theta$\n\n$$\\begin{aligned}&\\frac{Mg}{2}\\cot\\theta={N}_2=f \\\\ &\\frac{Mg}{2}\\cot{30}^{\\circ}=f \\\\ &\\frac{Mg}{2}\\sqrt{3}={N}_2 \\\\ &100\\sqrt{3}=f\\end{aligned}$$"
  ],
  [
    "The Sun rotates around its centre once in 27 days. What will be the period of revolution if the Sun were to expand to twice its present radius without any external influence? Assume the Sun to be a sphere of uniform density.",
    [
      "115 days",
      "108 days",
      "100 days",
      "105 days"
    ],
    2,
    "NEET 2025 · Angular Momentum",
    "When considering the Sun as a solid sphere, the formula for the moment of inertia is given by:\n\n$I=\\frac{2}{5}m{R}^2$\n\nHere, $m$ is the mass and $R$ is the radius of the Sun.\n\nTo find the new period of revolution if the Sun expands to twice its current radius, we apply the conservation of angular momentum. The principle states that angular momentum before and after the expansion must be equal:\n\n$l'\\omega'=l\\omega$\n\nSubstituting the expression for angular momentum $(I\\times\\omega)$ for both initial and expanded states, we get:\n\n$\\frac{2}{5}m(2R{)}^2\\times\\frac{2\\pi}{T'}=\\frac{2}{5}m{R}^2\\times\\frac{2\\pi}{T}$\n\nThis simplifies to:\n\n$\\Rightarrow 4m{R}^2\\times\\frac{2\\pi}{T'}=m{R}^2\\times\\frac{2\\pi}{T}$\n\nCancelling out common terms, we find:\n\n$\\Rightarrow 4\\times\\frac{1}{T'}=\\frac{1}{T}$\n\nThus:\n\n$\\Rightarrow T'=4T=4\\times 27=108\\text{days}$\n\nTherefore, the new period of revolution would be 108 days if the Sun were to expand to twice its present radius, assuming it remains a sphere of uniform density and there are no external influences."
  ],
  [
    "A sphere of radius $R$ is cut from a larger solid sphere of radius $2R$ as shown in the figure. The ratio of the moment of inertia of the smaller sphere to that of the rest part of the sphere about the $Y$-axis is:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2025_q171_1.webp]]",
    [
      "$\\frac{7}{57}$",
      "$\\frac{7}{64}$",
      "$\\frac{7}{8}$",
      "$\\frac{7}{40}$"
    ],
    1,
    "NEET 2025 · Moment of Inertia",
    "For larger solid sphere about diameter $Y$-axis,\n\n${I}_{\\text{whole}}=\\frac{2}{5}M(2R{)}^2=\\frac{8}{5}M{R}^2$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_f54b78e00f3a.webp]]\n\nDensity of sphere is uniform\n\n$$\\begin{aligned}&\\Rightarrow\\frac{M}{{V}_{\\text{whole}}}=\\frac{{M}_{\\text{smaller}}}{{V}_{\\text{smaller}}}\\Rightarrow\\frac{M}{\\frac{4}{3}\\pi(2R{)}^3}=\\frac{M'}{\\frac{4}{3}\\pi{R}^3} \\\\ &\\Rightarrow M'=\\frac{M}{8}\\end{aligned}$$\n\nUsing parallel axis theorem for smaller sphere,\n\n$$\\begin{aligned}&I'={I}_{\\mathrm{cm}}+M'{R}^2=\\frac{2}{5}\\frac{M{R}^2}{8}+\\frac{M{R}^2}{8}=\\frac{7}{40}M{R}^2 \\\\ &\\therefore\\text{Ratio}=\\frac{{I}_{\\text{smaller}}}{{I}_{\\text{remaining}}}=\\frac{I'}{{I}_{\\text{whole}}-I'}=\\frac{\\frac{7}{40}M{R}^2}{(\\frac{8}{5}-\\frac{7}{40})M{R}^2}=\\frac{7}{64-7}=\\frac{7}{57}\\end{aligned}$$"
  ],
  [
    "The radius of gyration of a solid sphere of mass $5\\ \\mathrm{kg}$ about $XY$ is $5\\ \\mathrm{m}$ as shown in figure. The radius of the sphere is $\\frac{5x}{\\sqrt{7}}\\ \\mathrm{m}$, then the value of $x$ is:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024-re-examination_q166_1.webp]]",
    [
      "5",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$\\sqrt{5}$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Moment of Inertia",
    "${I}_{XY}={I}_{CM}+M{R}^2=\\frac{2}{5}M{R}^2+M{R}^2=\\frac{7}{5}M{R}^2=\\frac{7}{5}\\times 5{R}^2=7{R}^2\\text{.... (1)}$\n\n$$\\begin{aligned}&{I}_{XY}=M{K}^2=5\\times{5}^2\\ldots(2) \\\\ &\\therefore 5\\times{5}^2=7\\times{R}^2\\text{[From (1) and (2)]} \\\\ &\\Rightarrow R=\\sqrt{\\frac{5}{7}}\\times 5=\\frac{5x}{\\sqrt{7}}\\text{(Given)} \\\\ &\\therefore x=\\sqrt{5}\\end{aligned}$$"
  ],
  [
    "The moment of inertia of a thin rod about an axis passing through its mid point and perpendicular to the rod is $2400\\ \\mathrm{g}{\\ \\mathrm{cm}}^2$. The length of the $400\\ \\mathrm{g}$ rod is nearly:",
    [
      "8.5 cm",
      "17.5 cm",
      "20.7 cm",
      "72.0 cm"
    ],
    1,
    "NEET 2024 · Moment of Inertia",
    "$$\\begin{aligned}&\\text{Moment of inertia of rod}=I=\\frac{m{\\ell}^2}{12} \\\\ &\\Rightarrow 2400=400\\frac{{\\ell}^2}{12} \\\\ &\\Rightarrow 72={\\ell}^2 \\\\ &\\Rightarrow\\ell=\\sqrt{72}=8.48\\ \\mathrm{cm}\\simeq 8.5\\ \\mathrm{cm}\\end{aligned}$$"
  ],
  [
    "A wheel of a bullock cart is rolling on a level road as shown in the figure below. If its linear speed is $v$ in the direction shown, which one of the following options is correct ($P$ and $Q$ are any highest and lowest points on the wheel, respectively)?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024_q185_1.webp]]",
    [
      "Point $P$ moves slower than point $Q$",
      "Point $P$ moves faster than point $Q$",
      "Both the points $P$ and $Q$ move with equal speed",
      "Point $P$ has zero speed"
    ],
    2,
    "NEET 2024 · Combined Translational And Rotational Motion",
    "In the case of pure rolling,\n\n[[IMG:/assets/pyq-diagrams/physics/diag_5076f536f4c8.webp]]\n\nThe topmost point will have velocity $2v$ while point $Q$ i.e. lowest point will have zero velocity. Hence point $P$ moves faster than point $Q$."
  ],
  [
    "A constant torque of $100\\ \\mathrm{N}\\ \\mathrm{m}$ turns a wheel of moment of inertia $300\\ \\mathrm{kg}{\\ \\mathrm{m}}^2$ about an axis passing through its centre. Starting from rest, its angular velocity after $3\\ \\mathrm{s}$ is :-",
    [
      "1 rad/s",
      "5 rad/s",
      "10 rad/s",
      "15 rad/s"
    ],
    1,
    "NEET 2023 Manipur · Torque",
    "$$\\begin{aligned}\\tau & =\\mathrm{I}\\alpha\\Rightarrow\\alpha=\\frac{\\tau}{\\mathrm{I}}=\\frac{100}{300}=\\frac{1}{3}\\ \\mathrm{rad}/{\\sec}^2 \\\\ {\\omega}_{\\mathrm{i}} & =0 \\\\ {\\omega}_{\\mathrm{f}} & ={\\omega}_{\\mathrm{i}}+\\alpha\\mathrm{t} \\\\ &=0+\\frac{1}{3}\\times 3 \\\\ {\\omega}_{\\mathrm{f}} & =1\\ \\mathrm{rad}/\\sec\\end{aligned}$$"
  ],
  [
    "The ratio of radius of gyration of a solid sphere of mass $M$ and radius $R$ about its own axis to the radius of gyration of the thin hollow sphere of same mass and radius about its axis is :-",
    [
      "$5:3$",
      "$2:5$",
      "$\\sqrt{5}:\\sqrt{3}$",
      "$\\sqrt{3}:\\sqrt{5}$"
    ],
    4,
    "NEET 2023 · Moment of Inertia",
    "To solve this problem, we need to find the ratio of the radius of gyration for a solid sphere (K₁) to the radius of gyration for a thin hollow sphere (K₂) of the same mass M and radius R.\n\nThe moment of inertia (I) of a solid sphere about its own axis is given by :\n\n${I}_{solid}=\\frac{2}{5}M{R}^2$\n\nThe radius of gyration (K) is related to the moment of inertia (I) and mass (M) by the formula :\n\n$I=M{K}^2$\n\nSo for the solid sphere, we can find K₁ using :\n\n${K}_1^2=\\frac{{I}_{solid}}{M}=\\frac{2}{5}{R}^2$\n\n${K}_1=R\\sqrt{\\frac{2}{5}}$\n\nNow, for a thin hollow sphere, the moment of inertia about its axis is given by :\n\n${I}_{hollow}=\\frac{2}{3}M{R}^2$\n\nWe can find K₂ using :\n\n${K}_2^2=\\frac{{I}_{hollow}}{M}=\\frac{2}{3}{R}^2$\n\n${K}_2=R\\sqrt{\\frac{2}{3}}$\n\nNow, we need to find the ratio K₁ : K₂ :\n\n$\\frac{{K}_1}{{K}_2}=\\frac{R\\sqrt{\\frac{2}{5}}}{R\\sqrt{\\frac{2}{3}}}$\n\nThe R terms cancel out, and we are left with :\n\n$\\frac{{K}_1}{{K}_2}=\\frac{\\sqrt{\\frac{2}{5}}}{\\sqrt{\\frac{2}{3}}}$\n\nSimplify by taking the square root of the fraction :\n\n$\\frac{{K}_1}{{K}_2}=\\frac{\\sqrt{2}\\sqrt{3}}{\\sqrt{5}\\sqrt{2}}$\n\nNow, the square root of 2 terms cancel out, giving us :\n\n$\\frac{{K}_1}{{K}_2}=\\frac{\\sqrt{3}}{\\sqrt{5}}$"
  ],
  [
    "The angular acceleration of a body, moving along the circumference of a circle, is :",
    [
      "along the radius towards the centre",
      "along the tangent to its position",
      "along the axis of rotation",
      "along the radius, away from centre"
    ],
    3,
    "NEET 2023 · Torque",
    "[[IMG:/assets/pyq-diagrams/physics/diag_12de5254fdfa.webp]]\n\nAlong the axis of rotation."
  ],
  [
    "An energy of 484 J is spent in increasing the speed of a flywheel from 60 rpm to 360 rpm. The moment of inertia of the flywheel is :",
    [
      "0.07 kg-m[[SUP:2]]",
      "0.7 kg-m[[SUP:2]]",
      "3.22 kg-m[[SUP:2]]",
      "30.8 kg-m[[SUP:2]]"
    ],
    2,
    "NEET 2022 Phase 2 · Moment of Inertia",
    "From work - energy theorem\n\n$W=\\Delta k$ (change in Kinetic Energy)\n\nIn rotation, $KE=\\frac{1}{2}I{\\omega}^2$\n\n$484=\\frac{1}{2}I({\\omega}_{f}^2-{\\omega}_{i}^2)$\n\n$\\Rightarrow 484=\\frac{1}{2}I[{(2\\pi\\frac{360}{60})}^2-{(2\\pi\\times\\frac{60}{60})}^2]$\n\n$\\Rightarrow 484=\\frac{1}{2}I4{\\pi}^2(36-1)$\n\n$\\Rightarrow I\\simeq 0.7$ kg-m[[SUP:2]]"
  ],
  [
    "The angular speed of a fly wheel moving with uniform angular acceleration changes from 1200 rpm to 3120 rpm in 16 seconds. The angular acceleration in rad/s[[SUP:2]] is",
    [
      "2$\\pi$",
      "4$\\pi$",
      "12$\\pi$",
      "104$\\pi$"
    ],
    2,
    "NEET 2022 Phase 1 · Angular Momentum",
    "Angular acceleration $\\alpha=\\frac{{\\omega}_{f}-{\\omega}_{i}}{t}$\n\n${\\omega}_{f}=3120\\times\\frac{2\\pi}{60}$ rad/s\n\n${\\omega}_{i}=1200\\times\\frac{2\\pi}{60}$ rad/s\n\n$\\Rightarrow\\alpha=\\frac{(3120-1200)}{16}\\times\\frac{2\\pi}{60}=4\\pi$"
  ],
  [
    "The ratio of the radius of gyration of a thin uniform disc about an axis passing through its centre and normal to its plane to the radius of gyration of the disc about its diameter is",
    [
      "2 : 1",
      "$\\sqrt{2}$ : 1",
      "4 : 1",
      "1 : $\\sqrt{2}$"
    ],
    2,
    "NEET 2022 Phase 1 · Moment of Inertia",
    "[[IMG:/assets/pyq-diagrams/physics/diag_c9634b916c09.webp]]\n\n${l}_1=\\frac{M{R}^2}{2}$\n\n${k}_1=\\sqrt{\\frac{{l}_1}{M}}$\n\n$=\\frac{R}{\\sqrt{2}}$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_48b56aae07e5.webp]]\n\n${l}_2=\\frac{M{R}^2}{4}$\n\n${k}_2=\\sqrt{\\frac{{l}_2}{M}}$\n\n$=\\frac{R}{2}$\n\n$\\frac{{k}_1}{{k}_2}=\\frac{\\frac{R}{\\sqrt{2}}}{\\frac{R}{2}}$\n\n$=\\sqrt{2}:1$"
  ],
  [
    "From a circular ring of mass 'M' and radius 'R' an arc corresponding to a 90${}^{\\circ}$ sector is removed. The moment of inertia of the remaining part of the ring about an axis passing through the center of the ring and perpendicular to the plane of the ring is 'K' times 'MR[[SUP:2]]'. Then the value of 'K' is :",
    [
      "$\\frac{1}{8}$",
      "$\\frac{3}{4}$",
      "$\\frac{7}{8}$",
      "$\\frac{1}{4}$"
    ],
    2,
    "NEET 2021 · Moment of Inertia",
    "Given that,\n\nMass of Ring = M; Radius of Ring = R\n\nNow 90° arc is removed from circular ring, then\n\nMass removed = $\\frac{M}{4}$\n\n$\\therefore$ Mass of remaining portion = $\\frac{3M}{4}$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_6363f2e384f6.webp]]\n\nI = MR[[SUP:2]]\n\nI' = $\\frac{3M}{4}$R[[SUP:2]]\n\nI' = $\\frac{3}{4}$I\n\n$\\therefore$ K = $\\frac{3}{4}$"
  ],
  [
    "A uniform rod of length 200 cm and mass 500 g is balanced on a wedge placed at 40 cm mark. A mass of 2 kg is suspended from the rod at 20 cm and another unknown mass 'm' is suspended from the rod at 160 cm mark as shown in the figure. Find the value of 'm' such that the rod is in equilibrium. (g = 10 m/s[[SUP:2]])\n\n[[IMG:/assets/pyq-diagrams/physics/diag_10547d5fb8df.webp]]",
    [
      "$\\frac{1}{12}$kg",
      "$\\frac{1}{2}$kg",
      "$\\frac{1}{3}$kg",
      "$\\frac{1}{6}$kg"
    ],
    1,
    "NEET 2021 · Combined Translational And Rotational Motion",
    "By balancing torque\n\n2g $\\times$ 20 = 0.5g $\\times$ 60 + mg $\\times$ 120\n\n$\\Rightarrow$ m = $\\frac{0.5}{6}$ kg = $\\frac{1}{12}$ kg"
  ],
  [
    "The angular speed of the wheel of a vehicle is increased from 360 rpm to 1200 rpm in 14 second. Its angular acceleration is,",
    [
      "$1\\ \\mathrm{rad}/{\\mathrm{s}}^2$",
      "$2\\pi\\ \\mathrm{rad}/{\\mathrm{s}}^2$",
      "$28\\pi\\ \\mathrm{rad}/{\\mathrm{s}}^2$",
      "$120\\pi\\ \\mathrm{rad}/{\\mathrm{s}}^2$"
    ],
    2,
    "NEET 2020 Phase 2 · Torque",
    "Initial angular speed ${\\omega}_0=360\\times\\frac{2\\pi}{60}=12\\pi\\ \\mathrm{rad}/\\mathrm{s}$, final $\\omega=1200\\times\\frac{2\\pi}{60}=40\\pi\\ \\mathrm{rad}/\\mathrm{s}$\n\n$\\omega={\\omega}_0+\\alpha t\\Rightarrow\\alpha=\\frac{\\omega-{\\omega}_0}{t}$\n\n$\\alpha=\\frac{40\\pi-12\\pi}{14}=\\frac{28\\pi}{14}=2\\pi\\ \\mathrm{rad}/{\\mathrm{s}}^2$"
  ],
  [
    "Find the torque about the origin when a force of 3 $\\hat{j}$\nN acts on a particle whose position vector is 2 $\\hat{k}$ m.",
    [
      "6 $\\hat{j}$\nN m",
      "$-$\n6 $\\hat{i}$\nN m",
      "6 $\\hat{k}$\nN m",
      "6 $\\hat{i}$\nN m"
    ],
    2,
    "NEET 2020 Phase 1 · Torque",
    "Torque is the moment of Force applied.\n$\\overrightarrow{\\tau}=\\overrightarrow{r}\\times\\overrightarrow{F}$\n\n$\\overrightarrow{\\tau}=2\\hat{k}\\times 3\\hat{j}$\n\n$\\overrightarrow{\\tau}=-6\\hat{i}$\nNm"
  ],
  [
    "A solid cylinder of mass 2 kg and radius 50 cm rolls up an inclined plane of angle of inclination ${30}^{\\circ}$. The centre of mass of the cylinder has speed of 4 m/s. The distance travelled by the cylinder on the inclined surface will be, [take $g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$]",
    [
      "2.4 m",
      "2.2 m",
      "1.6 m",
      "1.2 m"
    ],
    1,
    "NEET 2019 (Odisha) · Combined Translational And Rotational Motion",
    "For a solid cylinder $I=\\frac{1}{2}M{R}^2$; rolling without slipping ($v=R\\omega$), total KE $=\\frac{1}{2}M{v}^2+\\frac{1}{2}I{\\omega}^2=\\frac{3}{4}M{v}^2$.\n\nAt the highest point all of it has become potential energy: $\\frac{3}{4}M{v}^2=Mgh$\n\n$h=\\frac{3{v}^2}{4g}=\\frac{3\\times 16}{40}=1.2\\ \\mathrm{m}$\n\nDistance along the incline $s=\\frac{h}{\\sin{30}^{\\circ}}=\\frac{1.2}{0.5}=2.4\\ \\mathrm{m}$"
  ],
  [
    "A solid cylinder of mass 2 kg and radius 4 cm is rotating about its axis at the rate of 3 rpm. The torque required to stop after 2$\\pi$ revolutions is :",
    [
      "2 × 10[[SUP:–3]] N m",
      "2 × 10[[SUP:–6]] N m",
      "2 × 10[[SUP:6]] N m",
      "12 × 10[[SUP:–4]] N m"
    ],
    2,
    "NEET 2019 · Torque",
    "According to work energy theorem,\n\nW = $\\frac{1}{2}I({\\omega}_{f}^2-{\\omega}_{i}^2)$\n\nGiven that,\n\n$\\theta$ = 2$\\pi$ revolution/minute\n\n$\\theta$ = 2$\\pi$ $\\times$ 2$\\pi$ = 4$\\pi$[[SUP:2]] rad\n\n${\\omega}_{i}=3\\times\\frac{2\\pi}{60}$ rad/s\n\n${\\omega}_{f}=0$ rad/s\n\nBy putting the value of ${\\omega}_{f}$ and ${\\omega}_{i}$, we get\n\n- $\\tau$$\\theta$ = $\\frac{1}{2}\\times\\frac{1}{2}m{r}^2(0-{\\omega}_{i}^2)$\n\n$\\Rightarrow$ $\\tau$ = $-\\frac{\\frac{1}{2}\\times\\frac{1}{2}\\times 2\\times{(4\\times{10}^{-2})}^2\\times{(-3\\times\\frac{2\\pi}{60})}^2}{4{\\pi}^2}$\n\n= 2 $\\times$ 10[[SUP:-6]] Nm"
  ],
  [
    "Two particles A and B are moving in uniform circular motion in concentric circles of radii r[[SUB:A]] and r[[SUB:B]] with speed v[[SUB:A]] and v[[SUB:B]] respecitively. Their time period of rotation is the same. The ratio of angular speed of A to that of B will be :",
    [
      "v[[SUB:A]] : v[[SUB:B]]",
      "1 : 1",
      "r[[SUB:B]] : r[[SUB:A]]",
      "r[[SUB:A]] : r[[SUB:B]]"
    ],
    2,
    "NEET 2019 · Angular Momentum",
    "Since, the time period for both the particle in same\nSo, T[[SUB:A]] = T[[SUB:B]] = T\n\nAngular velocity for A, (${\\omega}_{A}$) = $\\frac{2\\pi}{{T}_{A}}$\n\nAngular velocity for B, (${\\omega}_{B}$) = $\\frac{2\\pi}{{T}_{B}}$\n\nNow, the required ratio is\n\n$\\frac{{\\omega}_{A}}{{\\omega}_{B}}=\\frac{{T}_{B}}{{T}_{A}}=\\frac{T}{T}=1$"
  ],
  [
    "A disc of radius 2 m and mass 100 kg rolls on a horizontal floor. Its centre of mass has speed of 20 cm/s. How much work is needed to stop it?",
    [
      "1 J",
      "2 J",
      "3 J",
      "30 kJ"
    ],
    3,
    "NEET 2019 · Combined Translational And Rotational Motion",
    "$\\omega=\\frac{V}{R}=\\frac{0.2}{2}=$ 0.1 rad/sec\n\nApply the law of conservation of energy,\n\nWork required = change in kinetic energy\n\nSince, final KE = 0\n\nAnd, initial KE = $\\frac{1}{2}m{v}^2+\\frac{1}{2}I{\\omega}^2$\n\n= $\\frac{1}{2}m{v}^2+\\frac{1}{2}\\frac{M{R}^2}{2}{\\omega}^2$\n\n= $\\frac{1}{2}(100){(0.2)}^2+\\frac{1}{2}\\frac{100\\times{(2)}^2}{2}{(0.1)}^2$\n\n= 1 + $\\frac{1}{2}\\times 4$ = 3 J"
  ],
  [
    "A solid sphere is in rolling motion. In rolling\nmotion a body possesses translational kinetic\nenergy (K[[SUB:t]]) as well as rotational kinetic energy\n(K[[SUB:r]]) simultaneously. The ratio K[[SUB:t]]\n: (K[[SUB:t]] + K[[SUB:r]])\nfor the sphere is",
    [
      "7 : 10",
      "5 : 7",
      "10 : 7",
      "2 : 5"
    ],
    2,
    "NEET 2018 · Combined Translational And Rotational Motion",
    "In rolling motion,\n\nTranslational kinetic energy, K[[SUB:t]] = $\\frac{1}{2}m{v}^2$\n\nRotational kinetic energy, K[[SUB:r]] = $\\frac{1}{2}I{\\omega}^2$\n\n$\\therefore$ K[[SUB:t]] + K[[SUB:r]] = $\\frac{1}{2}m{v}^2$ + $\\frac{1}{2}I{\\omega}^2$\n\n= $\\frac{1}{2}m{v}^2+\\frac{1}{2}(\\frac{2}{5}m{r}^2){(\\frac{v}{r})}^2$\n\n= $\\frac{7}{10}m{v}^2$\n\n$\\therefore$ $\\frac{{K}_{t}}{{K}_{t}+{K}_{r}}=\\frac{\\frac{1}{2}m{v}^2}{\\frac{7}{10}m{v}^2}$ = $\\frac{5}{7}$"
  ],
  [
    "A solid sphere is rotating freely about its\nsymmetry axis in free space. The radius of\nthe sphere is increased keeping its mass same.\nWhich of the following physical quantities\nwould remain constant for the sphere?",
    [
      "Angular velocity",
      "Moment of inertia",
      "Rotational kinetic energy",
      "Angular momentum"
    ],
    4,
    "NEET 2018 · Combined Translational And Rotational Motion",
    "As sphere is in free space and no external torque is acting over it so its angular momentum will\nremain constant."
  ],
  [
    "Three objects, A : (a solid sphere), B : (a thin\ncircular disk) and C : (a circular ring), each\nhave the same mass M and radius R. They\nall spin with the same angular speed $\\omega$ about\ntheir own symmetry axes. The amounts of\nwork (W) required to bring them to rest, would\nsatisfy the relation",
    [
      "W[[SUB:C]] > W[[SUB:B]] > W[[SUB:A]]",
      "W[[SUB:A]] > W[[SUB:B]] > W[[SUB:C]]",
      "W[[SUB:B]] > W[[SUB:A]] > W[[SUB:C]]",
      "W[[SUB:A]] > W[[SUB:C]] > W[[SUB:B]]"
    ],
    1,
    "NEET 2018 · Moment of Inertia",
    "Work done required to bring them to rest\n\n$\\Delta$W = $\\Delta$K[[SUB:E]] (work-energy theorem)\n\n$\\Delta$W = $\\frac{1}{2}I{\\omega}^2$\n\nFor same $\\omega$, $\\Delta$W $\\propto$ I\n\nFor a solid sphere, I[[SUB:A]] = $\\frac{2}{5}M{R}^2$\n\nFor a thin circular disk, I[[SUB:B]] = $\\frac{1}{2}M{R}^2$\n\nFor a circular ring, I[[SUB:C]] = MR[[SUP:2]]\n\n$\\therefore$ I[[SUB:C]] > I[[SUB:B]] > I[[SUB:A]]\n\nSo, W[[SUB:C]] > W[[SUB:B]] > W[[SUB:A]]"
  ],
  [
    "The moment of the force, $\\overrightarrow{F}=4\\hat{i}+5\\hat{j}-6\\hat{k}$ at\n\n(2, 0, –3), about the point (2, –2, –2), is given by",
    [
      "$-8\\hat{i}-4\\hat{j}-7\\hat{k}$",
      "$-4\\hat{i}-\\hat{j}-8\\hat{k}$",
      "$-7\\hat{i}-8\\hat{j}-4\\hat{k}$",
      "$-7\\hat{i}-4\\hat{j}-8\\hat{k}$"
    ],
    4,
    "NEET 2018 · Torque",
    "Given, $\\overrightarrow{F}=4\\hat{i}+5\\hat{j}-6\\hat{k}$\n\nWe know,\n\nMoment of force, $\\overrightarrow{\\tau}=(\\overrightarrow{r}-{\\overrightarrow{r}}_0)\\times\\overrightarrow{F}$\n\nWhere ${\\overrightarrow{r}}_0=2\\hat{i}-2\\hat{j}-2\\hat{k}$\n\nand $\\overrightarrow{r}=2\\hat{i}+0\\hat{j}-3\\hat{k}$\n\n$\\overrightarrow{r}-{\\overrightarrow{r}}_0$ = $(2\\hat{i}+0\\hat{j}-3\\hat{k})-(2\\hat{i}-2\\hat{j}-2\\hat{k})$\n\n= $0\\hat{i}+2\\hat{j}-\\hat{k}$\n\n$\\overrightarrow{\\tau}=(\\overrightarrow{r}-{\\overrightarrow{r}}_0)\\times\\overrightarrow{F}$\n\n= $\\begin{vmatrix}\\hat{i} & \\hat{j} & \\hat{k} \\\\ 0 & 2 & -1 \\\\ 4 & 5 & -6\\end{vmatrix}$\n\n= (-12 + 5)$\\hat{i}$ - (+4)$\\hat{j}$ + (-8)$\\hat{k}$\n\n= $-7\\hat{i}-4\\hat{j}-8\\hat{k}$"
  ],
  [
    "A rope is wound around a hollow cylinder of mass 3 kg and radius 40 cm. What is the angular acceleration of the cylinder if the rope is pulled with a force of 30 N?",
    [
      "0.25 rad s[[SUP:$-$2]]",
      "25 rad s[[SUP:$-$2]]",
      "5 m s[[SUP:$-$2]]",
      "25 m s[[SUP:$-$2]]"
    ],
    2,
    "NEET 2017 · Torque",
    "[[IMG:/assets/pyq-diagrams/physics/diag_7077968e6280.webp]]\n\nGiven, mass of cylinder m = 3kg\n\nR = 40 cm = 0.4 m\n\nF = 30 N ; $\\alpha$ = ?\nAs we know, torque $\\tau$ = Ia\n\nF × R = MR[[SUP:2]]$\\alpha$\n\n$\\alpha$ = $\\frac{F\\times R}{M{R}^2}$\n\n$\\alpha=\\frac{30\\times(0.4)}{3\\times{(0.4)}^2}$\n\n$\\Rightarrow\\alpha=25rad/{s}^2$"
  ],
  [
    "Two discs of same moment of inertia rotating about their regular axis passing through centre and perpendicular to the plane of disc with angular velocities ${\\omega}_1$ and ${\\omega}_2$. They are brought into contact face to face coinciding the axis of rotation. The expression for loss of energy during this process is",
    [
      "$\\frac{1}{4}I{({\\omega}_1-{\\omega}_2)}^2$",
      "$I{({\\omega}_1-{\\omega}_2)}^2$",
      "$\\frac{1}{8}I{({\\omega}_1-{\\omega}_2)}^2$",
      "$\\frac{1}{2}I{({\\omega}_1+{\\omega}_2)}^2$"
    ],
    1,
    "NEET 2017 · Moment of Inertia",
    "According to the problem,\n\nI${\\omega}_1$ + I${\\omega}_2$ = 2I${\\omega}_0$\n\n${\\omega}_0$ = $\\frac{({\\omega}_1+{\\omega}_2)}{2}$\n\n${K}_{i}=\\frac{1}{2}I({{\\omega}_1}^2+{{\\omega}_2}^2)$\n\n${K}_{f}=\\frac{1}{4}I{({\\omega}_1+{\\omega}_2)}^2$\n\nLoss $\\Delta K=I[\\frac{{{\\omega}_1}^2}{2}+\\frac{{{\\omega}_2}^2}{2}-\\frac{{{\\omega}_1}^2}{4}-\\frac{{{\\omega}_2}^2}{4}-\\frac{2{\\omega}_1{\\omega}_2}{4}]$\n\n$=I[\\frac{{{\\omega}_1}^2}{4}+\\frac{{{\\omega}_2}^2}{4}-\\frac{2{\\omega}_1{\\omega}_2}{4}]$\n\n$=\\frac{I}{4}{[{\\omega}_1-{\\omega}_2]}^2$"
  ],
  [
    "Two rotating bodies A and B of masses m and 2m with moments of inertia ${I}_{A}$ and ${I}_{B}$ (${I}_{B}$ > ${I}_{A}$) have equal kinetic energy of rotation. If L[[SUB:A]] and L[[SUB:B]] be their angular momenta respectively, then",
    [
      "${L}_{A}=\\frac{{L}_{B}}{2}$",
      "${L}_{A}=2{L}_{B}$",
      "${L}_{B}>{L}_{A}$",
      "${L}_{A}>{L}_{B}$"
    ],
    3,
    "NEET 2016 Phase 2 · Angular Momentum",
    "It is known that rotational kinetic energy is\ngiven as :\n\n$E=\\frac{I{\\omega}^2}{2}$ = $\\frac{{L}^2}{2I}$\n\nHence, L[[SUP:2]] $\\propto$ I\n\nFurther, E[[SUB:A]] = E[[SUB:B]]\n\nAlso, $\\frac{{{L}_{A}}^2}{2{I}_{A}}=\\frac{{{L}_{B}}^2}{2{I}_{B}}$\n\n${I}_{B}>{I}_{A}$\n\n${L}_{B}>{L}_{A}$"
  ],
  [
    "A solid sphere of mass m and radius R is rotating about its diameter. A solid cylinder of same mass and same radius is also rotating about its geometrical axis with an angular speed twice that of the sphere. The ratio of their kinetic energies of rotation (E[[SUB:sphere]] / E[[SUB:cylinder]]) will be",
    [
      "2 : 3",
      "1 : 5",
      "1 : 4",
      "3 : 1"
    ],
    2,
    "NEET 2016 Phase 2 · Moment of Inertia",
    "$\\frac{{E}_{Sphere}}{{E}_{Cylinder}}=\\frac{\\frac{1}{2}{I}_{s}{\\omega}_{s}^2}{\\frac{1}{2}{I}_{c}{\\omega}_{c}^2}=\\frac{{I}_{s}{\\omega}_{s}^2}{{I}_{c}{\\omega}_{c}^2}$\n\nHere, ${I}_{s}=\\frac{2}{5}m{R}^2$,   ${I}_{c}=\\frac{1}{2}m{R}^2$\n\n${\\omega}_{c}=2{\\omega}_{s}$\n\n$\\frac{{E}_{Sphere}}{{E}_{Cylinder}}=\\frac{\\frac{2}{5}m{R}^2\\times{\\omega}_{s}^2}{\\frac{1}{2}m{R}^2\\times{(2{\\omega}_{s})}^2}$\n\n$\\Rightarrow\\frac{4}{5}\\times\\frac{1}{4}=\\frac{1}{5}$"
  ],
  [
    "A light rod of length $l$ has two masses m[[SUB:1]] and m[[SUB:2]] attached to its two ends. The moment of inertia of the system about an axis perpendicular to the rod and passing through the centre of mass is",
    [
      "$\\frac{{m}_1{m}_2}{{m}_1+{m}_2}{l}^2$",
      "$\\frac{{m}_1+{m}_2}{{m}_1{m}_2}{l}^2$",
      "$({m}_1+{m}_2){l}^2$",
      "$\\sqrt{{m}_1{m}_2}{l}^2$"
    ],
    1,
    "NEET 2016 Phase 2 · Moment of Inertia",
    "Here, ${l}_1+{l}_2=l$\n\nCentre of mass of the system,\n\n${l}_1=\\frac{{m}_1\\times 0+{m}_2\\times l}{{m}_1+{m}_2}=\\frac{{m}_2l}{{m}_1+{m}_2}$\n\n${l}_2=l-{l}_1=\\frac{{m}_1l}{{m}_1+{m}_2}$\n\nRequired moment of inertia of the system,\n\n$I={m}_1{l}_1^2+{m}_2{l}_2^2$\n\n$=({m}_1{m}_2^2+{m}_2{m}_1^2)\\frac{{l}^2}{{({m}_1+{m}_2)}^2}$\n\n$=\\frac{{m}_1{m}_2({m}_1+{m}_2){l}^2}{{({m}_1+{m}_2)}^2}=\\frac{{m}_1{m}_2}{{m}_1+{m}_2}{l}^2$"
  ],
  [
    "A disc and a sphere of same radius but different masses roll off on two inclined planes of the same altitude and length. Which one of the two objects gets to the bottom of the plane first?",
    [
      "Both reach at the same time",
      "Depends on their masses",
      "Disc",
      "Sphere"
    ],
    4,
    "NEET 2016 Phase 1 · Combined Translational And Rotational Motion",
    "Time taken by the body to reach the bottom\nwhen it rolls down on an inclined plane without\nslipping is given by\n\n$t=\\sqrt{\\frac{2l(1+\\frac{k2}{R2})}{g\\sin\\theta}}$\n\nSince g is constant and $l$, R and sin $\\theta$ are same for\nboth\n\n$\\therefore$ $\\frac{{t}_{d}}{{t}_{s}}=\\frac{\\sqrt{1+\\frac{k2d}{R2}}}{\\sqrt{1+\\frac{k2s}{R2}}}=\\sqrt{\\frac{1+\\frac{R2}{2R2}}{1+\\frac{2R2}{5R2}}}$\n\n$(\\because{k}_{d}=\\frac{R}{\\sqrt{2}},{k}_{s}=\\sqrt{\\frac{2}{5}}R)$\n\n$\\Rightarrow\\sqrt{\\frac{3}{2}\\times\\frac{5}{7}}=\\sqrt{\\frac{15}{14}}\\Rightarrow{t}_{d}>{t}_{s}$"
  ],
  [
    "From a disc of radius R and mass M, a circular hole of diameter R, whose rim passes through the centre is cut. What is the moment of inertia of the remaining part of the disc about a perpendicular axis, passing through the centre?",
    [
      "11 MR[[SUP:2]]/32",
      "9 MR[[SUP:2]]/32",
      "15 MR[[SUP:2]]/32",
      "13 MR[[SUP:2]]/32"
    ],
    4,
    "NEET 2016 Phase 1 · Moment of Inertia",
    "Moment of inertia of complete disc about\npoint 'O'.\n\n${I}_{Totaldisc}=\\frac{M{R}^2}{2}$\n\nMass of removed disc\n\n${M}_{\\mathrm{Removed}}=\\frac{M}{4}(Mass\\propto area)$\n\nMoment of inertia of removed disc about point\n'O'.\n\nI[[SUB:Removed]] (about same perpendicular axis)\n\n$={I}_{cm}+m{x}^2$\n\n$=\\frac{M}{4}\\frac{{(R/2)}^2}{2}+\\frac{M}{4}{(\\frac{R}{2})}^2=\\frac{3M{R}^2}{32}$\n\nTherefore the moment of inertia of the remaining\npart of the disc about a perpendicular axis\npassing through the centre,\n\nI[[SUB:Remaing disc]] = I[[SUB:Total]] – I[[SUB:Removed]]\n\n$=\\frac{M{R}^2}{2}-\\frac{3}{32}M{R}^2=\\frac{13}{32}M{R}^2$"
  ],
  [
    "A uniform circular disc of radius 50 cm at rest is free to turn about an axis which is perpendicular to its plane and passes through its centre. It is subjected to a torque which produces a constant angular acceleration of 2.0 rad s[[SUP:$-$2]]. Its net acceleration in m s[[SUP:$-$2]] at the end of 2.0 s is approximately",
    [
      "6.0",
      "3.0",
      "8.0",
      "7.0"
    ],
    3,
    "NEET 2016 Phase 1 · Torque",
    "Given, r = 50 cm = 0.5 m, $\\alpha$ = 2.0 rad s[[SUP:–2]]\n, ${\\omega}_0$ = 0\n\nAt the end of 2 s,\n\nTangential acceleration, at\n\n= r$\\alpha$ = 0.5 × 2 = 1 m s[[SUP:–2]]\n\nRadial acceleration, = ${a}_{r}={\\omega}^2r={({\\omega}_0+\\alpha t)}^2r$\n\n= (0 + 2 × 2)[[SUP:2]] × 0.5 = 8 m s[[SUP:–2]]\n\n$\\therefore$ Net acceleration,\n\n$a=\\sqrt{{a}_{t}^2+{a}_{r}^2}=\\sqrt{{1}^2+{8}^2}=\\sqrt{65}\\approx 8m{s}^{-2}$"
  ],
  [
    "Point masses m[[SUB:1]] and m[[SUB:2]] are placed at the opposite ends of a rigid rod of length L, and negligible mass. The rod is to be set rotating about an axis perpendicular to it. The position of point P on this rod through which the axis should pass so that the work required to set the rod rotating with angular velocity $\\omega$[[SUB:0]] is minimum, is given by\n\n[[IMG:/assets/pyq-diagrams/physics/diag_ae1ecf40c57a.webp]]",
    [
      "$x=\\frac{{m}_2}{{m}_1}L$",
      "$x=\\frac{{m}_2L}{{m}_1+{m}_2}$",
      "$x=\\frac{{m}_1L}{{m}_1+{m}_2}$",
      "$x=\\frac{{m}_1}{{m}_2}L$"
    ],
    2,
    "AIPMT 2015 · Moment of Inertia",
    "$K=\\frac{1}{2}({m}_1{x}^2){\\omega}_0^2+\\frac{1}{2}{m}_2{(L-x)}^2{\\omega}_0^2$\n\n$dK/dx=0$\n\n${m}_1x={m}_2(L-x)$\n\n${m}_1x={m}_2L-{m}_2x$\n\n$\\Rightarrow x=\\frac{{m}_2L}{{m}_1+{m}_2}$"
  ],
  [
    "An automobile moves on a road with a speed of 54 km h[[SUP:$-$1]]. The radius of its wheels is 0.45 m and the moment of inertia of the wheel about its axis of rotation is 3 kg m[[SUP:2]]. If the vehicle is brought to rest in 15 s, the magnitude of average torque transmitted by its brakes to the wheel is",
    [
      "10.86 kg m[[SUP:2]] s[[SUP:$-$2]]",
      "2.86 kg m[[SUP:2]] s[[SUP:$-$2]]",
      "6.66 kg m[[SUP:2]] s[[SUP:$-$2]]",
      "8.58 kg m[[SUP:2]] s[[SUP:$-$2]]"
    ],
    3,
    "AIPMT 2015 · Torque",
    "Here, Speed of the automobile,\n\n$v=54km{h}^{-1}=54\\times\\frac{5}{18}m{s}^{-1}=15m{s}^{-1}$\n\nRadius of the wheel of the automobile, R = 0.45 m\n\nMoment of inertia of the wheel about its axis of\nrotation, I = 3 kg m[[SUP:2]]\n\nTime in which the vehicle brought to rest, t = 15 s\n\nThe initial angular speed of the wheel is\n\n${\\omega}_{i}=\\frac{v}{R}=\\frac{15m{s}^{-1}}{0.45m}=\\frac{1500}{45}rad{s}^{-1}=\\frac{100}{3}rad{s}^{-1}$\n\nand its final angular speed is ${\\omega}_{f}$ = 0 (as the vehicle comes to rest)\n\n$\\therefore$ The angular retardation of the wheel is\n\n$\\alpha=\\frac{{\\omega}_{f}-{\\omega}_{i}}{t}=\\frac{0-\\frac{100}{3}}{15s}=-\\frac{100}{45}rad{s}^{-1}$\n\nThe magnitude of required torque is\n\n$\\tau=I|\\alpha|=(3kg{m}^2)(\\frac{100}{45}rad{s}^{-2})$\n\n$=\\frac{20}{3}kg{m}^2{s}^{-2}=6.66kg{m}^2{s}^{-2}$"
  ],
  [
    "A force $\\overrightarrow{F}=\\alpha\\hat{i}+3\\hat{j}+6\\hat{k}$ is acting at a point $\\overrightarrow{r}=2\\hat{i}-6\\hat{j}-12\\hat{k}$. The value of $\\alpha$ for which angular momentum about origin is conserved is",
    [
      "zero",
      "1",
      "$-$ 1",
      "2"
    ],
    3,
    "AIPMT 2015 · Angular Momentum",
    "From Newton's second law for rotational\nmotion,\n\n$\\overrightarrow{\\tau}=\\frac{\\overrightarrow{d}L}{dt}$, if $\\overrightarrow{L}$ = constant then $\\overrightarrow{\\tau}=0$\n\nSo, $\\overrightarrow{\\tau}=\\overrightarrow{r}\\times\\overrightarrow{F}=0$\n\n$(2\\hat{i}-6\\hat{j}-12\\hat{k})\\times(\\alpha\\hat{i}+3\\hat{j}+6\\hat{k})=0$\n\nSolving we get $\\alpha$ = –1"
  ],
  [
    "A rod of weight W is supported by two parallel knife edges A and B and is in equilibrium in a horizontal position. The knives are at a distance d from each other. The centre of mass of the rod is at distance x from A. The normal reaction on A is",
    [
      "$\\frac{W(d-x)}{x}$",
      "$\\frac{W(d-x)}{d}$",
      "$\\frac{Wx}{d}$",
      "$\\frac{Wd}{x}$"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Torque",
    "[[IMG:/assets/pyq-diagrams/physics/diag_1df0160e9b5b.webp]]\n\nGiven situation is shown in figure.\n\nN[[SUB:1]] = Normal reaction on A\n\nN[[SUB:2]] = Normal reaction on B\n\nW = Weight of the rod\n\nIn vertical equilibrium,\n\nN[[SUB:1]] + N[[SUB:2]] = W …(i)\n\nTorque balance about centre of mass of the rod,\n\nN[[SUB:1]]x = N[[SUB:2]](d – x)\n\nPutting value of N[[SUB:2]] from equation (i)\n\nN[[SUB:1]]x = (W – N[[SUB:1]])(d – x)\n\n$\\Rightarrow$ N[[SUB:1]]x = Wd – Wx – N[[SUB:1]]d + N[[SUB:1]]x\n\n$\\Rightarrow$ N[[SUB:1]]d = W(d – x)\n\n$\\therefore$ ${N}_1=\\frac{W(d-x)}{d}$"
  ],
  [
    "A mass m moves in a circle on a smooth horizontal plane with velocity v[[SUB:0]] at a radius R[[SUB:0]]. The mass is attached to a string which passes through a smooth hole in the plane as shown. the tension in the string is increased gradually and finally m moves in a circle of radius $\\frac{{R}_0}{2}$.\n\nThe final value of the kinetic energy is\n\n[[IMG:/assets/pyq-diagrams/physics/diag_f40fdc079b02.webp]]",
    [
      "2mv${}_0^2$",
      "$\\frac{1}{2}$mv${}_0^2$",
      "mv${}_0^2$",
      "$\\frac{1}{4}$mv${}_0^2$"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Combined Translational And Rotational Motion",
    "According to law of conservation of\nangular momentum\n\nmvr = mv'r'\n\n${v}_0{R}_0=v(\\frac{{R}_0}{2});v=2{v}_0$   …(i)\n\n$\\therefore$ $\\frac{{K}_0}{K}=\\frac{\\frac{1}{2}m{v}_0^2}{\\frac{1}{2}m{v}^2}={(\\frac{{v}_0}{v})}^2$\n\n$\\Rightarrow$ $\\frac{K}{{K}_0}={(\\frac{v}{{v}_0})}^2={(2)}^2$    (Using (i))\n\nK = 4K[[SUB:0]] = 2$m{v}_0^2$"
  ],
  [
    "Three identical spherical shells, each of mass m and radius r are placed as shown in figure. Consider an axis XX' which is touching to two shells and passing through diameter of third shell. Moment of inertia of the system consisting of these three spherical shells about XX' axis is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2015-cancelled-paper_q125_1.webp]]",
    [
      "$\\frac{16}{5}m{r}^2$",
      "4mr[[SUP:2]]",
      "$\\frac{11}{5}m{r}^2$",
      "3mr[[SUP:2]]"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Moment of Inertia",
    "Net moment of inertia of the system,\n\nI = I[[SUB:1]] + I[[SUB:2]] + I[[SUB:3]]\n\nThe moment of inertia of a shell about its diameter,\n\nI[[SUB:1]] = $\\frac{2}{3}$mr[[SUP:2]]\n\nThe moment of inertia of a shell about its tangent is\ngiven by\n\n${I}_2={I}_3={I}_1+m{r}^2=\\frac{2}{3}m{r}^2+m{r}^2=\\frac{5}{3}m{r}^2$\n\n$\\therefore$ $I=2\\times\\frac{5}{3}m{r}^2+\\frac{2}{3}m{r}^2=\\frac{12m{r}^2}{3}=4m{r}^2$"
  ],
  [
    "A solid cylinder of mass 50 kg and radius 0.5 m is free to rotate about the horizontal axis. A massless string is wound round the cylinder with one end attached to it and other hanging freely. Tension in the string required to produce an angular acceleration of 2 revolutions s[[SUP:$-$2]] is",
    [
      "25 N",
      "50 N",
      "78.5 N",
      "157 N"
    ],
    4,
    "AIPMT 2014 · Torque",
    "Here $\\alpha$ = 2 revolutions/s[[SUP:2]] = 4$\\pi$ rad/s[[SUP:2]] (given)\n\n${I}_{cylinder}=\\frac{1}{2}M{R}^2=\\frac{1}{2}(50){(0.5)}^2=\\frac{25}{4}\\mathrm{Kg}-{\\mathrm{m}}^2$\n\nAs $\\tau=I\\alpha$ so $TR=I\\alpha$\n\n$\\Rightarrow T=\\frac{I\\alpha}{R}=\\frac{(\\frac{25}{4})(4\\pi)}{0.5}N$\n\n= 50 $\\pi$N = 157 N"
  ],
  [
    "The ratio of the accelerations for a solid sphere (mass m and radius R) rolling down an incline of angle $\\theta$ without slipping and slipping down the incline without rolling is",
    [
      "5 : 7",
      "2 : 3",
      "2 : 5",
      "7 : 5"
    ],
    1,
    "AIPMT 2014 · Combined Translational And Rotational Motion",
    "Acceleration of the solid sphere slipping\ndown the incline without rolling is\n\n${a}_{slipping}=g\\sin\\theta$       ....(i)\n\nAcceleration of the solid sphere rolling down the\nincline without slipping is\n\n${a}_{rolling}=\\frac{g\\sin\\theta}{1+\\frac{k2}{R2}}=\\frac{g\\sin\\theta}{1+\\frac{2}{5}}$\n\n$(\\because Forsolidsphere,\\frac{{k}^2}{{R}^2}=\\frac{2}{5})$\n\n= $\\frac{5}{7}g\\sin\\theta$   ... (ii)\n\nDivide eqn. (ii) by eqn. (i), we get\n\n$\\frac{{a}_{rolling}}{{a}_{slipping}}=\\frac{5}{7}$"
  ],
  [
    "The ratio of radii of gyration of a circular ring and a circular disc, of the same mass and radius, about an axis passing through their centres and perpendicular to their planes are",
    [
      "$1:\\sqrt{2}$",
      "3 : 2",
      "2 : 1",
      "$\\sqrt{2}:1$"
    ],
    4,
    "NEET 2013 (Karnataka) · Moment of Inertia",
    "$\\because$ $I=M{K}^2$ $\\therefore$ $K=\\sqrt{\\frac{I}{M}}$\n\nI[[SUB:ring]]= MR[[SUP:2]] and I[[SUB:disc]] = $\\frac{1}{2}$MR[[SUP:2]]\n\n$\\frac{{K}_1}{{K}_2}=\\sqrt{\\frac{{I}_1}{{I}_2}}=\\sqrt{\\frac{M{R}^2}{(\\frac{MR2}{2})}}=\\sqrt{2}:1$"
  ],
  [
    "Two discs are rotating about their axes, normal to the discs and passing through the centres of the discs. Disc D[[SUB:1]] has 2 kg mass and 0.2 m radius and initial angular velocity of 50 rad s[[SUP:$-$1]]. Disc D[[SUB:2]] has 4 kg mass, 0.1 m radius and initial angular velocity of 200 rad s[[SUP:$-$1]]. The two discs are brought in contact face to face, with their axes of rotation coincident. The final angular velocity (in rad s[[SUP:$-$1]]) of the system is",
    [
      "60",
      "100",
      "120",
      "40"
    ],
    2,
    "NEET 2013 (Karnataka) · Angular Momentum",
    "Given:m[[SUB:1]] = 2 kg m[[SUB:2]] = 4 kg\n\nr[[SUB:1]] = 0.2 m r[[SUB:2]] = 0.1 m\n\nw[[SUB:1]] = 50 rad s[[SUP:–1]] w[[SUB:2]] = 200 rad s[[SUP:–1]]\n\nAs, angular momentum, I[[SUB:1]]W[[SUB:1]] = I[[SUB:2]]W[[SUB:2]] = Constant\n\n${W}_{f}=\\frac{{I}_1{W}_1+{I}_2{W}_2}{{I}_1+{I}_2}=\\frac{\\frac{1}{2}{m}_1{r}_1^2{w}_1+\\frac{1}{2}{m}_2{r}_2^2{w}_2}{\\frac{1}{2}{m}_1{r}_1^2+\\frac{1}{2}{m}_2{r}_2^2}$\n\nBy putting the value of m[[SUB:1]], m[[SUB:2]], r[[SUB:1]], r[[SUB:2]] and solving\nwe get = 100 rad s[[SUP:–1]]"
  ],
  [
    "A rod PQ of mass M and length L is hinged at end P. The rod is kept horizontal by a massless string tied to point Q as shown in figure. When string is cut, the initial angular acceleration of the rod is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2013_q123_1.webp]]",
    [
      "$\\frac{2g}{L}$",
      "$\\frac{2g}{2L}$",
      "$\\frac{3g}{2L}$",
      "$\\frac{g}{L}$"
    ],
    3,
    "NEET 2013 · Torque",
    "[[IMG:/assets/pyq-diagrams/physics/diag_b9b10f15a837.webp]]\n\nWhen the string is cut, the rod will rotate about P. Let\n$\\alpha$ be initial angular acceleration of the rod.Then\n\nTorque, $\\tau=I\\alpha=\\frac{M{L}^2}{3}\\alpha$      ...(i)\n\n(Moment of inertia of the rod about one end = $\\frac{M{L}^2}{3}$)\n\nAlso, $\\tau=Mg\\frac{L}{2}$ ...(ii)\n\nEquating (i) and (ii), we get\n\n$Mg\\frac{L}{2}=\\frac{M{L}^2}{3}\\alpha\\Rightarrow\\alpha=\\frac{3g}{2L}$"
  ],
  [
    "A small object of uniform density rolls up a curved surface with an initial velocity 'v'. It reaches upto a maximum height of $\\frac{3{v}^2}{4g}$ with respect to the initial position. The object is",
    [
      "hollow sphere",
      "disc",
      "ring",
      "solid sphere"
    ],
    2,
    "NEET 2013 · Combined Translational And Rotational Motion",
    "The kinetic energy of the rolling object is\nconverted into potential energy at height\n\n$h=(\\frac{3{v}^2}{4g})$\n\nSo by the law of conservation of\nmechanical energy, we have\n\n$\\frac{1}{2}M{v}^2+\\frac{1}{2}I{\\omega}^2=Mgh$  $(\\because\\omega=\\frac{v}{R})$\n\n$\\frac{1}{2}M{v}^2+\\frac{1}{2}I{(\\frac{v}{R})}^2=Mg(\\frac{3{v}^2}{4g})$\n\n$\\frac{1}{2}I\\frac{{v}^2}{{R}^2}=\\frac{3}{4}M{v}^2-\\frac{1}{2}M{v}^2$\n\n$\\frac{1}{2}I\\frac{{v}^2}{{R}^2}=\\frac{1}{4}M{v}^2$\n\n$\\Rightarrow I=\\frac{1}{2}M{R}^2$\n\nHence, the object is disc."
  ],
  [
    "A circular platform is mounted on a frictionless vertical axle. Its radius R = 2 m and its moment of inertia about the axle is 200 kg m[[SUP:2]]. It is initially at rest. A 50 kg man stands on the edge of the platform and begins to walk along the edge at the speed of 1 ms[[SUP:$-$1]] relative to the ground. Time taken by the man to complete one revolution is",
    [
      "$\\pi$ s",
      "$\\frac{3\\pi}{2}$ s",
      "2$\\pi$ s",
      "$\\frac{\\pi}{2}$ s"
    ],
    3,
    "AIPMT 2012 Mains · Combined Translational And Rotational Motion",
    "Using conservation\n\nL[[SUB:i]] = 0 (Initial moment)\n\nL[[SUB:f]] = mvR – I$\\omega$ (Final moment)\n\nAccording to the conservation of momentum\n\nL[[SUB:i]] = L[[SUB:f]]\n\n$\\Rightarrow$ mvR – I.$\\omega$ = 0\n\nmvR = I.$\\omega$\n\n$\\omega=(\\frac{1}{2})$\n\n$(v+\\omega R)t=2\\pi R$\n\n$t(1+\\frac{1}{2}\\times 2)=2\\pi\\times 2$\n\nt = 2$\\pi$ sec."
  ],
  [
    "The moment of inertia of a uniform circular disc is maximum about an axis perpendicular to the disc and passing through\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-mains_q084_1.webp]]",
    [
      "B",
      "C",
      "D",
      "A"
    ],
    1,
    "AIPMT 2012 Mains · Moment of Inertia",
    "According to the theorem of parallel axes,\n\nI = I[[SUB:CM]] + Ma[[SUP:2]]\n\nAs a is maximum for point B.\n\nTherefore I is maximum about B."
  ],
  [
    "A solid cylinder of mass 3 kg is rolling on a horizontal surface with velocity 4 m s[[SUP:$-$1]]. It collides with a horizontal spring of force constant 200 N m[[SUP:$-$1]]. The maximum compression produced in the spring will be",
    [
      "0.5 m",
      "0.6 m",
      "0.7 m",
      "0.2 m"
    ],
    2,
    "AIPMT 2012 Prelims · Combined Translational And Rotational Motion",
    "At maximum compression the solid cylinder\nwill stop so loss in K.E. of cylinder = gain in P.E.\nof spring\n\n$\\Rightarrow\\frac{1}{2}m{v}^2+\\frac{1}{2}I{\\omega}^2=\\frac{1}{2}k{x}^2$\n\n$\\Rightarrow\\frac{1}{2}m{v}^2+\\frac{1}{2}\\frac{m{R}^2}{2}{(\\frac{v}{R})}^2=\\frac{1}{2}k{x}^2$\n\n$\\Rightarrow\\frac{3}{4}m{v}^2=\\frac{1}{2}k{x}^2$\n\n$\\Rightarrow\\frac{3}{4}\\times 3\\times{(4)}^2=\\frac{1}{2}\\times 200{x}^2$\n\n$\\Rightarrow\\frac{36}{100}={x}^2\\Rightarrow x=0.6m$"
  ],
  [
    "When a mass is rotating in a plane about a fixed point, its angular momentum is directed along",
    [
      "a line perpendicular to the plane of rotation",
      "the line making an angle of 45[[SUP:o]] to the plane of rotation",
      "the radius",
      "the tangent to the orbit"
    ],
    1,
    "AIPMT 2012 Prelims · Angular Momentum",
    "[[IMG:/assets/pyq-diagrams/physics/diag_f7b172c52586.webp]]\n\nWhen a mass is rotating in a plane about a\nfixed point its angular\nmomentum is directed along\na line perpendicular to the\nplane of rotation."
  ],
  [
    "ABC is an equilateral triangle with O as its centre. ${\\overrightarrow{F}}_1,{\\overrightarrow{F}}_2$ and ${\\overrightarrow{F}}_3$ represent three forces acting along the sides AB, BC and AC respectively. If the total torque about O is zero then magnitude of ${\\overrightarrow{F}}_3$ is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2012-prelims_q137_1.webp]]",
    [
      "F[[SUB:1]] + F[[SUB:2]]",
      "F[[SUB:1]] $-$ F[[SUB:2]]",
      "$\\frac{{F}_1+{F}_2}{2}$",
      "2(F[[SUB:1]] + F[[SUB:2]])"
    ],
    1,
    "AIPMT 2012 Prelims · Torque",
    "Let x be the distance of centre O of\nequilateral triangle from each side.\nTotal torque about O = 0\n\n$\\Rightarrow$ F[[SUB:1]]x + F[[SUB:2]]x – F[[SUB:3]]x = 0\n\nor F[[SUB:3]]\n= F[[SUB:1]]\n+ F[[SUB:2]]"
  ],
  [
    "A small mass attached to a string rotates on a frictionless table top as shown. If the tension in the string is increased by pulling the string causing the radius of the circular motion to decrease by a factor of 2, the kinetic energy of the mass will\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2011-mains_q085_1.webp]]",
    [
      "decrease by a factor of 2",
      "remain constant",
      "increase by a factor of 2",
      "increase by a factor of 4"
    ],
    4,
    "AIPMT 2011 Mains · Combined Translational And Rotational Motion",
    "According to law of conservation of\nangular momentum\n\nmvr = mv'r'\n\n$vr=v'(\\frac{r}{2})$\n\n$v'=2v$    ...(i)\n\n$\\therefore$ $\\frac{K}{K'}=\\frac{\\frac{1}{2}m{v}^2}{\\frac{1}{2}mv{}^{'2}}={(\\frac{v}{v'})}^2$\n\n$\\Rightarrow\\frac{K'}{K}={(\\frac{v'}{v})}^2={(2)}^2$    (Using (i))\n\n$\\Rightarrow K'=4K$"
  ],
  [
    "The instantaneous angular position of a point on a rotating wheel is given by the equation $\\theta(t)=2{t}^3-6{t}^2$\n\nThe torque on the wheel becomes zero at",
    [
      "t = 1 s",
      "t = 0.5 s",
      "t = 0.25 s",
      "t = 2 s"
    ],
    1,
    "AIPMT 2011 Prelims · Torque",
    "When angular acceleration (a) is zero then\ntorque on the wheel becomes zero.\n\n$\\theta(t)=2{t}^3-6{t}^2$\n\n$\\Rightarrow\\frac{d\\theta}{dt}=6{t}^2-12t$\n\n$\\Rightarrow\\alpha=\\frac{{d}^2\\theta}{d{t}^2}=12t-12=0$\n\n$\\therefore$ t = 1 sec."
  ],
  [
    "The moment of inertia of a thin uniform rod of mass M and length L about an axis passing through its midpoint and perpendicular to its length is $I$[[SUB:0]]. Its moment of inertia about an axis passing through one of its ends and perpendicular to its length is",
    [
      "${I}_0+M{L}^2/2$",
      "${I}_0+M{L}^2/4$",
      "${I}_0+2M{L}^2$",
      "${I}_0+M{L}^2$"
    ],
    2,
    "AIPMT 2011 Prelims · Moment of Inertia",
    "By the theorem of parallel axes, the moment\nof inertia of a body about any axis is equal to the\nsum of the moment of inertia about a parallel axis\nthrough the centre of mass and Ma[[SUP:2]]\n, where M is the mass of the body and a is the separation between\nthe two axes.\n\nTherefore, the moment of inertia of the rod about\nan axis passing through one of its ends and\nperpendicular to its length is\n\nI = I[[SUB:0]] + M (L/2)[[SUP:2]]\n\n= I[[SUB:0]] + ML[[SUP:2]]/4"
  ],
  [
    "From a circular disc of radius R and mass 9M, a small disc of mass M and radius $\\frac{R}{3}$ is removed concentrically. The moment of inertia of the remaining disc about an axis perpendicular to the plane of the disc and passing through its centre is",
    [
      "$\\frac{40}{9}$ MR[[SUP:2]]",
      "MR[[SUP:2]]",
      "4MR[[SUP:2]]",
      "$\\frac{4}{9}$ MR[[SUP:2]]"
    ],
    1,
    "AIPMT 2010 Mains · Moment of Inertia",
    "Mass of the disc = 9M\nMass of removed portion of disc = M\nThe moment of inertia of\nthe complete disc about\nan axis passing through\nits centre O and\nperpendicular to its plane is ${I}_1=\\frac{9}{2}M{R}^2$\n\nNow, the moment of inertia of the disc with\nremoved portion\n\n${I}_2=\\frac{1}{2}M{(\\frac{R}{3})}^2=\\frac{1}{18}M{R}^2$\n\nTherefore, moment of inertia of the remaining portion of disc about O is\n\n$I={I}_1-{I}_2=\\frac{9}{2}M{R}^2-\\frac{M{R}^2}{18}=\\frac{40M{R}^2}{9}$"
  ],
  [
    "A solid cylinder and a hollow cylinder, both of the same mass and same external diameter are released from the same height at the same time on an inclined plane. Both roll down without slipping. Which one will reach the bottom first?",
    [
      "Both together only when angle of inclination of plane is 45[[SUP:o]]",
      "Both together",
      "Hollow cylinder",
      "Solid cylinder"
    ],
    4,
    "AIPMT 2010 Mains · Combined Translational And Rotational Motion",
    "Time taken to reach the bottom of inclined\nplane.\n\n$t=\\sqrt{\\frac{2l(1+\\frac{K2}{R2})}{g\\sin\\theta}}$\n\nHere, $l$ is length of incline plane\n\nFor solid cylinder ${K}^2=\\frac{{R}^2}{2}$\n\nFor hollow cylinder K[[SUP:2]] = R[[SUP:2]]\n\nHence, solid cylinder will reach the bottom first."
  ],
  [
    "A thin circular ring of mass M and radius r is rotating about its axis with constant angular velocity $\\omega$. Two objects each of mass m are attached gently to the opposite ends of a diameter of the ring. The ring now rotates with angular velocity given by",
    [
      "$\\frac{(M+2m)\\omega}{2m}$",
      "$\\frac{2M\\omega}{M+2m}$",
      "$\\frac{(M+2m)\\omega}{M}$",
      "$\\frac{M\\omega}{M+2m}$"
    ],
    4,
    "AIPMT 2010 Mains · Angular Momentum",
    "As no external torque is acting about the\naxis, angular momentum of system remains\nconserved.\n\nI[[SUB:1]]${\\omega}_1$ = I[[SUB:2]]${\\omega}_2$\n\n$\\Rightarrow{\\omega}_2=\\frac{{I}_1{\\omega}_1}{(M+2m){r}^2}=\\frac{M\\omega}{(M+2m)}$"
  ],
  [
    "A circular disk of moment of inertia ${I}_{t}$ is rotating in a horizontal plane, about its symmetry axis, with a constant angular speed ${\\omega}_{i}$. Another disk of moment of inertia ${I}_{b}$ is dropped coaxially onto the rotating disk. Initially the second disk has zero angular speed. Eventually both the disks rotate with a constant angular speed $\\omega$. The energy lost by the initially rotating disc to friction is",
    [
      "$\\frac{1}{2}\\frac{{I}_{b}^2}{({I}_{t}+{I}_{b})}{\\omega}_{i}^2$",
      "$\\frac{1}{2}\\frac{{I}_{t}^2}{({I}_{t}+{I}_{b})}{\\omega}_{i}^2$",
      "$\\frac{{I}_{b}-{I}_{t}}{({I}_{t}+{I}_{b})}{\\omega}_{i}^2$",
      "$\\frac{1}{2}\\frac{{I}_{b}{I}_{t}}{({I}_{t}+{I}_{b})}{\\omega}_{i}^2$"
    ],
    4,
    "AIPMT 2010 Prelims · Angular Momentum",
    "As no external torque is applied to the\nsystem, the angular momentum of the system\nremains conserved.\n\n$\\therefore$ L[[SUB:i]] = L[[SUB:f]]\n\nAccording to given problem,\n\n${I}_{t}{\\omega}_{i}=({I}_{t}+{I}_{b}){\\omega}_{f}$\n\n$\\Rightarrow{\\omega}_{f}=\\frac{{I}_{t}{\\omega}_{i}}{({I}_{t}+{I}_{b})}$    ...(i)\n\nInitial energy, ${E}_{i}=\\frac{1}{2}{I}_{t}{\\omega}_{i}^2$   ...(ii)\n\nFinal energy, ${E}_{f}=\\frac{1}{2}({I}_{t}+{I}_{b}){\\omega}_{f}^2$   ...(iii)\n\nSubstituting the value of ${\\omega}_{f}$ from equation (i) in equation (iii), we get\n\nFinal energy, ${E}_{f}=\\frac{1}{2}({I}_{t}+{I}_{b}){(\\frac{{I}_{t}{\\omega}_{i}}{({I}_{t}+{I}_{b})})}^2$\n\n$=\\frac{1}{2}\\frac{{I}_{t}^2{\\omega}_{i}^2}{{I}_{t}+{I}_{b}}$   ...(iv)\n\nLoss of energy, $\\Delta$E = E[[SUB:i]] – E[[SUB:f]]\n\n$=\\frac{1}{2}{I}_{t}{\\omega}_{i}^2-\\frac{1}{2}\\frac{{I}_{t}^2{\\omega}_{i}^2}{({I}_{t}+{I}_{b})}$     (Using (ii) and (iv))\n\n$=\\frac{{\\omega}_{i}^2}{2}({I}_{t}-\\frac{{I}_{t}^2}{({I}_{t}+{I}_{b})})=\\frac{{\\omega}_{i}^2}{2}(\\frac{{I}_{t}^2-{I}_{b}{I}_{t}-{I}_{t}^2}{({I}_{t}+{I}_{b})})$\n\n$=\\frac{1}{2}\\frac{{I}_{b}{I}_{t}}{({I}_{t}+{I}_{b})}{\\omega}_{i}^2$"
  ],
  [
    "A thin circular ring of mass M and radius R is rotating in a horizontal plane about an axis vertical to its plane with a constant angular velocity $\\omega$. If two objects each of mass m be attached gently to the opposite ends of a diameter of the ring, the ring will then rotate with an angular velocity",
    [
      "$\\frac{\\omega M}{M+2m}$",
      "$\\frac{\\omega(M+2m)}{M}$",
      "$\\frac{\\omega M}{M+m}$",
      "$\\frac{\\omega(M-2m)}{M+2m}$"
    ],
    1,
    "AIPMT 2009 · Angular Momentum",
    "As the masses are added to\nthe ring gently, there is no torque and\nangular momentum is conserved.\n\n$I\\omega=I'\\omega'$\n\n$\\Rightarrow M{R}^2\\omega=(M{R}^2+2m{R}^2)\\omega'$\n\n$\\Rightarrow\\omega'=\\frac{M{R}^2\\omega}{(M+2m){R}^2}$\n\n$\\Rightarrow\\omega'=\\frac{M\\omega}{M+2m}$"
  ],
  [
    "If $\\overrightarrow{F}$ is the force acting on a particle having position vector $\\overrightarrow{r}$ and $\\overrightarrow{\\tau}$ be the torque of this force about the origin, then",
    [
      "$\\overrightarrow{r}.\\overrightarrow{\\tau}>0$  and  $\\overrightarrow{F}.\\overrightarrow{\\tau}<0$",
      "$\\overrightarrow{r}.\\overrightarrow{\\tau}=0$  and  $\\overrightarrow{F}.\\overrightarrow{\\tau}=0$",
      "$\\overrightarrow{r}.\\overrightarrow{\\tau}=0$  and  $\\overrightarrow{F}.\\overrightarrow{\\tau}\\neq 0$",
      "$\\vec{r}.\\vec{\\tau}\\neq 0$  and  $\\overrightarrow{F}.\\overrightarrow{\\tau}=0$"
    ],
    2,
    "AIPMT 2009 · Torque",
    "Torque is always perpendicular to $\\overrightarrow{F}$ as well as $\\overrightarrow{r}$.\n\n$\\therefore$ $\\overrightarrow{r}.\\overrightarrow{\\tau}=0$ as well as $\\overrightarrow{F}.\\overrightarrow{\\tau}=0$"
  ],
  [
    "Four identical thin rods each of mass M and length $l$, form a square frame. Moment of inertia of this frame about an axis through the centre of the square and perpendicular to its plane is",
    [
      "$\\frac{2}{3}M{l}^2$",
      "$\\frac{13}{3}M{l}^2$",
      "$\\frac{1}{3}M{l}^2$",
      "$\\frac{4}{3}M{l}^2$"
    ],
    4,
    "AIPMT 2009 · Moment of Inertia",
    "As per theorem of parallel axes :\n\nI = I[[SUB:cm]] + Ma[[SUP:2]]\n\nwhere I[[SUB:cm]] = moment of inertia about an axis through centre of mass of rod\n\nI = moment of inertia about parallel axis at distance ‘a’\n\nNow moment of inertia of thin rod of mass M and\nlength L about an axis through the midpoint of the\nrod and perpendicular to its length is ML[[SUP:2]]/12.\n\nThe moment of inertia of a rod about parallel axis at\ndistance L/2 will be :\n\nML[[SUP:2]]/12 + M(L/2)[[SUP:2]] = ML[[SUP:2]]/3\n\nAs there are 4 rods in square frame, so moment of inertia of entire frame is 4 times the moment of inertia of 1 rod, so it will be (4/3) ML[[SUP:2]]"
  ],
  [
    "A thin rod of length L and mass M is bent at its midpoint into two halves so that the angle between them is 90[[SUP:o]]. The moment of inertia of the bent rod about an axis passing through the bending point and perpendicular to the plane defined by the two halves of the rod is",
    [
      "$\\frac{M{L}^2}{6}$",
      "$\\frac{\\sqrt{2}M{L}^2}{24}$",
      "$\\frac{M{L}^2}{24}$",
      "$\\frac{M{L}^2}{12}$"
    ],
    4,
    "AIPMT 2008 · Moment of Inertia",
    "Total mass = M, total length = L\n\nMoment of inertia of OA about O = Moment of inertia of OB about O.\n\n$\\Rightarrow$ M.I total = $2\\times(\\frac{M}{2}){(\\frac{L}{2})}^2.\\frac{1}{3}=\\frac{M{L}^2}{12}$"
  ],
  [
    "The ratio of the radii of gyration of a circular disc to that of a circular ring, each of same mass and radius, around their respective axes is",
    [
      "$\\sqrt{2}:1$",
      "$\\sqrt{2}:\\sqrt{3}$",
      "$\\sqrt{3}:\\sqrt{2}$",
      "$1:\\sqrt{2}$"
    ],
    4,
    "AIPMT 2008 · Moment of Inertia",
    "M.I. of a circular disc, $M{k}^2=\\frac{M.{R}^2}{2}$\n\nM.I. of a circular ring = MR[[SUP:2]].\n\n$\\therefore$ Ratio of their radius of gyration = $\\frac{1}{\\sqrt{2}}:1$\n\n$\\Rightarrow$ 1 : $\\sqrt{2}$"
  ],
  [
    "A particle of mass m moves in the XY plane with a velocity v along the straight line AB. If the angular momentum of the particle with respect to origin O is L[[SUB:A]] when it is at A and L[[SUB:B]] when it is at B, then\n\n[[IMG:/assets/pyq-diagrams/physics/diag_0247d7533bd7.webp]]",
    [
      "L[[SUB:A]] = L[[SUB:B]]",
      "the relationship between L[[SUB:A]] and L[[SUB:B]] depends upon the slope of the line AB",
      "L[[SUB:A]] < L[[SUB:B]]",
      "L[[SUB:A]] > L[[SUB:B]]."
    ],
    1,
    "AIPMT 2007 · Angular Momentum",
    "Angular momentum = Linear momentum ×\nperpendicular distance between line of action of\nliner momentum from origin\n\nLet d be the perpendicular distance.\n\np[[SUB:A]] and p[[SUB:B]] be the linear momentum at A and B\n\nAngular momentum L[[SUB:A]] = p[[SUB:A]] × d\n\nL[[SUB:B]] = p[[SUB:B]] × d\n\nSo, linear momentum will be equal, i.e., L[[SUB:A]] = L[[SUB:B]].here,\np[[SUB:A]] and p[[SUB:B]] are equal as have equal velocity.\n\nL[[SUB:A]] = L[[SUB:B]]"
  ],
  [
    "A uniform rod AB of length $l$ and mass m is free to rotate about point A. The rod is released from rest in the horizontal position. Given that the moment of inertia of the rod about A is ml[[SUP:2]]/3, the initial angular acceleration of the rod will be\n\n[[IMG:/assets/pyq-diagrams/physics/diag_a8bcbd9547ee.webp]]",
    [
      "$\\frac{mgl}{2}$",
      "$\\frac{3}{2}gl$",
      "$\\frac{3g}{2l}$",
      "$\\frac{2g}{3l}$"
    ],
    3,
    "AIPMT 2007 · Torque",
    "Torque about A,\n\n$\\tau=mg\\times\\frac{l}{2}=\\frac{mgl}{2}$\n\n$\\tau=I\\alpha$\n\n$\\therefore$ Angular acceleration,\n\n$\\alpha=\\frac{\\tau}{I}=\\frac{mgl/2}{m{l}^2/3}=\\frac{3g}{2l}$"
  ],
  [
    "A wheel has angular acceleration of 3.0 rad/sec[[SUP:2]] and an initial angular speed of 2.00 rad/sec. In a time of 2 sec it has rotated through an angle (in radian) of",
    [
      "10",
      "12",
      "4",
      "6"
    ],
    1,
    "AIPMT 2007 · Combined Translational And Rotational Motion",
    "Given: Angular acceleration, $\\alpha$ = 3 rad/sec[[SUP:2]]\n\nInitial angular velocity ${\\omega}_{i}$ = 2 rad/sec\n\nTime t = 2 sec\n\nUsing, $\\theta={\\omega}_{i}t+\\frac{1}{2}\\alpha{t}^2$\n\n$\\therefore$ $\\theta=2\\times 2+\\frac{1}{2}\\times 3\\times 4=4+6=10$ radian."
  ],
  [
    "A uniform rod AB of length $l$ and mass m is free to rotate about point A. The rod is released from rest in the horizontal position. Given that the moment of inertia of the rod about A is ml[[SUP:2]]/3, the initial angular acceleration of the rod will be",
    [
      "$\\frac{mgl}{2}$",
      "$\\frac{3}{2}gl$",
      "$\\frac{3g}{2l}$",
      "$\\frac{2g}{3l}$"
    ],
    3,
    "AIPMT 2006 · Moment of Inertia",
    "Torque about A,\n\n$\\tau=mg\\times\\frac{l}{2}=\\frac{mgl}{2}$\n\n$\\tau=I\\alpha$\n\n$\\therefore$ Angular acceleration,\n\n$\\alpha=\\frac{\\tau}{I}=\\frac{mgl/2}{m{l}^2/3}=\\frac{3g}{2l}$"
  ],
  [
    "The moment of inertia of a uniform circular disc of radius R and mass M about an axis touching the disc at its diameter and normal to the disc",
    [
      "$\\frac{1}{2}$MR[[SUP:2]]",
      "MR[[SUP:2]]",
      "$\\frac{2}{5}M{R}^2$",
      "$\\frac{3}{2}M{R}^2$"
    ],
    4,
    "AIPMT 2006 · Moment of Inertia",
    "Moment of inertia of a uniform circular\ndisc about an axis through its centre and\nperpendicular to its plane is ${I}_{C}=\\frac{1}{2}M{R}^2$ by the theorem of parallel axes.\n\n$\\therefore$ Moment of inertia of a uniform circular disc\nabout an axis touching the disc at its diameter and\nnormal to the disc is I.\n\n$I={I}_{C}+M{h}^2=\\frac{1}{2}M{R}^2+M{R}^2=\\frac{3}{2}M{R}^2$"
  ],
  [
    "A tube of length L is filled completely with an incompressible liquid of mass M and closed at both the ends. The tube is then rotated in a horizontal plane about one of its ends with a uniform angular velocity $\\omega$. The force exerted by the liquid at the other end is",
    [
      "$\\frac{M{L}^2{\\omega}^2}{2}$",
      "$\\frac{ML{\\omega}^2}{2}$",
      "$\\frac{M{L}^2\\omega}{2}$",
      "$ML{\\omega}^2$"
    ],
    2,
    "AIPMT 2006 · Moment of Inertia",
    "The centre of the tube will be at length\nL/2. So radius r = L/2.\n\nThe force exerted by the liquid at the other end\n= centrifugal force\n\nCentrifugal force\n= $Mr{\\omega}^2=M(\\frac{L}{2}){\\omega}^2=\\frac{ML{\\omega}^2}{2}$"
  ],
  [
    "The moment of inertia of a uniform circular disc of radius R and mass M about an axis passing from the edge of the disc and normal to the disc is",
    [
      "MR[[SUP:2]]",
      "$\\frac{1}{2}$ MR[[SUP:2]]",
      "$\\frac{3}{2}$ MR[[SUP:2]]",
      "$\\frac{7}{2}$ MR[[SUP:2]]"
    ],
    3,
    "AIPMT 2005 · Moment of Inertia",
    "Moment of Inertia of uniform circular disc\nwith radius ‘R’ and mass ‘M’ about axis passing\nthrough C.M. and normal to disc will be :\n\nI[[SUB:CM]] = (1/2) MR[[SUP:2]]\n\nMoment of Inertia about axis tangential to disc :\n\nI[[SUB:T]] = I[[SUB:CM]] + MR[[SUP:2]]\n\nI[[SUB:T]] = (1/2) MR[[SUP:2]]\n+ MR[[SUP:2]]\n\n= (3/2) MR[[SUP:2]]"
  ],
  [
    "A drum of radius R and mass M, rolls down without slipping along an inclined plane of angle $\\theta$. The frictional force",
    [
      "dissipates energy as heat",
      "decreases the rotational motion",
      "decreases the rotational and translation motion",
      "converts translational energy to rotational energy."
    ],
    4,
    "AIPMT 2005 · Combined Translational And Rotational Motion",
    "It is noted that net work done by frictional\nforce when drum rolls down without slipping is\nzero, so W[[SUB:net]] = 0\n\nW[[SUB:trans]] + W[[SUB:rotational]] = 0\n\nΔK[[SUB:trans]] + ΔK[[SUB:rotational]] = 0\n\nΔK[[SUB:trans]] = – ΔK[[SUB:rotational]]\n\nHence, frictional force converts translational energy to rotational energy."
  ],
  [
    "Two bodies have their moments of inertia I and 2I respectively about their axis of rotation. If their kinetic energies of rotation are equal, their angular velocity will be in the ratio",
    [
      "2 : 1",
      "1 : 2",
      "$\\sqrt{2}:1$",
      "$1:\\sqrt{2}$"
    ],
    3,
    "AIPMT 2005 · Moment of Inertia",
    "$K.E.=\\frac{1}{2}I{\\omega}^2$\n\n$\\therefore\\frac{1}{2}{I}_1{\\omega}_1^2=\\frac{1}{2}.2{I}_1{\\omega}_2^2$\n\n$\\frac{{\\omega}_1^2}{{\\omega}_2^2}=\\frac{2}{1}\\Rightarrow\\frac{{\\omega}_1}{{\\omega}_2}=\\frac{\\sqrt{2}}{1}$"
  ],
  [
    "Three particles, each of mass m gram, are situated at the vertices of an equilateral triangle ABC of side $l$ cm (as shown in the figure). The moment of inertia of the system about a line AX perpendicular to AB and in the plane of ABC, in gram-cm[[SUP:2]] units will be\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2004_q138_1.webp]]",
    [
      "$\\frac{3}{4}$m$l$[[SUP:2]]",
      "2m$l$[[SUP:2]]",
      "$\\frac{5}{4}$m$l$[[SUP:2]]",
      "$\\frac{3}{2}$m$l$[[SUP:2]]"
    ],
    3,
    "AIPMT 2004 · Moment of Inertia",
    "[[IMG:/assets/pyq-diagrams/physics/diag_3858b811d93d.webp]]\n\nI[[SUB:AX]] = m(AB)[[SUP:2]] + m(OC)[[SUP:2]]\n\n= m$l$[[SUP:2]] + m ($l$ cos 60º)[[SUP:2]]\n\n= m$l$[[SUP:2]] + m$l$[[SUP:2]]/4 = 5/4 m$l$[[SUP:2]]"
  ],
  [
    "A wheel having moment of inertia 2 kg m[[SUP:2]] about its vertical axis, rotates at the rate of 60 rpm about this axis. The torque which can stop the wheel's rotation in one minute would be",
    [
      "$\\frac{2\\pi}{15}$ N m",
      "$\\frac{\\pi}{12}$ N m",
      "$\\frac{\\pi}{15}$ N m",
      "$\\frac{\\pi}{18}$ N m"
    ],
    3,
    "AIPMT 2004 · Torque",
    "${\\omega}_{f}={\\omega}_{i}-\\alpha t\\Rightarrow 0={\\omega}_{i}-\\alpha t$\n\n$\\therefore$ $\\alpha=\\frac{{\\omega}_{i}}{t}$ where $\\alpha$ is retardation.\n\nThe torque on the wheel is given by\n\n$\\tau=I\\alpha=\\frac{I\\omega}{t}=\\frac{I.2\\pi\\upsilon}{t}=\\frac{2\\times 2\\times\\pi\\times 60}{60\\times 60}$\n\n$\\tau=\\frac{\\pi}{15}$ N m\n\nThis is the torque required to stop the wheel in\n1 min. (or 60 sec.)."
  ],
  [
    "A round disc of moment of inertia $I$[[SUB:2]] about its axis perpendicular to its plane and passing through its centre is placed over another disc of moment of inertia $I$[[SUB:1]] rotating with an angular velocity $\\omega$ about the same axis. The final angular velocity of the combination of discs is",
    [
      "$\\frac{{I}_2\\omega}{{I}_1+{I}_2}$",
      "$\\omega$",
      "$\\frac{{I}_1\\omega}{{I}_1+I{}_2}$",
      "$\\frac{({I}_1+{I}_2)\\omega}{{I}_1}$"
    ],
    3,
    "AIPMT 2004 · Angular Momentum",
    "The initial angular momentum of the system is\n${I}_1\\omega$ and final angular momentum is $({I}_1+{I}_2)\\omega'$\nwhere\n\n$\\omega'$ = final angular velocity of combination of discs\n\nOn equating the initial and final angular\nmomentum, we get\n\n$\\omega'=\\frac{{I}_1\\omega}{({I}_1+{I}_2)}$"
  ],
  [
    "The ratio of the radii of gyration of a circular disc about a tangential axis in the plane of the disc and of a circular ring of the same radius about a tangential axes in the plane of the ring is",
    [
      "2 : 3",
      "2 : 1",
      "$\\sqrt{5}:\\sqrt{6}$",
      "$1:\\sqrt{2}$"
    ],
    3,
    "AIPMT 2004 · Moment of Inertia",
    "Radius of gyration of disc about a\ntangential axis in the plane of disc is $\\frac{\\sqrt{5}}{2}R={K}_1$,\nradius of gyration of circular ring of same radius\nabout a tangential axis in the plane of circular ring is\n\n${K}_2=\\sqrt{\\frac{3}{2}}R$\n\n$\\therefore\\frac{{K}_1}{{K}_2}=\\frac{\\sqrt{5}}{\\sqrt{6}}$"
  ],
  [
    "A stone is tied to a string of length $l$ and is whirled in a vertical circle with the other end of the string as the centre. At a certain instant of time, the stone is at its lowest position and has a speed u. The magnitude of the change in velocity as it reaches a position where the string is horizontal (g being acceleration due to gravity) is",
    [
      "$\\sqrt{2({u}^2-gl)}$",
      "$\\sqrt{{u}^2-gl}$",
      "$u-\\sqrt{{u}^2-2gl}$",
      "$\\sqrt{2gl}$"
    ],
    1,
    "AIPMT 2004 · Combined Translational And Rotational Motion",
    "The total energy at A = the total energy at B\n\n$\\Rightarrow\\frac{1}{2}m{u}^2=\\frac{1}{2}m{v}^2+mgl$\n\n$\\Rightarrow v=\\sqrt{{u}^2-2gl}$\n\nThe magnitude of change in velocity = $\\sqrt{{u}^2+{v}^2}$\n\n$=\\sqrt{2({u}^2-gl)}$"
  ],
  [
    "A ball rolls without slipping. The radius of gyration of the ball about an axis passing through its centre of mass is K. If radius of the ball be R. then the fraction of total energy associated with its rotational energy will be",
    [
      "$\\frac{{K}^2+{R}^2}{{R}^2}$",
      "$\\frac{{K}^2}{{R}^2}$",
      "$\\frac{{K}^2}{{K}^2+{R}^2}$",
      "$\\frac{{R}^2}{{K}^2+{R}^2}$"
    ],
    3,
    "AIPMT 2003 · Combined Translational And Rotational Motion",
    "Rotational energy =$\\frac{1}{2}I{(\\omega)}^2=\\frac{1}{2}(m{K}^2){\\omega}^2$\n\nLinear kinetic energy = $\\frac{1}{2}m{\\omega}^2{R}^2$\n\n$\\therefore$ Required fraction\n\n$=\\frac{\\frac{1}{2}(m{K}^2){\\omega}^2}{\\frac{1}{2}(m{K}^2){\\omega}^2+\\frac{1}{2}m{\\omega}^2{R}^2}=\\frac{{K}^2}{{K}^2+{R}^2}$"
  ],
  [
    "A solid cylinder of mass M and radius R rolls without slipping down an inclined plane of length L and height h. What is the speed of its centre of mass when the cylinder reaches its bottom ?",
    [
      "$\\sqrt{2gh}$",
      "$\\sqrt{\\frac{3}{4}gh}$",
      "$\\sqrt{\\frac{4}{3}gh}$",
      "$\\sqrt{4gh}$"
    ],
    3,
    "AIPMT 2003 · Combined Translational And Rotational Motion",
    "K.E. = $\\frac{1}{2}I{\\omega}^2+\\frac{1}{2}m{v}^2$\n\nK.E. = $\\frac{1}{2}(\\frac{1}{2}m{r}^2){\\omega}^2+\\frac{1}{2}m{v}^2$\n\n$=\\frac{1}{4}m{v}^2+\\frac{1}{2}m{v}^2=\\frac{3}{4}m{v}^2$\n\nNow, gain in K.E. = Loss in P.E.\n\n$\\frac{3}{4}m{v}^2=mgh\\Rightarrow v=\\sqrt{(\\frac{4}{3})gh}$"
  ],
  [
    "A thin circular ring of mass M and radius r is rotating about its axis with a constant angular velocity $\\omega$. Four objects each of mass m, are kept gently to the opposite ends of two perpendicular diameters of the ring. The angular velocity of the ring will be :",
    [
      "$\\frac{M\\omega}{4m}$",
      "$\\frac{M\\omega}{M+4m}$",
      "$\\frac{(M+4m)\\omega}{M}$",
      "$\\frac{(M-4m)\\omega}{M+4m}$"
    ],
    2,
    "AIPMT 2003 · Angular Momentum",
    "Applying conservation law of angular momentum, ${I}_1{\\omega}_1={I}_2{\\omega}_2$\n\n${I}_2=(M{r}^2)+4(m)({r}^2)=(M+4m){r}^2$\n\n(Taking ${\\omega}_1=\\omega$ and ${\\omega}_1={\\omega}_1$)\n\n$\\Rightarrow M{r}^2\\omega=(M+4m){r}^2{\\omega}_1$\n\n$\\Rightarrow{\\omega}_1=\\frac{M\\omega}{M+4m}$"
  ],
  [
    "A point P consider at contact point of a wheel on ground which rolls on ground without slipping then value of displacement of point P when wheel completes half of rotation (if radius of wheel is 1 m)",
    [
      "2 m",
      "$\\sqrt{{\\pi}^2+4}m$",
      "$\\pi m$",
      "$\\sqrt{{\\pi}^2+2}m$"
    ],
    2,
    "AIPMT 2002 · Combined Translational And Rotational Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_7263d3b3d4cd.webp]]\n\nIn half rotation point P has moved horizontally.\n\n$\\frac{\\pi d}{2}=\\pi r=\\pi\\times 1m=\\pi m$   $[\\because radius=1m]$\n\nIn the same time, it has moved vertically a distance which is equal to its diameter = 2 m.\n\n$\\therefore$ Displacement of P = $\\sqrt{{\\pi}^2+{2}^2}=\\sqrt{{\\pi}^2+4}$ m"
  ],
  [
    "A solid sphere of radius R is placed on smooth horizontal surface. A horizontal force F is applied at height h from the lowest point. For the maximum acceleration of centre of mass, which is correct ?",
    [
      "h = R",
      "h = 2R",
      "h = 0",
      "no relation between h and R."
    ],
    4,
    "AIPMT 2002 · Combined Translational And Rotational Motion",
    "Since there is no friction at the contact surface (smooth horizontal surface) there will be no rolling. Hence, the acceleration of the centre of mass of the sphere will be independent of the position of the applied force F. Therefore, there is no relation between h and R."
  ],
  [
    "A disc is rotating with angular speed $\\omega$. If a child sits on it, what is conserved",
    [
      "linear momentum",
      "angular momentum",
      "kinetic energy",
      "potential energy."
    ],
    2,
    "AIPMT 2002 · Angular Momentum",
    "If external torque is zero, angular momentum remains conserved.\n[External torque is zero because the weight of child acts downward]\n\nL = I$\\omega$ = constant"
  ],
  [
    "A circular disc is to be made by using iron and aluminium so that it acquired maximum moment of inertia about geometrical axis. It is possible with",
    [
      "aluminium at interior and iron surround to it",
      "iron at interior and aluminium surround to it",
      "using iron and aluminium layers in alternate order",
      "sheet of iron is used at both external surface and aluminium sheet as internal layers."
    ],
    1,
    "AIPMT 2002 · Moment of Inertia",
    "A circular disc may be divided into a large number of circular rings. Moment of inertia of the disc will be the summation of the moments of inertia of these rings about the geometrical axis.\n\nNow, moment of inertia of a circular ring about its geometrical axis is MR[[SUP:2]], where M is the mass and R is the radius of the ring.\n\nSince the density (mass per unit volume) for iron is more than that of aluminium, the proposed rings made of iron should be placed at a higher radius to get more value of MR[[SUP:2]]. Hence to get maximum moment of inertia for the circular disc, aluminium should be placed at interior and iron at the outside."
  ],
  [
    "A disc is rolling, the velocity of its centre of mass is v[[SUB:cm]]. Which one will be correct?",
    [
      "the velocity of highest point is 2 v[[SUB:cm]] and point of contact is zero",
      "the velocity of highest point is v[[SUB:cm]] and point of contact is v[[SUB:cm]]",
      "the velocity of highest point is 2v[[SUB:cm]] and point of contact is v[[SUB:cm]]",
      "the velocity of highest point is 2v[[SUB:cm]] and point of contact is 2v[[SUB:cm]]."
    ],
    1,
    "AIPMT 2001 · Combined Translational And Rotational Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_1a611e2af3a9.webp]]"
  ],
  [
    "For the adjoining diagram, the correct relation between I[[SUB:1]], I[[SUB:2]], and I[[SUB:3]] is, (I-moment of inertia)\n\n[[IMG:/assets/pyq-diagrams/physics/diag_b50bfe5a094e.webp]]",
    [
      "I[[SUB:1]] > I[[SUB:2]]",
      "I[[SUB:2]] > I[[SUB:1]]",
      "I[[SUB:3]] > I[[SUB:1]]",
      "I[[SUB:3]] > I[[SUB:2]]"
    ],
    2,
    "AIPMT 2000 · Moment of Inertia",
    "As effective distance of mass from BC is greater than the effective distance of mass from AB, therefore I[[SUB:2]] > I[[SUB:1]]."
  ],
  [
    "The moment of inertia of a disc of mass $M$ and radius $R$ about a tangent to its rim in its plane is",
    [
      "$\\frac{2}{3}M{R}^2$",
      "$\\frac{3}{2}M{R}^2$",
      "$\\frac{4}{5}M{R}^2$",
      "$\\frac{5}{4}M{R}^2$"
    ],
    4,
    "AIPMT 1999 · Moment of Inertia",
    "Moment of inertia of a disc about a diameter: ${I}_{d}=\\frac{1}{4}M{R}^2$.\n\nThe tangent in the plane is parallel to a diameter at distance $R$. By the parallel axis theorem:\n\n$I={I}_{d}+M{R}^2=\\frac{1}{4}M{R}^2+M{R}^2=\\frac{5}{4}M{R}^2$"
  ],
  [
    "$O$ is the centre of an equilateral triangle $ABC$. ${F}_1$, ${F}_2$ and ${F}_3$ are three forces acting along the sides $AB$, $BC$ and $AC$ as shown in figure. What should be the magnitude of ${F}_3$ so that the total torque about $O$ is zero?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1998_q129_1.webp]]",
    [
      "$({F}_1+{F}_2)/2$",
      "$({F}_1-{F}_2)$",
      "$({F}_1+{F}_2)$",
      "$2({F}_1+{F}_2)$"
    ],
    3,
    "AIPMT 1998 · Torque",
    "$O$ is equidistant from the three sides; let the perpendicular distance of each side from $O$ be $r$.\n\n${F}_1$ (along $A\\rightarrow B$) and ${F}_2$ (along $B\\rightarrow C$) both turn the same way about $O$ (anticlockwise in the figure), while ${F}_3$ (along $A\\rightarrow C$) turns the opposite way (clockwise).\n\nTotal torque zero: ${F}_1r+{F}_2r-{F}_3r=0$\n\n${F}_3={F}_1+{F}_2$"
  ],
  [
    "A weightless ladder $20\\ \\mathrm{ft}$ long rests against a frictionless wall at an angle of ${60}^{\\circ}$ from the horizontal. A $150$ pound man is $4\\ \\mathrm{ft}$ from the top of the ladder. A horizontal force is needed to keep it from slipping. Choose the correct magnitude of force from the following:",
    [
      "$17.3$ pound",
      "$100$ pound",
      "$120$ pound",
      "$150$ pound"
    ],
    1,
    "AIPMT 1998 · Torque",
    "Note (AIPMT 1998 Bonus): Standard key marks Option (A) as closest, though taking exact torque with the man 4 ft from the top gives $F \\approx 69.3\\text{ pound}$.\n\nThe frictionless wall gives only a horizontal reaction $N$ at the top; the horizontal force $F$ at the foot balances it, so $F=N$.\n\nThe man is $4\\ \\mathrm{ft}$ from the top, i.e. $16\\ \\mathrm{ft}$ from the foot along the ladder.\n\nMoments about the foot: $N\\times 20\\sin{60}^{\\circ}=150\\times 16\\cos{60}^{\\circ}$\n\n$F=N=\\frac{150\\times 16\\times 0.5}{20\\times 0.866}=\\frac{1200}{17.32}\\approx 69.3$ pound, which is not among the options.\n\nThe listed value $17.3$ pound follows only if the man is $4\\ \\mathrm{ft}$ from the foot: $F=\\frac{150\\times 4\\times 0.5}{20\\times 0.866}=17.3$ pound."
  ],
  [
    "A thin circular ring of mass $M$ and radius $r$ is rotating about its axis with a constant angular velocity $\\omega$. Two objects each of mass $m$ are attached gently to the opposite ends of diameter of the ring. The ring will now rotate with an angular velocity",
    [
      "$\\frac{\\omega(M-2m)}{(M+2m)}$",
      "$\\frac{\\omega M}{(M+2m)}$",
      "$\\frac{\\omega M}{(M+m)}$",
      "$\\frac{\\omega(M+2m)}{M}$"
    ],
    2,
    "AIPMT 1998 · Angular Momentum",
    "No external torque acts, so angular momentum is conserved: ${I}_1\\omega={I}_2\\omega'$.\n\n${I}_1=M{r}^2$; after attaching the two masses at distance $r$: ${I}_2=M{r}^2+2m{r}^2=(M+2m){r}^2$.\n\n$\\omega'=\\frac{M{r}^2\\omega}{(M+2m){r}^2}=\\frac{\\omega M}{M+2m}$"
  ],
  [
    "Find the torque of a force $\\vec{F}=-3\\hat{i}+\\hat{j}+5\\hat{k}$ acting at the point $\\vec{r}=7\\hat{i}+3\\hat{j}+\\hat{k}$.",
    [
      "$-21\\hat{i}+4\\hat{j}+4\\hat{k}$",
      "$-14\\hat{i}+34\\hat{j}-16\\hat{k}$",
      "$14\\hat{i}-38\\hat{j}+16\\hat{k}$",
      "$4\\hat{i}+4\\hat{j}+6\\hat{k}$"
    ],
    3,
    "AIPMT 1997 · Torque",
    "$\\vec{\\tau}=\\vec{r}\\times\\vec{F}=\\begin{vmatrix}\\hat{i} & \\hat{j} & \\hat{k} \\\\ 7 & 3 & 1 \\\\ -3 & 1 & 5\\end{vmatrix}$.\n\n$\\vec{\\tau}=\\hat{i}(15-1)-\\hat{j}(35+3)+\\hat{k}(7+9)$.\n\n$\\vec{\\tau}=14\\hat{i}-38\\hat{j}+16\\hat{k}$."
  ],
  [
    "A couple produces",
    [
      "linear and rotational motion",
      "no motion",
      "purely linear motion",
      "purely rotational motion"
    ],
    4,
    "AIPMT 1997 · Torque",
    "A couple is a pair of equal and opposite forces with different lines of action.\n\nThe net force is zero, so the centre of mass gets no linear acceleration.\n\nThe net torque is not zero, so the body rotates: the motion is purely rotational."
  ],
  [
    "The $ABC$ is a triangular plate of uniform thickness. The sides are in the ratio shown in the figure. ${I}_{AB}$, ${I}_{BC}$ and ${I}_{CA}$ are the moments of inertia of the plate about $AB$, $BC$ and $CA$ respectively. Which one of the following relations is correct?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1995_q121_1.webp]]",
    [
      "${I}_{AB}+{I}_{BC}={I}_{CA}$",
      "${I}_{CA}$ is maximum",
      "${I}_{AB}>{I}_{BC}$",
      "${I}_{BC}>{I}_{AB}$"
    ],
    4,
    "AIPMT 1995 · Moment of Inertia",
    "For a triangular plate about one of its sides, $I=\\frac{1}{6}M{h}^2$, where $h$ is the distance of the opposite vertex from that side.\n\nSince ${3}^2+{4}^2={5}^2$, angle $B={90}^{\\circ}$. About $AB$: $h=BC=3$; about $BC$: $h=AB=4$; about $CA$: $h=\\frac{3\\times 4}{5}=2.4$.\n\n${I}_{BC}=\\frac{16M}{6}>{I}_{AB}=\\frac{9M}{6}>{I}_{CA}=\\frac{5.76M}{6}$ (lengths in units of the ratio).\n\nSo ${I}_{BC}>{I}_{AB}$; ${I}_{CA}$ is the least, and ${I}_{AB}+{I}_{BC}$ is the moment of inertia about the normal axis through $B$, not ${I}_{CA}$."
  ],
  [
    "What is the torque of the force $\\vec{F}=2\\hat{i}-3\\hat{j}+4\\hat{k}\\ \\mathrm{N}$ acting at the point $\\vec{r}=3\\hat{i}+2\\hat{j}+3\\hat{k}\\ \\mathrm{m}$ about origin?",
    [
      "$-6\\hat{i}+6\\hat{j}-12\\hat{k}$",
      "$-17\\hat{i}+6\\hat{j}+13\\hat{k}$",
      "$6\\hat{i}-6\\hat{j}+12\\hat{k}$",
      "$17\\hat{i}-6\\hat{j}-13\\hat{k}$"
    ],
    4,
    "AIPMT 1995 · Torque",
    "$\\vec{\\tau}=\\vec{r}\\times\\vec{F}=\\begin{vmatrix}\\hat{i} & \\hat{j} & \\hat{k} \\\\ 3 & 2 & 3 \\\\ 2 & -3 & 4\\end{vmatrix}$.\n\n$\\vec{\\tau}=\\hat{i}(8+9)-\\hat{j}(12-6)+\\hat{k}(-9-4)$.\n\n$\\vec{\\tau}=(17\\hat{i}-6\\hat{j}-13\\hat{k})\\ \\mathrm{Nm}$."
  ],
  [
    "A solid spherical ball rolls on a table. Ratio of its rotational kinetic energy to total kinetic energy is",
    [
      "$\\frac{1}{2}$",
      "$\\frac{1}{6}$",
      "$\\frac{7}{10}$",
      "$\\frac{2}{7}$"
    ],
    4,
    "AIPMT 1994 · Combined Translational And Rotational Motion",
    "For rolling, $v=\\omega R$ and for a solid sphere $I=\\frac{2}{5}M{R}^2$.\n\n${K}_{rot}=\\frac{1}{2}I{\\omega}^2=\\frac{1}{5}M{v}^2$; ${K}_{total}=\\frac{1}{2}M{v}^2+\\frac{1}{5}M{v}^2=\\frac{7}{10}M{v}^2$.\n\n$\\frac{{K}_{rot}}{{K}_{total}}=\\frac{1/5}{7/10}=\\frac{2}{7}$."
  ],
  [
    "In a rectangle $ABCD$ ($BC=2AB$). The moment of inertia is minimum along axis through\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1993_q147_1.webp]]",
    [
      "$BC$",
      "$BD$",
      "$HF$",
      "$EG$"
    ],
    4,
    "AIPMT 1993 · Moment of Inertia",
    "Let $AB=a$, $BC=2a$ and mass $M$ (a uniform rectangular sheet).\n\n$EG$ (through the centre, parallel to $BC$): $I=\\frac{M{a}^2}{12}$; $HF$ (through the centre, parallel to $AB$): $I=\\frac{M(2a{)}^2}{12}=\\frac{M{a}^2}{3}$.\n\nSide $BC$: $I=\\frac{M{a}^2}{3}$; diagonal $BD$: $I=\\frac{M{a}^2(2a{)}^2}{6({a}^2+4{a}^2)}=\\frac{2M{a}^2}{15}$.\n\nThe least value is $\\frac{M{a}^2}{12}$, about $EG$, the central axis parallel to the longer side (the mass lies closest to it)."
  ],
  [
    "A solid sphere, disc and solid cylinder all of the same mass and made of the same material are allowed to roll down (from rest) on the inclined plane, then",
    [
      "solid sphere reaches the bottom first",
      "solid sphere reaches the bottom last",
      "disc will reach the bottom first",
      "all reach the bottom at the same time"
    ],
    1,
    "AIPMT 1993 · Combined Translational And Rotational Motion",
    "For rolling down an incline, $a=\\frac{g\\sin\\theta}{1+{k}^2/{R}^2}$, independent of mass and radius.\n\n${k}^2/{R}^2$: solid sphere $\\frac{2}{5}$, disc $\\frac{1}{2}$, solid cylinder $\\frac{1}{2}$.\n\nThe sphere has the smallest ${k}^2/{R}^2$ and hence the largest acceleration, so it reaches the bottom first; the disc and cylinder arrive together after it."
  ],
  [
    "The speed of a homogenous solid sphere after rolling down an inclined plane of vertical height $h$ form rest without sliding is",
    [
      "$\\sqrt{\\frac{10}{7}gh}$",
      "$\\sqrt{gh}$",
      "$\\sqrt{\\frac{6}{5}gh}$",
      "$\\sqrt{\\frac{4}{3}gh}$"
    ],
    1,
    "AIPMT 1992 · Combined Translational And Rotational Motion",
    "Energy conservation: $Mgh=\\frac{1}{2}M{v}^2(1+\\frac{{k}^2}{{R}^2})$.\n\nFor a solid sphere $\\frac{{k}^2}{{R}^2}=\\frac{2}{5}$, so $gh=\\frac{7}{10}{v}^2$.\n\n$v=\\sqrt{\\frac{10}{7}gh}$."
  ],
  [
    "If a sphere is rolling, the ratio of the translational energy to total kinetic energy is given by",
    [
      "$7:10$",
      "$2:5$",
      "$10:7$",
      "$5:7$"
    ],
    4,
    "AIPMT 1991 · Combined Translational And Rotational Motion",
    "Taking a solid sphere: ${K}_{trans}=\\frac{1}{2}M{v}^2$ and ${K}_{rot}=\\frac{1}{2}\\cdot\\frac{2}{5}M{R}^2{\\omega}^2=\\frac{1}{5}M{v}^2$ (as $v=\\omega R$).\n\n${K}_{total}=\\frac{1}{2}M{v}^2+\\frac{1}{5}M{v}^2=\\frac{7}{10}M{v}^2$.\n\n$\\frac{{K}_{trans}}{{K}_{total}}=\\frac{1/2}{7/10}=\\frac{5}{7}$, i.e. $5:7$."
  ],
  [
    "A particle of mass $m=5$ is moving with a uniform speed $v=3\\sqrt{2}$ in the $XOY$ plane along the line $Y=X+4$. The magnitude of the angular momentum of the particle about the origin is",
    [
      "60 units",
      "$40\\sqrt{2}$ units",
      "zero",
      "7.5 units"
    ],
    1,
    "AIPMT 1991 · Angular Momentum",
    "$L=mvd$, where $d$ is the perpendicular distance of the line of motion from the origin.\n\nFor the line $X-Y+4=0$: $d=\\frac{|4|}{\\sqrt{{1}^2+{1}^2}}=2\\sqrt{2}$.\n\n$L=5\\times 3\\sqrt{2}\\times 2\\sqrt{2}=60$ units."
  ],
  [
    "A fly wheel rotating about fixed axis has a kinetic energy of 360 joule when its angular speed is 30 radian/sec. The moment of inertia of the wheel about the axis of rotation is",
    [
      "$0.6\\ \\mathrm{kg}{\\mathrm{m}}^2$",
      "$0.15\\ \\mathrm{kg}{\\mathrm{m}}^2$",
      "$0.8\\ \\mathrm{kg}{\\mathrm{m}}^2$",
      "$0.75\\ \\mathrm{kg}{\\mathrm{m}}^2$"
    ],
    3,
    "AIPMT 1990 · Moment of Inertia",
    "Rotational kinetic energy: $K=\\frac{1}{2}I{\\omega}^2\\Rightarrow 360=\\frac{1}{2}I(30{)}^2$.\n\n$I=\\frac{720}{900}=0.8\\ \\mathrm{kg}{\\mathrm{m}}^2$."
  ],
  [
    "The moment of inertia of a body about a given axis is $1.2\\ \\mathrm{kg}{\\mathrm{m}}^2$. Initially, the body is at rest. In order to produce a rotational kinetic energy of 1500 joule, an angular acceleration of 25 radian/sec[[SUP:2]] must be applied about that axis for a duration of",
    [
      "$4\\ \\mathrm{s}$",
      "$2\\ \\mathrm{s}$",
      "$8\\ \\mathrm{s}$",
      "$10\\ \\mathrm{s}$"
    ],
    2,
    "AIPMT 1990 · Torque",
    "$\\frac{1}{2}I{\\omega}^2=1500\\Rightarrow{\\omega}^2=\\frac{3000}{1.2}=2500$, so $\\omega=50\\ \\mathrm{rad}/\\mathrm{s}$.\n\nStarting from rest: $\\omega=\\alpha t\\Rightarrow t=\\frac{50}{25}=2\\ \\mathrm{s}$."
  ],
  [
    "Moment of inertia of a uniform circular disc about a diameter is $I$. Its moment of inertia about an axis perpendicular to its plane and passing through a point on its rim will be",
    [
      "$5I$",
      "$3I$",
      "$6I$",
      "$4I$"
    ],
    3,
    "AIPMT 1990 · Moment of Inertia",
    "About a diameter $I=\\frac{1}{4}M{R}^2$, so $M{R}^2=4I$.\n\nPerpendicular axes theorem: about the central axis normal to the plane, ${I}_{z}=2I=\\frac{1}{2}M{R}^2$.\n\nParallel axes theorem: about the parallel axis through a point on the rim, $I'=\\frac{1}{2}M{R}^2+M{R}^2=\\frac{3}{2}M{R}^2=6I$."
  ],
  [
    "A solid cylinder of mass $M$ and radius $R$ rolls without slipping down an inclined plane of length $L$ and height $h$. What is the speed of its centre of mass when the cylinder reaches its bottom?",
    [
      "$\\sqrt{2gh}$",
      "$\\sqrt{\\frac{3}{4}gh}$",
      "$\\sqrt{\\frac{4}{3}gh}$",
      "$\\sqrt{4gh}$"
    ],
    3,
    "AIPMT 1989 · Combined Translational And Rotational Motion",
    "Energy conservation: $Mgh=\\frac{1}{2}M{v}^2+\\frac{1}{2}I{\\omega}^2$, with $I=\\frac{1}{2}M{R}^2$ and $\\omega=\\frac{v}{R}$.\n\n$Mgh=\\frac{1}{2}M{v}^2+\\frac{1}{4}M{v}^2=\\frac{3}{4}M{v}^2$.\n\n$v=\\sqrt{\\frac{4}{3}gh}$."
  ],
  [
    "A solid homogenous sphere of mass $M$ and radius is moving on a rough horizontal surface, partly rolling and partly sliding. During this kind of motion of this sphere",
    [
      "total kinetic energy is conserved",
      "the angular momentum of the sphere about the point of contact with the plane is conserved",
      "only the rotational kinetic energy about the centre of mass is conserved",
      "angular momentum about the centre of mass is conserved"
    ],
    2,
    "AIPMT 1988 · Angular Momentum",
    "While the sphere slides, kinetic friction acts at the point of contact and does work, so kinetic energy is not conserved.\n\nFriction has a torque about the centre of mass, so the angular momentum and the rotational kinetic energy about the centre of mass change.\n\nAbout the point of contact (on the surface), friction and the normal reaction pass through the point and the weight acts along the vertical line through it, so the net torque is zero.\n\nHence the angular momentum about the point of contact is conserved."
  ],
  [
    "A ring of mass $m$ and radius $r$ rotates about an axis passing through its centre and perpendicular to its plane with angular velocity $\\omega$. Its kinetic energy is",
    [
      "$\\frac{1}{2}m{r}^2{\\omega}^2$",
      "$mr{\\omega}^2$",
      "$m{r}^2{\\omega}^2$",
      "$\\frac{1}{2}mr{\\omega}^2$"
    ],
    1,
    "AIPMT 1988 · Moment of Inertia",
    "For a ring about its central axis, $I=m{r}^2$.\n\n$K=\\frac{1}{2}I{\\omega}^2=\\frac{1}{2}m{r}^2{\\omega}^2$."
  ]
];

export const phy07Pyqs: Question[] = buildChapterPyqs('phy-ch7', RAW_PYQS);
