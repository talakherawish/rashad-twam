// Each entry: from is [year, month?]; to is a year, 'now', or omitted (a single year).
// Entries are sorted by time below, so they can be listed in any order. A logo is a
// file in assets/ (transparent PNG/SVG); without one the tile shows the `mark` letters.
const LOGO_DIR = 'assets/';
const experience = [
  { from: [2026], to: 'now', mark: 'ASI', logo: 'logos/asi.svg',
    ar: ['خبير قانوني انتخابي', 'Adam Smith International'],
    en: ['Legal Electoral Expert', 'Adam Smith International'] },
  { from: [2025, 12], to: 'now', mark: 'QC', logo: 'qarar-icon.png',
    ar: ['المدير العام', 'مركز قرار لأبحاث الشأن العام، رام الله'],
    en: ['General Director', 'Qarar Center for Public Affairs Research, Ramallah'] },
  { from: [2014], mark: 'MoJ', logo: 'logos/moj.png',
    ar: ['مستشار قانوني للوزير', 'وزارة العدل، رام الله'],
    en: ['Legal Advisor to the Minister', 'Ministry of Justice, Ramallah'] },
  { from: [2013], mark: 'PJI', logo: 'logos/pji.png',
    ar: ['مستشار قانوني', 'المعهد القضائي الفلسطيني'],
    en: ['Legal Advisor', 'Palestinian Judicial Institute'] },
  { from: [2011], to: 2013, mark: 'HU', logo: 'logos/hebron.png',
    ar: ['منسق العيادة القانونية وعضو هيئة تدريس', 'جامعة الخليل'],
    en: ['Legal Clinic Coordinator and Lecturer', 'Hebron University'] },
  { from: [2008], to: 'now', mark: 'BZU', logo: 'logos/birzeit.png',
    ar: ['عضو هيئة تدريس وباحث', 'جامعة بيرزيت'],
    en: ['Faculty member and researcher', 'Birzeit University'] },
];

const education = [
  { from: [2018], mark: 'TEM', logo: 'logos/tunis.png',
    ar: ['دكتوراه في القانون العام', 'جامعة تونس المنار'],
    en: ['PhD in Public Law', 'Tunis El-Manar University'] },
  { from: [2011], mark: 'BZU', logo: 'logos/birzeit.png',
    ar: ['ماجستير في الدراسات الدولية', 'جامعة بيرزيت'],
    en: ['MA in International Studies', 'Birzeit University'] },
  { from: [2008], mark: 'BZU', logo: 'logos/birzeit.png',
    ar: ['بكالوريوس في القانون', 'جامعة بيرزيت'],
    en: ['BA in Law', 'Birzeit University'] },
];

const startOf = ({ from: [y, m = 0] }) => y * 13 + m;
for (const list of [experience, education]) list.sort((a, b) => startOf(b) - startOf(a));

// Filters: key in i18n -> which `group` values belong to it
const filters = [
  ['tabBooks', ['books']],
  ['tabArticles', ['articles']],
  ['tabChapters', ['chapters']],
  ['tabPapers', ['papers']],
  ['tabTalks', ['talks']],
  ['tabTeaching', ['teaching', 'other']],
];

const FIRST_YEAR_AT_BIRZEIT = 2008;
const ALL_LIMIT = 10;
const OPEN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const CHECK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

let pubs = [];
const selected = new Set(); // empty = all
let newestFirst = true;
let expanded = false;
let query = '';

// Remember the list's filters, search and sort for this tab, so coming back
// from a publication page shows the list as the reader left it.
const STATE_KEY = 'pubs-state';

function saveState() {
  try {
    sessionStorage.setItem(STATE_KEY, JSON.stringify({ selected: [...selected], query, newestFirst, expanded }));
  } catch { /* storage unavailable: nothing to remember */ }
}

function loadState() {
  let s;
  try { s = JSON.parse(sessionStorage.getItem(STATE_KEY)); } catch { return; }
  if (!s) return;
  const keys = filters.map(([k]) => k);
  (s.selected || []).filter((k) => keys.includes(k)).forEach((k) => selected.add(k));
  query = typeof s.query === 'string' ? s.query : '';
  newestFirst = s.newestFirst !== false;
  expanded = !!s.expanded;
  $('.search input').value = query;
}

