// Shared by the home page (main.js) and the publication pages (publication.js).

// All UI text, Arabic and English side by side.
const i18n = {
  ar: {
    pageTitle: 'د. رشاد توام',
    metaDescription: 'د. رشاد توام: مستشار قانوني، باحث وأستاذ جامعي. المدير العام لمركز قرار لأبحاث الشأن العام وعضو هيئة تدريس في جامعة بيرزيت.',
    photoAlt: 'د. رشاد توام',
    name: 'د. رشاد توام',
    title: 'مستشار قانوني وباحث وأستاذ جامعي، يكتب في القانون الدستوري والعلاقات المدنية-العسكرية.',
    bio: 'متخصص في المقاربة القانونية متداخلة الحقول مع العلوم السياسية والعلاقات المدنية-العسكرية. المدير العام لمركز قرار لأبحاث الشأن العام، وعضو هيئة تدريس وباحث في جامعة بيرزيت منذ 2008. حاصل على الدكتوراه في القانون العام من جامعة تونس المنار (2018).',
    skipToRegister: 'إلى سجل المنشورات',
    skipToRecord: 'إلى المنشور',
    scoreHead: 'السجل بالأرقام',
    noteHead: 'صاحب هذا السجل',
    portraitCaption: 'رشاد توام، المدير العام لمركز قرار لأبحاث الشأن العام.',
    contactLine: 'للتواصل بشأن البحث أو الاستشارة القانونية أو التدريس.',
    colophonPage: 'هذه الصفحة',
    colophonProfiles: 'ملفات بحثية',
    colophonElsewhere: 'في مواقع أخرى',
    statPublished: 'عملاً منشوراً',
    statPeer: 'دراسة في مجلات محكّمة',
    statBooks: 'كتب تأليفاً وتحريراً',
    statYears: 'عاماً في جامعة بيرزيت',
    publications: 'المنشورات',
    tabAll: 'الكل',
    tabBooks: 'كتب',
    tabArticles: 'دراسات ومقالات',
    tabChapters: 'فصول ومداخل',
    tabPapers: 'أوراق عمل',
    tabTalks: 'مداخلات وإعلام',
    tabTeaching: 'تعليم وتقارير',
    newestFirst: 'الأحدث أولاً',
    oldestFirst: 'الأقدم أولاً',
    forthcoming: 'قيد النشر',
    with: 'مع',
    foreword: 'تقديم',
    link: 'رابط',
    about: 'نبذة',
    sections: 'أقسام الصفحة',
    menu: 'القائمة',
    openPublication: 'فتح المنشور',
    kindPdf: 'تحميل PDF',
    kindWatch: 'مشاهدة',
    kindView: 'عرض',
    kindBooks: 'كتب جوجل',
    trackBack: 'مناصب أحدث',
    trackNext: 'مناصب أقدم',
    abstract: 'الملخص',
    abstractOther: 'الملخص (بالإنجليزية)',
    readMore: 'اقرأ المزيد',
    readLess: 'عرض أقل',
    newer: 'المنشور السابق',
    older: 'المنشور التالي',
    related: 'منشورات من النوع نفسه',
    venue: 'جهة النشر',
    date: 'التاريخ',
    details: 'تفاصيل',
    pubNotFound: 'تعذّر العثور على هذا المنشور.',
    showAll: 'عرض جميع المنشورات',
    searchPubs: 'ابحث في المنشورات',
    noResults: 'لا توجد منشورات مطابقة للبحث.',
    loadError: 'تعذّر تحميل قائمة المنشورات.',
    experience: 'الخبرة',
    present: 'الآن',
    until: 'حتى',
    education: 'التعليم',
    contact: 'تواصل',
    email: 'البريد الإلكتروني',
    emailCopied: 'تم نسخ البريد الإلكتروني:',
    whatsapp: 'واتساب',
    cvAr: 'السيرة الذاتية (عربي)',
    cvEn: 'السيرة الذاتية (إنجليزي)',
    qarar: 'مركز قرار',
    orcid: 'ORCID',
    academia: 'Academia',
    linkedin: 'LinkedIn',
    facebook: 'فيسبوك',
    youtube: 'يوتيوب',
  },
  en: {
    pageTitle: 'Dr. Rashad Twam',
    metaDescription: 'Dr. Rashad Twam: legal advisor, scholar and professor. General Director of Qarar Center for Public Affairs Research and faculty member at Birzeit University.',
    photoAlt: 'Dr. Rashad Twam',
    name: 'Dr. Rashad Twam',
    title: 'Legal advisor, scholar and professor, writing on constitutional law and civil-military relations.',
    bio: 'Specializing in interdisciplinary approaches to constitutional law, political science and civil-military relations. General Director of Qarar Center for Public Affairs Research and a faculty member and researcher at Birzeit University since 2008. PhD in Public Law, Tunis El-Manar University (2018).',
    skipToRegister: 'Skip to the register',
    skipToRecord: 'Skip to the publication',
    scoreHead: 'The register in figures',
    noteHead: 'Who wrote the register',
    portraitCaption: 'Rashad Twam, General Director of Qarar Center for Public Affairs Research.',
    contactLine: 'To get in touch about research, legal advice or teaching.',
    colophonPage: 'This page',
    colophonProfiles: 'Research profiles',
    colophonElsewhere: 'Elsewhere',
    statPublished: 'Published works',
    statPeer: 'Peer-reviewed articles',
    statBooks: 'Books, authored and edited',
    statYears: 'Years at Birzeit University',
    publications: 'Publications',
    tabAll: 'All',
    tabBooks: 'Books',
    tabArticles: 'Articles',
    tabChapters: 'Chapters & entries',
    tabPapers: 'Working papers',
    tabTalks: 'Talks & media',
    tabTeaching: 'Teaching & reports',
    newestFirst: 'Newest first',
    oldestFirst: 'Oldest first',
    forthcoming: 'Forthcoming',
    with: 'with',
    foreword: 'Foreword by',
    link: 'Link',
    about: 'About',
    sections: 'Page sections',
    menu: 'Menu',
    openPublication: 'Open publication',
    kindPdf: 'Download PDF',
    kindWatch: 'Watch',
    kindView: 'View',
    kindBooks: 'Google Books',
    trackBack: 'Newer posts',
    trackNext: 'Older posts',
    abstract: 'Abstract',
    abstractOther: 'Abstract (in Arabic)',
    readMore: 'Read more',
    readLess: 'Show less',
    newer: 'Previous publication',
    older: 'Next publication',
    related: 'More of the same kind',
    venue: 'Published in',
    date: 'Date',
    details: 'Details',
    pubNotFound: 'This publication could not be found.',
    showAll: 'Show all publications',
    searchPubs: 'Search publications',
    noResults: 'No publications match your search.',
    loadError: 'The publications list could not be loaded.',
    experience: 'Experience',
    present: 'Present',
    until: 'to',
    education: 'Education',
    contact: 'Contact',
    email: 'Email',
    emailCopied: 'Email address copied:',
    whatsapp: 'WhatsApp',
    cvAr: 'CV (Arabic)',
    cvEn: 'CV (English)',
    qarar: 'Qarar Center',
    orcid: 'ORCID',
    academia: 'Academia',
    linkedin: 'LinkedIn',
    facebook: 'Facebook',
    youtube: 'YouTube',
  },
};

