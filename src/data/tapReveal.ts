export type TapRevealSubjectId = 'biology' | 'chemistry' | 'physics';

export type OrganicConversionTopicId =
  | 'haloalkanes'
  | 'alcohols'
  | 'aldehydes'
  | 'amines'
  | 'hydrocarbons';

export interface TapRevealAnswerSlot {
  /** Sequential NCERT reaction blank number (1..328) */
  num: number;
  /** Path to crisp watermark-free answer image */
  answerImg: string;
}

export interface TapRevealCard {
  id: string;
  order: number;
  subject: TapRevealSubjectId;
  deckId: string;
  topicId: OrganicConversionTopicId;
  title: string;
  questionImg: string;
  answers: TapRevealAnswerSlot[];
}

export interface TapRevealTopicMeta {
  id: OrganicConversionTopicId;
  label: string;
  shortLabel: string;
  rangeLabel: string;
}

export interface TapRevealDeckMeta {
  id: string;
  subject: TapRevealSubjectId;
  title: string;
  subtitle: string;
  status: 'ready' | 'coming-soon';
  totalBlanks: number;
  totalCards: number;
}

export const TAP_REVEAL_SUBJECTS: {
  id: TapRevealSubjectId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'biology',
    label: 'Biology PDF',
    shortLabel: 'Biology',
    description:
      'Interactive NCERT Biology PDF chapters with AI-powered NEET keyword masking and custom user masking',
  },
  {
    id: 'chemistry',
    label: 'Chemistry',
    shortLabel: 'Chemistry',
    description: 'Organic reaction conversions, named reactions, inorganic trends & physical formulas',
  },
  {
    id: 'physics',
    label: 'Physics',
    shortLabel: 'Physics',
    description: 'Chapterwise NCERT formulas, laws, units & derivation recall decks',
  },
];

export const TAP_REVEAL_DECKS: TapRevealDeckMeta[] = [
  {
    id: 'biology-ncert-pdf',
    subject: 'biology',
    title: 'NCERT Biology PDF Tap-to-Reveal',
    subtitle: 'Ch. 1: The Living World live with AI Auto-Mask + Custom User Masks',
    status: 'ready',
    totalBlanks: 78,
    totalCards: 1,
  },
  {
    id: 'organic-conversions',
    subject: 'chemistry',
    title: 'NCERT Organic Chemistry Conversions',
    subtitle: 'Complete sequential reactions (1) to (328) — Class XI & XII NCERT',
    status: 'ready',
    totalBlanks: 328,
    totalCards: 220,
  },
  {
    id: 'inorganic-reactions',
    subject: 'chemistry',
    title: 'Inorganic Reactions & Trends',
    subtitle: 'p-Block, d & f-Block, Coordination Compounds',
    status: 'coming-soon',
    totalBlanks: 0,
    totalCards: 0,
  },
  {
    id: 'physical-formulas',
    subject: 'chemistry',
    title: 'Physical Chemistry Formula Drill',
    subtitle: 'Thermodynamics, Electrochemistry, Kinetics & Solutions',
    status: 'coming-soon',
    totalBlanks: 0,
    totalCards: 0,
  },
  {
    id: 'physics-formulas',
    subject: 'physics',
    title: 'NCERT Physics Formula Recall',
    subtitle: 'Upload your Physics formula PDFs anytime to unlock',
    status: 'coming-soon',
    totalBlanks: 0,
    totalCards: 0,
  },
];

export const ORGANIC_CONVERSION_TOPICS: TapRevealTopicMeta[] = [
  {
    id: 'haloalkanes',
    label: 'Haloalkanes & Haloarenes',
    shortLabel: 'Haloalkanes',
    rangeLabel: '(1)–(31)',
  },
  {
    id: 'alcohols',
    label: 'Alcohols, Phenols & Ethers',
    shortLabel: 'Alcohols & Ethers',
    rangeLabel: '(32)–(103)',
  },
  {
    id: 'aldehydes',
    label: 'Aldehydes, Ketones & Carboxylic Acids',
    shortLabel: 'Carbonyls & Acids',
    rangeLabel: '(104)–(183), (327)–(328)',
  },
  {
    id: 'amines',
    label: 'Amines & Diazonium Salts',
    shortLabel: 'Amines',
    rangeLabel: '(184)–(230)',
  },
  {
    id: 'hydrocarbons',
    label: 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)',
    shortLabel: 'Hydrocarbons',
    rangeLabel: '(231)–(326)',
  },
];

