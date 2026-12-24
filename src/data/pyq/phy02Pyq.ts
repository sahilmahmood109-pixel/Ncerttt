import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Consider a particle moving along a straight line, whose position as a function of time is given by $s(t)=\\alpha{t}^2-\\beta t+\\gamma$, where $\\alpha=1{\\ \\mathrm{ms}}^{-2},\\beta=6{\\ \\mathrm{ms}}^{-1}$ and $\\gamma=5\\ \\mathrm{m}$. The average speed of the particle, in ${\\mathrm{ms}}^{-1}$ from $t=0$ to $t=6\\ \\mathrm{s}$ is:",
    [
      "0",
      "12",
      "6",
      "3"
    ],
    4,
    "RE-NEET 2026 · Non Uniform Motion",
    "Position (s)\n\n$$\\begin{aligned}&S=\\alpha{t}^2-\\beta t+\\gamma \\\\ &S={t}^2-6t+5...(i)\\end{aligned}$$\n\nVelocity ( $v$ )\n\n$v=\\frac{ds}{dt}=2t-6...(ii)$\n\nWhen $v=0=2t-6$\n\n$t=3\\ \\mathrm{s}$\n\nFrom (ii), graph between $(v/t)$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_6bc65ba9dfcb.webp]]\n\n$$\\begin{aligned}&\\text{For distance} \\\\ &\\begin{aligned}&d=(+{A}_1)+{A}_2 \\\\ &d=\\frac{1}{2}\\times 3\\times 6+\\frac{1}{2}\\times 3\\times 6 \\\\ &d=3\\times 6=18 \\\\ &\\text{Average speed}(\\mathrm{Vavg})=\\frac{\\text{Distance}}{\\text{Time}}=\\frac{d}{\\Delta t}=\\frac{18}{6}=3{\\ \\mathrm{ms}}^{-1}\\end{aligned}\\end{aligned}$$"
  ],
  [
    "The following plots show variation of velocity $(v)$ with time $(t)$ of a ball thrown vertically upward, and falling back. Which of the following plots is/are correct?\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2026_q150_1.webp]]",
    [
      "C only",
      "D only",
      "B only",
      "A and E only"
    ],
    1,
    "NEET 2026 · Graphs of Motion in One Dimension",
    "During the whole journey, acceleration due to gravity is vertically downward. Therefore, slope of velocity vs time curve should be negative throughout the journey.\n[[IMG:/assets/pyq-diagrams/physics/diag_04074d7f0eec.webp]]\n\n∴ Statement (C) is correct"
  ],
  [
    "When a ruler falls vertically, 5 different persons catch it with different reaction times. ( $g=9.8\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$ )\n\nA. Person A has reaction time of 0.20 s .\n\nB. Person $B$ has reaction time of 0.22 s .\n\nC. Person C has reaction time of 0.18 s .\n\nD. Person D has reaction time of 0.19 s .\n\nE. Person E has reaction time of 0.21 s .\n\nWhat is the correct order of the distance travelled by the ruler for each person?",
    [
      "B $>$ E $>$ A $>$ C $>$ D",
      "C $>$ D $>$ A $>$ B $>$ E",
      "B $>$ E $>$ A $>$ D $>$ C",
      "C $>$ D $>$ A $>$ E $>$ B"
    ],
    3,
    "NEET 2026 · Motion Under Gravity",
    "→ There will be large distance for large reaction time\n\n→ Descending order of reaction time\n\n$\\Rightarrow{t}_{B}>{t}_{E}>{t}_{A}>{t}_{D}>{t}_{C}$\n\n→ Descending order of distance covered\n\n$\\Rightarrow{S}_{B}>{S}_{E}>{S}_{A}>{S}_{D}>{S}_{C}$"
  ],
  [
    "In some appropriate units, time $(t)$ and position $(x)$ relation of a moving particle is given by $t={x}^2+x$. The acceleration of the particle is",
    [
      "$+\\frac{2}{(x+1{)}^3}$",
      "$+\\frac{2}{2x+1}$",
      "$-\\frac{2}{(x+2{)}^3}$",
      "$-\\frac{2}{(2x+1{)}^3}$"
    ],
    4,
    "NEET 2025 · Non Uniform Motion",
    "Given the relationship between time $t$ and position $x$ of a moving particle:\n\n$t={x}^2+x$\n\nFirst, find the derivative of $t$ with respect to $x$:\n\n$\\frac{dt}{dx}=2x+1$\n\nThe velocity $v$ is the inverse of this derivative, as it's given by the derivative of position $x$ with respect to time $t$:\n\n$v=\\frac{dx}{dt}=\\frac{1}{2x+1}$\n\nNext, calculate the derivative of $v$ with respect to $x$:\n\n$\\frac{dv}{dx}=\\frac{-2}{(2x+1{)}^2}$\n\nThe acceleration $a$ is then the product of velocity $v$ and the derivative of velocity with respect to $x$:\n\n$a=v\\cdot\\frac{dv}{dx}=\\frac{1}{2x+1}\\cdot(\\frac{-2}{(2x+1{)}^2})$\n\nSimplifying this expression, we find:\n\n$a=-\\frac{2}{(2x+1{)}^3}$"
  ],
  [
    "Two cities $X$ and $Y$ are connected by a regular bus service with a bus leaving in either direction every $T$ min. A girl is driving scooty with a speed of $60\\ \\mathrm{km}/\\mathrm{h}$ in the direction $X$ to $Y$ notices that a bus goes past her every 30 minutes in the direction of her motion, and every 10 minutes in the opposite direction. Choose the correct option for the period $T$ of the bus service and the speed (assumed constant) of the buses.",
    [
      "$10\\ \\min,90\\ \\mathrm{km}/\\mathrm{h}$",
      "$15\\ \\min,120\\ \\mathrm{km}/\\mathrm{h}$",
      "$9\\ \\min,40\\ \\mathrm{km}/\\mathrm{h}$",
      "$25\\ \\min,100\\ \\mathrm{km}/\\mathrm{h}$"
    ],
    2,
    "NEET 2025 · Relative Velocity",
    "[[IMG:/assets/pyq-diagrams/physics/diag_49927f091d0b.webp]]\n\n$$\\begin{aligned}&\\text{Let velocity of bus}=v\\ \\mathrm{km}/\\mathrm{hr} \\\\ &\\text{Relative velocity of bus w.r.t. scooty}=(v-60) \\\\ &\\text{Distance between}2\\text{consecutive buses}=vT \\\\ &(v-60)30=vT\\text{.... (i)} \\\\ &Y\\rightarrow X \\\\ &(v+60)10=vT\\text{.... (ii)} \\\\ &\\text{Equating}(1)\\text{and}(2) \\\\ &(v-60)30=(v+60)10 \\\\ &\\therefore v=120\\ \\mathrm{km}/\\mathrm{hr} \\\\ &T=15\\ \\min\\end{aligned}$$"
  ],
  [
    "A particle is moving along $x$-axis with its position (x) varying with time $(t)$ as $x=\\alpha{t}^4+\\beta{t}^2+\\gamma t+\\delta$. The ratio of its initial velocity to its initial acceleration, respectively, is:",
    [
      "$2\\alpha:\\delta$",
      "$\\gamma:2\\delta$",
      "$4\\alpha:\\beta$",
      "$\\gamma:2\\beta$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Non Uniform Motion",
    "To find the ratio of the initial velocity to the initial acceleration of a particle moving along the $x$-axis, we need to differentiate the given position function with respect to time $t$.\n\nLet's start by writing the position function:\n\n$x=\\alpha{t}^4+\\beta{t}^2+\\gamma t+\\delta$\n\nTo find the velocity ($v$), we differentiate $x$ with respect to $t$:\n\n$v=\\frac{dx}{dt}=\\frac{d}{dt}(\\alpha{t}^4+\\beta{t}^2+\\gamma t+\\delta)$\n\nThis gives us:\n\n$v=4\\alpha{t}^3+2\\beta t+\\gamma$\n\nThe initial velocity is the velocity at $t=0$:\n\n$v(0)=4\\alpha(0{)}^3+2\\beta(0)+\\gamma=\\gamma$\n\nNext, to find the acceleration ($a$), we differentiate $v$ with respect to $t$:\n\n$a=\\frac{dv}{dt}=\\frac{d}{dt}(4\\alpha{t}^3+2\\beta t+\\gamma)$\n\nThis gives us:\n\n$a=12\\alpha{t}^2+2\\beta$\n\nThe initial acceleration is the acceleration at $t=0$:\n\n$a(0)=12\\alpha(0{)}^2+2\\beta=2\\beta$\n\nNow, we find the ratio of the initial velocity to the initial acceleration:\n\n$\\text{Ratio}=\\frac{v(0)}{a(0)}=\\frac{\\gamma}{2\\beta}$\n\nTherefore, the correct answer is:\n\nOption D: $\\gamma:2\\beta$"
  ],
  [
    "The velocity $(v)-$ time $(t)$ plot of the motion of a body is shown below:\n\nThe acceleration $(a)-$ time $(t)$ graph that best suits this motion is :\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024_q191_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024_q191_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024_q191_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024_q191_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2024_q191_5.webp]]"
    ],
    3,
    "NEET 2024 · Graphs of Motion in One Dimension",
    "Initially, the body has zero velocity and zero slope. Hence the acceleration would be zero initially. After that, the slope of v-t curve is constant and positive.\n\nAfter some time, velocity becomes constant and acceleration is zero.\n\nAfter that, the slope of v-t curve is constant and negative.\n\n[[IMG:/assets/pyq-diagrams/physics/diag_3c15a04bcccc.webp]]"
  ],
  [
    "A vehicle travels half the distance with speed $v$ and the remaining distance with speed $2v$. Its average speed is :",
    [
      "$\\frac{2v}{3}$",
      "$\\frac{4v}{3}$",
      "$\\frac{3v}{4}$",
      "$\\frac{v}{3}$"
    ],
    2,
    "NEET 2023 · Non Uniform Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_dead0a268613.webp]]\n\n${V}_{\\text{avg}}=\\frac{2{v}_1{v}_2}{{v}_1+{v}_2}=\\frac{2(v)(2v)}{v+2v}=\\frac{4{v}^2}{3v}=\\frac{4v}{3}$"
  ],
  [
    "A horizontal bridge is built across a river. A student standing on the bridge throws a small ball vertically upwards with a velocity $4\\ \\mathrm{m}{\\ \\mathrm{s}}^{-1}$. The ball strikes the water surface after $4\\ \\mathrm{s}$. The height of bridge above water surface is (Take $g=10\\ \\mathrm{m}{\\ \\mathrm{s}}^{-2}$ )",
    [
      "60 m",
      "64 m",
      "68 m",
      "56 m"
    ],
    2,
    "NEET 2023 · Motion Under Gravity",
    "$S=ut+\\frac{1}{2}a{t}^2$\n\n[[IMG:/assets/pyq-diagrams/physics/diag_5be8bfa69810.webp]]\n\n$-\\mathrm{H}=4\\times 4-\\frac{1}{2}\\times 10\\times{4}^2$\n\n$-\\mathrm{H}=16-80$\n\n$-\\mathrm{H}=-64$\n\n$\\mathrm{H}=64\\ \\mathrm{m}$"
  ],
  [
    "A bullet from a gun is fired on a rectangular wooden block with velocity $u$. When bullet travels $24\\ \\mathrm{cm}$ through the block along its length horizontally, velocity of bullet becomes $\\frac{u}{3}$. Then it further penetrates into the block in the same direction before coming to rest exactly at the other end of the block. The total length of the block is :",
    [
      "$24\\ \\mathrm{cm}$",
      "$28\\ \\mathrm{cm}$",
      "$30\\ \\mathrm{cm}$",
      "$27\\ \\mathrm{cm}$"
    ],
    4,
    "NEET 2023 · Non Uniform Motion",
    "$By{v}^2={u}^2+2as$\n\n${(\\frac{u}{3})}^2={u}^2-2ax$\n\n$2ax={u}^2-\\frac{{u}^2}{9}$\n\n$2\\mathrm{ax}=\\frac{8{\\mathrm{u}}^2}{9}$ ..... (1)\n\nSimilarly from starting\n\n${v}^2={u}^2+2ax$\n\n$0={u}^2-2a{x}_2$\n\n$2{\\mathrm{ax}}_2={\\mathrm{u}}^2$ ..... (2)\n\n$\\mathrm{By}\\ (1)/(2)$\n\n$\\frac{x}{{x}_2}=\\frac{8}{9}$\n\n$\\frac{24}{{x}_2}=\\frac{8}{9}$\n\n${\\mathrm{x}}_2=27\\ \\mathrm{cm}$"
  ],
  [
    "The position-time (x - t) graph for positive acceleration is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q164_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q164_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q164_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022-phase-2_q164_4.webp]]"
    ],
    2,
    "NEET 2022 Phase 2 · Graphs of Motion in One Dimension",
    "Slope of position-time (x - t) graph represents velocity.\n\nIn graph-2, the slope is increasing hence the velocity is increasing hence acceleration is positive."
  ],
  [
    "The ratio of the distances travelled by a freely falling body in the 1[[SUP:st]], 2[[SUP:nd]], 3[[SUP:rd]] and 4[[SUP:th]] second",
    [
      "1 : 2 : 3 : 4",
      "1 : 4 : 9 : 16",
      "1 : 3 : 5 : 7",
      "1 : 1 : 1 : 1"
    ],
    3,
    "NEET 2022 Phase 1 · Motion Under Gravity",
    "${S}_{{n}^{th}}=u+\\frac{1}{2}a(2n-1)$\n\n${S}_{{1}^{st}}=\\frac{1}{2}g(2\\times 1-1)=\\frac{g}{2}$\n\n${S}_{{2}^{nd}}=\\frac{1}{2}g(2\\times 2-1)=3\\times(\\frac{1}{2}g)$\n\n${S}_{{3}^{rd}}=\\frac{1}{2}g(2\\times 3-1)=5\\times(\\frac{1}{2}g)$\n\n${S}_{{4}^{th}}=\\frac{1}{2}g(2\\times 4-1)=7\\times(\\frac{1}{2}g)$\n\n${S}_{{1}^{st}}:{S}_{{2}^{nd}}:{S}_{{3}^{rd}}:{S}_{{4}^{th}}$\n\n$=1:3:5:7$"
  ],
  [
    "The displacement-time graphs of two moving particles make angles of 30${}^{\\circ}$ and 45${}^{\\circ}$ with the x-axis as shown in the figure. The ratio of their respective velocity is\n\n[[IMG:/assets/pyq-diagrams/neet-phy/neet-2022_q152_1.webp]]",
    [
      "$\\sqrt{3}$ : 1",
      "1 : 1",
      "1 : 2",
      "1 : $\\sqrt{3}$"
    ],
    4,
    "NEET 2022 Phase 1 · Graphs of Motion in One Dimension",
    "Slope of x-t curves gives the velocity\n\n$\\Rightarrow$ Ratio $=\\frac{\\tan{30}^{\\circ}}{\\tan{45}^{\\circ}}=\\frac{\\frac{1}{\\sqrt{3}}}{1}=1:\\sqrt{3}$"
  ],
  [
    "A small block slides down on a smooth inclined plane, starting from rest at time t = 0. Let S[[SUB:n]] be the distance travelled by the block in the interval t = n $-$ 1 to t = n. Then the ratio $\\frac{{S}_{n}}{{S}_{n+1}}$ is :",
    [
      "$\\frac{2n}{2n-1}$",
      "$\\frac{2n-1}{2n}$",
      "$\\frac{2n-1}{2n+1}$",
      "$\\frac{2n+1}{2n-1}$"
    ],
    3,
    "NEET 2021 · Non Uniform Motion",
    "$\\frac{{S}_{n}}{{S}_{n+1}}=\\frac{\\frac{a}{2}(2n-1)}{\\frac{a}{2}(2(n+1)-1)}=\\frac{2n-1}{2n+2-1}=\\frac{2n-1}{2n+1}$"
  ],
  [
    "A person sitting in the ground floor of a building notices through the window, of height 1.5 m, a ball dropped from the roof of the building crosses the window in 0.1 s. What is the velocity of the ball when it is at the topmost point of the window? ($g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$)",
    [
      "$20\\ \\mathrm{m}/\\mathrm{s}$",
      "$15.5\\ \\mathrm{m}/\\mathrm{s}$",
      "$14.5\\ \\mathrm{m}/\\mathrm{s}$",
      "$4.5\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    3,
    "NEET 2020 Phase 2 · Motion Under Gravity",
    "Let $u$ be the velocity at the top of the window; the ball covers $s=1.5\\ \\mathrm{m}$ in $t=0.1\\ \\mathrm{s}$ with $a=g$.\n\n$s=ut+\\frac{1}{2}g{t}^2\\Rightarrow 1.5=0.1u+\\frac{1}{2}\\times 10\\times(0.1{)}^2$\n\n$1.5=0.1u+0.05\\Rightarrow u=\\frac{1.45}{0.1}=14.5\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "A ball is thrown vertically downward with a velocity of 20 m/s from the top of a tower. It hits the ground after some time with a velocity of 80 m/s. The height of the tower is : (g = 10 m/s[[SUP:2]])",
    [
      "340 m",
      "320 m",
      "300 m",
      "360 m"
    ],
    3,
    "NEET 2020 Phase 1 · Motion Under Gravity",
    "From the Kinematic equation\nv[[SUP:2]] = u[[SUP:2]] + 2gh\nv = 80 m/s\nu = 20 m/s\nh = $\\frac{{v}^2-{u}^2}{2g}$\n$=\\frac{6400-400}{20}$\n\n= 300 m"
  ],
  [
    "A person travelling in a straight line moves with a constant velocity ${v}_1$ for certain distance '$x$' and with a constant velocity ${v}_2$ for next equal distance. The average velocity $v$ is given by the relation",
    [
      "$v=\\sqrt{{v}_1{v}_2}$",
      "$\\frac{1}{v}=\\frac{1}{{v}_1}+\\frac{1}{{v}_2}$",
      "$\\frac{2}{v}=\\frac{1}{{v}_1}+\\frac{1}{{v}_2}$",
      "$\\frac{v}{2}=\\frac{{v}_1+{v}_2}{2}$"
    ],
    3,
    "NEET 2019 (Odisha) · Non Uniform Motion",
    "Time for the two halves: ${t}_1=\\frac{x}{{v}_1}$, ${t}_2=\\frac{x}{{v}_2}$.\n\n$v=\\frac{\\text{total displacement}}{\\text{total time}}=\\frac{2x}{\\frac{x}{{v}_1}+\\frac{x}{{v}_2}}$\n\n$\\frac{2}{v}=\\frac{1}{{v}_1}+\\frac{1}{{v}_2}$"
  ],
  [
    "A person standing on the floor of an elevator drops a coin. The coin reaches the floor in time ${t}_1$ if the elevator is at rest and in time ${t}_2$ if the elevator is moving uniformly. Then",
    [
      "${t}_1={t}_2$",
      "${t}_1{t}_2$ depending upon whether the lift is going up or down",
      "${t}_1<{t}_2$",
      "${t}_1>{t}_2$"
    ],
    1,
    "NEET 2019 (Odisha) · Relative Velocity",
    "A lift moving with uniform velocity is an inertial frame, just like a lift at rest.\n\nRelative to the lift the coin starts from rest, has acceleration $g$ and falls the same height $h$ in both cases.\n\n$h=\\frac{1}{2}g{t}^2\\Rightarrow t=\\sqrt{\\frac{2h}{g}}$ in both cases, so ${t}_1={t}_2$."
  ],
  [
    "A toy car with charge q moves on a frictionless\nhorizontal plane surface under the influence of\na uniform electric field $\\overrightarrow{E}$\n. Due to the force q$\\overrightarrow{E}$\n,\nits velocity increases from 0 to 6 m s[[SUP:–1]] in one\nsecond duration. At that instant the direction of\nthe field is reversed. The car continues to move\nfor two more seconds under the influence of this\nfield. The average velocity and the average speed\nof the toy car between 0 to 3 seconds are\nrespectively",
    [
      "2 m s[[SUP:–1]], 4 m s[[SUP:–1]]",
      "1 m s[[SUP:–1]], 3 m s[[SUP:–1]]",
      "1 m s[[SUP:–1]], 3.5 m s[[SUP:–1]]",
      "1.5 m s[[SUP:–1]], 3 m s[[SUP:–1]]"
    ],
    2,
    "NEET 2018 · Non Uniform Motion",
    "[[IMG:/assets/pyq-diagrams/physics/diag_ecccaa7d81f0.webp]]\n\nAcceleration, a = $\\frac{v-u}{t}$ = $\\frac{6-0}{1}$ = 6 ms[[SUP:-2]]\n\nFor t = 0 to t = 1 s,\n\nS[[SUB:1]] = $\\frac{1}{2}\\times 6{(1)}^2$ = 3 m ...(i)\n\nFor t = 1 s to t = 2 s,\n\nS[[SUB:2]] = 6 × 1 - $\\frac{1}{2}\\times 6{(1)}^2$ = 3 m ...(ii)\n\nFor t = 2 s to t = 3 s,\n\nS[[SUB:3]] = 0 - $\\frac{1}{2}\\times 6{(1)}^2$ = -3 m ...(iii)\n\nTotal displacement S = S[[SUB:1]]\n+ S[[SUB:2]]\n+ S[[SUB:3]]\n= 3 m\n\nAverage velocity = $\\frac{3}{3}$ = 1 ms[[SUP:-1]]\n\nTotal distance travelled = 9 m\n\nAverage speed = $\\frac{9}{3}$ = 3 ms[[SUP:-1]]"
  ],
  [
    "Preeti reached the metro station and found that the escalator was not working. She walked up the stationary escalator in time t[[SUB:1]]. On another day, if she remains stationary on the moving escalator, then the escalator takes her up in time t[[SUB:2]]. The time taken by her to walk up on the moving escalator will be",
    [
      "$\\frac{{t}_1{t}_2}{{t}_2-{t}_1}$",
      "$\\frac{{t}_1{t}_2}{{t}_2+{t}_1}$",
      "${t}_1-{t}_2$",
      "$\\frac{{t}_1+{t}_2}{2}$"
    ],
    2,
    "NEET 2017 · Relative Velocity",
    "Velocity of preeti with respect to elevator v[[SUB:1]] = $\\frac{d}{{t}_1}$\n\nVelocity of elevator with respect to ground v[[SUB:2]] = $\\frac{d}{{t}_2}$\n\n$\\therefore$ Net velocity of preeti on moving escalator with respect to the ground\n\nv = v[[SUB:1]] + v[[SUB:2]]\n\n$\\frac{d}{t}$ = $\\frac{d}{{t}_1}$ + $\\frac{d}{{t}_2}$\n\n$\\frac{1}{t}$ = $\\frac{1}{{t}_1}$ + $\\frac{1}{{t}_2}$\n\n$\\therefore$ t = $\\frac{{t}_1{t}_2}{{t}_1+{t}_2}$\n\nHere t is the time taken by preeti to walk up on the moving escalator."
  ],
  [
    "Two cars P and Q start from a point at the same time in a straight line and their positions are represented by\n\nx[[SUB:P]](t) = (at + bt[[SUP:2]]) and x[[SUB:Q]](t) = (ft $-$ t[[SUP:2]]).\n\nAt what time do the cars have the same velocity ?",
    [
      "$\\frac{a-f}{1+b}$",
      "$\\frac{a+f}{2(b-1)}$",
      "$\\frac{a+f}{2(1+b)}$",
      "$\\frac{f-a}{2(1+b)}$"
    ],
    4,
    "NEET 2016 Phase 2 · Non Uniform Motion",
    "For car P,\n\nx[[SUB:P]](t) = (at + bt[[SUP:2]])\n\nv[[SUB:P]](t) = $\\frac{d{x}_{p}(t)}{dt}$ = a + 2bt\n\nSimilarly for car Q,\n\nx[[SUB:Q]](t) = (ft - t[[SUP:2]])\n\nv[[SUB:Q]](t) = $\\frac{d{x}_{Q}(t)}{dt}$ = f - 2t\n\nWhen they have same velocity then, v[[SUB:P]](t) = v[[SUB:Q]](t)\n\n$\\therefore$ a + 2bt = f - 2t\n\n$\\Rightarrow$ 2t(b + 1) = f - a\n\n$\\Rightarrow$ t = $\\frac{f-a}{2(1+b)}$"
  ],
  [
    "If the velocity of a particle is v = At + Bt[[SUP:2]], where A and B are constants, then the distance travelled by it between 1 s and 2 s is",
    [
      "$\\frac{3}{2}A+\\frac{7}{3}B$",
      "$\\frac{A}{2}+\\frac{B}{3}$",
      "$\\frac{3}{2}A+4B$",
      "$3A+7B$"
    ],
    1,
    "NEET 2016 Phase 1 · Non Uniform Motion",
    "Given, v = At + Bt[[SUP:2]]\n\n$\\frac{dx}{dt}$ = At + Bt[[SUP:2]]\n\n$\\int dx=\\int(At+B{t}^2)dt$\n\nx = $\\frac{A{t}^2}{2}+\\frac{B{t}^3}{3}+C$\n\nAt t = 1, particle is at\n\nx(t = 1) = $\\frac{A}{2}+\\frac{B}{3}+C$\n\nAt t = 2, particle is at\n\nx(t = 2) = $2A+\\frac{8B}{3}+C$\n\n$\\therefore$ distance travelled by the particle between 1 s and 2 s is,\n\n= x(t = 2) - x(t = 1)\n\n= ($2A+\\frac{8B}{3}+C$) - ($\\frac{A}{2}+\\frac{B}{3}+C$)\n\n= $\\frac{3}{2}A+\\frac{7}{3}B$"
  ],
  [
    "A particle of unit mass undergoes one-dimensional motion such that its velocity varies according to $v(x)=\\beta{x}^{-2n}$, where $\\beta$ and n are constants and x is the position of the particle. The acceleration of the particle as a function of x, is given by",
    [
      "$-2{\\beta}^2{x}^{-2n+1}$",
      "$-2n{\\beta}^2{e}^{-4n+1}$",
      "$-2n{\\beta}^2{x}^{-2n-1}$",
      "$-2n{\\beta}^2{x}^{-4n-1}$"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Non Uniform Motion",
    "Given $v(x)=\\beta{x}^{-2n}$\n\n$\\therefore$ $\\frac{dv}{dx}=-2n\\beta{x}^{-2n-1}$\n\nSo acceleration of the particle is\n\n$a$ = $v\\frac{dv}{dx}$ = ($\\beta{x}^{-2n}$) $\\times$ ($-2nb{x}^{-2n-1}$)\n\n= $-2n{\\beta}^2{x}^{-4n-1}$"
  ],
  [
    "The displacement 'x' (in meter) of a particle of mass 'm' (in kg) moving in one dimension under the action of a force, is related to time 't' (in sec) by t = $\\sqrt{x}+3$. The displacement of the particle when its velocity is zero, will be",
    [
      "4 m",
      "0 m (zero)",
      "6 m",
      "2 m"
    ],
    2,
    "NEET 2013 (Karnataka) · Non Uniform Motion",
    "As t = $\\sqrt{x}+3$\n\n$\\Rightarrow$ $\\sqrt{x}=t-3$\n\n$\\Rightarrow$ $x={(t-3)}^2$\n\nVelocity, v = $\\frac{dx}{dt}$ = 2($t-3$)\n\nVelocity of the particle becomes zero, when\n\n2($t-3$) = 0 $\\Rightarrow$ t = 3 s\n\nAt t = 3 s,\n\n$x={(3-3)}^2$ = 0 m"
  ],
  [
    "A stone falls freely under gravity. It covers distances h[[SUB:1]], h[[SUB:2]] and h[[SUB:3]] in the first 5 seconds, the next 5 seconds and the next 5 seconds respectively. The relation between h[[SUB:1]], h[[SUB:2]] and h[[SUB:3]] is",
    [
      "h[[SUB:2]] = 3h[[SUB:1]] and h[[SUB:3]] = 3h[[SUB:2]]",
      "h[[SUB:1]] = h[[SUB:2]] = h[[SUB:3]]",
      "h[[SUB:1]] = 2h[[SUB:2]] = 3h[[SUB:3]]",
      "${h}_1$ = $\\frac{{h}_2}{3}$ = $\\frac{{h}_3}{5}$"
    ],
    4,
    "NEET 2013 · Motion Under Gravity",
    "[[IMG:/assets/pyq-diagrams/physics/diag_9d7596a136e5.webp]]\n\nHere h = $\\frac{1}{2}g{t}^2$\n\n$\\therefore$ h[[SUB:1]] = $\\frac{1}{2}g{(5)}^2$ = 125\n\nh[[SUB:1]] + h[[SUB:2]] = $\\frac{1}{2}g{(10)}^2$ = 500\n\n$\\Rightarrow$ h[[SUB:2]] = 375\n\nh[[SUB:1]] + h[[SUB:2]] + h[[SUB:3]] = $\\frac{1}{2}g{(15)}^2$ = 1125\n\n$\\Rightarrow$ h[[SUB:3]] = 625\n\n$\\therefore$ h[[SUB:2]] = 3h[[SUB:1]] and h[[SUB:3]] = 5h[[SUB:1]]\n\nor ${h}_1$ = $\\frac{{h}_2}{3}$ = $\\frac{{h}_3}{5}$"
  ],
  [
    "The motion of a particle along a straight line is described by equation x = 8 + 12t $-$ t[[SUP:3]] where x is in metre and t in second. The retardation of the particle when its velocity becomes zero is",
    [
      "24 m s[[SUP:$-$2]]",
      "zero",
      "6 m s[[SUP:$-$2]]",
      "12 m s[[SUP:$-$2]]"
    ],
    4,
    "AIPMT 2012 Prelims · Non Uniform Motion",
    "Given x = 8 + 12t $-$ t[[SUP:3]]\n\nVelocity, v = $\\frac{dx}{dt}$ = 12 - 3t[[SUP:2]]\n\nWhen v = 0, then 12 - 3t[[SUP:2]] = 0\n\n$\\Rightarrow$ t = 2 s\n\n$a=\\frac{dv}{dt}$ = - 6t\n\n$\\therefore$ At t = 2 s, $a$ = - 12 m/s[[SUP:2]]\n\n$\\therefore$ Retardation = 12 m/s[[SUP:2]]"
  ],
  [
    "A particle covers half of its total distance with speed v[[SUB:1]] and the rest half distance with speed v[[SUB:2]]. Its average speed during the complete journey is",
    [
      "$\\frac{{v}_1+{v}_2}{2}$",
      "$\\frac{{v}_1{v}_2}{{v}_1+{v}_2}$",
      "$\\frac{2{v}_1{v}_2}{{v}_1+{v}_2}$",
      "$\\frac{{v}_1^2{v}_2^2}{{v}_1^2+{v}_2^2}$"
    ],
    3,
    "AIPMT 2011 Mains · Rest And Motion",
    "Let total distance = 2S\n\nLet particle take t[[SUB:1]] time to cover first S distance,\n\n$\\therefore$ t[[SUB:1]] = $\\frac{S}{{v}_1}$\n\nLet particle take t[[SUB:2]] time to cover last S distance,\n\n$\\therefore$ t[[SUB:2]] = $\\frac{S}{{v}_2}$\n\n$\\therefore$ Average speed = $\\frac{2S}{\\frac{S}{v1}+\\frac{S}{v2}}$ = $\\frac{2{v}_1{v}_2}{{v}_1+{v}_2}$"
  ],
  [
    "A boy standing at the top of a tower of 20 m height drops a stone. Assuming g = 10 m s[[SUP:$-$2]], the velocity with which it hits the ground is",
    [
      "10.0 m/s",
      "20.0 m/s",
      "40.0 m/s",
      "5.0 m/s"
    ],
    2,
    "AIPMT 2011 Prelims · Motion Under Gravity",
    "We know, v[[SUP:2]] = u[[SUP:2]] + 2gh\n\nHere u = 0\n\n$\\therefore$ v = $\\sqrt{2gh}$ = $\\sqrt{2\\times 10\\times 20}$ = 20 m/s"
  ],
  [
    "A particle moves a distance x in time t according to equation x = (t + 5)[[SUP:$-$1]]. The acceleration of particle is proportional to",
    [
      "(velocity)[[SUP:3/2]]",
      "(distance)[[SUP:2]]",
      "(distance)[[SUP:$-$2]]",
      "(velocity)[[SUP:2/3]]"
    ],
    1,
    "AIPMT 2010 Prelims · Non Uniform Motion",
    "x = $\\frac{1}{t+5}$\n\n$\\therefore$ v = $\\frac{dx}{dt}$ = $\\frac{-1}{{(t+5)}^2}$ .......(i)\n\n$\\therefore$ $a$ = $\\frac{dv}{dt}$ = $\\frac{2}{{(t+5)}^3}$ = 2x[[SUP:3]] .......(ii)\n\n$\\therefore$ $a$ $\\propto$ (distance)[[SUP:3]]\n\nFrom equation (i), we get\n\n${v}^{3/2}=\\frac{-1}{{(t+5)}^3}$\n\nPutting this in equation (ii), we get\n\n$a$ = -2${v}^{3/2}$\n\n$\\therefore$ $a$ $\\propto$ (velocity)[[SUP:3/2]]"
  ],
  [
    "A ball is dropped from a high rise platform at t = 0 starting from rest. After 6 seconds another ball is thrown downwards from the same platform with a speed v. The two balls meet at t = 18 s. What is the value of v?\n\n(Take g = 10 m/s[[SUP:2]])",
    [
      "75 m/s",
      "55 m/s",
      "40 m/s",
      "60 m/s"
    ],
    1,
    "AIPMT 2010 Prelims · Motion Under Gravity",
    "From the question, we can say\n\ndistance moved by 1[[SUP:st]] ball in 18 s = distance moved by 2[[SUP:nd]] ball in 12 s.\n\nSo, distance moved by 1[[SUP:st]] ball in 18 s\n\n= $\\frac{1}{2}\\times 10\\times{18}^2$ = 1620 m\n\nand distance moved by 2[[SUP:nd]] ball in 12 s\n\n= $vt+\\frac{1}{2}g{t}^2$\n\n$\\therefore$ 1620 = $v(12)+\\frac{1}{2}\\times 10{(12)}^2$\n\n$\\Rightarrow$ $v$ = 75 m/s"
  ],
  [
    "A particle starts its motion from rest under the action of a constant force. If the distance covered in first 10 seconds is S[[SUB:1]] and that covered in the first 20 seconds is S[[SUB:2]], then",
    [
      "S[[SUB:2]] = 3S[[SUB:1]]",
      "S[[SUB:2]] = 4S[[SUB:1]]",
      "S[[SUB:2]] = S[[SUB:1]]",
      "S[[SUB:2]] = 2S[[SUB:1]]"
    ],
    2,
    "AIPMT 2009 · Non Uniform Motion",
    "Given u = 0.\n\nS[[SUB:1]] = $\\frac{1}{2}\\times a\\times{t}_1^2$\n\nand S[[SUB:2]] = $\\frac{1}{2}\\times a\\times{t}_2^2$\n\n$\\frac{{S}_1}{{S}_2}={(\\frac{{t}_1}{{t}_2})}^2$ = ${(\\frac{10}{20})}^2$ = $\\frac{1}{4}$\n\nS[[SUB:2]] = 4S[[SUB:1]]"
  ],
  [
    "A bus is moving with a speed of 10 ms[[SUP:$-$1]] on a straight road. A scooterist wishes to overtake the bus in 100 s. If the bus is at a distance of 1 km from the scooterist, with what speed should the scooterist chase the bus ?",
    [
      "40 m s[[SUP:$-$1]]",
      "25 m s[[SUP:$-$1]]",
      "10 m s[[SUP:$-$1]]",
      "20 m s[[SUP:$-$1]]"
    ],
    4,
    "AIPMT 2009 · Relative Velocity",
    "Relative velocity of the scooter with respect to the bus = (v[[SUB:s]] - 10)\n\n$\\therefore$ $\\frac{1000}{{v}_{s}-10}$ = 100\n\n$\\Rightarrow$ v[[SUB:s]] = 20 m/s"
  ],
  [
    "A particle moves in a straight line with a constant acceleration. It changes its velocity from 10 ms[[SUP:$-$1]] to 20 ms[[SUP:$-$1]] while passing through a distance 135 m in t second. The value of t is",
    [
      "12",
      "9",
      "10",
      "1.8"
    ],
    2,
    "AIPMT 2008 · Non Uniform Motion",
    "v[[SUP:2]] = u[[SUP:2]] + 2$a$s\n\n$\\Rightarrow$ $a=\\frac{{v}^2-{u}^2}{2s}$\n\n= $\\frac{{(20)}^2-{(10)}^2}{2\\times 135}$\n\n= $\\frac{400-100}{270}$\n\n= $\\frac{300}{270}$\n\n= $\\frac{10}{9}$ m/s[[SUP:2]]\n\n$v=u+at$\n\n$\\Rightarrow$ $t=\\frac{v-u}{a}$\n\n= $\\frac{20-10}{\\frac{10}{9}}$\n\n= $\\frac{10}{\\frac{10}{9}}$ = 9 s"
  ],
  [
    "The distance travelled by a particle starting from rest and moving with an acceleration $\\frac{4}{3}$m s[[SUP:$-$2]], in the third second is",
    [
      "$\\frac{10}{3}$ m",
      "$\\frac{19}{3}$ m",
      "6 m",
      "4 m"
    ],
    1,
    "AIPMT 2008 · Non Uniform Motion",
    "distance travelled in nth seconds\n\nS(n th) = u + $\\frac{a}{2}(2n-1)$\n\nHere u = 0, $a$ = $\\frac{4}{3}$m s[[SUP:$-$2]], n = 3\n\nS(3 rd) = $\\frac{4}{3\\times 2}(2\\times 3-1)$ = $\\frac{10}{3}$ m"
  ],
  [
    "A particle shows distance - time curve as given in this figure. The maximum instaneous velocity of the particle is around the point\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-2008_q131_1.webp]]",
    [
      "D",
      "A",
      "B",
      "C"
    ],
    4,
    "AIPMT 2008 · Graphs of Motion in One Dimension",
    "The slope of the graph $\\frac{ds}{dt}$ is maximum at C and hence the instantaneous velocity is\nmaximum at C."
  ],
  [
    "A particle moving along x-axis has acceleration f, at time t, given by f = f[[SUB:0]]$(1-\\frac{t}{T}),$ where f[[SUB:0]] and T are constants. The particle at t = 0 has zero velocity. In the time interval between t = 0 and the instant when f = 0, the particle's velocity (v[[SUB:x]]) is",
    [
      "$\\frac{1}{2}$ f[[SUB:0]]T[[SUP:2]]",
      "f[[SUB:0]]T[[SUP:2]]",
      "$\\frac{1}{2}$ f[[SUB:0]]T",
      "f[[SUB:0]]T"
    ],
    3,
    "AIPMT 2007 · Non Uniform Motion",
    "f = f[[SUB:0]]$(1-\\frac{t}{T})$\n\nWhen f = 0 then,\n\n0 = f[[SUB:0]]$(1-\\frac{t}{T})$\n\n$\\Rightarrow$ $(1-\\frac{t}{T})$ = 0\n\n$\\Rightarrow$ t = T\n\nAlso f = $\\frac{dv}{dt}$\n\n$\\therefore$ ${\\int}_0^{{v}_{x}}dv={\\int}_{t=0}^{t=T}fdt$\n\nv[[SUB:x]] = ${\\int}_{t=0}^{t=T}{f}_0(1-\\frac{t}{T})dt$\n\n= ${f}_0{[(t-\\frac{{t}^2}{2T})]}_0^{T}$\n\n= ${f}_0(T-\\frac{{T}^2}{2T})$\n\n= ${f}_0(T-\\frac{T}{2})$\n\n= $\\frac{1}{2}$ f[[SUB:0]]T"
  ],
  [
    "A car moves from X to Y with a uniform speed v[[SUB:u]] and returns to X with a uniform speed v[[SUB:d]]. The average speed for this round trip is",
    [
      "$\\sqrt{{v}_{u}{v}_{d}}$",
      "$\\frac{{v}_{d}{v}_{u}}{{v}_{d}+{v}_{u}}$",
      "$\\frac{{v}_{u}+{v}_{d}}{2}$",
      "$\\frac{2{v}_{d}{v}_{u}}{{v}_{d}+{v}_{u}}$"
    ],
    4,
    "AIPMT 2007 · Uniform Motion",
    "Let total distance = 2S\n\nLet car take t[[SUB:1]] time to cover first S distance from X to Y,\n\n$\\therefore$ t[[SUB:1]] = $\\frac{S}{{v}_{u}}$\n\nLet car take t[[SUB:2]] time to cover S distance,from Y to X,\n\n$\\therefore$ t[[SUB:2]] = $\\frac{S}{{v}_{d}}$\n\n$\\therefore$ Average speed = $\\frac{2S}{\\frac{S}{vu}+\\frac{S}{vd}}$ = $\\frac{2{v}_{u}{v}_{d}}{{v}_{u}+{v}_{d}}$"
  ],
  [
    "The position x of a particle with respect to time t along x-axis is given by x = 9t[[SUP:2]] $-$ t[[SUP:3]] where x is in metres and t in seconds. What will be the position of this particle when it achieves maximum speed along the + x direction ?",
    [
      "54 m",
      "81 m",
      "24 m",
      "32 m"
    ],
    1,
    "AIPMT 2007 · Non Uniform Motion",
    "Speed v = $\\frac{dx}{dt}$ = $\\frac{d}{dt}(9{t}^2-{t}^3)$ = 18t - 3t[[SUP:2]]\n\nAt maximum speed\n\n$\\frac{dv}{dt}$ = 0\n\n$\\Rightarrow$ 18 - 6t = 0\n\n$\\Rightarrow$ t = 3\n\n$\\therefore$ Position of the particle = 81 - 27 = 54 m"
  ],
  [
    "Two bodies A (of mass 1 kg) and B (of mass 3 kg) are dropped from heights of 16 m and 25 m, respectively. The ratio of the time taken by them to reach the ground is",
    [
      "4/5",
      "5/4",
      "12/5",
      "5/12"
    ],
    1,
    "AIPMT 2006 · Motion Under Gravity",
    "Here h = $\\frac{1}{2}g{t}^2$\n\nFor body A, 16 = $\\frac{1}{2}g{t}_1^2$\n\nFor body B, 25 = $\\frac{1}{2}g{t}_2^2$\n\n$\\therefore$ $\\frac{16}{25}=\\frac{{t}_1^2}{{t}_2^2}$\n\n$\\Rightarrow$ $\\frac{{t}_1}{{t}_2}=\\frac{4}{5}$"
  ],
  [
    "A car runs at a constant speed on a circular track of radius 100 m, taking 62.8 seconds for every circular lap. The average velocity and average speed for each circular lap respectively is",
    [
      "10 m/s, 0",
      "0, 0",
      "0, 10 m/s",
      "10 m/s, 10 m/s."
    ],
    3,
    "AIPMT 2006 · Uniform Motion",
    "Distance covered in one circular loop = 2$\\pi$r = 2$\\times$3.14$\\times$100 = 628 m\n\nAverage speed = $\\frac{628}{62.8}=10$ m/s\n\nNet displacement in one loop = 0\n\n$\\therefore$ Average velocity = $\\frac{0}{time}$ = 0"
  ],
  [
    "A particle moves along a straight line OX. At a time t (in seconds) the distance x (in metres) of the particle from O is given by x = 40 + 12t $-$ t[[SUP:3]]. How long would the particle travel before coming to rest ?",
    [
      "16 m",
      "24 m",
      "40 m",
      "56 m"
    ],
    1,
    "AIPMT 2006 · Non Uniform Motion",
    "Given x = 40 + 12t $-$ t[[SUP:3]]\n\nv = $\\frac{dx}{dt}$ = 12 - 3t[[SUP:2]]\n\nWhen particle comes to rest then v = 0.\n\n$\\therefore$ 12 - 3t[[SUP:2]] = 0\n\n$\\Rightarrow$ t = 2 s\n\nDistance travelled before coming to rest,\n\ns = ${\\int}_0^2vdt$ = ${\\int}_0^2(12-3{t}^2)dt$\n\n= ${[12t-\\frac{3{t}^3}{3}]}_0^2$\n\n= 24 - 8 = 16 m"
  ],
  [
    "A ball is thrown vertically upward. It has a speed of 10 m/sec when it has reached one half of its maximum height. How high does the ball rise?\n\n(Take g = 10 m/s[[SUP:2]].)",
    [
      "10 m",
      "5 m",
      "15 m",
      "20 m"
    ],
    1,
    "AIPMT 2005 · Motion Under Gravity",
    "At height $\\frac{h}{2}$, speed is = 10 m/s\n\nand at height h, speed = 0\n\nUsing formula,\n\nv[[SUP:2]] = u[[SUP:2]] - 2gh\n\n0 = (10)[[SUP:2]] - 2(10)$\\frac{h}{2}$\n\n$\\Rightarrow$ h = $\\frac{100}{10}$ = 10 m"
  ],
  [
    "The displacement x of a particle varies with time t as x = ae[[SUP:$-$$\\alpha$t]] + be[[SUP:$\\beta$t]], where a, b, $\\alpha$ and $\\beta$ are positive constants. The velocity of the particle will",
    [
      "be independent of $\\beta$",
      "drop to zero when $\\alpha$ = $\\beta$",
      "go on decreasing with time",
      "go on increasing with time."
    ],
    4,
    "AIPMT 2005 · Non Uniform Motion",
    "x = ae[[SUP:$-$$\\alpha$t]] + be[[SUP:$\\beta$t]]\n\n$\\frac{dx}{dt}$ = - $\\alpha$ae[[SUP:$-$$\\alpha$t]] + b$\\beta$e[[SUP:$\\beta$t]]\n\nv = - $\\alpha$ae[[SUP:$-$$\\alpha$t]] + b$\\beta$e[[SUP:$\\beta$t]]\n\nVelocity will go on increasing with time."
  ],
  [
    "A man throws balls with the same speed vertically upwards one after the other at an interval of 2 seconds. What should be the speed of the throw so that more than two balls are in the sky at any time ? (Given g = 9.8 m/s[[SUP:2]])",
    [
      "more than 19.6 m/s",
      "at least 9.8 m/s",
      "any speed less than 19.6 m/s",
      "only with speed 19.6 m/s."
    ],
    1,
    "AIPMT 2003 · Motion Under Gravity",
    "When more than two balls means minimum three balls are in the sky then time of flight for the first ball should be more than 4 s.\n\nT > 4 s\n\n$\\frac{2u}{g}$ > 4\n\n$\\Rightarrow$ u > 19.6 m/s"
  ],
  [
    "If a ball is thrown vertically upwards with speed u, the distance covered during the last t seconds of its ascent is",
    [
      "ut",
      "$\\frac{1}{2}$ gt[[SUP:2]]",
      "ut $-$ $\\frac{1}{2}$ gt[[SUP:2]]",
      "(u + gt) t."
    ],
    2,
    "AIPMT 2003 · Motion Under Gravity",
    "Let the time taken by the ball to reach the top most point T.\n\n$\\therefore$ v = u - gT\n\nv = 0 at top most point.\n\nT = $\\frac{u}{g}$\n\nVelocity of the ball after (T - t) second\n\nv = u - g(T - t)\n\n= u - gT + gt = u - g$\\frac{u}{g}$ + gt\n\n$\\therefore$ v = gt\n\nDistance covered during the last t seconds of its ascent is\n\ns = (gt)t - $\\frac{1}{2}g{t}^2$ = $\\frac{1}{2}g{t}^2$"
  ],
  [
    "A particle is thrown vertically upward. Its velocity at half of the height is 10 m/s, then the maximum height attained by it (g = 10 m/s[[SUP:2]])",
    [
      "8 m",
      "20 m",
      "10 m",
      "16 m"
    ],
    3,
    "AIPMT 2001 · Motion Under Gravity",
    "At height $\\frac{h}{2}$, speed is = 10 m/s\n\nand at height h, speed = 0\n\nUsing formula,\n\nv[[SUP:2]] = u[[SUP:2]] - 2gh\n\n0 = (10)[[SUP:2]] - 2(10)$\\frac{h}{2}$\n\n$\\Rightarrow$ h = $\\frac{100}{10}$ = 10 m"
  ],
  [
    "Motion of a particle is given by equation s = (3t[[SUP:3]] + 7t[[SUP:2]] + 14t + 8) m. The value of acceleration of the particle at t = 1 sec is",
    [
      "10 m/s[[SUP:2]]",
      "32 m/s[[SUP:2]]",
      "23 m/s[[SUP:2]]",
      "16 m/s[[SUP:2]]"
    ],
    2,
    "AIPMT 2000 · Non Uniform Motion",
    "Given, s = (3t[[SUP:3]] + 7t[[SUP:2]] + 14t + 8)\n\n$\\frac{ds}{dt}$ = 9t[[SUP:2]] + 14t + 14\n\n$\\frac{{d}^2s}{d{t}^2}$ = 18t + 14\n\n$a$ = 18t + 14\n\nAt t = 1, a = 18 $\\times$ 1 + 14 = 32 m/s[[SUP:2]]"
  ],
  [
    "A car moving with a speed of $40\\ \\mathrm{km}/\\mathrm{h}$ can be stopped by applying brakes after atleast $2\\ \\mathrm{m}$. If the same car is moving with a speed of $80\\ \\mathrm{km}/\\mathrm{h}$, what is the minimum stopping distance?",
    [
      "$8\\ \\mathrm{m}$",
      "$2\\ \\mathrm{m}$",
      "$4\\ \\mathrm{m}$",
      "$6\\ \\mathrm{m}$"
    ],
    1,
    "AIPMT 1998 · Non Uniform Motion",
    "The maximum braking (retarding) force is the same, so the retardation $a$ is the same in both cases.\n\nWith final speed zero, $0={u}^2-2as\\Rightarrow s=\\frac{{u}^2}{2a}$, so $s\\propto{u}^2$.\n\n$\\frac{{s}_2}{{s}_1}={(\\frac{80}{40})}^2=4$\n\n${s}_2=4\\times 2=8\\ \\mathrm{m}$"
  ],
  [
    "The position $x$ of a particle varies with time ($t$) as $x=a{t}^2-b{t}^3$. The acceleration will be zero at time $t$ is equal to",
    [
      "$\\frac{a}{3b}$",
      "zero",
      "$\\frac{2a}{3b}$",
      "$\\frac{a}{b}$"
    ],
    1,
    "AIPMT 1997 · Non Uniform Motion",
    "Velocity: $v=\\frac{dx}{dt}=2at-3b{t}^2$\n\nAcceleration: $\\frac{dv}{dt}=2a-6bt$\n\nAcceleration is zero when $2a-6bt=0\\Rightarrow t=\\frac{a}{3b}$"
  ],
  [
    "If a car at rest accelerates uniformly to a speed of 144 km/h in 20 sec, it covers a distance of",
    [
      "1440 cm",
      "2980 cm",
      "20 m",
      "400 m"
    ],
    4,
    "AIPMT 1997 · Non Uniform Motion",
    "$v=144\\ \\mathrm{km}/\\mathrm{h}=144\\times\\frac{5}{18}=40\\ \\mathrm{m}/\\mathrm{s}$, $u=0$, $t=20\\ \\mathrm{s}$\n\nFor uniform acceleration: $s=\\frac{u+v}{2}t=\\frac{0+40}{2}\\times 20=400\\ \\mathrm{m}$"
  ],
  [
    "A body dropped from a height $h$ with initial velocity zero, strikes the ground with a velocity 3 m/s. Another body of same mass dropped from the same height $h$ with an initial velocity of 4 m/s. The final velocity of second mass, with which it strikes the ground is",
    [
      "5 m/s",
      "12 m/s",
      "3 m/s",
      "4 m/s"
    ],
    1,
    "AIPMT 1996 · Motion Under Gravity",
    "First body: ${v}_1^2=0+2gh\\Rightarrow 2gh={3}^2=9\\ {\\mathrm{m}}^2{\\mathrm{s}}^{-2}$\n\nSecond body (initial vertical speed $4\\ \\mathrm{m}/\\mathrm{s}$): ${v}_2^2={u}^2+2gh=16+9=25$\n\n${v}_2=5\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "The acceleration of a particle is increasing linearly with time $t$ as $bt$. The particle starts from origin with an initial velocity ${v}_0$. The distance travelled by the particle in time $t$ will be",
    [
      "${v}_0t+\\frac{1}{3}b{t}^2$",
      "${v}_0t+\\frac{1}{2}b{t}^2$",
      "${v}_0t+\\frac{1}{6}b{t}^3$",
      "${v}_0t+\\frac{1}{3}b{t}^3$"
    ],
    3,
    "AIPMT 1995 · Non Uniform Motion",
    "$\\frac{dv}{dt}=bt\\Rightarrow v={v}_0+\\frac{1}{2}b{t}^2$\n\n$\\frac{dx}{dt}={v}_0+\\frac{1}{2}b{t}^2\\Rightarrow x={v}_0t+\\frac{1}{6}b{t}^3$ (starting from $x=0$)\n\nThe velocity does not change sign, so the distance travelled equals this displacement."
  ],
  [
    "The water drop falls at regular intervals from a tap 5 m above the ground. The third drop is leaving the tap at instant the first drop touches the ground. How far above the ground is the second drop at that instant?",
    [
      "3.75 m",
      "4.00 m",
      "1.25 m",
      "2.50 m"
    ],
    1,
    "AIPMT 1995 · Motion Under Gravity",
    "Let $T$ be the time of fall through 5 m: $\\frac{1}{2}g{T}^2=5\\ \\mathrm{m}$\n\nThe first drop has fallen for $T$ and the third has just started, so the interval between drops is $\\frac{T}{2}$; the second drop has fallen for $\\frac{T}{2}$.\n\nDistance fallen by the second drop $=\\frac{1}{2}g{(\\frac{T}{2})}^2=\\frac{1}{4}(\\frac{1}{2}g{T}^2)=\\frac{5}{4}=1.25\\ \\mathrm{m}$\n\nHeight above the ground $=5-1.25=3.75\\ \\mathrm{m}$"
  ],
  [
    "A car accelerates from rest at a constant rate $\\alpha$ for some time after which it decelerates at a constant rate $\\beta$ and comes to rest. If total time elapsed is $t$, then maximum velocity acquired by car will be",
    [
      "$\\frac{({\\alpha}^2-{\\beta}^2)t}{\\alpha\\beta}$",
      "$\\frac{({\\alpha}^2+{\\beta}^2)t}{\\alpha\\beta}$",
      "$\\frac{(\\alpha+\\beta)t}{\\alpha\\beta}$",
      "$\\frac{\\alpha\\beta t}{\\alpha+\\beta}$"
    ],
    4,
    "AIPMT 1994 · Non Uniform Motion",
    "Let the car accelerate for time ${t}_1$ and decelerate for time ${t}_2$: ${v}_{\\max}=\\alpha{t}_1=\\beta{t}_2$\n\n$t={t}_1+{t}_2=\\frac{{v}_{\\max}}{\\alpha}+\\frac{{v}_{\\max}}{\\beta}={v}_{\\max}\\frac{\\alpha+\\beta}{\\alpha\\beta}$\n\n${v}_{\\max}=\\frac{\\alpha\\beta t}{\\alpha+\\beta}$"
  ],
  [
    "A particle moves along a straight line such that its displacement at any time $t$ is given by $s=({t}^3-6{t}^2+3t+4)$ metres. The velocity when the acceleration is zero is",
    [
      "$3\\ \\mathrm{m}/\\mathrm{s}$",
      "$42\\ \\mathrm{m}/\\mathrm{s}$",
      "$-9\\ \\mathrm{m}/\\mathrm{s}$",
      "$-15\\ \\mathrm{m}/\\mathrm{s}$"
    ],
    3,
    "AIPMT 1994 · Non Uniform Motion",
    "Velocity: $v=\\frac{ds}{dt}=3{t}^2-12t+3$\n\nAcceleration: $a=\\frac{dv}{dt}=6t-12=0\\Rightarrow t=2\\ \\mathrm{s}$\n\nVelocity at this instant: $v(2)=3(4)-12(2)+3=-9\\ \\mathrm{m}/\\mathrm{s}$"
  ],
  [
    "The velocity of train increases uniformly from 20 km/h to 60 km/h in 4 hours. The distance travelled by the train during this period is",
    [
      "160 km",
      "180 km",
      "100 km",
      "120 km"
    ],
    1,
    "AIPMT 1994 · Non Uniform Motion",
    "The velocity increases uniformly, so the acceleration is constant and the average velocity is $\\frac{u+v}{2}$.\n\n$s=\\frac{u+v}{2}t=\\frac{20+60}{2}\\times 4=160\\ \\mathrm{km}$"
  ],
  [
    "The displacement-time graph of a moving particle is shown below. The instantaneous velocity of the particle is negative at the point\n\n[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1994_q129_1.webp]]",
    [
      "$E$",
      "$F$",
      "$C$",
      "$D$"
    ],
    1,
    "AIPMT 1994 · Graphs of Motion in One Dimension",
    "Instantaneous velocity = slope of the displacement-time graph at that point.\n\nAt $C$ and $F$ the graph is rising (positive slope); at $D$ it is at a maximum (zero slope).\n\nAt $E$ the graph is falling, so the slope and hence the velocity is negative."
  ],
  [
    "A body starts from rest, what is the ratio of the distance travelled by the body during the 4[[SUP:th]] and 3[[SUP:rd]] second?",
    [
      "$\\frac{7}{5}$",
      "$\\frac{5}{7}$",
      "$\\frac{7}{3}$",
      "$\\frac{3}{7}$"
    ],
    1,
    "AIPMT 1993 · Non Uniform Motion",
    "For uniform acceleration $a$, the distance in the $n$th second is ${s}_{n}=u+\\frac{a}{2}(2n-1)$.\n\nWith $u=0$: ${s}_4=\\frac{7a}{2}$ and ${s}_3=\\frac{5a}{2}$\n\n$\\frac{{s}_4}{{s}_3}=\\frac{7}{5}$"
  ],
  [
    "Which of the following curve does not represent motion in one dimension?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1992_q121_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1992_q121_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1992_q121_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-phy/aipmt-1992_q121_4.webp]]"
    ],
    2,
    "AIPMT 1992 · Graphs of Motion in One Dimension",
    "At any instant a body can have only one velocity, so a real $v$-$t$ graph gives a single value of $v$ for each $t$.\n\nThe circle in option (2) gives two values of $v$ for the same $t$ (and its lower half would run backwards in time), so it cannot represent the motion.\n\nThe triangle, the rising curve and the oscillating curve each give one $v$ for every $t$, so they are possible one-dimensional motions."
  ],
  [
    "A body dropped from top of a tower fall through 40 m during the last two seconds of its fall. The height of tower is ($g=10\\ \\mathrm{m}/{\\mathrm{s}}^2$)",
    [
      "60 m",
      "45 m",
      "80 m",
      "50 m"
    ],
    2,
    "AIPMT 1992 · Motion Under Gravity",
    "Let the total time of fall be $T$.\n\n$\\frac{1}{2}g{T}^2-\\frac{1}{2}g(T-2{)}^2=40\\Rightarrow 5(4T-4)=40\\Rightarrow T=3\\ \\mathrm{s}$\n\n$h=\\frac{1}{2}g{T}^2=\\frac{1}{2}\\times 10\\times{3}^2=45\\ \\mathrm{m}$"
  ],
  [
    "A car moves a distance of 200 m. It covers the first half of the distance at speed 40 km/h and the second half of distance at speed $v$. The average speed is 48 km/h. The value of $v$ is",
    [
      "56 km/h",
      "60 km/h",
      "50 km/h",
      "48 km/h"
    ],
    2,
    "AIPMT 1991 · Rest And Motion",
    "For two equal distances covered at speeds ${v}_1$ and ${v}_2$: ${v}_{av}=\\frac{2d}{d/{v}_1+d/{v}_2}=\\frac{2{v}_1{v}_2}{{v}_1+{v}_2}$\n\n$48=\\frac{2\\times 40\\times v}{40+v}\\Rightarrow 1920+48v=80v$\n\n$v=\\frac{1920}{32}=60\\ \\mathrm{km}/\\mathrm{h}$"
  ],
  [
    "A bus travelling the first one-third distance at a speed of 10 km/h, the next one-third at 20 km/h and at last one-third at 60 km/h. The average speed of the bus is",
    [
      "9 km/h",
      "16 km/h",
      "18 km/h",
      "48 km/h"
    ],
    3,
    "AIPMT 1991 · Rest And Motion",
    "Let the total distance be $3x$.\n\nTotal time $=\\frac{x}{10}+\\frac{x}{20}+\\frac{x}{60}=\\frac{6x+3x+x}{60}=\\frac{x}{6}$\n\nAverage speed $=\\frac{3x}{x/6}=18\\ \\mathrm{km}/\\mathrm{h}$"
  ],
  [
    "A car covers the first half of the distance between two places at 40 km/h and another half at 60 km/h. The average speed of the car is",
    [
      "40 km/h",
      "48 km/h",
      "50 km/h",
      "60 km/h"
    ],
    2,
    "AIPMT 1990 · Rest And Motion",
    "Let each half be $d$. Total time $=\\frac{d}{40}+\\frac{d}{60}=\\frac{5d}{120}=\\frac{d}{24}$\n\nAverage speed $=\\frac{2d}{d/24}=48\\ \\mathrm{km}/\\mathrm{h}$"
  ],
  [
    "What will be the ratio of the distance moved by a freely falling body from rest in 4[[SUP:th]] and 5[[SUP:th]] seconds of journey?",
    [
      "4 : 5",
      "7 : 9",
      "16 : 25",
      "1 : 1"
    ],
    2,
    "AIPMT 1989 · Motion Under Gravity",
    "Distance fallen from rest in the $n$th second: ${s}_{n}=\\frac{g}{2}(2n-1)$\n\n${s}_4:{s}_5=(2\\times 4-1):(2\\times 5-1)=7:9$"
  ],
  [
    "A car is moving along a straight road with a uniform acceleration. It passes through two points $P$ and $Q$ separated by a distance with velocity 30 km/h and 40 km/h respectively. The velocity of the car midway between $P$ and $Q$ is",
    [
      "33.3 km/h",
      "$20\\sqrt{2}$ km/h",
      "$25\\sqrt{2}$ km/h",
      "35 km/h"
    ],
    3,
    "AIPMT 1988 · Non Uniform Motion",
    "Let $PQ=2s$ and the acceleration be $a$. From $P$ to $Q$: ${40}^2={30}^2+2a(2s)\\Rightarrow 2as=\\frac{1600-900}{2}=350$\n\nFrom $P$ to the midpoint: ${v}^2={30}^2+2as=900+350=1250$\n\n$v=\\sqrt{1250}=25\\sqrt{2}\\ \\mathrm{km}/\\mathrm{h}$"
  ],
  [
    "A train of 150 metre length is going towards north direction at a speed of 10 m/s. A parrot flies at the speed of 5 m/s towards south direction parallel to the railways track. The time taken by the parrot to cross the train is",
    [
      "12 sec",
      "8 sec",
      "15 sec",
      "10 sec"
    ],
    4,
    "AIPMT 1988 · Relative Velocity",
    "The train and the parrot move in opposite directions along the same line, so the speed of the parrot relative to the train is $10+5=15\\ \\mathrm{m}/\\mathrm{s}$.\n\nTime to cross the train $=\\frac{150}{15}=10\\ \\mathrm{s}$"
  ]
];

export const phy02Pyqs: Question[] = buildChapterPyqs('phy-ch2', RAW_PYQS);
