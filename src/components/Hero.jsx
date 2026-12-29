import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Badge from './Badge.jsx';

export default function Hero({ content, nav, lang, onToggleLang }) {
  const [showMore, setShowMore] = useState(false);
  const [showLangHint, setShowLangHint] = useState(false);
  const heroRef = useRef(null);
  const isRtl = lang === 'ar';

  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setShowLangHint(true);
    }, 650);
    const hideTimer = window.setTimeout(() => {
      setShowLangHint(false);
    }, 7800);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const handleLanguageClick = () => {
    setShowLangHint(false);
    onToggleLang();
  };

  return (
    <header
      id="top"
      ref={heroRef}
      className="relative h-screen min-h-[760px] max-h-[1040px] w-full bg-[#FFFFFF] overflow-x-clip flex flex-col justify-between"
    >
      {/* Language switch tucked cleanly at the top edge with clear opening hint */}
      <div className="absolute top-4 sm:top-5 end-5 sm:end-8 z-40 flex flex-col items-end">
        <button
          type="button"
          onClick={handleLanguageClick}
          className={`font-ui font-semibold text-[15px] sm:text-[16px] transition-colors cursor-pointer tracking-wide ${
            showLangHint ? 'text-[#0A2EFF]' : 'text-[#3A3A3A] hover:text-[#0A2EFF]'
          }`}
          aria-label="Switch language"
        >
          {lang === 'en' ? 'العربية' : 'English'}
        </button>

        <AnimatePresence>
          {showLangHint && (
            <motion.button
              type="button"
              onClick={handleLanguageClick}
              initial={{ opacity: 0, y: -5, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-3 flex items-center gap-2.5 rounded-full bg-[#FFFFFF]/98 backdrop-blur-sm border border-[#080808]/16 px-4 sm:px-5 py-2 sm:py-2.5 shadow-[0_12px_28px_-8px_rgba(8,8,8,0.18)] cursor-pointer hover:border-[#0A2EFF]/45 transition-colors"
              aria-label="Switch language"
            >
              <span
                className="pointer-events-none absolute -top-[5.5px] end-4 w-2.5 h-2.5 rotate-45 bg-[#FFFFFF] border-t border-l border-[#080808]/16"
                aria-hidden="true"
              />
              <span
                className="w-2 h-2 rounded-full bg-[#0A2EFF] shrink-0"
                aria-hidden="true"
              />
              <span className="font-ui text-[13px] sm:text-[14.5px] font-medium text-[#161616] whitespace-nowrap">
                {lang === 'en' ? (
                  <>
                    Switch language <span className="text-[#888888] mx-1">·</span>{' '}
                    <span dir="rtl" className="text-[#0A2EFF] font-semibold">
                      العربية
                    </span>
                  </>
                ) : (
                  <>
                    تغيير اللغة <span className="text-[#888888] mx-1">·</span>{' '}
                    <span dir="ltr" className="text-[#0A2EFF] font-semibold">
                      English
                    </span>
                  </>
                )}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Minimal 2-line corner texts positioned like Sam Cheng — flanking the upper V-lanyard */}
      <div className="relative z-30 w-full px-5 sm:px-9 md:px-14 pt-[14vh] sm:pt-[15.5vh] grid grid-cols-12 items-start pointer-events-none">
        {/* Start corner: concise 2-line intro + muted [more] */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-5 sm:col-span-4 max-w-[148px] sm:max-w-[235px] md:max-w-[270px] pointer-events-auto"
        >
          <p className="font-editorial font-semibold text-[13.5px] sm:text-[15.5px] md:text-[16px] leading-[1.38] tracking-[-0.02em] text-[#080808]">
            {content.introLine1}{' '}
            <br />
            {content.introLine2}{' '}
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              className="text-[#787878] hover:text-[#0A2EFF] underline decoration-[#787878]/65 hover:decoration-[#0A2EFF] underline-offset-[3px] transition-colors cursor-pointer font-semibold"
            >
              {showMore ? content.lessButton : content.moreButton}
            </button>
          </p>

          <AnimatePresence initial={false}>
            {showMore && (
              <motion.div
                initial={{ opacity: 0, y: -4, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -4, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-visible relative z-50"
              >
                <div className="mt-3 rounded-[10px] border border-[#080808]/14 p-3.5 shadow-[0_16px_36px_-14px_rgba(8,8,8,0.18)] font-ui font-medium text-[12.5px] leading-[1.68] text-[#484848] bg-[#FFFFFF]/96 backdrop-blur-md w-[min(calc(100vw-2.5rem),320px)] sm:w-auto">
                  <p>{content.moreDrawerText}</p>
                  <div className="mt-2.5 pt-2.5 border-t border-[#080808]/10 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[12px] font-semibold text-[#080808]">
                    <a href="#work" onClick={() => setShowMore(false)} className="hover:text-[#0A2EFF] transition-colors">
                      {nav.work}
                    </a>
                    <a href="#experience" onClick={() => setShowMore(false)} className="hover:text-[#0A2EFF] transition-colors">
                      {nav.experience}
                    </a>
                    <a href="#about" onClick={() => setShowMore(false)} className="hover:text-[#0A2EFF] transition-colors">
                      {nav.about}
                    </a>
                    <a href="#explorations" onClick={() => setShowMore(false)} className="hover:text-[#0A2EFF] transition-colors">
                      {nav.explorations}
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Clean open center lane for the V-lanyard */}
        <div className="col-span-2 sm:col-span-4" />

        {/* End corner: clean 2-line current status ONLY */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-5 sm:col-span-4 flex justify-end text-end pointer-events-auto"
        >
          <p className="font-editorial font-semibold text-[13.5px] sm:text-[15.5px] md:text-[16px] leading-[1.38] tracking-[-0.02em] text-[#080808] max-w-[148px] sm:max-w-[240px] md:max-w-[270px]">
            {content.statusLine1}
            <br />
            {content.statusLine2}
          </p>
        </motion.div>
      </div>

      {/* Hanging lanyard badge sized & positioned closer to the viewport like Sam Cheng */}
      <div className="absolute inset-x-0 top-[21.5vh] sm:top-[24.5vh] z-20 flex justify-center pointer-events-none">
        <Badge isRtl={isRtl} heroRef={heroRef} />
      </div>

      {/* Monumental bottom display name — edge-to-edge on desktop and cleanly fitted on narrow mobile */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full px-1 sm:px-0 pb-1.5 sm:pb-2 pointer-events-none select-none overflow-hidden"
      >
        <h1
          className={`font-display-serif text-[#080808] text-center whitespace-nowrap origin-bottom w-full ${
            isRtl
              ? 'text-[clamp(3.3rem,17.2vw,24rem)] sm:text-[clamp(3.6rem,18.4vw,24rem)] leading-[0.94] tracking-[-0.02em]'
              : 'text-[clamp(1.75rem,10.5vw,3.8rem)] sm:text-[clamp(2.35rem,13.1vw,19rem)] leading-[0.84] tracking-[-0.048em] sm:scale-y-[1.24]'
          }`}
        >
          <span className="inline-block">{content.displayFirstName}</span>{' '}
          <span className="inline-block">{content.displayLastName}</span>
        </h1>
      </motion.div>
    </header>
  );
}
