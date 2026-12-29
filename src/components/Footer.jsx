import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/profileData.js';
import { copyTextToClipboard } from '../utils/clipboard.js';

export default function Footer({ content, nav, lang = 'en' }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(CONTACT_CONFIG.email);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="w-full bg-[#FFFFFF] px-6 sm:px-10 md:px-14 lg:px-[clamp(48px,8vw,128px)] pt-8 pb-12 border-t border-[#EAEAEA] font-ui">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="font-editorial text-[22px] text-[#080808]">{content.name}</p>
          <p className="text-[12.5px] text-[#555555] mt-1">
            {content.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#555555]">
          <a href="#work" className="hover:text-[#0A2EFF] transition-colors">
            {nav.work}
          </a>
          <a href="#experience" className="hover:text-[#0A2EFF] transition-colors">
            {nav.experience}
          </a>
          <a href="#about" className="hover:text-[#0A2EFF] transition-colors">
            {nav.about}
          </a>
          <a href="#explorations" className="hover:text-[#0A2EFF] transition-colors">
            {nav.explorations}
          </a>
          <a
            href={CONTACT_CONFIG.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#0A2EFF] transition-colors"
          >
            LinkedIn
          </a>
          <span className="inline-flex items-center gap-1.5" dir="ltr">
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="hover:text-[#0A2EFF] transition-colors"
            >
              {CONTACT_CONFIG.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title={lang === 'ar' ? 'نسخ البريد' : 'Copy email'}
              aria-label={lang === 'ar' ? 'نسخ البريد' : 'Copy email'}
              className={`p-1 rounded transition-colors cursor-pointer ${
                copied ? 'text-[#0A2EFF]' : 'text-[#777777] hover:text-[#0A2EFF]'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </span>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-[#080808]/13 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#555555]">
        <p>{content.copyright}</p>
        <a
          href="#top"
          className="text-[#080808] hover:text-[#0A2EFF] transition-colors"
        >
          {content.backToTop}
        </a>
      </div>
    </footer>
  );
}
