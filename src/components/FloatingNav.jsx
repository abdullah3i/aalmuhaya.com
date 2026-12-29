import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SECTION_IDS = ['work', 'experience', 'about', 'explorations', 'contact'];

export default function FloatingNav({ nav, lang, onToggleLang }) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState('work');

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Keep Hero 100% clean; reveal FloatingNav smoothly after scrolling past Hero
      const threshold = Math.max(420, vh * 0.68);
      setVisible(scrollY > threshold);

      // Bottom-of-page guard so Contact ALWAYS activates cleanly when scrolled to bottom
      if (scrollY + vh >= docHeight - 120) {
        setActiveId('contact');
        return;
      }

      // Active section spy based on viewport upper-third trigger line
      const triggerY = vh * 0.36;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const links = [
    { id: 'work', label: nav.work, mobileVisible: true },
    { id: 'experience', label: nav.experience, mobileVisible: true },
    { id: 'about', label: nav.about, mobileVisible: true },
    { id: 'explorations', label: nav.explorations, mobileVisible: false },
    { id: 'contact', label: nav.contact, mobileVisible: true },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label={lang === 'ar' ? 'التنقل السريع' : 'Quick navigation'}
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1rem)]"
        >
          <div className="flex items-center gap-0.5 sm:gap-1.5 rounded-full bg-[#FFFFFF]/94 backdrop-blur-md border border-[#080808]/14 px-2.5 sm:px-4 py-1.5 sm:py-2 shadow-[0_14px_36px_-12px_rgba(8,8,8,0.18)] font-ui overflow-hidden">
            {links.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setActiveId(link.id)}
                  className={`${
                    link.mobileVisible ? 'inline-block' : 'hidden sm:inline-block'
                  } px-2.5 sm:px-3.5 py-1.5 rounded-full text-[12px] sm:text-[14px] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#1400FF]/[0.08] text-[#1400FF] font-semibold'
                      : 'text-[#444444] hover:text-[#080808] hover:bg-[#080808]/[0.03]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <span className="w-px h-4 bg-[#080808]/16 mx-1 sm:mx-1.5 shrink-0" aria-hidden="true" />

            <button
              type="button"
              onClick={onToggleLang}
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-[12px] sm:text-[14px] font-semibold text-[#080808] hover:text-[#1400FF] hover:bg-[#080808]/[0.03] whitespace-nowrap transition-colors cursor-pointer"
              aria-label="Switch language"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