document.addEventListener('langchange', () => {
  renderCv();
  renderSort();
  renderSearch();
  if (pubs.length) { renderFilters(); renderPubs(); }
});

/* ---------- Experience & education ---------- */

function monthName(m) {
  return new Intl.DateTimeFormat(lang, { month: 'short' }).format(new Date(2000, m - 1, 1));
}

// Agate dates, as a paper sets a listing: the month if there is one, the year,
// and either the year it ran to or the word for still running.
function datesBlock({ from: [y, m], to }) {
  const range = to === 'now'
    ? el('span', { class: 'now' }, t('present'))
    : to ? [el('span', { class: 'to' }, t('until')), el('span', { class: 'yr', dir: 'ltr' }, String(to))] : [];
  return el('div', { class: 'dates' },
    m ? el('span', { class: 'mo' }, monthName(m)) : null,
    el('span', { class: 'yr', dir: 'ltr' }, String(y)),
    ...[range].flat());
}

function logoTile(item) {
  const tile = el('span', { class: 'logo', 'aria-hidden': 'true' }, el('b', {}, item.mark));
  if (item.logo) {
    const img = el('img', { src: LOGO_DIR + item.logo, alt: '' });
    img.onerror = () => img.remove(); // falls back to the letters
    img.onload = () => tile.classList.add('has-img');
    tile.append(img);
  }
  return tile;
}

// The posts read side by side on one track, each stop pinned to the rule that
// runs through them. The degrees stay as ruled rows beside the note, where a
// narrow column has no room for a logo.
function renderCv() {
  const track = $('#experience');
  if (track) {
    track.replaceChildren(...experience.map((item) => {
      const [role, org] = item[lang];
      return el('li', { class: 'stop' },
        datesBlock(item),
        el('span', { class: 'stop__pin', 'aria-hidden': 'true' }),
        logoTile(item),
        el('div', { class: 'role' }, role),
        el('div', { class: 'org' }, el('bdi', {}, ...linkOrgs(org))));
    }));
    track.scrollLeft = 0;
    layoutTrack(track);
  }

  const degrees = $('#education');
  if (degrees) {
    degrees.replaceChildren(...education.map((item) => {
      const [role, org] = item[lang];
      return el('li', { class: 'entry' },
        el('div', { class: 'role' }, role),
        el('div', { class: 'org' }, el('bdi', {}, ...linkOrgs(org))),
        datesBlock(item));
    }));
  }
}

/* The track reads side by side. Whichever stop is nearest the middle, or under
   the pointer, or focused, is the lit one; when they all fit there is nothing
   to scroll, so the newest stays lit until a reader picks another. */
const STOP_W = 272; // keep in sync with --stop in styles.css
const hovered = new WeakMap();

function light(track, stop) {
  if (!stop || track.litStop === stop) return;
  track.litStop?.classList.remove('lit');
  stop.classList.add('lit');
  track.litStop = stop;
}

function updateLit(track) {
  const stops = [...track.children];
  if (!stops.length) return;
  const under = hovered.get(track);
  if (under) return light(track, under);
  if (track.classList.contains('fits')) return light(track, stops[0]);
  const box = track.getBoundingClientRect();
  const mid = box.left + box.width / 2;
  let best = stops[0];
  let gap = Infinity;
  for (const stop of stops) {
    const r = stop.getBoundingClientRect();
    const d = Math.abs(r.left + r.width / 2 - mid);
    if (d < gap) { gap = d; best = stop; }
  }
  light(track, best);
}

function layoutTrack(track) {
  track.classList.toggle('fits', track.children.length * STOP_W + 96 <= track.clientWidth);
  track.litStop?.classList.remove('lit');
  track.litStop = null;
  updateLit(track);
}

