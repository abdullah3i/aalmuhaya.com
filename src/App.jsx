import React, { useEffect, useState } from 'react';
import { SITE_CONTENT } from './data/profileData.js';
import Hero from './components/Hero.jsx';
import FloatingNav from './components/FloatingNav.jsx';
import SelectedWork from './components/SelectedWork.jsx';
import Explorations from './components/Explorations.jsx';
import Endorsements from './components/Endorsements.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import ContactIntro from './components/ContactIntro.jsx';
import Footer from './components/Footer.jsx';

const LANG_STORAGE_KEY = 'aalmuhaya_lang';

function getLangFromLocation() {
  const path = window.location.pathname.toLowerCase();
  if (path === '/ar' || path.startsWith('/ar/')) return 'ar';

  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang')?.toLowerCase();
    if (q === 'ar' || q === 'en') return q;
  } catch {
    // Ignore URLSearchParams errors
  }

  // Root URL `/` explicitly defaults to English unless user visits `/ar`
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState(getLangFromLocation);
  const content = SITE_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = content.dir;
    document.title = lang === 'ar' ? 'عبدالله المحيا — Abdullah Almuhaya' : 'Abdullah Almuhaya';

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', lang === 'ar' ? 'https://aalmuhaya.com/ar' : 'https://aalmuhaya.com/');
    }

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang, content.dir]);

  useEffect(() => {
    const onPopState = () => {
      setLang(getLangFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleToggleLang = () => {
    const nextLang = lang === 'en' ? 'ar' : 'en';
    setLang(nextLang);
    try {
      const hash = window.location.hash || '';
      const nextUrl = nextLang === 'ar' ? `/ar${hash}` : `/${hash}`;
      window.history.pushState({ lang: nextLang }, '', nextUrl);
    } catch {
      // Ignore history API errors
    }
  };

  return (
    <div dir={content.dir} className="min-h-screen bg-[#FAFAFA] text-[#080808]">
      <Hero
        content={content.hero}
        nav={content.nav}
        lang={lang}
        onToggleLang={handleToggleLang}
      />

      <FloatingNav nav={content.nav} lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <SelectedWork content={content.work} lang={lang} />
        <Experience content={content.experience} />
        <About content={content.about} lang={lang} />
        <Explorations content={content.explorations} lang={lang} />
        <Endorsements content={content.about} lang={lang} />
        <ContactIntro content={content.contact} lang={lang} />
      </main>

      <Footer content={content.footer} nav={content.nav} lang={lang} />
    </div>
  );
}
