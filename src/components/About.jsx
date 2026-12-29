import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { CONTACT_CONFIG, MEDIA_CONFIG } from '../data/profileData.js';
import { copyTextToClipboard } from '../utils/clipboard.js';

export default function About({ content, lang = 'en' }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(CONTACT_CONFIG.email);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="about"
      className="w-full max-w-6xl mx-auto px-5 sm:px-8 md:px-12 py-20 sm:py-28 border-t border-[#080808]/15"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
      >
        {/* Editorial Biography Column */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="font-ui text-[11.5px] uppercase tracking-[0.12em] text-[#555555] mb-2">
              {content.sectionLabel}
            </p>
            <h2 className="font-display-serif text-[32px] sm:text-[42px] leading-[1.15] font-semibold text-[#080808]">
              {content.sectionTitle}
            </h2>
          </div>

          <div className="space-y-4 font-ui text-[15px] sm:text-[15.5px] leading-[1.85] text-[#080808]/88">
            <p>{content.paragraph1}</p>
            <p className="text-[#555555]">{content.paragraph2}</p>
          </div>

          {/* Direct Links — Sam Cheng-style rounded colored pills */}
          <div className="pt-2 flex flex-wrap items-center gap-3 font-badge-text text-[14.5px]">
            <a
              href={CONTACT_CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1400FF] text-white px-4 py-1.5 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-85 hover:scale-[0.96] hover:-rotate-1"
            >
              <span>{content.linkedinCta}</span>
              <span aria-hidden="true">{lang === 'ar' ? '↖' : '↗'}</span>
            </a>

            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F3742B] text-white px-4 py-1.5 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-85 hover:scale-[0.96] hover:-rotate-1"
            >
              <span>{content.emailCta}</span>
              <span aria-hidden="true">{lang === 'ar' ? '↖' : '↗'}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 border transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer hover:scale-[0.96] hover:-rotate-1 ${
                copied
                  ? 'bg-[#181818] border-[#181818] text-white'
                  : 'bg-[#EFECE6] border-[#080808]/12 text-[#181818] hover:bg-[#E6E1D8]'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>
                {copied
                  ? lang === 'ar'
                    ? 'تم نسخ البريد الإلكتروني'
                    : 'Copied'
                  : lang === 'ar'
                    ? 'نسخ البريد الإلكتروني'
                    : 'Copy email'}
              </span>
            </button>
          </div>
        </div>

        {/* Supporting Editorial Visual */}
        <div className="lg:col-span-5">
          <figure className="space-y-2.5">
            <div className="overflow-hidden rounded-[10px] bg-[#FFFFFF] aspect-square max-h-[440px] w-full border border-[#080808]/10">
              <img
                src={MEDIA_CONFIG.aboutPortrait}
                alt={content.photoCaption}
                loading="lazy"
                className="w-full h-full object-contain transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="font-ui text-[12px] text-[#555555]">
              {content.photoCaption}
            </figcaption>
          </figure>
        </div>
      </motion.div>

      {/* Quiet Editorial Credentials Strip: Education, Memberships, Languages */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 pt-10 border-t border-[#080808]/15 grid grid-cols-1 md:grid-cols-3 gap-8 font-ui"
      >
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-2.5">
            {content.educationLabel}
          </p>
          <p className="text-[14.5px] font-medium text-[#080808] leading-snug">
            {content.educationDegree}
          </p>
          <p className="text-[13px] text-[#555555] mt-1">{content.educationSchool}</p>
          <p className="text-[12px] text-[#0A2EFF] mt-1">{content.educationPeriod}</p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-2.5">
            {content.membershipsLabel}
          </p>
          <ul className="space-y-2 text-[13.5px] text-[#080808]/88">
            {content.memberships.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-2.5">
            {content.languagesLabel}
          </p>
          <ul className="space-y-2 text-[13.5px]">
            {content.languages.map((langItem) => (
              <li key={langItem.name} className="flex items-center justify-between max-w-[230px]">
                <span className="text-[#080808] font-medium">{langItem.name}</span>
                <span className="text-[#555555]">{langItem.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Certifications & Courses List */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 pt-10 border-t border-[#080808]/15"
      >
        <p className="font-ui text-[11px] uppercase tracking-[0.12em] text-[#555555] mb-5">
          {content.certificationsLabel}
        </p>
        <div className="divide-y divide-[#080808]/13 font-ui">
          {content.certifications.map((cert) => (
            <div
              key={`${cert.title}-${cert.date}`}
              className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline text-[13.5px]"
            >
              <span className="sm:col-span-6 text-[#080808]">{cert.title}</span>
              <span className="sm:col-span-4 text-[#555555]">{cert.org}</span>
              <span className="sm:col-span-2 sm:text-end text-[12.5px] text-[#555555]">
                {cert.date}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
