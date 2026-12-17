// Type/01: RU / EN switch. Russian lives in the HTML; English is below.
// The language comes from ?lang=en|ru, then the last choice (localStorage),
// then the browser language (set early by the inline script in <head>).
(() => {
  const EN = {
    title: 'Type/01 — lipayshop',
    nav: 'Navigation',
    inside: "What's inside",
    getPack: 'Get the pack <span>↗</span>',
    demo: 'Type/01 presets demo',
    buy: 'Buy',
    pc: "<b>Desktop only — Mac and Windows.</b> Presets don't work in the mobile app.",
    f1l: '01 / 32 ANIMATIONS',
    f1h: '32 ready-made<br>animations.',
    f1t: 'Intros and outros adapt to the clip length — stretch the preset on the timeline as much as you need and the animation stays smooth.',
    f2l: '02 / CUSTOMIZE',
    f2h: 'Change<br>everything.',
    f2t: 'Text, font, size, color and shadow. Turn on the gradient and your text looks premium. DaVinci also gets a 3D fill.',
    f3l: '03 / APPS',
    f3h: 'Works<br>in 4 apps.',
    f3t: 'Each app gets its own archive and a PDF install guide. Desktop only — Mac and Windows.',
    drfx: '.drfx file — one-click install',
    mogrt: '.mogrt templates + installer',
    aep: '.aep projects and .mogrt templates',
    capcut: 'CapCut for desktop',
    ccInst: 'Presets + installer',
    f4l: '04 / UNIQUE ANIMATIONS',
    f4h: '9 circle<br>animations.',
    f4t: 'Words orbit around your subject. Two-color animation.',
    f5l: '05 / HOW TO USE',
    f5h: 'Three steps<br>and done.',
    f5t: 'No motion design experience needed: everything is already set up inside the preset.',
    s1: 'Install the pack',
    s1t: 'Double-click the installer file',
    s2: 'Drag in a preset',
    s2t: 'Onto the track above your video',
    s3: 'Type your text',
    s3t: 'The animation is ready to go',
    f6l: '06 / GET TYPE/01',
    f6h: 'Choose how<br>to pay.',
    cards: 'Mir, Mastercard and Visa',
    ruCard: 'Russian card',
    rubles: 'Paid in rubles',
    intlCard: 'Card or PayPal',
    offer: 'Public offer (RU)',
    top: 'Back to top ↑',
    // inside.html
    iTitle: "What's inside — Type/01",
    home: '← Back',
    getPack2: 'Get the pack ↗',
    iH: 'INSIDE THE PACK',
    iP: 'Text presets',
    iPt: 'Animations for everyday videos.',
    iC: 'Circle animations',
    iCt: 'A separate collection of circle animations.',
    iApps: '4 apps — each with its own archive and install guide.',
    iDrfx: 'TYPE01.drfx — one-click install',
    iMogrt: '.mogrt templates + installer for Mac and Windows',
    iCc: 'Presets + installer for Mac and Windows',
    iTag: 'PDF GUIDE',
    iPc: "<span>⌘</span> Desktop only — Mac and Windows. Presets don't work in mobile CapCut.",
    iPay: 'Choose how to pay <span>↗</span>',
  };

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
