import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "A car travels on a circular racetrack of radius 50 m , which is banked at an angle $\\theta$. If the car travels at a speed $10{\\ \\mathrm{ms}}^{-1}$, then the wear and tear on its tyres is minimum. Taking the acceleration due to gravity to be $10{\\ \\mathrm{ms}}^{-2}$, the value of $\\theta$ is:",
    [
      "${\\tan}^{-1}(2\\sqrt{3})$",
      "${\\tan}^{-1}(\\frac{1}{5})$",
      "${\\tan}^{-1}(\\frac{2}{5})$",
      "${\\tan}^{-1}(\\sqrt{3}/2)$"
    ],
    2,
    "RE-NEET 2026 · Circular Motion And Banking of Road",
    "$$\\begin{aligned}&\\tan\\theta=\\frac{{v}^2}{rg}=\\frac{10\\times 10}{50\\times 10}=\\frac{1}{5} \\\\ &\\theta={\\tan}^{-1}(\\frac{1}{5})\\end{aligned}$$"
  ],
  [
    "A box of mass 15 kg is kept on the floor of a stationary trolley. The coefficient of static friction between the box and the trolley is 0.12 . Keeping the box in stationary state over the trolley, the maximum acceleration with which the trolley can be moved horizontally in $\\mathrm{m}{\\mathrm{s}}^{-2}$ is:\n\n$(g=10\\ \\mathrm{m}/{\\mathrm{s}}^2)$",
    [
      "2.1",
      "1.8",
      "1.5",
      "1.2"
    ],
    4,
    "NEET 2026 · Friction Force",
    "[[IMG:/assets/pyq-diagrams/physics/diag_0cba4aac516f.webp]]\n$a=\\mu g=0.12\\times 10=1.2\\ \\mathrm{m}/{\\mathrm{s}}^2$"
  ],
  [
    "The magnitude and direction of the acceleration produced in a body of mass 5 kg when two mutually perpendicular forces 8 N and 6 N act on it, are respectively:",
    [
      "$20\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2};{\\tan}^{-1}(4/3)$ with 8 N force",
      "$2\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2};{\\tan}^{-1}(3/4)$ with 6 N force",
      "$2\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2};{\\tan}^{-1}(4/3)$ with 8 N force",
      "$2\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2};{\\tan}^{-1}(3/4)$ with 8 N force"
    ],
    4,
    "NEET 2026 · Newtons Laws of Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_db5220718886.webp]]\n\n$$\\begin{aligned}&{F}_{\\text{net}}=\\sqrt{{6}^2+{8}^2} \\\\ &a=\\frac{{F}_{\\text{net}}}{m}=\\frac{10}{5}=2\\ \\mathrm{m}/{\\mathrm{s}}^2 \\\\ &\\tan\\theta=\\frac{6}{8} \\\\ &\\theta={\\tan}^{-1}(\\frac{3}{4})\\text{from}8\\ \\mathrm{N}\\end{aligned}$$"
  ],
  [
    "There are two inclined surfaces of equal length $(L)$ and same angle of inclination ${45}^{\\circ}$ with the horizontal. One of them is rough and the other is perfectly smooth. A given body takes 2 times as much time to slide down on rough surface than on the smooth surface. The coefficient of kinetic friction $({\\mu}_{k})$ between the object and the rough surface is close to",
    [
      "0.5",
      "0.75",
      "0.25",
      "0.40"
    ],
    2,
    "NEET 2025 · Motion on An Inclined Plane",
    "The time taken to slide down the rough surface is twice that of the smooth surface: ${t}_{\\text{rough}}=2{t}_{\\text{smooth}}$.\n\nThe acceleration on the smooth surface is given by:\n\n${a}_{\\text{smooth}}=g\\sin\\theta$\n\nThe time to slide down an inclined plane is inversely proportional to the square root of the acceleration:\n\n$t\\propto\\frac{1}{\\sqrt{a}}\\Rightarrow{t}_{\\text{smooth}}\\propto\\frac{1}{\\sqrt{g\\sin\\theta}}$\n\nThe acceleration on the rough surface is:\n\n${a}_{\\text{rough}}=g\\sin\\theta-{\\mu}_{k}g\\cos\\theta$\n\nRelating the times on both surfaces, we have:\n\n$\\frac{{t}_{\\text{rough}}}{{t}_{\\text{smooth}}}=\\frac{\\sqrt{\\sin\\theta}}{\\sqrt{\\sin\\theta-{\\mu}_{k}\\cos\\theta}}=2$\n\nSquaring both sides results in:\n\n$\\frac{\\sin\\theta}{\\sin\\theta-{\\mu}_{k}\\cos\\theta}=4$\n\nSubstituting $\\theta={45}^{\\circ}$ where $\\sin\\theta=\\cos\\theta=\\frac{1}{\\sqrt{2}}$, we find:\n\n$\\frac{\\frac{1}{\\sqrt{2}}}{\\frac{1}{\\sqrt{2}}-{\\mu}_{k}\\times\\frac{1}{\\sqrt{2}}}=4$\n\nSimplifying further:\n\n$1-{\\mu}_{k}=\\frac{1}{4}$\n\nSolving for ${\\mu}_{k}$:\n\n${\\mu}_{k}=\\frac{3}{4}=0.75$\n\nThus, the coefficient of kinetic friction is $0.75$."
  ],
  [
    "A bob of heavy mass $m$ is suspended by a light string of length $l$. The bob is given a horizontal velocity ${v}_0$ as shown in figure. If the string gets slack at some point $P$ making an angle $\\theta$ from the horizontal, the ratio of the speed $v$ of the bob at point $P$ to its initial speed ${v}_0$ is:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2025_q165_1.webp]]",
    [
      "${(\\frac{\\cos\\theta}{2+3\\sin\\theta})}^{\\frac{1}{2}}$",
      "${(\\frac{\\sin\\theta}{2+3\\sin\\theta})}^{\\frac{1}{2}}$",
      "$(\\sin\\theta{)}^{\\frac{1}{2}}$",
      "${(\\frac{1}{2+3\\sin\\theta})}^{\\frac{1}{2}}$"
    ],
    2,
    "NEET 2025 · Circular Motion And Banking of Road",
    "[[IMG:/assets/pyq-diagrams/physics/diag_37cfaaeb69da.webp]]\n\nAt Point $P,mg\\sin\\theta=\\frac{m{v}^2}{l}\\text{..... (1)}$\n\nBy conservation of mechanical energy at points $P$ and $Q$\n\n$\\frac{1}{2}m{v}_0^2=\\frac{1}{2}m{v}^2+mg(l+l\\sin\\theta)$\n\n$$\\begin{aligned}&\\frac{{v}_0^2}{2}=\\frac{{v}^2}{2}+gl(1+\\sin\\theta) \\\\ &\\text{Put gl}=\\frac{{v}^2}{\\sin\\theta}\\text{using (1)} \\\\ &\\frac{{v}_0^2}{2}=\\frac{{v}^2}{2}+\\frac{{v}^2}{\\sin\\theta}(1+\\sin\\theta) \\\\ &\\frac{{v}_0^2}{2}=\\frac{{v}^2}{2}+\\frac{{v}^2}{\\sin\\theta}+{v}^2 \\\\ &\\frac{{v}_0^2}{2}=\\frac{3}{2}{v}^2+\\frac{2{v}^2}{2\\sin\\theta} \\\\ &{v}_0^2={v}^2[3+\\frac{2}{\\sin\\theta}] \\\\ &\\frac{v}{{v}_0}={(\\frac{\\sin\\theta}{3\\sin\\theta+2})}^{\\frac{1}{2}}\\end{aligned}$$"
  ],
  [
    "A bob is whirled in a horizontal circle by means of a string at an initial speed of $10\\ \\mathrm{rpm}$. If the tension in the string is quadrupled while keeping the radius constant, the new speed is:",
    [
      "20 rpm",
      "40 rpm",
      "5 rpm",
      "10 rpm"
    ],
    1,
    "NEET 2024 (Re-Examination) · Circular Motion And Banking of Road",
    "To solve this problem, we need to understand the relationship between the tension in the string and the speed of the bob whirling in a horizontal circle. The centripetal force acting on the bob is provided by the tension in the string, and it can be given by the formula:\n\n$F=\\frac{m{v}^2}{r}$\n\nwhere:\n\n• F is the centripetal force (or tension in the string)\n\n• m is the mass of the bob\n\n• v is the tangential speed of the bob\n\n• r is the radius of the circle\n\nAccording to the problem, the initial speed of the bob is $10\\ \\mathrm{rpm}$, and the radius is kept constant. Let’s denote the initial tension in the string as ${T}_1$ and the new tension as ${T}_2$. Given that the tension in the string is quadrupled, we have:\n\n${T}_2=4{T}_1$\n\nAlso, the centripetal force can be written in terms of tension:\n\n${T}_1=\\frac{m{v}_1^2}{r}$\n\n${T}_2=\\frac{m{v}_2^2}{r}$\n\nBy substituting ${T}_2=4{T}_1$ into the second equation, we get:\n\n$4{T}_1=\\frac{m{v}_2^2}{r}$\n\nWe know from the first equation that:\n\n${T}_1=\\frac{m{v}_1^2}{r}$\n\nSubstituting this into our equation for ${T}_2$:\n\n$4(\\frac{m{v}_1^2}{r})=\\frac{m{v}_2^2}{r}$\n\nThe masses and radii cancel out, leaving us with:\n\n$4{v}_1^2={v}_2^2$\n\nTaking the square root of both sides:\n\n${v}_2=2{v}_1$\n\nThe initial speed ${v}_1$ is given as $10\\ \\mathrm{rpm}$. Therefore, the new speed ${v}_2$ is:\n\n${v}_2=2\\times 10\\ \\mathrm{rpm}=20\\ \\mathrm{rpm}$\n\nHence, the new speed of the bob is 20 rpm. The correct answer is Option A."
  ],
  [
    "A box of mass $5\\ \\mathrm{kg}$ is pulled by a cord, up along a frictionless plane inclined at ${30}^{\\circ}$ with the horizontal. The tension in the cord is $30\\ \\mathrm{N}$. The acceleration of the box is (Take $g=10\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$)",
    [
      "$2\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$",
      "Zero",
      "$0.1\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$",
      "$1\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Motion on An Inclined Plane",
    "$T-Mg\\sin 30=Ma$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_d26510c015e2.webp]]\n\n$$\\begin{aligned}&30-5\\times 10\\times\\frac{1}{2}=5a \\\\ &a=1\\ \\mathrm{m}/{\\mathrm{s}}^2\\end{aligned}$$"
  ],
  [
    "A horizontal force $10\\ \\mathrm{N}$ is applied to a block $A$ as shown in figure. The mass of blocks $A$ and $B$ are $2\\ \\mathrm{kg}$ and 3 $\\mathrm{kg}$ respectively. The blocks slide over a frictionless surface. The force exerted by block $A$ on block $B$ is :\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024_q157_1.webp]]",
    [
      "Zero",
      "4 N",
      "6 N",
      "10 N"
    ],
    3,
    "NEET 2024 · Motion of Connected Bodies",
    "$$\\begin{aligned}&F=({M}_1+{M}_2)a \\\\ &a=\\frac{10}{2+3}=2{\\ \\mathrm{ms}}^{-2} \\\\ &F'={M}_2(2)=3\\times 2\\ \\mathrm{N}=6\\ \\mathrm{N}\\end{aligned}$$"
  ],
  [
    "A bob is whirled in a horizontal plane by means of a string with an initial speed of $\\omega\\ \\mathrm{rpm}$. The tension in the string is $T$. If speed becomes $2\\omega$ while keeping the same radius, the tension in the string becomes:",
    [
      "$T$",
      "$4T$",
      "$\\frac{T}{4}$",
      "$\\sqrt{2}T$"
    ],
    2,
    "NEET 2024 · Circular Motion And Banking of Road",
    "[[IMG:/assets/pyq-diagrams/physics/diag_d4f39c24ff03.webp]]"
  ],
  [
    "A block of mass 2 kg is placed on inclined rough surface AC (as shown in figure) of coefficient of friction $\\mu$. If g = 10 m s${}^{-2}$, the net force (in N) on the block will be:\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2023-manipur_q159_1.webp]]",
    [
      "10$\\sqrt{3}$",
      "zero",
      "10",
      "20"
    ],
    2,
    "NEET 2023 Manipur · Motion on An Inclined Plane",
    "[[IMG:/assets/pyq-diagrams/physics/diag_f0735292ab12.webp]]\n\n$\\mu=\\frac{1}{\\sqrt{3}}$\n\n$\\tan{30}^{\\circ}=\\frac{1}{\\sqrt{3}}$\n\nas $\\mu=\\tan\\theta$\n\nthe block is at rest and net force on it must be zero."
  ],
  [
    "A football player is moving southward and suddenly turns eastward with the same speed to avoid an opponent. The force that acts on the player while turning is :",
    [
      "along northward",
      "along north-east",
      "along south-west",
      "along eastward"
    ],
    2,
    "NEET 2023 · Newtons Laws of Motion",
    "${\\vec{V}}_{\\mathrm{i}}=(\\mathrm{V})$ Southward\n\n${\\overrightarrow{\\mathrm{V}}}_{\\mathrm{F}}=(\\mathrm{V})$ Eastward\n\n$\\Delta\\mathrm{V}\\rightarrow\\leftarrow={\\overrightarrow{\\mathrm{V}}}_{\\mathrm{F}}-{\\overrightarrow{\\mathrm{V}}}_{\\mathrm{i}}$\n\n= Along North - East\n\n[[IMG:/assets/pyq-diagrams/physics/diag_b270223a8276.webp]]"
  ],
  [
    "Calculate the maximum acceleration of a moving car so that a body lying on the floor of the car remains stationary. The coefficient of static friction between the body and the floor is 0.15\n\n$(g=10\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2})$.",
    [
      "$150\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$",
      "$1.5\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$",
      "$50\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$",
      "$1.2\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$"
    ],
    2,
    "NEET 2023 · Friction Force",
    "To find the maximum acceleration (${a}_{\\max}$) of the car that allows a body to stay stationary relative to the car, we use the concept of static friction. Static friction (${F}_{s}$) is what keeps the body from sliding on the car's floor. It acts in the opposite direction of the potential movement of the body.\n\nThe maximum static friction force is given by ${F}_{{s}_{\\max}}={\\mu}_{s}\\times N$ where ${\\mu}_{s}$ is the coefficient of static friction and $N$ is the normal force. In this scenario, the normal force is equal to the gravitational force on the body ($mg$), where $m$ is the mass of the body and $g$ is the acceleration due to gravity.\n\nSince the maximum force of static friction equals the product of the mass and the maximum acceleration ($m{a}_{\\max}$), we have:\n\n${\\mu}_{s}mg=m{a}_{\\max}$\n\nBy canceling out the mass $m$ on both sides, we get:\n\n${a}_{\\max}={\\mu}_{s}g$\n\nSubstituting the given values (${\\mu}_{s}=0.15$ and $g=10{\\mathrm{m}/\\mathrm{s}}^2$):\n\n${a}_{\\max}=0.15\\times 10=1.5{\\mathrm{m}/\\mathrm{s}}^2$\n\nTherefore, the maximum acceleration of the car to ensure the body remains stationary with respect to the car's floor is $1.5{\\mathrm{m}/\\mathrm{s}}^2$."
  ],
  [
    "In the diagram shown, the normal reaction force between 2 kg and 1 kg is (Consider the surface, to be smooth) :\n\n(Given g = 10 ms[[SUP:$-$2]])\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q153_1.webp]]",
    [
      "10 N",
      "25 N",
      "39 N",
      "6 N"
    ],
    2,
    "NEET 2022 Phase 2 · Newtons Laws of Motion",
    "Assuming all three blocks as system\n\n[[IMG:/assets/pyq-diagrams/physics/diag_b7139947262b.webp]]\n\nHence, acceleration of system\n\n$a=\\frac{60-30-18}{6}=\\frac{12}{6}=2$ m/s[[SUP:2]]\n\n$a=2$ m/s[[SUP:2]], upward along the incline.\n\nNow, for 1 kg block\n\n[[IMG:/assets/pyq-diagrams/physics/diag_e447c6a2f9ac.webp]]\n\n$\\Rightarrow{N}_{12}-18-5=1\\times 2$\n\n$\\Rightarrow{N}_{12}-23=2$\n\n$\\Rightarrow{N}_{12}=25$ N"
  ],
  [
    "Calculate the acceleration of the block and trolly system shown in the figure. The coefficient of kinetic friction between the trolly and the surface is 0.05. ($g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$, mass of the string is negligible and no other friction exists).\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2020-phase-2_q145_1.webp]]",
    [
      "$1.00\\ \\mathrm{m}/{\\mathrm{s}}^2$",
      "$1.25\\ \\mathrm{m}/{\\mathrm{s}}^2$",
      "$1.50\\ \\mathrm{m}/{\\mathrm{s}}^2$",
      "$1.66\\ \\mathrm{m}/{\\mathrm{s}}^2$"
    ],
    2,
    "NEET 2020 Phase 2 · Motion of Connected Bodies",
    "Trolly: ${m}_{T}=10\\ \\mathrm{kg}$; hanging block: ${m}_{b}=2\\ \\mathrm{kg}$; ${\\mu}_{k}=0.05$.\n\nFriction on the trolly: $f={\\mu}_{k}{m}_{T}g=0.05\\times 10\\times 10=5\\ \\mathrm{N}$\n\nTrolly: $T-f={m}_{T}a\\Rightarrow T-5=10a$; block: ${m}_{b}g-T={m}_{b}a\\Rightarrow 20-T=2a$\n\nAdding: $15=12a\\Rightarrow a=1.25\\ \\mathrm{m}/{\\mathrm{s}}^2$"
  ],
  [
    "A point mass '$m$' is moved in a vertical circle of radius '$r$' with the help of a string. The velocity of the mass is $\\sqrt{7gr}$ at the lowest point. The tension in the string at the lowest point is",
    [
      "$1mg$",
      "$6mg$",
      "$7mg$",
      "$8mg$"
    ],
    4,
    "NEET 2020 Phase 2 · Circular Motion And Banking of Road",
    "At the lowest point, tension acts upward (towards the centre) and weight downward.\n\nNet force towards the centre gives the centripetal force: $T-mg=\\frac{m{v}^2}{r}$\n\n$T=mg+\\frac{m(7gr)}{r}=mg+7mg=8mg$"
  ],
  [
    "Two bodies of mass 4 kg and 6 kg are tied to the ends of a massless string. The string passes over a pulley which is frictionless (see figure). The acceleration of the system in terms of acceleration due to gravity (g) is :\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2020-phase-1_q139_1.webp]]",
    [
      "g/2",
      "g/5",
      "g/10",
      "g"
    ],
    2,
    "NEET 2020 Phase 1 · Motion of Connected Bodies",
    "Acceleration of the masses is given to be :\n$a=\\frac{({m}_1-{m}_2)g}{({m}_1+{m}_{})}$\n\nwhere, ${m}_1>{m}_2$\n\n$a=\\frac{(6-4)g}{6+4}$\n\n$a=\\frac{g}{5}$"
  ],
  [
    "A truck is stationary and has a bob suspended by a light string, in a frame attached to the truck. The truck suddenly moves to the right with an acceleration of $a$. The pendulum will tilt",
    [
      "to the left and angle of inclination of the pendulum with the vertical is ${\\tan}^{-1}(\\frac{g}{a})$",
      "to the left and angle of inclination of the pendulum with the vertical is ${\\sin}^{-1}(\\frac{g}{a})$",
      "to the left and angle of inclination of the pendulum with the vertical is ${\\tan}^{-1}(\\frac{a}{g})$",
      "to the left and angle of inclination of the pendulum with the vertical is ${\\sin}^{-1}(\\frac{a}{g})$"
    ],
    3,
    "NEET 2019 (Odisha) · Newtons Laws of Motion",
    "In the truck's frame the bob feels a pseudo force $ma$ to the left, besides its weight $mg$ and the tension $T$, so it tilts to the left.\n\nEquilibrium in this frame at angle $\\theta$ with the vertical: $T\\sin\\theta=ma$, $T\\cos\\theta=mg$.\n\n$\\tan\\theta=\\frac{a}{g}\\Rightarrow\\theta={\\tan}^{-1}(\\frac{a}{g})$"
  ],
  [
    "A body of mass $m$ is kept on a rough horizontal surface (coefficient of friction = $\\mu$). A horizontal force is applied on the body, but it does not move. The resultant of normal reaction and the frictional force acting on the object is given by $F$, where $F$ is,",
    [
      "$|\\vec{F}|=mg$",
      "$|\\vec{F}|=mg+\\mu mg$",
      "$|\\vec{F}|=\\mu mg$",
      "$|\\vec{F}|\\le mg\\sqrt{1+{\\mu}^2}$"
    ],
    4,
    "NEET 2019 (Odisha) · Friction Force",
    "The body stays at rest, so the normal reaction is $N=mg$ and static friction $f$ balances the applied force, with $f\\le\\mu N=\\mu mg$.\n\n$N$ (vertical) and $f$ (horizontal) are perpendicular, so $|\\vec{F}|=\\sqrt{{N}^2+{f}^2}$.\n\n$|\\vec{F}|\\le\\sqrt{(mg{)}^2+(\\mu mg{)}^2}=mg\\sqrt{1+{\\mu}^2}$"
  ],
  [
    "A block of mass 10 kg is in contact against the inner wall of a hollow cylindrical drum of radius 1 m. The coefficient of friction between the block and the inner wall of the cylinder is 0.1. The minimum angular velocity needed for the cylinder to keep the block stationary when the cylinder is vertical and rotating about its axis, will be : (g = 10 m/s[[SUP:2]])",
    [
      "$\\frac{10}{2\\pi}$ rad/s",
      "10 rad/s",
      "10 $\\pi$ rad/s",
      "$\\sqrt{10}$ rad/s"
    ],
    2,
    "NEET 2019 · Circular Motion And Banking of Road",
    "[[IMG:/assets/pyq-diagrams/physics/diag_9e794e46359b.webp]]\n\nf[[SUB:L]] = $\\mu$N = $\\mu$mr${\\omega}^2$\n\nf[[SUB:s]] = mg\n\nAs, f[[SUB:s]] $\\le$ f[[SUB:L]]\n\n$\\Rightarrow$ mg $\\le$ $\\mu$mr${\\omega}^2$\n\n$\\Rightarrow$ $\\omega\\ge\\sqrt{\\frac{g}{\\mu r}}$\n\n$\\Rightarrow$ ${\\omega}_{\\min}\\ge\\sqrt{\\frac{10}{0.1\\times 1}}$ = 10"
  ],
  [
    "A mass m is attached to a thin wire and whirled in a vertical circle. The wire is most likely to break when :",
    [
      "the wire is horizontal",
      "inclined at an angle of 60[[SUP:o]] from vertical",
      "the mass is at the lowest point",
      "the mass is at the highest point"
    ],
    3,
    "NEET 2019 · Circular Motion And Banking of Road",
    "Apply Newtons's 2nd law for equation of\nmotion\n\nT - mg cos $\\theta$ = $\\frac{m{v}^2}{R}$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_3089469fcde2.webp]]\n\nT will be maximum when\n$\\theta$ = 0°,\n\nWhen mass is at lowest point the chance of breaking is maximum."
  ],
  [
    "Which one of the following statements is\nincorrect?",
    [
      "Rolling friction is smaller than sliding\nfriction.",
      "Limiting value of static friction is directly\nproportional to normal reaction.",
      "Frictional force opposes the relative\nmotion.",
      "Coefficient of sliding friction has dimensions\nof length."
    ],
    4,
    "NEET 2018 · Friction Force",
    "We know,\n\nF = $\\mu$N\n\n$\\Rightarrow$ MLT[[SUP:–2]] = $\\mu$MLT[[SUP:–2]]\n\n$\\Rightarrow$ $\\mu$ = M[[SUP:0]]L[[SUP:0]]T[[SUP:0]]\n\n$\\therefore$ Coefficient of sliding friction has no\ndimension."
  ],
  [
    "A block of mass m is placed on a smooth inclined\nwedge ABC of inclination $\\theta$ as shown in the\nfigure. The wedge is given an acceleration ‘a’\ntowards the right. The relation between a and $\\theta$\nfor the block to remain stationary on the wedge\nis\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2018_q114_1.webp]]",
    [
      "$a=\\frac{g}{\\cos ec\\theta}$",
      "$a=\\frac{g}{\\sin\\theta}$",
      "$a=g\\cos\\theta$",
      "$a=g\\tan\\theta$"
    ],
    4,
    "NEET 2018 · Motion on An Inclined Plane",
    "[[IMG:/assets/pyq-diagrams/physics/diag_0b4a86032d02.webp]]\n\nAt equilibrium\n\nma cos $\\theta$ = mg sin $\\theta$\n\n$\\Rightarrow$ a = g tan $\\theta$"
  ],
  [
    "A body initially at rest\nand sliding along a\nfrictionless track from\na height h (as shown\nin the figure)\njust completes a vertical circle of diameter\nAB = D. The height h is equal to\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2018_q116_1.webp]]",
    [
      "D",
      "$\\frac{3}{2}D$",
      "$\\frac{7}{5}D$",
      "$\\frac{5}{4}D$"
    ],
    4,
    "NEET 2018 · Circular Motion And Banking of Road",
    "Since from the given figure, in order to complete\nthe vertical circle, velocity at the bottom of vertical\ncircle should be $\\sqrt{5gR}$.\n\nAs body is at rest initially, i.e., speed = 0.\n\nAt point A, speed = v.\n\nAs track is frictionless, so total mechanical energy\nwill remain constant.\n\n$\\therefore$ 0 + mgh = $\\frac{1}{2}m{v}^2$ + 0\n\n$\\Rightarrow$ h = $\\frac{{v}^2}{2g}$\n\nFor completing the vertical circle, v $\\ge$ $\\sqrt{5gR}$\n\n$\\therefore$ h = $\\frac{5gR}{2g}$ = $\\frac{5}{2}R$ = $\\frac{5}{4}D$"
  ],
  [
    "One end of string of length $l$ is connected to a particle of mass 'm' and the other end is connected to a small peg on a smooth horizontal table. If the particle moves in circle with speed '$\\upsilon$', the net force on the particle (directed towards centre) will be (T represents the tension in the string)",
    [
      "$T+\\frac{m{v}^2}{l}$",
      "$T-\\frac{m{v}^2}{l}$",
      "zero",
      "$T$"
    ],
    4,
    "NEET 2017 · Circular Motion And Banking of Road",
    "Centripetal force $(\\frac{m{v}^2}{l})$ is provided by\ntension so net force on the particle will be equal to tension T."
  ],
  [
    "Two blocks A and B of masses 3m and m respectively are connected by a massless and inextensible string. The whole system is suspended by a massless spring as shown in figure. The magnitudes of acceleration of A and B immediately after the string is cut, are respectively\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2017_q122_1.webp]]",
    [
      "$\\frac{g}{3},g$",
      "$g,g$",
      "$\\frac{g}{3},\\frac{g}{3}$",
      "$g,\\frac{g}{3}$"
    ],
    1,
    "NEET 2017 · Motion of Connected Bodies",
    "[[IMG:/assets/pyq-diagrams/physics/diag_594a7cb0770d.webp]]\n\nBefore cutting the string\n\nkx = T + 3 mg ...(i)\n\nT = mg ...(ii)\n\n$\\Rightarrow$ kx = 4mg\n\nAfter cutting the string T = 0\n\n${a}_{A}=\\frac{4mg-3mg}{3m}$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_dd32e01dfeaa.webp]]\n\n${a}_{A}=\\frac{g}{3}\\uparrow$ and ${a}_{B}=\\frac{mg}{m}=g\\downarrow$"
  ],
  [
    "A car is negotiating a curved road of radius R. The road is banked at an angle $\\theta$. The coefficient of friction between the tyres of the car and the road is $\\mu$[[SUB:s]]. The maximum safe velocity on this road is",
    [
      "$\\sqrt{\\frac{g}{R}\\frac{{\\mu}_{s}+\\tan\\theta}{1-{\\mu}_{s}\\tan\\theta}}$",
      "$\\sqrt{\\frac{g}{{R}^2}\\frac{{\\mu}_{s}+\\tan\\theta}{1-{\\mu}_{s}\\tan\\theta}}$",
      "$\\sqrt{g{R}^2\\frac{{\\mu}_{s}+\\tan\\theta}{1-{\\mu}_{s}\\tan\\theta}}$",
      "$\\sqrt{gR\\frac{{\\mu}_{s}+\\tan\\theta}{1-{\\mu}_{s}\\tan\\theta}}$"
    ],
    4,
    "NEET 2016 Phase 1 · Circular Motion And Banking of Road",
    "On a banked road,\n\n$\\frac{{V}_{\\max}^2}{Rg}=(\\frac{{\\mu}_{s}+\\tan\\theta}{1-{\\mu}_{s}\\tan\\theta})$\n\nMaximum safe velocity of a car on the banked\nroad\n\n${V}_{\\max}=\\sqrt{Rg[\\frac{{\\mu}_{s}+\\tan\\theta}{1-{\\mu}_{s}\\tan\\theta}]}$"
  ],
  [
    "Two stones of masses m and 2m are whirled in horizontal circles, the heavier one in a radius $\\frac{r}{2}$ and the lighter one in radius r. The tangential speed of lighter stone is n times that of the value of heavier stone when they exprience same centripetal forces. The value of n is",
    [
      "4",
      "1",
      "2",
      "3"
    ],
    3,
    "AIPMT 2015 · Circular Motion And Banking of Road",
    "According to question, two stones\nexperience same centripetal force  i.e. F[[SUB:C1]] = F[[SUB:C2]]\n\nor $\\frac{m{v}_1^2}{r}=\\frac{2m{v}_2^2}{(r/2)}\\Rightarrow{V}_1^2=4{V}_2^2$\n\nSo, V[[SUB:1]] = 2V[[SUB:2]] i.e., n = 2"
  ],
  [
    "A plank with a box on it at one end is gradually raised about the other end. As the angle of inclination with the horizontal reaches 30[[SUP:o]], the box starts to slip and slides 4.0 m down the plank in 4.0 s.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_7aff3ca98c92.webp]]\n\nThe coefficients of static and kinetic friction between the box and the plank will be, respectively",
    [
      "0.5 and 0.6",
      "0.4 and 0.3",
      "0.6 and 0.6",
      "0.6 and 0.5"
    ],
    4,
    "AIPMT 2015 · Friction Force",
    "Coefficient of static friction,\n\n${\\mu}_{s}=\\tan{30}^{\\circ}=\\frac{1}{\\sqrt{3}}=0.577\\cong 0.6$\n\n$S=ut+\\frac{1}{2}a{t}^2$\n\n$4=\\frac{1}{2}a{(4)}^2\\Rightarrow a=\\frac{1}{2}=0.5$\n\n[$\\because$ s = 4m and t = 4s given]\n\na = gsin$\\theta$ – ${\\mu}_{k}(g)\\cos\\theta$\n\n$\\Rightarrow{\\mu}_{k}=\\frac{0.9}{\\sqrt{3}}=0.5$"
  ],
  [
    "A block A of mass m[[SUB:1]] rests on a horizontal table. A light string connected to it passes over a frictionless pully at the edge of table and from its other end another block B of mass m[[SUB:2]] is suspended. The coefficient of kinetic friction between the block and the table is $\\mu$[[SUB:k]]. When the block A is sliding on the table, the tension in the string is",
    [
      "$\\frac{{m}_1{m}_2(1+{\\mu}_{k})g}{({m}_1+{m}_2)}$",
      "$\\frac{{m}_1{m}_2(1-{\\mu}_{k})g}{({m}_1+{m}_2)}$",
      "$\\frac{({m}_2+{\\mu}_{k}{m}_1)g}{({m}_1+{m}_2)}$",
      "$\\frac{({m}_2-{\\mu}_{k}{m}_1)g}{({m}_1+{m}_2)}$"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Motion of Connected Bodies",
    "For the motion of both the blocks\n\nm[[SUB:1]]a = T – ${\\mu}_{k}$m[[SUB:1]]g\n\nm[[SUB:2]]g – T = m[[SUB:2]]a\n\n[[IMG:/assets/pyq-diagrams/physics/diag_78246a059358.webp]]\n\n$a=\\frac{{m}_2g-{\\mu}_{k}{m}_1g}{{m}_1+{m}_2}$\n\n${m}_2g-T=({m}_2)(\\frac{{m}_2g-{\\mu}_{k}{m}_1g}{{m}_1+{m}_2})$\n\nsolving we get tension in the string\n\n$T=\\frac{{m}_1{m}_2(1+{\\mu}_{k})g}{{m}_1+{m}_2}$"
  ],
  [
    "Three blocks A, B and C, of masses 4 kg, 2 kg and 1 kg respectively, are in contact on a frictionless surface, as shown. If a force of 14 N is applied on the 4 kg block, then the contact force between A and B is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2015-cancelled-paper_q118_1.webp]]",
    [
      "8 N",
      "18 N",
      "2 N",
      "6 N"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Motion of Connected Bodies",
    "[[IMG:/assets/pyq-diagrams/physics/diag_5b01c5b095fb.webp]]\n\nHere, M[[SUB:A]] = 4 kg, M[[SUB:B]] = 2 kg, M[[SUB:C]] = 1 kg, F = 14 N\n\nNet mass, M = M[[SUB:A]] + M[[SUB:B]] + M[[SUB:C]] = 4 + 2 + 1 = 7 kg\n\nLet a be the acceleration of the system.\n\nUsing Newton’s second law of motion,\n\nF = Ma\n\n14 = 7a    $\\therefore$ a = 2 ms[[SUP:–2]]\n\nLet F' be the force applied on block A by block B\ni.e. the contact force between A and B. Free body\ndiagram for block A\n\nAgain using Newton’s second law of motion,\n\nF – F' = 4a\n\n14 – F' = 4 × 2 $\\Rightarrow$ 14 – 8 = F' $\\therefore$ F' = 6 N"
  ],
  [
    "A balloon with mass m is descending down with an acceleration a (where a < g). How much mass should be removed from it so that it starts moving up with an acceleration a ?",
    [
      "$\\frac{2ma}{g+a}$",
      "$\\frac{2ma}{g-a}$",
      "$\\frac{ma}{g+a}$",
      "$\\frac{ma}{g-a}$"
    ],
    1,
    "AIPMT 2014 · Newtons Laws of Motion",
    "Let upthrust of air be F[[SUB:a]]then\n\nFor downward motion of balloon\n\nF[[SUB:a]] = mg – ma\n\nmg – Fa = ma\n\nFor upward motion\n\n${F}_{a}-(m-\\Delta m)g=(m-\\Delta m)a$\n\n$\\Rightarrow$ $\\Delta m=\\frac{2ma}{g+a}$"
  ],
  [
    "A system consists of three masses m[[SUB:1]], m[[SUB:2]] and m[[SUB:3]] connected by a string passing over a pulley P. The mass m[[SUB:1]] hangs freely and m[[SUB:2]] and m[[SUB:3]] are on a rough horizontal table (the coefficient of friction = $\\mu$). The pulley is frictionless and of negligible mass. The downward acceleration of mass m[[SUB:1]] is (Assume m[[SUB:1]] = m[[SUB:2]] = m[[SUB:3]] = m)\n\n[[IMG:/assets/pyq-diagrams/physics/diag_4b9a3a0004ad.webp]]",
    [
      "$\\frac{g(1-g\\mu)}{9}$",
      "$\\frac{2g\\mu}{3}$",
      "$\\frac{g(1-2\\mu)}{3}$",
      "$\\frac{g(1-2\\mu)}{2}$"
    ],
    3,
    "AIPMT 2014 · Motion of Connected Bodies",
    "Force of friction on mass m[[SUB:2]] = $\\mu$m[[SUB:2]]g\n\nForce of friction on mass m[[SUB:3]] = $\\mu$m[[SUB:3]]g\n\nLet a be common\nacceleration of the\nsystem.\n\n$\\therefore$ $a=\\frac{{m}_1g-\\mu{m}_2g-\\mu{m}_3g}{{m}_1+{m}_2+{m}_3}$\n\nHere, m[[SUB:1]] = m[[SUB:2]] = m[[SUB:3]] = m\n\n$\\therefore$ $a=\\frac{mg-\\mu mg-\\mu mg}{m+m+m}=\\frac{mg-2\\mu mg}{3m}=\\frac{g(1-2\\mu)}{3}$\n\nHence, the downward acceleration of mass m[[SUB:1]] is $\\frac{g(1-2\\mu)}{3}$"
  ],
  [
    "A car is moving in a circular horizontal track of radius 10 m with a constant speed of 10 m/s. A bob is suspended from the roof of the car by a light wire of length 1.0 m. The angle made by the wire with the vertical is",
    [
      "$\\frac{\\pi}{3}$",
      "$\\frac{\\pi}{6}$",
      "$\\frac{\\pi}{4}$",
      "0[[SUP:o]]"
    ],
    3,
    "NEET 2013 (Karnataka) · Circular Motion And Banking of Road",
    "Let $\\theta$ is the angle made by the wire with\nthe vertical.\n\n$\\therefore$ $\\tan\\theta=\\frac{{v}^2}{rg}$\n\nHere, v = 10 m/s, r = 10 m, g = 10 m/s[[SUP:2]]\n\n$\\therefore$ $\\tan\\theta=\\frac{{(10m/s)}^2}{10m(10m/{s}^2)}=1$\n\n$\\theta={\\tan}^{-1}(1)=\\frac{\\pi}{4}$"
  ],
  [
    "The upper half of an inclined plane of inclination $\\theta$ is perfectly smooth while lower half is rough. A block starting from rest at the top of the plane will again come to rest at the bottom, if the coefficient of friction between the block and lower half of the plane is given by",
    [
      "$\\mu$ = 2 tan$\\theta$",
      "$\\mu$ = tan$\\theta$",
      "$\\mu$ = $\\frac{1}{\\tan\\theta}$",
      "$\\mu=\\frac{2}{\\tan\\theta}$"
    ],
    1,
    "NEET 2013 · Motion on An Inclined Plane",
    "[[IMG:/assets/pyq-diagrams/physics/diag_6064cb6c7699.webp]]\n\nFor upper half of inclined plane\n\nv[[SUP:2]] = u[[SUP:2]] + 2a S/2 = 2 (g sin $\\theta$) S/2 = gS sin $\\theta$\n\nFor lower half of inclined plane\n\n0 = u[[SUP:2]] + 2 g (sin $\\theta$ – $\\mu$ cos $\\theta$) S/2\n\n$\\Rightarrow-gS\\sin\\theta=gS(\\sin\\theta-\\mu\\cos\\theta)$\n\n$\\Rightarrow 2\\sin\\theta=\\mu\\cos\\theta$\n\n$\\Rightarrow\\mu=\\frac{2\\sin\\theta}{\\cos\\theta}=2\\tan\\theta$"
  ],
  [
    "Three blocks with masses m, 2m and 3m are connected by strings, as shown in the figure. After an upward force F is applied on block m, the masses move upwards at constant speed v. What is the net force on the block of mass 2m ? (g is the acceleration due to gravity)\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2013_q121_1.webp]]",
    [
      "3mg",
      "6mg",
      "zero",
      "2mg"
    ],
    3,
    "NEET 2013 · Motion of Connected Bodies",
    "[[IMG:/assets/pyq-diagrams/physics/diag_1e0d1195e6f1.webp]]\n\nFrom figure\n\nF = 6 mg,\n\nAs speed is constant, acceleration a = 0\n\n$\\therefore$ 6 mg = 6ma = 0, F = 6 mg\n\n$\\therefore$ T = 5 mg , T' = 3 mg\n\nT'' = 0\nF[[SUB:net]] on block of mass 2 m\n\n= T – T' – 2 mg = 0\n\nALTERNATE :\n\n$\\because$ v = constant\nso, a = 0, Hence, F[[SUB:net]] = ma = 0"
  ],
  [
    "A stone is dropped from a height h. It hits the ground with a certain momentum P. If the same stone is dropped from a height 100% more than the previous height, the momentum when it hits the ground will change by",
    [
      "68%",
      "41%",
      "200%",
      "100%"
    ],
    2,
    "AIPMT 2012 Mains · Newtons Laws of Motion",
    "When a stone is dropped from a height h,\nit hits the ground with a momentum\n\n$P=m\\sqrt{2gh}$     ....(1)\n\nwhere m is the mass of the stone.\n\nWhen the same stone is dropped from a height 2h\n(i.e. 100% of initial), then its momentum with which\nit hits the ground becomes\n\n$P'=m\\sqrt{2g(2h)}=\\sqrt{2}P$     [Using (1)]     ...(2)\n\n% change in momentum = $\\frac{P'-P}{P}\\times 100\\%$\n\n$=\\frac{\\sqrt{2}P-P}{P}\\times 100\\%=41\\%$"
  ],
  [
    "A car of mass m is moving on a level circular track of radius R. If $\\mu$[[SUB:s]] represents the static friction between the road and tyres of the car, the maximum speed of the car in circular motion is given by",
    [
      "$\\sqrt{{\\mu}_{s}mRg}$",
      "$\\sqrt{\\frac{Rg}{{\\mu}_{s}}}$",
      "$\\sqrt{\\frac{mRg}{{\\mu}_{s}}}$",
      "$\\sqrt{{\\mu}_{s}Rg}$"
    ],
    4,
    "AIPMT 2012 Mains · Circular Motion And Banking of Road",
    "For smooth driving maximum speed of car\nv then\n\n$\\frac{m{v}^2}{R}={\\mu}_{s}mg$\n\n$v=\\sqrt{{\\mu}_{s}Rg}$"
  ],
  [
    "A car of mass 1000 kg negotiates a banked curve of radius 90 m on a frictionless road. If the banking angle is 45[[SUP:o]], the speed of the car is",
    [
      "20 m s[[SUP:$-$1]]",
      "30 m s[[SUP:$-$1]]",
      "5 m s[[SUP:$-$1]]",
      "10 m s[[SUP:$-$1]]"
    ],
    2,
    "AIPMT 2012 Prelims · Circular Motion And Banking of Road",
    "Here, m = 1000 kg, R = 90 m, $\\theta$ = 45°\n\nFor banking, $\\tan\\theta=\\frac{{v}^2}{Rg}$\n\n$\\Rightarrow v=\\sqrt{Rg\\tan\\theta}=\\sqrt{90\\times 10\\times\\tan{45}^{o}}=30m{s}^{-1}$"
  ],
  [
    "A conveyor belt is moving at a constant speed of 2 ms[[SUP:$-$1]]. A box is gently dropped on it. The coefficient of friction between them is $\\mu$ = 0.5. The distance that the box will move relativce to belt before coming to rest on it, taking g = 10 m s[[SUP:$-$2,]], is",
    [
      "0.4 m",
      "1.2 m",
      "0.6 m",
      "zero"
    ],
    1,
    "AIPMT 2011 Mains · Friction Force",
    "Force of friction, f = $\\mu$mg\n\n$\\therefore$ $a=\\frac{f}{m}=\\frac{\\mu mg}{m}=\\mu g$\n\n$=0.5\\times 10=5$ ms[[SUP:-2]]\n\nUsing v[[SUP:2]] – u[[SUP:2]] = 2aS\n\n0[[SUP:2]] – 2[[SUP:2]] = 2(–5) $\\times$ S\n\n$\\Rightarrow$ S = 0.4 m"
  ],
  [
    "A person of mass 60 kg is inside a lift of mass 940 kg and presses the button on control panel. The lift starts moving upwards with an acceleration 1.0 m/s[[SUP:2]]. If g = 10 ms[[SUP:$-$2]], the tension in the supporting cable is",
    [
      "8600 N",
      "9680 N",
      "11000 N",
      "1200 N"
    ],
    3,
    "AIPMT 2011 Prelims · Motion of Connected Bodies",
    "Here, Mass of a person, m = 60 kg\nMass of lift, M = 940 kg,\n\na = 1 m/s[[SUP:2]], g = 10 m/s[[SUP:2]]\n\nLet T be the tension in the supporting cable.\n\n$\\therefore$ T – (M + m)g = (M + m)a\n\n$\\Rightarrow$ T = (M + m)(a + g)= (940 + 60)(1 + 10) = 11000 N"
  ],
  [
    "A body of mass M hits normally a rigid wall with velocity V and bounces back with the same velocity. The impulse experienced by the body is",
    [
      "MV",
      "1.5 MV",
      "2MV",
      "zero"
    ],
    3,
    "AIPMT 2011 Prelims · Newtons Laws of Motion",
    "Impulse experienced by the body = change in momentum\n\n= MV – (–MV)\n\n= 2MV."
  ],
  [
    "A block of mass m is in contact with the cart C as shown in the figure.\n\nThe coefficient of static friction between the block and the cart is $\\mu$. The acceleration $\\alpha$ of the cart that will prevent the block from falling satisfies\n\n[[IMG:/assets/pyq-diagrams/physics/diag_0ed284509c4e.webp]]",
    [
      "$\\alpha>\\frac{mg}{\\mu}$",
      "$\\alpha>\\frac{g}{\\mu m}$",
      "$\\alpha\\ge\\frac{g}{\\mu}$",
      "$\\alpha<\\frac{g}{\\mu}$"
    ],
    3,
    "AIPMT 2010 Prelims · Friction Force",
    "Forces acting on the block are as shown in\nthe fig. Normal reaction N is provided by the\nforce ma due to acceleration $\\alpha$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_9331d68d0a9f.webp]]\n\n$\\therefore$ N = m$\\alpha$\n\nFor the block not to fall, frictional force, ${F}_{f}\\ge mg$\n\n$\\Rightarrow\\mu N\\ge mg$\n\n$\\Rightarrow\\mu m\\alpha\\ge mg$\n\n$\\Rightarrow\\alpha\\ge g/\\mu$"
  ],
  [
    "A gramophone record is revolving with an angular velocity $\\omega$. A coin is placed at a distance r from the centre of the record. The static coefficient of friction is $\\mu$. The coin will revolve with the record if",
    [
      "r = $\\mu$g$\\omega$[[SUP:2]]",
      "r < $\\frac{{\\omega}^2}{\\mu g}$",
      "$r\\le\\frac{\\mu g}{{\\omega}^2}$",
      "$r\\ge\\frac{\\mu g}{{\\omega}^2}$"
    ],
    3,
    "AIPMT 2010 Prelims · Circular Motion And Banking of Road",
    "The coin will revolve with the record, if\nForce of friction $\\ge$ Centrifugal force\n\n$\\mu mg\\ge mr{\\omega}^2$\n\n$\\Rightarrow r\\le\\frac{\\mu g}{{\\omega}^2}$"
  ],
  [
    "The mass of a lift is 2000 kg. When the tension in the supporting cable is 28000 N, then its acceleration is :",
    [
      "4 m s[[SUP:$-$2]] upwards",
      "4 m s[[SUP:$-$2]] downwards",
      "14 m s[[SUP:$-$2]] upwards",
      "30 m s[[SUP:$-$2]] downwards"
    ],
    1,
    "AIPMT 2009 · Newtons Laws of Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_1dfa1a4ab874.webp]]\n\nF – Mg = Ma\n\n8000 = 2000a\n\n$\\therefore$ Acceleration is 4 ms[[SUP:–2]]\nupwards."
  ],
  [
    "A body, under the action of a force $\\overrightarrow{F}=6\\hat{i}-8\\hat{j}+10\\hat{k},$ acquires an accelerations of 1 m/s[[SUP:2]]. The mass of this body must be",
    [
      "10 kg",
      "20 kg",
      "10$\\sqrt{2}$ kg",
      "2$\\sqrt{10}$ kg"
    ],
    3,
    "AIPMT 2009 · Newtons Laws of Motion",
    "$\\overrightarrow{F}=6\\hat{i}-8\\hat{j}+10\\hat{k}$\n\n$|\\overrightarrow{F}|=\\sqrt{36+64+100}$\n\n$=\\sqrt{200}N=10\\sqrt{2}N$\n\nAcceleration, a = 1 m s[[SUP:–2]]\n\n$\\therefore$ $Mass,M=\\frac{10\\sqrt{2}}{1}=10\\sqrt{2}kg$"
  ],
  [
    "A roller coaster is designed such that riders experience ''weightlessness'' as they go round the top of a hill whose radius of curvature is 20 m. The speed of the car at the top of the hill is between",
    [
      "16 m/s and 17 m/s",
      "13 m/s and 14 m/s",
      "14 m/s and 15 m/s",
      "15 m/s and 16 m/s"
    ],
    3,
    "AIPMT 2008 · Circular Motion And Banking of Road",
    "For the riders to experience weightlessness\nat the top of the hill, the weight of the rider must\nbe balanced by the centripetal force.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_83b3a5455acf.webp]]\n\ni.e., $mg=\\frac{m{v}^2}{R}$\n\n$\\Rightarrow v=\\sqrt{gR}=\\sqrt{10\\times 20}=14.1m{s}^{-1}$\n\nHence, the speed of the car should be between 14 ms[[SUP:–1]] and 15 ms[[SUP:–1]]."
  ],
  [
    "Sand is being dropped on a conveyer belt at the rate of M kg/s. The force necessary to keep the belt moving with a constant velocity of $\\upsilon$ m/s will be :",
    [
      "$\\frac{Mv}{2}$ newton",
      "zero",
      "M$v$ newton",
      "2 M$v$ newton"
    ],
    3,
    "AIPMT 2008 · Motion of Connected Bodies",
    "$F=\\frac{d}{dt}(Mv)=v\\frac{dM}{dt}+M\\frac{dv}{dt}$\n\nAs v is a constant,\n\n$F=v\\frac{dM}{dt}$\n\nBut $\\frac{dM}{dt}=Mkg/s$\n\n$\\therefore$ To keep the conveyer belt moving at v m/s,\nforce needed = vM newton."
  ],
  [
    "Three forces acting on a body are shown in the figure. To have the resultant force only along the y-direction, the magnitude of the minimum additional force needed is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2008_q134_1.webp]]",
    [
      "$\\frac{\\sqrt{3}}{4}N$",
      "$\\sqrt{3}$ N",
      "0.5 N",
      "1.5 N"
    ],
    3,
    "AIPMT 2008 · Newtons Laws of Motion",
    "The components of 1N and 2N forces\nalong + x axis = 1 cos 60° + 2 sin 30°\n\n$=1\\times\\frac{1}{2}+2\\times\\frac{1}{2}=\\frac{1}{2}+1=\\frac{3}{2}=1.5N$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_00ef65e03ccb.webp]]\n\nThe component of 4 N force along – x-axis\n\n$=4\\sin{30}^{o}=4\\times\\frac{1}{2}=2N$\n\nTherefore, if a force of 0.5N is applied along + x-axis,\nthe resultant force along x-axis will become\nzero and the resultant force will be obtained only\nalong y-axis."
  ],
  [
    "A block B is pushed momentarily along a horizontaly surface with an initial velocity V. If  $\\mu$  is the coefficient of sliding friction between B and the surface, block B will come to rest after a time\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2007_q133_1.webp]]",
    [
      "g$\\mu$/V",
      "g/V",
      "V/g",
      "V/(g$\\mu$)."
    ],
    4,
    "AIPMT 2007 · Friction Force",
    "Given u = V, final velocity = 0.\n\nUsing v = u + at\n\n$\\therefore$ $0=V-at$\n\n$\\Rightarrow$ $-a=\\frac{0-V}{t}=-\\frac{V}{t}$\n\nf = $\\mu$R = $\\mu$mg (f is the force of friction)\n\n$\\therefore$ Retardation, a = $\\mu g$\n\nSo, $t=\\frac{V}{a}=\\frac{V}{\\mu g}$"
  ],
  [
    "A block of mass m is placed on a smooth wedge of inclination $\\theta$. The whole system is accelerated horizontally so that the block does not slip on the wedge. The force exerted by the wedge on the block will be (g is acceleration due to gravity)",
    [
      "mg cos$\\theta$",
      "mg sin$\\theta$",
      "mg",
      "mg/cos $\\theta$"
    ],
    4,
    "AIPMT 2004 · Motion on An Inclined Plane",
    "[[IMG:/assets/pyq-diagrams/physics/diag_9a9b91fec622.webp]]\n\nThe wedge is given an acceleration to the\nleft.\n\n$\\therefore$ The block has a\npseudo acceleration to\nthe right, pressing\nagainst the wedge\nbecause of which the\nblock is not moving.\n\n$\\therefore$ mgsin$\\theta$ = macos$\\theta$\n\nor $a=\\frac{g\\sin\\theta}{\\cos\\theta}$\n\nTotal reaction of the wedge on the block is\nN = mgcos$\\theta$ + masin$\\theta$.\n\n$\\Rightarrow N=mg\\cos\\theta+\\frac{mg\\sin\\theta\\sin\\theta}{\\cos\\theta}$\n\n$\\Rightarrow N=\\frac{mg({\\cos}^2\\theta+{\\sin}^2\\theta)}{\\cos\\theta}=\\frac{mg}{\\cos\\theta}$"
  ],
  [
    "The coefficient of static friction, $\\mu$[[SUB:s]], between block A of mass 2 kg and the table as shown in the figure is 0.2. What would be the maximum mass value of block B so that the two blocks do not move? The string and the pulley are assumed to be smooth and massless. (g = 10 m/s[[SUP:2]])\n\n[[IMG:/assets/pyq-diagrams/physics/diag_c85040a28711.webp]]",
    [
      "2.0 kg",
      "4.0 kg",
      "0.2 kg",
      "0.4 kg"
    ],
    4,
    "AIPMT 2004 · Equilibrium of A Particle",
    "[[IMG:/assets/pyq-diagrams/physics/diag_6d1b11d54b71.webp]]\n\nFree body diagram of two masses is\n\n[[IMG:/assets/pyq-diagrams/physics/diag_b8f9d79028c6.webp]]\n\nWe get equations\n\n$T+ma={f}_{\\mu}$ or $T=\\mu{N}_{A}(fora=0)$\n\nand T = ma + mg or T = m[[SUB:B]]g (for a = 0)\n\n$\\therefore$ $\\mu{N}_{A}={m}_{B}g$\n\n$\\Rightarrow{m}_{B}=\\mu{m}_{A}=0.2\\times 2=0.4kg$"
  ],
  [
    "A man weight 80 kg. He stands on a weighting scale in a lift which is moving upwards with a uniform acceleration of 5 m/s[[SUP:2]]. What would be the reading on the scale ? (g = 10 m/s[[SUP:2]])",
    [
      "zero",
      "400 N",
      "800 N",
      "1200 N"
    ],
    4,
    "AIPMT 2003 · Newtons Laws of Motion",
    "Reading of the scale = Apparent wt. of the man = m(g + a)\n\n= 80 (10 + 5) = 1200 N"
  ],
  [
    "A monkey of mass 20 kg is holding a vertical rope. The rope will not break when a mass of 25 kg is suspended from it but will break if the mass exceeds 25 kg. What is the maximum acceleration with which the monkey can climb up along the rope ? (g = 10 m/s[[SUP:2]])",
    [
      "5 m/s[[SUP:2]]",
      "10 m/s[[SUP:2]]",
      "25 m/s[[SUP:2]]",
      "2.5 m/s[[SUP:2]]"
    ],
    4,
    "AIPMT 2003 · Newtons Laws of Motion",
    "T = Tension caused in string by monkey\n\n= m (g + a)\n\n$T\\le 25\\times 10\\Rightarrow 20(10+a)\\le 250$\n\n$\\Rightarrow 10+a\\le 12.5$\n\n$\\Rightarrow a\\le 2.5$"
  ],
  [
    "An object of mass 3 kg is at rest. Now a force of $\\overrightarrow{F}$ = 6t[[SUP:2]] $\\hat{i}$ + 4t $\\hat{j}$ is applied on the object then velocity of object at t = 3 sec. is",
    [
      "18$\\hat{i}$ + 3$\\hat{j}$",
      "18$\\hat{i}$ + 6$\\hat{j}$",
      "3$\\hat{i}$ + 18$\\hat{j}$",
      "18$\\hat{i}$ + 4$\\hat{j}$"
    ],
    2,
    "AIPMT 2002 · Newtons Laws of Motion",
    "Mass (m) = 3 kg, force (F) = $6{t}^2\\hat{i}+4t\\hat{j}$\n\n$\\therefore$ acceleration\n\n$a=F/m=\\frac{6{t}^2\\hat{i}+4t\\hat{j}}{3}=2{t}^2\\hat{i}+\\frac{4}{3}t\\hat{j}$\n\nNow, $a=\\frac{dv}{dt}=2{t}^2\\hat{i}+\\frac{4}{3}t\\hat{j}$\n\n$dv=(2{t}^2\\hat{i}+\\frac{4}{3}t\\hat{j})dt$\n\n$\\therefore v={\\int}_0^3(2{t}^2\\hat{i}+\\frac{4}{3}t\\hat{j})dt$\n\n= ${\\frac{2}{3}{t}^3\\hat{i}+\\frac{4}{6}{t}^2\\hat{j}|}_0^3=18\\hat{i}+6\\hat{j}$"
  ],
  [
    "A lift of mass 1000 kg which is moving with acceleration of 1 m/s[[SUP:2]] in upward direction, then the tension developed in string which is connected to lift is",
    [
      "9800 N",
      "10,800 N",
      "11,000 N",
      "10,000 N."
    ],
    2,
    "AIPMT 2002 · Newtons Laws of Motion",
    "For a lift which is moving in upward direction\nwith an acceleration a, the tension T developed in\nthe string connected to the lift is given by\n\nT = m (g + a).\n\nHere m = 1000 kg, a = 1 m/s[[SUP:2]], g = 9.8 m/s[[SUP:2]]\n\n$\\therefore$ T = 1000(9.8 + 1) = 10,800 N."
  ],
  [
    "A block of mass 10 kg placed on rough horizontal surface having coefficient of friction $\\mu$ = 0.5, if a horizontal force of 100 N acting on it then acceleration of the block will be",
    [
      "10 m/s[[SUP:2]]",
      "5 m/s[[SUP:2]]",
      "15 m/s[[SUP:2]]",
      "0.5 m/s[[SUP:2]]."
    ],
    2,
    "AIPMT 2002 · Friction Force",
    "[[IMG:/assets/pyq-diagrams/physics/diag_58b6a43f2695.webp]]\n\nm = 10 kg, R = mg\n\n$\\therefore$ Frictional force = f[[SUB:k]]\n\n= ${\\mu}_{k}R={\\mu}_{k}mg$\n\n= 0.5 × 10 × 10\n\n= 50 N [g = 10 m/sec[[SUP:2]]]\n\n$\\therefore$ Net force acting on the body = F = P – f[[SUB:k]]\n\n= 100 – 50 = 50 N.\n\n$\\therefore$ Acceleration of the block = a = F/m\n\n= 50/10 = 5 m/sec[[SUP:2]]\n."
  ],
  [
    "250 N force is required to raise 75 kg mass from a pulley. If rope is pulled 12 m then the load is lifted to 3 m. the efficiency of pulley system will be",
    [
      "25%",
      "33.3%",
      "75%",
      "90%"
    ],
    3,
    "AIPMT 2001 · Motion of Connected Bodies",
    "Load W = Mg = 75 × 10 = 750 N\n\nEffort (P) = 250 N\n\n$\\therefore$ Mechanical advantage\n\n$=\\frac{load}{effort}=\\frac{W}{P}=\\frac{750}{250}=3$\n\nVelocity ratio\n\n$=\\frac{distancetravelledbyeffort}{distancetravelledbyload}=4$\n\nEfficiency $(\\eta)=\\frac{Mechanicaladvantage}{Velocityratio}$\n\n$=(3/4)\\times 100=75\\%$"
  ],
  [
    "On the horizontal surface of a truck a block of mass 1 kg is placed ($\\mu$ = 0.6) and truck is moving with acceleration 5 m/sec[[SUP:2]] then the frictional force on the block will be",
    [
      "5 N",
      "6 N",
      "5.88 N",
      "8 N"
    ],
    1,
    "AIPMT 2001 · Friction Force",
    "Maximum friction force = $\\mu$mg\n\n= .6 × 1 × 9.8 = 5.88 N\n\nBut here required friction force\n\n= ma = 1 × 5 = 5 N"
  ],
  [
    "A cricketer catches a ball of mass 150 gm in 0.1 sec moving with speed 20 m/s, then he experiences force of",
    [
      "300 N",
      "30 N",
      "3 N",
      "0.3 N."
    ],
    2,
    "AIPMT 2001 · Newtons Laws of Motion",
    "Net force experienced = $\\frac{Total\\mathrm{Impulse}}{Timetaken}$\n\n$=\\frac{m\\Delta v}{t}=0.15\\times\\frac{20}{0.1}=30N$"
  ],
  [
    "A 1 kg stationary bomb is exploded in three parts having mass 1 : 1 : 3 respectively. Parts having same mass move in perpendicular direction with velocity 30 m/s, then the velocity of bigger part will be",
    [
      "$10\\sqrt{2}$ m/sec",
      "$\\frac{10}{\\sqrt{2}}$ m/sec",
      "$15\\sqrt{2}$ m/sec",
      "$\\frac{15}{\\sqrt{2}}$ m/sec"
    ],
    1,
    "AIPMT 2001 · Newtons Laws of Motion",
    "Apply conservation of linear momentum.\nTotal momentum before explosion\n= total momentum after explosion\n\n$0=\\frac{m}{5}{v}_1\\hat{i}+\\frac{m}{5}{v}_2\\hat{j}+\\frac{3m}{5}{\\overrightarrow{v}}_3$\n\n$\\frac{3m}{5}{\\overrightarrow{v}}_3=-\\frac{m}{5}[{v}_1\\hat{i}+{v}_2\\hat{j}]$\n\n${\\overrightarrow{v}}_3=\\frac{-{v}_1}{3}\\hat{i}-\\frac{{v}_2}{3}\\hat{j}$\n\n$\\therefore$ ${v}_1={v}_2=30$ m/sec\n\n${\\overrightarrow{v}}_3=-10\\hat{i}-10\\hat{j};{v}_3=10\\sqrt{2}$ m/sec"
  ],
  [
    "A body of mass 3 kg hits a wall at an angle of 60[[SUP:o]] and returns at the same angle. The impact time was 0.2 sec. The force exerted on the wall\n\n[[IMG:/assets/pyq-diagrams/physics/diag_d27aa57f28b4.webp]]",
    [
      "150$\\sqrt{3}$ N",
      "50$\\sqrt{3}$ N",
      "100 N",
      "75$\\sqrt{3}$ N."
    ],
    1,
    "AIPMT 2000 · Newtons Laws of Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_addc03dd826b.webp]]\n\nChange in momentum = 2 × 3 × 10 × sin60°\n\n= $60\\times\\frac{\\sqrt{3}}{2}$\n\nForce = Change in momentum/Impact time\n\n$=\\frac{30\\sqrt{3}}{0.2}=150\\sqrt{3}N$"
  ],
  [
    "Two masses as shown in the figure are suspended from a massless pulley. The acceleration of the system when masses are left free is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2000_q141_1.webp]]",
    [
      "$\\frac{2g}{3}$",
      "$\\frac{g}{3}$",
      "$\\frac{g}{9}$",
      "$\\frac{g}{7}$."
    ],
    2,
    "AIPMT 2000 · Motion of Connected Bodies",
    "[[IMG:/assets/pyq-diagrams/physics/diag_acdd74bbd2d2.webp]]\n\nLet T be the tension in the string.\n\n$\\therefore$ 10g – T = 10a     ....(i)\n\nT – 5g = 5a             ....(ii)\n\nAdding (i) and (ii),\n\n$5g=15a\\Rightarrow a=\\frac{g}{3}m/{s}^2$"
  ],
  [
    "As shown in the figure at point O a mass is performing vertical circular motion. The average velocity of the particle is increased, then at which point will the string break\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2000_q145_1.webp]]",
    [
      "A",
      "B",
      "C",
      "D"
    ],
    2,
    "AIPMT 2000 · Circular Motion And Banking of Road",
    "When a sphere is rotating in a vertical circle, it exerts the maximum outward pull when it is at the lowest point B.\n\nTherefore, tension at B is maximum = $\\frac{m{v}^2}{R}$\n\nSo, the string breaks at point B."
  ],
  [
    "A $500\\ \\mathrm{kg}$ car takes a round turn of radius $50\\ \\mathrm{m}$ with a velocity of $36\\ \\mathrm{km}/\\mathrm{h}$. The centripetal force is",
    [
      "$250\\ \\mathrm{N}$",
      "$750\\ \\mathrm{N}$",
      "$1000\\ \\mathrm{N}$",
      "$1200\\ \\mathrm{N}$"
    ],
    3,
    "AIPMT 1999 · Circular Motion And Banking of Road",
    "Given: $m=500\\ \\mathrm{kg}$, $r=50\\ \\mathrm{m}$, $v=36\\ \\mathrm{km}/\\mathrm{h}=10\\ \\mathrm{m}/\\mathrm{s}$.\n\n$F=\\frac{m{v}^2}{r}=\\frac{500\\times{10}^2}{50}=1000\\ \\mathrm{N}$"
  ],
  [
    "The force on a rocket moving with a velocity $300\\ \\mathrm{m}/\\mathrm{s}$ is $210\\ \\mathrm{N}$. The rate of consumption of fuel of rocket is",
    [
      "$0.7\\ \\mathrm{kg}/\\mathrm{s}$",
      "$1.4\\ \\mathrm{kg}/\\mathrm{s}$",
      "$0.07\\ \\mathrm{kg}/\\mathrm{s}$",
      "$10.7\\ \\mathrm{kg}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1999 · Newtons Laws of Motion",
    "Thrust on a rocket $F=u\\frac{dm}{dt}$, where $u$ is the speed of the ejected gases relative to the rocket (here $300\\ \\mathrm{m}/\\mathrm{s}$).\n\n$\\frac{dm}{dt}=\\frac{F}{u}=\\frac{210}{300}=0.7\\ \\mathrm{kg}/\\mathrm{s}$"
  ],
  [
    "A mass of $1\\ \\mathrm{kg}$ is suspended by a thread. It is\n\n(i) lifted up with an acceleration $4.9\\ \\mathrm{m}/{\\mathrm{s}}^2$,\n\n(ii) lowered with an acceleration $4.9\\ \\mathrm{m}/{\\mathrm{s}}^2$.\n\nThe ratio of the tensions is",
    [
      "$3:1$",
      "$1:3$",
      "$1:2$",
      "$2:1$"
    ],
    1,
    "AIPMT 1998 · Newtons Laws of Motion",
    "Given: $m=1\\ \\mathrm{kg}$, $a=4.9\\ \\mathrm{m}/{\\mathrm{s}}^2$, $g=9.8\\ \\mathrm{m}/{\\mathrm{s}}^2$.\n\nMoving up with acceleration: ${T}_1-mg=ma\\Rightarrow{T}_1=m(g+a)=1\\times 14.7=14.7\\ \\mathrm{N}$.\n\nMoving down with acceleration: $mg-{T}_2=ma\\Rightarrow{T}_2=m(g-a)=1\\times 4.9=4.9\\ \\mathrm{N}$.\n\n${T}_1:{T}_2=14.7:4.9=3:1$"
  ],
  [
    "A $5000\\ \\mathrm{kg}$ rocket is set for vertical firing. The exhaust speed is $800\\ \\mathrm{m}{\\mathrm{s}}^{-1}$. To give an initial upward acceleration of $20\\ \\mathrm{m}/{\\mathrm{s}}^2$, the amount of gas ejected per second to supply the needed thrust will be ($g=10\\ \\mathrm{m}{\\mathrm{s}}^{-2}$)",
    [
      "$127.5\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$",
      "$187.5\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$",
      "$185.5\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$",
      "$137.5\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$"
    ],
    2,
    "AIPMT 1998 · Newtons Laws of Motion",
    "Given: $M=5000\\ \\mathrm{kg}$, $u=800\\ \\mathrm{m}{\\mathrm{s}}^{-1}$, $a=20\\ \\mathrm{m}/{\\mathrm{s}}^2$, $g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$.\n\nThrust $F=u\\frac{dm}{dt}$; for upward acceleration, $F-Mg=Ma\\Rightarrow F=M(g+a)$.\n\n$\\frac{dm}{dt}=\\frac{M(g+a)}{u}=\\frac{5000\\times 30}{800}=187.5\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$"
  ],
  [
    "A ball of mass $0.25\\ \\mathrm{kg}$ attached to the end of a string of length $1.96\\ \\mathrm{m}$ is moving in a horizontal circle. The string will break if the tension is more than $25\\ \\mathrm{N}$. What is the maximum speed with which the ball can be moved?",
    [
      "$14\\ \\mathrm{m}/\\mathrm{s}$",
      "$3\\ \\mathrm{m}/\\mathrm{s}$",
      "$3.92\\ \\mathrm{m}/\\mathrm{s}$",
      "$5\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1998 · Circular Motion And Banking of Road",
    "In the horizontal circle the tension provides the centripetal force: $T=\\frac{m{v}^2}{l}$.\n\n${v}_{\\max}=\\sqrt{\\frac{{T}_{\\max}l}{m}}=\\sqrt{\\frac{25\\times 1.96}{0.25}}=\\sqrt{196}$\n\n${v}_{\\max}=14\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "A force of $6\\ \\mathrm{N}$ acts on a body at rest and of mass $1\\ \\mathrm{kg}$. During this time, the body attains a velocity of $30\\ \\mathrm{m}/\\mathrm{s}$. The time for which the force acts on the body is",
    [
      "7 seconds",
      "5 seconds",
      "10 seconds",
      "8 seconds"
    ],
    2,
    "AIPMT 1997 · Newtons Laws of Motion",
    "Acceleration $a=\\frac{F}{m}=\\frac{6}{1}=6\\ \\mathrm{m}{\\mathrm{s}}^{-2}$.\n\nFrom $v=u+at$: $30=0+6t$.\n\n$t=5\\ \\mathrm{s}$."
  ],
  [
    "A $10\\ \\mathrm{N}$ force is applied on a body produce in it an acceleration of $1\\ \\mathrm{m}/{\\mathrm{s}}^2$. The mass of the body is",
    [
      "$15\\ \\mathrm{kg}$",
      "$20\\ \\mathrm{kg}$",
      "$10\\ \\mathrm{kg}$",
      "$5\\ \\mathrm{kg}$"
    ],
    3,
    "AIPMT 1996 · Newtons Laws of Motion",
    "Newton's second law: $F=ma$.\n\n$m=\\frac{F}{a}=\\frac{10}{1}=10\\ \\mathrm{kg}$."
  ],
  [
    "A force vector applied on a mass is represented as $\\vec{F}=6\\hat{i}-8\\hat{j}+10\\hat{k}$ and accelerates with $1\\ \\mathrm{m}/{\\mathrm{s}}^2$. What will be the mass of the body?",
    [
      "$10\\ \\mathrm{kg}$",
      "$20\\ \\mathrm{kg}$",
      "$10\\sqrt{2}\\ \\mathrm{kg}$",
      "$2\\sqrt{10}\\ \\mathrm{kg}$"
    ],
    3,
    "AIPMT 1996 · Newtons Laws of Motion",
    "Magnitude of the force (in N): $|\\vec{F}|=\\sqrt{{6}^2+(-8{)}^2+{10}^2}=\\sqrt{200}=10\\sqrt{2}$.\n\n$m=\\frac{|\\vec{F}|}{a}=\\frac{10\\sqrt{2}}{1}=10\\sqrt{2}\\ \\mathrm{kg}$."
  ],
  [
    "A man fires a bullet of mass $200\\ \\mathrm{gm}$ at a speed of $5\\ \\mathrm{m}/\\mathrm{s}$. The gun is of one kg mass. By what velocity the gun rebounds backward?",
    [
      "$1\\ \\mathrm{m}/\\mathrm{s}$",
      "$0.01\\ \\mathrm{m}/\\mathrm{s}$",
      "$0.1\\ \\mathrm{m}/\\mathrm{s}$",
      "$10\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    1,
    "AIPMT 1996 · Newtons Laws of Motion",
    "Gun and bullet are initially at rest, so the total momentum stays zero.\n\n${m}_{b}{v}_{b}={m}_{g}{v}_{g}\\Rightarrow 0.2\\times 5=1\\times{v}_{g}$.\n\n${v}_{g}=1\\ \\mathrm{m}/\\mathrm{s}$, opposite to the bullet."
  ],
  [
    "In a rocket, fuel burns at the rate of $1\\ \\mathrm{kg}/\\mathrm{s}$. This fuel is ejected from the rocket with a velocity of $60\\ \\mathrm{km}/\\mathrm{s}$. This exerts a force on the rocket equal to",
    [
      "$6000\\ \\mathrm{N}$",
      "$60000\\ \\mathrm{N}$",
      "$60\\ \\mathrm{N}$",
      "$600\\ \\mathrm{N}$"
    ],
    2,
    "AIPMT 1994 · Newtons Laws of Motion",
    "Thrust on the rocket: $F=u\\frac{dm}{dt}$.\n\n$u=60\\ \\mathrm{km}/\\mathrm{s}=6\\times{10}^4\\ \\mathrm{m}/\\mathrm{s}$ and $\\frac{dm}{dt}=1\\ \\mathrm{kg}/\\mathrm{s}$.\n\n$F=6\\times{10}^4\\times 1=60000\\ \\mathrm{N}$."
  ],
  [
    "A satellite in force free space sweeps stationary interplanetary dust at a rate of $dM/dt=\\alpha v$, where $M$ is mass and $v$ is the speed of satellite and $\\alpha$ is a constant. The acceleration of satellite is",
    [
      "$\\frac{-\\alpha{v}^2}{2M}$",
      "$-\\alpha{v}^2$",
      "$\\frac{-2\\alpha{v}^2}{M}$",
      "$\\frac{-\\alpha{v}^2}{M}$"
    ],
    4,
    "AIPMT 1994 · Newtons Laws of Motion",
    "No external force acts and the dust is initially at rest, so the momentum $Mv$ of the satellite together with the dust it has collected stays constant.\n\n$\\frac{d(Mv)}{dt}=M\\frac{dv}{dt}+v\\frac{dM}{dt}=0$.\n\n$M\\frac{dv}{dt}=-v(\\alpha v)=-\\alpha{v}^2$.\n\nAcceleration $a=\\frac{dv}{dt}=-\\frac{\\alpha{v}^2}{M}$ (a retardation)."
  ],
  [
    "A block has been placed on a inclined plane with the slope angle $\\theta$, block slides down the plane at constant speed. The coefficient of kinetic friction is equal to",
    [
      "$\\sin\\theta$",
      "$\\cos\\theta$",
      "$g$",
      "$\\tan\\theta$"
    ],
    4,
    "AIPMT 1993 · Friction Force",
    "Constant speed means the net force along the incline is zero.\n\n$mg\\sin\\theta={\\mu}_{k}N={\\mu}_{k}mg\\cos\\theta$.\n\n${\\mu}_{k}=\\tan\\theta$."
  ],
  [
    "A monkey is decending from the branch of a tree with constant acceleration. If the breaking strength is 75% of the weight of the monkey, the minimum acceleration with which monkey can slide down without branch is",
    [
      "$g$",
      "$\\frac{3g}{4}$",
      "$\\frac{g}{4}$",
      "$\\frac{g}{2}$"
    ],
    3,
    "AIPMT 1993 · Newtons Laws of Motion",
    "While the monkey slides down with acceleration $a$, the pull on the branch is $T=m(g-a)$.\n\nThe branch does not break if $m(g-a)\\le\\frac{3}{4}mg$.\n\n$a\\ge\\frac{g}{4}$, so the minimum acceleration is $\\frac{g}{4}$."
  ],
  [
    "Consider a car moving along a straight horizontal road with a speed of $72\\ \\mathrm{km}/\\mathrm{h}$. If the coefficient of static friction between the tyres and the road is 0.5, the shortest distance in which the car can be stopped is (taking $g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$)",
    [
      "$30\\ \\mathrm{m}$",
      "$40\\ \\mathrm{m}$",
      "$72\\ \\mathrm{m}$",
      "$20\\ \\mathrm{m}$"
    ],
    2,
    "AIPMT 1992 · Friction Force",
    "$u=72\\ \\mathrm{km}/\\mathrm{h}=20\\ \\mathrm{m}/\\mathrm{s}$.\n\nMaximum retardation by friction: $a=\\mu g=0.5\\times 10=5\\ \\mathrm{m}/{\\mathrm{s}}^2$.\n\n$s=\\frac{{u}^2}{2a}=\\frac{400}{10}=40\\ \\mathrm{m}$."
  ],
  [
    "Physical independence of force is a consequence of",
    [
      "third law of motion",
      "second law of motion",
      "first law of motion",
      "all of these laws"
    ],
    3,
    "AIPMT 1991 · Newtons Laws of Motion",
    "By the first law, a body keeps its state of rest or of uniform motion in a direction unless a force acts in that direction.\n\nSo a force acting in one direction does not change the motion in a perpendicular direction; each force acts independently of the others.\n\nExample: the horizontal velocity of a projectile stays constant although gravity acts vertically on it."
  ],
  [
    "A heavy uniform chain lies on horizontal table top. If the coefficient of friction between the chain and the table surface is 0.25, then the maximum fraction of the length of the chain that can hang over one edge of the table is",
    [
      "20%",
      "25%",
      "35%",
      "15%"
    ],
    1,
    "AIPMT 1991 · Friction Force",
    "Let a fraction $f$ of the chain (mass $M$) hang over the edge; its weight is $fMg$.\n\nMaximum friction on the part lying on the table: $\\mu(1-f)Mg$.\n\nJust before slipping: $fMg=\\mu(1-f)Mg\\Rightarrow f=\\frac{\\mu}{1+\\mu}$.\n\n$f=\\frac{0.25}{1.25}=0.2$, i.e. 20% of the length."
  ],
  [
    "When milk is churned, cream gets separated due to",
    [
      "centripetal force",
      "centrifugal force",
      "fricitional force",
      "gravitational force"
    ],
    2,
    "AIPMT 1991 · Circular Motion And Banking of Road",
    "In the frame of the rotating milk, each particle feels an outward centrifugal force $m{\\omega}^2r$, proportional to its mass.\n\nThe denser milk particles are thrown outward more strongly, while the lighter cream collects near the axis and separates out."
  ],
  [
    "A $600\\ \\mathrm{kg}$ rocket is set for a vertical fring. If the exhaust speed is $1000\\ \\mathrm{m}{\\mathrm{s}}^{-1}$, the mass of the gas ejected per second to supply the thrust needed to overcome the weight of rocket is",
    [
      "$117.6\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$",
      "$58.6\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$",
      "$6\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$",
      "$76.4\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$"
    ],
    3,
    "AIPMT 1990 · Newtons Laws of Motion",
    "The thrust must balance the weight: $u\\frac{dm}{dt}=Mg$.\n\n$\\frac{dm}{dt}=\\frac{Mg}{u}=\\frac{600\\times 9.8}{1000}=5.88\\ \\mathrm{kg}{\\mathrm{s}}^{-1}\\approx 6\\ \\mathrm{kg}{\\mathrm{s}}^{-1}$."
  ],
  [
    "A body of mass $5\\ \\mathrm{kg}$ explodes at rest into three fragments with masses in the ratio $1:1:3$. The fragments with equal masses fly in mutually perpendicular directions with speeds of $21\\ \\mathrm{m}/\\mathrm{s}$. The velocity of heaviest fragment in m/s will be",
    [
      "$7\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$\\sqrt{2}$"
    ],
    1,
    "AIPMT 1989 · Newtons Laws of Motion",
    "Masses of the fragments: $1\\ \\mathrm{kg}$, $1\\ \\mathrm{kg}$ and $3\\ \\mathrm{kg}$.\n\nEach light fragment has momentum $1\\times 21=21\\ \\mathrm{kg}\\mathrm{m}/\\mathrm{s}$; at right angles their resultant is $21\\sqrt{2}\\ \\mathrm{kg}\\mathrm{m}/\\mathrm{s}$.\n\nTotal momentum stays zero, so the heavy fragment has an equal and opposite momentum: $3v=21\\sqrt{2}$.\n\n$v=7\\sqrt{2}\\ \\mathrm{m}/\\mathrm{s}$."
  ],
  [
    "Starting from rest, a body slides down a ${45}^{\\circ}$ inclined plane in twice the time it takes to slide down the same distance in the absence of friction. The coefficient of friction between the body and the inclined plane is",
    [
      "0.80",
      "0.75",
      "0.25",
      "0.33"
    ],
    2,
    "AIPMT 1988 · Motion on An Inclined Plane",
    "From rest, $s=\\frac{1}{2}a{t}^2$, so for the same $s$, $a\\propto\\frac{1}{{t}^2}$.\n\nWithout friction ${a}_1=g\\sin\\theta$; with friction ${a}_2=g(\\sin\\theta-\\mu\\cos\\theta)$.\n\n${t}_2=2{t}_1\\Rightarrow{a}_2=\\frac{{a}_1}{4}$: $\\sin\\theta-\\mu\\cos\\theta=\\frac{\\sin\\theta}{4}$.\n\n$\\mu=\\frac{3}{4}\\tan{45}^{\\circ}=0.75$."
  ]
];

export const phy04Pyqs: Question[] = buildChapterPyqs('phy-ch4', RAW_PYQS);
