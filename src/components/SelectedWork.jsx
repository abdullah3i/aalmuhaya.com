import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpLeft, ArrowUpRight, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { HoverPreviewFan, ProjectVisualPlate } from './WorkVisuals.jsx';

function EditorialArticleSections({ sections, onZoomImage, lang }) {
  const isAr = lang === 'ar';
  return (
    <div className="space-y-10 sm:space-y-12 py-2">
      {sections.map((section, idx) => {
        const chapterNum = String(idx + 1).padStart(2, '0');
        const isDark = section.darkStage;
        const isWide = section.aspect === 'wide';
        const isSquare = section.aspect === 'square';
        return (
          <section
            key={`${section.heading}-${idx}`}
            className="space-y-4 pt-2 first:pt-0 border-t first:border-t-0 border-[#080808]/12"
          >
            <figure className="space-y-2.5 pt-4 first:pt-0">
              <button
                type="button"
                onClick={() => onZoomImage(idx)}
                aria-label={isAr ? `تكبير الصورة ${chapterNum}` : `Zoom image ${chapterNum}`}
                className={`group/img relative block rounded-[12px] overflow-hidden border cursor-zoom-in text-start ${
                  isDark
                    ? 'w-full bg-[#0B0C0E] border-[#080808]/18 flex items-center justify-center'
                    : isWide || isSquare
                      ? 'w-full bg-[#F0F0EE] border-[#080808]/14 flex items-center justify-center'
                      : 'w-full max-w-[540px] mx-auto bg-[#F1EFEA] border-[#080808]/14'
                }`}
              >
                <img
                  src={section.image}
                  alt={section.caption || section.heading}
                  loading="lazy"
                  className={`transition-transform duration-300 group-hover/img:scale-[1.01] ${
                    isWide
                      ? 'w-full block object-cover'
                      : isSquare
                        ? 'w-full max-w-[420px] block object-contain mx-auto py-3'
                        : isDark
                          ? 'w-full max-h-[540px] block object-contain mx-auto py-2'
                          : 'w-full block h-auto'
                  }`}
                />
                <span
                  className="pointer-events-none absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-[#080808]/72 backdrop-blur-sm text-white px-2.5 py-1 font-ui text-[11px] opacity-80 sm:opacity-0 sm:group-hover/img:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تكبير' : 'Zoom'}</span>
                </span>
              </button>
              {section.caption && (
                <figcaption className="font-ui text-[12px] leading-[1.6] text-[#555555]">
                  <span className="text-[#0A2EFF] me-1.5">{chapterNum}</span>
                  {section.caption}
                </figcaption>
              )}
            </figure>

            <div className="space-y-2 pt-1">
              <h4 className="font-editorial text-[21px] sm:text-[24px] leading-[1.28] text-[#080808]">
                {section.heading}
              </h4>
              <p className="font-ui text-[14.5px] leading-[1.85] text-[#080808]/86">
                {section.body}
              </p>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default function SelectedWork({ content, lang }) {
  const [activeProject, setActiveProject] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const activeSections = activeProject?.article || [];
  const lightboxSection =
    lightboxIdx !== null && activeSections[lightboxIdx] ? activeSections[lightboxIdx] : null;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (lightboxIdx !== null && activeSections.length > 0) {
        if (e.key === 'Escape') {
          setLightboxIdx(null);
          return;
        }
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) =>
            isRtl
              ? (prev - 1 + activeSections.length) % activeSections.length
              : (prev + 1) % activeSections.length
          );
          return;
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) =>
            isRtl
              ? (prev + 1) % activeSections.length
              : (prev - 1 + activeSections.length) % activeSections.length
          );
          return;
        }
      }
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, activeSections.length, isRtl]);

  useEffect(() => {
    if (!activeProject) setLightboxIdx(null);
  }, [activeProject]);

  useEffect(() => {
    if (!activeProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeProject]);

  const hasArticle = Boolean(activeProject?.article?.length);

  return (
    <section id="work" className="w-full bg-[#FFFFFF] py-20 sm:py-28 overflow-x-clip">
      {/* Full-width Editorial Header aligned to page gutter */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full px-6 sm:px-10 md:px-14 lg:px-[clamp(48px,8vw,128px)] pb-10 sm:pb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <p className="font-ui text-[11.5px] uppercase tracking-[0.12em] text-[#555555] mb-2">
            {content.sectionLabel}
          </p>
          <h2 className="font-display-serif text-[36px] sm:text-[48px] leading-[1.08] font-semibold text-[#080808]">
            {content.sectionTitle}
          </h2>
        </div>
        <p className="font-ui text-[14px] leading-[1.7] text-[#555555] max-w-md">
          {content.sectionSubtitle}
        </p>
      </motion.div>

      {/* Full-Viewport-Width Sam Cheng Rows — Visuals Hidden by Default, Revealed on Mouse Hover */}
      <div
        className="w-full border-b border-[#EAEAEA]"
        onPointerLeave={() => setHoveredId(null)}
      >
        {content.items.map((project, index) => {
          const isActive = hoveredId === project.id;
          const isDimmed = hoveredId !== null && !isActive;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredId(project.id);
              }}
              className={`relative w-full border-t border-[#EAEAEA] transition-[background-color] duration-200 ${
                isActive ? 'z-20 bg-[#FFFFFF]' : 'z-10'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="group relative w-full text-start px-6 sm:px-10 md:px-14 lg:px-[clamp(48px,8vw,128px)] py-10 sm:py-12 min-h-[210px] sm:min-h-[268px] flex items-center cursor-pointer"
              >
                {/* Left Editorial Copy Column */}
                <div
                  className={`relative z-10 w-full lg:w-[370px] xl:w-[410px] shrink-0 transition-[filter,opacity] duration-200 ease-out ${
                    isDimmed ? 'blur-[4px] opacity-35' : 'blur-0 opacity-100'
                  }`}
                >
                  <h3 className="font-display-serif text-[34px] sm:text-[44px] leading-[1.15] tracking-[-0.02em] text-[#080808] group-hover:text-[#080808] transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-badge-text text-[15px] sm:text-[16px] leading-[1.38] tracking-[-0.015em] text-[#080808]/90 mt-3.5">
                    {project.subtitle}
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-badge-text text-[14.5px] sm:text-[15px] text-[#080808]/50">
                    <span>{project.date}</span>
                    <span>·</span>
                    <span>{project.role}</span>
                  </div>
                  <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="inline-flex items-center gap-1 font-ui text-[12.5px] font-medium text-[#080808]/75 group-hover:text-[#1400FF] transition-colors lg:opacity-0 lg:group-hover:opacity-100">
                      <span>{content.readCaseStudy}</span>
                      <ArrowIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    {/* Subtle mobile-only visual cue where hover previews don't exist */}
                    <span className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-[#080808]/14 bg-[#FAFAFA] px-2.5 py-0.5 font-ui text-[11px] text-[#555555]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1400FF]/80" aria-hidden="true" />
                      {project.article?.length
                        ? isRtl
                          ? `${project.article.length} صور · اضغط للعرض`
                          : `${project.article.length} visuals · Tap to view`
                        : isRtl
                          ? 'مخطط وتفاصيل · اضغط للعرض'
                          : 'Diagram & scope · Tap to view'}
                    </span>
                  </div>
                </div>

                {/* Desktop Hover-Revealed 3-Card Fanned Preview Stage (hidden by default!) */}
                <div
                  className="hidden lg:block pointer-events-none absolute top-1/2 -translate-y-1/2 h-[196px] z-20"
                  style={
                    isRtl
                      ? {
                          left: 'clamp(48px, 8vw, 128px)',
                          right: 'calc(clamp(48px, 8vw, 128px) + 430px)',
                        }
                      : {
                          left: 'calc(clamp(48px, 8vw, 128px) + 430px)',
                          right: 'clamp(48px, 8vw, 128px)',
                        }
                  }
                  aria-hidden="true"
                >
                  <HoverPreviewFan
                    type={project.visualType}
                    lang={lang}
                    isActive={isActive}
                    isRtl={isRtl}
                  />
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>

      {/* Editorial Article & Case Study Reading Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-[#080808]/35 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              className={`relative w-full ${
                hasArticle ? 'max-w-3xl' : 'max-w-2xl'
              } max-h-[90vh] overflow-y-auto rounded-[14px] bg-[#FAFAFA] border border-[#080808]/14 p-5 sm:p-10 shadow-2xl`}
            >
              {/* Top Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#080808]/16">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-ui text-[12px] text-[#555555] mb-2">
                    <span className="text-[#0A2EFF] font-medium">{activeProject.index}</span>
                    <span>·</span>
                    <span>{activeProject.role}</span>
                    <span>·</span>
                    <span>{activeProject.date}</span>
                  </div>
                  <h3
                    id="case-study-title"
                    className="font-editorial text-[28px] sm:text-[36px] leading-[1.16] text-[#080808]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="font-ui text-[14px] leading-[1.7] text-[#555555] mt-2.5 max-w-2xl">
                    {activeProject.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label={content.closeCaseStudy}
                  className="shrink-0 w-9 h-9 rounded-full border border-[#080808]/18 flex items-center justify-center text-[#080808] hover:border-[#0A2EFF] hover:text-[#0A2EFF] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Article Walkthrough OR Architectural Diagram Plate */}
              {hasArticle ? (
                <div className="py-6">
                  <EditorialArticleSections
                    sections={activeProject.article}
                    onZoomImage={(idx) => setLightboxIdx(idx)}
                    lang={lang}
                  />
                </div>
              ) : (
                <div className="py-6">
                  <ProjectVisualPlate type={activeProject.visualType} lang={lang} />
                </div>
              )}

              {/* Key Highlights + Tools Footer */}
              <div className="space-y-6 pt-6 border-t border-[#080808]/16 font-ui">
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-2.5">
                    {content.highlightsLabel}
                  </h4>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.7] text-[#080808]/88"
                      >
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#0A2EFF] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-2.5">
                    {content.toolsLabel}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-[4px] border border-[#080808]/18 bg-[#FFFFFF] text-[12px] text-[#080808]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {activeProject.note && (
                  <div className="pt-4 border-t border-[#080808]/14">
                    <p className="text-[12.5px] leading-[1.7] text-[#555555]">
                      <span className="font-medium text-[#080808]">{content.noteLabel}: </span>
                      {activeProject.note}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox Zoom Overlay for Case Study Images */}
      <AnimatePresence>
        {lightboxSection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={isRtl ? 'عرض الصورة بحجم كامل' : 'Fullscreen image preview'}
            className="fixed inset-0 z-[60] bg-[#080808]/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex items-center justify-between text-white/80 font-ui text-[12.5px] mb-3"
            >
              <span>
                {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                {String(activeSections.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label={isRtl ? 'إغلاق التكبير' : 'Close fullscreen preview'}
                className="w-9 h-9 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl flex items-center justify-center"
            >
              {activeSections.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (prev) => (prev - 1 + activeSections.length) % activeSections.length
                    )
                  }
                  aria-label={isRtl ? 'الصورة السابقة' : 'Previous image'}
                  className="absolute start-1 sm:start-2 z-10 w-10 h-10 rounded-full border border-white/20 bg-[#080808]/70 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
              )}

              <motion.img
                key={lightboxSection.image}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                src={lightboxSection.image}
                alt={lightboxSection.caption || lightboxSection.heading}
                className="max-h-[76vh] max-w-full rounded-[10px] object-contain shadow-2xl"
              />

              {activeSections.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((prev) => (prev + 1) % activeSections.length)
                  }
                  aria-label={isRtl ? 'الصورة التالية' : 'Next image'}
                  className="absolute end-1 sm:end-2 z-10 w-10 h-10 rounded-full border border-white/20 bg-[#080808]/70 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              )}
            </div>

            {lightboxSection.caption && (
              <p
                onClick={(e) => e.stopPropagation()}
                className="mt-4 max-w-2xl text-center font-ui text-[13px] leading-[1.65] text-white/80"
              >
                {lightboxSection.caption}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