function initTrack() {
  for (const track of document.querySelectorAll('.track')) {
    let frame = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => updateLit(track));
    }, { passive: true });
    track.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse') return;
      hovered.set(track, e.target.closest('.stop'));
      updateLit(track);
    });
    track.addEventListener('pointerleave', () => { hovered.delete(track); updateLit(track); });
    track.addEventListener('focusin', (e) => {
      const stop = e.target.closest('.stop');
      if (stop) { hovered.set(track, stop); updateLit(track); }
    });
    track.addEventListener('focusout', () => { hovered.delete(track); updateLit(track); });

    // Drag with the mouse, the way a finger drags on a phone
    let drag = null;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button || track.classList.contains('fits')) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    });
    window.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      drag.moved = true;
      track.classList.add('dragging');
      track.scrollLeft = drag.left - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!drag) return;
      const { moved } = drag;
      drag = null;
      track.classList.remove('dragging');
      // A drag that happens to end on a link must not open it
      if (moved) track.addEventListener('click', (e) => e.preventDefault(), { once: true, capture: true });
    });
  }

  for (const btn of document.querySelectorAll('.track-btn')) {
    btn.addEventListener('click', () => {
      const track = document.getElementById(btn.dataset.for);
      // data-dir is the reading direction: -1 towards the newest, +1 towards the oldest
      const away = getComputedStyle(track).direction === 'rtl' ? -1 : 1;
      track.scrollBy({ left: Number(btn.dataset.dir) * away * STOP_W, behavior: 'smooth' });
    });
  }

  window.addEventListener('resize', () => {
    document.querySelectorAll('.track').forEach(layoutTrack);
  });
}

/* ---------- Publications ---------- */

function groupsOf(key) {
  return filters.find(([k]) => k === key)[1];
}

function isShown(p) {
  if (!matchesQuery(p)) return false;
  if (!selected.size) return true;
  return [...selected].some((key) => groupsOf(key).includes(p.group));
}

/* ---------- Search ---------- */

const FOLD_LETTERS = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ة': 'ه', 'ؤ': 'و', 'ئ': 'ي' };
const DIACRITIC = /[ً-ٰٟـ]/;

// Folds case, Arabic diacritics and letter variants, so "اسرائيل" finds "إسرائيل".
// map[i] is the index in the original text of folded character i, for highlighting.
function foldMap(text) {
  let out = '';
  const map = [];
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    if (DIACRITIC.test(s[i])) continue;
    for (const c of FOLD_LETTERS[s[i]] || s[i].toLowerCase()) {
      out += c;
      map.push(i);
    }
  }
  return { out, map };
}

const fold = (text) => foldMap(text).out;

function queryWords() {
  return fold(query).split(/\s+/).filter(Boolean);
}

// The filter that holds a publication, by its label in both languages.
function kindLabels(p) {
  const key = filters.find(([, groups]) => groups.includes(p.group))?.[0];
  return key ? [i18n.ar[key], i18n.en[key]] : [];
}

const readableUrl = (href) => {
  try { return decodeURI(href); } catch { return href; }
};

// Every field of a publication, both languages, links and DOIs included, and
// the words the page itself sets beside them: the filter it sits under, "with"
// and "Foreword by" before the people, "Forthcoming" in place of a year.
const searchText = new WeakMap();

function matchesQuery(p) {
  const words = queryWords();
  if (!words.length) return true;
  if (!searchText.has(p)) {
    const { id, group, status, links, ...fields } = p;
    const both = (key) => [i18n.ar[key], i18n.en[key]];
    searchText.set(p, fold([
      ...Object.values(fields),
      ...(links || []).map(readableUrl),
      ...kindLabels(p),
      ...(status === 'Forthcoming' ? both('forthcoming') : []),
      ...(p.coauthors_ar || p.coauthors_en ? [...both('with'), ...both('foreword')] : []),
    ].join('\n')));
  }
  const text = searchText.get(p);
  return words.every((w) => text.includes(w));
}

