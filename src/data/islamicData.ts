export interface SurahMeta {
  number: number;
  name: string;
  englishName: string;
  ayahs: number;
  type: 'مكية' | 'مدنية';
  startPage: number;
  juz: number;
}

// Complete 114 Surahs with their exact Madinah Mushaf starting pages (1 - 604)
export const SURAHS_META: SurahMeta[] = [
  { number: 1, name: 'الفاتحة', englishName: 'Al-Fatiha', ayahs: 7, type: 'مكية', startPage: 1, juz: 1 },
  { number: 2, name: 'البقرة', englishName: 'Al-Baqarah', ayahs: 286, type: 'مدنية', startPage: 2, juz: 1 },
  { number: 3, name: 'آل عمران', englishName: 'Aal-E-Imran', ayahs: 200, type: 'مدنية', startPage: 50, juz: 3 },
  { number: 4, name: 'النساء', englishName: 'An-Nisa', ayahs: 176, type: 'مدنية', startPage: 77, juz: 4 },
  { number: 5, name: 'المائدة', englishName: 'Al-Maidah', ayahs: 120, type: 'مدنية', startPage: 106, juz: 6 },
  { number: 6, name: 'الأنعام', englishName: 'Al-Anam', ayahs: 165, type: 'مكية', startPage: 128, juz: 7 },
  { number: 7, name: 'الأعراف', englishName: 'Al-Araf', ayahs: 206, type: 'مكية', startPage: 151, juz: 8 },
  { number: 8, name: 'الأنفال', englishName: 'Al-Anfal', ayahs: 75, type: 'مدنية', startPage: 177, juz: 9 },
  { number: 9, name: 'التوبة', englishName: 'At-Tawbah', ayahs: 129, type: 'مدنية', startPage: 187, juz: 10 },
  { number: 10, name: 'يونس', englishName: 'Yunus', ayahs: 109, type: 'مكية', startPage: 208, juz: 11 },
  { number: 11, name: 'هود', englishName: 'Hud', ayahs: 123, type: 'مكية', startPage: 221, juz: 11 },
  { number: 12, name: 'يوسف', englishName: 'Yusuf', ayahs: 111, type: 'مكية', startPage: 235, juz: 12 },
  { number: 13, name: 'الرعد', englishName: 'Ar-Rad', ayahs: 43, type: 'مدنية', startPage: 249, juz: 13 },
  { number: 14, name: 'إبراهيم', englishName: 'Ibrahim', ayahs: 52, type: 'مكية', startPage: 255, juz: 13 },
  { number: 15, name: 'الحجر', englishName: 'Al-Hijr', ayahs: 99, type: 'مكية', startPage: 262, juz: 14 },
  { number: 16, name: 'النحل', englishName: 'An-Nahl', ayahs: 128, type: 'مكية', startPage: 267, juz: 14 },
  { number: 17, name: 'الإسراء', englishName: 'Al-Isra', ayahs: 111, type: 'مكية', startPage: 282, juz: 15 },
  { number: 18, name: 'الكهف', englishName: 'Al-Kahf', ayahs: 110, type: 'مكية', startPage: 293, juz: 15 },
  { number: 19, name: 'مريم', englishName: 'Maryam', ayahs: 98, type: 'مكية', startPage: 305, juz: 16 },
  { number: 20, name: 'طه', englishName: 'Taha', ayahs: 135, type: 'مكية', startPage: 312, juz: 16 },
  { number: 21, name: 'الأنبياء', englishName: 'Al-Anbiya', ayahs: 112, type: 'مكية', startPage: 322, juz: 17 },
  { number: 22, name: 'الحج', englishName: 'Al-Hajj', ayahs: 78, type: 'مدنية', startPage: 332, juz: 17 },
  { number: 23, name: 'المؤمنون', englishName: 'Al-Muminun', ayahs: 118, type: 'مكية', startPage: 342, juz: 18 },
  { number: 24, name: 'النور', englishName: 'An-Nur', ayahs: 64, type: 'مدنية', startPage: 350, juz: 18 },
  { number: 25, name: 'الفرقان', englishName: 'Al-Furqan', ayahs: 77, type: 'مكية', startPage: 359, juz: 18 },
  { number: 26, name: 'الشعراء', englishName: 'Ash-Shuara', ayahs: 227, type: 'مكية', startPage: 367, juz: 19 },
  { number: 27, name: 'النمل', englishName: 'An-Naml', ayahs: 93, type: 'مكية', startPage: 377, juz: 19 },
  { number: 28, name: 'القصص', englishName: 'Al-Qasas', ayahs: 88, type: 'مكية', startPage: 385, juz: 20 },
  { number: 29, name: 'العنكبوت', englishName: 'Al-Ankabut', ayahs: 69, type: 'مكية', startPage: 396, juz: 20 },
  { number: 30, name: 'الروم', englishName: 'Ar-Rum', ayahs: 60, type: 'مكية', startPage: 404, juz: 21 },
  { number: 31, name: 'لقمان', englishName: 'Luqman', ayahs: 34, type: 'مكية', startPage: 411, juz: 21 },
  { number: 32, name: 'السجدة', englishName: 'As-Sajdah', ayahs: 30, type: 'مكية', startPage: 415, juz: 21 },
  { number: 33, name: 'الأحزاب', englishName: 'Al-Ahzab', ayahs: 73, type: 'مدنية', startPage: 418, juz: 21 },
  { number: 34, name: 'سبأ', englishName: 'Saba', ayahs: 54, type: 'مكية', startPage: 428, juz: 22 },
  { number: 35, name: 'فاطر', englishName: 'Fatir', ayahs: 45, type: 'مكية', startPage: 434, juz: 22 },
  { number: 36, name: 'يس', englishName: 'Ya-Sin', ayahs: 83, type: 'مكية', startPage: 440, juz: 22 },
  { number: 37, name: 'الصافات', englishName: 'As-Saffat', ayahs: 182, type: 'مكية', startPage: 446, juz: 23 },
  { number: 38, name: 'ص', englishName: 'Sad', ayahs: 88, type: 'مكية', startPage: 453, juz: 23 },
  { number: 39, name: 'الزمر', englishName: 'Az-Zumar', ayahs: 75, type: 'مكية', startPage: 458, juz: 23 },
  { number: 40, name: 'غافر', englishName: 'Ghafir', ayahs: 85, type: 'مكية', startPage: 467, juz: 24 },
  { number: 41, name: 'فصلت', englishName: 'Fussilat', ayahs: 54, type: 'مكية', startPage: 477, juz: 24 },
  { number: 42, name: 'الشورى', englishName: 'Ash-Shura', ayahs: 53, type: 'مكية', startPage: 483, juz: 25 },
  { number: 43, name: 'الزخرف', englishName: 'Az-Zukhruf', ayahs: 89, type: 'مكية', startPage: 489, juz: 25 },
  { number: 44, name: 'الدخان', englishName: 'Ad-Dukhan', ayahs: 59, type: 'مكية', startPage: 496, juz: 25 },
  { number: 45, name: 'الجاثية', englishName: 'Al-Jathiyah', ayahs: 37, type: 'مكية', startPage: 499, juz: 25 },
  { number: 46, name: 'الأحقاف', englishName: 'Al-Ahqaf', ayahs: 35, type: 'مكية', startPage: 502, juz: 26 },
  { number: 47, name: 'محمد', englishName: 'Muhammad', ayahs: 38, type: 'مدنية', startPage: 507, juz: 26 },
  { number: 48, name: 'الفتح', englishName: 'Al-Fath', ayahs: 29, type: 'مدنية', startPage: 511, juz: 26 },
  { number: 49, name: 'الحجرات', englishName: 'Al-Hujurat', ayahs: 18, type: 'مدنية', startPage: 515, juz: 26 },
  { number: 50, name: 'ق', englishName: 'Qaf', ayahs: 45, type: 'مكية', startPage: 518, juz: 26 },
  { number: 51, name: 'الذاريات', englishName: 'Adh-Dhariyat', ayahs: 60, type: 'مكية', startPage: 520, juz: 26 },
  { number: 52, name: 'الطور', englishName: 'At-Tur', ayahs: 49, type: 'مكية', startPage: 523, juz: 27 },
  { number: 53, name: 'النجم', englishName: 'An-Najm', ayahs: 62, type: 'مكية', startPage: 526, juz: 27 },
  { number: 54, name: 'القمر', englishName: 'Al-Qamar', ayahs: 55, type: 'مكية', startPage: 528, juz: 27 },
  { number: 55, name: 'الرحمن', englishName: 'Ar-Rahman', ayahs: 78, type: 'مدنية', startPage: 531, juz: 27 },
  { number: 56, name: 'الواقعة', englishName: 'Al-Waqiah', ayahs: 96, type: 'مكية', startPage: 534, juz: 27 },
  { number: 57, name: 'الحديد', englishName: 'Al-Hadid', ayahs: 29, type: 'مدنية', startPage: 537, juz: 27 },
  { number: 58, name: 'المجادلة', englishName: 'Al-Mujadila', ayahs: 22, type: 'مدنية', startPage: 542, juz: 28 },
  { number: 59, name: 'الحشر', englishName: 'Al-Hashr', ayahs: 24, type: 'مدنية', startPage: 545, juz: 28 },
  { number: 60, name: 'الممتحنة', englishName: 'Al-Mumtahanah', ayahs: 13, type: 'مدنية', startPage: 549, juz: 28 },
  { number: 61, name: 'الصف', englishName: 'As-Saff', ayahs: 14, type: 'مدنية', startPage: 551, juz: 28 },
  { number: 62, name: 'الجمعة', englishName: 'Al-Jumuah', ayahs: 11, type: 'مدنية', startPage: 553, juz: 28 },
  { number: 63, name: 'المنافقون', englishName: 'Al-Munafiqun', ayahs: 11, type: 'مدنية', startPage: 554, juz: 28 },
  { number: 64, name: 'التغابن', englishName: 'At-Taghabun', ayahs: 18, type: 'مدنية', startPage: 556, juz: 28 },
  { number: 65, name: 'الطلاق', englishName: 'At-Talaq', ayahs: 12, type: 'مدنية', startPage: 558, juz: 28 },
  { number: 66, name: 'التحريم', englishName: 'At-Tahrim', ayahs: 12, type: 'مدنية', startPage: 560, juz: 28 },
  { number: 67, name: 'الملك', englishName: 'Al-Mulk', ayahs: 30, type: 'مكية', startPage: 562, juz: 29 },
  { number: 68, name: 'القلم', englishName: 'Al-Qalam', ayahs: 52, type: 'مكية', startPage: 564, juz: 29 },
  { number: 69, name: 'الحاقة', englishName: 'Al-Haqqah', ayahs: 52, type: 'مكية', startPage: 566, juz: 29 },
  { number: 70, name: 'المعارج', englishName: 'Al-Maarij', ayahs: 44, type: 'مكية', startPage: 568, juz: 29 },
  { number: 71, name: 'نوح', englishName: 'Nuh', ayahs: 28, type: 'مكية', startPage: 570, juz: 29 },
  { number: 72, name: 'الجن', englishName: 'Al-Jinn', ayahs: 28, type: 'مكية', startPage: 572, juz: 29 },
  { number: 73, name: 'المزمل', englishName: 'Al-Muzzammil', ayahs: 20, type: 'مكية', startPage: 574, juz: 29 },
  { number: 74, name: 'المدثر', englishName: 'Al-Muddaththir', ayahs: 56, type: 'مكية', startPage: 575, juz: 29 },
  { number: 75, name: 'القيامة', englishName: 'Al-Qiyamah', ayahs: 40, type: 'مكية', startPage: 577, juz: 29 },
  { number: 76, name: 'الإنسان', englishName: 'Al-Insan', ayahs: 31, type: 'مدنية', startPage: 578, juz: 29 },
  { number: 77, name: 'المرسلات', englishName: 'Al-Mursalat', ayahs: 50, type: 'مكية', startPage: 580, juz: 29 },
  { number: 78, name: 'النبأ', englishName: 'An-Naba', ayahs: 40, type: 'مكية', startPage: 582, juz: 30 },
  { number: 79, name: 'النازعات', englishName: 'An-Naziat', ayahs: 46, type: 'مكية', startPage: 583, juz: 30 },
  { number: 80, name: 'عبس', englishName: 'Abasa', ayahs: 42, type: 'مكية', startPage: 585, juz: 30 },
  { number: 81, name: 'التكوير', englishName: 'At-Takwir', ayahs: 29, type: 'مكية', startPage: 586, juz: 30 },
  { number: 82, name: 'الانفطار', englishName: 'Al-Infitar', ayahs: 19, type: 'مكية', startPage: 587, juz: 30 },
  { number: 83, name: 'المطففين', englishName: 'Al-Mutaffifin', ayahs: 36, type: 'مكية', startPage: 587, juz: 30 },
  { number: 84, name: 'الانشقاق', englishName: 'Al-Inshiqaq', ayahs: 25, type: 'مكية', startPage: 589, juz: 30 },
  { number: 85, name: 'البروج', englishName: 'Al-Buruj', ayahs: 22, type: 'مكية', startPage: 590, juz: 30 },
  { number: 86, name: 'الطارق', englishName: 'At-Tariq', ayahs: 17, type: 'مكية', startPage: 591, juz: 30 },
  { number: 87, name: 'الأعلى', englishName: 'Al-Ala', ayahs: 19, type: 'مكية', startPage: 591, juz: 30 },
  { number: 88, name: 'الغاشية', englishName: 'Al-Ghashiyah', ayahs: 26, type: 'مكية', startPage: 592, juz: 30 },
  { number: 89, name: 'الفجر', englishName: 'Al-Fajr', ayahs: 30, type: 'مكية', startPage: 593, juz: 30 },
  { number: 90, name: 'البلد', englishName: 'Al-Balad', ayahs: 20, type: 'مكية', startPage: 594, juz: 30 },
  { number: 91, name: 'الشمس', englishName: 'Ash-Shams', ayahs: 15, type: 'مكية', startPage: 595, juz: 30 },
  { number: 92, name: 'الليل', englishName: 'Al-Layl', ayahs: 21, type: 'مكية', startPage: 595, juz: 30 },
  { number: 93, name: 'الضحى', englishName: 'Ad-Duhaa', ayahs: 11, type: 'مكية', startPage: 596, juz: 30 },
  { number: 94, name: 'الشرح', englishName: 'Ash-Sharh', ayahs: 8, type: 'مكية', startPage: 596, juz: 30 },
  { number: 95, name: 'التين', englishName: 'At-Tin', ayahs: 8, type: 'مكية', startPage: 597, juz: 30 },
  { number: 96, name: 'العلق', englishName: 'Al-Alaq', ayahs: 19, type: 'مكية', startPage: 597, juz: 30 },
  { number: 97, name: 'القدر', englishName: 'Al-Qadr', ayahs: 5, type: 'مكية', startPage: 598, juz: 30 },
  { number: 98, name: 'البينة', englishName: 'Al-Bayyinah', ayahs: 8, type: 'مدنية', startPage: 598, juz: 30 },
  { number: 99, name: 'الزلزلة', englishName: 'Az-Zalzalah', ayahs: 8, type: 'مدنية', startPage: 599, juz: 30 },
  { number: 100, name: 'العاديات', englishName: 'Al-Adiyat', ayahs: 11, type: 'مكية', startPage: 599, juz: 30 },
  { number: 101, name: 'القارعة', englishName: 'Al-Qariah', ayahs: 11, type: 'مكية', startPage: 600, juz: 30 },
  { number: 102, name: 'التكاثر', englishName: 'At-Takathur', ayahs: 8, type: 'مكية', startPage: 600, juz: 30 },
  { number: 103, name: 'العصر', englishName: 'Al-Asr', ayahs: 3, type: 'مكية', startPage: 601, juz: 30 },
  { number: 104, name: 'الهمزة', englishName: 'Al-Humazah', ayahs: 9, type: 'مكية', startPage: 601, juz: 30 },
  { number: 105, name: 'الفيل', englishName: 'Al-Fil', ayahs: 5, type: 'مكية', startPage: 601, juz: 30 },
  { number: 106, name: 'قريش', englishName: 'Quraysh', ayahs: 4, type: 'مكية', startPage: 602, juz: 30 },
  { number: 107, name: 'الماعون', englishName: 'Al-Maun', ayahs: 7, type: 'مكية', startPage: 602, juz: 30 },
  { number: 108, name: 'الكوثر', englishName: 'Al-Kawthar', ayahs: 3, type: 'مكية', startPage: 602, juz: 30 },
  { number: 109, name: 'الكافرون', englishName: 'Al-Kafirun', ayahs: 6, type: 'مكية', startPage: 603, juz: 30 },
  { number: 110, name: 'النصر', englishName: 'An-Nasr', ayahs: 3, type: 'مدنية', startPage: 603, juz: 30 },
  { number: 111, name: 'المسد', englishName: 'Al-Masad', ayahs: 5, type: 'مكية', startPage: 603, juz: 30 },
  { number: 112, name: 'الإخلاص', englishName: 'Al-Ikhlas', ayahs: 4, type: 'مكية', startPage: 604, juz: 30 },
  { number: 113, name: 'الفلق', englishName: 'Al-Falaq', ayahs: 5, type: 'مكية', startPage: 604, juz: 30 },
  { number: 114, name: 'الناس', englishName: 'An-Nas', ayahs: 6, type: 'مكية', startPage: 604, juz: 30 },
];

