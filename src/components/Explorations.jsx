import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Building2,
  Database,
  FileSpreadsheet,
  FlaskConical,
  Gauge,
  Grid2x2,
  Landmark,
  Layers,
  Scan,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Store,
  X,
} from 'lucide-react';

/* ============================================================================
   UI/UX PRO MAX EDITORIAL BENTO SPECIMENS (Full EN & AR RTL Architecture)
   ============================================================================ */
function ExplorationSpecimen({ id, lang = 'en' }) {
  const isAr = lang === 'ar';
  const FlowArrow = isAr ? ArrowLeft : ArrowRight;

  /* 1. Public Healthcare Platforms — Architectural Ecosystem Flow Diagram */
  if (id === 'gov-platforms') {
    const regNodes = isAr
      ? [
          { name: 'SFDA', sub: 'MDMA والاستدعاءات', Icon: ShieldCheck, accent: true },
          { name: 'Medeval', sub: 'تسجيل وتصنيف الأجهزة', Icon: Database, accent: false },
        ]
      : [
          { name: 'SFDA', sub: 'MDMA & Recalls', Icon: ShieldCheck, accent: true },
          { name: 'Medeval', sub: 'Device Registration', Icon: Database, accent: false },
        ];

    const procNodes = isAr
      ? [
          { name: 'سوق نوبكو', sub: 'المبيعات الحكومية', Icon: Store },
          { name: 'البلانكت (MOH)', sub: 'طلبات وزارة الصحة', Icon: FileSpreadsheet },
          { name: 'منصة اعتماد', sub: 'المنافسات الحكومية', Icon: Landmark },
        ]
      : [
          { name: 'NUPCO Marketplace', sub: 'Gov. Sales Tracking', Icon: Store },
          { name: 'MOH Blanket', sub: 'Hospital Orders', Icon: FileSpreadsheet },
          { name: 'Etimad', sub: 'Public Tendering', Icon: Landmark },
        ];

    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-[#FFFFFF]"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#080808]/10">
          <span className="font-ui text-[10px] uppercase tracking-[0.12em] text-[#555555]">
            {isAr ? 'خريطة منظومة الامتثال والتوريد' : 'Compliance-to-Supply Architecture'}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1400FF]/[0.07] text-[#1400FF] px-2.5 py-0.5 font-ui text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1400FF]" />
            {isAr ? 'القطاع الصحي السعودي' : 'KSA Public Health'}
          </span>
        </div>

        {/* Visual 2-Stage Connected Ecosystem Diagram */}
        <div className="my-4 grid grid-cols-1 lg:grid-cols-11 gap-3 items-center">
          {/* Stage A: Regulatory & Registration */}
          <div className="lg:col-span-4 rounded-[10px] bg-[#FAFAFA] border border-[#080808]/10 p-3 space-y-2">
            <p className="font-ui text-[9.5px] uppercase tracking-[0.1em] text-[#666666]">
              {isAr ? '01 · التنظيم والتسجيل' : '01 · Regulatory & Catalog'}
            </p>
            <div className="space-y-2">
              {regNodes.map((node) => {
                const Icon = node.Icon;
                return (
                  <div
                    key={node.name}
                    className={`flex items-center gap-2.5 rounded-[7px] px-2.5 py-2 border ${
                      node.accent
                        ? 'bg-[#1400FF]/[0.04] border-[#1400FF]/25'
                        : 'bg-[#FFFFFF] border-[#080808]/10'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-[6px] flex items-center justify-center shrink-0 ${
                        node.accent
                          ? 'bg-[#1400FF] text-white'
                          : 'bg-[#FAFAFA] border border-[#080808]/12 text-[#080808]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0 font-ui">
                      <p className="text-[11.5px] font-semibold text-[#080808] leading-tight truncate">
                        {node.name}
                      </p>
                      <p className="text-[10px] text-[#555555] truncate">{node.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connecting Flow Bridge */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center text-[#1400FF]/70">
            <div className="w-8 h-8 rounded-full border border-[#1400FF]/25 bg-[#1400FF]/[0.05] flex items-center justify-center">
              <FlowArrow className="w-4 h-4" />
            </div>
          </div>

          {/* Stage B: Public Ordering & Government Sales */}
          <div className="lg:col-span-6 rounded-[10px] bg-[#FAFAFA] border border-[#080808]/10 p-3 space-y-2">
            <p className="font-ui text-[9.5px] uppercase tracking-[0.1em] text-[#666666]">
              {isAr ? '02 · المشتريات والطلبات الحكومية' : '02 · Procurement & Hospital Supply'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {procNodes.map((node) => {
                const Icon = node.Icon;
                return (
                  <div
                    key={node.name}
                    className="rounded-[7px] bg-[#FFFFFF] border border-[#080808]/10 p-2.5 flex flex-col justify-between gap-2.5"
                  >
                    <span className="w-7 h-7 rounded-[6px] bg-[#FAFAFA] border border-[#080808]/12 text-[#080808] flex items-center justify-center">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <div className="font-ui">
                      <p className="text-[11px] font-semibold text-[#080808] leading-snug">
                        {node.name}
                      </p>
                      <p className="text-[9.5px] text-[#555555] mt-0.5 leading-snug">{node.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quiet architectural footer line */}
        <div className="flex items-center justify-between text-[10px] font-ui text-[#666666] pt-2 border-t border-[#080808]/10">
          <span>
            {isAr
              ? 'مسار متكامل من الموافقة التنظيمية حتى التوريد للمستشفى'
              : 'End-to-end flow from regulatory clearance to hospital delivery'}
          </span>
          <span className="text-[#080808] font-semibold">5 {isAr ? 'منصات' : 'Portals'}</span>
        </div>
      </div>
    );
  }

  /* 2. Clinical Systems & Medical Equipment — 2x2 Modular Clinical Bento */
  if (id === 'medical-devices') {
    const modules = isAr
      ? [
          {
            title: 'قسم الأشعة',
            brands: 'التصوير الطبي',
            spec: 'CT · MRI · PET · X-Ray',
            Icon: Scan,
            highlight: true,
          },
          {
            title: 'التخدير والتنفس',
            brands: 'GE · Mindray',
            spec: 'Aysis CS2 · SV600 · SV300',
            Icon: Activity,
            highlight: false,
          },
          {
            title: 'المختبر والمضخات',
            brands: 'Abbott · BD',
            spec: 'Alinity Ci · Alaris · Fresenius',
            Icon: FlaskConical,
            highlight: false,
          },
          {
            title: 'فحص السلامة',
            brands: 'Fluke Biomedical',
            spec: 'ESA615 · Impulse · ProSim',
            Icon: Gauge,
            highlight: false,
          },
        ]
      : [
          {
            title: 'Radiology',
            brands: 'Imaging Systems',
            spec: 'CT · MRI · PET · X-Ray',
            Icon: Scan,
            highlight: true,
          },
          {
            title: 'Anesthesia & ICU',
            brands: 'GE · Mindray',
            spec: 'Aysis CS2 · SV600 · SV300',
            Icon: Activity,
            highlight: false,
          },
          {
            title: 'Lab & Infusion',
            brands: 'Abbott · BD',
            spec: 'Alinity Ci · Alaris · Fresenius',
            Icon: FlaskConical,
            highlight: false,
          },
          {
            title: 'Safety Analyzers',
            brands: 'Fluke Biomedical',
            spec: 'ESA615 · Impulse · ProSim',
            Icon: Gauge,
            highlight: false,
          },
        ];

    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 bg-[#FFFFFF]"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#080808]/10">
          <span className="font-ui text-[10px] uppercase tracking-[0.12em] text-[#555555]">
            {isAr ? 'فئات الأنظمة السريرية' : 'Clinical Equipment Matrix'}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#080808] text-white px-2.5 py-0.5 font-ui text-[9.5px] font-semibold">
            PPM · CM
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 my-3.5">
          {modules.map((m) => {
            const Icon = m.Icon;
            return (
              <div
                key={m.title}
                className={`rounded-[9px] p-3 border flex flex-col justify-between gap-2 ${
                  m.highlight
                    ? 'bg-[#1400FF]/[0.04] border-[#1400FF]/25'
                    : 'bg-[#FAFAFA] border-[#080808]/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-6 h-6 rounded-[6px] flex items-center justify-center ${
                      m.highlight
                        ? 'bg-[#1400FF] text-white'
                        : 'bg-[#FFFFFF] border border-[#080808]/12 text-[#080808]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-ui text-[9.5px] font-semibold text-[#1400FF] whitespace-nowrap">
                    {m.brands}
                  </span>
                </div>
                <div className="font-ui">
                  <p className="text-[11.5px] font-semibold text-[#080808] leading-tight">
                    {m.title}
                  </p>
                  <p className="text-[9.5px] text-[#555555] mt-0.5 leading-snug">{m.spec}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* 3. Dental Equipment & Consumables — 4-Specialty Visual Category Bento */
  if (id === 'dental-portfolio') {
    const categories = isAr
      ? [
          { title: 'الحشوات والترميم', sub: 'مواد سريرية وترميمية', Icon: Layers },
          { title: 'تقويم الأسنان', sub: 'أنظمة ومستلزمات التقويم', Icon: Grid2x2 },
          { title: 'زراعة الأسنان', sub: 'أنظمة الزراعة والمرفقات', Icon: Sparkles },
          { title: 'الوحدات والتصوير', sub: 'كراسي، بانوراما، ووقاية GBT', Icon: Stethoscope },
        ]
      : [
          { title: 'Restorative', sub: 'Filling & restorative materials', Icon: Layers },
          { title: 'Orthodontics', sub: 'Clinical ortho systems', Icon: Grid2x2 },
          { title: 'Implantology', sub: 'Dental implant solutions', Icon: Sparkles },
          { title: 'Units & Imaging', sub: 'Chairs, panoramic & GBT', Icon: Stethoscope },
        ];

    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 bg-[#FFFFFF]"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#080808]/10">
          <span className="font-ui text-[10px] uppercase tracking-[0.12em] text-[#555555]">
            {isAr ? 'فئات طب الأسنان' : 'Dental Product Spectrum'}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#D91E26]/[0.09] text-[#B91C1C] px-2.5 py-0.5 font-ui text-[9.5px] font-semibold">
            {isAr ? 'مسار الطبية' : 'Masar Medical'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 my-3.5">
          {categories.map((cat, idx) => {
            const Icon = cat.Icon;
            const accent = idx === 3;
            return (
              <div
                key={cat.title}
                className={`rounded-[9px] p-3 border flex flex-col justify-between gap-2 ${
                  accent
                    ? 'bg-[#111214] text-white border-[#111214]'
                    : 'bg-[#FAFAFA] text-[#080808] border-[#080808]/10'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-[6px] flex items-center justify-center ${
                    accent
                      ? 'bg-white/15 text-white'
                      : 'bg-[#FFFFFF] border border-[#080808]/12 text-[#1400FF]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <div className="font-ui">
                  <p className="text-[11.5px] font-semibold leading-tight">{cat.title}</p>
                  <p
                    className={`text-[9.5px] mt-0.5 leading-snug ${
                      accent ? 'text-white/70' : 'text-[#555555]'
                    }`}
                  >
                    {cat.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[9.5px] font-ui text-[#555555] pt-2 border-t border-[#080808]/10">
          <span className="inline-flex items-center gap-1">
            <Building2 className="w-3 h-3 text-[#1400FF]" />
            <span>{isAr ? 'مستشفيات وعيادات الرياض الحكومية' : 'Riyadh Public Hospitals & Clinics'}</span>
          </span>
        </div>
      </div>
    );
  }

  return null;
}

export default function Explorations({ content, lang }) {
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [activeItem, setActiveItem] = useState(null);
  const separator = lang === 'ar' ? '، ' : ', ';

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!activeItem) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeItem]);

  const visibleItems =
    selectedTopic === 'all'
      ? content.items
      : content.items.filter((item) => item.topic === selectedTopic);

  return (
    <section
      id="explorations"
      className="w-full max-w-6xl mx-auto px-5 sm:px-8 md:px-12 py-20 sm:py-28 border-t border-[#080808]/16"
    >
      {/* Header + Interactive Editorial Sentence */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl mb-12 sm:mb-16"
      >
        <p className="font-ui text-[11.5px] uppercase tracking-[0.12em] text-[#555555] mb-2">
          {content.sectionLabel}
        </p>
        <h2 className="font-display-serif text-[34px] sm:text-[44px] leading-[1.1] font-semibold text-[#080808] mb-5">
          {content.sectionTitle}
        </h2>

        <p className="font-editorial text-[21px] sm:text-[26px] leading-[1.6] text-[#080808]">
          {content.introPrefix}
          {content.introTopics.map((topic, idx) => {
            const isActive = selectedTopic === topic.id;
            return (
              <React.Fragment key={topic.id}>
                <button
                  type="button"
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`inline cursor-pointer transition-colors underline underline-offset-[5px] decoration-1 ${
                    isActive
                      ? 'text-[#0A2EFF] decoration-[#0A2EFF]'
                      : 'text-[#080808] decoration-[#080808]/25 hover:text-[#0A2EFF] hover:decoration-[#0A2EFF]'
                  }`}
                >
                  {topic.label}
                </button>
                {idx < content.introTopics.length - 1 ? separator : ''}
              </React.Fragment>
            );
          })}
          {content.introSuffix}
        </p>

        <p className="font-ui text-[12px] text-[#555555] mt-4">{content.clickHint}</p>
      </motion.div>

      {/* Architectural Editorial Bento Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7">
        {visibleItems.map((item, idx) => {
          const spanClass =
            selectedTopic !== 'all'
              ? 'md:col-span-6'
              : item.size === 'full'
                ? 'md:col-span-12'
                : item.size === 'wide'
                  ? 'md:col-span-7'
                  : item.size === 'tall'
                    ? 'md:col-span-5'
                    : 'md:col-span-6';

          return (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActiveItem(item)}
              className={`${spanClass} group text-start flex flex-col cursor-pointer`}
            >
              <div className="w-full min-h-[240px] sm:min-h-[270px] rounded-[12px] border border-[#080808]/16 overflow-hidden shadow-[0_8px_28px_-20px_rgba(8,8,8,0.22)] transition-all duration-300 group-hover:border-[#1400FF]/40 group-hover:-translate-y-0.5 group-hover:shadow-[0_16px_36px_-18px_rgba(8,8,8,0.22)]">
                <ExplorationSpecimen id={item.id} lang={lang} />
              </div>
              <div className="pt-3.5 px-0.5 flex items-start justify-between gap-4">
                <div>
                  <p className="font-ui text-[11px] text-[#555555] mb-0.5">{item.tag}</p>
                  <h3 className="font-editorial text-[20px] leading-snug text-[#080808] group-hover:text-[#0A2EFF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-ui text-[12px] text-[#555555] mt-1">{item.caption}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Preview Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 bg-[#080808]/30 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="exploration-modal-title"
              className="w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-[14px] bg-[#FAFAFA] border border-[#080808]/14 p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#080808]/16">
                <div>
                  <p className="font-ui text-[11.5px] text-[#0A2EFF] mb-1">{activeItem.tag}</p>
                  <h3 id="exploration-modal-title" className="font-editorial text-[26px] leading-tight text-[#080808]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label={content.closeLabel}
                  className="shrink-0 w-9 h-9 rounded-full border border-[#080808]/18 flex items-center justify-center text-[#080808] hover:border-[#0A2EFF] hover:text-[#0A2EFF] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="my-5 rounded-[10px] border border-[#080808]/14 overflow-hidden">
                <ExplorationSpecimen id={activeItem.id} lang={lang} />
              </div>

              <p className="font-ui text-[14px] leading-[1.8] text-[#080808] mb-5">
                {activeItem.description}
              </p>

              <div className="divide-y divide-[#080808]/14 border-t border-[#080808]/16">
                {activeItem.details.map((row) => (
                  <div key={row.label} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 font-ui">
                    <span className="sm:col-span-4 text-[12.5px] font-medium text-[#080808]">
                      {row.label}
                    </span>
                    <span className="sm:col-span-8 text-[13px] leading-[1.65] text-[#555555]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
