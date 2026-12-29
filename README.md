# Abdullah Almuhaya — Personal Portfolio (`aalmuhaya.com`)

Bilingual (English default + Arabic RTL) personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Deploy
```bash
npm run build
npx vercel --prod
```

## Project Structure
- `src/components/`: UI sections (`Hero`, `Badge*`, `FloatingNav`, `SelectedWork`, `WorkVisuals`, `Experience`, `About`, `Explorations`, `Endorsements`, `ContactIntro`, `Footer`).
- `src/data/`: Bilingual content (`enMain.js`, `enProfile.js`, `arMain.js`, `arMid.js`, `arEnd.js`, `profileData.js`).
- `src/utils/clipboard.js`: Shared clipboard copy helper.
- `public/`: Static media assets (`badge/`, `wasil/`, `sleep/`, `about/`, `og-card.jpg`, `favicon.svg`, `robots.txt`, `sitemap.xml`).