// Institutions: every mention in the bio, CV and publication venues links to its site.
const orgs = [
  ['https://qararcenter.org/', ['Qarar Center for Public Affairs Research', 'Qarar Center', 'مركز قرار لأبحاث الشأن العام', 'مركز قرار']],
  ['https://www.birzeit.edu/', ['Birzeit University', 'جامعة بيرزيت']],
  ['https://utm.rnu.tn/', ['Tunis El-Manar University', 'جامعة تونس المنار']],
  ['https://www.hebron.edu/', ['Hebron University', 'جامعة الخليل']],
  ['https://moj.pna.ps/', ['Ministry of Justice', 'وزارة العدل']],
  ['https://pji.pna.ps/', ['Palestinian Judicial Institute', 'المعهد القضائي الفلسطيني']],
  ['https://adamsmithinternational.com/', ['Adam Smith International']],
  ['https://84-13-77-162.sslip.io/', ['KARAMA Initiative', 'مبادرة كرامة']],
];

const orgUrl = new Map(orgs.flatMap(([url, names]) => names.map((n) => [n, url])));
// Longest names first so "Qarar Center for …" wins over "Qarar Center".
const orgPattern = new RegExp(
  '(' + [...orgUrl.keys()].sort((a, b) => b.length - a.length).join('|') + ')');

