export const curriculumSources = [
  {
    title: 'Darul Fath: al-Ājurrūmiyyah and Matn Bināʾ al-Afʿāl syllabus',
    url: 'https://darulfath.deandesk.com/pages/intermediate-arabic-program-curriculum',
    scope: 'Eight published topic stages covering word classes, inflection, subjects, governors, followers, accusatives, genitives, conjugation, derived forms, and weak verbs.',
  },
  {
    title: 'SeekersGuidance: Ājurrūmiyyah and Matn al-ʿIzzī course outcomes',
    url: 'https://academy.seekersguidance.org/course/index.php?categoryid=24&lang=en',
    scope: 'A second check on traditional topic families: sound/weak and three-/four-radical words, conjugation, derived nouns, and sentence analysis. These formal text courses have prerequisites beyond a beginner app.',
  },
]

export const curriculumMap: { area: string; lessons: string[]; coverage: string }[] = [
  { area: 'Word classes, definiteness, gender, number, pronouns', lessons: ['n01', 'n02', 'n03', 'n04'], coverage: 'Foundation lessons with identification, agreement, and phrase/sentence contrasts.' },
  { area: 'Iʿrāb, original and secondary noun signs', lessons: ['n05', 'n21', 'n22'], coverage: 'Regular cases, duals, sound plurals, qualifying five nouns, and an introductory diptote contrast. Not the complete catalogue of diptote causes.' },
  { area: 'Genitives, iḍāfa, adjective agreement', lessons: ['n06', 'n07', 'n08'], coverage: 'Prepositions and attachment, possession, definiteness, and descriptive agreement.' },
  { area: 'Nominal sentences, verbs, subjects, objects, pronouns', lessons: ['n09', 'n10', 'n11', 'n12'], coverage: 'Basic sentence roles and verbal agreement; attached subject/object/possessive pronouns.' },
  { area: 'Nāʾib al-fāʿil', lessons: ['n23'], coverage: 'Passive sentence transformation and the promoted nominative noun.' },
  { area: 'Kāna, inna, and ẓanna constructions', lessons: ['n13', 'n14', 'n31'], coverage: 'Basic government contrasts and two objects. Not exhaustive treatment of every sister verb.' },
  { area: 'Present moods, relative clauses, condition/result', lessons: ['n15', 'n16', 'n19'], coverage: 'Regular mood signs, returning pronouns, and introductory two-clause conditions. Advanced conditional exceptions remain further study.' },
  { area: 'The four followers (tawābiʿ)', lessons: ['n17', 'n24'], coverage: 'Coordination, emphasis, and badal here; naʿt is taught earlier in n08. Important apposition alternatives are acknowledged.' },
  { area: 'Absolute object, time/place adverbials, ḥāl', lessons: ['n18', 'n25'], coverage: 'Contrast what happened, when/where, a participant’s state, and the kind/count of an action.' },
  { area: 'Tamyīz, exception, vocative, categorical lā', lessons: ['n26', 'n27', 'n28', 'n29'], coverage: 'Dedicated introductory lessons, including complete-negative/restricted illā and built-versus-case-position distinctions.' },
  { area: 'Reason and accompaniment', lessons: ['n30'], coverage: 'Basic accusative reason noun and accompanying wāw, contrasted with a prepositional reason and ordinary coordination.' },
  { area: 'Connected parsing workflow', lessons: ['n20'], coverage: 'Nahwu capstone, followed by the open annotated Quran/Hadith library. Curated analyses are not unseen-text competence certification.' },
  { area: 'Root, scale, past/imperfect stem classes', lessons: ['s01', 's02', 's04', 's21'], coverage: 'Segmentation, lexical vowels, and all six conventional Form I past–imperfect pairs.' },
  { area: 'Person, number, gender; command/prohibition', lessons: ['s03', 's05', 's06', 's07'], coverage: 'All standard past/present person forms introduced, with representative production and recognition checks; not exhaustive conjugation drilling for every verb.' },
  { area: 'Voice, participles, verbal nouns', lessons: ['s08', 's09', 's10', 's11'], coverage: 'Sound-stem active/passive contrasts and basic derived noun recognition.' },
  { area: 'Time/place/instrument nouns, quality and elative', lessons: ['s12', 's25'], coverage: 'Introductory pattern recognition with lexical cautions; advanced formation constraints remain further study.' },
  { area: 'Triliteral derived Forms II–X', lessons: ['s13', 's14', 's15', 's16', 's17', 's22'], coverage: 'Stem families, regular maṣdars, common meaning tendencies, assimilation example, and derived conjugation/command/participle practice.' },
  { area: 'Weak, doubled, hamzated, quadriliteral families', lessons: ['s18', 's19', 's23', 's24'], coverage: 'Representative families and transformations. Not every weak paradigm or augmented quadriliteral form.' },
  { area: 'Evidence-based morphology workflow', lessons: ['s20'], coverage: 'Sarf capstone: segment, compare patterns, verify a family, and consult a lexicon rather than invent roots.' },
]

export const prerequisitePairs = [
  ['n05', 'n21'], ['n07', 'n22'], ['n08', 'n22'], ['n10', 'n23'], ['n11', 'n23'],
  ['n09', 'n13'], ['n14', 'n31'], ['n15', 'n19'], ['n17', 'n24'],
  ['n18', 'n25'], ['n24', 'n27'], ['n25', 'n26'], ['n26', 'n27'], ['n27', 'n28'],
  ['n28', 'n29'], ['n29', 'n30'], ['n30', 'n20'], ['n31', 'n20'],
  ['s01', 's02'], ['s04', 's21'], ['s21', 's05'], ['s05', 's06'], ['s08', 's10'],
  ['s12', 's25'], ['s17', 's22'], ['s18', 's19'], ['s19', 's23'], ['s23', 's24'], ['s24', 's20'],
  ['n04', 's03'], ['s02', 'n10'], ['s05', 'n15'], ['n15', 's06'], ['n15', 's07'],
  ['s08', 'n23'], ['n08', 's09'], ['s11', 'n25'], ['s20', 'n20'],
] as const