// [start, end) ranges of the original text that match any word, merged.
function matchRanges(text, words) {
  const { out, map } = foldMap(text);
  const ranges = [];
  for (const w of words) {
    for (let at = out.indexOf(w); at !== -1; at = out.indexOf(w, at + 1)) {
      ranges.push([map[at], map[at + w.length - 1] + 1]);
    }
  }
  ranges.sort((a, b) => a[0] - b[0]);
  return ranges.reduce((merged, r) => {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push(r);
    return merged;
  }, []);
}

// Plain text -> text and <mark>s, for el(...children).
function highlight(text, words = queryWords()) {
  text = String(text);
  if (!words.length) return [text];
  const parts = [];
  let pos = 0;
  for (const [start, end] of matchRanges(text, words)) {
    parts.push(text.slice(pos, start), el('mark', {}, text.slice(start, end)));
    pos = end;
  }
  parts.push(text.slice(pos));
  return parts.filter((part) => part !== '');
}

// Highlights inside linkOrgs(...) output too.
function highlightNodes(nodes) {
  return nodes.flatMap((node) => {
    if (typeof node === 'string') return highlight(node);
    node.replaceChildren(...highlight(node.textContent));
    return [node];
  });
}

// A short stretch of a long text around its first match.
function snippet(text, words) {
  text = String(text).replace(/\s+/g, ' ').trim();
  const [first] = matchRanges(text, words);
  if (!first || text.length <= 180) return highlight(text, words);
  let start = Math.max(0, first[0] - 60);
  let end = Math.min(text.length, first[1] + 120);
  // Cut at spaces, never through the match itself.
  if (start > 0) start = Math.min(first[0], text.indexOf(' ', start) + 1 || start);
  if (end < text.length) end = Math.max(first[1], text.lastIndexOf(' ', end));
  return [start > 0 ? '…' : '', ...highlight(text.slice(start, end), words), end < text.length ? '…' : '']
    .filter((part) => part !== '');
}

// Fields the list row doesn't show, in the order worth surfacing.
function hiddenFields(p) {
  const other = lang === 'ar' ? 'en' : 'ar';
  return [
    ['', p['title_' + other]],
    [t('abstract'), p['abstract_' + lang]],
    [t('abstract'), p['abstract_' + other]],
    [t('details'), p.details],
    [t('link'), (p.links || []).map(readableUrl).join(' ')],
    [t('venue'), p['venue_' + other]],
    ['', p['coauthors_' + other]],
    // The filter's name joins the category only when it is what was searched for.
    ['', [...new Set([p['category_' + lang], p['category_' + other],
      ...kindLabels(p).filter((label) => queryWords().some((w) => fold(label).includes(w)))])].join(' · ')],
    [t('date'), [p['date_' + lang], p['date_' + other]].join(' · ')],
  ].filter(([, value]) => value);
}

// One line per hidden field holding a word the visible row doesn't.
function hitLines(p, visibleText) {
  const words = queryWords();
  const shown = fold(visibleText);
  let missing = words.filter((w) => !shown.includes(w));
  const lines = [];
  for (const [label, value] of hiddenFields(p)) {
    if (!missing.length) break;
    const folded = fold(value);
    const found = missing.filter((w) => folded.includes(w));
    if (!found.length) continue;
    missing = missing.filter((w) => !found.includes(w));
    lines.push(el('p', { class: 'hit' },
      label ? el('span', { class: 'hit-label' }, label + ': ') : null,
      el('span', { lang: textLang(value), dir: 'auto' }, ...snippet(value, words))));
  }
  return lines;
}