export const JUZ_START_PAGES: { juz: number; page: number; name: string }[] = [
  { juz: 1, page: 1, name: 'الجزء الأول (البقرة)' },
  { juz: 2, page: 22, name: 'الجزء الثاني (سيقول)' },
  { juz: 3, page: 42, name: 'الجزء الثالث (تلك الرسل)' },
  { juz: 4, page: 62, name: 'الجزء الرابع (لن تنالوا)' },
  { juz: 5, page: 82, name: 'الجزء الخامس (والمحصنات)' },
  { juz: 6, page: 102, name: 'الجزء السادس (لا يحب الله)' },
  { juz: 7, page: 121, name: 'الجزء السابع (وإذا سمعوا)' },
  { juz: 8, page: 142, name: 'الجزء الثامن (ولو أننا)' },
  { juz: 9, page: 162, name: 'الجزء التاسع (قال الملأ)' },
  { juz: 10, page: 182, name: 'الجزء العاشر (واعلموا)' },
  { juz: 11, page: 201, name: 'الجزء الحادي عشر (يعتذرون)' },
  { juz: 12, page: 222, name: 'الجزء الثاني عشر (وما من دابة)' },
  { juz: 13, page: 242, name: 'الجزء الثالث عشر (وما أبرئ)' },
  { juz: 14, page: 262, name: 'الجزء الرابع عشر (ربما)' },
  { juz: 15, page: 282, name: 'الجزء الخامس عشر (سبحان الذي)' },
  { juz: 16, page: 302, name: 'الجزء السادس عشر (قال ألم)' },
  { juz: 17, page: 322, name: 'الجزء السابع عشر (اقترب للناس)' },
  { juz: 18, page: 342, name: 'الجزء الثامن عشر (قد أفلح)' },
  { juz: 19, page: 362, name: 'الجزء التاسع عشر (وقال الذين)' },
  { juz: 20, page: 382, name: 'الجزء العشرون (أمن خلق)' },
  { juz: 21, page: 402, name: 'الجزء الحادي والعشرون (اتل ما أوحي)' },
  { juz: 22, page: 422, name: 'الجزء الثاني والعشرون (ومن يقنت)' },
  { juz: 23, page: 442, name: 'الجزء الثالث والعشرون (وما لي)' },
  { juz: 24, page: 462, name: 'الجزء الرابع والعشرون (فمن أظلم)' },
  { juz: 25, page: 482, name: 'الجزء الخامس والعشرون (إليه يرد)' },
  { juz: 26, page: 502, name: 'الجزء السادس والعشرون (حم)' },
  { juz: 27, page: 522, name: 'الجزء السابع والعشرون (قال فما خطبكم)' },
  { juz: 28, page: 542, name: 'الجزء الثامن والعشرون (قد سمع الله)' },
  { juz: 29, page: 562, name: 'الجزء التاسع والعشرون (تبارك الذي)' },
  { juz: 30, page: 582, name: 'الجزء الثلاثون (عم يتساءلون)' },
];

