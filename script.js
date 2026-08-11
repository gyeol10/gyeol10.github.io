// ---------- i18n ----------
const translations = {
  'nav.logo': { en: 'Yu Hangyeol' },
  'nav.cta': { en: 'Email Me' },
  'hero.title': {
    en: 'Between numbers and narrative,<br>\nI build <span>brands people remember</span>.'
  },
  'hero.sub': {
    en: 'Media Studies, Korea University · Yu Hangyeol<br>\n“Why this brand, why now” — that’s the question I chase. From a film festival’s brand identity to performance ads for a consumer AI app and AI-generated brand films, I build the reason a brand gets chosen, regardless of scale, industry, or whether the hand behind it is human or AI.'
  },
  'hero.photoAlt': { en: 'Portrait of Yu Hangyeol' },

  'about.text': {
    en: 'I’m a marketer who turns a brand’s story into content, and content back into numbers. I’ve designed the brand identity for an independent film festival, run persona-by-persona ad creative tests for a consumer AI app, and completed brand films shot entirely with generative AI — always chasing the answer to “why this brand, why now.” From planning to content and video production to data-driven iteration, I use AI tools throughout, hands-on, end to end.'
  },
  'about.stat1': { en: 'CTR lift · DailyBean × PAPCon<br>Performance Campaign' },
  'about.stat2': { en: 'Attendees · 28 films from 13 countries<br>Itaewon Film Festival, Edition 1' },
  'about.stat3num': { en: '1st' },
  'about.stat3': { en: 'Shanghai AI Video Production Consortium<br>Video Creation Contest win' },
  'about.stat4num': { en: '42nd' },
  'about.stat4': { en: 'President, PAPCon<br>Korea University Ad Club' },

  'skills.1': { en: 'Brand Strategy' },
  'skills.2': { en: 'Content Production' },
  'skills.3': { en: 'Performance Marketing' },
  'skills.4': { en: 'Social Media' },
  'skills.5': { en: 'UX/UI Design' },
  'skills.6': { en: 'AI Video Production' },
  'skills.7': { en: 'Video Editing' },
  'skills.8': { en: 'Data Analysis' },

  'case1.tag': { en: 'PERFORMANCE MARKETING · Livehive Corp. · Jan–Mar 2026' },
  'case1.title': { en: 'No Single Message Worked for Everyone' },
  'case1.desc': {
    en: 'As a marketing team intern at a consumer AI app, I planned and produced short-form ad creative for users in completely different situations — reunion, marriage, pregnancy, compatibility. I started by testing one message to convince everyone, but running live creative tests on Meta and YouTube showed each persona responded to something different. I built a weekly cycle that fed results straight back into production, and learned that knowing who you’re talking to comes before any hook.'
  },

  'case2.tag': { en: 'AI VIDEO PRODUCTION · Personal Project · 2026' },
  'case2.title': { en: 'Brand Films, Completed by AI — No Camera Required' },
  'case2.desc': {
    en: 'By combining generative AI video tools like Freepik, Kling, and Seedance with CapCut, I produce on-brand promotional videos without any live-action shoot. From an ad for the dessert brand ‘Doojjonku’ to an emotive art film, I handle everything myself — generating AI sources and editing them into a finished piece. At the 2026 Shanghai Summer School on Intelligent Communication, I teamed up with three international classmates to win First Prize in the Video Creation Contest for our film “Shanghai, Where Global Culture Meets Future Technology.”'
  },
  'case2.m1': { en: 'AI-generated video sources' },
  'case2.m2': { en: 'Brand films completed' },
  'case2.m3num': { en: '1st' },
  'case2.m3': { en: 'Video Creation Contest win' },

  'case3.title': { en: 'Rooted in Yongsan, Connected to the World' },
  'case3.desc': {
    en: 'As Brand Marketing Manager for the first independent film festival rooted in Itaewon and Haebangchon, I built the logo and brand guidelines and ran the Instagram account. I’ve also written the 2026 sponsorship proposal and Annual Operating Plan myself, building new partnerships along the way.'
  },
  'case3.m1': { en: 'Attendees, edition 1' },
  'case3.m2num': { en: '13 countries' },
  'case3.m2': { en: 'Films screened, 28 total' },
  'case3.m3num': { en: '12 countries' },
  'case3.m3': { en: 'Countries reached' },

  'case4.tag': { en: 'CLUB LEADERSHIP & BRAND COLLAB · PAPCon, 42nd President · Sep 2025–' },
  'case4.title': { en: 'From Member to President, Leading Brand Collaborations' },
  'case4.desc': {
    en: 'I started as a 41st-term member of PAPCon, Korea University’s central advertising club, and now lead it as 42nd-term president. I oversee brand collaborations with Kundal, PAYCO, Harukong, and Barungenzak, and planned and ran the club’s own ad festival, its 14th edition. I’ve also cold-emailed a sponsor directly, landed an in-person meeting, and closed the partnership myself. For a Korea University pop-up booth run jointly by PAPCon and Chabakdo, I planned and built ‘ChabakTI,’ an on-site interactive UX/UI web experience.'
  },
  'case4.m1num': { en: '42nd' },
  'case4.m1': { en: 'Club President' },
  'case4.m2': { en: 'Brand collaborations (Kundal, PAYCO, Harukong, etc.)' },
  'case4.m3num': { en: '14th' },
  'case4.m3': { en: 'In-house ad festival planned & run' },
  'case4.link': { en: 'View ChabakTI (PAPCon × Chabakdo pop-up) ↗' },
  'case4.link2': { en: 'View PAPCon on Instagram ↗' },

  'case5.tag': { en: 'LOCAL BUSINESS MARKETING · Zeroro Kitchen · Jun 2025–' },
  'case5.title': { en: 'Sugar-Free Korean Food, From the Neighborhood to the City' },
  'case5.desc': {
    en: 'I managed Naver Place for a local sugar-free Korean food brand and fully reshot the menu photography to fit delivery-app specs. I directed the model photoshoot for banners and review-event promotions myself, and designed outdoor signage to bring in new customers.'
  },

  'case6.title': { en: 'Your First Trusted Friend in Seoul' },
  'case6.desc': {
    en: 'I wrote the IMC proposal for SOK, a housing platform for international students, designing a three-pillar content strategy that included offline university/language-school partnerships and a ‘Seoul Housing Myths’ Reels series. I also built an Instagram DM automation system in Python that auto-replies to brand collaboration inquiries, boosting the efficiency of my marketing support work.'
  },

  'case7.tag': { en: 'PERFORMANCE MARKETING · DailyBean × PAPCon · May–Jul 2026' },
  'case7.title': { en: 'From 1.05% to 5.46%: Letting the Data Redesign the Creative' },
  'case7.desc': {
    en: 'I led a 5-person PAPCon team on a brand collaboration with DailyBean, a US-market journaling app. Our first round of Reels creative underperformed. We went back to the brief, pulled apart the performance data, and rebuilt the hook and tone for a second round — testing it live again. CTR rose from 1.05% to 5.46%, and CPC dropped from ₩1,007 to ₩219.'
  },
  'case7.m1': { en: 'CTR improvement' },
  'case7.m2': { en: 'CPC reduction' },
  'case7.m3num': { en: '5' },
  'case7.m3': { en: 'PAPCon team, led' },

  'proj1.tag': { en: 'Gobbi-daan × Touch4Good' },
  'proj1.desc': { en: 'Planned the ‘Phone Zone’ experiential campaign on e-waste recycling, winning 1st place in the Experience division. Across all divisions combined, it also topped the visitor vote by a landslide.' },
  'proj1.link': { en: 'View Phone Zone site ↗' },
  'proj3.desc': { en: 'Planned & designed an Instagram card-news content series' },
  'proj4.tag': { en: 'Korea University Club Association' },
  'proj4.desc': { en: 'Freelance-produced the recruiting promo video for the 41st executive board' },

  'act1.body': { en: '<strong>KTN, Korea University’s TV station</strong>, 57th trainee — produced festival-season YouTube banners and video thumbnails, and directed the short film ‹Bear Tail›' },
  'act1.link': { en: 'Watch the film ↗' },
  'act2.body': { en: '<strong>YAHO’s ‹SOOL›</strong> music video — assistant director & supporting cast, shot on location in Haebangchon' },
  'act2.link': { en: 'View on Instagram ↗' },
  'act3.body': { en: '<strong>Introduction to Media Data Science</strong> course — handled YouTube comment crawling and AI data preprocessing' },
  'act4.body': { en: '<strong>VLLO University Student Ambassador</strong> — completed 6 months of content and promotion missions for the video-editing app VLLO' },
  'act5.body': { en: '<strong>Tefal University Experience Group</strong> — produced SNS content and brand-promotion missions for Tefal’s Bieu tumbler line' },

  'contact.title': { en: 'Let’s build the next<br>story together' },
};

