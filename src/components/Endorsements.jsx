import React from 'react';
import { motion } from 'framer-motion';
import { CONTACT_CONFIG } from '../data/profileData.js';

export default function Endorsements({ content, lang = 'en' }) {
  if (!content?.recommendations?.length) return null;

  return (
    <section
      id="endorsements"
      className="w-full max-w-6xl mx-auto px-5 sm:px-8 md:px-12 py-20 sm:py-24 border-t border-[#080808]/15"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-ui text-[11.5px] uppercase tracking-[0.12em] text-[#555555] mb-3">
          {lang === 'ar' ? '05 — التوصيات والتكريم' : '05 — Recognition & Endorsement'}
        </p>
        <h2 className="font-display-serif text-[32px] sm:text-[40px] leading-[1.12] font-semibold text-[#080808] mb-10">
          {content.endorsementsLabel}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {content.recommendations.map((rec, idx) => (
            <blockquote
              key={rec.source}
              className={`space-y-3 ${
                idx === 0
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5 lg:border-s lg:border-[#080808]/13 lg:ps-8'
              }`}
            >
              <p className="font-editorial text-[17.5px] sm:text-[19px] leading-[1.68] text-[#080808]">
                {rec.quote}
              </p>
              <div className="font-ui text-[12.5px] text-[#555555] space-y-0.5 pt-1">
                <div>
                  <span className="text-[#0A2EFF] font-semibold">{rec.source}</span>
                  <span className="mx-1.5">·</span>
                  <span>{rec.role}</span>
                </div>
                {rec.meta && (
                  <div className="text-[11.5px] text-[#555555]/85">
                    {rec.isLinkedIn ? (
                      <a
                        href={CONTACT_CONFIG.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link text-[#555555] hover:text-[#0A2EFF]"
                      >
                        {rec.meta} {lang === 'ar' ? '↖' : '↗'}
                      </a>
                    ) : (
                      <span>{rec.meta}</span>
                    )}
                  </div>
                )}
              </div>
            </blockquote>
          ))}
        </div>

        {content.appreciationTitle && (
          <div className="mt-10 pt-6 border-t border-[#080808]/12 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8 font-ui">
            <div className="space-y-1 max-w-2xl">
              <p className="text-[14px] font-semibold text-[#080808]">
                {content.appreciationTitle}
              </p>
              <p className="text-[13px] leading-[1.7] text-[#555555]">
                {content.appreciationBody}
              </p>
            </div>
            <p className="text-[12px] text-[#0A2EFF] shrink-0">
              {content.appreciationSource}
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