export interface AzkarItem {
  category: string;
  count: string;
  description: string;
  reference: string;
  content: string;
  /** Optional non-Arabic rendering of the same dhikr (English in the shipped data). */
  translation?: string;
  audioUrl?: string;
}

export const FALLBACK_AZKAR: Record<string, AzkarItem[]> = {
  'أذكار الصباح': [
    {
      category: 'أذكار الصباح',
      count: '1',
      description: 'من قالها حين يصبح أجير من الجن حتى يمسي.',
      reference: 'آية الكرسي - سورة البقرة 255',
      content:
        'أَعُوذُ بِاللهِ مِنْ الشَّيْطَانِ الرَّجِيمِ: اللّهُ لاَ إِلَـهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ.',
    },
    {
      category: 'أذكار الصباح',
      count: '3',
      description: 'من قالها ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء.',
      reference: 'سورة الإخلاص والمعوذتين',
      content:
        'بِسْمِ اللهِ الرَّحْمنِ الرَّحِيم: قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ. (مع الفلق والناس ثلاث مرات)',
    },
    {
      category: 'أذكار الصباح',
      count: '1',
      description: 'سيد الاستغفار: من قالها موقناً بها حين يصبح فمات من يومه دخل الجنة.',
      reference: 'رواه البخاري',
      content:
        'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    },
    {
      category: 'أذكار الصباح',
      count: '1',
      description: 'إعلان التوحيد والحمد لله في مطلع الصباح.',
      reference: 'رواه مسلم',
      content:
        'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ.',
    },
    {
      category: 'أذكار الصباح',
      count: '3',
      description: 'من قالها ثلاثاً لم يضره شيء.',
      reference: 'رواه أبو داود والترمذي',
      content:
        'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    },
    {
      category: 'أذكار الصباح',
      count: '7',
      description: 'من قالها حين يصبح وحين يمسي سبع مرات كفاه الله ما أهمه من أمر الدنيا والآخرة.',
      reference: 'رواه أبو داود',
      content: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',
    },
  ],
  'أذكار المساء': [
    {
      category: 'أذكار المساء',
      count: '1',
      description: 'من قالها حين يمسي أجير من الجن حتى يصبح.',
      reference: 'آية الكرسي - البقرة 255',
      content:
        'اللّهُ لاَ إِلَـهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ.',
    },
    {
      category: 'أذكار المساء',
      count: '1',
      description: 'ذكر المساء والتوكل على الله.',
      reference: 'رواه مسلم',
      content:
        'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ، وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.',
    },
    {
      category: 'أذكار المساء',
      count: '3',
      description: 'التحصن بكلمات الله التامات.',
      reference: 'رواه مسلم',
      content: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',
    },
    {
      category: 'أذكار المساء',
      count: '4',
      description: 'من قالها أعتقه الله من النار.',
      reference: 'رواه أبو داود',
      content:
        'اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',
    },
  ],
  'أذكار بعد السلام من الصلاة المفروضة': [
    {
      category: 'أذكار بعد السلام من الصلاة المفروضة',
      count: '1',
      description: 'الاستغفار والثناء بعد التسليم مباشرة.',
      reference: 'رواه مسلم',
      content:
        'أَسْتَغْفِرُ اللَّهَ (ثَلاَثاً) اللَّهُمَّ أَنْتَ السَّلاَمُ، وَمِنْكَ السَّلاَمُ، تَبَارَكْتَ يَا ذَا الْجَلاَلِ وَالإِكْرَامِ.',
    },
    {
      category: 'أذكار بعد السلام من الصلاة المفروضة',
      count: '33',
      description: 'التسبيح والتحميد والتكبير دبر كل صلاة.',
      reference: 'متفق عليه',
      content: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ (ثلاثاً وثلاثين لكل منها).',
    },
    {
      category: 'أذكار بعد السلام من الصلاة المفروضة',
      count: '1',
      description: 'دبر كل صلاة لا يمنعه من دخول الجنة إلا أن يموت.',
      reference: 'رواه النسائي',
      content: 'قراءة آية الكرسي دبر كل صلاة مكتوبة.',
    },
  ],
  'تسابيح': [
    {
      category: 'تسابيح',
      count: '100',
      description: 'حطت خطاياه وإن كانت مثل زبد البحر.',
      reference: 'متفق عليه',
      content: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.',
    },
    {
      category: 'تسابيح',
      count: '10',
      description: 'كلمتان خفيفتان على اللسان ثقيلتان في الميزان حبيبتان إلى الرحمن.',
      reference: 'متفق عليه',
      content: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.',
    },
    {
      category: 'تسابيح',
      count: '100',
      description: 'كانت له عدل عشر رقاب وكتبت له مائة حسنة ومحيت عنه مائة سيئة.',
      reference: 'متفق عليه',
      content:
        'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    },
    {
      category: 'تسابيح',
      count: '10',
      description: 'كنز من كنوز الجنة.',
      reference: 'متفق عليه',
      content: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.',
    },
  ],
  'أذكار النوم': [
    {
      category: 'أذكار النوم',
      count: '1',
      description: 'يجمع كفيه ثم ينفث فيهما فيقرأ الإخلاص والمعوذتين ويمسح ما استطاع من جسده.',
      reference: 'رواه البخاري',
      content: 'بِاسْمِكَ رَبِّـي وَضَعْـتُ جَنْـبِي، وَبِكَ أَرْفَعُـهُ، فَإِنْ أَمْسَـكْتَ نَفْسِـي فَارْحَمْـهَا، وَإِنْ أَرْسَلْتَـهَا فَاحْفَظْـهَا بِمَـا تَحْفَـظُ بِهِ عِبَـادَكَ الصَّـالِحِـينَ.',
    },
    {
      category: 'أذكار النوم',
      count: '1',
      description: 'عند وضع الجنب على الفراش.',
      reference: 'رواه البخاري',
      content: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.',
    },
  ],
  'أدعية قرآنية': [
    {
      category: 'أدعية قرآنية',
      count: '1',
      description: 'من أجمع الأدعية القرآنية لخيري الدنيا والآخرة.',
      reference: 'سورة البقرة - 201',
      content: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
    },
    {
      category: 'أدعية قرآنية',
      count: '1',
      description: 'دعاء الثبات والرحمة.',
      reference: 'سورة آل عمران - 8',
      content: 'رَبَّنَا لاَ تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ.',
    },
    {
      category: 'أدعية قرآنية',
      count: '1',
      description: 'دعاء يونس عليه السلام ما دعا به مكروب إلا فرج الله كربه.',
      reference: 'سورة الأنبياء - 87',
      content: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.',
    },
  ],
};

export interface HadithItem {
  number: number;
  arab: string;
  id?: string;
  topic: string;
  narrator: string;
  grade: string;
  /** Optional benefit note carried by the source collection. */
  benefit?: string;
  /** Optional chapter heading inside the source collection. */
  chapter?: string;
}

export const CURATED_ABU_DAWUD_HADITHS: HadithItem[] = [
  {
    number: 301,
    arab: 'حَدَّثَنَا مُسَدَّدٌ، حَدَّثَنَا يَحْيَى، عَنْ شُعْبَةَ، قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «الطُّهُورُ شَطْرُ الإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلأُ الْمِيزَانَ، وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلآَنِ مَا بَيْنَ السَّمَاوَاتِ وَالأَرْضِ، وَالصَّلاَةُ نُورٌ، وَالصَّدَقَةُ بُرْهَانٌ، وَالصَّبْرُ ضِيَاءٌ، وَالْقُرْآنُ حُجَّةٌ لَكَ أَوْ عَلَيْكَ».',
    topic: 'فضل الطهور والذكر والصلاة',
    narrator: 'أبو مالك الأشعري رضي الله عنه',
    grade: 'صحيح - سنن أبي داود ومسلم',
  },
  {
    number: 302,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ».',
    topic: 'إخلاص النية لله تعالى',
    narrator: 'عمر بن الخطاب رضي الله عنه',
    grade: 'صحيح - سنن أبي داود (2201)',
  },
  {
    number: 303,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «مَنْ سَلَكَ طَرِيقًا يَطْلُبُ فِيهِ عِلْمًا سَلَكَ اللَّهُ بِهِ طَرِيقًا مِنْ طُرُقِ الْجَنَّةِ، وَإِنَّ الْمَلاَئِكَةَ لَتَضَعُ أَجْنِحَتَهَا رِضًا لِطَالِبِ الْعِلْمِ، وَإِنَّ الْعَالِمَ لَيَسْتَغْفِرُ لَهُ مَنْ فِي السَّمَاوَاتِ وَمَنْ فِي الأَرْضِ».',
    topic: 'فضل طلب العلم والقرآن',
    narrator: 'أبو الدرداء رضي الله عنه',
    grade: 'صحيح - سنن أبي داود (3641)',
  },
  {
    number: 304,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ».',
    topic: 'خيرية أهل القرآن',
    narrator: 'عثمان بن عفان رضي الله عنه',
    grade: 'صحيح - سنن أبي داود (1452)',
  },
  {
    number: 305,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «يُقَالُ لِصَاحِبِ الْقُرْآنِ: اقْرَأْ وَارْتَقِ وَرَتِّلْ كَمَا كُنْتَ تُرَتِّلُ فِي الدُّنْيَا، فَإِنَّ مَنْزِلَتَكَ عِنْدَ آخِرِ آيَةٍ تَقْرَؤُهَا».',
    topic: 'منزلة قارئ القرآن يوم القيامة',
    narrator: 'عبد الله بن عمرو رضي الله عنهما',
    grade: 'حسن صحيح - سنن أبي داود (1464)',
  },
  {
    number: 306,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «الدُّعَاءُ هُوَ الْعِبَادَةُ» ثُمَّ قَرَأَ: ﴿وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ﴾.',
    topic: 'عظم شأن الدعاء',
    narrator: 'النعمان بن بشير رضي الله عنهما',
    grade: 'صحيح - سنن أبي داود (1479)',
  },
  {
    number: 307,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ».',
    topic: 'المداومة على العمل الصالح والورد اليومي',
    narrator: 'عائشة أم المؤمنين رضي الله عنها',
    grade: 'صحيح - سنن أبي داود (1368)',
  },
  {
    number: 308,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «مَا مِنْ مُسْلِمٍ يَتَوَضَّأُ فَيُحْسِنُ وُضُوءَهُ ثُمَّ يَقُومُ فَيُصَلِّي رَكْعَتَيْنِ مُقْبِلٌ عَلَيْهِمَا بِقَلْبِهِ وَوَجْهِهِ إِلاَّ وَجَبَتْ لَهُ الْجَنَّةُ».',
    topic: 'إسباغ الوضوء والخشوع في الصلاة',
    narrator: 'عقبة بن عامر رضي الله عنه',
    grade: 'صحيح - سنن أبي داود (169)',
  },
  {
    number: 309,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «أَفْضَلُ الصَّلاَةِ بَعْدَ الْفَرِيضَةِ صَلاَةُ اللَّيْلِ».',
    topic: 'قيام الليل والتهجد',
    narrator: 'أبو هريرة رضي الله عنه',
    grade: 'صحيح - سنن أبي داود',
  },
  {
    number: 310,
    arab: 'قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «أَلاَ أُخْبِرُكُمْ بِأَحَبِّكُمْ إِلَيَّ وَأَقْرَبِكُمْ مِنِّي مَجْلِسًا يَوْمَ الْقِيَامَةِ؟ أَحَاسِنُكُمْ أَخْلاَقًا».',
    topic: 'حسن الخلق',
    narrator: 'جابر بن عبد الله رضي الله عنهما',
    grade: 'صحيح - سنن أبي داود (4798)',
  },
];

export interface CityOption {
  label: string;
  city: string;
  country: string;
  method: number;
}

export const ARAB_CITIES: CityOption[] = [
  { label: 'القاهرة، مصر (Cairo)', city: 'cairo', country: 'egypt', method: 8 },
  { label: 'الإسكندرية، مصر (Alexandria)', city: 'alexandria', country: 'egypt', method: 5 },
  { label: 'المنصورة، مصر (Mansoura)', city: 'mansoura', country: 'egypt', method: 5 },
  { label: 'مكة المكرمة، السعودية (Makkah)', city: 'makkah', country: 'saudi arabia', method: 4 },
  { label: 'المدينة المنورة، السعودية (Madinah)', city: 'madinah', country: 'saudi arabia', method: 4 },
  { label: 'الرياض، السعودية (Riyadh)', city: 'riyadh', country: 'saudi arabia', method: 4 },
  { label: 'دبي، الإمارات (Dubai)', city: 'dubai', country: 'united arab emirates', method: 8 },
  { label: 'عمان، الأردن (Amman)', city: 'amman', country: 'jordan', method: 4 },
  { label: 'الكويت، الكويت (Kuwait)', city: 'kuwait', country: 'kuwait', method: 9 },
  { label: 'الدوحة، قطر (Doha)', city: 'doha', country: 'qatar', method: 10 },
];

export const QURAN_RECITERS = [
  { id: 'ar.alafasy', name: 'مشاري راشد العفاسي', style: 'مرتل نقي' },
  { id: 'ar.husary', name: 'محمود خليل الحصري', style: 'المصحف المعلم' },
  { id: 'ar.abdulbasitmurattal', name: 'عبد الباسط عبد الصمد', style: 'ترتيل خاشع' },
  { id: 'ar.minshawi', name: 'محمد صديق المنشاوي', style: 'ترتيل مجود' },
];
