import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/profileData.js';
import { copyTextToClipboard } from '../utils/clipboard.js';

export default function ContactIntro({ content, lang = 'en' }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(CONTACT_CONFIG.email);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#FFFFFF] border-t border-[#EAEAEA] px-6 sm:px-10 md:px-14 lg:px-[clamp(48px,8vw,128px)] py-20 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-16"
      >
        {/* Left: Sam Cheng-style 2-line editorial display headline */}
        <h2 className="font-display-serif font-semibold text-[34px] sm:text-[46px] md:text-[50px] leading-[1.18] tracking-[-0.02em] text-[#080808] lg:max-w-[540px]">
          {content.headlineLine1}
          <br />
          <span>{content.headlineLine2}</span>
        </h2>

        {/* Right: Editorial paragraph with inline Blue LinkedIn pill & Orange Email pill */}
        <div className="lg:pt-3 max-w-[490px] space-y-4">
          <p className="font-badge-text text-[15.5px] sm:text-[16.5px] leading-[1.8] tracking-[-0.01em] text-[#080808]">
            {content.bodyPrefix}{' '}
            <a
              href={CONTACT_CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-block align-baseline ms-0.5 group"
            >
              <span className="inline-block rounded-full bg-[#1400FF] text-white px-3 py-[2px] text-[14.5px] sm:text-[15.5px] leading-[1.25] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-85 group-hover:scale-[0.95] group-hover:-rotate-1">
                {content.links.linkedin}
              </span>
            </a>
            {content.bodyMid}{' '}
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="inline-block align-baseline ms-0.5 group"
              dir="ltr"
            >
              <span className="inline-block rounded-full bg-[#F3742B] text-white px-3 py-[2px] text-[14.5px] sm:text-[15.5px] leading-[1.25] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-85 group-hover:scale-[0.95] group-hover:-rotate-1">
                {CONTACT_CONFIG.email}
              </span>
            </a>
            {content.bodySuffix}
          </p>

          <div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 font-ui text-[12px] transition-colors cursor-pointer ${
                copied ? 'text-[#F3742B]' : 'text-[#666666] hover:text-[#F3742B]'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>
                {copied
                  ? lang === 'ar'
                    ? 'تم نسخ البريد الإلكتروني'
                    : 'Email copied'
                  : lang === 'ar'
                    ? 'نسخ البريد الإلكتروني'
                    : 'Copy email address'}
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