// Plain text -> text and links, for el(...children).
function linkOrgs(text) {
  return String(text).split(orgPattern).map((part, i) =>
    i % 2 ? externalLink(orgUrl.get(part), part, { class: 'org-link' }) : part);
}

let lang = 'ar';

const $ = (sel) => document.querySelector(sel);
const t = (key) => i18n[lang][key];

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v != null && v !== false) node.setAttribute(k, v);
  }
  node.append(...children.filter((c) => c != null && c !== ''));
  return node;
}

// The language a piece of data is written in, by its first letter (a line
// holding both reads as the one it opens with). Text set in its own language
// looks the same whichever page shows it: "SSRN" on the Arabic page is set as
// it is on the English one.
function textLang(text) {
  return /^[^A-Za-z؀-ۿ]*[؀-ۿ]/.test(String(text)) ? 'ar' : 'en';
}

function externalLink(href, text, attrs = {}) {
  return el('a', { href, target: '_blank', rel: 'noopener', ...attrs }, text);
}

/* ---------- Language ---------- */

function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch (e) { /* storage blocked */ }
  return 'ar';
}

// Fill [data-both] once with both languages; CSS shows the active one.
document.querySelectorAll('[data-both]').forEach((node) => {
  const key = node.dataset.both;
  const fill = key === 'bio' ? linkOrgs : (text) => [text];
  node.replaceChildren(
    el('span', { lang: 'ar', dir: 'rtl' }, ...fill(i18n.ar[key])),
    el('span', { lang: 'en', dir: 'ltr' }, ...fill(i18n.en[key])));
});

// Pages listen for 'langchange' to re-render their own parts.
function setLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('pageTitle');
  $('meta[name="description"]').content = t('metaDescription');
  const img = $('.photo img');
  if (img) img.alt = t('photoAlt');

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-label]').forEach((node) => {
    node.setAttribute('aria-label', t(node.dataset.label));
    node.title = t(node.dataset.label);
  });
  document.querySelectorAll('[data-aria]').forEach((node) => {
    node.setAttribute('aria-label', t(node.dataset.aria));
  });
  // On a record's page, links to the home page's parts carry the language.
  const root = document.body.dataset.root;
  if (root != null) {
    document.querySelectorAll('a[data-hash]').forEach((a) => {
      a.href = root + (lang === 'en' ? '?lang=en' : '') + a.dataset.hash;
    });
  }
  document.querySelectorAll('.lang-switch button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });

  try { localStorage.setItem('lang', lang); } catch (e) { /* storage blocked */ }
  const url = new URL(location.href);
  if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  document.dispatchEvent(new Event('langchange'));
}

// Turn the raw co-author field into "with …" / "Foreword by …" text.
function peopleLine(p) {
  let v = (p['coauthors_' + lang] || '').trim();
  if (!v) return '';
  if (/^(Foreword|تقديم)/.test(v)) {
    return t('foreword') + ' ' + v.replace(/^(Foreword|تقديم)\s*(بقلمي|بقلم)?\s*:?\s*/, '');
  }
  if (/^(Collective work|مؤلف جماعي)$/.test(v)) return v;
  v = v.replace(/^بالشراكة مع\s*/, '');
  return t('with') + ' ' + v;
}

// A publication's own page, relative to the site root (built by scripts/build-pages.js).
function pubPath(p) {
  return `p/${p.id}/` + (lang === 'en' ? '?lang=en' : '');
}

// The home page's default order: forthcoming first, then newest year; ties keep the JSON order.
function sortPubs(list, newestFirst = true) {
  const rank = (p) => (p.status === 'Forthcoming' ? 9999 : p.year || 0);
  const dir = newestFirst ? -1 : 1;
  return list
    .map((p, i) => [p, i])
    .sort(([a, ai], [b, bi]) => dir * (rank(a) - rank(b)) || ai - bi)
    .map(([p]) => p);
}

/* ---------- Email ---------- */

