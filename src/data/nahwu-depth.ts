import { choice, word } from './types.ts'
import type { Lesson } from './types.ts'

export const nahwuExtensions: Record<string, Lesson[]> = {
  n05: [
    {
      id: 'n21', track: 'nahwu', unit: '2 · Building noun phrases', title: 'Case signs beyond short vowels', arabic: 'علامات الإعراب الفرعية',
      goal: 'Choose the case sign for duals and sound plurals before parsing a sentence.',
      examples: [
        { explanation: 'Case is a grammatical status, not a vowel name. A dual subject is nominative with alif, as below. The dual uses yāʾ for both naṣb and jarr: compare طَالِبَانِ with طَالِبَيْنِ.', ar: 'جَاءَ طَالِبَانِ', en: 'Two students came.', note: 'Dual subject: nominative, marked by alif.' },
        { explanation: 'The sound masculine plural uses wāw for rafʿ and yāʾ for naṣb/jarr. Here the teachers are seen, so their noun is an accusative object with yāʾ. Its final nūn is not tanwin; compare nominative مُعَلِّمُونَ.', ar: 'رَأَيْتُ مُعَلِّمِينَ', en: 'I saw male teachers.', note: 'Sound masculine plural object: accusative, marked by yāʾ.' },
        { explanation: 'A sound feminine plural marks rafʿ with ḍamma but both naṣb and jarr with kasra. The students below are an object, so the kasra marks naṣb. A noun joined to an object by وَ also follows its accusative case, though its visible case sign may differ. Determine the role before naming the case.', ar: 'رَأَيْتُ طَالِبَاتٍ', en: 'I saw female students.', note: 'Sound feminine plural object: accusative, marked by kasra.' },
      ],
      caution: 'The dual and sound masculine plural use the same sign for naṣb and jarr. A word’s role cannot be inferred from that sign alone.',
      reading: { ar: 'رَأَيْتُ مُعَلِّمَيْنِ وَطَالِبَاتٍ', en: 'I saw two male teachers and female students.' },
      tasks: [
        choice('Which is the nominative [مَرْفُوعٌ] dual [مُثَنًّى]?', ['طَالِبَانِ', 'طَالِبَيْنِ', 'طَالِبُونَ'], 0, 'Alif marks the nominative dual; yāʾ marks its accusative/genitive.'),
        choice('Complete: مَرَرْتُ بِمُعَلِّمـ…', ['ـُونَ', 'ـِينَ', 'ـَانِ'], 1, 'The preposition governs jarr; sound masculine plural uses yāʾ.'),
        choice('Why can an object [مَفْعُولٌ بِهِ] end in kasra [كَسْرَةٌ]?', ['Sound feminine plural [جَمْعُ مُؤَنَّثٍ سَالِمٌ] has kasra [كَسْرَةٌ] for naṣb [نَصْبٌ]', 'Every object [مَفْعُولٌ بِهِ] is genitive [مَجْرُورٌ]', 'Case [إِعْرَابٌ] has no relationship to roles'], 0, 'Case and its visible sign are distinct.'),
        word('Select the dual [مُثَنًّى] object [مَفْعُولٌ بِهِ] in the reading.', 'رَأَيْتُ مُعَلِّمَيْنِ وَطَالِبَاتٍ', 1, 'مُعَلِّمَيْنِ is a dual accusative object marked with yāʾ.'),
        choice('Why is وَطَالِبَاتٍ accusative [مَنْصُوبٌ]?', ['It follows the accusative [مَنْصُوبٌ] noun [اِسْمٌ] in coordination [عَطْفٌ]', 'Every word after wāw [وَاوٌ] is accusative [مَنْصُوبٌ]', 'Kasra [كَسْرَةٌ] always indicates jarr [جَرٌّ]'], 0, 'It is joined to the object; its plural class uses kasra for naṣb.'),
      ],
    },
  ],
  n08: [
    {
      id: 'n22', track: 'nahwu', unit: '2 · Building noun phrases', title: 'Five nouns and diptotes', arabic: 'الأسماء الخمسة والممنوع من الصرف',
      goal: 'Recognize two further noun classes without treating every fatḥa as accusative.',
      examples: [
        { explanation: 'The five nouns include أَبٌ, أَخٌ, حَمٌ, فُو, and ذُو (“possessor of”). In the qualifying construction they use wāw for rafʿ, alif for naṣb, and yāʾ for jarr. Here “your father” is a subject, so أَبُو shows nominative wāw.', ar: 'جَاءَ أَبُوكَ', en: 'Your father came.', note: 'أَبُو is nominative with wāw and is a muḍāf.' },
        { explanation: 'Make the father an object and أَبُوكَ becomes أَبَاكَ; after a preposition it would be أَبِيكَ. These signs require a singular, non-diminutive noun in iḍāfa to something other than the speaker’s yāʾ. For فُو, the mīm of the ordinary word for “mouth” must be absent.', ar: 'رَأَيْتُ أَبَاكَ', en: 'I saw your father.', note: 'أَبَا is accusative with alif.' },
        { explanation: 'Diptotes are a different special class: they lack tanwin and normally mark jarr with fatḥa when they have neither article nor iḍāfa. Adding the article restores genitive kasra below; iḍāfa also restores it. Both nouns remain genitive after فِي, and not every broken plural is a diptote.', ar: 'فِي مَسَاجِدَ / فِي الْمَسَاجِدِ', en: 'in mosques / in the mosques', note: 'Both are genitive; the article changes the diptote’s sign.' },
      ],
      caution: 'These are introductory recognition rules, not a complete list of diptote categories. أَبٌ without iḍāfa uses ordinary short-vowel signs.',
      reading: { ar: 'سَلَّمْتُ عَلَى أَبِيكَ فِي مَسَاجِدَ كَثِيرَةٍ', en: 'I greeted your father in many mosques.' },
      tasks: [
        choice('Complete: جَاءَ أَخـ…', ['ـُوكَ', 'ـَاكَ', 'ـِيكَ'], 0, 'أَخُوكَ is a qualifying five-noun subject in rafʿ.'),
        choice('What is the case [إِعْرَابٌ] of مَسَاجِدَ after فِي?', ['Genitive [مَجْرُورٌ] marked with fatḥa [فَتْحَةٌ]', 'Accusative [مَنْصُوبٌ] because of fatḥa [فَتْحَةٌ]', 'Nominative [مَرْفُوعٌ]'], 0, 'The preposition determines jarr; the diptote class determines the sign.'),
        choice('Which has ordinary genitive [جَرٌّ] kasra [كَسْرَةٌ]?', ['فِي مَسَاجِدَ', 'فِي الْمَسَاجِدِ', 'رَأَيْتُ مَسَاجِدَ'], 1, 'A diptote with ال takes kasra for jarr.'),
        word('Select the five-noun form [الْأَسْمَاءُ الْخَمْسَةُ] in the reading.', 'سَلَّمْتُ عَلَى أَبِيكَ فِي مَسَاجِدَ كَثِيرَةٍ', 2, 'أَبِي is genitive with yāʾ after عَلَى; ـكَ is its possessor.'),
        choice('Why does كَثِيرَةٍ have kasra [كَسْرَةٌ] while مَسَاجِدَ has fatḥa [فَتْحَةٌ]?', ['Both are genitive [مَجْرُورٌ] but have different noun classes [أَنْوَاعُ الْأَسْمَاءِ]', 'They have different cases [إِعْرَابٌ]', 'Adjectives [نُعُوتٌ] never agree in case [إِعْرَابٌ]'], 0, 'The adjective agrees in case, not necessarily in the visible case sign.'),
      ],
    },
  ],
  n11: [{
    id: 'n23', track: 'nahwu', unit: '3 · Making sentences', title: 'The passive subject', arabic: 'نائب الفاعل',
    goal: 'Explain what happens to the object when the agent is not stated.',
    examples: [
      { explanation: 'Begin with the active construction: the sentence names the doer as a nominative fāʿil and the thing acted on as an accusative object. Here Zayd does the opening and the door receives the action. These roles will change in the passive.', ar: 'فَتَحَ زَيْدٌ الْبَابَ', en: 'Zayd opened the door.', note: 'Active: Zayd is subject, the door is object.' },
      { explanation: 'In the corresponding passive, the agent is not expressed as a fāʿil. The former object becomes nāʾib al-fāʿil, the deputy subject, and is nominative. The door still receives the action, showing why meaning alone does not determine case.', ar: 'فُتِحَ الْبَابُ', en: 'The door was opened.', note: 'الْبَابُ is the nominative deputy subject.' },
      { explanation: 'The present passive also takes a nominative deputy subject. Sarf explains the passive stem يُقْرَأُ; Nahwu explains the book’s role and rafʿ. The deputy subject can also be a pronoun, as in كُرِّمُوا (“they were honored”), where plural wāw fills that role.', ar: 'يُقْرَأُ الْكِتَابُ', en: 'The book is read.', note: 'Present passive with a nominative deputy subject.' },
    ],
    caution: 'A passive construction does not say that the event has no cause or agent. It leaves the agent unstated in this grammatical construction.',
    reading: { ar: 'فُتِحَ الْبَابُ وَقُرِئَ الدَّرْسُ', en: 'The door was opened, and the lesson was read.' },
    tasks: [
      choice('Choose the sentence [جُمْلَةٌ] with a passive verb [فِعْلٌ مَبْنِيٌّ لِلْمَجْهُولِ].', ['كَتَبَ الطَّالِبُ', 'كُتِبَ الدَّرْسُ', 'يَكْتُبُ الطَّالِبُ'], 1, 'كُتِبَ has a passive stem; الدَّرْسُ is deputy subject.'),
      word('Select the deputy subject [نَائِبُ فَاعِلٍ].', 'قُرِئَ الْكِتَابُ', 1, 'الْكِتَابُ is nominative nāʾib al-fāʿil, not an accusative object.'),
      choice('What case [إِعْرَابٌ] does a deputy subject [نَائِبُ فَاعِلٍ] take?', ['Rafʿ [رَفْعٌ]', 'Naṣb [نَصْبٌ]', 'Jarr [جَرٌّ]'], 0, 'The deputy subject is one of the nominative roles.'),
      word('Select the second deputy subject [نَائِبُ فَاعِلٍ] in the reading.', 'فُتِحَ الْبَابُ وَقُرِئَ الدَّرْسُ', 3, 'الدَّرْسُ is governed by the second passive verb, قُرِئَ.'),
      choice('Does this reading identify who opened the door?', ['Yes, a teacher', 'Yes, a student', 'No, the agent [فَاعِلٌ] is unstated'], 2, 'Do not supply an agent that the passive sentence does not name.'),
    ],
  }],
  n14: [{
    id: 'n31', track: 'nahwu', unit: '4 · Expanding the sentence', title: 'Verbs taking two objects', arabic: 'ظن وأخواتها',
    goal: 'Recognize the two accusatives of a basic “consider” construction.',
    examples: [
      { explanation: 'First identify the underlying statement: a nominative topic and predicate say that the door is open. Some verbs of thinking or knowing can take this whole relationship as their content, changing the cases of its two parts.', ar: 'الْبَابُ مَفْتُوحٌ', en: 'The door is open.', note: 'Nominal subject and predicate are nominative.' },
      { explanation: 'Add ظَنَنْتُ (“I thought”) to the preceding relationship. Its original topic becomes the first accusative object and its original predicate the second. The suffix ـتُ, not “door”, is the actual subject of the verb of thinking.', ar: 'ظَنَنْتُ الْبَابَ مَفْتُوحًا', en: 'I thought the door open.', note: 'The two related nouns are accusative objects.' },
      { explanation: 'عَلِمَ can likewise take two objects when it means “know that”: the content here is that the report is true. Establish the verb’s intended sense first; not every use of “know”, “see”, or “find” takes two objects.', ar: 'عَلِمْتُ الْخَبَرَ صَحِيحًا', en: 'I knew the report to be true.', note: 'In this sense, عَلِمَ takes two objects.' },
    ],
    caution: 'Two accusatives do not automatically mean two direct objects. A ḥāl, adverb, or other complement may also be accusative.',
    reading: { ar: 'ظَنَنْتُ الطَّالِبَ غَائِبًا ثُمَّ رَأَيْتُهُ', en: 'I thought the student absent, then I saw him.' },
    tasks: [
      choice('Which nominal sentence [جُمْلَةٌ اِسْمِيَّةٌ] underlies ظَنَنْتُ الطَّالِبَ غَائِبًا?', ['الطَّالِبُ غَائِبٌ', 'غَابَ الطَّالِبُ', 'إِلَى الطَّالِبِ'], 0, 'The thought concerns the proposition “the student is absent”.'),
      word('Select the second object [مَفْعُولٌ بِهِ ثَانٍ].', 'ظَنَنْتُ الْكِتَابَ مُفِيدًا', 2, 'مُفِيدًا was the predicate before ظَنَنْتُ entered.'),
      choice('Who thinks in ظَنَنْتُ?', ['The book', 'The student', 'I, indicated by ـتُ'], 2, 'The first-person suffix is the fāʿil.'),
      word('Select the second object [مَفْعُولٌ بِهِ ثَانٍ] in the reading.', 'ظَنَنْتُ الطَّالِبَ غَائِبًا ثُمَّ رَأَيْتُهُ', 2, 'غَائِبًا completes the thought about the student.'),
      choice('Does رَأَيْتُهُ here need a second object [مَفْعُولٌ بِهِ ثَانٍ]?', ['No; it means physical seeing', 'Yes; every seeing verb [فِعْلٌ] always does', 'It has no object [مَفْعُولٌ بِهِ]'], 0, 'The attached ـهُ is the single object in this physical-seeing use.'),
    ],
  }],
  n17: [{
    id: 'n24', track: 'nahwu', unit: '5 · Reading with precision', title: 'Substitution and apposition', arabic: 'البدل',
    goal: 'Distinguish a replacement noun from an adjective or a new subject.',
    examples: [
      { explanation: 'A badal follows an earlier expression and makes its intended referent explicit. Here Zayd identifies the brother rather than describing him as an adjective. Both expressions refer to the same person, and the identifying name follows the subject’s nominative case.', ar: 'جَاءَ أَخُوكَ زَيْدٌ', en: 'Your brother Zayd came.', note: 'زَيْدٌ identifies أَخُوكَ and follows its rafʿ.' },
      { explanation: 'Change the earlier expression to an accusative object and its badal becomes accusative too. The name still identifies the brother; it is not a new subject. This case-following behavior links badal with naʿt, coordination, and emphasis as the four main tawābiʿ.', ar: 'رَأَيْتُ أَخَاكَ زَيْدًا', en: 'I saw your brother Zayd.', note: 'زَيْدًا follows the accusative object.' },
      { explanation: 'A badal can specify a part of an earlier whole rather than the identical referent. “Half” below specifies how much of the book was read, follows its accusative case, and carries ـهُ to refer back to the whole book.', ar: 'قَرَأْتُ الْكِتَابَ نِصْفَهُ', en: 'I read half the book.', note: 'نِصْفَ is a part-for-whole substitute; ـهُ refers to the book.' },
    ],
    caution: 'Some identifying expressions permit either badal or explanatory apposition (ʿaṭf bayān). This lesson practices a standard badal analysis, not a universal ban on alternatives.',
    reading: { ar: 'سَمِعْتُ الْمُعَلِّمَ خَالِدًا وَقَرَأْتُ الْكِتَابَ نِصْفَهُ', en: 'I heard the teacher Khalid and read half the book.' },
    tasks: [
      choice('Complete with an identifying substitute [بَدَلٌ]: رَأَيْتُ أَخَاكَ …', ['زَيْدٌ', 'زَيْدًا', 'زَيْدٍ'], 1, 'The substitute follows the accusative noun.'),
      word('Select the part-for-whole substitute [بَدَلُ بَعْضٍ مِنْ كُلٍّ].', 'قَرَأْتُ الْكِتَابَ نِصْفَهُ', 2, 'نِصْفَهُ narrows the reading to half of the book.'),
      choice('Which list names the four followers [التَّوَابِعُ]?', ['Naʿt [نَعْتٌ], ʿaṭf [عَطْفٌ], tawkīd [تَوْكِيدٌ], badal [بَدَلٌ]', 'Past [مَاضٍ], present [مُضَارِعٌ], command [أَمْرٌ], root [جَذْرٌ]', 'Rafʿ [رَفْعٌ], naṣb [نَصْبٌ], jarr [جَرٌّ], jazm [جَزْمٌ]'], 0, 'These are the main dependent noun constructions that follow case.'),
      word('Select the identifying name in the reading.', 'سَمِعْتُ الْمُعَلِّمَ خَالِدًا وَقَرَأْتُ الْكِتَابَ نِصْفَهُ', 2, 'خَالِدًا identifies the teacher and follows the accusative.'),
      choice('What does ـهُ on نِصْفَهُ refer to?', ['Khalid', 'The book', 'The teacher’s voice'], 1, 'The part-for-whole construction links the half back to the book.'),
    ],
  }],
  n18: [
    {
      id: 'n25', track: 'nahwu', unit: '5 · Reading with precision', title: 'The absolute object', arabic: 'المفعول المطلق',
      goal: 'Read an accusative verbal noun expressing emphasis, kind, or count.',
      examples: [
        { explanation: 'A maṣdar can reinforce the very action expressed by its verb. In that relationship it is a mafʿūl muṭlaq (absolute object), normally accusative. Here the verbal noun emphasizes prostrating rather than naming a separate thing acted on.', ar: 'سَجَدْتُ سُجُودًا', en: 'I did prostrate.', note: 'The maṣdar reinforces the same action.' },
        { explanation: 'An absolute object can specify the kind or manner of the action. Here the maṣdar names the reading and its agreeing accusative adjective tells us it was good reading. English naturally expresses the combination as “read well”.', ar: 'قَرَأْتُ قِرَاءَةً حَسَنَةً', en: 'I read well.', note: 'The maṣdar and adjective specify the kind of reading.' },
        { explanation: 'A count of instances can also qualify the action. The dual طَرْقَتَيْنِ tells us there were two knocks and marks naṣb with yāʾ. Always classify the relationship: in أُحِبُّ الْقِرَاءَةَ, the maṣdar is instead a direct object of “love”, not that verb’s absolute object.', ar: 'طَرَقْتُ الْبَابَ طَرْقَتَيْنِ', en: 'I knocked on the door twice.', note: 'The dual instance noun specifies the count of knocks.' },
      ],
      caution: 'English often uses an adverb where Arabic uses a maṣdar construction. A wooden “I read a reading” is an analysis aid, not always the best translation.',
      reading: { ar: 'قَرَأَ الطَّالِبُ الدَّرْسَ قِرَاءَةً مُتَأَنِّيَةً', en: 'The student read the lesson carefully.' },
      tasks: [
        word('Select the absolute object [مَفْعُولٌ مُطْلَقٌ].', 'سَجَدَ الطَّالِبُ سُجُودًا', 2, 'سُجُودًا is the maṣdar of the action expressed by سَجَدَ.'),
        choice('What does طَرْقَتَيْنِ specify?', ['Two agents [فَاعِلَانِ]', 'Two knocks', 'Two doors'], 1, 'The dual instance noun expresses how often the action occurred.'),
        choice('What is الْقِرَاءَةَ in أُحِبُّ الْقِرَاءَةَ?', ['Direct object [مَفْعُولٌ بِهِ]', 'Absolute object [مَفْعُولٌ مُطْلَقٌ] of love', 'Subject [فَاعِلٌ]'], 0, 'Reading is what is loved; it is not the maṣdar of أَحَبَّ.'),
        word('Select the absolute object [مَفْعُولٌ مُطْلَقٌ] in the reading.', 'قَرَأَ الطَّالِبُ الدَّرْسَ قِرَاءَةً مُتَأَنِّيَةً', 3, 'قِرَاءَةً qualifies the action of قَرَأَ.'),
        choice('Which word names the thing read?', ['الطَّالِبُ', 'الدَّرْسَ', 'مُتَأَنِّيَةً'], 1, 'الدَّرْسَ is the direct object; قِرَاءَةً expresses how the reading occurred.'),
      ],
    },
    {
      id: 'n26', track: 'nahwu', unit: '5 · Reading with precision', title: 'Specification and measure', arabic: 'التمييز',
      goal: 'Distinguish an explaining noun from a direct object or circumstantial state.',
      examples: [
        { explanation: 'A tamyīz removes ambiguity from a quantity or relationship, commonly as an indefinite accusative noun. “Twenty” leaves us asking “twenty what?”; the singular كِتَابًا supplies the answer. عِشْرُونَ becomes عِشْرِينَ in naṣb or jarr, but its counted noun remains singular accusative. Numbers 3–10 use a different counted-noun construction.', ar: 'عِشْرُونَ كِتَابًا', en: 'twenty books', note: 'The counted noun after 20 is singular accusative tamyīz.' },
        { explanation: 'A measure can also need specification. Here “a kilogram” is what was bought, and the additional accusative تَمْرًا tells us what was measured. It is tamyīz rather than a second item purchased independently.', ar: 'اشْتَرَيْتُ كِيلُوغْرَامًا تَمْرًا', en: 'I bought a kilogram of dates.', note: 'تَمْرًا specifies what the measure contains.' },
        { explanation: 'Tamyīz can clarify an entire predication, not just a number or measure. Here فَهْمًا specifies the respect in which the student grew. Unlike a ḥāl describing the student’s state during an event, it resolves what kind of increase is meant.', ar: 'ازْدَادَ الطَّالِبُ فَهْمًا', en: 'The student grew in understanding.', note: 'فَهْمًا specifies the respect in which growth occurred.' },
      ],
      caution: 'This is not a complete course on Arabic numbers. Alternatives involving iḍāfa or مِنْ also occur with measures and require different case analysis.',
      reading: { ar: 'قَرَأْتُ عِشْرِينَ كِتَابًا فَازْدَدْتُ عِلْمًا', en: 'I read twenty books and so grew in knowledge.' },
      tasks: [
        choice('Which question does كِتَابًا answer in عِشْرُونَ كِتَابًا?', ['Twenty what?', 'Who read?', 'Where?'], 0, 'It specifies the thing counted.'),
        word('Select the specification [تَمْيِيزٌ].', 'ازْدَادَ خَالِدٌ عِلْمًا', 2, 'عِلْمًا specifies the domain of the increase.'),
        choice('Which expression contains a ḥāl [حَالٌ] rather than a tamyīz [تَمْيِيزٌ]?', ['عِشْرُونَ كِتَابًا', 'رَجَعَ زَيْدٌ مُبْتَسِمًا', 'ازْدَادَ زَيْدٌ عِلْمًا'], 1, 'مُبْتَسِمًا describes Zayd’s state as he returns.'),
        word('Select the counted noun [مَعْدُودٌ] in the reading.', 'قَرَأْتُ عِشْرِينَ كِتَابًا فَازْدَدْتُ عِلْمًا', 2, 'كِتَابًا is the singular accusative specification after twenty.'),
        choice('What does عِلْمًا explain here?', ['The respect in which I grew', 'The subject’s [فَاعِلٌ] name', 'The place of reading'], 0, 'It specifies the relationship expressed by ازْدَدْتُ.'),
      ],
    },
    {
      id: 'n27', track: 'nahwu', unit: '5 · Reading with precision', title: 'Exception with illā', arabic: 'الاستثناء',
      goal: 'Separate an exception from a restricted sentence with no stated set.',
      examples: [
        { explanation: 'A complete affirmative exception names a set and then excludes a member with إِلَّا. Below the students are the stated set, and Khalid is excluded from their reading. The excluded noun is accusative in this construction.', ar: 'قَرَأَ الطُّلَّابُ إِلَّا خَالِدًا', en: 'The students read, except Khalid.', note: 'Complete affirmative exception: accusative.' },
        { explanation: 'Now negate a sentence while retaining the stated set. In a connected exception, the excluded member may be accusative or follow the set as badal. The example chooses nominative خَالِدٌ to follow الطُّلَّابُ; خَالِدًا is also possible here.', ar: 'مَا حَضَرَ الطُّلَّابُ إِلَّا خَالِدٌ', en: 'None of the students attended except Khalid.', note: 'One accepted complete-negative analysis: nominative badal.' },
        { explanation: 'Finally, leave the set unstated in the negative sentence. In this restricted (mufarragh) construction, the noun after إِلَّا fills its ordinary sentence role. Khalid is the subject of attending and therefore nominative, not an automatically accusative exception.', ar: 'مَا حَضَرَ إِلَّا خَالِدٌ', en: 'Only Khalid attended.', note: 'No set is named; Khalid is the subject.' },
      ],
      caution: 'إِلَّا does not govern naṣb in every sentence. First identify affirmation/negation, whether the set is stated, and the word’s normal role.',
      reading: { ar: 'حَضَرَ الطُّلَّابُ إِلَّا زَيْدًا وَمَا قَرَأَ إِلَّا خَالِدٌ', en: 'The students attended except Zayd, and only Khalid read.' },
      tasks: [
        choice('Complete the affirmative exception [اِسْتِثْنَاءٌ تَامٌّ مُثْبَتٌ]: حَضَرَ الْقَوْمُ إِلَّا …', ['زَيْدًا', 'زَيْدٍ', 'زَيْدٌ'], 0, 'The set is stated in a complete affirmative exception.'),
        choice('What is خَالِدٌ in مَا قَرَأَ إِلَّا خَالِدٌ?', ['Nominative [مَرْفُوعٌ] subject [فَاعِلٌ]', 'Accusative [مَنْصُوبٌ] object [مَفْعُولٌ بِهِ]', 'Genitive [مَجْرُورٌ] possessor [مُضَافٌ إِلَيْهِ]'], 0, 'The set is unstated; the restricted sentence still needs its subject.'),
        choice('Can a complete negative connected exception [اِسْتِثْنَاءٌ تَامٌّ مَنْفِيٌّ مُتَّصِلٌ] allow two case analyses [إِعْرَابٌ]?', ['Yes: naṣb [نَصْبٌ] or following as badal [بَدَلٌ]', 'No: only jarr [جَرٌّ]', 'No: only naṣb [نَصْبٌ] in every case'], 0, 'Both recognized constructions are taught; context and vocalization guide the reading.'),
        word('Select the accusative [مَنْصُوبٌ] exception [مُسْتَثْنًى] in the reading.', 'حَضَرَ الطُّلَّابُ إِلَّا زَيْدًا وَمَا قَرَأَ إِلَّا خَالِدٌ', 3, 'زَيْدًا is excluded from the named set in an affirmative sentence.'),
        choice('Who read, according to the final clause?', ['Only Khalid', 'Every student except Khalid', 'No one'], 0, 'مَا … إِلَّا restricts the reading to Khalid.'),
      ],
    },
    {
      id: 'n28', track: 'nahwu', unit: '5 · Reading with precision', title: 'Calling someone', arabic: 'المنادى',
      goal: 'Explain why vocatives can show either ḍamma or an accusative ending.',
      examples: [
        { explanation: 'يَا introduces direct address. A simple proper-name vocative is built on the sign it would have in the nominative, but occupies an accusative position. Khalid therefore shows ḍamma without tanwin below; he is being addressed, not serving as a nominative subject.', ar: 'يَا خَالِدُ', en: 'O Khalid!', note: 'Simple proper-name vocative: built on ḍamma in an accusative position.' },
        { explanation: 'A vocative in iḍāfa is explicitly accusative rather than built on ḍamma. Here طَالِبَ is the addressed muḍāf and الْعِلْمِ remains genitive as its muḍāf ilayh. The form of the whole construction determines the vocative ending.', ar: 'يَا طَالِبَ الْعِلْمِ', en: 'O seeker of knowledge!', note: 'Muḍāf vocative is explicitly accusative.' },
        { explanation: 'For a common noun, intended reference matters. Addressing a particular man gives a form built on ḍamma; calling to any man gives accusative tanwin. To address a noun with ال, use يَا أَيُّهَا الطَّالِبُ: أَيُّ is the vocative, هَا draws attention, and الطَّالِبُ follows in the nominative.', ar: 'يَا رَجُلُ / يَا رَجُلًا', en: 'O (particular) man! / O (any) man!', note: 'Intended reference changes the vocative construction.' },
      ],
      caution: 'A visible ḍamma on يَا زَيْدُ does not make Zayd a nominative subject. Distinguish built form from grammatical position.',
      reading: { ar: 'يَا طَالِبَ الْعِلْمِ اقْرَأْ وَيَا خَالِدُ اسْمَعْ', en: 'O seeker of knowledge, read; and O Khalid, listen.' },
      tasks: [
        choice('Choose the simple proper-name vocative [مُنَادًى عَلَمٌ مُفْرَدٌ].', ['يَا خَالِدُ', 'يَا خَالِدٌ', 'يَا خَالِدٍ'], 0, 'It is built on ḍamma without tanwin.'),
        choice('Why is طَالِبَ accusative [مَنْصُوبٌ] in يَا طَالِبَ الْعِلْمِ?', ['It is a muḍāf vocative [مُنَادًى مُضَافٌ]', 'Every word after yā [يَا] has fatḥa [فَتْحَةٌ]', 'It is a past verb [فِعْلٌ مَاضٍ]'], 0, 'The iḍāfa construction takes explicit naṣb.'),
        word('Select the genitive [مَجْرُورٌ] possessor [مُضَافٌ إِلَيْهِ].', 'يَا طَالِبَ الْعِلْمِ', 2, 'الْعِلْمِ is muḍāf ilayh, not the directly called noun.'),
        word('Select the proper-name vocative [مُنَادًى عَلَمٌ] in the reading.', 'يَا طَالِبَ الْعِلْمِ اقْرَأْ وَيَا خَالِدُ اسْمَعْ', 5, 'خَالِدُ is built on ḍamma in the position of naṣb.'),
        choice('What are اقْرَأْ and اسْمَعْ?', ['Commands [أَفْعَالُ أَمْرٍ] to the addressed people', 'Genitive [مَجْرُورٌ] nouns [أَسْمَاءٌ]', 'Vocative particles [حُرُوفُ نِدَاءٍ]'], 0, 'The address establishes whom the commands concern.'),
      ],
    },
    {
      id: 'n29', track: 'nahwu', unit: '5 · Reading with precision', title: 'Lā negating a whole class', arabic: 'لا النافية للجنس',
      goal: 'Distinguish categorical lā from ordinary negation and prohibition.',
      examples: [
        { explanation: 'Lā nāfiya lil-jins denies any member of a class. Its ism must be indefinite and immediately follow it. A simple ism is built on its accusative sign in a position of naṣb: below رَجُلَ has fatḥa, and هُنَا supplies the location predicate.', ar: 'لَا رَجُلَ هُنَا', en: 'There is no man here.', note: 'The simple ism is built on fatḥa in a position of naṣb.' },
        { explanation: 'An ism in iḍāfa is explicitly accusative instead of built on fatḥa. Here طَالِبَ is accusative and عِلْمٍ genitive within the iḍāfa. The descriptive khabar مَهْمَلٌ is nominative; a phrase predicate would instead occupy the corresponding predicate position.', ar: 'لَا طَالِبَ عِلْمٍ مَهْمَلٌ', en: 'No seeker of knowledge is neglected.', note: 'The muḍāf ism is accusative; the predicate is nominative.' },
        { explanation: 'Distinguish categorical nominal negation from prohibitive لَا before a verb. The example tells someone not to write and governs jazm, visible as final sukūn. Ordinary verbal negation, as in لَا يَكْتُبُ (“he does not write”), instead leaves this verb indicative.', ar: 'لَا تَكْتُبْ', en: 'Do not write.', note: 'Prohibitive lā governs a jussive verb, a different construction.' },
      ],
      caution: 'Not every لَا before a noun works this way. Definiteness, separation, repetition, and intended meaning can change the analysis.',
      reading: { ar: 'لَا طَالِبَ فِي الْفَصْلِ وَلَا كِتَابَ عَلَى الْمَكْتَبِ', en: 'There is no student in the classroom and no book on the desk.' },
      tasks: [
        choice('Which example uses lā negating an entire class [لَا النَّافِيَةُ لِلْجِنْسِ]?', ['لَا رَجُلَ هُنَا', 'لَا تَكْتُبْ', 'لَا يَكْتُبُ'], 0, 'The nominal construction categorically denies a man’s presence.'),
        choice('What is the case position [مَحَلٌّ إِعْرَابِيٌّ] of رَجُلَ in لَا رَجُلَ هُنَا?', ['Naṣb [نَصْبٌ] as lā’s ism [اِسْمُ لَا]', 'Jarr [جَرٌّ] after a preposition [حَرْفُ جَرٍّ]', 'Rafʿ [رَفْعٌ] as subject [فَاعِلٌ] of a verb [فِعْلٌ]'], 0, 'The built fatḥa is distinguished from the syntactic position.'),
        choice('What is مَهْمَلٌ in لَا طَالِبَ عِلْمٍ مَهْمَلٌ?', ['Lā’s predicate [خَبَرُ لَا], nominative [مَرْفُوعٌ]', 'A genitive [مَجْرُورٌ] possessor [مُضَافٌ إِلَيْهِ]', 'A command [فِعْلُ أَمْرٍ]'], 0, 'عِلْمٍ completes the iḍāfa; مَهْمَلٌ is the predicate.'),
        word('Select the first ism of lā [اِسْمُ لَا] in the reading.', 'لَا طَالِبَ فِي الْفَصْلِ وَلَا كِتَابَ عَلَى الْمَكْتَبِ', 1, 'طَالِبَ is the simple indefinite ism of categorical lā.'),
        choice('What supplies the second predicate [خَبَرٌ]?', ['عَلَى الْمَكْتَبِ', 'كِتَابَ alone', 'فِي alone'], 0, 'The location phrase supplies the predicate: on the desk.'),
      ],
    },
    {
      id: 'n30', track: 'nahwu', unit: '5 · Reading with precision', title: 'Reason and accompaniment', arabic: 'المفعول لأجله والمفعول معه',
      goal: 'Recognize two accusative complements that are not direct objects.',
      examples: [
        { explanation: 'A mafʿūl li-ajlih is an accusative verbal noun explaining why an action occurs. Here طَلَبًا expresses the motivation for studying rather than the thing studied. In this basic construction, the motivation shares the action’s subject and time.', ar: 'دَرَسْتُ طَلَبًا لِلْعِلْمِ', en: 'I studied seeking knowledge.', note: 'طَلَبًا expresses the motivation, not the thing studied.' },
        { explanation: 'Apply the same test to a motivation of respect: the person standing also feels the respect at that time, so احْتِرَامًا expresses the reason in naṣb. A prepositional reason such as لِلتَّعَلُّمِ (“for learning”) instead has a genitive noun; shared meaning does not guarantee shared case analysis.', ar: 'قُمْتُ احْتِرَامًا لِلْمُعَلِّمِ', en: 'I stood out of respect for the teacher.', note: 'An accusative reason noun.' },
        { explanation: 'A different non-object accusative is mafʿūl maʿahu, after wāw of accompaniment. Here the traveler moves along the river; the river is not a second doer. Where both participants genuinely perform the action, ordinary coordination may instead be intended.', ar: 'سِرْتُ وَالنَّهْرَ', en: 'I traveled along the river.', note: 'Wāw of accompaniment; the river is not a coordinated traveler.' },
      ],
      caution: 'Do not assign accompaniment to every noun after wāw. Check the meaning, the grammatical construction, and whether coordination is intended.',
      reading: { ar: 'سِرْتُ وَالنَّهْرَ طَلَبًا لِلْهُدُوءِ', en: 'I traveled along the river seeking quiet.' },
      tasks: [
        word('Select the reason noun [مَفْعُولٌ لِأَجْلِهِ].', 'قُمْتُ احْتِرَامًا لِلْمُعَلِّمِ', 1, 'احْتِرَامًا answers why the speaker stood.'),
        choice('Which is genitive [مَجْرُورٌ], not an accusative [مَنْصُوبٌ] reason noun [مَفْعُولٌ لِأَجْلِهِ]?', ['طَلَبًا', 'احْتِرَامًا', 'لِلتَّعَلُّمِ'], 2, 'The lām preposition governs jarr.'),
        choice('Does the river perform the walking in سِرْتُ وَالنَّهْرَ?', ['No; it accompanies the route', 'Yes; it is a second walker', 'The sentence [جُمْلَةٌ] has no verb [فِعْلٌ]'], 0, 'This wāw conveys accompaniment, not shared agency.'),
        word('Select the accompaniment noun [مَفْعُولٌ مَعَهُ] in the reading.', 'سِرْتُ وَالنَّهْرَ طَلَبًا لِلْهُدُوءِ', 1, 'النَّهْرَ is accusative mafʿūl maʿahu after accompanying wāw.'),
        choice('What does طَلَبًا لِلْهُدُوءِ add?', ['The purpose or motivation', 'A new walking subject [فَاعِلٌ]', 'A genitive [مَجْرُورٌ] verb [فِعْلٌ]'], 0, 'The speaker traveled in pursuit of quiet.'),
      ],
    },
  ],
}
