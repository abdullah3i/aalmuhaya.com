import React from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  ShieldCheck,
  SlidersHorizontal,
  Tags,
} from 'lucide-react';

/* ============================================================================
   MODAL VISUAL PLATES (Case Study Overview Diagrams for 02 Medeval & 03 Tender)
   ============================================================================ */
export function ProjectVisualPlate({ type, lang = 'en' }) {
  const isAr = lang === 'ar';

  if (type === 'wasil') {
    const heroSrc = isAr ? '/wasil/06-thumb-ar.jpg' : '/wasil/06-thumb-en.jpg';
    const heroAlt = isAr
      ? 'معاينة تطبيق واصل (WASIL) لإدارة المبيعات والزيارات الميدانية'
      : 'WASIL iOS Field Sales & Visits CRM preview';
    return (
      <div className="w-full aspect-[16/9] max-h-56 rounded-[10px] border border-[#080808]/16 bg-[#0B0C0E] overflow-hidden shadow-[0_8px_24px_-16px_rgba(8,8,8,0.28)]">
        <img src={heroSrc} alt={heroAlt} loading="lazy" className="w-full h-full object-cover" />
      </div>
    );
  }

  if (type === 'sleep') {
    const alt = isAr
      ? 'نموذج مشروع التخرج — نظام مراقبة ودراسة جودة النوم داخل الهيكل المطبوع ثلاثي الأبعاد'
      : 'Sleep Quality Monitoring System graduation prototype inside 3D-printed enclosure';
    return (
      <div className="w-full aspect-[16/9] max-h-56 rounded-[10px] border border-[#080808]/16 bg-[#EFEFEF] overflow-hidden shadow-[0_8px_24px_-16px_rgba(8,8,8,0.22)]">
        <img
          src="/sleep/01-enclosure.jpg"
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
      </div>
    );
  }

  /* 02 · Medeval Editorial Workflow & Compliance Diagram */
  if (type === 'medeval') {
    const steps = isAr
      ? [
          { num: '01', label: 'ملفات الموردين', sub: 'خطابات ووثائق', Icon: FileCheck2 },
          { num: '02', label: 'التسمية والتصنيف', sub: 'فئات الكتالوج', Icon: Tags },
          { num: '03', label: 'فحص SFDA / MDMA', sub: 'إذن التسويق', Icon: ShieldCheck },
          { num: '04', label: 'جاهز للمنافسة', sub: 'إدراج Medeval', Icon: CheckCircle2 },
        ]
      : [
          { num: '01', label: 'Vendor Dossiers', sub: 'Letters & docs', Icon: FileCheck2 },
          { num: '02', label: 'Classification', sub: 'Catalog naming', Icon: Tags },
          { num: '03', label: 'SFDA / MDMA', sub: 'Auth check', Icon: ShieldCheck },
          { num: '04', label: 'Tender-Ready', sub: 'Medeval live', Icon: CheckCircle2 },
        ];

    return (
      <div
        className="w-full rounded-[12px] border border-[#080808]/14 bg-[#FFFFFF] p-5 sm:p-6 space-y-5 overflow-hidden"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Top editorial metric row */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#080808]/10">
          <div className="flex items-baseline gap-3">
            <span className="font-display-serif text-[42px] sm:text-[50px] leading-none tracking-[-0.03em] text-[#1400FF]">
              ~500
            </span>
            <div className="font-ui">
              <p className="text-[13px] font-semibold text-[#080808]">
                {isAr ? 'جهاز طبي تمت مراجعتها' : 'Medical Devices Reviewed'}
              </p>
              <p className="text-[11px] text-[#555555]">
                {isAr ? 'نوبكو · منصة Medeval والامتثال التنظيمي' : 'NUPCO · Medeval & SFDA Regulatory Workflow'}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1400FF]/[0.07] text-[#1400FF] px-3 py-1 font-ui text-[11px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SFDA · MDMA</span>
          </span>
        </div>

        {/* 4-stage visual pipeline diagram */}
        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          <div
            className="hidden sm:block pointer-events-none absolute top-[26px] inset-x-10 h-[1.5px] bg-gradient-to-r from-[#080808]/12 via-[#1400FF]/35 to-[#1400FF]/70"
            aria-hidden="true"
          />
          {steps.map((step, idx) => {
            const Icon = step.Icon;
            const isFinal = idx === steps.length - 1;
            return (
              <div
                key={step.num}
                className={`relative z-10 rounded-[9px] p-3 border flex flex-col justify-between gap-2.5 ${
                  isFinal
                    ? 'bg-[#F4F5FF] border-[#1400FF]/28'
                    : 'bg-[#FAFAFA] border-[#080808]/12'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-7 h-7 rounded-[7px] flex items-center justify-center ${
                      isFinal
                        ? 'bg-[#1400FF] text-white'
                        : 'bg-[#FFFFFF] border border-[#080808]/12 text-[#080808]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-ui text-[10px] text-[#555555]">{step.num}</span>
                </div>
                <div className="font-ui">
                  <p className="text-[11.5px] font-semibold text-[#080808] leading-snug">
                    {step.label}
                  </p>
                  <p className="text-[10px] text-[#555555] mt-0.5">{step.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* 03 · NUPCO First Services Tender Architectural Lifecycle Plate */
  if (type === 'tender') {
    const stages = isAr
      ? [
          { num: '01', label: 'كراسة المنافسة', sub: 'نطاق الخدمة', Icon: FileText },
          { num: '02', label: 'المواصفات والمعايير', sub: 'نقاط التقييم', Icon: SlidersHorizontal },
          { num: '03', label: 'فتح ومراجعة العروض', sub: 'تقييم الموردين', Icon: ClipboardCheck },
          { num: '04', label: 'الاعتماد والترسية', sub: 'مخرجات المنافسة', Icon: Award },
        ]
      : [
          { num: '01', label: 'RFP Booklet', sub: 'Service scope', Icon: FileText },
          { num: '02', label: 'Specs & Scoring', sub: 'Tech criteria', Icon: SlidersHorizontal },
          { num: '03', label: 'Bid Review', sub: 'Supplier eval', Icon: ClipboardCheck },
          { num: '04', label: 'Award Stage', sub: 'Final outcome', Icon: Award },
        ];

    return (
      <div
        className="w-full rounded-[12px] border border-[#080808]/14 bg-[#FFFFFF] p-5 sm:p-6 space-y-5 overflow-hidden"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#080808]/10">
          <div>
            <p className="font-ui text-[10.5px] uppercase tracking-[0.12em] text-[#555555]">
              {isAr ? 'نوبكو · أول منافسة خدمات' : 'NUPCO · First Services Tender'}
            </p>
            <p className="font-display-serif text-[22px] sm:text-[26px] text-[#080808] leading-tight mt-0.5">
              {isAr ? 'خدمات الغسيل الكلوي المنزلي' : 'Home Hemodialysis Services'}
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-[#111214] text-white px-3 py-1 font-ui text-[11px] font-semibold">
            {isAr ? 'الحرس الوطني · MNGHA' : 'MNGHA · National Guard'}
          </span>
        </div>

        {/* Connected 4-stage visual lifecycle */}
        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          <div
            className="hidden sm:block pointer-events-none absolute top-[26px] inset-x-10 h-[1.5px] bg-[#080808]/15"
            aria-hidden="true"
          />
          {stages.map((stage, idx) => {
            const Icon = stage.Icon;
            const highlight = idx === 1;
            return (
              <div
                key={stage.num}
                className={`relative z-10 rounded-[9px] p-3 border flex flex-col justify-between gap-2.5 ${
                  highlight
                    ? 'bg-[#F4F5FF] border-[#1400FF]/28'
                    : 'bg-[#FAFAFA] border-[#080808]/12'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-7 h-7 rounded-[7px] flex items-center justify-center ${
                      highlight
                        ? 'bg-[#1400FF] text-white'
                        : 'bg-[#FFFFFF] border border-[#080808]/12 text-[#080808]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-ui text-[10px] text-[#555555]">{stage.num}</span>
                </div>
                <div className="font-ui">
                  <p className="text-[11.5px] font-semibold text-[#080808] leading-snug">
                    {stage.label}
                  </p>
                  <p className="text-[10px] text-[#555555] mt-0.5">{stage.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}

/* ============================================================================
   HOVER PREVIEW FAN (Sam Cheng-style 3 fanned visual cards revealed on hover)
   ============================================================================ */
export function HoverPreviewFan({ type, lang, isActive, isRtl }) {
  const sfx = lang === 'ar' ? 'ar' : 'en';

  const cardShell =
    'absolute w-[212px] xl:w-[244px] h-[166px] xl:h-[188px] rounded-[7px] border border-[#080808]/14 shadow-[0_16px_36px_-14px_rgba(8,8,8,0.22)] overflow-hidden transition-all duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)]';

  const pos0 = isRtl
    ? { top: '0px', left: 'calc(2 * max(0px, min(236px, 50% - 116px)))' }
    : { top: '0px', right: 'calc(2 * max(0px, min(236px, 50% - 116px)))' };
  const pos1 = isRtl
    ? { top: '8px', left: 'max(0px, min(236px, 50% - 116px))' }
    : { top: '8px', right: 'max(0px, min(236px, 50% - 116px))' };
  const pos2 = isRtl ? { top: '8px', left: '0px' } : { top: '8px', right: '0px' };

  const activeAnim = [
    isActive
      ? 'opacity-100 translate-y-0 scale-100 -rotate-[7deg]'
      : 'opacity-0 translate-y-14 scale-95 rotate-0',
    isActive
      ? 'opacity-100 translate-y-0 scale-100 rotate-[8deg]'
      : 'opacity-0 translate-y-14 scale-95 rotate-0',
    isActive
      ? 'opacity-100 translate-y-0 scale-100 -rotate-[6deg]'
      : 'opacity-0 translate-y-14 scale-95 rotate-0',
  ];

  const delays = [{ transitionDelay: '0ms' }, { transitionDelay: '35ms' }, { transitionDelay: '70ms' }];

  if (type === 'wasil') {
    const imgs = [
      `/wasil/06-thumb-${sfx}.jpg`,
      `/wasil/04-field-ops-${sfx}.jpg`,
      `/wasil/05-sales-reports-${sfx}.jpg`,
    ];
    return (
      <>
        {imgs.map((src, idx) => (
          <div
            key={src}
            style={{ ...[pos0, pos1, pos2][idx], ...delays[idx] }}
            className={`${cardShell} bg-[#0B0C0E] ${activeAnim[idx]}`}
          >
            <img src={src} alt="" loading="lazy" className="w-full h-full object-cover object-center" />
          </div>
        ))}
      </>
    );
  }

  if (type === 'sleep') {
    const imgs = ['/sleep/01-enclosure.jpg', '/sleep/02-wiring.jpg', '/sleep/03-testing.jpg'];
    return (
      <>
        {imgs.map((src, idx) => (
          <div
            key={src}
            style={{ ...[pos0, pos1, pos2][idx], ...delays[idx] }}
            className={`${cardShell} bg-[#F1EFEA] ${activeAnim[idx]}`}
          >
            <img src={src} alt="" loading="lazy" className="w-full h-full object-cover object-center" />
          </div>
        ))}
      </>
    );
  }

  /* 02 · Medeval — 3 DISTINCT Graphic Editorial Specimen Cards */
  if (type === 'medeval') {
    return (
      <>
        {/* Card 0: Editorial Typographic Metric Card */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{ ...pos0, ...delays[0] }}
          className={`${cardShell} bg-[#FAFAFA] p-4 pe-6 flex flex-col justify-between ${activeAnim[0]}`}
        >
          <div className="flex items-center justify-between font-ui text-[9px] uppercase tracking-[0.12em] text-[#555555]">
            <span>MEDEVAL</span>
            <span className="text-[#1400FF] font-semibold">NUPCO</span>
          </div>
          <div>
            <p className="font-display-serif text-[44px] leading-none tracking-[-0.04em] text-[#1400FF]">
              ~500
            </p>
            <p className="font-ui text-[10.5px] font-semibold text-[#080808] mt-1">
              {isRtl ? 'جهاز طبي في الكتالوج' : 'Medical Devices Audited'}
            </p>
          </div>
          {/* Visual segmented category distribution bar */}
          <div className="space-y-1.5">
            <div className="flex h-1.5 w-full rounded-full overflow-hidden gap-0.5 bg-[#080808]/10">
              <span className="w-[46%] bg-[#1400FF] rounded-full" />
              <span className="w-[32%] bg-[#080808]/75 rounded-full" />
              <span className="w-[22%] bg-[#F3742B] rounded-full" />
            </div>
            <p className="font-ui text-[9px] text-[#666666]">
              {isRtl ? 'التصنيف · الامتثال · التوثيق' : 'Catalog · MDMA · Onboarding'}
            </p>
          </div>
        </div>

        {/* Card 1: Visual SFDA / MDMA Verification Checklist Sheet */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{ ...pos1, ...delays[1] }}
          className={`${cardShell} bg-[#FFFFFF] p-4 pe-6 flex flex-col justify-between ${activeAnim[1]}`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 font-ui text-[9.5px] font-semibold text-[#1400FF]">
              <ShieldCheck className="w-3 h-3" />
              <span>SFDA · MDMA</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="space-y-2 my-1">
            {(isRtl
              ? ['شهادات إذن التسويق', 'تصنيف الفئات الطبية', 'خطابات الموردين']
              : ['MDMA Authorizations', 'Device Classification', 'Vendor Letters']
            ).map((row) => (
              <div
                key={row}
                className="flex items-center gap-2 rounded-[5px] bg-[#FAFAFA] border border-[#080808]/10 px-2 py-1.5"
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                <span className="font-ui text-[10px] font-medium text-[#080808] truncate">{row}</span>
              </div>
            ))}
          </div>
          <span className="font-ui text-[9px] text-[#666666]">
            {isRtl ? 'مراجعة الامتثال التنظيمي' : 'Regulatory Audit Passed'}
          </span>
        </div>

        {/* Card 2: Visual 3-Node Flow Diagram */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{ ...pos2, ...delays[2] }}
          className={`${cardShell} bg-[#111214] text-white p-4 flex flex-col justify-between ${activeAnim[2]}`}
        >
          <span className="font-ui text-[9px] uppercase tracking-[0.12em] text-white/55">
            {isRtl ? 'مسار التسجيل' : 'PIPELINE FLOW'}
          </span>
          <div className="relative space-y-2.5 my-1">
            <span
              className="pointer-events-none absolute start-[9px] top-3 bottom-3 w-px bg-white/20"
              aria-hidden="true"
            />
            {(isRtl
              ? ['ملف المورد والوثائق', 'فحص SFDA / MDMA', 'إدراج في Medeval']
              : ['Supplier Dossier', 'SFDA / MDMA Check', 'Medeval Catalog Live']
            ).map((step, i) => (
              <div key={step} className="relative flex items-center gap-2.5">
                <span
                  className={`w-[19px] h-[19px] rounded-full flex items-center justify-center text-[9px] font-ui font-bold shrink-0 ${
                    i === 2
                      ? 'bg-[#1400FF] text-white'
                      : 'bg-white/12 text-white/85 border border-white/20'
                  }`}
                >
                  {i + 1}
                </span>
                <span className="font-ui text-[10.5px] text-white/90 truncate">{step}</span>
              </div>
            ))}
          </div>
          <span className="font-ui text-[9px] text-white/50">2023 – 2024</span>
        </div>
      </>
    );
  }

  /* 03 · NUPCO First Services Tender — 3 DISTINCT Graphic Editorial Specimen Cards */
  if (type === 'tender') {
    return (
      <>
        {/* Card 0: Prestigious Dark RFP Booklet Cover Card */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{ ...pos0, ...delays[0] }}
          className={`${cardShell} bg-[#111214] text-white p-4 pe-6 flex flex-col justify-between ${activeAnim[0]}`}
        >
          <div className="flex items-center justify-between font-ui text-[9px] uppercase tracking-[0.12em]">
            <span className="text-white/60">NUPCO · MNGHA</span>
            <span className="w-2 h-2 rounded-full bg-[#1400FF]" />
          </div>
          <div>
            <p className="font-display-serif text-[18px] leading-[1.18] text-white">
              {isRtl ? 'الغسيل الكلوي المنزلي' : 'Home Hemodialysis'}
            </p>
            <p className="font-ui text-[10px] text-white/65 mt-1.5">
              {isRtl ? 'أول منافسة خدمات في نوبكو' : "NUPCO's First Services Tender"}
            </p>
          </div>
          <span className="inline-block w-fit rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 font-ui text-[9px] text-white/85">
            {isRtl ? 'الحرس الوطني' : 'National Guard Hospital'}
          </span>
        </div>

        {/* Card 1: Visual Technical Evaluation Scoring Bars */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{ ...pos1, ...delays[1] }}
          className={`${cardShell} bg-[#FFFFFF] p-4 pe-6 flex flex-col justify-between ${activeAnim[1]}`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 font-ui text-[9.5px] font-semibold text-[#1400FF]">
              <SlidersHorizontal className="w-3 h-3" />
              <span>{isRtl ? 'التقييم الفني' : 'SCORING MATRIX'}</span>
            </span>
          </div>
          <div className="space-y-2.5 my-1">
            {(isRtl
              ? [
                  { label: 'المواصفات الفنية', w: 'w-[88%]', color: 'bg-[#1400FF]' },
                  { label: 'التوافق السريري', w: 'w-[76%]', color: 'bg-[#080808]' },
                  { label: 'جاهزية المورد', w: 'w-[68%]', color: 'bg-[#F3742B]' },
                ]
              : [
                  { label: 'Technical Specs', w: 'w-[88%]', color: 'bg-[#1400FF]' },
                  { label: 'Clinical Fit', w: 'w-[76%]', color: 'bg-[#080808]' },
                  { label: 'Bid Compliance', w: 'w-[68%]', color: 'bg-[#F3742B]' },
                ]
            ).map((bar) => (
              <div key={bar.label} className="space-y-1">
                <p className="font-ui text-[9.5px] font-medium text-[#080808]">{bar.label}</p>
                <div className="h-1.5 w-full rounded-full bg-[#080808]/10 overflow-hidden">
                  <div className={`h-full rounded-full ${bar.w} ${bar.color}`} />
                </div>
              </div>
            ))}
          </div>
          <span className="font-ui text-[9px] text-[#666666]">
            {isRtl ? 'معايير مقارنة العروض' : 'Bid Evaluation Framework'}
          </span>
        </div>

        {/* Card 2: Connected 4-Stage Milestone Stepper */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{ ...pos2, ...delays[2] }}
          className={`${cardShell} bg-[#FAFAFA] p-4 flex flex-col justify-between ${activeAnim[2]}`}
        >
          <span className="font-ui text-[9px] uppercase tracking-[0.12em] text-[#555555]">
            {isRtl ? 'دورة المنافسة' : 'TENDER LIFECYCLE'}
          </span>
          <div className="grid grid-cols-2 gap-1.5 my-1">
            {(isRtl
              ? ['01 الكراسة', '02 الفتح', '03 التقييم', '04 الترسية']
              : ['01 Booklet', '02 Opening', '03 Review', '04 Award']
            ).map((step, i) => (
              <div
                key={step}
                className={`rounded-[6px] px-2 py-2 border font-ui text-[10px] font-semibold ${
                  i === 2
                    ? 'bg-[#1400FF] text-white border-[#1400FF]'
                    : 'bg-[#FFFFFF] text-[#080808] border-[#080808]/12'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
          <span className="font-ui text-[9px] text-[#666666]">2023 – 2024</span>
        </div>
      </>
    );
  }

  return null;
}