const RAW_ORGANIC_BLOCKS: readonly [number, OrganicConversionTopicId, string, readonly number[]][] = [
  [
    1,
    "haloalkanes",
    "Preparation of Haloalkanes from Alcohols (HX, PX3, PCl5, SOCl2)",
    [
      1,
      2,
      3,
      4,
      5,
      6
    ]
  ],
  [
    2,
    "haloalkanes",
    "Free Radical Chlorination of Butane",
    [
      7
    ]
  ],
  [
    3,
    "haloalkanes",
    "Markovnikov Addition of HI to Propene",
    [
      8
    ]
  ],
  [
    4,
    "haloalkanes",
    "Addition of Bromine to Ethene (Test for Unsaturation)",
    [
      9
    ]
  ],
  [
    5,
    "haloalkanes",
    "Finkelstein Reaction (Halogen Exchange)",
    [
      10
    ]
  ],
  [
    6,
    "haloalkanes",
    "Swarts Reaction (Synthesis of Alkyl Fluorides)",
    [
      11
    ]
  ],
  [
    7,
    "haloalkanes",
    "Electrophilic Halogenation of Toluene",
    [
      12
    ]
  ],
  [
    8,
    "haloalkanes",
    "Diazotisation & Sandmeyer Reaction",
    [
      13,
      14
    ]
  ],
  [
    9,
    "haloalkanes",
    "Synthesis of Iodobenzene from Diazonium Salt",
    [
      15
    ]
  ],
  [
    10,
    "haloalkanes",
    "Nucleophilic Substitution of 2-Bromo-2-methylpropane",
    [
      16
    ]
  ],
  [
    11,
    "haloalkanes",
    "Dehydrohalogenation of 2-Bromopentane (Zaitsev Rule)",
    [
      17
    ]
  ],
  [
    12,
    "haloalkanes",
    "Preparation of Grignard Reagent",
    [
      18
    ]
  ],
  [
    13,
    "haloalkanes",
    "Hydrolysis of Grignard Reagent (Alkane Formation)",
    [
      19
    ]
  ],
  [
    14,
    "haloalkanes",
    "Wurtz Reaction",
    [
      20
    ]
  ],
  [
    15,
    "haloalkanes",
    "Dow’s Process (Chlorobenzene to Phenol)",
    [
      21
    ]
  ],
  [
    16,
    "haloalkanes",
    "Nucleophilic Substitution in Nitrochlorobenzenes (SNAr)",
    [
      22,
      23
    ]
  ],
  [
    17,
    "haloalkanes",
    "Hydrolysis of 2,4,6-Trinitrochlorobenzene (Picric Acid)",
    [
      24
    ]
  ],
  [
    18,
    "haloalkanes",
    "Chlorination of Chlorobenzene",
    [
      25
    ]
  ],
  [
    19,
    "haloalkanes",
    "Nitration of Chlorobenzene",
    [
      26
    ]
  ],
  [
    20,
    "haloalkanes",
    "Sulphonation of Chlorobenzene",
    [
      27
    ]
  ],
  [
    21,
    "haloalkanes",
    "Friedel–Crafts Alkylation of Chlorobenzene",
    [
      28
    ]
  ],
  [
    22,
    "haloalkanes",
    "Friedel–Crafts Acylation of Chlorobenzene",
    [
      29
    ]
  ],
  [
    23,
    "haloalkanes",
    "Wurtz–Fittig Reaction",
    [
      30
    ]
  ],
  [
    24,
    "haloalkanes",
    "Fittig Reaction (Diphenyl Synthesis)",
    [
      31
    ]
  ],
  [
    25,
    "alcohols",
    "Acid-Catalysed Hydration of Propene",
    [
      32
    ]
  ],
  [
    26,
    "alcohols",
    "Hydroboration–Oxidation of Propene",
    [
      33
    ]
  ],
  [
    27,
    "alcohols",
    "Reduction of Aldehydes & Ketones to Alcohols",
    [
      34,
      35
    ]
  ],
  [
    28,
    "alcohols",
    "Reduction of Carboxylic Acids with LiAlH4",
    [
      36
    ]
  ],
  [
    29,
    "alcohols",
    "Esterification & Catalytic Hydrogenation of Esters",
    [
      37,
      38
    ]
  ],
  [
    30,
    "alcohols",
    "Grignard Reagent with Methanal (1° Alcohol)",
    [
      39,
      40
    ]
  ],
  [
    31,
    "alcohols",
    "Grignard Reagent with Aldehyde (2° Alcohol)",
    [
      41,
      42
    ]
  ],
  [
    32,
    "alcohols",
    "Grignard Reagent with Ketone (3° Alcohol)",
    [
      43,
      44
    ]
  ],
  [
    33,
    "alcohols",
    "Phenol from Chlorobenzene (Dow’s Process Steps)",
    [
      45,
      46
    ]
  ],
  [
    34,
    "alcohols",
    "Phenol from Benzene Sulphonic Acid",
    [
      47,
      48
    ]
  ],
  [
    35,
    "alcohols",
    "Phenol from Aniline via Diazonium Salt",
    [
      49,
      50
    ]
  ],
  [
    36,
    "alcohols",
    "Cumene Process (Industrial Preparation of Phenol)",
    [
      51,
      52
    ]
  ],
  [
    37,
    "alcohols",
    "Reaction of Alcohols with Active Metals (Na)",
    [
      53
    ]
  ],
  [
    38,
    "alcohols",
    "Reaction of tert-Butyl Alcohol with Aluminium",
    [
      54
    ]
  ],
  [
    39,
    "alcohols",
    "Reaction of Phenol with Sodium",
    [
      55
    ]
  ],
  [
    40,
    "alcohols",
    "Reaction of Phenol with Aqueous NaOH",
    [
      56
    ]
  ],
  [
    41,
    "alcohols",
    "Esterification & Acetylation of Alcohols and Phenols",
    [
      57,
      58,
      59
    ]
  ],
  [
    42,
    "alcohols",
    "Synthesis of Aspirin (Acetylsalicylic Acid)",
    [
      60
    ]
  ],
  [
    43,
    "alcohols",
    "Reaction of Alcohols with Hydrogen Halides",
    [
      61
    ]
  ],
  [
    44,
    "alcohols",
    "Acid-Catalysed Dehydration of Alcohols (General)",
    [
      62
    ]
  ],
  [
    45,
    "alcohols",
    "Dehydration of Ethanol at 443 K",
    [
      63
    ]
  ],
  [
    46,
    "alcohols",
    "Dehydration of 2° & 3° Alcohols with H3PO4",
    [
      64,
      65
    ]
  ],
  [
    47,
    "alcohols",
    "Stepwise Oxidation of Primary Alcohols",
    [
      66,
      67
    ]
  ],
  [
    48,
    "alcohols",
    "Oxidation of Primary Alcohol with Anhydrous CrO3",
    [
      68
    ]
  ],
  [
    49,
    "alcohols",
    "Selective Oxidation with PCC (But-2-en-1-ol)",
    [
      69
    ]
  ],
  [
    50,
    "alcohols",
    "Oxidation of Secondary Alcohol with CrO3",
    [
      70
    ]
  ],
  [
    51,
    "alcohols",
    "Catalytic Dehydrogenation / Dehydration with Cu at 573 K",
    [
      71,
      72,
      73
    ]
  ],
  [
    52,
    "alcohols",
    "Nitration of Phenol with Dilute HNO3",
    [
      74
    ]
  ],
  [
    53,
    "alcohols",
    "Nitration of Phenol with Conc. HNO3 (Picric Acid)",
    [
      75
    ]
  ],
  [
    54,
    "alcohols",
    "Monobromination of Phenol in CS2 at 273 K",
    [
      76
    ]
  ],
  [
    55,
    "alcohols",
    "Bromination of Phenol with Bromine Water",
    [
      77
    ]
  ],
  [
    56,
    "alcohols",
    "Kolbe’s Reaction (Salicylic Acid Synthesis)",
    [
      78,
      79
    ]
  ],
  [
    57,
    "alcohols",
    "Reimer–Tiemann Reaction (Salicylaldehyde)",
    [
      80,
      81,
      82
    ]
  ],
  [
    58,
    "alcohols",
    "Reduction of Phenol with Zinc Dust",
    [
      83
    ]
  ],
  [
    59,
    "alcohols",
    "Oxidation of Phenol to Benzoquinone",
    [
      84
    ]
  ],
  [
    60,
    "alcohols",
    "Industrial Synthesis of Methanol from Water Gas",
    [
      85
    ]
  ],
  [
    61,
    "alcohols",
    "Fermentation of Sucrose (Invertase & Zymase)",
    [
      86,
      87
    ]
  ],
  [
    62,
    "alcohols",
    "Dehydration of Ethanol at 443 K vs 413 K",
    [
      88,
      89
    ]
  ],
  [
    63,
    "alcohols",
    "Williamson Ether Synthesis",
    [
      90
    ]
  ],
  [
    64,
    "alcohols",
    "Williamson Synthesis of tert-Butyl Methyl Ether",
    [
      91
    ]
  ],
  [
    65,
    "alcohols",
    "Elimination with 3° Alkyl Halide and Alkoxide",
    [
      92
    ]
  ],
  [
    66,
    "alcohols",
    "Synthesis of Alkyl Aryl Ethers from Phenol",
    [
      93,
      94
    ]
  ],
  [
    67,
    "alcohols",
    "Cleavage of Ethers with HX",
    [
      95,
      96
    ]
  ],
  [
    68,
    "alcohols",
    "Cleavage of Alkyl Aryl Ethers with HX",
    [
      97
    ]
  ],
  [
    69,
    "alcohols",
    "Cleavage of Unsymmetrical Ethers with HX",
    [
      98
    ]
  ],
  [
    70,
    "alcohols",
    "SN1 Cleavage of tert-Butyl Methyl Ether with HI",
    [
      99
    ]
  ],
  [
    71,
    "alcohols",
    "Bromination of Anisole in Ethanoic Acid",
    [
      100
    ]
  ],
  [
    72,
    "alcohols",
    "Friedel–Crafts Alkylation of Anisole",
    [
      101
    ]
  ],
  [
    73,
    "alcohols",
    "Friedel–Crafts Acylation of Anisole",
    [
      102
    ]
  ],
  [
    74,
    "alcohols",
    "Nitration of Anisole",
    [
      103
    ]
  ],
  [
    75,
    "aldehydes",
    "Rosenmund Reduction (Benzoyl Chloride to Benzaldehyde)",
    [
      104
    ]
  ],
  [
    76,
    "aldehydes",
    "Reduction of Nitriles with DIBAL-H",
    [
      105
    ]
  ],
  [
    77,
    "aldehydes",
    "Selective Reduction of Unsaturated Nitrile with DIBAL-H",
    [
      106
    ]
  ],
  [
    78,
    "aldehydes",
    "Reduction of Esters with DIBAL-H",
    [
      107
    ]
  ],
  [
    79,
    "aldehydes",
    "Etard Reaction (Toluene to Benzaldehyde)",
    [
      108,
      109
    ]
  ],
  [
    80,
    "aldehydes",
    "Oxidation of Toluene with CrO3 / Acetic Anhydride",
    [
      110,
      111
    ]
  ],
  [
    81,
    "aldehydes",
    "Side-Chain Chlorination & Hydrolysis of Toluene",
    [
      112,
      113
    ]
  ],
  [
    82,
    "aldehydes",
    "Gatterman–Koch Reaction",
    [
      114
    ]
  ],
  [
    83,
    "aldehydes",
    "Preparation of Ketones using Dialkylcadmium",
    [
      115,
      116
    ]
  ],
  [
    84,
    "aldehydes",
    "Preparation of Propiophenone from Nitrile & Grignard Reagent",
    [
      117,
      118
    ]
  ],
  [
    85,
    "aldehydes",
    "Friedel–Crafts Acylation of Benzene",
    [
      119
    ]
  ],
  [
    86,
    "aldehydes",
    "Addition of Sodium Hydrogensulphite to Carbonyls",
    [
      120,
      121
    ]
  ],
  [
    87,
    "aldehydes",
    "Hemiacetal and Acetal Formation",
    [
      122,
      123
    ]
  ],
  [
    88,
    "aldehydes",
    "Cyclic Ketal Formation with Ethylene Glycol",
    [
      124
    ]
  ],
  [
    89,
    "aldehydes",
    "Addition of Ammonia Derivatives (H2N-Z)",
    [
      125,
      126
    ]
  ],
  [
    90,
    "aldehydes",
    "Clemmensen Reduction (Zn-Hg / HCl)",
    [
      127
    ]
  ],
  [
    91,
    "aldehydes",
    "Wolff–Kishner Reduction",
    [
      128,
      129
    ]
  ],
  [
    92,
    "aldehydes",
    "Oxidation of Aldehydes to Carboxylic Acids",
    [
      130
    ]
  ],
  [
    93,
    "aldehydes",
    "Oxidation of Ketones (C-C Bond Cleavage)",
    [
      131
    ]
  ],
  [
    94,
    "aldehydes",
    "Tollens’ Test (Silver Mirror Test)",
    [
      132
    ]
  ],
  [
    95,
    "aldehydes",
    "Fehling’s Test",
    [
      133
    ]
  ],
  [
    96,
    "aldehydes",
    "Haloform Reaction (Iodoform / Sodium Hypohalite)",
    [
      134,
      135
    ]
  ],
  [
    97,
    "aldehydes",
    "Aldol Condensation of Ethanal",
    [
      136,
      137
    ]
  ],
  [
    98,
    "aldehydes",
    "Aldol Condensation of Propanone",
    [
      138,
      139
    ]
  ],
  [
    99,
    "aldehydes",
    "Cross Aldol Condensation (Ethanal + Propanal)",
    [
      140
    ]
  ],
  [
    100,
    "aldehydes",
    "Cross Aldol (Benzaldehyde + Acetophenone)",
    [
      141
    ]
  ],
  [
    101,
    "aldehydes",
    "Cannizzaro Reaction of Formaldehyde",
    [
      142
    ]
  ],
  [
    102,
    "aldehydes",
    "Cannizzaro Reaction of Benzaldehyde",
    [
      143
    ]
  ],
  [
    103,
    "aldehydes",
    "Nitration of Benzaldehyde (meta-Directing)",
    [
      144
    ]
  ],
  [
    104,
    "aldehydes",
    "Oxidation of 1° Alcohols with KMnO4 & Jones Reagent",
    [
      145,
      146
    ]
  ],
  [
    105,
    "aldehydes",
    "Oxidation of Alkylbenzenes to Benzoic Acid",
    [
      147,
      148,
      149,
      150
    ]
  ],
  [
    106,
    "aldehydes",
    "Hydrolysis of Nitriles and Amides",
    [
      151,
      152,
      153,
      154
    ]
  ],
  [
    107,
    "aldehydes",
    "Carboxylic Acids from Grignard Reagent & CO2",
    [
      155,
      156
    ]
  ],
  [
    108,
    "aldehydes",
    "Hydrolysis of Acyl Chlorides and Anhydrides",
    [
      157,
      158,
      159,
      160,
      161
    ]
  ],
  [
    109,
    "aldehydes",
    "Acidic & Alkaline Hydrolysis of Esters",
    [
      162,
      163
    ]
  ],
  [
    110,
    "aldehydes",
    "Acidity of Carboxylic Acids (Na, NaOH, NaHCO3)",
    [
      164,
      165,
      166
    ]
  ],
  [
    111,
    "aldehydes",
    "Dehydration of Ethanoic Acid to Anhydride",
    [
      167
    ]
  ],
  [
    112,
    "aldehydes",
    "Fischer Esterification",
    [
      168
    ]
  ],
  [
    113,
    "aldehydes",
    "Carboxylic Acids with PCl5, PCl3 & SOCl2",
    [
      169,
      170,
      171
    ]
  ],
  [
    114,
    "aldehydes",
    "Reaction of Ethanoic Acid with Ammonia",
    [
      172,
      173
    ]
  ],
  [
    115,
    "aldehydes",
    "Reaction of Benzoic Acid with Ammonia",
    [
      174,
      175
    ]
  ],
  [
    116,
    "aldehydes",
    "Phthalic Acid to Phthalimide",
    [
      176,
      177,
      178
    ]
  ],
  [
    117,
    "aldehydes",
    "Reduction of Carboxylic Acids with LiAlH4 or B2H6",
    [
      179
    ]
  ],
  [
    118,
    "aldehydes",
    "Soda-Lime Decarboxylation",
    [
      180
    ]
  ],
  [
    119,
    "aldehydes",
    "Hell–Volhard–Zelinsky (HVZ) Reaction",
    [
      181
    ]
  ],
  [
    120,
    "aldehydes",
    "Nitration of Benzoic Acid",
    [
      182
    ]
  ],
  [
    121,
    "aldehydes",
    "Bromination of Benzoic Acid",
    [
      183
    ]
  ],
  [
    122,
    "amines",
    "Reduction of Nitrobenzene to Aniline",
    [
      184,
      185
    ]
  ],
  [
    123,
    "amines",
    "Hoffmann Ammonolysis of Alkyl Halides",
    [
      186,
      187,
      188
    ]
  ],
  [
    124,
    "amines",
    "Liberation of Free Amine from Ammonium Salt",
    [
      189
    ]
  ],
  [
    125,
    "amines",
    "Reduction of Nitriles to Primary Amines",
    [
      190
    ]
  ],
  [
    126,
    "amines",
    "Reduction of Amides with LiAlH4",
    [
      191
    ]
  ],
  [
    127,
    "amines",
    "Gabriel Phthalimide Synthesis",
    [
      192,
      193,
      194
    ]
  ],
  [
    128,
    "amines",
    "Hoffmann Bromamide Degradation Reaction",
    [
      195
    ]
  ],
  [
    129,
    "amines",
    "Acylation of 1° & 2° Aliphatic Amines",
    [
      196,
      197
    ]
  ],
  [
    130,
    "amines",
    "Acetylation of Aniline (Acetanilide)",
    [
      198
    ]
  ],
  [
    131,
    "amines",
    "Carbylamine Reaction (Isocyanide Test)",
    [
      199
    ]
  ],
  [
    132,
    "amines",
    "Aliphatic Primary Amine with Nitrous Acid",
    [
      200,
      201
    ]
  ],
  [
    133,
    "amines",
    "Diazotisation of Aniline (273–278 K)",
    [
      202
    ]
  ],
  [
    134,
    "amines",
    "Hinsberg Test with Primary Amine",
    [
      203
    ]
  ],
  [
    135,
    "amines",
    "Hinsberg Test with Secondary Amine",
    [
      204
    ]
  ],
  [
    136,
    "amines",
    "Bromination of Aniline with Bromine Water",
    [
      205
    ]
  ],
  [
    137,
    "amines",
    "Controlled Monobromination of Aniline via Acetanilide",
    [
      206,
      207,
      208
    ]
  ],
  [
    138,
    "amines",
    "Direct Nitration of Aniline (51% p, 47% m, 2% o)",
    [
      209
    ]
  ],
  [
    139,
    "amines",
    "Controlled Nitration of Aniline via Acetanilide",
    [
      210,
      211,
      212
    ]
  ],
  [
    140,
    "amines",
    "Sulphonation of Aniline (Sulphanilic Acid / Zwitter Ion)",
    [
      213,
      214
    ]
  ],
  [
    141,
    "amines",
    "Preparation of Benzenediazonium Chloride",
    [
      215
    ]
  ],
  [
    142,
    "amines",
    "Sandmeyer Reactions (Cl, Br, CN)",
    [
      216,
      217,
      218
    ]
  ],
  [
    143,
    "amines",
    "Gatterman Reaction (Cu/HCl & Cu/HBr)",
    [
      219,
      220
    ]
  ],
  [
    144,
    "amines",
    "Replacement of Diazonium Group by Iodide",
    [
      221
    ]
  ],
  [
    145,
    "amines",
    "Balz–Schiemann Reaction (Fluorobenzene)",
    [
      222,
      223
    ]
  ],
  [
    146,
    "amines",
    "Reduction of Diazonium Salt with H3PO2 & Ethanol",
    [
      224,
      225
    ]
  ],
  [
    147,
    "amines",
    "Hydrolysis of Diazonium Salt to Phenol",
    [
      226
    ]
  ],
  [
    148,
    "amines",
    "Replacement of Diazonium Group by Nitro Group",
    [
      227,
      228
    ]
  ],
  [
    149,
    "amines",
    "Azo Coupling Reactions (Orange & Yellow Dyes)",
    [
      229,
      230
    ]
  ],
  [
    150,
    "hydrocarbons",
    "Wöhler Synthesis (Ammonium Cyanate to Urea)",
    [
      231
    ]
  ],
  [
    151,
    "hydrocarbons",
    "Catalytic Hydrogenation of Unsaturated Hydrocarbons",
    [
      232,
      233,
      234
    ]
  ],
  [
    152,
    "hydrocarbons",
    "Reduction of Chloromethane (Zn, H+)",
    [
      235
    ]
  ],
  [
    153,
    "hydrocarbons",
    "Reduction of Chloroethane & 1-Chloropropane",
    [
      236,
      237
    ]
  ],
  [
    154,
    "hydrocarbons",
    "Wurtz Synthesis of Ethane & n-Butane",
    [
      238,
      239
    ]
  ],
  [
    155,
    "hydrocarbons",
    "Soda-Lime Decarboxylation of Sodium Ethanoate",
    [
      240
    ]
  ],
  [
    156,
    "hydrocarbons",
    "Kolbe’s Electrolytic Method",
    [
      241
    ]
  ],
  [
    157,
    "hydrocarbons",
    "Stepwise Free-Radical Chlorination of Methane",
    [
      242,
      243,
      244,
      245
    ]
  ],
  [
    158,
    "hydrocarbons",
    "Free-Radical Chlorination of Ethane",
    [
      246
    ]
  ],
  [
    159,
    "hydrocarbons",
    "Iodination of Methane & Role of HIO3",
    [
      247,
      248
    ]
  ],
  [
    160,
    "hydrocarbons",
    "General Combustion of Alkanes",
    [
      249
    ]
  ],
  [
    161,
    "hydrocarbons",
    "Complete Combustion of Methane",
    [
      250
    ]
  ],
  [
    162,
    "hydrocarbons",
    "Complete Combustion of Butane",
    [
      251
    ]
  ],
  [
    163,
    "hydrocarbons",
    "Incomplete Combustion of Methane (Carbon Black)",
    [
      252
    ]
  ],
  [
    164,
    "hydrocarbons",
    "Controlled Catalytic Oxidation of Alkanes",
    [
      253,
      254,
      255
    ]
  ],
  [
    165,
    "hydrocarbons",
    "KMnO4 Oxidation of 3° Alkane (2-Methylpropane)",
    [
      256
    ]
  ],
  [
    166,
    "hydrocarbons",
    "Isomerisation of n-Hexane",
    [
      257
    ]
  ],
  [
    167,
    "hydrocarbons",
    "Aromatisation of n-Hexane to Benzene",
    [
      258
    ]
  ],
  [
    168,
    "hydrocarbons",
    "Reaction of Methane with Steam (Syngas)",
    [
      259
    ]
  ],
  [
    169,
    "hydrocarbons",
    "Pyrolysis / Cracking of Hexane at 773 K",
    [
      260,
      261,
      262
    ]
  ],
  [
    170,
    "hydrocarbons",
    "Pyrolysis of Dodecane",
    [
      263
    ]
  ],
  [
    171,
    "hydrocarbons",
    "Lindlar Reduction of Alkynes (cis-Alkene)",
    [
      264
    ]
  ],
  [
    172,
    "hydrocarbons",
    "Birch Reduction of Alkynes (trans-Alkene)",
    [
      265
    ]
  ],
  [
    173,
    "hydrocarbons",
    "Partial Hydrogenation of Ethyne & Propyne",
    [
      266,
      267
    ]
  ],
  [
    174,
    "hydrocarbons",
    "β-Elimination of Alkyl Halides (alc. KOH)",
    [
      268
    ]
  ],
  [
    175,
    "hydrocarbons",
    "Dehalogenation of Vicinal Dihalides with Zinc",
    [
      269,
      270
    ]
  ],
  [
    176,
    "hydrocarbons",
    "Acidic Dehydration of Ethanol to Ethene",
    [
      271
    ]
  ],
  [
    177,
    "hydrocarbons",
    "Addition of Bromine to Ethene",
    [
      272
    ]
  ],
  [
    178,
    "hydrocarbons",
    "Addition of Chlorine to Propene",
    [
      273
    ]
  ],
  [
    179,
    "hydrocarbons",
    "Addition of HBr to Symmetrical Alkenes",
    [
      274,
      275
    ]
  ],
  [
    180,
    "hydrocarbons",
    "Markovnikov Addition of HBr to Propene",
    [
      276,
      277
    ]
  ],
  [
    181,
    "hydrocarbons",
    "Anti-Markovnikov Addition (Peroxide / Kharasch Effect)",
    [
      278
    ]
  ],
  [
    182,
    "hydrocarbons",
    "Addition of Conc. H2SO4 to Ethene",
    [
      279
    ]
  ],
  [
    183,
    "hydrocarbons",
    "Addition of Conc. H2SO4 to Propene",
    [
      280
    ]
  ],
  [
    184,
    "hydrocarbons",
    "Acid-Catalysed Hydration of 2-Methylpropene",
    [
      281
    ]
  ],
  [
    185,
    "hydrocarbons",
    "Baeyer’s Test on Ethene (Glycol Formation)",
    [
      282
    ]
  ],
  [
    186,
    "hydrocarbons",
    "Baeyer’s Test on Propene",
    [
      283
    ]
  ],
  [
    187,
    "hydrocarbons",
    "Acidic KMnO4 Oxidative Cleavage of Alkenes",
    [
      284,
      285
    ]
  ],
  [
    188,
    "hydrocarbons",
    "Ozonolysis of Propene",
    [
      286,
      287
    ]
  ],
  [
    189,
    "hydrocarbons",
    "Ozonolysis of 2-Methylpropene",
    [
      288,
      289
    ]
  ],
  [
    190,
    "hydrocarbons",
    "Polymerisation of Ethene (Polythene)",
    [
      290
    ]
  ],
  [
    191,
    "hydrocarbons",
    "Polymerisation of Propene (Polypropene)",
    [
      291
    ]
  ],
  [
    192,
    "hydrocarbons",
    "Thermal Decomposition of Calcium Carbonate",
    [
      292
    ]
  ],
  [
    193,
    "hydrocarbons",
    "Formation of Calcium Carbide",
    [
      293
    ]
  ],
  [
    194,
    "hydrocarbons",
    "Ethyne from Calcium Carbide",
    [
      294
    ]
  ],
  [
    195,
    "hydrocarbons",
    "Ethyne from 1,2-Dibromoethane (alc. KOH & NaNH2)",
    [
      295,
      296
    ]
  ],
  [
    196,
    "hydrocarbons",
    "Acidic Character of Ethyne (Monosodium Ethynide)",
    [
      297
    ]
  ],
  [
    197,
    "hydrocarbons",
    "Formation of Disodium Ethynide",
    [
      298
    ]
  ],
  [
    198,
    "hydrocarbons",
    "Reaction of Propyne with Sodamide",
    [
      299
    ]
  ],
  [
    199,
    "hydrocarbons",
    "Stepwise Hydrogenation of Ethyne",
    [
      300,
      301
    ]
  ],
  [
    200,
    "hydrocarbons",
    "Stepwise Hydrogenation of Propyne",
    [
      302,
      303
    ]
  ],
  [
    201,
    "hydrocarbons",
    "Stepwise Bromination of Propyne",
    [
      304,
      305
    ]
  ],
  [
    202,
    "hydrocarbons",
    "Stepwise Addition of HBr to Propyne",
    [
      306,
      307
    ]
  ],
  [
    203,
    "hydrocarbons",
    "Hydration of Ethyne (Kucherov Reaction)",
    [
      308,
      309
    ]
  ],
  [
    204,
    "hydrocarbons",
    "Hydration of Propyne (Propanone)",
    [
      310,
      311
    ]
  ],
  [
    205,
    "hydrocarbons",
    "Cyclic Polymerisation of Ethyne to Benzene",
    [
      312
    ]
  ],
  [
    206,
    "hydrocarbons",
    "Decarboxylation of Sodium Benzoate to Benzene",
    [
      313
    ]
  ],
  [
    207,
    "hydrocarbons",
    "Reduction of Phenol to Benzene with Zn Dust",
    [
      314
    ]
  ],
  [
    208,
    "hydrocarbons",
    "Nitration of Benzene",
    [
      315
    ]
  ],
  [
    209,
    "hydrocarbons",
    "General Complete Combustion of Hydrocarbons",
    [
      316
    ]
  ],
  [
    210,
    "hydrocarbons",
    "Chlorination of Benzene (Anhyd. AlCl3)",
    [
      317
    ]
  ],
  [
    211,
    "hydrocarbons",
    "Sulphonation of Benzene",
    [
      318
    ]
  ],
  [
    212,
    "hydrocarbons",
    "Friedel–Crafts Methylation of Benzene",
    [
      319
    ]
  ],
  [
    213,
    "hydrocarbons",
    "Friedel–Crafts Ethylation of Benzene",
    [
      320
    ]
  ],
  [
    214,
    "hydrocarbons",
    "Friedel–Crafts Acetylation with Acetyl Chloride",
    [
      321
    ]
  ],
  [
    215,
    "hydrocarbons",
    "Friedel–Crafts Acetylation with Acetic Anhydride",
    [
      322
    ]
  ],
  [
    216,
    "hydrocarbons",
    "Exhaustive Chlorination of Benzene (Hexachlorobenzene)",
    [
      323
    ]
  ],
  [
    217,
    "hydrocarbons",
    "Catalytic Hydrogenation of Benzene to Cyclohexane",
    [
      324
    ]
  ],
  [
    218,
    "hydrocarbons",
    "Free-Radical Chlorination of Benzene (BHC / Gammaxene)",
    [
      325
    ]
  ],
  [
    219,
    "hydrocarbons",
    "Complete Combustion of Benzene",
    [
      326
    ]
  ],
  [
    220,
    "aldehydes",
    "Stephen Reaction (Nitrile to Aldehyde)",
    [
      327,
      328
    ]
  ]
];

export const ORGANIC_CONVERSION_CARDS: TapRevealCard[] = RAW_ORGANIC_BLOCKS.map(
  ([idx, topicId, title, answerNums]) => ({
    id: `org-conv-${String(idx).padStart(3, '0')}`,
    order: idx,
    subject: 'chemistry',
    deckId: 'organic-conversions',
    topicId,
    title,
    questionImg: `/assets/tap-reveal/organic/q/q_${String(idx).padStart(3, '0')}.webp`,
    answers: answerNums.map((num) => ({
      num,
      answerImg: `/assets/tap-reveal/organic/a/a_${String(num).padStart(3, '0')}.webp`,
    })),
  }),
);

export const TOTAL_TAP_REVEAL_ITEMS = ORGANIC_CONVERSION_CARDS.reduce(
  (sum, c) => sum + c.answers.length,
  0,
);