// One record in the register: the work, its venue and the people on it, with
// the year in agate at the line's far edge, the way a paper sets a listing.
function pubItem(p) {
  const soon = p.status === 'Forthcoming';
  // The title opens the publication's own page, which holds its links.
  const main = el('p', { class: 'main' },
    el('a', { href: pubPath(p) }, ...highlight(p['title_' + lang])));

  // The year opens the byline as a dateline does, in agate, with no dot after it.
  const when = soon ? t('forthcoming') : String(p.year || '');
  const whenSpan = el('span', { class: 'pub__when' },
    el('span', { class: soon ? 'when soon' : 'when' }, ...highlight(when)));

  // The venue carries its own language, so an English one keeps its size here.
  const venue = p['venue_' + lang];
  const people = peopleLine(p);
  const meta = el('p', { class: 'meta' },
    whenSpan,
    venue || people ? el('span', { class: 'meta__rest' },
      venue ? el('span', { class: 'venue', lang: textLang(venue) }, ...highlightNodes(linkOrgs(venue))) : null,
      venue && people ? ' · ' : null,
      ...(people ? highlightNodes(linkOrgs(people)) : [])) : null);

  const seen = [main, meta].map((n) => n.textContent).join(' ');
  const hits = query.trim() ? hitLines(p, seen) : [];

  // Straight to the publication, when it is online: a file, a video or a page
  const links = (p.links || []).map((href) => {
    const a = externalLink(href, linkLabel(href), { class: 'pub-open' });
    a.insertAdjacentHTML('beforeend', OPEN_ICON);
    return a;
  });

  return el('li', { class: 'pub', 'data-year': soon ? 'soon' : String(p.year || '') },
    el('div', { class: 'pub__body' },
      main,
      meta,
      ...hits,
      links.length ? el('p', { class: 'pub-actions' }, ...links) : null));
}

function chip(label, count, pressed, onClick) {
  const b = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(pressed) });
  if (pressed && label !== t('tabAll')) b.insertAdjacentHTML('beforeend', CHECK_ICON);
  b.append(label, el('span', { class: 'count' }, String(count)));
  b.addEventListener('click', onClick);
  return b;
}

function renderFilters() {
  const scroll = $('.filters').scrollLeft;
  const found = pubs.filter(matchesQuery);
  const chips = [chip(t('tabAll'), found.length, !selected.size, () => {
    selected.clear();
    update();
  })];
  for (const [key, groups] of filters) {
    const count = found.filter((p) => groups.includes(p.group)).length;
    chips.push(chip(t(key), count, selected.has(key), () => {
      selected.has(key) ? selected.delete(key) : selected.add(key);
      update();
    }));
  }
  $('.filters').replaceChildren(...chips);
  $('.filters').scrollLeft = scroll;
}

function renderSort() {
  $('.sort span').textContent = t(newestFirst ? 'newestFirst' : 'oldestFirst');
  $('.sort').setAttribute('aria-label', t(newestFirst ? 'newestFirst' : 'oldestFirst'));
}

function renderSearch() {
  const input = $('.search input');
  input.placeholder = t('searchPubs');
  input.setAttribute('aria-label', t('searchPubs'));
}

let riseRows = true;

function renderPubs() {
  let list = sortPubs(pubs.filter(isShown), newestFirst);
  // A search shows every match.
  const limited = !selected.size && !query.trim() && !expanded && list.length > ALL_LIMIT;
  if (limited) list = list.slice(0, ALL_LIMIT);
  $('.pub-list').replaceChildren(...(list.length
    ? list.map(pubItem)
    : [el('li', { class: 'pub-error' }, t('noResults'))]));
  $('.show-all').hidden = !limited;
  // The first run and "show all" let the listings rise in; typing does not,
  // because a reader watching results narrow wants them at once.
  if (riseRows) reveal($('.pub-list').children, 35);
  riseRows = false;

  // Start the folio on the list's first real year.
  const firstYear = list.find((p) => p.status !== 'Forthcoming' && p.year);
  if (firstYear) setDigits(String(firstYear.year));
  updateYear();
}

function update() {
  renderFilters();
  renderPubs();
  saveState();
}

loadState();

$('.sort').addEventListener('click', () => {
  newestFirst = !newestFirst;
  renderSort();
  renderPubs();
  saveState();
});

$('.search input').addEventListener('input', (e) => {
  query = e.target.value;
  update();
});

$('.search input').addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && e.target.value) {
    e.target.value = '';
    query = '';
    update();
  }
});

// The bar's search button, and "/" from anywhere: bring the register's head
// into view, with the cursor in its search.
function goToSearch() {
  $('.register__head').scrollIntoView({ block: 'start' });
  $('#search').focus({ preventScroll: true });
}

