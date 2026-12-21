import { choice, word, write } from './types.ts'
import type { Lesson } from './types.ts'

export const sarfExtensions: Record<string, Lesson[]> = {
  s04: [{
    id: 's21', track: 'sarf', unit: '1 · Roots and sound verbs', title: 'The six common Form I classes', arabic: 'أبواب الثلاثي المجرد',
    goal: 'Learn the six conventional past–imperfect vowel pairs as vocabulary families.',
    examples: [
      { explanation: 'The six common Form I classes pair the past and imperfect middle vowels. Start with a–u and a–i below: both past stems have fatḥa, but their imperfects differ. The letters a, i, and u mean fatḥa, kasra, and ḍamma, not different derived forms.', ar: 'نَصَرَ يَنْصُرُ / ضَرَبَ يَضْرِبُ', en: 'help / strike', note: 'Two basic classes sharing past a, with imperfect u versus i.' },
      { explanation: 'The next two classes share imperfect fatḥa but differ in the past: فَتَحَ يَفْتَحُ is a–a, while سَمِعَ يَسْمَعُ is i–a. Learn both halves of a pair; neither tense’s middle vowel alone supplies the whole lexical class.', ar: 'فَتَحَ يَفْتَحُ / سَمِعَ يَسْمَعُ', en: 'open / hear', note: 'Imperfect a can accompany different past vowels.' },
      { explanation: 'The u–u and i–i pairs complete the six common classes. حَسِبَ (“suppose”) also has يَحْسَبُ: the i–i pairing shown is an attested option, not its only imperfect. Since كَتَبَ يَكْتُبُ and جَلَسَ يَجْلِسُ share a past vowel but not an imperfect vowel, store each verb’s past, imperfect, meaning, and attested maṣdar together.', ar: 'كَرُمَ يَكْرُمُ / حَسِبَ يَحْسِبُ', en: 'be noble / suppose', note: 'The u–u and i–i classes complete this introductory six-class scheme.' },
    ],
    caution: 'Different textbooks number the six classes differently. Learn the actual vowel pair, not an unexplained class number. This is not a rule for guessing every dictionary form.',
    reading: { ar: 'جَلَسَ الطَّالِبُ وَيَجْلِسُ الْمُعَلِّمُ قُرْبَهُ', en: 'The student sat, and the teacher sits near him.' },
    tasks: [
      choice('Which pair has i–a [كَسْرٌ ـ فَتْحٌ] middle vowels?', ['سَمِعَ يَسْمَعُ', 'نَصَرَ يَنْصُرُ', 'كَرُمَ يَكْرُمُ'], 0, 'سَمِعَ has past kasra; يَسْمَعُ has imperfect fatḥa.'),
      choice('Which pair belongs to the i–i [كَسْرٌ ـ كَسْرٌ] class [بَابٌ]?', ['حَسِبَ يَحْسِبُ', 'فَتَحَ يَفْتَحُ', 'عَلَّمَ يُعَلِّمُ'], 0, 'The middle sīn carries kasra in both basic stems.'),
      choice('Are these six classes [أَبْوَابٌ] six different derived forms [أَوْزَانٌ مَزِيدَةٌ]?', ['No; all are basic Form I [ثُلَاثِيٌّ مُجَرَّدٌ]', 'Yes; each adds another letter', 'They are noun cases [إِعْرَابُ الْأَسْمَاءِ]'], 0, 'Stem class and derived-form number are separate classifications.'),
      word('Select the imperfect [فِعْلٌ مُضَارِعٌ] in the reading.', 'جَلَسَ الطَّالِبُ وَيَجْلِسُ الْمُعَلِّمُ قُرْبَهُ', 2, 'يَجْلِسُ has kasra on ل, the second radical.'),
      choice('Which learned vowel pair fits جَلَسَ يَجْلِسُ?', ['a–u [فَتْحٌ ـ ضَمٌّ]', 'a–i [فَتْحٌ ـ كَسْرٌ]', 'u–u [ضَمٌّ ـ ضَمٌّ]'], 1, 'Past middle fatḥa and imperfect middle kasra give a–i.'),
    ],
  }],
  s12: [{
    id: 's25', track: 'sarf', unit: '2 · Actions and derived nouns', title: 'Stable qualities and comparison', arabic: 'الصفة المشبهة واسم التفضيل',
    goal: 'Distinguish a quality adjective and an elative from an active participle.',
    examples: [
      { explanation: 'A ṣifa mushabbaha commonly expresses an established quality rather than the occurrence of an action. Below كَرِيمٌ, from كَرُمَ, describes generosity. Contrast the active participle كَاتِبٌ, from كَتَبَ, which describes a writer or someone writing.', ar: 'رَجُلٌ كَرِيمٌ', en: 'a generous man', note: 'كَرِيمٌ expresses a quality, pattern فَعِيلٌ.' },
      { explanation: 'An elative (ism tafḍīl) often follows أَفْعَلُ and expresses “more/most”. Here أَكْبَرُ compares Khalid with Zayd using مِنْ; context determines whether age or size is intended. Not every word of this shape is comparative: أَحْمَرُ is a color adjective.', ar: 'خَالِدٌ أَكْبَرُ مِنْ زَيْدٍ', en: 'Khalid is older/bigger than Zayd.', note: 'أَكْبَرُ is an elative; context supplies the dimension.' },
      { explanation: 'In a basic comparison with مِنْ, a bare elative remains masculine singular even when describing a female, as below. Other comparisons have special forms such as خَيْرٌ and شَرٌّ, or require أَكْثَرُ plus a maṣdar; do not form every comparison by mechanical substitution.', ar: 'هِيَ أَكْبَرُ مِنْ أُخْتِهَا', en: 'She is older/bigger than her sister.', note: 'Bare comparative with مِنْ stays masculine singular.' },
    ],
    caution: 'This introduces recognition, not every condition for forming elatives or the full agreement rules with ال and iḍāfa. Check attested usage before creating a comparison.',
    reading: { ar: 'خَالِدٌ كَرِيمٌ وَهُوَ أَكْبَرُ مِنْ أَخِيهِ', en: 'Khalid is generous, and he is older than his brother.' },
    tasks: [
      choice('Which is a quality adjective [صِفَةٌ مُشَبَّهَةٌ] here?', ['كَرِيمٌ', 'كَتَبَ', 'مَكْتُوبٌ'], 0, 'كَرِيمٌ describes an established quality from كَرُمَ.'),
      choice('Choose the bare comparative [اِسْمُ تَفْضِيلٍ] for هِيَ … مِنْ أُخْتِهَا.', ['أَكْبَرُ', 'كُبْرَى', 'كَاتِبَةٌ'], 0, 'This bare elative construction with مِنْ uses أَفْعَلُ.'),
      choice('Is every أَفْعَلُ word a comparative [اِسْمُ تَفْضِيلٍ]?', ['No; أَحْمَرُ is a color adjective [صِفَةُ لَوْنٍ]', 'Yes, without exception', 'No Arabic word uses that pattern [وَزْنٌ]'], 0, 'Pattern resemblance does not settle lexical category.'),
      word('Select the elative [اِسْمُ تَفْضِيلٍ] in the reading.', 'خَالِدٌ كَرِيمٌ وَهُوَ أَكْبَرُ مِنْ أَخِيهِ', 3, 'أَكْبَرُ compares Khalid with his brother.'),
      choice('What is the root [جَذْرٌ] of أَكْبَرُ?', ['ك ب ر', 'أ ك ب', 'ك ر م'], 0, 'The initial hamza belongs to the elative formation; ك ر م belongs to كَرِيمٌ.'),
    ],
  }],
  s17: [{
    id: 's22', track: 'sarf', unit: '3 · Derived verb families', title: 'Conjugating a derived family', arabic: 'تصريف المزيد',
    goal: 'Carry person endings, commands, and participles through a derived stem.',
    examples: [
      { explanation: 'Person endings also attach to derived stems. Keep Form II doubling while changing the past subject, imperfect ending, or command addressee. The command عَلِّمُوا comes from second-person jussive تُعَلِّمُوا with its person prefix removed; it needs no connecting hamza.', ar: 'عَلَّمْتُ / يُعَلِّمُونَ / عَلِّمُوا', en: 'I taught / they teach / teach! (plural)', note: 'The person changes while the Form II stem remains recognizable.' },
      { explanation: 'Commands must follow their own derived family. Form IV uses أَكْرِمْ from تُكْرِمْ and retains a cutting hamza pronounced in connected speech. Compare Form X تَسْتَغْفِرْ → اِسْتَغْفِرْ, whose initial hamza is connecting rather than cutting.', ar: 'أَكْرَمَ / يُكْرِمُ / أَكْرِمْ', en: 'he honored / he honors / honor!', note: 'Form IV past and command retain hamzat al-qaṭʿ.' },
      { explanation: 'For these sound derived stems, replace the imperfect person prefix with مُـ to form participles. Penultimate kasra gives active and fatḥa gives passive, as below or in مُسْتَغْفِرٌ / مُسْتَغْفَرٌ. Check lexical meaning and transitivity before choosing a translation.', ar: 'مُعَلِّمٌ / مُعَلَّمٌ', en: 'one teaching / one taught', note: 'Penultimate vowel distinguishes active and passive participles.' },
    ],
    caution: 'The rule is for the sound stems shown. Weak radicals and assimilation can alter visible patterns; the base pattern must not overwrite an attested irregular form.',
    reading: { ar: 'عَلَّمْنَا الطُّلَّابَ ثُمَّ قُلْنَا عَلِّمُوا غَيْرَكُمْ', en: 'We taught the students, then said: teach others.' },
    tasks: [
      choice('Choose “we taught”.', ['عَلَّمْنَا', 'عَلِمْنَا', 'تَعَلَّمْنَا'], 0, 'Form II doubling is retained with the first-person plural suffix.'),
      choice('Which is the Form IV [بَابُ الْإِفْعَالِ · أَفْعَلَ] command [فِعْلُ أَمْرٍ]?', ['اِكْرِمْ', 'أَكْرِمْ', 'يُكْرِمُ'], 1, 'The command uses hamzat al-qaṭʿ: أَكْرِمْ.'),
      choice('Choose the passive participle [اِسْمُ مَفْعُولٍ] of عَلَّمَ.', ['مُعَلِّمٌ', 'مُعَلَّمٌ', 'عَالِمٌ'], 1, 'Fatḥa before the final radical marks this passive participle.'),
      word('Select the derived command [أَمْرُ الْمَزِيدِ] for a plural addressee [جَمْعُ الْمُخَاطَبِينَ] in the reading.', 'عَلَّمْنَا الطُّلَّابَ ثُمَّ قُلْنَا عَلِّمُوا غَيْرَكُمْ', 4, 'عَلِّمُوا is Form II command with the masculine plural addressee suffix.'),
      choice('What is the root [جَذْرٌ] of عَلَّمْنَا?', ['ع ل م', 'ع ل ن', 'ت ع ل'], 0, 'The shadda is derivational and ـنَا is a subject suffix; neither adds a radical.'),
    ],
  }],
  s19: [
    {
      id: 's23', track: 'sarf', unit: '4 · Beyond the sound root', title: 'Weak-family transformations', arabic: 'تطبيق المعتل',
      goal: 'Track actual changes through common weak, doubled, and hamzated forms.',
      examples: [
        { explanation: 'Track a final-weak family across suffixes and mood. Root yāʾ reappears in رَمَيْتُ, while jazm deletes the final weak letter of يَرْمِي. The command is اِرْمِ. Masculine plural رَمَوْا changes differently, so do not simply append every ending to one fixed written stem.', ar: 'رَمَى / رَمَيْتُ / لَمْ يَرْمِ', en: 'he threw / I threw / he did not throw', note: 'The yāʾ radical reappears before ـتُ and is deleted in the jussive.' },
        { explanation: 'In a hollow root, the weak radical is internal rather than final. The stem shortens in قُلْتُ and لَمْ يَقُلْ; the latter’s sign of jazm is final sukūn, not deletion of a final weak radical. Compare command قُلْ and initial-weak وَعَدَ يَعِدُ عِدْ, where a different root position changes.', ar: 'قَالَ / قُلْتُ / لَمْ يَقُلْ', en: 'he said / I said / he did not say', note: 'Hollow-stem shortening is not deletion of a final weak radical.' },
        { explanation: 'Doubled and hamzated roots need their own checks. The two د radicals separate before ـتُ in مَدَدْتُ. By contrast, the root hamza of قَرَأَ stays in يَقْرَأُ and اِقْرَأْ; the reductions seen in other families do not justify deleting it.', ar: 'مَدَّ / مَدَدْتُ / قَرَأَ / اِقْرَأْ', en: 'he extended / I extended / he read / read!', note: 'Doubled radicals separate; root hamza remains in this command.' },
      ],
      caution: 'These selected families do not supply every weak-verb conjugation. Doubly weak roots, exceptional variants, and detailed iʿlāl/ibdāl require a fuller Sarf text and teacher.',
      reading: { ar: 'قُلْتُ الْحَقَّ وَلَمْ أَرْمِ الْكِتَابَ', en: 'I spoke the truth and did not throw the book.' },
      tasks: [
        choice('Choose “I threw”.', ['رَمَيْتُ', 'رَمَاتُ', 'رَمَوْا'], 0, 'The final yāʾ radical is visible before the consonantal suffix.'),
        choice('Which form loses a final weak letter [حَرْفُ عِلَّةٍ] as its jazm sign [عَلَامَةُ الْجَزْمِ]?', ['لَمْ يَرْمِ', 'لَمْ يَقُلْ', 'لَمْ يَكْتُبْ'], 0, 'The final yāʾ of يَرْمِي is omitted. The others have final sukūn.'),
        write('Change مَدَّ to “I extended” (vowels optional).', ['مددت'], 'The second and third radicals separate before ـتُ: مَدَدْتُ.'),
        word('Select the final-weak [نَاقِصٌ] jussive [مَجْزُومٌ] in the reading.', 'قُلْتُ الْحَقَّ وَلَمْ أَرْمِ الْكِتَابَ', 3, 'أَرْمِ is first-person jussive, with the final root yāʾ omitted after lam.'),
        choice('What is the root [جَذْرٌ] of قُلْتُ?', ['ق و ل', 'ق ل ت', 'ق ا ل'], 0, 'The suffix is not a radical; يَقُولُ reveals the middle wāw.'),
      ],
    },
    {
      id: 's24', track: 'sarf', unit: '4 · Beyond the sound root', title: 'Four-radical words', arabic: 'الرباعي',
      goal: 'Recognize a basic quadriliteral family without inventing a three-letter root.',
      examples: [
        { explanation: 'A basic quadriliteral verb has four radicals: د ح ر ج fills فَعْلَلَ. The imperfect follows يُفَعْلِلُ and the common maṣdar فَعْلَلَةٌ. Track all four radicals through the three forms below instead of forcing them into a triliteral template.', ar: 'دَحْرَجَ يُدَحْرِجُ دَحْرَجَةً', en: 'he rolled / he rolls / rolling', note: 'In يُدَحْرِجُهُ (“he rolls it”), يُـ marks the person and ـهُ is an object pronoun; neither is a radical.' },
        { explanation: 'The sound quadriliteral family also forms active and passive participles with مُـ. Kasra before the last radical gives the one rolling something; fatḥa gives what is rolled. The extra length does not change this contrast between the two penultimate vowels.', ar: 'مُدَحْرِجٌ / مُدَحْرَجٌ', en: 'one rolling / rolled', note: 'The penultimate vowel distinguishes the participles.' },
        { explanation: 'Repeated letters can still fill four radical positions: وَسْوَسَ has root و س و س. Conversely, four written consonants do not guarantee four radicals: أَكْرَمَ has triliteral root ك ر م plus a Form IV hamza. Distinguish root positions from pattern additions.', ar: 'وَسْوَسَ / أَكْرَمَ', en: 'he whispered / he honored', note: 'Four-radical basic verb versus three-radical Form IV.' },
      ],
      caution: 'This introduces the basic quadriliteral pattern, not all augmented quadriliteral forms. A reliable lexicon remains necessary for unfamiliar roots and meanings.',
      reading: { ar: 'دَحْرَجَ الْوَلَدُ الْحَجَرَ وَيُدَحْرِجُهُ أَخُوهُ', en: 'The boy rolled the stone, and his brother rolls it.' },
      tasks: [
        choice('Which has four root radicals [حُرُوفٌ أَصْلِيَّةٌ]?', ['دَحْرَجَ', 'أَكْرَمَ', 'كَاتَبَ'], 0, 'The radicals are د ح ر ج; the other examples have triliteral roots.'),
        choice('Choose the basic quadriliteral [رُبَاعِيٌّ مُجَرَّدٌ] imperfect [مُضَارِعٌ] pattern [وَزْنٌ].', ['يُفَعْلِلُ', 'يَفْعُلُ', 'يَسْتَفْعِلُ'], 0, 'Four radical slots are represented by ف ع ل ل.'),
        write('Recover the four radicals [حُرُوفٌ أَصْلِيَّةٌ] of يُوَسْوِسُ, joined or spaced.', ['وسوس', 'و س و س'], 'Remove the imperfect prefix and retain both repetitions: و س و س.'),
        word('Select the imperfect [مُضَارِعٌ] quadriliteral [رُبَاعِيٌّ] word in the reading.', 'دَحْرَجَ الْوَلَدُ الْحَجَرَ وَيُدَحْرِجُهُ أَخُوهُ', 3, 'وَ + يُدَحْرِجُ + ـهُ contains conjunction, quadriliteral imperfect, and object pronoun.'),
        choice('What is ـهُ on يُدَحْرِجُهُ?', ['An attached object pronoun [ضَمِيرُ نَصْبٍ مُتَّصِلٌ]', 'The fourth radical [حَرْفٌ أَصْلِيٌّ]', 'A derivational prefix [حَرْفٌ زَائِدٌ]'], 0, 'It refers to the stone; the fourth radical is ج.'),
      ],
    },
  ],
}
