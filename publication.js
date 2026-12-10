// One publication's page. The page itself is a stub generated from
// templates/publication.html; everything shown here comes from publications.json.

const root = document.body.dataset.root || '';
const pubId = Number(document.body.dataset.pub || new URLSearchParams(location.search).get('id'));
let pubs = [];
let pub = null;
let failed = false;
let abstractOpen = false;

// Abstracts longer than this start folded behind "Read more".
const FOLD_AT = 900;
const FOLD_PARAS = 2;
const ARROW_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const CHEVRON_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';

// A value carries its own language, so one written only in English (a year,
// "SSRN", the volume and pages) is set the same on both pages.
function fact(label, ...value) {
  const text = value.map((v) => (typeof v === 'string' ? v : v.textContent)).join('');
  const valueLang = /[؀-ۿ]/.test(text) ? 'ar' : 'en';
  return [el('dt', {}, label),
    el('dd', { lang: valueLang, dir: valueLang === 'ar' ? 'rtl' : 'ltr' }, ...value)];
}

// Abstracts may hold several paragraphs separated by blank lines.
function paragraphs(text, textLang) {
  return String(text).split(/\n\s*\n/).map((para) =>
    el('p', { lang: textLang, dir: textLang === 'ar' ? 'rtl' : 'ltr' }, para.trim()));
}

const pubHref = (p) => root + pubPath(p);

// "Newer" points back toward the start of the line, "older" onward, as in the list.
function navLink(p, key) {
  // The label names the move, not the publication's age: a reader at the foot
  // of a record wants the previous one and the next one, in the register's own
  // order. The arrow sits on the outer edge, pointing the way it goes.
  const a = el('a', { class: 'pub-nav-link ' + key, href: pubHref(p), 'aria-label': `${t(key)}: ${p['title_' + lang]}` },
    el('span', { class: 'pub-nav-peek' },
      el('span', { class: 'pub-nav-label' }, t(key)),
      el('span', { class: 'pub-nav-title', dir: 'auto' }, p['title_' + lang])));
  a.insertAdjacentHTML(key === 'older' ? 'beforeend' : 'afterbegin', CHEVRON_ICON);
  return a;
}

function renderAbstract() {
  // abstract_ar / abstract_en come from the publications sheet. Many exist
  // in Arabic only; show that rather than nothing, and say so.
  const other = lang === 'ar' ? 'en' : 'ar';
  const abstractLang = pub['abstract_' + lang] ? lang : pub['abstract_' + other] ? other : null;
  $('.abstract').hidden = !abstractLang;
  if (!abstractLang) return;

  const text = pub['abstract_' + abstractLang];
  $('.abstract h2').textContent = t(abstractLang === lang ? 'abstract' : 'abstractOther');
  const paras = paragraphs(text, abstractLang);
  paras[0]?.classList.add('lead');

  // Folded, the tail leaves the document rather than hiding under the page
  // below it: text laid out where nothing paints it is text nobody can read.
  const long = paras.length > FOLD_PARAS && text.length > FOLD_AT;
  $('.abstract-text').replaceChildren(
    ...(long && !abstractOpen ? paras.slice(0, FOLD_PARAS) : paras));
  $('.read-more').hidden = !long;
  $('.read-more').textContent = t(abstractOpen ? 'readLess' : 'readMore');
  $('.read-more').setAttribute('aria-expanded', String(abstractOpen));
}

function renderNav() {
  const order = sortPubs(pubs);
  const at = order.indexOf(pub);
  const newer = order[at - 1];
  const older = order[at + 1];
  $('.pub-nav').replaceChildren(
    ...[newer && navLink(newer, 'newer'), older && navLink(older, 'older')].filter(Boolean));

  // Same kind, closest in time, leaving out the two neighbours already linked.
  const near = (p) => Math.abs((p.year || 9999) - (pub.year || 9999));
  const related = pubs
    .filter((p) => p !== pub && p !== newer && p !== older && p.group === pub.group)
    .sort((a, b) => near(a) - near(b))
    .slice(0, 3);
  $('.related').hidden = !related.length;
  $('.related-list').replaceChildren(...related.map((p) => el('li', {},
    el('a', { href: pubHref(p), dir: 'auto' }, p['title_' + lang]),
    el('p', { class: 'meta' },
      el('span', { class: 'when' }, p.status === 'Forthcoming' ? t('forthcoming') : String(p.year || '')),
      p['venue_' + lang] ? ' · ' + p['venue_' + lang] : ''))));
}

