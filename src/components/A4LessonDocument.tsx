import React, { useState } from 'react';
import {
  Printer,
  ChevronRight,
  ChevronLeft,
  Palette,
  Sparkles,
  PenTool,
  Award,
  Cpu,
  Bookmark,
} from 'lucide-react';
import { toArabicDigits, InstagramIcon, SparkleStar } from './NeoDesignPrimitives';
import { MR1BrandLogo } from './MR1BrandLogo';

const INSTAGRAM_URL = 'https://www.instagram.com/iammuhannd?jplx=eTdkejRqMnBmYXc2';

export const A4LessonDocument: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [theme, setTheme] = useState<'editorial' | 'slate'>('editorial');

  const totalPages = 4;

  const handlePrint = () => {
    setViewMode('all');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const isEditorial = theme === 'editorial';

  // Common A4 page wrapper styling
  const pageContainerClass = `a4-page-sheet relative rounded-2xl p-6 sm:p-12 transition-all duration-300 shadow-2xl flex flex-col justify-between my-4 border ${
    isEditorial
      ? 'bg-[#FAF8F5] text-[#222222] border-[#DCD5C9]'
      : 'bg-[#181A20] text-[#EDE8DF] border-[#313642]'
  }`;

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Top Document Toolbar */}
      <div className="neo-dark-card p-3 sm:p-4 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Document Title Badge */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E2CEAD] text-[#1C1C1C] flex items-center justify-center font-pixel text-xs font-bold">
              A4
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-[#E2CEAD] flex items-center gap-1.5 font-cairo">
                <span>ملف الدرس: أصول التصميم الجرافيكي وبناء الهوية البصرية</span>
              </h2>
              <p className="text-[11px] text-[#A39C90]">
                مستند أكاديمي مصمم بمقاس الورق القياسي A4 ({toArabicDigits(totalPages)} صفحات منظمة)
              </p>
            </div>
          </div>

          {/* Controls: Page Switcher, View Mode, Theme, Print */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Page Navigation */}
            {viewMode === 'single' && (
              <div className="flex items-center gap-1 bg-[#1C1C1C] rounded-xl border border-[#C5B091]/35 p-1">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage <= 1}
                  className="p-1.5 rounded-lg text-[#E2CEAD] hover:bg-[#7E78D2] hover:text-white disabled:opacity-30 cursor-pointer"
                  title="الصفحة السابقة"
                >
                  <ChevronRight size={15} />
                </button>
                <span className="font-num text-xs font-bold px-2 text-[#E2CEAD]">
                  صَفْحَة {toArabicDigits(currentPage)} مِنْ {toArabicDigits(totalPages)}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages}
                  className="p-1.5 rounded-lg text-[#E2CEAD] hover:bg-[#7E78D2] hover:text-white disabled:opacity-30 cursor-pointer"
                  title="الصفحة التالية"
                >
                  <ChevronLeft size={15} />
                </button>
              </div>
            )}

            {/* View Mode Toggle */}
            <div className="flex items-center bg-[#1C1C1C] rounded-xl border border-[#C5B091]/35 p-1 text-xs">
              <button
                onClick={() => setViewMode('single')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  viewMode === 'single'
                    ? 'bg-[#7E78D2] text-white'
                    : 'text-[#E2CEAD] hover:text-white'
                }`}
              >
                صفحة بصفحة
              </button>
              <button
                onClick={() => setViewMode('all')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  viewMode === 'all'
                    ? 'bg-[#7E78D2] text-white'
                    : 'text-[#E2CEAD] hover:text-white'
                }`}
              >
                عرض الكل
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme((t) => (t === 'editorial' ? 'slate' : 'editorial'))}
              title="تبديل مظهر ورق A4"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1C1C1C] border border-[#C5B091]/35 text-xs font-bold text-[#E2CEAD] hover:border-[#7E78D2] cursor-pointer"
            >
              <Palette size={13} />
              <span>{isEditorial ? 'ورق عاجي' : 'ورق ليلي'}</span>
            </button>

            {/* Print / Export PDF */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E2CEAD] text-[#1C1C1C] font-bold text-xs hover:bg-[#7E78D2] hover:text-white transition-all shadow-sm cursor-pointer"
            >
              <Printer size={14} />
              <span>طباعة / حفظ PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* A4 Pages Canvas */}
      <div className="w-full flex flex-col items-center gap-8 py-2">
        {/* ================= PAGE 1: COVER & PHILOSOPHY ================= */}
        {(viewMode === 'all' || currentPage === 1) && (
          <div className={pageContainerClass}>
            {/* Header Header Margins */}
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-current/15 text-xs">
                <div className="flex items-center gap-2">
                  <MR1BrandLogo className="w-5 h-5 text-[#7E78D2]" />
                  <span className="font-pixel font-bold text-sm tracking-wider text-[#7E78D2]">
                    MR1
                  </span>
                  <span className="opacity-40">|</span>
                  <span className="font-bold opacity-80 font-cairo">
                    سِلْسِلَةُ مَفَاهِيمِ الهُوِيَّةِ البَصَرِيَّةِ
                  </span>
                </div>
                <div className="flex items-center gap-2 font-num text-[11px] opacity-70">
                  <span>DOCUMENT REF: MR1-A4-01</span>
                </div>
              </div>

              {/* Main Cover Title Block */}
              <div className="space-y-4 pt-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#7E78D2]/10 text-[#7E78D2] border border-[#7E78D2]/30">
                  <SparkleStar size={12} />
                  <span>دَرْسٌ تَأْسِيسِيٌّ مُكَثَّف</span>
                </div>

                <h1 className="font-cairo text-2xl sm:text-4xl font-extrabold leading-snug tracking-tight">
                  أُصُولُ التَّصْمِيمِ الجِرَافِيكِيِّ
                  <br />
                  <span className="text-[#7E78D2]">
                    وَبِنَاءِ الهُوِيَّاتِ البَصَرِيَّةِ الحَدِيثَةِ
                  </span>
                </h1>

                <p className="font-amiri text-base sm:text-lg leading-relaxed opacity-90 text-justify">
                  دليل منهجي تطبيقي مستخلص من التجربة الميدانية العملية؛ يوضح
                  ركائز صناعة البصريات المميزة، وتنسيق المواد الدعائية، وفنون
                  رسم البكسل، والتحول من مجرد مستخدم للأدوات إلى قائد إبداعي.
                </p>
              </div>

              {/* Key Concept Box: "نص التعريف المستخرج" */}
              <div
                className={`mt-6 p-5 rounded-2xl border-2 space-y-3 ${
                  isEditorial
                    ? 'bg-[#F2ECE1] border-[#C8BCAB]'
                    : 'bg-[#22252E] border-[#3D4454]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-cairo font-bold text-sm text-[#7E78D2]">
                    <PenTool size={15} />
                    <span>النَّصُّ المَرْجِعِيُّ المُسْتَخْرَج مِنَ المَلَفّ:</span>
                  </div>
                  <span className="text-[11px] font-num opacity-60">
                    STATEMENT 01
                  </span>
                </div>

                <blockquote className="font-cairo text-sm sm:text-base leading-relaxed font-semibold italic text-justify pr-3 border-r-4 border-[#7E78D2]">
                  «أنا مصمم جرافيك، عندي خبرة في تصميم الهويات البصرية، وتصاميم
                  السوشيال ميديا، وتصميم البوسترات، مع خبرة في تصميم العروض
                  التقديمية (Presentations) وفن رسم البكسل. الرؤية قائمة على إنشاء
                  بصريات مميزة لعملك أو مشروعك تترك أثراً أصيلاً ومستداماً.»
                </blockquote>
              </div>

              {/* 3 Core Pillars of the Lesson */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-6">
                <div
                  className={`p-4 rounded-xl border ${
                    isEditorial
                      ? 'bg-white/70 border-[#E4DDD0]'
                      : 'bg-[#1F222B] border-[#313642]'
                  }`}
                >
                  <span className="font-num text-xl font-black text-[#7E78D2] block mb-1">
                    ٠١
                  </span>
                  <h3 className="font-cairo font-bold text-sm mb-1">
                    التفكير المفاهيمي
                  </h3>
                  <p className="text-xs opacity-80 leading-relaxed">
                    تحويل الفكرة المجردة إلى نسق بصري متزن يحمل روح المشروع
                    ورسالة العلامة التجارية.
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isEditorial
                      ? 'bg-white/70 border-[#E4DDD0]'
                      : 'bg-[#1F222B] border-[#313642]'
                  }`}
                >
                  <span className="font-num text-xl font-black text-[#7E78D2] block mb-1">
                    ٠٢
                  </span>
                  <h3 className="font-cairo font-bold text-sm mb-1">
                    تكامل الوسائط
                  </h3>
                  <p className="text-xs opacity-80 leading-relaxed">
                    التناغم التام بين المطبوعات الورقية، الإعلانات الرقمية، وفنون
                    البكسل المعاصرة.
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    isEditorial
                      ? 'bg-white/70 border-[#E4DDD0]'
                      : 'bg-[#1F222B] border-[#313642]'
                  }`}
                >
                  <span className="font-num text-xl font-black text-[#7E78D2] block mb-1">
                    ٠٣
                  </span>
                  <h3 className="font-cairo font-bold text-sm mb-1">
                    الإتقان البرمجي
                  </h3>
                  <p className="text-xs opacity-80 leading-relaxed">
                    توظيف كل برنامج في مكانه الدقيق دون خلط بين المتجهات
                    والبيكسلات والإخراج الطباعي.
                  </p>
                </div>
              </div>
            </div>

            {/* Page Footer */}
            <div className="pt-6 mt-6 border-t border-current/15 flex items-center justify-between text-xs font-num opacity-75">
              <span>MR1 DESIGN ACADEMY • A4 SERIES</span>
              <div className="flex items-center gap-1 font-bold">
                <span>صَفْحَة</span>
                <span className="px-2 py-0.5 rounded bg-[#7E78D2] text-white">
                  ١
                </span>
                <span>مِنْ {toArabicDigits(totalPages)}</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= PAGE 2: SKILLS ECOSYSTEM ================= */}
        {(viewMode === 'all' || currentPage === 2) && (
          <div className={pageContainerClass}>
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-current/15 text-xs">
                <div className="flex items-center gap-2">
                  <MR1BrandLogo className="w-5 h-5 text-[#7E78D2]" />
                  <span className="font-pixel font-bold text-sm tracking-wider text-[#7E78D2]">
                    MR1
                  </span>
                  <span className="opacity-40">|</span>
                  <span className="font-bold opacity-80 font-cairo">
                    المِحْوَرُ الأَوَّل: مَنْظُومَةُ المَهَارَاتِ وَالتَّطْبِيقِ
                  </span>
                </div>
                <div className="font-num text-[11px] opacity-70">
                  SECTION 02 / SKILLS
                </div>
              </div>

              {/* Title */}
              <div className="space-y-2 mb-6">
                <h2 className="font-cairo text-xl sm:text-2xl font-black text-[#7E78D2]">
                  تَفْكِيكُ وَتَنْظِيمُ مَهَارَاتِ المُصَمِّمِ المُحْتَرِفِ
                </h2>
                <p className="text-xs sm:text-sm opacity-85 leading-relaxed text-justify">
                  المحتوى المستخرج من وثيقة المهارات يوضح أن التميز لا يقوم على
                  الجانب الفني فقط، بل على توازن محكم بين المهارات الإنتاجية
                  والقدرات الاستراتيجية والإدارية.
                </p>
              </div>

              {/* Two Column Skill Breakdown (Extracted from reference file) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Column 1: Technical Design Skills */}
                <div
                  className={`p-5 rounded-2xl border space-y-4 ${
                    isEditorial
                      ? 'bg-white/80 border-[#DCD5C9]'
                      : 'bg-[#20232C] border-[#313642]'
                  }`}
                >
                  <div className="flex items-center gap-2 pb-2 border-b border-current/15">
                    <PenTool size={16} className="text-[#7E78D2]" />
                    <h3 className="font-cairo font-bold text-sm">
                      المهارات البصرية والإنتاجية
                    </h3>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm">
                    {[
                      {
                        title: 'تصميم الشعارات والهويات البصرية',
                        desc: 'بناء العلامة من الصفر وتحديد الألوان والخطوط والأدلة الإرشادية.',
                      },
                      {
                        title: 'تصميم منشورات السوشيال ميديا',
                        desc: 'صناعة محتوى بصري جذاب يراعي مقاسات المنصات وسيكولوجية المتلقي.',
                      },
                      {
                        title: 'تصميم البوسترات والإعلانات',
                        desc: 'التكوين البصري عالي التأثير لشد الانتباه وإيصال الرسالة في ثوانٍ.',
                      },
                      {
                        title: 'بناء العلامات التجارية (Branding)',
                        desc: 'ربط الهوية بالقيمة السوقية وخلق تجربة مستمرة مع الجمهور.',
                      },
                      {
                        title: 'تصميم المطبوعات والتوجيه الفني',
                        desc: 'إعداد ملفات الفرز اللوني والطباعة والإشراف على الجودة النهائية.',
                      },
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-[#7E78D2]/15 text-[#7E78D2] font-num font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {toArabicDigits(idx + 1)}
                        </span>
                        <div>
                          <strong className="block font-bold text-[#7E78D2]">
                            {item.title}
                          </strong>
                          <span className="opacity-80 text-xs leading-normal">
                            {item.desc}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Management & Soft Skills */}
                <div
                  className={`p-5 rounded-2xl border space-y-4 ${
                    isEditorial
                      ? 'bg-white/80 border-[#DCD5C9]'
                      : 'bg-[#20232C] border-[#313642]'
                  }`}
                >
                  <div className="flex items-center gap-2 pb-2 border-b border-current/15">
                    <Award size={16} className="text-[#7E78D2]" />
                    <h3 className="font-cairo font-bold text-sm">
                      المهارات التحليلية والإدارية
                    </h3>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm">
                    {[
                      {
                        title: 'مهارات البحث والتدوين',
                        desc: 'دراسة المنافسين واستلهام الاتجاهات الفنية وتوثيق مراحل العمل.',
                      },
                      {
                        title: 'التسويق وإدارة الحسابات',
                        desc: 'فهم سلوك المستهلك وكيفية تقديم التصميم كحل تسويقي مربح.',
                      },
                      {
                        title: 'العمل في فريق والتوجيه الفني',
                        desc: 'التنسيق بين المصممين والمطورين لضمان وحدة الهوية والأسلوب.',
                      },
                      {
                        title: 'العمل بشغف وإبداع',
                        desc: 'التطوير الذاتي المستمر وتجربة مدارس بصرية غير تقليدية.',
                      },
                      {
                        title: 'مهارات الإدارة وتنظيم المشاريع',
                        desc: 'الالتزام بمواعيد التسليم وإدارة الميزانيات وتوقعات العملاء.',
                      },
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-[#E2CEAD]/30 text-[#A68352] font-num font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {toArabicDigits(idx + 6)}
                        </span>
                        <div>
                          <strong className="block font-bold">
                            {item.title}
                          </strong>
                          <span className="opacity-80 text-xs leading-normal">
                            {item.desc}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Practical Exercise Box */}
              <div
                className={`mt-5 p-4 rounded-xl border ${
                  isEditorial
                    ? 'bg-[#EFE7D8]/60 border-[#D3C7B5]'
                    : 'bg-[#1C1F26] border-[#313642]'
                }`}
              >
                <div className="flex items-center gap-2 font-cairo font-bold text-xs text-[#7E78D2] mb-1">
                  <Sparkles size={14} />
                  <span>تَمْرِينٌ مَنْهَجِيٌّ لِلطَّالِبِ:</span>
                </div>
                <p className="text-xs leading-relaxed opacity-85">
                  اختر علامة تجارية محلية، وحلل مدى تطابق تصاميم السوشيال ميديا
                  الخاصة بها مع شعارها وهويتها البصرية. دوّن ثلاثة تعديلات تقترحها
                  لتحسين الاتساق البصري.
                </p>
              </div>
            </div>

            {/* Page Footer */}
            <div className="pt-6 mt-6 border-t border-current/15 flex items-center justify-between text-xs font-num opacity-75">
              <span>MR1 DESIGN ACADEMY • A4 SERIES</span>
              <div className="flex items-center gap-1 font-bold">
                <span>صَفْحَة</span>
                <span className="px-2 py-0.5 rounded bg-[#7E78D2] text-white">
                  ٢
                </span>
                <span>مِنْ {toArabicDigits(totalPages)}</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= PAGE 3: SOFTWARE MASTERY ================= */}
        {(viewMode === 'all' || currentPage === 3) && (
          <div className={pageContainerClass}>
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-current/15 text-xs">
                <div className="flex items-center gap-2">
                  <MR1BrandLogo className="w-5 h-5 text-[#7E78D2]" />
                  <span className="font-pixel font-bold text-sm tracking-wider text-[#7E78D2]">
                    MR1
                  </span>
                  <span className="opacity-40">|</span>
                  <span className="font-bold opacity-80 font-cairo">
                    المِحْوَرُ الثَّانِي: مَصْفُوفَةُ البَرْمَجِيَّاتِ وَالبِكْسِل
                  </span>
                </div>
                <div className="font-num text-[11px] opacity-70">
                  SECTION 03 / SOFTWARE
                </div>
              </div>

              {/* Title */}
              <div className="space-y-2 mb-6">
                <h2 className="font-cairo text-xl sm:text-2xl font-black text-[#7E78D2]">
                  تَوْظِيفُ البَرَامِجِ وَأَدَوَاتِ التَّصْمِيمِ
                </h2>
                <p className="text-xs sm:text-sm opacity-85 leading-relaxed text-justify">
                  تحليل مصفوفة البرمجيات المستخرجة من سابقة الأعمال، مع توضيح
                  الغرض المحدد لكل تطبيق والوزن النسبي الموصى به في سير العمل.
                </p>
              </div>

              {/* Software Matrix Breakdown */}
              <div className="space-y-3.5 mb-6">
                {[
                  {
                    code: 'Ps',
                    name: 'Adobe Photoshop',
                    pct: 90,
                    role: 'معالجة الصور الرقمية، تركيب الإضاءات والظلال، وتصميم بوسترات الإعلانات عالية الدقة.',
                    barColor: '#31A8FF',
                  },
                  {
                    code: 'Canva',
                    name: 'Canva Design Suite',
                    pct: 80,
                    role: 'تجهيز القوالب السريعة ومسودات العصف الذهني ومشاركة الأفكار الأولية مع العملاء.',
                    barColor: '#00C4CC',
                  },
                  {
                    code: 'Ai',
                    name: 'Adobe Illustrator',
                    pct: 50,
                    role: 'بناء الشعارات المتجهة (Vector)، تصميم الأيقونات والرسوم التوضيحية القابلة للتكبير اللانهائي.',
                    barColor: '#FF9A00',
                  },
                  {
                    code: 'Id',
                    name: 'Adobe InDesign',
                    pct: 30,
                    role: 'إخراج الكتب، المجلات، الكتيبات التعريفية (Brochures)، وتنسيق النصوص الطويلة ومطابقتها طباعياً.',
                    barColor: '#FF3366',
                  },
                  {
                    code: 'F',
                    name: 'Figma & UI Art',
                    pct: 30,
                    role: 'هندسة النماذج التفاعلية، تصميم واجهات المستخدم، ومواءمة البصريات مع الشاشات الذكية.',
                    barColor: '#A259FF',
                  },
                ].map((s) => (
                  <div
                    key={s.code}
                    className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isEditorial
                        ? 'bg-white/80 border-[#DCD5C9]'
                        : 'bg-[#20232C] border-[#313642]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1C1C1C] text-white font-num font-bold text-sm flex items-center justify-center shrink-0 border border-white/10 shadow-sm">
                        {s.code}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-cairo font-bold text-sm">
                            {s.name}
                          </h4>
                          <span className="font-num text-xs font-bold text-[#7E78D2]">
                            {toArabicDigits(s.pct)}٪
                          </span>
                        </div>
                        <p className="text-xs opacity-80 leading-relaxed max-w-xl">
                          {s.role}
                        </p>
                      </div>
                    </div>

                    <div className="w-full sm:w-28 h-2.5 bg-black/15 rounded-full overflow-hidden p-0.5 shrink-0">
                      <div
                        className="h-full rounded-full transition-all duration-500 bg-[#7E78D2]"
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Special Topic: Pixel Art & Presentations */}
              <div
                className={`p-5 rounded-2xl border space-y-2.5 ${
                  isEditorial
                    ? 'bg-[#F2ECE1] border-[#C8BCAB]'
                    : 'bg-[#22252E] border-[#3D4454]'
                }`}
              >
                <div className="flex items-center gap-2 font-cairo font-bold text-sm text-[#7E78D2]">
                  <Cpu size={16} />
                  <span>فَنُّ رَسْمِ البِكْسِل (PIXEL ART) وَالعُرُوضِ التَّقْدِيمِيَّةِ:</span>
                </div>
                <p className="font-amiri text-sm sm:text-base leading-relaxed text-justify opacity-90">
                  يُعد رسم البكسل فناً انضباطياً يعلم المصمم الاقتصاد البصري:
                  كيف تعبر كل نقطة ضوئية (Pixel) عن معنى وشكل محدد دون إهدار. كما
                  أن دمج فن البكسل مع تصميم العروض التقديمية (Presentations) يخلق
                  طابعاً فريداً يكسر جمود القوالب الجاهزة ويمنح المشروع هوية لا
                  تُنسى.
                </p>
              </div>
            </div>

            {/* Page Footer */}
            <div className="pt-6 mt-6 border-t border-current/15 flex items-center justify-between text-xs font-num opacity-75">
              <span>MR1 DESIGN ACADEMY • A4 SERIES</span>
              <div className="flex items-center gap-1 font-bold">
                <span>صَفْحَة</span>
                <span className="px-2 py-0.5 rounded bg-[#7E78D2] text-white">
                  ٣
                </span>
                <span>مِنْ {toArabicDigits(totalPages)}</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= PAGE 4: CAREER TIMELINE & CONCLUSION ================= */}
        {(viewMode === 'all' || currentPage === 4) && (
          <div className={pageContainerClass}>
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-current/15 text-xs">
                <div className="flex items-center gap-2">
                  <MR1BrandLogo className="w-5 h-5 text-[#7E78D2]" />
                  <span className="font-pixel font-bold text-sm tracking-wider text-[#7E78D2]">
                    MR1
                  </span>
                  <span className="opacity-40">|</span>
                  <span className="font-bold opacity-80 font-cairo">
                    المِحْوَرُ الثَّالِث: مَسَارُ الخِبْرَةِ وَالتَّطْبِيقِ المَيْدَانِيّ
                  </span>
                </div>
                <div className="font-num text-[11px] opacity-70">
                  SECTION 04 / TIMELINE
                </div>
              </div>

              {/* Title */}
              <div className="space-y-2 mb-6">
                <h2 className="font-cairo text-xl sm:text-2xl font-black text-[#7E78D2]">
                  مَسَارُ التَّطَوُّرِ المِهْنِيِّ (٢٠٢١ - ٢٠٢٥)
                </h2>
                <p className="text-xs sm:text-sm opacity-85 leading-relaxed text-justify">
                  دراسة المسار الواقعي المستخرج من الوثيقة، والتي توضح كيف
                  يتدرج المصمم من الممارسة الحرة إلى العمل مع الفرق والنوادي
                  الفنية وشركات الإنتاج.
                </p>
              </div>

              {/* Career Timeline Cards */}
              <div className="relative border-r-2 border-[#7E78D2]/40 pr-6 space-y-6 my-6 mr-2">
                {/* Node 1: 2021 Freelancing */}
                <div className="relative">
                  <span className="absolute -right-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#7E78D2] ring-4 ring-white" />
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-num text-xs font-black text-[#7E78D2]">
                      {toArabicDigits(2021)} - لِلآن
                    </span>
                    <span className="text-xs font-bold font-cairo px-2 py-0.5 rounded bg-[#7E78D2]/10 text-[#7E78D2]">
                      العمل المستقل
                    </span>
                  </div>
                  <h4 className="font-cairo font-bold text-sm">
                    Freelance Graphic Designer
                  </h4>
                  <p className="text-xs opacity-80 leading-relaxed mt-0.5">
                    التعامل المباشر مع أصحاب المشاريع، بناء ملف الأعمال الشخصي،
                    واكتساب مهارات التواصل وإدارة متطلبات العملاء المتنوعة.
                  </p>
                </div>

                {/* Node 2: 2023 Production Team */}
                <div className="relative">
                  <span className="absolute -right-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#7E78D2] ring-4 ring-white" />
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-num text-xs font-black text-[#7E78D2]">
                      {toArabicDigits(2023)} - لِلآن
                    </span>
                    <span className="text-xs font-bold font-cairo px-2 py-0.5 rounded bg-[#7E78D2]/10 text-[#7E78D2]">
                      فريق الإنتاج
                    </span>
                  </div>
                  <h4 className="font-cairo font-bold text-sm">
                    Figure One Production
                  </h4>
                  <p className="text-xs opacity-80 leading-relaxed mt-0.5">
                    الانتقال لمستوى الإنتاج المنظم ضمن بيئة جماعية تركز على
                    الجودة الفائقة والالتزام بالجداول الزمنية الدقيقة.
                  </p>
                </div>

                {/* Node 3: 2024 - 2025 Art Club */}
                <div className="relative">
                  <span className="absolute -right-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#7E78D2] ring-4 ring-white" />
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-num text-xs font-black text-[#7E78D2]">
                      {toArabicDigits(2024)} - {toArabicDigits(2025)}
                    </span>
                    <span className="text-xs font-bold font-cairo px-2 py-0.5 rounded bg-[#7E78D2]/10 text-[#7E78D2]">
                      التبادل الثقافي الفني
                    </span>
                  </div>
                  <h4 className="font-cairo font-bold text-sm">
                    Najma Art Club
                  </h4>
                  <p className="text-xs opacity-80 leading-relaxed mt-0.5">
                    صقل الذائقة التشكيلية، تجربة وسائط فنية مغايرة، وتوسيع دائرة
                    الاحتكاك مع الفنانين والمبدعين في الوسط الإقليمي.
                  </p>
                </div>
              </div>

              {/* Student Practice Notes Box */}
              <div
                className={`p-5 rounded-2xl border-2 space-y-3 ${
                  isEditorial
                    ? 'bg-white/90 border-[#DCD5C9]'
                    : 'bg-[#1C1F26] border-[#313642]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-cairo font-bold text-xs text-[#7E78D2] flex items-center gap-1.5">
                    <Bookmark size={14} />
                    <span>مُفَكِّرَةُ التَّطْبِيقِ العَمَلِيِّ وَالمُلَاحَظَاتِ:</span>
                  </h4>
                  <span className="text-[10px] opacity-60 font-num">
                    PRACTICE LOG
                  </span>
                </div>
                {/* Lined Notebook Area */}
                <div className="space-y-2.5 pt-1">
                  <div className="h-4 border-b border-dashed border-current/20" />
                  <div className="h-4 border-b border-dashed border-current/20" />
                  <div className="h-4 border-b border-dashed border-current/20" />
                </div>
              </div>

              {/* Endorsement & Instagram Link */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <MR1BrandLogo className="w-6 h-6 text-[#7E78D2]" />
                  <span className="font-pixel font-bold text-base text-[#7E78D2]">
                    MR1
                  </span>
                  <span className="opacity-70">
                    تم إعداد هذا المستند التعليمي بصيغة A4 الاحترافية
                  </span>
                </div>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7E78D2] text-white font-bold hover:opacity-90 transition-opacity"
                >
                  <InstagramIcon size={14} />
                  <span>@iammuhannd</span>
                </a>
              </div>
            </div>

            {/* Page Footer */}
            <div className="pt-6 mt-6 border-t border-current/15 flex items-center justify-between text-xs font-num opacity-75">
              <span>MR1 DESIGN ACADEMY • A4 SERIES</span>
              <div className="flex items-center gap-1 font-bold">
                <span>صَفْحَة</span>
                <span className="px-2 py-0.5 rounded bg-[#7E78D2] text-white">
                  ٤
                </span>
                <span>مِنْ {toArabicDigits(totalPages)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