const titles = {
  ko: '유한결 · Brand & Performance Marketer',
  en: 'Yu Hangyeol — Brand & Performance Marketer',
};
const descriptions = {
  ko: '유한결의 마케팅 포트폴리오 · 브랜드 마케팅, 콘텐츠 기획, 퍼포먼스 마케팅, AI 영상 제작',
  en: 'Yu Hangyeol’s marketing portfolio — brand marketing, content strategy, performance marketing, and AI-driven video production.',
};

const originals = new WeakMap();

function applyLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!originals.has(el)) originals.set(el, el.innerHTML);
    const entry = translations[key];
    el.innerHTML = (lang === 'en' && entry && entry.en) ? entry.en : originals.get(el);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (!originals.has(el)) originals.set(el, el.getAttribute('alt'));
    const entry = translations[key];
    el.setAttribute('alt', (lang === 'en' && entry && entry.en) ? entry.en : originals.get(el));
  });

  document.title = titles[lang] || titles.ko;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', descriptions[lang] || descriptions.ko);

  const navToggle = document.getElementById('navToggle');
  if (navToggle) navToggle.setAttribute('aria-label', lang === 'en' ? 'Open menu' : '메뉴 열기');

  const langToggle = document.getElementById('langToggle');
  if (langToggle) langToggle.textContent = lang === 'en' ? 'KO' : 'EN';

  localStorage.setItem('lang', lang);
}

const initialLang = localStorage.getItem('lang') === 'en' ? 'en' : 'ko';
document.addEventListener('DOMContentLoaded', () => applyLanguage(initialLang));

document.getElementById('langToggle')?.addEventListener('click', () => {
  const next = document.documentElement.lang === 'en' ? 'ko' : 'en';
  applyLanguage(next);
});

// ---------- Nav background on scroll ----------
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');
navToggle?.addEventListener('click', () => {
  const open = navLinksEl.classList.toggle('open');
  navToggle.classList.toggle('active', open);
});

// ---------- Reveal on scroll ----------
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
  io.observe(el);
});

// ---------- Smooth-scroll offset for fixed nav ----------
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
});
