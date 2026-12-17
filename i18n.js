// RU / EN switch for shop pages. Russian lives in the HTML; each page sets
// window.I18N_EN = { key: 'English html' } and marks elements with data-i18n="key"
// (data-i18n-aria for aria-label). A <video data-en-src data-en-poster> gets the
// English video; a payment link with data-pay="intl" moves first in English.
// The language comes from ?lang=en|ru, then the last choice (localStorage),
// then the browser language (set early by the inline script in <head>).
(() => {
  const EN = window.I18N_EN || {};
  const ru = new Map();
  const remember = (el, key, value) => { if (!ru.has(el)) ru.set(el, {}); const o = ru.get(el); if (!(key in o)) o[key] = value; return o[key]; };

  const video = document.querySelector('video[data-en-src]');
  const intl = document.querySelector('[data-pay="intl"]');
  const payments = intl && intl.parentElement;
  const payFirst = payments && payments.firstElementChild;

  function setVideo(en) {
    if (!video) return;
    const source = video.querySelector('source');
    const ruSrc = remember(video, 'src', source.getAttribute('src'));
    const ruPoster = remember(video, 'poster', video.getAttribute('poster'));
    const src = en ? video.dataset.enSrc : ruSrc;
    const poster = en ? video.dataset.enPoster : ruPoster;
    if (source.getAttribute('src') === src) return;
    const playing = !video.paused;
    source.setAttribute('src', src);
    video.setAttribute('poster', poster);
    video.load();
    if (playing || video.autoplay) video.play().catch(() => {});
  }

  function setLang(l) {
    const en = l === 'en';
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      const orig = remember(el, 'html', el.innerHTML);
      el.innerHTML = en && EN[k] != null ? EN[k] : orig;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const k = el.dataset.i18nAria;
      const orig = remember(el, 'aria', el.getAttribute('aria-label'));
      el.setAttribute('aria-label', en && EN[k] != null ? EN[k] : orig);
    });
    // Abroad, Payhip goes first; in Russian the order stays as in the HTML.
    if (payments && payFirst !== intl) payments.insertBefore(en ? intl : payFirst, en ? payFirst : intl);
    setVideo(en);
    document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.l === l));
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  }

  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
    try { localStorage.setItem('lang', b.dataset.l); } catch (e) {}
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.set('lang', b.dataset.l); history.replaceState(null, '', u); }
    setLang(b.dataset.l);
  }));
  setLang(document.documentElement.lang === 'en' ? 'en' : 'ru');
})();