function renderPub() {
  $('.back').href = root + (lang === 'en' ? '?lang=en' : '') + '#pubs-h';
  $('.masthead .home').href = root + (lang === 'en' ? '?lang=en' : '');

  if (!pub) {
    if (failed) $('.pub-title').textContent = t('pubNotFound');
    return;
  }

  const soon = pub.status === 'Forthcoming';
  const title = pub['title_' + lang];
  document.title = `${title} · ${t('name')}`;
  $('meta[name="description"]').content = [title, pub['venue_' + lang]].filter(Boolean).join(' · ');

  $('.kicker').textContent = pub['category_' + lang];
  $('.pub-title').textContent = title;
  $('.byline').replaceChildren(...linkOrgs(peopleLine(pub)));
  $('.byline').hidden = !$('.byline').textContent;

  const links = pub.links || [];
  $('.pub-links').hidden = !links.length;
  $('.pub-links').replaceChildren(...links.map((href, i) => {
    const a = externalLink(href, linkLabel(href),
      { class: i ? 'pub-link' : 'pub-link primary' });
    a.insertAdjacentHTML('beforeend', ARROW_ICON);
    return a;
  }));

  $('.facts-year').textContent = soon ? t('forthcoming') : String(pub.year || '');
  $('.facts-year').classList.toggle('soon', soon);
  $('.facts').replaceChildren(
    ...(pub['venue_' + lang] ? fact(t('venue'), ...linkOrgs(pub['venue_' + lang])) : []),
    ...(soon ? [] : fact(t('date'), pub['date_' + lang])),
    ...(pub.details ? fact(t('details'), pub.details) : []));

  renderAbstract();
  renderNav();
}

$('.read-more').addEventListener('click', () => {
  abstractOpen = !abstractOpen;
  renderAbstract();
  // Folding back up: bring the heading into view instead of leaving the reader far below.
  if (!abstractOpen) $('.abstract').scrollIntoView({ block: 'start' });
});

document.addEventListener('langchange', renderPub);

/* ---------- Previous / next ----------
   Stepping along the register swaps the record in place instead of loading a
   new page, so the reader stays where they are: the row of the two links is
   held at the same height on screen while the record above it changes. */

const idFromPath = () => Number((location.pathname.match(/\/p\/(\d+)\/?$/) || [])[1]);

function showPub(next, { anchor, focusKey } = {}) {
  const before = anchor?.getBoundingClientRect().top;
  pub = next;
  abstractOpen = false;
  document.body.dataset.pub = String(pub.id);
  const canonical = $('link[rel="canonical"]');
  if (canonical) canonical.href = canonical.href.replace(/p\/\d+\/$/, `p/${pub.id}/`);
  renderPub();
  if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: 'instant' });
  if (focusKey) ($(`.pub-nav .${focusKey}`) || $('.pub-nav-link'))?.focus({ preventScroll: true });
}

$('.pub-nav').addEventListener('click', (e) => {
  const link = e.target.closest('.pub-nav-link');
  // A new tab or window is the browser's business, not ours.
  if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const next = pubs.find((p) => link.href === new URL(pubHref(p), location.href).href);
  if (!next) return;
  try {
    history.pushState(null, '', link.href);
  } catch (err) {
    return; // e.g. opened from disk, where the address can't be rewritten: load the page instead
  }
  e.preventDefault();
  showPub(next, { anchor: $('.pub-nav'), focusKey: link.classList.contains('older') ? 'older' : 'newer' });
});

// Back and forward through records stepped to in place; the browser puts the
// scroll back where it was.
window.addEventListener('popstate', () => {
  const next = pubs.find((p) => p.id === idFromPath());
  if (next && next !== pub) showPub(next);
});

/* ---------- Start ---------- */

setLang(initialLang());

fetch(root + 'publications.json')
  .then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  })
  .then((data) => {
    pubs = data;
    pub = data.find((p) => p.id === pubId) || null;
    failed = !pub;
    renderPub();
  })
  .catch(() => {
    failed = true;
    renderPub();
  });