// Laptops often have no mail app set up, so mailto: does nothing there.
// Open Gmail's compose window instead, and copy the address for everyone else.
const EMAIL = 'rashad.twam@gmail.com';
const emailLink = $('a[data-label="email"]');
if (emailLink && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  emailLink.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + EMAIL;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    // Older or locked-down browsers: copy through a hidden text field.
    const field = el('textarea', { readonly: '', style: 'position:fixed;opacity:0' });
    field.value = text;
    document.body.append(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    return ok;
  }
}

const toast = $('.toast');
emailLink?.addEventListener('click', async () => {
  if (!toast || !(await copyText(EMAIL))) return;
  toast.replaceChildren(t('emailCopied') + ' ', el('span', { dir: 'ltr' }, EMAIL));
  toast.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toast.classList.remove('show'), 3000);
});

/* ---------- Language switch ---------- */

document.querySelectorAll('.lang-switch button').forEach((b) => {
  b.addEventListener('click', () => setLang(b.dataset.lang));
});

/* ---------- The menu (phones) ----------
   On a narrow screen the page's parts fold behind one button. Choosing a
   part, pressing Escape or touching anywhere else folds them away again. */

const menuBtn = $('.menu-btn');
const bar = menuBtn?.closest('.bar');

function setMenu(open) {
  bar.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}

if (menuBtn) {
  menuBtn.addEventListener('click', () => setMenu(!bar.classList.contains('menu-open')));
  $('.sections').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bar.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('pointerdown', (e) => { if (!bar.contains(e.target)) setMenu(false); });
}

// Every external link in the static HTML opens in a new tab.
document.querySelectorAll('a[href^="http"]').forEach((a) => {
  a.target = '_blank';
  a.rel = 'noopener';
});

// What a publication link leads to, for its button label: a file, a video or a page.
function linkKind(href) {
  if (/\.pdf($|[?#])/i.test(href) || /drive\.google\.com\/file\//.test(href)) return 'kindPdf';
  if (/youtu\.?be/.test(href)) return 'kindWatch';
  if (/books\.google|google\.[a-z.]+\/books/.test(href)) return 'kindBooks';
  return 'kindView';
}

// A record often carries two links of the same kind: the publisher and a
// library. Naming the host tells them apart, where "View" twice does not.
function linkLabel(href) {
  const kind = linkKind(href);
  if (kind !== 'kindView') return t(kind);
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return t(kind);
  }
}

/* ---------- Motion ----------
   The page is whole before any of this runs: the resting state lives behind
   html.js, so with scripting off nothing is ever hidden, and the whole block
   is off when the reader has asked for less motion. */
document.documentElement.classList.add('js');

const stillness = matchMedia('(prefers-reduced-motion: reduce)');

const revealer = 'IntersectionObserver' in window && !stillness.matches
  ? new IntersectionObserver((entries, obs) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -10% 0px' })
  : null;

// Each node rises once, as it comes into view, and stays risen.
function reveal(nodes, step = 0) {
  let i = 0;
  for (const n of nodes) {
    if (!revealer) { n.classList.add('rise', 'in'); continue; }
    if (step) n.style.setProperty('--rise-delay', (i++ % 8) * step + 'ms');
    n.classList.add('rise');
    revealer.observe(n);
  }
}

// A figure counts up to the number it already says, so the page never shows a
// value it has not got; with less motion asked for, it simply says it.
function countTo(node, to, ms = 900) {
  if (stillness.matches || !Number.isFinite(to)) { node.textContent = String(to); return; }
  const from = 0;
  const start = performance.now();
  (function step(now) {
    const k = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - k, 3);
    node.textContent = String(Math.round(from + (to - from) * eased));
    if (k < 1) requestAnimationFrame(step);
  })(start);
}

// The figures wait to be looked at. Each one holds at zero until its strip
// first comes into view, then runs up to the number the markup already
// printed; with less motion asked for, or no observer, it simply says it.
const counter = 'IntersectionObserver' in window && !stillness.matches
  ? new IntersectionObserver((entries, obs) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        obs.unobserve(e.target);
        countTo(e.target, Number(e.target.dataset.countTo));
      }
    }, { rootMargin: '0px 0px -8% 0px' })
  : null;

function countOnView(node, to) {
  if (!counter || !Number.isFinite(to)) { node.textContent = String(to); return; }
  node.dataset.countTo = String(to);
  node.textContent = '0';
  counter.observe(node);
}
