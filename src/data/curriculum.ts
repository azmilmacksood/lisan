import { nahwu } from './nahwu.ts'
import { sarf } from './sarf.ts'
import type { LearningMode, Lesson, Track } from './types.ts'

export const pathStages = [
  { title: 'Getting started', ids: ['n01', 'n02', 'n03', 'n04', 's01', 's02', 's04', 's21'] },
  { title: 'Building sentences', ids: ['n05', 'n21', 'n06', 'n07', 'n08', 'n22', 'n09', 'n10', 's03', 's05'] },
  { title: 'Working with verbs', ids: ['n15', 's06', 's07', 'n11', 'n12', 's08', 'n23', 'n13', 'n14', 'n31'] },
  { title: 'Connecting ideas', ids: ['n16', 'n19', 'n17', 'n24', 'n18', 's09', 's10', 's11', 's12', 's25'] },
  { title: 'Adding detail', ids: ['n25', 'n26', 'n27', 'n28', 'n29', 'n30', 's13', 's14', 's15', 's16', 's17', 's22'] },
  { title: 'Reading with confidence', ids: ['s18', 's19', 's23', 's24', 's20', 'n20'] },
] as const

const shortArabic: Record<string, string> = {
  n01: 'أَقْسَامُ الْكَلِمَةِ', n02: 'الْمَعْرِفَةُ وَالنَّكِرَةُ', n03: 'الْجِنْسُ وَالْعَدَدُ',
  n04: 'الضَّمَائِرُ وَالْإِشَارَةُ', n05: 'الْإِعْرَابُ', n06: 'حُرُوفُ الْجَرِّ',
  n07: 'الْإِضَافَةُ', n08: 'النَّعْتُ وَالْمَنْعُوتُ', n09: 'الْمُبْتَدَأُ وَالْخَبَرُ',
  n10: 'الْفِعْلُ وَالْفَاعِلُ', n11: 'الْمَفْعُولُ بِهِ', n12: 'الضَّمَائِرُ الْمُتَّصِلَةُ',
  n13: 'كَانَ وَأَخَوَاتُهَا', n14: 'إِنَّ وَأَخَوَاتُهَا', n15: 'إِعْرَابُ الْمُضَارِعِ',
  n16: 'الْأَسْمَاءُ الْمَوْصُولَةُ', n17: 'الْعَطْفُ وَالتَّوْكِيدُ', n18: 'الظَّرْفُ وَالْحَالُ',
  n19: 'الشَّرْطُ وَجَوَابُهُ', n20: 'الْإِعْرَابُ التَّطْبِيقِيُّ', n21: 'عَلَامَاتُ الْإِعْرَابِ الْفَرْعِيَّةُ',
  n22: 'الْأَسْمَاءُ الْخَمْسَةُ وَالْمَمْنُوعُ مِنَ الصَّرْفِ', n23: 'نَائِبُ الْفَاعِلِ', n24: 'الْبَدَلُ',
  n25: 'الْمَفْعُولُ الْمُطْلَقُ', n26: 'التَّمْيِيزُ', n27: 'الِاسْتِثْنَاءُ',
  n28: 'الْمُنَادَى', n29: 'لَا النَّافِيَةُ لِلْجِنْسِ', n30: 'الْمَفْعُولُ لِأَجْلِهِ وَمَعَهُ', n31: 'ظَنَّ وَأَخَوَاتُهَا',
  s01: 'الْجَذْرُ وَالْوَزْنُ', s02: 'الْفِعْلُ الْمَاضِي', s03: 'تَصْرِيفُ الْمَاضِي', s04: 'بِنَاءُ الْمُضَارِعِ',
  s05: 'تَصْرِيفُ الْمُضَارِعِ', s06: 'فِعْلُ الْأَمْرِ', s07: 'النَّفْيُ وَالنَّهْيُ',
  s08: 'الْمَعْلُومُ وَالْمَجْهُولُ', s09: 'اسْمُ الْفَاعِلِ', s10: 'اسْمُ الْمَفْعُولِ', s11: 'الْمَصْدَرُ',
  s12: 'الزَّمَانُ وَالْمَكَانُ وَالْآلَةُ', s13: 'فَعَّلَ وَفَاعَلَ', s14: 'أَفْعَلَ',
  s15: 'تَفَعَّلَ وَتَفَاعَلَ', s16: 'انْفَعَلَ وَافْتَعَلَ', s17: 'افْعَلَّ وَاسْتَفْعَلَ',
  s18: 'الْمِثَالُ وَالْأَجْوَفُ', s19: 'النَّاقِصُ وَالْمُضَعَّفُ وَالْمَهْمُوزُ',
  s20: 'التَّحْلِيلُ الصَّرْفِيُّ', s21: 'أَبْوَابُ الثُّلَاثِيِّ الْمُجَرَّدِ', s22: 'تَصْرِيفُ الْمَزِيدِ',
  s23: 'تَطْبِيقُ الْمُعْتَلِّ', s24: 'الرُّبَاعِيُّ', s25: 'الصِّفَةُ الْمُشَبَّهَةُ وَالتَّفْضِيلُ',
}
const formatLesson = (lesson: Lesson): Lesson => ({
  ...lesson, title: `${lesson.track === 'nahwu' ? 'Nahwu' : 'Sarf'}: ${lesson.title}`, arabic: shortArabic[lesson.id] ?? lesson.arabic,
})
export const tracks = [
  { id: 'nahwu', title: 'Nahwu', arabic: 'النَّحْوُ', lessons: nahwu.map(formatLesson) },
  { id: 'sarf', title: 'Sarf', arabic: 'الصَّرْفُ', lessons: sarf.map(formatLesson) },
] as const
const catalog = new Map(tracks.flatMap(track => track.lessons).map(lesson => [lesson.id, lesson]))
export const lessons: Lesson[] = pathStages.flatMap((stage, index) => stage.ids.map(id => {
  const lesson = catalog.get(id)
  if (!lesson) throw new Error(`Unknown lesson in learning path: ${id}`)
  return { ...lesson, unit: `${index + 1} · ${stage.title}` }
}))

export const lessonSequence = (mode: LearningMode, topic: Track): Lesson[] =>
  mode === 'single' ? lessons : tracks.find(track => track.id === topic)!.lessons
