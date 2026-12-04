import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "$\\text{ Consider the following schematic plots of orbital wavefunction }(\\psi _{r})\\text{ against distance }(r)\\text{ from the nucleus. }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0g3b8/6ca147fd-9709-49ea-a13b-8bc354e4ee3d/5f30a840-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0g3b9.png]]\n\nThe figure representing two radial nodes in the orbital is",
    [
      "D",
      "A",
      "B",
      "C"
    ],
    4,
    "RE-NEET 2026 · Electronic Configuration And Nodes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fnzl/515fabcf-5728-4d08-9bdf-83ad2f444b86/535a6a10-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fnzm.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fonw/80c597bb-774a-40bb-af5b-7c1d7cc7a2d1/53dfedc0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fonx.png]]"
  ],
  [
    "Match List I with List II :\n\n[[TABLE]]\n[[TH]] || List I (Quantum Numbers) || || List II (Orbital)\n|| 'n' || 'l' || ||\nA. || 2 || 1 || I. || 3d\nB. || 4 || 0 || II. || 2p\nC. || 5 || 3 || III. || 4s\nD. || 3 || 2 || IV. || 5f\n[[/TABLE]]\n\nChoose the correct answer from the options given below.",
    [
      "A-IV, B-II, C-III, D-I",
      "A-II, B-III, C-I, D-IV",
      "A-II, B-III, C-IV, D-I",
      "A-I, B-II, C-III, D-IV"
    ],
    3,
    "NEET 2026 · Quantum Numbers And Orbitals",
    "• Principal Quantum Number ($n$): This number tells us the principal energy shell. In the notation of an orbital (like 3d or 4s), the number at the beginning is the value of $n$.\n\n• Azimuthal Quantum Number ($l$): This number defines the subshell and the shape of the orbital. We use specific letters to denote the value of $l$:\n\n• If $l=0$, the subshell is 's'.\n\n• If $l=1$, the subshell is 'p'.\n\n• If $l=2$, the subshell is 'd'.\n\n• If $l=3$, the subshell is 'f'.\n\nThe designation for an orbital is given by writing the value of $n$ followed by the letter for the subshell (determined by $l$).\nNow, let's look at each item from List I.\nA. For $n=2$ and $l=1$:\n\n• The principal quantum number $n$ is 2.\n\n• The azimuthal quantum number $l$ is 1, which corresponds to the 'p' subshell.\n\n• Therefore, the orbital is designated as 2p.\n\n• This matches with II in List II.\n\nB. For $n=4$ and $l=0$:\n\n• The principal quantum number $n$ is 4.\n\n• The azimuthal quantum number $l$ is 0, which corresponds to the 's' subshell.\n\n• Therefore, the orbital is designated as 4s.\n\n• This matches with III in List II.\n\nC. For $n=5$ and $l=3$:\n\n• The principal quantum number $n$ is 5.\n\n• The azimuthal quantum number $l$ is 3, which corresponds to the 'f' subshell.\n\n• Therefore, the orbital is designated as 5f.\n\n• This matches with IV in List II.\n\nD. For $n=3$ and $l=2$:\n\n• The principal quantum number $n$ is 3.\n\n• The azimuthal quantum number $l$ is 2, which corresponds to the 'd' subshell.\n\n• Therefore, the orbital is designated as 3d.\n\n• This matches with I in List II.\n\nSo, the correct matches are:\n\n• A → II\n\n• B → III\n\n• C → IV\n\n• D → I\n\nLooking at the options, we can see that this combination corresponds to Option C.\nThe correct answer is Option C: A-II, B-III, C-IV, D-I."
  ],
  [
    "A bulb is rated at 150 watt, converting $8\\%$ energy into light. If energy of one photon is $4.42\\times 10^{-19}\\ \\mathrm{J}$, how many photons are emitted by the bulb per second?",
    [
      "$2.71\\times 10^{19}$",
      "$4.06\\times 10^{19}$",
      "$27.2\\times 10^{19}$",
      "$1.35\\times 10^{19}$"
    ],
    1,
    "NEET 2026 · Photoelectric Effect",
    "Energy = Power × Time\n$=150\\ \\mathrm{watt}\\times 1\\ \\mathrm{s}$\n$=150\\ \\mathrm{J}$\nOnly $8\\%$ of this energy is converted into light energy.\n$\\text{Energy as light}=\\frac{150\\times 8}{100}=12\\ \\mathrm{J}$\nWe know that total light energy is equal to the number of photons multiplied by the energy of one photon.\n$E=n\\times \\text{Energy of one photon}$\nEnergy of one photon = $4.42\\times 10^{-19}\\ \\mathrm{J}$\n$n=\\frac{E}{\\text{Energy of one photon}}=\\frac{12}{4.42\\times 10^{-19}}$\n$n=2.715\\times 10^{19}$\nHence, the bulb emits approximately $2.7\\times 10^{19}$ photons per second."
  ],
  [
    "The ratio of the wavelengths of the light absorbed by a Hydrogen atom when it undergoes $n=2\\rightarrow n=3$ and $n=4\\rightarrow$ $\\mathrm{n}=6$ transitions, respectively, is",
    [
      "$\\frac{1}{9}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{36}$",
      "$\\frac{1}{16}$"
    ],
    2,
    "NEET 2025 · Hydrogen Spectrum",
    "To find the ratio of the wavelengths of the light absorbed by a hydrogen atom during the transitions $n=2\\rightarrow n=3$ and $n=4\\rightarrow n=6$, we start by calculating the change in energy ($\\Delta E$) for each transition.\nThe energy of an electron in a hydrogen atom at a given level $n$ is given by:\n$E_{n}=\\frac{-R_{H}}{n^{2}}$\nwhere $R_{H}$ is the Rydberg constant.\nTransition $n=2\\rightarrow n=3$:\n$\\Delta E_{2\\rightarrow 3}=E_{3}-E_{2}=\\frac{-R_{H}}{3^{2}}-(\\frac{-R_{H}}{2^{2}})$\n$=R_{H}(\\frac{1}{4}-\\frac{1}{9})$\n$=R_{H}\\times \\frac{5}{36}$\nThe wavelength $\\lambda _{2\\rightarrow 3}$ is then:\n$\\lambda _{2\\rightarrow 3}=\\frac{hc}{\\Delta E_{2\\rightarrow 3}}=\\frac{hc\\cdot 36}{R_{H}\\cdot 5}$\nTransition $n=4\\rightarrow n=6$:\n$\\Delta E_{4\\rightarrow 6}=E_{6}-E_{4}=\\frac{-R_{H}}{36}+\\frac{R_{H}}{16}$\n$=\\frac{R_{H}\\times 20}{36\\times 16}$\nThe wavelength $\\lambda _{4\\rightarrow 6}$ is then:\n$\\lambda _{4\\rightarrow 6}=\\frac{hc}{\\Delta E_{4\\rightarrow 6}}=\\frac{hc\\times 36\\times 16}{R_{H}\\cdot 20}$\nCalculating the ratio:\nThe ratio of the wavelengths $\\frac{\\lambda _{2\\rightarrow 3}}{\\lambda _{4\\rightarrow 6}}$ is:\n$\\frac{\\lambda _{2\\rightarrow 3}}{\\lambda _{4\\rightarrow 6}}=\\frac{{}^{hc\\cdot 36}_{RH\\cdot 5}}{{}^{hc\\times 36\\times 16}_{RH\\cdot 20}}$\n$=\\frac{1}{4}$\nTherefore, the ratio of the wavelengths for the given transitions is $\\frac{1}{4}$."
  ],
  [
    "Energy and radius of first Bohr orbit of $\\mathrm{He}^{+}$and $\\mathrm{Li}^{2+}$ are [Given $\\mathrm{R}_{\\mathrm{H}}=2.18\\times 10^{-18}\\ \\mathrm{J},\\mathrm{a}_{0}=52.9\\mathrm{pm}$ ]",
    [
      "$\\mathrm{E}_{\\mathrm{n}}(\\mathrm{Li}^{2+})=-19.62\\times 10^{-16}\\ \\mathrm{J};$\n$\\mathrm{r}_{\\mathrm{n}}(\\mathrm{Li}^{2+})=17.6\\mathrm{pm}$\n$\\mathrm{E}_{\\mathrm{n}}(\\mathrm{He}^{+})=-8.72\\times 10^{-16}\\ \\mathrm{J};$\n$\\mathrm{r}_{\\mathrm{n}}(\\mathrm{He}^{+})=26.4\\mathrm{pm}$",
      "$\\mathrm{E}_{\\mathrm{n}}(\\mathrm{Li}^{2+})=-8.72\\times 10^{-16}\\ \\mathrm{J};$\n$\\mathrm{r}_{\\mathrm{n}}(\\mathrm{Li}^{2+})=17.6\\mathrm{pm}$\n$\\mathrm{E}_{\\mathrm{n}}(\\mathrm{He}^{+})=-19.62\\times 10^{-16}\\ \\mathrm{J};$\n$\\mathrm{r}_{\\mathrm{n}}(\\mathrm{He}^{+})=17.6\\mathrm{pm}$",
      "$\\mathrm{E}_{\\mathrm{n}}(\\mathrm{Li}^{2+})=-19.62\\times 10^{-18}\\ \\mathrm{J};$\n$\\mathrm{r}_{\\mathrm{n}}(\\mathrm{Li}^{2+})=17.6\\mathrm{pm}$\n$\\mathrm{E}_{\\mathrm{n}}(\\mathrm{He}^{+})=-8.72\\times 10^{-18}\\ \\mathrm{J};$\n$\\mathrm{r}_{\\mathrm{n}}(\\mathrm{He}^{+})=26.4\\mathrm{pm}$",
      "$\\mathrm{E}_{\\mathrm{n}}(\\mathrm{Li}^{2+})=-8.72\\times 10^{-18}\\ \\mathrm{J};$\n$\\mathrm{r}_{\\mathrm{n}}(\\mathrm{Li}^{2+})=26.4\\mathrm{pm}$\n$\\mathrm{E}_{\\mathrm{n}}(\\mathrm{He}^{+})=-19.62\\times 10^{-18}\\ \\mathrm{J};$\n$\\mathrm{r}_{\\mathrm{n}}(\\mathrm{He}^{+})=17.6\\mathrm{pm}$"
    ],
    3,
    "NEET 2025 · Bohrs Model For Hydrogen Atom",
    "The energy and radius of the first Bohr orbit for a hydrogen-like atom is given by:\nEnergy:\n$E_{n}=\\frac{-2.18\\times 10^{-18}\\times Z^{2}}{n^{2}}\\ \\text{J}$\nRadius:\n$r_{n}=\\frac{52.9\\times n^{2}}{Z}\\ \\text{pm}$\nWhere:\n$Z$ is the atomic number.\n$n$ is the orbit number (or principal quantum number).\nLet's calculate these values for the ions $\\text{He}^{+}$ and $\\text{Li}^{2+}$:\nFor $\\text{He}^{+}$:\n\nThe atomic number, $Z=2$\nPrincipal quantum number, $n=1$\nEnergy, $E_{\\text{He}^{+}}$:\n$E_{\\text{He}^{+}}=-2.18\\times 10^{-18}\\times 2^{2}=-8.72\\times 10^{-18}\\ \\text{J}$\nRadius, $r_{\\text{He}^{+}}$:\n$r_{\\text{He}^{+}}=\\frac{52.9\\times 1^{2}}{2}=26.45\\ \\text{pm}$\nFor $\\text{Li}^{2+}$:\n\nThe atomic number, $Z=3$\nPrincipal quantum number, $n=1$\nEnergy, $E_{\\text{Li}^{2+}}$:\n$E_{\\text{Li}^{2+}}=-2.18\\times 10^{-18}\\times 3^{2}=-19.62\\times 10^{-18}\\ \\text{J}$\nRadius, $r_{\\text{Li}^{2+}}$:\n$r_{\\text{Li}^{2+}}=\\frac{52.9\\times 1^{2}}{3}=17.63\\ \\text{pm}$\nThese calculations show the energy and radius for the first Bohr orbit of $\\text{He}^{+}$ and $\\text{Li}^{2+}$."
  ],
  [
    "The quantum numbers of four electrons are given below :\nI. $n=4;l=2;m_{l}=-2;s=-\\frac{1}{2}$\nII. $n=3;l=2;m_{l}=1;s=+\\frac{1}{2}$\nIII. $n=4;l=1;m_{l}=0;s=+\\frac{1}{2}$\nIV. $n=3;l=1;m_{l}=-1;s=+\\frac{1}{2}$\nThe correct decreasing order of energy of these electrons is",
    [
      "IV $>$ II $>$ III $>$ I",
      "I $>$ III $>$ II $>$ IV",
      "III $>$ I $>$ II $>$ IV",
      "I $>$ II $>$ III $>$ IV"
    ],
    2,
    "NEET 2024 (Re-Examination) · Quantum Numbers And Orbitals",
    "(I) $n=4,l=2,m_{l}=-2,s=-\\frac{1}{2}$; represents $4d(n+l=6)$\n(II) $n=3,l=2,m_{l}=1,s=+\\frac{1}{2}$; represents $3d(n+l=5)$\n(III) $n=4,l=1,m_{l}=0,s=+\\frac{1}{2}$; represents $4p(n+l=5)$\n(IV) $n=3,l=1,m_{l}=-1,s=+\\frac{1}{2}$; represents $3p(n+l=4)$\nOrder of energy depends on the $(n+l)$, greater is the $(n+l)$ value greater is the energy, if $(n+l)$ is same, then it depends on $n$; if '$n$' is more, energy is more.\nStep-1: According to $(\\mathrm{n}+\\mathrm{l})$\n$\\text{ Energy }=(\\mathrm{I})>(\\mathrm{II})=(\\mathrm{III})>(\\text{ IV) }$\nStep-2 : If $n\\uparrow$, then energy increases\n$\\text{ Energy }=\\text{ (I) }>\\text{ (III) }>\\text{ (II) }>\\text{ (IV) }$"
  ],
  [
    "Given below are two statements:\nStatement I: The Balmer spectral line for H atom with lowest energy is located at $\\frac{5}{36}R_{H}\\ \\mathrm{cm}^{-1}$.\n($\\mathrm{R}_{\\mathrm{H}}=$ Rydberg constant)\nStatement II: When the temperature of blackbody increases, the maxima of the curve (intensity and wavelength) shifts to shorter wavelength.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Statement I is true but Statement II is false",
      "Statement I is false but Statement II is true",
      "Both Statement I and Statement II are true",
      "Both Statement I and Statement II are false"
    ],
    3,
    "NEET 2024 (Re-Examination) · Hydrogen Spectrum",
    "For Balmer series\n$\\mathrm{n}_{1}=2$\n$\\mathrm{n}_{2}=3$\n\n$\\bar{v}=\\frac{1}{\\lambda}=R_{H}[\\frac{1}{n_{1}^{2}}-\\frac{1}{n_{2}^{2}}]$\n$\\bar{v}=R_{H}[\\frac{1}{4}-\\frac{1}{9}]$\n$\\bar{v}=\\frac{5R_{H}}{36}\\ \\mathrm{cm}^{-1}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0rl39z/6c525ff4-b209-462e-bde9-d4de04fe12a6/d9da1580-3670-11ef-aab9-cf2b6cf676d8/file-jaoe38c1ly0rl3a0.png]]"
  ],
  [
    "The energy of an electron in the ground state $(\\mathrm{n}=1)$ for $\\mathrm{He}^{+}$ ion is $-\\mathrm{x}\\ \\mathrm{J}$, then that for an electron in $(\\mathrm{n}=2)$ state for $\\mathrm{Be}^{3+}$ ion in $\\mathrm{J}$ is",
    [
      "$-x$",
      "$-\\frac{x}{9}$",
      "$-4x$",
      "$-\\frac{4}{9}x$"
    ],
    1,
    "NEET 2024 · Bohrs Model For Hydrogen Atom",
    "The energy levels of an electron in a hydrogen-like ion (an atom or ion with only one electron) can be quantified using the formula:\n$E_{n}=-\\frac{Z^{2}\\cdot 13.6\\text{ eV}}{n^{2}}$\nwhere:\n\n• $E_{n}$ is the energy of the electron in the nth energy level,\n\n• $Z$ is the atomic number (number of protons) of the ion,\n\n• $13.6\\text{ eV}$ is the ionization energy of hydrogen,\n\n• $n$ is the principal quantum number (the energy level).\n\nSince we need to compare this across different ions in different energy states, let's plug in some numbers:\nFor $\\mathrm{He}^{+}$ (Helium ion):\n\n• $Z=2$ (as helium has 2 protons)\n\n• $n=1$ for ground state\n\n$E_{1}=-\\frac{(2)^{2}\\cdot 13.6\\text{ eV}}{1^{2}}=-4\\cdot 13.6\\text{ eV}=-54.4\\text{ eV}$\nHowever, the problem gives the energy in joules, and it's given a constant $x$. So, $x=54.4\\text{ eV}$ (converted to joules as needed).\nNext, for the $\\mathrm{Be}^{3+}$ ion:\n\n• $Z=4$ (as beryllium has 4 protons)\n\n• $n=2$\n\n$E_{2}=-\\frac{(4)^{2}\\cdot 13.6\\text{ eV}}{2^{2}}=-\\frac{16\\cdot 13.6\\text{ eV}}{4}=-54.4\\text{ eV}$\nSince initially $x=54.4\\text{ eV}$ (or its equivalent in joules) for $\\mathrm{He}^{+}\\text{ at }n=1$, and now we have the same energy for $\\mathrm{Be}^{3+}\\text{ at }n=2$, the energy level in joules would also equate to $x$, just at a different energy state and ion.\nSo, the answer is:\nOption A: $-x$."
  ],
  [
    "Match List I with List II.\n\n[[TABLE]]\n[[TH]] || List I (Quantum Number) || || List II (Information provided)\nA. || $\\mathrm{m}_{\\mathrm{l}}$ || I. || Shape of orbital\nB. || $\\mathrm{m}_{\\mathrm{s}}$ || II. || Size of orbital\nC. || $\\mathrm{l}$ || III. || Orientation of orbital\nD. || n || IV. || Orientation of spin of electron\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-I, B-III, C-II, D-IV",
      "A-III, B-IV, C-I, D-II",
      "A-III, B-IV, C-II, D-I",
      "A-II, B-I, C-IV, D-III"
    ],
    2,
    "NEET 2024 · Quantum Numbers And Orbitals",
    "To match List I (Quantum Numbers) with List II (Information provided), we need to understand what each quantum number represents:\n1. Principal Quantum Number ($n$): This quantum number determines the size and energy level of the orbital. An increase in $n$ implies a higher energy level and a larger orbital size.\n2. Azimuthal Quantum Number ($\\ell$): (not directly listed but related to $\\mathrm{m}_{\\mathrm{l}}$ because $\\mathrm{m}_{\\mathrm{l}}$ depends on $\\ell$): This quantum number defines the shape of the orbital. Different values of $\\ell$ correspond to different shapes (s, p, d, f, etc.).\n3. Magnetic Quantum Number ($\\mathrm{m}_{\\mathrm{l}}$): This quantum number describes the orientation of the orbital in space. It can take values from $-\\ell$ to $\\ell$, where each value corresponds to a specific orientation of the orbital.\n4. Spin Quantum Number ($\\mathrm{m}_{\\mathrm{s}}$): This quantum number specifies the orientation of the spin of the electron. The two possible values are $+\\frac{1}{2}$ and $-\\frac{1}{2}$, representing the two possible spin orientations (up or down).\nMatching the given options:\nA. $\\mathrm{m}_{\\mathrm{l}}$ - should be matched with \"Orientation of orbital\" (III).\n\nB. $\\mathrm{m}_{\\mathrm{s}}$ - should be matched with \"Orientation of spin of electron\" (IV).\n\nC. $\\ell$ - would be matched with \"Shape of orbital\" (I).\n\nD. $n$ - relates to \"Size of orbital\" (II), as it affects the distance from the nucleus along with the energy level.\nUsing the understanding above, we can identify the correct matches:\nA-III (Orientation of orbital)\n\nB-IV (Orientation of spin of electron)\n\nC-I (Shape of orbital)\n\nD-II (Size of orbital)\nTherefore, the correct answer is:\nOption B: A-III, B-IV, C-I, D-II"
  ],
  [
    "Incorrect set of quantum numbers from the following is :",
    [
      "$\\mathrm{n}=4,\\ell =3,\\ \\mathrm{m}_{\\ell }=-3,-2,-1,0,+1,+2,+3,\\ \\mathrm{m}_{\\mathrm{s}}=-1/2$",
      "$\\mathrm{n}=5,\\ell =2,\\ \\mathrm{m}_{\\ell }=-2,-1,+1,+2,\\ \\mathrm{m}_{\\mathrm{s}}=+1/2$",
      "$\\mathrm{n}=4,\\ell =2,\\ \\mathrm{m}_{\\ell }=-2,-1,0,+1,+2,\\mathrm{m}_{\\mathrm{s}}=-1/2$",
      "$\\mathrm{n}=5,\\ell =3,\\ \\mathrm{m}_{\\ell }=-3,-2,-1,0,+1,+2,+3,\\mathrm{m}_{\\mathrm{s}}=+1/2$"
    ],
    2,
    "NEET 2023 Manipur · Quantum Numbers And Orbitals",
    "For a given $\\ell$, the magnetic quantum number $\\mathrm{m}_{\\ell }$ takes all integer values from $-\\ell$ to $+\\ell$ including 0, that is $(2\\ell +1)$ values.\nFor $\\ell =2$: $\\mathrm{m}_{\\ell }=-2,-1,0,+1,+2$ (five values).\nThe set $\\mathrm{n}=5,\\ell =2,\\ \\mathrm{m}_{\\ell }=-2,-1,+1,+2$ leaves out $\\mathrm{m}_{\\ell }=0$, so it is incorrect. The other three sets are correct."
  ],
  [
    "Given below are two statements:\nStatement I : The value of wave function, $\\psi$ depends upon the coordinates of the electron in the atom.\nStatement II : The probability of finding an electron at a point within an atom is proportional to the orbital wave function.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Statement I is true but Statement II is false.",
      "Statement I is false but Statement II is true.",
      "Both Statement I and Statement II are true.",
      "Both Statement I and Statement II are false."
    ],
    1,
    "NEET 2023 Manipur · Quantum Mechanical Model Of Atom",
    "Statement I is correct because in quantum mechanics, the wave function $\\psi$ indeed depends on the coordinates (position variables) of the electron in an atom. These coordinates describe where the electron is likely to be at any given time and the wave function varies with these coordinates.\nStatement II, however, contains an inaccuracy. The probability of finding an electron at a point within an atom is not directly proportional to the orbital wave function $\\psi$ itself, but rather to the square of its absolute value, $|\\psi |^{2}$. This squared value is referred to as the probability density, and it is what provides the likelihood of locating an electron at a particular point in space."
  ],
  [
    "Select the correct Statements from the following :\nA. Atoms of all elements are composed of two fundamental particles.\nB. The mass of the electron is $9.10939\\times 10^{-31}\\ \\mathrm{kg}$.\nC. All the isotopes of a given elements show same chemical properties.\nD. Protons and electrons are collectively known as nucleons.\nE. Dalton's atomic theory, regarded the atom as an ultimate particle of matter.\nChoose the correct answer from the options given below.",
    [
      "C, D and E only",
      "A and E only",
      "B, C and E only",
      "A, B and C only"
    ],
    3,
    "NEET 2023 · Thomsons Model And Rutherfords Model",
    "It is statement based question.\nStatements B, C & E are correct.\n(B) Mass of the electron is $9.10939\\times 10^{-31}\\ \\mathrm{kg}$\n(C) All the isotopes of given elements show same chemical properties.\n(E) Dalton's atomic theory, regarded the atom as an ultimate particle of matter."
  ],
  [
    "The relation between $\\mathrm{n}_{\\mathrm{m}},(\\mathrm{n}_{\\mathrm{m}}=$ the number of permissible values of magnetic quantum number $(\\mathrm{m})$) for a given value of azimuthal quantum number $(l)$, is",
    [
      "$l=2\\mathrm{n}_{\\mathrm{m}}+1$",
      "$\\mathrm{n}_{\\mathrm{m}}=2l^{2}+1$",
      "$\\mathrm{n}_{\\mathrm{m}}=l+2$",
      "$l=\\frac{\\mathrm{n}_{\\mathrm{m}}-1}{2}$"
    ],
    4,
    "NEET 2023 · Quantum Numbers And Orbitals",
    "Sol. Number of permissible values of magnetic quantum number for a given value of azimuthal quantum $(l)$\n$\\Rightarrow \\mathrm{n}_{\\mathrm{m}}=2\\ell +1$\n$\\Rightarrow \\ell =\\frac{\\mathrm{n}_{m}-1}{2}$"
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List-I (quantum number) || || List-II (orbital)\n(a) || n = 2, l = 1 || (i) || 2s\n(b) || n = 3, l = 2 || (ii) || 3s\n(c) || n = 3, l = 0 || (iii) || 2p\n(d) || n = 2, l = 0 || (iv) || 3d\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(a) - (iii), (b) - (iv), (c) - (ii), (d) - (i)",
      "(a) - (iii), (b) - (iv), (c) - (i), (d) - (ii)",
      "(a) - (iv), (b) - (iii), (c) - (i), (d) - (ii)",
      "(a) - (iv), (b) - (iii), (c) - (ii), (d) - (i)"
    ],
    1,
    "NEET 2022 Phase 2 · Quantum Numbers And Orbitals",
    "[[TABLE]]\n[[TH]]n || l || Subshell notation\n2 || 0 || 2s\n2 || 1 || 2p\n3 || 0 || 3s\n3 || 1 || 3p\n3 || 2 || 3d\n[[/TABLE]]"
  ],
  [
    "When electromagnetic radiation of wavelength 300 nm falls on the surface of a metal, electrons are emitted with the kinetic energy of 1.68 $\\times$ 10[[SUP:5]] J mol[[SUP:$-$1]]. What is the minimum energy needed to remove an electron from the metal?\n(h = 6.626 $\\times$ 10[[SUP:$-$34]] Js, c = 3 $\\times$ 10[[SUP:8]] ms[[SUP:$-$1]], N[[SUB:A]] = 6.022 $\\times$ 10[[SUP:23]] mol[[SUP:$-$1]])",
    [
      "2.31 $\\times$ 10[[SUP:5]] J mol[[SUP:$-$1]]",
      "2.31 $\\times$ 10[[SUP:6]] J mol[[SUP:$-$1]]",
      "3.84 $\\times$ 10[[SUP:4]] J mol[[SUP:$-$1]]",
      "3.84 $\\times$ 10[[SUP:$-$19]] J mol[[SUP:$-$1]]"
    ],
    1,
    "NEET 2022 Phase 2 · Photoelectric Effect",
    "Energy of one photon $=\\frac{hc}{\\lambda}$ ($\\lambda$ = 300 nm)\nFor one mole photons, $E=\\frac{hc}{\\lambda}\\times N_{A}$\n$E=\\frac{6.626\\times 10^{-34}\\times 3\\times 10^{8}\\times 6.023\\times 10^{23}}{300\\times 10^{-9}}$\n$E=3.99\\times 10^{5}$ J mol[[SUP:$-$1]]\nKinetic energy $=1.68\\times 10^{5}$ J mol[[SUP:$-$1]]\n$W_{0}=E-K.E.$\n$=3.99\\times 10^{5}-1.68\\times 10^{5}$\n$=2.31\\times 10^{5}$ J mol[[SUP:$-$1]]"
  ],
  [
    "Identify the incorrect statement from the following.",
    [
      "All the five 5d orbitals are different in size when compared to the respective 4d orbitals.",
      "All the five 4d orbitals have shapes similar to the respective 3d orbitals.",
      "In an atom, all the five 3d orbitals are equal in energy in free state.",
      "The shapes of d[[SUB:xy]], d[[SUB:yz]] and d[[SUB:zx]] orbitals are similar to each other; and d[[SUB:x2 $-$ y2]] and d[[SUB:z2]] are similar to each other."
    ],
    4,
    "NEET 2022 Phase 1 · Quantum Numbers And Orbitals",
    "$\\cdot$ In an atom, all the five 3d orbitals are equal in energy in free state i.e., degenerate.\n$\\cdot$ The shape of d[[SUB:x2 $-$ y2]] is different than shape of d[[SUB:z2]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67l2e88/3ca6ae8a-6767-4881-8f81-95f877c30a72/c9195080-0fda-11ed-9c4d-73052477100a/file-1l67l2e89.png]]\n\n$\\cdot$ The size of orbital depends on principal quantum number 'n' therefore all the five 3d orbitals are different in size when compared to the respective 4d orbitals.\n$\\cdot$ Shape of orbitals depends on azimuthal quantum number 'l' therefore shapes of 4d orbitals are similar to the respective 3d orbitals."
  ],
  [
    "If radius of second Bohr orbit of the He[[SUP:+]] ion is 105.8 pm, what is the radius of third Bohr orbit of Li[[SUP:2+]] ion?",
    [
      "158.7 pm",
      "15.87 pm",
      "1.587 pm",
      "158.7 $A^{o}$"
    ],
    1,
    "NEET 2022 Phase 1 · Bohrs Model For Hydrogen Atom",
    "$r_{n}\\propto \\frac{n^{2}}{Z}$\n$\\frac{r_{3}(Li^{2+})}{r_{2}(He^{+})}=\\frac{(n_{3})^{2}}{Z(Li^{2+})}\\times \\frac{Z(He^{+})}{(n_{2})^{2}}$\n$\\frac{r_{3}(Li^{2+})}{105.8}=\\frac{(3)^{2}}{3}\\times \\frac{2}{(2)^{2}}$\n$=105.8\\times \\frac{3}{2}$\n$r_{3}(Li^{2+})=158.7$ pm"
  ],
  [
    "A particular station of All India Radio, New Delhi broadcasts on a frequency of 1,368 kHz (kilohertz). The wavelength of the electromagnetic radiation emitted by the transmitter is : [speed of light c = 3.0 $\\times$ 10[[SUP:8]] ms[[SUP:$-$1]]]",
    [
      "21.92 cm",
      "219.3 m",
      "219.2 m",
      "2192 m"
    ],
    2,
    "NEET 2021 · De Broglie Hypothesis",
    "Energy of electromagnetic radiation (E)\n\n$=\\frac{hc}{\\lambda}=h\\gamma$\n\nSo, $\\frac{c}{\\lambda}=\\gamma$\n\n$\\Rightarrow \\lambda =\\frac{c}{\\gamma}$\n\n$\\lambda =\\frac{3\\times 10^{8}}{1368\\times 10^{3}}=219.3$ m"
  ],
  [
    "From the following pairs of ions which one is not an iso-electronic pair?",
    [
      "Fe[[SUP:2+]], Mn[[SUP:2+]]",
      "O[[SUP:2$-$]], F[[SUP:$-$]]",
      "Na[[SUP:+]], Mg[[SUP:2+]]",
      "Mn[[SUP:2+]], Fe[[SUP:3+]]"
    ],
    1,
    "NEET 2021 · Electronic Configuration And Nodes",
    "$\\cdot$ Isoelectronic species have same number of electrons.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwp6kaj2/2241acf7-19e7-4b76-8b7e-638302eedea5/03c4e6e0-538e-11ec-b08d-fdda68d60bf0/file-1kwp6kaj3.png]]"
  ],
  [
    "The number of angular nodes and radial nodes in $3s$ orbital are",
    [
      "0 and 1, respectively",
      "0 and 2, respectively",
      "1 and 0, respectively",
      "3 and 0, respectively"
    ],
    2,
    "NEET 2020 Phase 2 · Electronic Configuration And Nodes",
    "For the $3s$ orbital: $n=3$, $l=0$.\nAngular nodes $=l=0$\nRadial nodes $=n-l-1=3-0-1=2$"
  ],
  [
    "Orbital having 3 angular nodes and 3 total nodes is",
    [
      "6d",
      "5p",
      "3d",
      "4f"
    ],
    4,
    "NEET 2019 (Odisha) · Electronic Configuration And Nodes",
    "Total nodes $=n-1=3\\Rightarrow n=4$\nAngular nodes $=l=3\\Rightarrow$ f orbital\nSo the orbital is 4f (radial nodes $=n-l-1=0$).\nOthers: 6d has 5 total and 2 angular nodes, 5p has 4 and 1, 3d has 2 and 2."
  ],
  [
    "In hydrogen atom, the de Broglie wavelength of an electron in the second Bohr orbit is\n[Given that Bohr radius, $a_{0}=52.9\\ \\mathrm{pm}$]",
    [
      "105.8 pm",
      "211.6 pm",
      "$211.6\\pi$ pm",
      "$52.9\\pi$ pm"
    ],
    3,
    "NEET 2019 (Odisha) · De Broglie Hypothesis",
    "Radius of the $n$th orbit: $r_{n}=a_{0}n^{2}\\Rightarrow r_{2}=52.9\\times 4=211.6\\ \\mathrm{pm}$\nBohr's condition $mvr=\\frac{nh}{2\\pi}$ with $\\lambda =\\frac{h}{mv}$ gives $2\\pi r=n\\lambda$.\n$\\lambda =\\frac{2\\pi r_{2}}{2}=\\pi \\times 211.6\\ \\mathrm{pm}=211.6\\pi \\ \\mathrm{pm}$"
  ],
  [
    "4d, 5p, 5f and 6p orbitals are arranged in the order of decreasing energy. The correct option is :",
    [
      "6p > 5f > 4d > 5p",
      "5f > 6p > 4d > 5p",
      "5f > 6p > 5p > 4d",
      "6p > 5f > 5p > 4d"
    ],
    3,
    "NEET 2019 · Electronic Configuration And Nodes",
    "As per Aufbau principle (n + l rule), higher is\nthe value of (n + l), greater will be the energy. When (n + l) values are same then which orbital have higher value of n will have more energy.\n\n4d = 4 + 2 = 6\n\n5p = 5 + 1 = 6\n\n5f = 5 + 3 = 8\n\n6p = 6 + 1 = 7\n\nHence, the correct order of decreasing energy will\n\nbe : 5f > 6p > 5p > 4d."
  ],
  [
    "Which of the following series of transitions in the spectrum of hydrogen atom falls in visible region?",
    [
      "Paschen series",
      "Brackett series",
      "Lyman series",
      "Balmer series"
    ],
    4,
    "NEET 2019 · Hydrogen Spectrum",
    "Balmer series lies in visible region.\n\nPaschen series lies in infra red region.\n\nBrackett series lies in infra red region.\n\nLyman series lies in ultraviolet region."
  ],
  [
    "Which one is a wrong statement?",
    [
      "Total orbital angular momentum of electron\nin s-orbital is equal to zero.",
      "An orbital is designated by three quantum\nnumbers while an electron in an atom is\ndesignated by four quantum numbers",
      "The electronic configuration of N atom is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ze69iw/0624ab89-ef7e-4af5-b3db-e495e66f8eaa/a37a4380-91d2-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ze69ix-320w.png]]",
      "The value of m for dz[[SUP:2]] is zero."
    ],
    3,
    "NEET 2018 · Quantum Numbers And Orbitals",
    "In degenerate orbitals all unpaired electrons show same spin. So the correct configuration of N atom is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9zecsht/550e62ce-9798-452e-bf66-7e45d76e43cf/58fc7b10-91d3-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9zecshu-320w.png]]"
  ],
  [
    "Which one is the wrong statement ?",
    [
      "The uncertainty principle is\n\n$\\Delta E\\times \\Delta t\\geq \\frac{h}{4\\pi}$",
      "Half filled and fully filled orbitals have greater stability due to greater exchange energy, greater symmetry and more balanced arrangement.",
      "The energy of 2s-orbital is less than the energy of 2p-orbital in case of hydrogen like atoms.",
      "de-Broglie's wavelength is given by\n\n$\\lambda =\\frac{h}{mv}$, where m = mass of the particle,\n\nv $=$ group velocity of the particle."
    ],
    3,
    "NEET 2017 · Heisenberg Uncertainty Principle",
    "In the case of hydrogen type atoms, energy depends on the principal quantum number only. Therefore 2-s orbital will have energy equal to 2-p orbital."
  ],
  [
    "How many electrons can fit in the orbital for which n = 3 and $l$ = 1?",
    [
      "2",
      "6",
      "10",
      "14"
    ],
    2,
    "NEET 2016 Phase 2 · Quantum Numbers And Orbitals",
    "For $n=3$ and $l=1$:\n\n• $n=3$ means the electron is in the third shell\n\n• $l=1$ means it is a $p$-subshell\n\nNow, for a $p$-subshell:\n\n• the possible values of $m_{l}$ are $-1,0,+1$\n\n• so, number of orbitals $=3$\n\nEach orbital can hold a maximum of $2$ electrons.\nSo total electrons in the $3p$ subshell:\n$3\\times 2=6$\nTherefore, the correct answer is Option B: 6."
  ],
  [
    "Which of the following pairs of d-orbitals will have electron density along the axes ?",
    [
      "$d_{z^{2}},\\ \\ d_{xz}$",
      "d[[SUB:xz]],  $d_{yz}$",
      "$d_{z^{2}},\\ \\ d_{x^{2}-y^{2}}$",
      "$d_{xy},\\ d_{x^{2}-y^{2}}$"
    ],
    3,
    "NEET 2016 Phase 2 · Quantum Numbers And Orbitals",
    "d[[SUB:x2 - y2]] and d[[SUB:z2]] orbitals have electron density along the axes."
  ],
  [
    "Two electrons occupying the same orbital are distinguished by",
    [
      "azimuthal quantum number",
      "spin quantum number",
      "principal quantum number",
      "magnetic quantum number"
    ],
    2,
    "NEET 2016 Phase 1 · Quantum Numbers And Orbitals",
    "For any two electrons occupying the same orbital values of n, l and m[[SUB:l]] are same but m[[SUB:s]] is different [ + $\\frac{1}{2}$ and - $\\frac{1}{2}$]"
  ],
  [
    "Which is the correct order of increasing energy of the listed orbitals in the atom of titanium ? (At. no. Z = 22)",
    [
      "4s 3s 3p 3d",
      "3s 3p 3d 4s",
      "3s 3p 4s 3d",
      "3s 4s 3p 3d"
    ],
    3,
    "AIPMT 2015 · Electronic Configuration And Nodes",
    "Ti (22) $\\Rightarrow$ 1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:6]] 3s[[SUP:2]] 3p[[SUP:6]] 4s[[SUP:2]] 3d[[SUP:2]]\n\n$\\therefore$ Order of increasing energy is 3s, 3p, 4s, 3d"
  ],
  [
    "The number of d-electrons in Fe[[SUP:2+]] (Z = 26) is not equal to the number of electrons in which one of the following ?",
    [
      "d-electrons in Fe (Z = 26)",
      "p-electrons in Ne (Z = 10)",
      "s-electrons in Mg (Z = 12)",
      "p-electrons in Cl(Z = 17)"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Electronic Configuration And Nodes",
    "Number of d-electrons in Fe[[SUP:2+]] = 6\n\nNumber of p-electrons in Cl = 11"
  ],
  [
    "The angular momentum of electron in 'd' orbital is equal to",
    [
      "$2\\sqrt{3}h$",
      "0 $\\hbar$",
      "$\\sqrt{6}\\ \\hbar$",
      "$\\sqrt{2}\\ \\hbar$"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Quantum Mechanical Model Of Atom",
    "We know Angular momentum = $\\sqrt{l(l+1)}\\ \\hbar$\n\nFor d orbital l = 2\n\n$\\therefore$ Angular momentum = $\\sqrt{6}\\ \\hbar$"
  ],
  [
    "What is the maximum number of orbitals that can be identified with the following quantum numbers ?\n\nn = 3, l = 1, m[[SUB:1]] = 0",
    [
      "1",
      "2",
      "3",
      "4"
    ],
    1,
    "AIPMT 2014 · Quantum Numbers And Orbitals",
    "Only one orbital 3p has following set of quantum numbers, n = 3, l = 1 and m[[SUB:l]] = 0"
  ],
  [
    "Calculate the energy in joule corresponding to light of wavelength 45 nm. (Planck,s constant, h = 6.63 $\\times$ 10[[SUP:$-$34]] J s, speed of light, c = 3 $\\times$ 10[[SUP:8]] m s[[SUP:$-$1]])",
    [
      "6.67 $\\times$ 10[[SUP:15]]",
      "6.67 $\\times$ 10[[SUP:11]]",
      "4.42 $\\times$ 10[[SUP:$-$15]]",
      "4.42 $\\times$ 10[[SUP:$-$18]]"
    ],
    4,
    "AIPMT 2014 · De Broglie Hypothesis",
    "E = $\\frac{hc}{\\lambda}$\n\nE = $\\frac{6.63\\times 10^{-34}\\times 3\\times 10^{8}}{45\\times 10^{-9}}$\n\n= 4.42 $\\times$ 10[[SUP:-18]] J"
  ],
  [
    "Be[[SUP:2+]] is isoelectronic with which of the following ions ?",
    [
      "H[[SUP:+]]",
      "Li[[SUP:+]]",
      "Na[[SUP:+]]",
      "Mg[[SUP:2+]]"
    ],
    2,
    "AIPMT 2014 · Electronic Configuration And Nodes",
    "Be[[SUP:2+]] has 2 electrons and also Li[[SUP:+]] has 2 electrons so Be[[SUP:2+]] and Li[[SUP:+]] are isoelectronic"
  ],
  [
    "According to law of photochemical equivalence the energy absorbed (in ergs/mole) is given as (h = 6.62 $\\times$ 10[[SUP:$-$27]] ergs, c = 3 $\\times$ 10[[SUP:10]] cm s[[SUP:$-$1]], N[[SUB:A]] = 6.02 $\\times$ 10[[SUP:23]] mol[[SUP:$-$1]])",
    [
      "$\\frac{1.196\\times 10^{8}}{\\lambda}$",
      "$\\frac{2.859\\times 10^{5}}{\\lambda}$",
      "$\\frac{2.859\\times 10^{16}}{\\lambda}$",
      "$\\frac{1.196\\times 10^{16}}{\\lambda}$"
    ],
    1,
    "NEET 2013 (Karnataka) · Photoelectric Effect",
    "E = $\\frac{hcN_{A}}{\\lambda}$\n\n= $\\frac{6.62\\times 10^{-27}\\times 3\\times 10^{10}\\times 6.02\\times 10^{23}}{\\lambda}$\n\n= $\\frac{1.1955\\times 10^{8}}{\\lambda}$ = $\\frac{1.196\\times 10^{8}}{\\lambda}$ ergs mol[[SUP:-1]]"
  ],
  [
    "What is the maximum numbers of electrons that can be associated with the following set of quantum numbers ?\n\nn = 3, $l$ = 1 and m = $-$ 1",
    [
      "4",
      "2",
      "10",
      "6"
    ],
    2,
    "NEET 2013 · Quantum Numbers And Orbitals",
    "The orbitals associated with n = 3, l = 1 is 3p. One orbital (with m = -1) of 3p-subshell can only accomodate maximum 2 electrons."
  ],
  [
    "Based on equation E = $-$ 2.178 $\\times$ 10[[SUP:$-$18]] J $(\\frac{Z^{2}}{n^{2}})$, certain conclusions are written. Which of them is not correct ?",
    [
      "Equation can be used to calculate the change in energy when the electron changes orbit.",
      "For n = 1, the electron has a more negative energy than it does for n = 6 which means that the electron is more loosely bound in the smallest allowed orbit.",
      "The negative sign in equation simply means that the energy of electron bound to the nucleus is lower than it would be if the electrons were at the infinite distance from the nucleus.",
      "Larger the value of n, the larger is the orbit radius."
    ],
    2,
    "NEET 2013 · Bohrs Model For Hydrogen Atom",
    "The electron is more tightly bound in the smallest allowed orbit."
  ],
  [
    "The value of Planck's constant is 6.63 $\\times$ 10[[SUP:$-$34]] J s. The speed of light is 3 $\\times$ 10[[SUP:17]] nm s[[SUP:$-$1]]. Which value is closest to the wavelength in nanometer of a quantum of light with frequency of 6 $\\times$ 10[[SUP:15]] s[[SUP:$-$1]] ?",
    [
      "50",
      "75",
      "10",
      "25"
    ],
    1,
    "NEET 2013 · Hydrogen Spectrum",
    "c = $\\nu \\lambda$\n\n$\\lambda$ = $\\frac{c}{\\nu}$\n\n= $\\frac{3\\times 10^{17}}{6\\times 10^{15}}$ = 50 nm"
  ],
  [
    "The orbital angular momentum of a p-electron is given as",
    [
      "$\\frac{h}{\\sqrt{2}\\pi}$",
      "$\\sqrt{3}\\frac{h}{2\\pi}$",
      "$\\sqrt{\\frac{3}{2}}\\frac{h}{\\pi}$",
      "$\\sqrt{6}\\frac{h}{2\\pi}$"
    ],
    1,
    "AIPMT 2012 Mains · Electronic Configuration And Nodes",
    "Orbital angular momentum (m) = $\\sqrt{l(l+1)}\\frac{h}{2\\pi}$\n\nFor p-electrons; l = 1\n\nThus, m = $\\sqrt{l(l+1)}\\frac{h}{2\\pi}$ = $\\frac{\\sqrt{2}h}{2\\pi}$ = $\\frac{h}{\\sqrt{2}\\pi}$"
  ],
  [
    "Maximum number of electrons in a subshell with $l$ = 3 and n = 4 is",
    [
      "14",
      "16",
      "10",
      "12"
    ],
    1,
    "AIPMT 2012 Prelims · Electronic Configuration And Nodes",
    "l = 3 and n = 4 represent 4f, So total number of electrons = 2(2$l$+1) = 14"
  ],
  [
    "The correct set of four quantum numbers for the valence electron of rubidium atom (Z = 37) is",
    [
      "5, 1, 1, + 1/2",
      "6, 0, 0, +1/2",
      "5, 0, 0, +1/2",
      "5, 1, 0, +1/2"
    ],
    3,
    "AIPMT 2012 Prelims · Electronic Configuration And Nodes",
    "Rb(37) = 1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:6]] 3s[[SUP:2]] 3p[[SUP:6]] 4s[[SUP:2]] 3d[[SUP:10]] 4p[[SUP:6]] 5s[[SUP:1]]\n\nFor 5s, n= 5, l = 0, m = 0, s = +1/2 or -1/2"
  ],
  [
    "According to the Bohr theory, which of the following transitions in the hydrogen atom will give rise to the least energetic photon ?",
    [
      "n = 6 to n = 1",
      "n = 5 to n = 4",
      "n = 6 to n = 5",
      "n = 5 to n = 3"
    ],
    3,
    "AIPMT 2011 Mains · Bohrs Model For Hydrogen Atom",
    "We know that\n\n$\\Delta E\\propto [\\frac{1}{n_{1}^{2}}-\\frac{1}{n_{2}^{2}}]$, where n[[SUB:2]] > n[[SUB:1]]\n\n$\\therefore$ n = 6 and n = 5 will give least energetic photon."
  ],
  [
    "The total number of atomic orbitals in fourth energy level of an atom is",
    [
      "8",
      "16",
      "32",
      "4"
    ],
    2,
    "AIPMT 2011 Prelims · Electronic Configuration And Nodes",
    "The total number of atomic orbitals in any energy level is n[[SUP:2]].\n\n$\\therefore$ 4[[SUP:2]] = 16"
  ],
  [
    "The energies E[[SUB:1]] and E[[SUB:2]] of two radiations are 25 eV and 50 eV respectively. The relation between their wavelengths i.e., $\\lambda$[[SUB:1]] and $\\lambda$[[SUB:2]] will be",
    [
      "$\\lambda$[[SUB:1]] = $\\lambda$[[SUB:2]]",
      "$\\lambda$[[SUB:1]] = 2$\\lambda$[[SUB:2]]",
      "$\\lambda$[[SUB:1]] = 4$\\lambda$[[SUB:2]]",
      "$\\lambda$[[SUB:1]] = $\\frac{1}{2}$ $\\lambda$[[SUB:2]]"
    ],
    2,
    "AIPMT 2011 Prelims · De Broglie Hypothesis",
    "E[[SUB:1]] = $\\frac{hc}{\\lambda _{1}}$ and E[[SUB:2]] = $\\frac{hc}{\\lambda _{2}}$\n\n$\\frac{E_{1}}{E_{2}}$ = $\\frac{hc}{\\lambda _{1}}\\times \\frac{\\lambda _{2}}{hc}$ = $\\frac{\\lambda _{2}}{\\lambda _{1}}$\n\n$\\Rightarrow$ $\\frac{25}{50}$ = $\\frac{\\lambda _{2}}{\\lambda _{1}}$\n\n$\\Rightarrow$ $\\frac{1}{2}$ = $\\frac{\\lambda _{2}}{\\lambda _{1}}$ $\\Rightarrow$ $\\lambda _{1}$ = 2$\\lambda _{2}$"
  ],
  [
    "If n = 6, the correct sequence for filling of electrons will be",
    [
      "$ns\\rightarrow (n-2)f\\rightarrow (n-1)d\\rightarrow np$",
      "$ns\\rightarrow (n-1)d\\rightarrow (n-2)f\\rightarrow np$",
      "$ns\\rightarrow (n-2)f\\rightarrow np\\rightarrow (n-1)d$",
      "$ns\\rightarrow np(n-1)d\\rightarrow (n-2)f$"
    ],
    1,
    "AIPMT 2011 Prelims · Electronic Configuration And Nodes",
    "According to the Aufbau principle, orbitals are filled in order of increasing $(n+l)$ value. When two orbitals have the same $(n+l)$ value, the orbital with the lower value of $n$ is filled first.\nFor $n=6$, the orbitals to be filled are:\nFor $6s$ ($ns$): $n+l=6+0=6$\nFor $4f$ ($(n-2)f$): $n+l=4+3=7$\nFor $5d$ ($(n-1)d$): $n+l=5+2=7$\nFor $6p$ ($np$): $n+l=6+1=7$\nAmong the orbitals with $n+l=7$, the energy increases with the principal quantum number $n$:\n$4f<5d<6p$\nThus, the order of filling is:\n$6s\\rightarrow 4f\\rightarrow 5d\\rightarrow 6p$\nwhich corresponds to:\n$ns\\rightarrow (n-2)f\\rightarrow (n-1)d\\rightarrow np$\nHence, the correct option is (A)."
  ],
  [
    "A 0.66 kg ball is moving with a speed of 100 m/s. The associated wavelength will be\n\n(h = 6.6 $\\times$ 10[[SUP:$-$34]] J s)",
    [
      "6.6 $\\times$ 10[[SUP:$-$32]] m",
      "6.6 $\\times$ 10[[SUP:$-$34]] m",
      "1.0 $\\times$ 10[[SUP:$-$35]] m",
      "1.0 $\\times$ 10[[SUP:$-$32]] m"
    ],
    3,
    "AIPMT 2010 Mains · De Broglie Hypothesis",
    "According to the de-Broglie equation, $\\lambda$ = $\\frac{h}{mv}$\n\n$\\therefore$ $\\lambda$ = $\\frac{6.6\\times 10^{-34}}{0.66\\times 100}=1\\times 10^{-35}\\ m$"
  ],
  [
    "Maximum number of electrons in a subshell of an atom is determined by the following",
    [
      "2$l$ + 1",
      "4$l$ $-$ 2",
      "2n[[SUP:2]]",
      "4$l$ + 2"
    ],
    4,
    "AIPMT 2009 · Electronic Configuration And Nodes",
    "Maximum number of electrons in a subshell = 2(2l+1) = 4l + 2"
  ],
  [
    "Which of the following is not permissible arrangement of electrons in an atom ?",
    [
      "n = 5, $l$ = 3, m = 0, s = +1/2",
      "n = 3, $l$ = 2, m = $-$ 3, s = $-$1/2",
      "n = 3, $l$ = 2, m = $-$ 2, s = $-$1/2",
      "n = 4, $l$ = 0, m = 0, s = $-$1/2"
    ],
    2,
    "AIPMT 2009 · Quantum Numbers And Orbitals",
    "In an atom for any value of n, the values of l = 0 to (n-1)\n\nFor a given value of l, the values of m[[SUB:l]] = -$l$ to 0 to +$l$\n\nand the value of s = +1/2 or -1/2\n\nIn option(b), l = 2 and m[[SUB:l]] = -3\n\nThis is not possible. as for l = 2 min value of m[[SUB:l]] = -2"
  ],
  [
    "If uncertainty in position and momentum are equal, then uncertainty in velocity is",
    [
      "$\\frac{1}{m}\\sqrt{\\frac{h}{\\pi}}$",
      "$\\sqrt{\\frac{h}{\\pi}}$",
      "$\\frac{1}{2m}\\sqrt{\\frac{h}{\\pi}}$",
      "$\\sqrt{\\frac{h}{2\\pi}}$"
    ],
    3,
    "AIPMT 2008 · Heisenberg Uncertainty Principle",
    "According to Heisenberg uncertainty principle\n\n$\\Delta p.\\Delta x\\geq \\frac{h}{4\\pi}$ or m$\\Delta v.\\Delta x\\geq \\frac{h}{4\\pi}$\n\n$\\Rightarrow$ (m$\\Delta v$)[[SUP:2]] $\\geq \\frac{h}{4\\pi}$ ($\\because$ $\\Delta x$ = $\\Delta p$)\n\n$\\Rightarrow$ $\\Delta v\\geq$ $\\frac{1}{2m}\\sqrt{\\frac{h}{\\pi}}$"
  ],
  [
    "The measurement of the electron position is associated with an uncertainty in momentum, which is equal to 1 $\\times$ 10[[SUP:$-$18]] g cm s[[SUP:$-$1]]. The uncertainty in electron velocity is (mass of an electron is 9 $\\times$ 10[[SUP:$-$28]] g)",
    [
      "1 $\\times$ 10[[SUP:5]] cm s[[SUP:$-$1]]",
      "1 $\\times$ 10[[SUP:11]] cm s[[SUP:$-$1]]",
      "1 $\\times$ 10[[SUP:9]] cm s[[SUP:$-$1]]",
      "1 $\\times$ 10[[SUP:6]] cm s[[SUP:$-$1]]"
    ],
    3,
    "AIPMT 2008 · Heisenberg Uncertainty Principle",
    "$\\Delta v$ = $\\frac{1\\times 10^{-18}}{9\\times 10^{-28}}=1.1\\times 10^{9}cm\\ s^{-1}$"
  ],
  [
    "Consider the following sets of quantum numbers :\n\n[[TABLE]]\n[[TH]] || n || || l || || m || || s\n(i) || 3 || || 0 || || 0 || || +1/2\n(ii) || 2 || || 2 || || 1 || || +1/2\n(iii) || 4 || || 3 || || -2 || || -1/2\n(iv) || 1 || || 0 || || -1 || || -1/2\n(v) || 3 || || 2 || || 3 || || +1/2\n[[/TABLE]]\n\nWhich of the following sets of quantum number is not possible ?",
    [
      "(i), (ii), (iii) and (iv)",
      "(ii), (iv) and (v)",
      "(i) and (iii)",
      "(ii), (iii) and (iv)"
    ],
    2,
    "AIPMT 2007 · Quantum Numbers And Orbitals",
    "(i) represents an electron in 3s orbital\n\n(ii) is not possible as value of m varies from 0, 1, .... ($n$ -1)\n\n(iii) represents an electron in 4f orbital\n\n(iv) is not possible as value of m varies from -$l$ ... +$l$\n\n(v) is not possible as value of m varies from -$l$ ... +$l$, it can never be grater than $l$"
  ],
  [
    "The orientation of an atomic orbital is governed by",
    [
      "principal quantum number",
      "azimuthal quantum number",
      "spin quantum number",
      "magnetic quantum number."
    ],
    4,
    "AIPMT 2006 · Quantum Numbers And Orbitals",
    "Magnetic quantum number describes the orientation."
  ],
  [
    "Given : The mass of electron is 9.11 $\\times$ 10[[SUP:$-$31]] kg, Planck constant is 6.626 $\\times$ 10[[SUP:$-$34]] J s, the uncertainty involved in the measurement of velocity within a distance of 0.1 $A^{\\circ }$ is",
    [
      "5.79 $\\times$ 10[[SUP:5]] m s[[SUP:$-$1]]",
      "5.79 $\\times$ 10[[SUP:6]] m s[[SUP:$-$1]]",
      "5.79 $\\times$ 10[[SUP:7]] m s[[SUP:$-$1]]",
      "5.79 $\\times$ 10[[SUP:8]] m s[[SUP:$-$1]]"
    ],
    2,
    "AIPMT 2006 · Heisenberg Uncertainty Principle",
    "$\\Delta x.m\\Delta v=h/4\\pi$\n\n0.1 $\\times$ 10[[SUP:-10]] $\\times$ 9.11 $\\times$ 10[[SUP:-31]] $\\times$ $\\Delta v$\n= $\\frac{6.626\\times 10^{-34}}{4\\times 3.143}$\n\n$\\therefore$ $\\Delta v$ = $\\frac{6.626\\times 10^{-34}}{4\\times 3.143\\times 0.1\\times 10^{-10}\\times 9.11\\times 10^{-31}}$\n\n= 5.79 $\\times$ 10[[SUP:6]] m s[[SUP:-1]]"
  ],
  [
    "The energy of second Bohr orbit of the hydrogen atom is $-$328 kJ mol[[SUP:$-$1]]; hence the energy of fourth Bohr orbit would be",
    [
      "$-$ 41 kJ mol[[SUP:$-$1]]",
      "$-$82 kJ mol[[SUP:$-$1]]",
      "$-$164 kJ mol[[SUP:$-$1]]",
      "$-$1312 kJ mol[[SUP:$-$1]]"
    ],
    2,
    "AIPMT 2005 · Bohrs Model For Hydrogen Atom",
    "E[[SUB:n]] = -K$(\\frac{Z}{n})^{2}$\n\nZ = 1; n = 2\n\nE[[SUB:2]] = $\\frac{-K\\times 1}{4}$$\\Rightarrow$ E[[SUB:2]] = -328 kJ mol[[SUP:-1]];\n\nK = 4 $\\times$ 328\n\nE[[SUB:4]] = $\\frac{-K\\times 1}{16}$ $\\Rightarrow$ E[[SUB:4]] = -4 $\\times$ 328 $\\frac{1}{16}$\n\n= -82 kJ mol[[SUP:-1]]"
  ],
  [
    "The frequency of radiation emitted when the electron falls from n = 4 to n = 1 in hydrogen atom will be (Given ionization energy of H = 2.18 $\\times$ 10[[SUP:$-$18]] J atom[[SUP:$-$1]] and h = 6.625 $\\times$ 10[[SUP:$-$34]] J s)",
    [
      "1.54 $\\times$ 10[[SUP:15]] s[[SUP:$-$1]]",
      "1.03 $\\times$ 10[[SUP:15]] s[[SUP:$-$1]]",
      "3.08 $\\times$ 10[[SUP:15]] s[[SUP:$-$1]]",
      "2.00 $\\times$ 10[[SUP:15]] s[[SUP:$-$1]]"
    ],
    3,
    "AIPMT 2004 · Hydrogen Spectrum",
    "E = h$v$ or $v$ = E/h\n\nFor H atom, E = $\\frac{-21.76\\times 10^{-19}}{n^{2}}J\\ atm^{-1}$\n\n$\\Delta E=-21.76\\times 10^{-19}(\\frac{1}{4^{2}}-\\frac{1}{1^{2}})$\n\n= 20.40 $\\times$ 10[[SUP:-19]] J atm[[SUP:-1]]\n\n$v$ = $\\frac{20.40\\times 10^{-19}}{6.626\\times 10^{-34}}$ = 3.079 $\\times$ 10[[SUP:15]] s[[SUP:-1]]"
  ],
  [
    "The value of Planck's constant is 6.63 $\\times$ 10[[SUP:$-$34]] J s.\n\nThe velocity of light is 3.0 $\\times$ 10[[SUP:8]] m s[[SUP:$-$1]]. Which value is closest to the wavelength in nanometers of a quantum of light with frequency of 8 $\\times$ 10[[SUP:15]] s[[SUP:$-$1]] ?",
    [
      "2 $\\times$ 10[[SUP:$-$25]]",
      "5 $\\times$ 10[[SUP:$-$18]]",
      "$4\\times 10^{1}$",
      "3 $\\times$ 10[[SUP:7]]"
    ],
    3,
    "AIPMT 2003 · De Broglie Hypothesis",
    "$v$ = c/$\\lambda$\n\n$\\lambda$ = $\\frac{c}{v}$ = $\\frac{3\\times 10^{8}}{8\\times 10^{15}}$ = 37.5 $\\times$ 10[[SUP:-9]] m\n\n= 37.5 nm $\\approx$ $4\\times 10^{1}$ nm"
  ],
  [
    "In hydrogen atom, energy of first excited state is $-$ 3.4 eV. Then find out K.E. of same orbit of hydrogen atom",
    [
      "+3.4 eV",
      "+6.8 eV",
      "$-$ 13.6 eV",
      "+13.6 eV"
    ],
    1,
    "AIPMT 2002 · Bohrs Model For Hydrogen Atom",
    "K.E = 1/2 mv[[SUP:2]]\n\n= $(\\frac{\\pi e^{2}}{nh})^{2}\\times 2m$ [ $\\because$ v = $\\frac{2\\pi e^{2}}{nh}$]\n\n$\\therefore$ Total energy = E[[SUB:n]] = $\\frac{-2\\pi ^{2}me^{4}}{n^{2}h^{2}}$\n\n= -$(\\frac{\\pi e^{2}}{nh})^{2}$ $\\times$ 2m = -K.E\n\n$\\therefore$ K.E = - E[[SUB:n]]\n\nEnergy of first excited state is -3.4 eV\n\n$\\therefore$ Kinetic energy of the same orbit (n = 2) will be +3.4 ev"
  ],
  [
    "The following quantum numbers are possible for how many orbitals :\n\nn = 3, $l$ = 2, m = +2 ?",
    [
      "1",
      "2",
      "3",
      "4"
    ],
    1,
    "AIPMT 2001 · Quantum Numbers And Orbitals",
    "n = 3, l = 2, m = +2\n\nIt shows one of the five d-orbitals(3d)"
  ],
  [
    "For given energy, E = 3.03 $\\times$ 10[[SUP:$-$19]] Joules corresponding wavelength is (h = 6.626 $\\times$ 10[[SUP:$-$34]] J sec, c = 3 $\\times$ 10[[SUP:8]] m/sec)",
    [
      "65.6 nm",
      "6.56 nm",
      "3.4 nm",
      "656 nm"
    ],
    4,
    "AIPMT 2000 · Photoelectric Effect",
    "E = $\\frac{hc}{\\lambda}$\n\n$\\Rightarrow \\lambda$ = $\\frac{6.6\\times 10^{-34}\\times 3\\times 10^{8}}{3.03\\times 10^{-19}}$\n\n= 656 nm"
  ],
  [
    "Isoelectronic species are",
    [
      "CO, CN[[SUP:$-$]], NO[[SUP:+]], C${}_{2}^{2-}$",
      "CO[[SUP:$-$]], CN, NO,",
      "$C^{-}_{2}$",
      "CO, CN, NO, C[[SUB:2]]"
    ],
    1,
    "AIPMT 2000 · Electronic Configuration And Nodes",
    "No. of electrons CO = CN[[SUP:-]] = NO[[SUP:+]] = $C^{2-}_{2}$ = 14, So these are isoelectronics."
  ],
  [
    "The uncertainty in momentum of an electron is $1\\times 10^{-5}\\ \\mathrm{kg}\\ \\mathrm{m}/\\mathrm{s}$. The uncertainty in its position will be ($h=6.62\\times 10^{-34}\\ \\mathrm{kg}\\ \\mathrm{m}^{2}/\\mathrm{s}$)",
    [
      "$1.05\\times 10^{-28}\\ \\mathrm{m}$",
      "$1.05\\times 10^{-26}\\ \\mathrm{m}$",
      "$5.27\\times 10^{-30}\\ \\mathrm{m}$",
      "$5.25\\times 10^{-28}\\ \\mathrm{m}$"
    ],
    3,
    "AIPMT 1999 · Heisenberg Uncertainty Principle",
    "Heisenberg's uncertainty principle: $\\Delta x\\cdot \\Delta p\\geq \\frac{h}{4\\pi}$\n$\\Delta x=\\frac{h}{4\\pi \\ \\Delta p}=\\frac{6.62\\times 10^{-34}}{4\\times 3.14\\times 1\\times 10^{-5}}$\n$\\Delta x=\\frac{6.62\\times 10^{-34}}{1.256\\times 10^{-4}}=5.27\\times 10^{-30}\\ \\mathrm{m}$"
  ],
  [
    "Who modified Bohr's theory by introducing elliptical orbits for electron path?",
    [
      "Hund",
      "Thomson",
      "Rutherford",
      "Sommerfeld"
    ],
    4,
    "AIPMT 1999 · Bohrs Model For Hydrogen Atom",
    "Sommerfeld extended Bohr's model: besides circular orbits, electrons can move in elliptical orbits, which introduced the azimuthal quantum number.\nHund gave the rule of maximum multiplicity, Thomson the plum-pudding model and Rutherford the nuclear model of the atom."
  ],
  [
    "The de-Broglie wavelength of a particle with mass $1\\ \\mathrm{g}$ and velocity $100\\ \\mathrm{m}/\\mathrm{s}$ is",
    [
      "$6.63\\times 10^{-33}\\ \\mathrm{m}$",
      "$6.63\\times 10^{-34}\\ \\mathrm{m}$",
      "$6.63\\times 10^{-35}\\ \\mathrm{m}$",
      "$6.65\\times 10^{-36}\\ \\mathrm{m}$"
    ],
    1,
    "AIPMT 1999 · De Broglie Hypothesis",
    "Given: $m=1\\ \\mathrm{g}=10^{-3}\\ \\mathrm{kg}$, $v=100\\ \\mathrm{m}/\\mathrm{s}$, $h=6.63\\times 10^{-34}\\ \\mathrm{J}\\ \\mathrm{s}$.\n$\\lambda =\\frac{h}{mv}=\\frac{6.63\\times 10^{-34}}{10^{-3}\\times 100}=6.63\\times 10^{-33}\\ \\mathrm{m}$"
  ],
  [
    "Which of the following configuration is correct for iron?",
    [
      "$1s^{2},2s^{2}2p^{6},3s^{2}3p^{6}3d^{5}$",
      "$1s^{2},2s^{2}2p^{6},3s^{2}3p^{6},4s^{2}3d^{5}$",
      "$1s^{2},2s^{2}2p^{6},3s^{2}3p^{6},4s^{2}3d^{7}$",
      "$1s^{2},2s^{2}2p^{6},3s^{2}3p^{6},3d^{6},4s^{2}$"
    ],
    4,
    "AIPMT 1999 · Electronic Configuration And Nodes",
    "Iron has atomic number $Z=26$, so 26 electrons are filled according to the Aufbau principle.\nFilling order: $1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}\\ 3p^{6}\\ 4s^{2}\\ 3d^{6}$ (total $2+8+8+2+6=26$).\nWritten shell by shell: $1s^{2},2s^{2}2p^{6},3s^{2}3p^{6},3d^{6},4s^{2}$, i.e. $[\\mathrm{Ar}]\\ 3d^{6}4s^{2}$.\nThe other configurations contain 23, 25 and 27 electrons, so they cannot be of iron."
  ],
  [
    "Which one is not paramagnetic among the following? [Atomic number : Be = 4, Ne = 10, As = 33, Cl = 17]",
    [
      "$\\mathrm{Cl}^{-}$",
      "$\\mathrm{Be}^{+}$",
      "$\\mathrm{Ne}^{2+}$",
      "$\\mathrm{As}^{+}$"
    ],
    1,
    "AIPMT 1998 · Electronic Configuration And Nodes",
    "A species is paramagnetic if it has at least one unpaired electron.\n$\\mathrm{Cl}^{-}$ (18 electrons): $1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}\\ 3p^{6}$, all electrons paired → diamagnetic.\n$\\mathrm{Be}^{+}$ (3 electrons): $1s^{2}\\ 2s^{1}$ → 1 unpaired electron.\n$\\mathrm{Ne}^{2+}$ (8 electrons): $1s^{2}\\ 2s^{2}\\ 2p^{4}$ → 2 unpaired electrons.\n$\\mathrm{As}^{+}$ (32 electrons): $[\\mathrm{Ar}]\\ 3d^{10}\\ 4s^{2}\\ 4p^{2}$ → 2 unpaired electrons.\nSo only $\\mathrm{Cl}^{-}$ is not paramagnetic."
  ],
  [
    "Bohr radius for the hydrogen atom ($n=1$) is approximately $0.530\\ \\mathrm{A}\\circ$. The radius for the first excited state ($n=2$) orbit is (in $\\mathrm{A}\\circ$)",
    [
      "0.13",
      "1.06",
      "4.77",
      "2.12"
    ],
    4,
    "AIPMT 1998 · Bohrs Model For Hydrogen Atom",
    "For a hydrogen-like species $r_{n}=r_{1}\\frac{n^{2}}{Z}$; for hydrogen $Z=1$, so $r_{n}\\propto n^{2}$.\n$r_{2}=r_{1}\\times 2^{2}=0.530\\times 4=2.12\\ \\mathrm{A}\\circ$"
  ],
  [
    "The position of both, an electron and a helium atom is known within $1.0\\ \\mathrm{mm}$. Further the momentum of the electron is known within $5.0\\times 10^{-26}\\ \\mathrm{kg}\\ \\mathrm{m}\\ \\mathrm{s}^{-1}$. The minimum uncertainty in the measurement of the momentum of the helium atom is",
    [
      "$50\\ \\mathrm{kg}\\ \\mathrm{m}\\ \\mathrm{s}^{-1}$",
      "$80\\ \\mathrm{kg}\\ \\mathrm{m}\\ \\mathrm{s}^{-1}$",
      "$80\\times 10^{-26}\\ \\mathrm{kg}\\ \\mathrm{m}\\ \\mathrm{s}^{-1}$",
      "$5.0\\times 10^{-26}\\ \\mathrm{kg}\\ \\mathrm{m}\\ \\mathrm{s}^{-1}$"
    ],
    4,
    "AIPMT 1998 · Heisenberg Uncertainty Principle",
    "Heisenberg's uncertainty principle: $\\Delta x\\cdot \\Delta p\\geq \\frac{h}{4\\pi}$.\nThe minimum $\\Delta p=\\frac{h}{4\\pi \\ \\Delta x}$ depends only on $\\Delta x$, not on the mass of the particle.\nBoth particles have the same $\\Delta x$, so the minimum uncertainty in momentum is the same for both.\n$\\Delta p_{\\mathrm{He}}=\\Delta p_{e}=5.0\\times 10^{-26}\\ \\mathrm{kg}\\ \\mathrm{m}\\ \\mathrm{s}^{-1}$"
  ],
  [
    "The ion that is isoelectronic with CO is",
    [
      "$\\mathrm{CN}^{-}$",
      "$\\mathrm{N}_{2}^{+}$",
      "$\\mathrm{O}^{2-}$",
      "$\\mathrm{N}_{2}^{-}$"
    ],
    1,
    "AIPMT 1997 · Electronic Configuration And Nodes",
    "Electrons in CO $=6+8=14$\n$\\mathrm{CN}^{-}$: $6+7+1=14$; $\\mathrm{N}_{2}^{+}$: $14-1=13$; $\\mathrm{O}^{2-}$: $8+2=10$; $\\mathrm{N}_{2}^{-}$: $14+1=15$\nOnly $\\mathrm{CN}^{-}$ has 14 electrons, the same as CO."
  ],
  [
    "What will be the longest wavelength line in Balmer series of spectrum?",
    [
      "$546\\ \\mathrm{nm}$",
      "$656\\ \\mathrm{nm}$",
      "$566\\ \\mathrm{nm}$",
      "$556\\ \\mathrm{nm}$"
    ],
    2,
    "AIPMT 1996 · Hydrogen Spectrum",
    "Balmer lines end at $n_{1}=2$; the longest wavelength (smallest energy gap) is for the transition $n_{2}=3\\rightarrow n_{1}=2$.\n$\\frac{1}{\\lambda}=R_{H}(\\frac{1}{2^{2}}-\\frac{1}{3^{2}})=1.097\\times 10^{7}\\times \\frac{5}{36}\\ \\mathrm{m}^{-1}$\n$\\lambda =\\frac{36}{5\\times 1.097\\times 10^{7}}\\ \\mathrm{m}=6.56\\times 10^{-7}\\ \\mathrm{m}=656\\ \\mathrm{nm}$"
  ],
  [
    "In a Bohr's model of an atom, when an electron jumps from $n=1$ to $n=3$, how much energy will be emitted or absorbed?",
    [
      "$2.389\\times 10^{-12}$ ergs",
      "$0.239\\times 10^{-10}$ ergs",
      "$2.15\\times 10^{-11}$ ergs",
      "$0.1936\\times 10^{-10}$ ergs"
    ],
    4,
    "AIPMT 1996 · Bohrs Model For Hydrogen Atom",
    "For the hydrogen atom, $E_{n}=-\\frac{2.18\\times 10^{-11}}{n^{2}}\\ \\mathrm{erg}$\n$\\Delta E=E_{3}-E_{1}=2.18\\times 10^{-11}(1-\\frac{1}{9})=2.18\\times 10^{-11}\\times \\frac{8}{9}\\ \\mathrm{erg}$\n$\\Delta E=1.94\\times 10^{-11}\\ \\mathrm{erg}\\approx 0.1936\\times 10^{-10}\\ \\mathrm{erg}$\nThe electron moves to a higher orbit, so this energy is absorbed."
  ],
  [
    "Uncertainty in position of an electron (mass $=9.1\\times 10^{-28}\\ \\mathrm{g}$) moving with a velocity of $3\\times 10^{4}\\ \\mathrm{cm}/\\mathrm{s}$ accurate upto $0.001\\%$ will be (Use $h/(4\\pi )$ in uncertainty expression where $h=6.626\\times 10^{-27}$ erg second)",
    [
      "$5.76\\ \\mathrm{cm}$",
      "$7.68\\ \\mathrm{cm}$",
      "$1.93\\ \\mathrm{cm}$",
      "$3.84\\ \\mathrm{cm}$"
    ],
    3,
    "AIPMT 1995 · Heisenberg Uncertainty Principle",
    "Uncertainty in velocity $\\Delta v=3\\times 10^{4}\\times \\frac{0.001}{100}=0.3\\ \\mathrm{cm}\\ \\mathrm{s}^{-1}$\nBy the uncertainty principle, $\\Delta x=\\frac{h}{4\\pi m\\ \\Delta v}=\\frac{6.626\\times 10^{-27}}{4\\times 3.14\\times 9.1\\times 10^{-28}\\times 0.3}$\n$\\Delta x=\\frac{6.626\\times 10^{-27}}{3.43\\times 10^{-27}}=1.93\\ \\mathrm{cm}$"
  ],
  [
    "The radius of hydrogen atom in the ground state is $0.53\\ \\mathrm{A}\\circ$. The radius of $\\mathrm{Li}^{2+}$ ion (atomic number $=3$) in a similar state is",
    [
      "$0.53\\ \\mathrm{A}\\circ$",
      "$1.06\\ \\mathrm{A}\\circ$",
      "$0.17\\ \\mathrm{A}\\circ$",
      "$0.265\\ \\mathrm{A}\\circ$"
    ],
    3,
    "AIPMT 1995 · Bohrs Model For Hydrogen Atom",
    "For a hydrogen-like species, $r_{n}=0.53\\ \\frac{n^{2}}{Z}\\ \\mathrm{A}\\circ$\nFor $\\mathrm{Li}^{2+}$ in the ground state, $n=1$ and $Z=3$.\n$r=\\frac{0.53\\times 1^{2}}{3}=0.177\\ \\mathrm{A}\\circ \\approx 0.17\\ \\mathrm{A}\\circ$"
  ],
  [
    "For which of the following sets of four quantum numbers, an electron will have the highest energy?",
    [
      "$n=3,\\ l=2,\\ m=1,\\ s=+1/2$",
      "$n=4,\\ l=2,\\ m=-1,\\ s=+1/2$",
      "$n=4,\\ l=1,\\ m=0,\\ s=-1/2$",
      "$n=5,\\ l=0,\\ m=0,\\ s=-1/2$"
    ],
    2,
    "AIPMT 1994 · Quantum Numbers And Orbitals",
    "In a multi-electron atom the energy of an orbital increases with $(n+l)$; for equal $(n+l)$, the one with larger $n$ is higher.\n(1) $3d$: $n+l=5$; (2) $4d$: $n+l=6$; (3) $4p$: $n+l=5$; (4) $5s$: $n+l=5$\nThe $4d$ electron, with the largest $(n+l)=6$, has the highest energy."
  ],
  [
    "Which one of the following is not isoelectronic with $\\mathrm{O}^{2-}$?",
    [
      "$\\mathrm{Tl}^{+}$",
      "$\\mathrm{Na}^{+}$",
      "$\\mathrm{N}^{3-}$",
      "$\\mathrm{F}^{-}$"
    ],
    1,
    "AIPMT 1994 · Electronic Configuration And Nodes",
    "$\\mathrm{O}^{2-}$ has $8+2=10$ electrons.\n$\\mathrm{Na}^{+}$: $11-1=10$; $\\mathrm{N}^{3-}$: $7+3=10$; $\\mathrm{F}^{-}$: $9+1=10$\n$\\mathrm{Tl}^{+}$ ($Z=81$) has $81-1=80$ electrons, so it is not isoelectronic with $\\mathrm{O}^{2-}$."
  ],
  [
    "Electronic configuration of calcium atom can be written as",
    [
      "$[\\mathrm{Ne}]\\ 4p^{2}$",
      "$[\\mathrm{Ar}]\\ 4s^{2}$",
      "$[\\mathrm{Ne}]\\ 4s^{2}$",
      "$[\\mathrm{Kr}]\\ 4p^{2}$"
    ],
    2,
    "AIPMT 1992 · Electronic Configuration And Nodes",
    "Calcium has $Z=20$: $1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}\\ 3p^{6}\\ 4s^{2}$\nThe first 18 electrons ($1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}\\ 3p^{6}$) are the argon core.\nSo the configuration is $[\\mathrm{Ar}]\\ 4s^{2}$."
  ],
  [
    "The energy of an electron in the $n^{\\text{th}}$ Bohr orbit of hydrogen atom is",
    [
      "$\\frac{13.6}{n^{4}}\\ \\mathrm{eV}$",
      "$\\frac{13.6}{n^{3}}\\ \\mathrm{eV}$",
      "$\\frac{13.6}{n^{2}}\\ \\mathrm{eV}$",
      "$\\frac{13.6}{n}\\ \\mathrm{eV}$"
    ],
    3,
    "AIPMT 1992 · Bohrs Model For Hydrogen Atom",
    "Bohr's theory gives $E_{n}=-\\frac{13.6\\ Z^{2}}{n^{2}}\\ \\mathrm{eV}$ for a hydrogen-like species.\nFor hydrogen ($Z=1$): $E_{n}=-\\frac{13.6}{n^{2}}\\ \\mathrm{eV}$, so the energy varies as $\\frac{1}{n^{2}}$.\nThe minus sign only shows that the electron is bound to the nucleus; the magnitude is $\\frac{13.6}{n^{2}}\\ \\mathrm{eV}$."
  ],
  [
    "If an isotope of hydrogen has two neutrons in its atom, its atomic number and atomic mass number will respectively be",
    [
      "2 and 1",
      "3 and 1",
      "1 and 1",
      "1 and 3"
    ],
    4,
    "AIPMT 1992 · Thomsons Model And Rutherfords Model",
    "Atomic number $Z$ = number of protons; every hydrogen atom has one proton, so $Z=1$.\nMass number $A$ = protons + neutrons $=1+2=3$\nThis isotope is tritium, ${}_{1}^{3}\\mathrm{H}$."
  ],
  [
    "In a given atom no two electrons can have the same values for all the four quantum numbers. This is called",
    [
      "Hund's Rule",
      "Aufbau principle",
      "Uncertainty principle",
      "Pauli's Exclusion principle."
    ],
    4,
    "AIPMT 1991 · Quantum Numbers And Orbitals",
    "Pauli's exclusion principle: no two electrons in an atom can have the same set of all four quantum numbers; so an orbital holds at most two electrons, with opposite spins.\nHund's rule is about pairing in degenerate orbitals, the Aufbau principle about the order of filling, and the uncertainty principle about $\\Delta x\\cdot \\Delta p$."
  ],
  [
    "For azimuthal quantum number $l=3$, the maximum number of electrons will be",
    [
      "2",
      "6",
      "0",
      "14"
    ],
    4,
    "AIPMT 1991 · Quantum Numbers And Orbitals",
    "$l=3$ is an $f$ subshell; number of orbitals $=2l+1=7$.\nEach orbital holds 2 electrons.\nMaximum number of electrons $=2(2l+1)=2\\times 7=14$"
  ],
  [
    "The order of filling of electrons in the orbitals of an atom will be",
    [
      "$3d,\\ 4s,\\ 4p,\\ 4d,\\ 5s$",
      "$4s,\\ 3d,\\ 4p,\\ 5s,\\ 4d$",
      "$5s,\\ 4p,\\ 3d,\\ 4d,\\ 5s$",
      "$3d,\\ 4p,\\ 4s,\\ 4d,\\ 5s$"
    ],
    2,
    "AIPMT 1991 · Electronic Configuration And Nodes",
    "Aufbau principle with the $(n+l)$ rule: orbitals fill in increasing order of $(n+l)$; for equal $(n+l)$, the orbital with lower $n$ fills first.\n$(n+l)$: $4s=4$; $3d=5$, $4p=5$, $5s=5$; $4d=6$\nOrder of filling: $4s,\\ 3d,\\ 4p,\\ 5s,\\ 4d$"
  ],
  [
    "The electronic configuration of Cu (atomic number 29) is",
    [
      "$1s^{2},\\ 2s^{2}\\ 2p^{6},\\ 3s^{2}\\ 3p^{6},\\ 4s^{2}\\ 3d^{9}$",
      "$1s^{2},\\ 2s^{2}\\ 2p^{6},\\ 3s^{2}\\ 3p^{6}\\ 3d^{10},\\ 4s^{1}$",
      "$1s^{2},\\ 2s^{2}\\ 2p^{6},\\ 3s^{2}\\ 3p^{6},\\ 4s^{2}\\ 4p^{6},\\ 5s^{2}\\ 5p^{1}$",
      "$1s^{2},\\ 2s^{2}\\ 2p^{6},\\ 3s^{2}\\ 3p^{6},\\ 4s^{2}\\ 4p^{6}\\ 3d^{3}$"
    ],
    2,
    "AIPMT 1991 · Electronic Configuration And Nodes",
    "The Aufbau order alone would give $[\\mathrm{Ar}]\\ 3d^{9}\\ 4s^{2}$.\nA completely filled $d$ subshell is extra stable (symmetry and larger exchange energy), so one $4s$ electron goes into $3d$.\nActual configuration of Cu: $1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}\\ 3p^{6}\\ 3d^{10}\\ 4s^{1}$"
  ],
  [
    "The total number of electrons that can be accommodated in all the orbitals having principal quantum number 2 and azimuthal quantum number 1 are",
    [
      "2",
      "4",
      "6",
      "8"
    ],
    3,
    "AIPMT 1990 · Quantum Numbers And Orbitals",
    "$n=2,\\ l=1$ is the $2p$ subshell.\n$m=-1,0,+1$ gives 3 orbitals, each holding 2 electrons.\nTotal electrons $=3\\times 2=6$"
  ],
  [
    "An ion has 18 electrons in the outermost shell, it is",
    [
      "$\\mathrm{Cu}^{+}$",
      "$\\mathrm{Th}^{4+}$",
      "$\\mathrm{Cs}^{+}$",
      "$\\mathrm{K}^{+}$"
    ],
    1,
    "AIPMT 1990 · Electronic Configuration And Nodes",
    "$\\mathrm{Cu}^{+}$ (28 electrons): $1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}\\ 3p^{6}\\ 3d^{10}$; its outermost shell ($n=3$) has $2+6+10=18$ electrons.\n$\\mathrm{K}^{+}$: outermost shell $3s^{2}\\ 3p^{6}$, 8 electrons.\n$\\mathrm{Cs}^{+}$: outermost shell $5s^{2}\\ 5p^{6}$, 8 electrons.\n$\\mathrm{Th}^{4+}$ (radon core): outermost shell $6s^{2}\\ 6p^{6}$, 8 electrons."
  ],
  [
    "Which of the following statements do not form a part of Bohr's model of hydrogen atom?",
    [
      "Energy of the electrons in the orbits are quantized.",
      "The electron in the orbit nearest the nucleus has the lowest energy.",
      "Electrons revolve in different orbits around the nucleus.",
      "The position and velocity of the electrons in the orbit cannot be determined simultaneously."
    ],
    4,
    "AIPMT 1989 · Bohrs Model For Hydrogen Atom",
    "Bohr's postulates: electrons revolve in fixed circular orbits, each orbit has a definite (quantized) energy, and the orbit nearest the nucleus has the lowest energy. So statements (1), (2) and (3) are part of the model.\nStatement (4) is Heisenberg's uncertainty principle (1927). It contradicts Bohr's picture of an electron moving in a definite orbit with a definite velocity."
  ],
  [
    "Number of unpaired electrons in $\\mathrm{N}^{2+}$ is/are",
    [
      "2",
      "0",
      "1",
      "3"
    ],
    3,
    "AIPMT 1989 · Electronic Configuration And Nodes",
    "N ($Z=7$) has 7 electrons, so $\\mathrm{N}^{2+}$ has 5 electrons.\nConfiguration of $\\mathrm{N}^{2+}$: $1s^{2}\\ 2s^{2}\\ 2p^{1}$, which has 1 unpaired electron.\n(Read as the molecular ion $\\mathrm{N}_{2}^{+}$, with 13 electrons and a single electron in $\\sigma 2p_{z}$, the answer is also 1.)"
  ],
  [
    "The maximum number of electrons in a subshell is given by the expression",
    [
      "$4l-2$",
      "$4l+2$",
      "$2l+2$",
      "$2n^{2}$"
    ],
    2,
    "AIPMT 1989 · Quantum Numbers And Orbitals",
    "A subshell with azimuthal quantum number $l$ has $(2l+1)$ orbitals.\nEach orbital holds at most 2 electrons, so the maximum is $2(2l+1)=4l+2$.\n$2n^{2}$ is the maximum for a whole shell, not a subshell."
  ],
  [
    "The spectrum of He is expected to be similar to that",
    [
      "H",
      "$\\mathrm{Li}^{+}$",
      "Na",
      "$\\mathrm{He}^{+}$"
    ],
    2,
    "AIPMT 1988 · Hydrogen Spectrum",
    "The line spectrum of a species depends on the number of electrons it has.\nHe has 2 electrons; $\\mathrm{Li}^{+}$ has $3-1=2$ electrons, so the two are isoelectronic and give similar spectra.\nH and $\\mathrm{He}^{+}$ are one-electron species and Na has 11 electrons."
  ],
  [
    "The number of spherical nodes in $3p$ orbitals are/is",
    [
      "one",
      "three",
      "none",
      "two"
    ],
    1,
    "AIPMT 1988 · Electronic Configuration And Nodes",
    "Number of spherical (radial) nodes $=n-l-1$\nFor a $3p$ orbital, $n=3$ and $l=1$.\nSpherical nodes $=3-1-1=1$"
  ],
  [
    "If $r$ is the radius of the first orbit, the radius of $n^{\\text{th}}$ orbit of H-atom is given by",
    [
      "$r_{0}n^{2}$",
      "$r_{0}n$",
      "$r_{0}/n$",
      "$r_{0}^{2}n^{2}$"
    ],
    1,
    "AIPMT 1988 · Bohrs Model For Hydrogen Atom",
    "In Bohr's model, $r_{n}=0.529\\ \\frac{n^{2}}{Z}\\ \\mathrm{A}\\circ$, so $r_{n}\\propto \\frac{n^{2}}{Z}$.\nFor H ($Z=1$) the first orbit ($n=1$) has radius $r_{0}$ (the $r$ of the question).\nHence $r_{n}=r_{0}\\ n^{2}$"
  ]
];

export const chem02Pyqs: Question[] = buildChapterPyqs('chem-ch2', RAW_PYQS);
