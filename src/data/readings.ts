import type { Reading } from './types.ts'
import { a, q, h, check, divine } from './reading-helpers.ts'
import { extendedQuran } from './readings-quran.ts'
import { extendedHadith } from './readings-hadith.ts'
import { extendedHadith as longHadith, classicalReadings } from './readings-extended.ts'

export const readings: Reading[] = [
  q('1:1', 'In the name of Allah', 'In the name of Allah, the All-Merciful, the Especially Merciful.', 'Preposition · iḍāfa · adjectives', [
    a('in the name', 'بِـ is a preposition; اسْمِ is genitive with kasra and is a muḍāf. The phrase relates to an understood beginning/action.', 'بِـ + اسْم; noun with omitted initial alif in this conventional spelling. Root assignment for ism is debated; not forced here.', null, 'اسْم'),
    divine('Genitive muḍāf ilayh of اسْمِ.'),
    a('the All-Merciful', 'Genitive adjective of the divine name, marked with kasra.', 'Definite intensive adjective on فَعْلَان; the dagger alif is part of Uthmani orthography.', 'ر ح م', 'رَحْمَان'),
    a('the Especially Merciful', 'Second genitive adjective of the divine name.', 'Definite adjective on فَعِيل.', 'ر ح م', 'رَحِيم'),
  ], check('Why is the divine name genitive (الجَرُّ)?', ['It is the possessor (المُضَافُ إِلَيْهِ) after اسْمِ', 'It is a direct object (المَفْعُولُ بِهِ)', 'It is a past verb (الفِعْلُ المَاضِي)'], 0, 'بِسْمِ is a preposition plus a noun in iḍāfa; the divine name is its genitive second part.')),
  q('1:2', 'Praise and Lordship', 'All praise belongs to Allah, Lord of all worlds.', 'Nominal sentence · genitive chain', [
    a('all praise', 'Nominative mubtadaʾ with ḍamma. The prepositional phrase supplies its predicate.', 'Definite verbal noun on فَعْل.', 'ح م د', 'حَمْد'),
    divine('لِـ is a preposition; the divine name is genitive. The phrase is connected to an understood predicate.'),
    a('Lord', 'Genitive adjective or appositional dependent of the divine name; also a muḍāf.', 'Doubled-root noun; the shadda represents the repeated radical.', 'ر ب ب', 'رَبّ'),
    a('of all worlds', 'Genitive muḍāf ilayh, marked by yāʾ in this plural treated with sound-masculine-plural inflection.', 'ال + عَالَمِين; plural of عَالَم, not a finite verb.', 'ع ل م', 'عَالَم'),
  ], check('Which phrase is the predicate (الخَبَرُ) of الْحَمْدُ?', ['لِلَّهِ', 'الْعَالَمِينَ alone', 'رَبِّ alone'], 0, 'The prepositional phrase لِلَّهِ completes the nominal statement.')),
  q('1:3', 'Two descriptions of mercy', 'The All-Merciful, the Especially Merciful.', 'Adjective agreement · related patterns', [
    a('the All-Merciful', 'Genitive adjective continuing the description of Allah in the preceding verse.', 'Intensive adjective on فَعْلَان with definite article.', 'ر ح م', 'رَحْمَان'),
    a('the Especially Merciful', 'Genitive adjective continuing the same description.', 'Adjective on فَعِيل with definite article.', 'ر ح م', 'رَحِيم'),
  ], check('Why do these adjectives (النَّعْتُ) take the genitive (الجَرُّ)?', ['They follow the genitive divine name (المَنْعُوتُ المَجْرُورُ)', 'Every adjective (النَّعْتُ) is always genitive (الجَرُّ)', 'Both are direct objects (المَفْعُولُ بِهِ)'], 0, 'Read with 1:2: these descriptions follow the genitive divine name.'), 'This verse continues 1:2; it is not treated as an isolated nominal sentence.'),
  q('1:4', 'Master of the Day', 'Master of the Day of Recompense.', 'Active participle · nested iḍāfa', [
    a('Master / Owner', 'Genitive dependent of the divine name in 1:2, and muḍāf to يَوْمِ.', 'Active participle on فَاعِل, root م ل ك; the long alif appears as dagger alif in this spelling.', 'م ل ك', 'مَالِك'),
    a('of the Day', 'Genitive muḍāf ilayh of مَالِكِ and itself muḍāf.', 'Singular time noun.', 'ي و م', 'يَوْم'),
    a('of Recompense', 'Genitive muḍāf ilayh of يَوْمِ.', 'Definite noun on فِعْل; lexical sense here is judgment/recompense.', 'د ي ن', 'دِين'),
  ], check('Which word is both muḍāf ilayh (المُضَافُ إِلَيْهِ) and muḍāf (المُضَافُ)?', ['مَالِكِ', 'يَوْمِ', 'الدِّينِ'], 1, 'يَوْمِ depends on مَالِكِ and governs الدِّينِ in a nested iḍāfa.'), 'Analysis follows the surrounding passage and the Ḥafṣ reading مَالِكِ shown here.'),
  q('1:5', 'You alone', 'You alone we worship, and You alone we ask for help.', 'Fronted objects · Form X weak verb', [
    a('You alone', 'Detached object pronoun in an accusative position, fronted for restriction/emphasis.', 'إِيَّا with second-person masculine singular address. Pronoun, not a derived lexical stem.', null, 'إِيَّاكَ'),
    a('we worship', 'Indicative present verb with ḍamma; subject is understood نَحْنُ.', 'Form I imperfect, first-person plural, active; عَبَدَ يَعْبُدُ.', 'ع ب د', 'عَبَدَ'),
    a('and You alone', 'وَ joins the clauses; the detached object pronoun is fronted again.', 'Conjunction + independent object pronoun; no root assigned to either segment.', null, 'إِيَّاكَ'),
    a('we ask for help', 'Indicative present verb, subject understood نَحْنُ; its object is the preceding pronoun.', 'Form X first-person plural imperfect of اِسْتَعَانَ; hollow root with surface vowel changes.', 'ع و ن', 'اِسْتَعَانَ'),
  ], check('What does fronting (التَّقْدِيمُ) إِيَّاكَ express?', ['Restriction (الحَصْرُ): You alone', 'Past tense (المَاضِي)', 'A feminine subject (فَاعِلٌ مُؤَنَّثٌ)'], 0, 'The object precedes the verb, emphasizing “You alone”.')),
  q('1:6', 'A request for guidance', 'Guide us to the straight path.', 'Supplicatory imperative · two objects', [
    a('guide us', 'Imperative used in supplication; subject understood أَنْتَ; ـنَا is the first object.', 'Form I command of هَدَى يَهْدِي, final-weak; final weak letter deleted, plus object ـنَا.', 'ه د ي', 'هَدَى'),
    a('the path', 'Accusative second object of اهْدِ, marked with fatḥa.', 'Definite singular noun. Root convention ص ر ط; not a productive verb derivation being asserted.', 'ص ر ط', 'صِرَاط'),
    a('the straight', 'Accusative adjective of الصِّرَاطَ, agreeing in definiteness and case.', 'Form X active participle of اِسْتَقَامَ; hollow root affects the surface stem.', 'ق و م', 'مُسْتَقِيم'),
  ], check('What is ـنَا in اهْدِنَا?', ['Subject (الفَاعِلُ): we', 'Object (المَفْعُولُ بِهِ): us', 'Possessor (المُضَافُ إِلَيْهِ): our'], 1, 'The command has an understood second-person subject; ـنَا is its object.')),
  q('1:7', 'The path described', 'The path of those You have favored—not of those who incur anger, nor of those who go astray.', 'Relative clause · passive and active participles', [
    a('the path', 'Accusative substitute/appositional explanation of الصِّرَاطَ in 1:6; muḍāf.', 'Singular noun, in iḍāfa rather than carrying ال.', 'ص ر ط', 'صِرَاط'),
    a('of those whom', 'Relative pronoun in a genitive position as muḍāf ilayh.', 'Masculine plural relative pronoun; indeclinable, no derivational root assigned.', null, 'الَّذِينَ'),
    a('You favored', 'Past verb; ـتَ is the subject “You”. The clause is the relative ṣila.', 'Form IV past of أَنْعَمَ, second-person masculine singular.', 'ن ع م', 'أَنْعَمَ'),
    a('upon them', 'عَلَى + ـهِمْ; pronoun in a genitive position. The phrase attaches to أَنْعَمْتَ.', 'Preposition and third-person masculine plural pronoun; no lexical derivation.', null, 'عَلَى'),
    a('not / other than', 'Genitive dependent, commonly parsed as adjective or substitute of الَّذِينَ; muḍāf.', 'Relational noun used for exclusion; not a negative verb.', 'غ ي ر', 'غَيْر'),
    a('those incurring anger', 'Genitive muḍāf ilayh after غَيْرِ. The following phrase completes the passive expression.', 'Definite Form I passive participle on مَفْعُول from غَضِبَ; used with عَلَى.', 'غ ض ب', 'مَغْضُوب'),
    a('upon them', 'Prepositional phrase connected to مَغْضُوب; in the traditional passive analysis it supplies the deputy-subject function.', 'عَلَى + third-person masculine plural pronoun.', null, 'عَلَى'),
    a('nor', 'وَ coordinates; لَا reinforces the preceding negative/exclusive sense.', 'Conjunction + negative particle. No derivational root.', null, 'لَا'),
    a('those who go astray', 'Genitive, coordinated with الْمَغْضُوبِ, marked by yāʾ as a sound masculine plural.', 'Plural active participle of ضَلَّ; doubled root, singular ضَالّ.', 'ض ل ل', 'ضَالّ'),
  ], check('Which is a passive participle (اِسْمُ المَفْعُولِ)?', ['أَنْعَمْتَ', 'الْمَغْضُوبِ', 'الَّذِينَ'], 1, 'مَغْضُوب follows مَفْعُول. ضَالّ is active, and الَّذِينَ is a relative pronoun.'), 'Continues 1:6. Traditional parses of غَيْرِ differ; a common genitive dependent analysis is given, not an exclusive ruling.'),
  q('94:1', 'An opening question', 'Have We not opened your breast for you?', 'Question · lam · object suffix', [
    a('have … not?', 'أَ is interrogative; لَمْ negates and governs jazm.', 'Two attached particles; no root or nominal pattern.', null, 'لَمْ'),
    a('We open / expand', 'Present verb jussive after لَمْ, marked by sukūn; understood subject نَحْنُ. The negation has past force.', 'Form I imperfect first-person plural, active, from شَرَحَ يَشْرَحُ.', 'ش ر ح', 'شَرَحَ'),
    a('for you', 'لِـ preposition + second-person pronoun in a genitive position; attached to نَشْرَحْ.', 'Preposition + pronoun; no productive root derivation.', null, 'لِـ'),
    a('your breast', 'Accusative direct object with fatḥa; muḍāf + possessive ـكَ.', 'Singular noun صَدْر on فَعْل + second-person masculine singular pronoun.', 'ص د ر', 'صَدْر'),
  ], check('Why does نَشْرَحْ take the jussive (الجَزْمُ)?', ['It follows لَمْ', 'It is a noun (اِسْمٌ)', 'Its subject is feminine (فَاعِلٌ مُؤَنَّثٌ)'], 0, 'Lam governs jazm and gives this present form past-negative meaning.')),
  q('94:2', 'A burden lifted', 'And We lifted from you your burden.', 'Past suffix · object vs subject', [
    a('and We lifted', 'وَ joins; past verb with ـنَا as its subject.', 'Form I past first-person plural وَضَعْنَا; initial-weak root whose wāw is retained in the past.', 'و ض ع', 'وَضَعَ'),
    a('from you', 'عَنْ preposition + ـكَ in a genitive position; connected to وَضَعْنَا.', 'Preposition plus second-person masculine singular pronoun.', null, 'عَنْ'),
    a('your burden', 'Accusative direct object, muḍāf + possessive ـكَ.', 'Singular noun وِزْر on فِعْل; root-initial wāw.', 'و ز ر', 'وِزْر'),
  ], check('What is ـنَا in وَضَعْنَا?', ['Object (المَفْعُولُ بِهِ): us', 'Subject (الفَاعِلُ): We', 'Possessor (المُضَافُ إِلَيْهِ): our'], 1, 'The past suffix ـنَا after a consonantal stem with sukūn expresses the subject.')),
  q('94:3', 'The relative clause', 'Which weighed heavily upon your back.', 'Relative dependent · Form IV', [
    a('which', 'Relative pronoun in an accusative position, describing وِزْرَكَ in 94:2.', 'Masculine singular relative; indeclinable, no derivational root assigned.', null, 'الَّذِي'),
    a('weighed heavily upon', 'Past verb; subject understood هُوَ returns to the burden. The clause is the relative ṣila.', 'Form IV past, third-person masculine singular; أَنْقَضَ.', 'ن ق ض', 'أَنْقَضَ'),
    a('your back', 'Accusative direct object; muḍāf + ـكَ as possessor.', 'Singular noun ظَهْر on فَعْل.', 'ظ ه ر', 'ظَهْر'),
  ], check('What does الَّذِي refer back to?', ['The burden in 94:2', 'A newly introduced student', 'The word for “you”'], 0, 'The relative clause describes وِزْرَكَ, your burden.'), 'This verse is a relative clause dependent on the burden mentioned in 94:2.'),
  q('94:4', 'Remembrance raised', 'And We raised for you your remembrance.', 'Subject suffix · noun possession', [
    a('and We raised', 'وَ joins; past verb with ـنَا as its subject.', 'Form I past first-person plural, رَفَعَ.', 'ر ف ع', 'رَفَعَ'),
    a('for you', 'لِـ preposition + possessive-form pronoun in a genitive position.', 'Attached preposition and second-person masculine singular pronoun.', null, 'لِـ'),
    a('your remembrance', 'Accusative direct object; مُضاف to ـكَ.', 'Verbal noun ذِكْر on فِعْل, with an attached possessor.', 'ذ ك ر', 'ذِكْر'),
  ], check('Which word contains the direct object (المَفْعُولُ بِهِ)?', ['وَرَفَعْنَا', 'لَكَ', 'ذِكْرَكَ'], 2, 'ذِكْرَكَ is accusative as the object of رَفَعْنَا.')),
  q('94:5', 'Ease with hardship', 'For indeed, with hardship there is ease.', 'Inna · fronted predicate', [
    a('for indeed', 'فَ connects with the preceding context; إِنَّ emphasizes and governs its ism.', 'Conjunction + inna; both are particles without a root.', null, 'إِنَّ'),
    a('with', 'Accusative adverb of accompaniment, muḍāf. The phrase connects to a fronted predicate.', 'Relational/adverbial noun, not treated here as a derived triliteral form.', null, 'مَعَ'),
    a('the hardship', 'Genitive muḍāf ilayh of مَعَ, marked by kasra.', 'Definite noun عُسْر on فُعْل.', 'ع س ر', 'عُسْر'),
    a('ease', 'Delayed ism of إِنَّ, accusative with fatḥa/tanwin.', 'Indefinite noun يُسْر on فُعْل.', 'ي س ر', 'يُسْر'),
  ], check('Why does يُسْرًا take the accusative (النَّصْبُ)?', ['It is inna’s delayed noun (اِسْمُ إِنَّ المُؤَخَّرُ)', 'It is a direct object (المَفْعُولُ بِهِ)', 'Every indefinite noun (النَّكِرَةُ) takes the accusative (النَّصْبُ)'], 0, 'The fronted adverbial predicate comes before the accusative ism.')),
  q('94:6', 'The assurance repeated', 'Indeed, with hardship there is ease.', 'Adverbial predicate · definiteness', [
    a('indeed', 'Particle governing an accusative ism and nominative-position predicate.', 'Emphatic particle, not a conditional verb or a lexical root.', null, 'إِنَّ'),
    a('with', 'Accusative adverb of accompaniment, muḍāf; connected to the fronted predicate.', 'Relational/adverbial noun; no productive root analysis assigned.', null, 'مَعَ'),
    a('the hardship', 'Genitive muḍāf ilayh following مَعَ.', 'ال + عُسْر, a definite noun.', 'ع س ر', 'عُسْر'),
    a('ease', 'Delayed accusative ism of إِنَّ.', 'Indefinite noun on فُعْل.', 'ي س ر', 'يُسْر'),
  ], check('Which noun (الاِسْمُ) is definite (مَعْرِفَةٌ)?', ['الْعُسْرِ', 'يُسْرًا', 'Both have الْـ'], 0, 'الْعُسْرِ has the article. يُسْرًا is indefinite with tanwin.')),
  q('94:7', 'When you are free', 'So when you are free, strive.', 'Idhā · conditional response · command', [
    a('so when', 'فَ connects; إِذَا introduces a future-time conditional circumstance.', 'Conjunction + time/conditional expression; no productive triliteral derivation.', null, 'إِذَا'),
    a('you have finished / are free', 'Past verb with ـتَ as subject, in the clause following إِذَا; future-time sense in this conditional context.', 'Form I past second-person masculine singular, فَرَغَ.', 'ف ر غ', 'فَرَغَ'),
    a('then strive', 'فَ links the conditional response; imperative with understood subject أَنْتَ.', 'Form I command of نَصِبَ يَنْصَبُ, “to toil/be exerted”; connecting hamza after فَ.', 'ن ص ب', 'نَصِبَ'),
  ], check('Why can the past form (الفِعْلُ المَاضِي) فَرَغْتَ refer to the future?', ['The condition (الشَّرْطُ) with إِذَا gives future context', 'It is a noun (اِسْمٌ)', 'The suffix means they'], 0, 'Morphological past/perfect form and contextual time are not always identical.')),
  q('94:8', 'Turn toward your Lord', 'And toward your Lord direct your longing.', 'Fronted phrase · command', [
    a('and toward', 'وَ connects; إِلَى is a preposition governing jarr.', 'Conjunction + preposition; no lexical root.', null, 'إِلَى'),
    a('your Lord', 'Genitive after إِلَى with kasra; muḍāf + possessive ـكَ.', 'Doubled-root noun رَبّ + pronoun.', 'ر ب ب', 'رَبّ'),
    a('then direct your longing', 'فَ connects; imperative with understood subject أَنْتَ. The preceding phrase attaches to it.', 'Form I command of رَغِبَ يَرْغَبُ, with a connecting hamza.', 'ر غ ب', 'رَغِبَ'),
  ], check('What governs the genitive (الجَرُّ) of رَبِّكَ?', ['إِلَى', 'The imperative’s fatḥa (فَتْحَةُ فِعْلِ الأَمْرِ)', 'The conjunction (حَرْفُ العَطْفِ) وَ alone'], 0, 'The preposition إِلَى governs the genitive noun.')),
  q('112:1', 'Say: He is Allah', 'Say: He is Allah, One.', 'Irregular command · nominal structure', [
    a('say', 'Imperative with understood subject أَنْتَ; the following utterance is its content.', 'Form I command of قَالَ يَقُولُ. Hollow root; the long middle vowel is absent here.', 'ق و ل', 'قَالَ'),
    a('He', 'Independent pronoun in a nominative position as a topic. It can also be discussed as a pronoun of شأن in a traditional analysis.', 'Third-person masculine singular pronoun; no derivational root assigned.', null, 'هُوَ'),
    divine('Nominative predicate in a simple topic analysis; alternative nested-sentence analyses are known.'),
    a('One', 'Nominative predicate/second predicate in this pedagogical analysis; ḍamma with tanwin.', 'Singular noun/adjectival expression of oneness; not analyzed by cutting off its hamza.', 'أ ح د', 'أَحَد'),
  ], check('What is the root (الجَذْرُ) of قُلْ?', ['ق ل ل', 'ق و ل', 'ق ا ل'], 1, 'Compare قَالَ يَقُولُ; the command belongs to the hollow root ق و ل.'), 'هُوَ and the following nominal structure have more than one traditional parse. A simple teaching parse is shown; the meaning is not derived from one parse alone.'),
  q('112:2', 'The one turned to', 'Allah, the Self-Sufficient, whom all turn to.', 'Topic · definite predicate', [
    divine('Nominative topic (mubtadaʾ), marked by ḍamma.'),
    a('the Self-Sufficient, turned to by all', 'Nominative definite predicate with ḍamma.', 'Definite noun on فَعَل. Its theological sense is broader than a pattern gloss.', 'ص م د', 'صَمَد'),
  ], check('Must every predicate (الخَبَرُ) be indefinite (نَكِرَةٌ)?', ['Yes', 'No; الصَّمَدُ is a definite predicate (خَبَرٌ مَعْرِفَةٌ)', 'Only verbs (الأَفْعَالُ) can be predicates (الخَبَرُ)'], 1, 'A definite predicate is possible; the beginner pattern is not an absolute restriction.')),
  q('112:3', 'Neither begetting nor begotten', 'He neither begets nor is begotten.', 'Lam · active/passive · initial weak', [
    a('not', 'Negative particle governing jazm and past-negative force.', 'Particle; no root.', null, 'لَمْ'),
    a('He begets', 'Present jussive after لَمْ, with sukūn; subject understood هُوَ.', 'Form I active imperfect of وَلَدَ يَلِدُ; initial wāw deleted.', 'و ل د', 'وَلَدَ'),
    a('and not', 'وَ joins; لَمْ governs the next jussive verb.', 'Conjunction + negative mood particle.', null, 'لَمْ'),
    a('He is begotten', 'Present passive jussive after لَمْ, with sukūn; understood deputy subject هُوَ.', 'Form I passive imperfect of وَلَدَ; initial root wāw remains visible after passive prefix يُـ.', 'و ل د', 'وَلَدَ'),
  ], check('What distinguishes يَلِدْ from يُولَدْ?', ['Active (المَبْنِيُّ لِلْمَعْلُومِ) vs passive (المَبْنِيُّ لِلْمَجْهُولِ)', 'Singular (المُفْرَدُ) vs plural (الجَمْعُ)', 'Different roots (الجُذُورُ)'], 0, 'Both share و ل د; voice and the stem shape differ.')),
  q('112:4', 'No equivalent', 'And none is equivalent to Him.', 'Kāna family · delayed ism', [
    a('and not', 'وَ joins; لَمْ negates and governs jazm.', 'Two particles without a root.', null, 'لَمْ'),
    a('is / has been', 'Jussive imperfect of كَانَ after لَمْ, marked by sukūn. Its ism comes later.', 'Form I hollow imperfect يَكُونُ shortened under jazm to يَكُنْ; connected reading here shows يَكُن.', 'ك و ن', 'كَانَ'),
    a('to Him', 'لِـ preposition + ـهُ in a genitive position; connected to كُفُوًا.', 'Attached preposition and third-person masculine singular pronoun; small wāw is a recitation sign, not a root.', null, 'لِـ'),
    a('equivalent', 'Fronted accusative khabar of يَكُنْ.', 'Singular noun/adjectival expression on فُعُل; hamza is a root radical.', 'ك ف أ', 'كُفُؤ'),
    a('anyone / any one', 'Delayed nominative ism of يَكُنْ, marked with ḍamma/tanwin.', 'Indefinite singular noun in negative context.', 'أ ح د', 'أَحَد'),
  ], check('Which is the delayed noun of kāna (اِسْمُ كَانَ المُؤَخَّرُ) in يَكُنْ?', ['لَهُ', 'كُفُوًا', 'أَحَدٌ'], 2, 'أَحَدٌ is nominative; كُفُوًا is the fronted accusative predicate.')),
  q('108:1', 'Abundant good', 'Indeed, We have given you al-Kawthar.', 'Inna with pronoun · two objects', [
    a('indeed We', 'إِنَّ + ـنَا; the pronoun is in an accusative position as inna’s ism.', 'Particle + first-person plural pronoun; no lexical root.', null, 'إِنَّ'),
    a('We gave you', 'Past verb: ـنَا is subject, ـكَ is first object. The verbal clause is inna’s predicate.', 'Form IV أَعْطَى, final-weak root; past first-person plural with second-person object.', 'ع ط و', 'أَعْطَى'),
    a('al-Kawthar / abundant good', 'Accusative second object of أَعْطَيْنَا.', 'Definite intensive noun on فَوْعَل from the abundance family; its referent requires tafsir, not morphology alone.', 'ك ث ر', 'كَوْثَر'),
  ], check('What is ـكَ in أَعْطَيْنَاكَ?', ['The subject (الفَاعِلُ)', 'The first object (المَفْعُولُ بِهِ الأَوَّلُ)', 'A preposition (حَرْفُ جَرٍّ)'], 1, 'ـنَا is “We”, while ـكَ is the recipient object “you”.')),
  q('108:2', 'Prayer and sacrifice', 'So pray to your Lord and sacrifice.', 'Weak Form II command · possession', [
    a('so pray', 'فَ connects; command with understood subject أَنْتَ.', 'Form II imperative of صَلَّى يُصَلِّي; final weak letter deleted in the command.', 'ص ل و', 'صَلَّى'),
    a('to your Lord', 'لِـ governs genitive رَبِّ; ـكَ is a genitive possessive pronoun.', 'Preposition + doubled-root noun + second-person pronoun.', 'ر ب ب', 'رَبّ'),
    a('and sacrifice', 'وَ joins a second imperative; subject understood أَنْتَ.', 'Form I command of نَحَرَ يَنْحَرُ, with connecting hamza.', 'ن ح ر', 'نَحَرَ'),
  ], check('Why is صَلِّ shorter than يُصَلِّي?', ['It is an imperative of a final-weak verb (أَمْرُ الفِعْلِ النَّاقِصِ)', 'It has no root (جَذْرٌ)', 'It is a noun (اِسْمٌ)'], 0, 'The final weak letter is deleted in the command; shadda belongs to Form II.')),
  q('108:3', 'The one cut off', 'Indeed, the one who hates you is the one cut off.', 'Inna · active participle · separating pronoun', [
    a('indeed', 'Emphatic particle governing an accusative ism.', 'Particle; no derivational root.', null, 'إِنَّ'),
    a('the one hating you', 'Accusative ism of إِنَّ, muḍāf; ـكَ is in a genitive position in the iḍāfa, semantically its object.', 'Form I active participle شَانِئ on فَاعِل with a root hamza + pronoun.', 'ش ن أ', 'شَانِئ'),
    a('he / the very one', 'Separating pronoun (ḍamīr faṣl) in this analysis, without a case position; a nested topic analysis is also possible.', 'Independent third-person masculine singular pronoun, no root.', null, 'هُوَ'),
    a('the one cut off', 'Nominative predicate of إِنَّ in the separating-pronoun analysis.', 'Adjective on أَفْعَل, root ب ت ر; not a comparative meaning “more cut off” by default.', 'ب ت ر', 'أَبْتَر'),
  ], check('What is the word form (الصِّيغَةُ) of شَانِئ?', ['Form I active participle (اِسْمُ فَاعِلٍ ثُلَاثِيٌّ مُجَرَّدٌ)', 'Form IV past (مَاضِي بَابِ أَفْعَلَ)', 'A preposition (حَرْفُ جَرٍّ)'], 0, 'It follows فَاعِل and describes the one hating.'), 'هُوَ can be parsed as a separating pronoun or as a topic in a nested nominal predicate. One common analysis is presented.'),
  q('96:1', 'Read in your Lord’s name', 'Read in the name of your Lord who created.', 'Command · iḍāfa · relative clause', [
    a('read / recite', 'Imperative with understood subject أَنْتَ.', 'Form I command of قَرَأَ يَقْرَأُ; root-final hamza, with connecting hamza at the beginning.', 'ق ر أ', 'قَرَأَ'),
    a('in the name', 'بِـ preposition + genitive اسْمِ, a muḍāf.', 'Preposition + noun اسْم; disputed root derivation not assigned here.', null, 'اسْم'),
    a('of your Lord', 'Genitive muḍāf ilayh after اسْمِ; رَبّ is itself muḍāf to ـكَ.', 'Doubled-root noun + second-person possessive pronoun.', 'ر ب ب', 'رَبّ'),
    a('who', 'Relative pronoun in a genitive position describing رَبِّكَ.', 'Masculine singular relative pronoun; indeclinable and not productively derived.', null, 'الَّذِي'),
    a('created', 'Past verb, subject understood هُوَ referring to the Lord; relative ṣila. No explicit object is given in this verse.', 'Form I past, third-person masculine singular, active.', 'خ ل ق', 'خَلَقَ'),
  ], check('Which word is both muḍāf ilayh (المُضَافُ إِلَيْهِ) and muḍāf (المُضَافُ)?', ['رَبِّكَ', 'خَلَقَ', 'اقْرَأْ'], 0, 'رَبِّ is genitive after اسْم and muḍāf to the pronoun ـكَ.')),
  q('96:3', 'The Most Generous', 'Read; and your Lord is the Most Generous.', 'Nominal sentence · elative adjective', [
    a('read / recite', 'Imperative, understood subject أَنْتَ.', 'Form I command of قَرَأَ, with hamzated final radical.', 'ق ر أ', 'قَرَأَ'),
    a('and your Lord', 'وَ introduces a nominal clause; رَبُّ is nominative topic and muḍāf to ـكَ.', 'Doubled-root noun رَبّ + second-person pronoun.', 'ر ب ب', 'رَبّ'),
    a('the Most Generous', 'Nominative definite predicate of رَبُّكَ.', 'Elative adjective on أَفْعَل; not a Form IV finite verb despite similar consonants.', 'ك ر م', 'أَكْرَم'),
  ], check('Is الْأَكْرَمُ a Form IV past verb (مَاضِي بَابِ أَفْعَلَ)?', ['Yes', 'No, a definite elative (اِسْمُ تَفْضِيلٍ مَعْرِفَةٌ)', 'No, a preposition (حَرْفُ جَرٍّ)'], 1, 'The article and nominal predicate role identify the adjective, not أَكْرَمَ “he honored”.')),
  h('h01', 'Sincere counsel', 'Ṣaḥīḥ Muslim 55a · opening statement', 'https://sunnah.com/muslim:55a', 'الدِّينُ النَّصِيحَةُ',
    'Religion is sincere counsel.', 'Definite topic and predicate', [
      a('religion', 'Nominative topic, marked with ḍamma.', 'Definite noun on فِعْل.', 'د ي ن', 'دِين'),
      a('sincere counsel', 'Nominative definite predicate.', 'Definite noun on فَعِيلَة. Meaning includes sincerity and counsel, not merely unsolicited advice.', 'ن ص ح', 'نَصِيحَة'),
    ], check('What is the iʿrāb (الإِعْرَابُ) of both nouns (الاِسْمُ)?', ['Nominative (الرَّفْعُ)', 'Accusative (النَّصْبُ)', 'Genitive (الجَرُّ)'], 0, 'They form a topic–predicate sentence; a definite predicate is possible.')),
  h('h02', 'Purification and faith', 'Ṣaḥīḥ Muslim 223 · opening excerpt', 'https://sunnah.com/muslim:223', 'الطُّهُورُ شَطْرُ الإِيمَانِ',
    'Purification is half of faith.', 'Predicate as an iḍāfa', [
      a('purification', 'Nominative topic.', 'Definite verbal noun on فُعُول; root ط ه ر.', 'ط ه ر', 'طُهُور'),
      a('half', 'Nominative predicate and muḍāf.', 'Singular noun on فَعْل; no tanwin because it heads an iḍāfa.', 'ش ط ر', 'شَطْر'),
      a('of faith', 'Genitive muḍāf ilayh of شَطْرُ.', 'Definite Form IV verbal noun إِيمَان from آمَنَ, with hamza-related surface changes.', 'أ م ن', 'إِيمَان'),
    ], check('Why does شَطْرُ not take tanwin (التَّنْوِينُ)?', ['It is a muḍāf (المُضَافُ)', 'It is a past verb (الفِعْلُ المَاضِي)', 'It is indeclinable (مَبْنِيٌّ)'], 0, 'The predicate is an iḍāfa: شَطْرُ الإِيمَانِ.')),
  h('h03', 'A good word', 'Ṣaḥīḥ al-Bukhārī 2989 · matn excerpt', 'https://sunnah.com/bukhari:2989', 'وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
    'And a good word is charity.', 'Adjective versus predicate', [
      a('and the word', 'وَ connects to the larger narration; الْكَلِمَةُ is a nominative topic.', 'Definite feminine singular noun + conjunction.', 'ك ل م', 'كَلِمَة'),
      a('good', 'Nominative definite feminine singular adjective of الْكَلِمَةُ.', 'Adjective طَيِّب with feminine ة; weak-middle lexical adjective, not a finite Form II verb.', 'ط ي ب', 'طَيِّب'),
      a('charity', 'Nominative indefinite predicate.', 'Feminine singular noun صَدَقَة.', 'ص د ق', 'صَدَقَة'),
    ], check('Which is the predicate (الخَبَرُ), not an adjective (النَّعْتُ) of الْكَلِمَةُ?', ['الطَّيِّبَةُ', 'صَدَقَةٌ', 'وَ'], 1, 'صَدَقَةٌ supplies the statement; الطَّيِّبَةُ modifies the topic.')),
  h('h04', 'Do not become angry', 'Ṣaḥīḥ al-Bukhārī 6116 · repeated counsel', 'https://sunnah.com/bukhari:6116', 'لاَ تَغْضَبْ',
    'Do not become angry.', 'Prohibitive lā · jussive', [
      a('do not', 'Prohibitive particle governing jazm.', 'Particle; no root or derivation.', null, 'لَا'),
      a('become angry', 'Second-person present jussive with sukūn after prohibitive lā; subject understood أَنْتَ.', 'Form I imperfect of غَضِبَ يَغْضَبُ, second-person masculine singular.', 'غ ض ب', 'غَضِبَ'),
    ], check('What is the iʿrāb (الإِعْرَابُ) of تَغْضَبْ?', ['Indicative (الرَّفْعُ)', 'Subjunctive (النَّصْبُ)', 'Jussive (الجَزْمُ)'], 2, 'Prohibitive lā governs jazm, marked by sukūn on this regular-final verb.')),
  h('h05', 'Make things easy', 'Ṣaḥīḥ al-Bukhārī 69 · matn excerpt', 'https://sunnah.com/bukhari:69', 'يَسِّرُوا وَلاَ تُعَسِّرُوا',
    'Make things easy and do not make them difficult.', 'Form II command · plural prohibition', [
      a('make easy', 'Plural imperative; built on deletion of mood nūn, with wāw as subject.', 'Form II imperative of يَسَّرَ, masculine plural. Final alif is orthographic, not pronounced.', 'ي س ر', 'يَسَّرَ'),
      a('and do not', 'Conjunction وَ + prohibitive لَا, governing the following jussive.', 'Two particles without a derivational root.', null, 'لَا'),
      a('make difficult', 'Present jussive after prohibitive lā, marked by deletion of nūn; wāw is subject.', 'Form II imperfect of عَسَّرَ, second-person masculine plural active.', 'ع س ر', 'عَسَّرَ'),
    ], check('What marks jazm (الجَزْمُ) in تُعَسِّرُوا?', ['Final sukūn (السُّكُونُ)', 'Deletion of nūn (حَذْفُ النُّونِ)', 'Deletion of the subject wāw (حَذْفُ وَاوِ الجَمَاعَةِ)'], 1, 'It belongs to the five-verb inflection family; the plural subject wāw remains.')),
  h('h06', 'With those one loves', 'Ṣaḥīḥ al-Bukhārī 6168 · matn', 'https://sunnah.com/bukhari:6168', 'الْمَرْءُ مَعَ مَنْ أَحَبَّ',
    'A person is with those whom they love.', 'Adverbial predicate · relative man', [
      a('the person', 'Nominative topic.', 'Definite singular noun with root-final hamza.', 'م ر أ', 'مَرْء'),
      a('with', 'Accusative adverb of accompaniment, muḍāf; phrase connected to the predicate.', 'Relational/adverbial noun; no productive triliteral derivation assigned.', null, 'مَعَ'),
      a('whom', 'Relative مَنْ in a genitive position after مَعَ, not an interrogative here.', 'Indeclinable relative expression referring to a person; no root.', null, 'مَنْ'),
      a('he loved', 'Past verb; understood subject refers to الْمَرْءُ. The returning object pronoun is omitted (أَحَبَّهُ understood).', 'Form IV past أَحَبَّ from doubled root ح ب ب. Surface shadda does not make this Form II.', 'ح ب ب', 'أَحَبَّ'),
    ], check('Is مَنْ a question word (اِسْمُ اِسْتِفْهَامٍ) here?', ['Yes, “who?”', 'No, a relative pronoun (اِسْمٌ مَوْصُولٌ): whom', 'It means “from”'], 1, 'The context gives a relative clause; مِنْ “from” has a different vowel.')),
  h('h07', 'Safety from harm', 'Ṣaḥīḥ al-Bukhārī 10 · opening matn excerpt', 'https://sunnah.com/bukhari:10', 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
    'The Muslim is one from whose tongue and hand Muslims are safe.', 'Relative clause · two verb families', [
      a('the Muslim', 'Nominative topic.', 'Definite Form IV active participle مُسْلِم from أَسْلَمَ.', 'س ل م', 'مُسْلِم'),
      a('one who', 'Relative pronoun in a nominative position as predicate.', 'Indeclinable relative مَنْ, no derivational root.', null, 'مَنْ'),
      a('were safe', 'Past verb; الْمُسْلِمُونَ is its following subject. Clause is the relative ṣila.', 'Form I past سَلِمَ, third-person masculine singular before explicit plural subject.', 'س ل م', 'سَلِمَ'),
      a('the Muslims', 'Nominative subject of سَلِمَ, marked by wāw.', 'Definite sound masculine plural of Form IV active participle مُسْلِم.', 'س ل م', 'مُسْلِم'),
      a('from', 'Preposition governing the following noun.', 'Particle مِنْ, not relative مَنْ; no root.', null, 'مِنْ'),
      a('his tongue', 'Genitive after مِنْ, muḍāf + ـهِ as possessor. The pronoun returns to the relative referent.', 'Singular noun لِسَان + third-person masculine singular pronoun.', 'ل س ن', 'لِسَان'),
      a('and his hand', 'وَ joins يَدِ to لِسَانِ in the genitive; ـهِ is possessor.', 'Noun يَد with historical root ي د ي; not analyzed by demanding three visible stem letters.', 'ي د ي', 'يَد'),
    ], check('Why does الْمُسْلِمُونَ take the nominative (الرَّفْعُ)?', ['It is the subject (الفَاعِلُ) of سَلِمَ', 'It follows مِنْ', 'It is a direct object (المَفْعُولُ بِهِ)'], 0, 'The Muslims are the ones safe from harm; wāw marks this sound masculine plural’s rafʿ.')),
  h('h08', 'Actions and intentions', 'Ṣaḥīḥ al-Bukhārī 1 · opening matn excerpt', 'https://sunnah.com/bukhari:1', 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
    'Actions are judged by intentions.', 'Restrictive innamā · broken plural', [
      a('only / indeed', 'إِنَّ joined to restraining مَا; in this construction inna does not make the next noun accusative.', 'Compound of particles; no derivational root.', null, 'إِنَّمَا'),
      a('the actions', 'Nominative topic with ḍamma; not an accusative ism of inna here.', 'Definite broken plural أَعْمَال on أَفْعَال, singular عَمَل.', 'ع م ل', 'عَمَل'),
      a('by intentions', 'بِـ governs genitive النِّيَّاتِ; the phrase supplies the predicate relation.', 'Preposition + definite sound feminine plural of نِيَّة, root ن و ي; weak-root surface changes.', 'ن و ي', 'نِيَّة'),
    ], check('Why does الأَعْمَالُ not take the accusative (النَّصْبُ) after إِنَّمَا?', ['مَا blocks inna’s government (مَا الكَافَّةُ)', 'It is a verb (فِعْلٌ)', 'The article (أَلْ) always blocks the accusative (النَّصْبُ)'], 0, 'This is a distinct particle construction; do not apply the beginner inna rule blindly.')),
  ...extendedQuran,
  ...extendedHadith,
  ...longHadith,
  ...classicalReadings,
]

export const analysisCount = readings.reduce((count, reading) => count + reading.words.length, 0)