$('.to-search').addEventListener('click', (e) => {
  e.preventDefault();
  goToSearch();
});

document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.closest('input, textarea, select, [contenteditable]')) return;
  e.preventDefault();
  goToSearch();
});

// The bar marks the part of the page the reader is in: the one crossing a
// line a little above the middle of the screen. Contact is too near the foot
// to ever reach that line, so once the page is scrolled to its end, the last
// part counts as the one being read.
const spied = [...document.querySelectorAll('.sections a')]
  .map((a) => [a, document.querySelector(a.hash)?.closest('section')])
  .filter(([, section]) => section);

function updateSpy() {
  const line = innerHeight * 0.4;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? spied[spied.length - 1] : spied.find(([, section]) => {
    const r = section.getBoundingClientRect();
    return r.top <= line && r.bottom > line;
  });
  for (const pair of spied) {
    if (pair === current) pair[0].setAttribute('aria-current', 'true');
    else pair[0].removeAttribute('aria-current');
  }
}

if (spied.length) {
  let spyFrame = 0;
  addEventListener('scroll', () => {
    cancelAnimationFrame(spyFrame);
    spyFrame = requestAnimationFrame(updateSpy);
  }, { passive: true });
  addEventListener('resize', updateSpy);
  updateSpy();
}

$('.show-all').addEventListener('click', () => {
  expanded = true;
  riseRows = true;
  renderPubs();
  saveState();
});

/* ---------- The folio: the year the reader is in ---------- */

const odo = $('.odo');
const rail = $('.year-rail');

function setDigits(year) {
  if (odo.textContent !== year) odo.textContent = year;
}

function showYear(value) {
  rail.classList.toggle('soon', value === 'soon');
  $('.year-note').textContent = t('forthcoming');
  if (/^\d{4}$/.test(value)) setDigits(value);
}

// The year of the first row still visible under the sticky year.
function updateYear() {
  const line = rail.getBoundingClientRect().bottom;
  const rows = document.querySelectorAll('.pub');
  let current = rows[0];
  for (const row of rows) {
    current = row;
    if (row.getBoundingClientRect().bottom > line) break;
  }
  if (current) showYear(current.dataset.year);
}

let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateYear(); ticking = false; });
}, { passive: true });
addEventListener('resize', updateYear);

/* ---------- Numbers band ---------- */

function renderStats() {
  const published = pubs.filter((p) => p.status === 'Published');
  const values = {
    published: published.length,
    peer: published.filter((p) => p.category_en === 'Peer-reviewed article').length,
    books: published.filter((p) => p.group === 'books').length,
    years: new Date().getFullYear() - FIRST_YEAR_AT_BIRZEIT,
  };
  // The markup already carries these numbers, and the strip has been counting
  // up to them since the page loaded. Only step in if the data disagrees.
  document.querySelectorAll('[data-stat]').forEach((n) => {
    const to = values[n.dataset.stat];
    if (String(to) !== n.dataset.printed) countOnView(n, to);
  });
}

/* ---------- Start ---------- */

setLang(initialLang());
initTrack();

// The four figures are printed in the markup, so they are right with scripting
// off; with it on they start at zero and run up the first time the strip is
// looked at, without waiting on the register to load.
document.querySelectorAll('[data-stat]').forEach((n) => {
  n.dataset.printed = n.textContent.trim();
  countOnView(n, Number(n.dataset.printed));
});

reveal([$('.masthead h1'), $('.masthead .standfirst')].filter(Boolean), 90);
reveal(document.querySelectorAll('.note .portrait, .note__body > *, .register__head, .register .search, .toolbar, .score__row > li, .posts__head, .close h2, .close .lead, .directory li'), 70);
reveal(document.querySelectorAll('.track'));

// Arriving from a record's search button.
if (location.hash === '#search') goToSearch();

fetch('publications.json')
  .then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  })
  .then((data) => {
    pubs = data;
    renderStats();
    update();
  })
  .catch(() => {
    $('.pub-list').replaceChildren(el('li', { class: 'pub-error' }, t('loadError')));
  });
