(() => {
  const TOTAL = Site.TOTAL_PAGES;
  // Book pages reuse this script's ?v= so bumping it also refreshes cached page text.
  const VERSION = new URL(document.currentScript.src).search;
  const LABELS = {
    ar: {
      page: 'صفحة',
      of: 'من',
      prev: 'السابق',
      next: 'التالي',
      toggle: 'English',
      toggleTitle: 'Read in English',
      home: 'الصفحة الرئيسية',
      theme: 'تبديل الوضع الليلي',
      fontDown: 'تصغير الخط',
      fontUp: 'تكبير الخط',
      title: window.BOOK.title.ar,
      error: 'تعذّر تحميل الصفحة.',
      retry: 'إعادة المحاولة',
      contents: 'المحتويات',
      goToPage: 'انتقل إلى صفحة',
      go: 'اذهب',
      close: 'إغلاق',
      expand: 'عرض الأقسام',
      language: 'اللغة',
    },
    en: {
      page: 'Page',
      of: 'of',
      prev: 'Previous',
      next: 'Next',
      toggle: 'العربية',
      toggleTitle: 'اقرأ بالعربية',
      home: 'Home',
      theme: 'Toggle dark mode',
      fontDown: 'Smaller text',
      fontUp: 'Larger text',
      title: window.BOOK.title.en,
      error: 'Could not load this page.',
      retry: 'Try again',
      contents: 'Contents',
      goToPage: 'Go to page',
      go: 'Go',
      close: 'Close',
      expand: 'Show sections',
      language: 'Language',
      note: 'Machine-generated translations of the original Arabic may contain errors.',
      suggest: 'Suggest a correction',
      untranslated: 'This page has not been translated yet: the Arabic is shown.',
    },
  };
  // The interface in the other languages a multilingual site (book.js "languages") carries; any label missing
  // falls back to the English.
  const MORE_LABELS = {
    fr: ['Page', 'sur', 'Précédente', 'Suivante', 'Accueil', 'Mode sombre', 'Texte plus petit', 'Texte plus grand', 'Impossible de charger cette page.', 'Réessayer', 'Sommaire', 'Aller à la page', 'Aller', 'Fermer', 'Afficher les sections', 'Langue', 'Les traductions automatiques de l\'arabe original peuvent contenir des erreurs.', 'Proposer une correction', "Cette page n'est pas encore traduite : le texte arabe est affiché."],
    es: ['Página', 'de', 'Anterior', 'Siguiente', 'Inicio', 'Modo oscuro', 'Texto más pequeño', 'Texto más grande', 'No se pudo cargar esta página.', 'Reintentar', 'Índice', 'Ir a la página', 'Ir', 'Cerrar', 'Mostrar secciones', 'Idioma', 'Las traducciones automáticas del árabe original pueden contener errores.', 'Sugerir una corrección', 'Esta página aún no está traducida: se muestra el árabe.'],
    ur: ['صفحہ', 'از', 'پچھلا', 'اگلا', 'سرورق', 'ڈارک موڈ', 'چھوٹا متن', 'بڑا متن', 'یہ صفحہ لوڈ نہیں ہو سکا۔', 'دوبارہ کوشش کریں', 'فہرست', 'صفحے پر جائیں', 'جائیں', 'بند کریں', 'حصے دکھائیں', 'زبان', 'اصل عربی سے مشینی تراجم میں غلطیاں ہو سکتی ہیں۔', 'تصحیح تجویز کریں', 'اس صفحے کا ابھی ترجمہ نہیں ہوا: عربی متن دکھایا گیا ہے۔'],
    tr: ['Sayfa', '/', 'Önceki', 'Sonraki', 'Ana sayfa', 'Karanlık mod', 'Daha küçük yazı', 'Daha büyük yazı', 'Bu sayfa yüklenemedi.', 'Tekrar dene', 'İçindekiler', 'Sayfaya git', 'Git', 'Kapat', 'Bölümleri göster', 'Dil', 'Arapça asıl metinden yapılan makine çevirileri hata içerebilir.', 'Düzeltme öner', 'Bu sayfa henüz çevrilmedi: Arapçası gösteriliyor.'],
    sw: ['Ukurasa', 'kati ya', 'Uliotangulia', 'Unaofuata', 'Nyumbani', 'Hali ya giza', 'Maandishi madogo', 'Maandishi makubwa', 'Ukurasa huu haukuweza kupakiwa.', 'Jaribu tena', 'Yaliyomo', 'Nenda ukurasa', 'Nenda', 'Funga', 'Onyesha sehemu', 'Lugha', 'Tafsiri za mashine kutoka Kiarabu asilia huenda zikawa na makosa.', 'Pendekeza marekebisho', 'Ukurasa huu bado haujatafsiriwa: Kiarabu kinaonyeshwa.'],
    id: ['Halaman', 'dari', 'Sebelumnya', 'Berikutnya', 'Beranda', 'Mode gelap', 'Teks lebih kecil', 'Teks lebih besar', 'Halaman ini tidak dapat dimuat.', 'Coba lagi', 'Daftar isi', 'Ke halaman', 'Buka', 'Tutup', 'Tampilkan bagian', 'Bahasa', 'Terjemahan mesin dari teks Arab aslinya mungkin mengandung kesalahan.', 'Sarankan koreksi', 'Halaman ini belum diterjemahkan: teks Arabnya ditampilkan.'],
    ja: ['ページ', '/', '前へ', '次へ', 'ホーム', 'ダークモード', '文字を小さく', '文字を大きく', 'このページを読み込めませんでした。', '再試行', '目次', 'ページへ移動', '移動', '閉じる', '節を表示', '言語', 'アラビア語の原文からの機械翻訳には、誤りが含まれる可能性があります。', '訂正を提案', 'このページはまだ翻訳されていません。アラビア語を表示しています。'],
    zh: ['第', '/', '上一页', '下一页', '首页', '深色模式', '缩小文字', '放大文字', '无法加载此页。', '重试', '目录', '跳转到页', '前往', '关闭', '显示小节', '语言', '由阿拉伯语原文机器生成的译文可能有误。', '提出更正', '本页尚未翻译：显示阿拉伯文原文。'],
    ru: ['Страница', 'из', 'Назад', 'Далее', 'Главная', 'Тёмная тема', 'Мельче', 'Крупнее', 'Не удалось загрузить страницу.', 'Повторить', 'Содержание', 'Перейти к странице', 'Перейти', 'Закрыть', 'Показать разделы', 'Язык', 'Машинные переводы с арабского оригинала могут содержать ошибки.', 'Предложить исправление', 'Эта страница ещё не переведена: показан арабский текст.'],
    bn: ['পৃষ্ঠা', 'এর', 'আগের', 'পরের', 'হোম', 'ডার্ক মোড', 'ছোট লেখা', 'বড় লেখা', 'এই পৃষ্ঠাটি লোড করা যায়নি।', 'আবার চেষ্টা করুন', 'সূচিপত্র', 'পৃষ্ঠায় যান', 'যান', 'বন্ধ করুন', 'অংশগুলো দেখান', 'ভাষা', 'মূল আরবি থেকে যন্ত্রে তৈরি অনুবাদে ভুল থাকতে পারে।', 'সংশোধনের প্রস্তাব দিন', 'এই পৃষ্ঠাটি এখনো অনূদিত হয়নি: আরবি দেখানো হচ্ছে।'],
    pt: ['Página', 'de', 'Anterior', 'Seguinte', 'Início', 'Modo escuro', 'Texto menor', 'Texto maior', 'Não foi possível carregar esta página.', 'Tentar novamente', 'Sumário', 'Ir para a página', 'Ir', 'Fechar', 'Mostrar secções', 'Idioma', 'As traduções automáticas do árabe original podem conter erros.', 'Sugerir uma correção', 'Esta página ainda não foi traduzida: é mostrado o árabe.'],
    hi: ['पृष्ठ', 'में से', 'पिछला', 'अगला', 'होम', 'डार्क मोड', 'छोटा पाठ', 'बड़ा पाठ', 'यह पृष्ठ लोड नहीं हो सका।', 'फिर से कोशिश करें', 'विषय-सूची', 'पृष्ठ पर जाएँ', 'जाएँ', 'बंद करें', 'खंड दिखाएँ', 'भाषा', 'मूल अरबी से मशीन द्वारा किए गए अनुवादों में त्रुटियाँ हो सकती हैं।', 'सुधार सुझाएँ', 'इस पृष्ठ का अभी अनुवाद नहीं हुआ है: अरबी दिखाई जा रही है।'],
    de: ['Seite', 'von', 'Zurück', 'Weiter', 'Startseite', 'Dunkler Modus', 'Kleinere Schrift', 'Größere Schrift', 'Diese Seite konnte nicht geladen werden.', 'Erneut versuchen', 'Inhalt', 'Zur Seite', 'Los', 'Schließen', 'Abschnitte zeigen', 'Sprache', 'Maschinelle Übersetzungen des arabischen Originals können Fehler enthalten.', 'Korrektur vorschlagen', 'Diese Seite ist noch nicht übersetzt: Der arabische Text wird gezeigt.'],
  };
  const LABEL_KEYS = ['page', 'of', 'prev', 'next', 'home', 'theme', 'fontDown', 'fontUp', 'error', 'retry', 'contents', 'goToPage', 'go', 'close', 'expand', 'language', 'note', 'suggest', 'untranslated'];

  // The site's languages, Arabic first: book.js "languages" on a multilingual site, else Arabic and English.
  const MULTI = Array.isArray(window.BOOK.languages);
  const LANGUAGES = MULTI ? window.BOOK.languages : [{ code: 'ar', name: 'العربية', dir: 'rtl' }, { code: 'en', name: 'English', dir: 'ltr' }];
  const CODES = LANGUAGES.map((l) => l.code);
  const dirOf = (lang) => LANGUAGES.find((l) => l.code === lang)?.dir ?? 'ltr';
  for (const { code } of LANGUAGES) {
    if (LABELS[code]) continue;
    const values = MORE_LABELS[code] ?? [];
    LABELS[code] = { ...LABELS.en, ...Object.fromEntries(LABEL_KEYS.map((key, i) => [key, values[i]]).filter(([, v]) => v)) };
  }
  for (const { code } of LANGUAGES) LABELS[code].title = window.BOOK.title[code] ?? window.BOOK.title.en ?? window.BOOK.title.ar;

  const el = {
    reader: document.getElementById('reader'),
    contentsBtn: document.getElementById('contents-btn'),
    contentsLabel: document.querySelector('#contents-btn .contents-label'),
    contents: document.getElementById('contents'),
    contentsTitle: document.getElementById('contents-title'),
    contentsClose: document.getElementById('contents-close'),
    contentsList: document.getElementById('contents-list'),
    pageJump: document.getElementById('page-jump'),
    pageJumpLabel: document.querySelector('#page-jump .page-jump-label'),
    pageInput: document.getElementById('page-input'),
    pageTotal: document.querySelector('#page-jump .page-total'),
    pageGo: document.querySelector('#page-jump .page-go'),
    prev: document.getElementById('prev'),
    next: document.getElementById('next'),
    prevLabel: document.querySelector('#prev .label'),
    nextLabel: document.querySelector('#next .label'),
    counter: document.getElementById('counter'),
    lang: document.getElementById('lang-toggle'),
    home: document.getElementById('home'),
    theme: document.getElementById('theme-toggle'),
    noteTemplate: document.getElementById('en-note-template'),
    fontDown: document.getElementById('font-down'),
    fontUp: document.getElementById('font-up'),
  };

  const FONT = { min: 0.8, max: 2, step: 0.1 };
  let fontScale = clampScale(Site.load().fontScale ?? 1);

  const cache = new Map();
  let state = initialState();

  function clampScale(n) {
    n = Number(n);
    if (!Number.isFinite(n)) return 1;
    return Math.round(Math.min(Math.max(n, FONT.min), FONT.max) * 10) / 10;
  }

  function applyFontScale() {
    document.documentElement.style.setProperty('--font-scale', fontScale);
    el.fontDown.disabled = fontScale <= FONT.min;
    el.fontUp.disabled = fontScale >= FONT.max;
  }

  function changeFont(delta) {
    const next = clampScale(fontScale + delta);
    if (next === fontScale) return;
    fontScale = next;
    Site.save({ fontScale });
    applyFontScale();
  }

  function clampPage(n) {
    n = parseInt(n, 10);
    return Number.isFinite(n) ? Math.min(Math.max(n, 1), TOTAL) : 1;
  }

  // Priority: URL hash (#en/12) → last saved position → Arabic page 1.
  function initialState() {
    const fromHash = parseHash();
    if (fromHash) return fromHash;
    const saved = Site.load();
    return {
      lang: CODES.includes(saved.lang) ? saved.lang : 'ar',
      page: clampPage(saved.page || 1),
    };
  }

  function parseHash() {
    const m = location.hash.match(/^#([a-z]{2})(?:\/(\d+))?$/);
    if (!m || !CODES.includes(m[1])) return null;
    const saved = Site.load();
    return { lang: m[1], page: clampPage(m[2] || saved.page || 1) };
  }

  async function fetchPage(lang, page) {
    const key = `${lang}/${page}`;
    if (!cache.has(key)) {
      const promise = fetch(`${key}.html${VERSION}`)
        .then((res) => {
          if (!res.ok) throw new Error(res.status);
          return res.text();
        })
        .then((html) => {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          return doc.querySelector('article') || doc.body;
        })
        .catch((err) => {
          cache.delete(key);
          throw err;
        });
      cache.set(key, promise);
    }
    return cache.get(key);
  }

  // Lines of underscores separate body text from footnotes; style them.
  // A note can run to more than one paragraph: under the footnote
  // separator (exactly 10 underscores), the lines after a "(n)" line stay
  // footnotes. Longer runs are section breaks, not footnotes.
  function decorate(article) {
    let inNotes = false;
    let inNote = false;
    let notesSeparator = false;
    for (const p of [...article.querySelectorAll('p')]) {
      const text = p.textContent.trim();
      if (/^_{5,}$/.test(text)) {
        const hr = document.createElement('hr');
        hr.className = 'fn-sep';
        p.replaceWith(hr);
        inNotes = true;
        inNote = false;
        notesSeparator = text.length === 10;
      } else if (inNotes && (/^\([0-9٠-٩۰-۹]+\)/.test(text) || inNote)) {
        p.classList.add('footnote');
        inNote = notesSeparator;
      } else {
        inNotes = false;
      }
    }
    return article;
  }

  function applyChrome() {
    const t = LABELS[state.lang];
    const root = document.documentElement;
    root.lang = state.lang;
    root.dir = dirOf(state.lang);

    document.title = `${t.title} — ${t.page} ${state.page}`;
    el.prevLabel.textContent = t.prev;
    el.nextLabel.textContent = t.next;
    if (MULTI) {
      // The language being read, opening the menu of the others.
      el.lang.textContent = LANGUAGES.find((l) => l.code === state.lang).name;
      el.lang.lang = state.lang;
      el.lang.title = t.language;
      el.lang.setAttribute('aria-haspopup', 'dialog');
    } else {
      el.lang.textContent = t.toggle;
      el.lang.lang = state.lang === 'ar' ? 'en' : 'ar';
      el.lang.title = t.toggleTitle;
    }
    el.home.setAttribute('aria-label', t.home);
    el.home.title = t.home;
    el.theme.setAttribute('aria-label', t.theme);
    el.theme.title = t.theme;
    for (const [btn, label] of [[el.fontDown, t.fontDown], [el.fontUp, t.fontUp], [el.prev, t.prev], [el.next, t.next]]) {
      btn.setAttribute('aria-label', label);
      btn.title = label;
    }
    el.counter.textContent = `${state.page} ${t.of} ${TOTAL}`;

    applyContentsChrome(t);

    el.prev.disabled = state.page <= 1;
    el.next.disabled = state.page >= TOTAL;
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // How many pages either side of the one being read are kept in the track. A
  // fast swipe can start before the last one has settled and the track been
  // rebuilt; with only one page each side it would hit the end and stop dead,
  // so keep enough that a run of quick swipes always has a page to land on
  // (showing its text, or a spinner while it loads).
  const AHEAD = 3;

  // The page being read sits in a track with the pages either side of it,
  // like the adhkar pages: the browser scrolls and snaps the track under the
  // finger, so a swipe is as smooth as it gets, and the neighbours are already
  // loaded when they slide in. When a swipe comes to rest on a neighbour, that
  // page becomes the current one and the track is rebuilt around it, unseen.
  const slides = new Map();
  let settleTimer = null;
  let settleFrame = null;
  let lastScrollLeft = null;

  const slideKey = (lang, page) => `${lang}/${page}`;
  const currentSlide = () => slides.get(slideKey(state.lang, state.page));

  // The note under each English page, with a link to the book's corrections
  // form (book.json "feedback") pre-filled with this page's address.
  // On a multilingual site, every translation has the note, in its own language.
  function makeNote(lang, page) {
    const t = LABELS[lang];
    const note = el.noteTemplate.content.cloneNode(true);
    const p = note.querySelector('.en-note');
    if (lang !== 'en') {
      p.lang = lang;
      p.dir = dirOf(lang);
      p.textContent = t.note;
    }
    const feedback = window.BOOK.feedback;
    if (feedback) {
      const form = new URL(feedback.form);
      form.searchParams.set('usp', 'pp_url');
      form.searchParams.set(feedback.urlField, `${location.origin}${location.pathname}#${lang}/${page}`);
      const link = document.createElement('a');
      link.href = form.href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = t.suggest;
      p.append(' ', link, '.');
    }
    return note;
  }

  function makeSlide(lang, page) {
    const node = document.createElement('div');
    node.className = 'slide loading'; // until fillSlide has put its page in
    const article = document.createElement('article');
    node.append(article);
    if (lang !== 'ar') node.append(makeNote(lang, page));
    return { key: slideKey(lang, page), lang, page, el: node, article, loaded: false, loading: null };
  }

  function showError(slide) {
    const t = LABELS[slide.lang];
    const msg = document.createElement('p');
    msg.className = 'error';
    msg.textContent = t.error;
    const retry = document.createElement('button');
    retry.className = 'btn';
    retry.textContent = t.retry;
    retry.addEventListener('click', () => fillSlide(slide));
    const wrap = document.createElement('div');
    wrap.className = 'error';
    wrap.append(msg, retry);
    slide.article.replaceChildren(wrap);
  }

  function fillSlide(slide) {
    if (slide.loaded) return Promise.resolve();
    if (slide.loading) return slide.loading;
    slide.el.classList.add('loading');
    slide.loading = fetchPage(slide.lang, slide.page)
      .then((source) => {
        slide.article.replaceChildren(...decorate(source.cloneNode(true)).childNodes);
        // A page this language lacks is the Arabic, set as Arabic, under a line saying so.
        if (source.hasAttribute('data-untranslated')) {
          slide.article.lang = 'ar';
          slide.article.dir = 'rtl';
          slide.article.classList.add('untranslated');
          const notice = document.createElement('p');
          notice.className = 'untranslated-note';
          notice.lang = slide.lang;
          notice.dir = dirOf(slide.lang);
          notice.textContent = LABELS[slide.lang].untranslated;
          slide.article.prepend(notice);
        }
        slide.loaded = true;
      })
      .catch(() => {
        // A neighbour that fails stays blank until it is the page being read.
        if (slide.page === state.page && slide.lang === state.lang) showError(slide);
      })
      .finally(() => {
        slide.loading = null;
        slide.el.classList.remove('loading');
      });
    return slide.loading;
  }

  // Rebuild the track around the current page: keep the slides still wanted,
  // make the missing ones, drop the rest, and put the track back on the current
  // one without the reader seeing it move.
  async function render({ keepScroll = false } = {}) {
    const { lang, page } = state;

    applyChrome();
    history.replaceState(null, '', `#${lang}/${page}`);
    Site.save({ lang, page });

    const scrollTop = keepScroll ? currentSlide()?.el.scrollTop ?? 0 : 0;
    const wanted = Array.from({ length: AHEAD * 2 + 1 }, (_, i) => page - AHEAD + i)
      .filter((p) => p >= 1 && p <= TOTAL)
      .map((p) => slides.get(slideKey(lang, p)) ?? makeSlide(lang, p));

    el.reader.style.scrollSnapType = 'none';
    for (const [key, slide] of slides) {
      if (!wanted.includes(slide)) {
        slide.el.remove();
        slides.delete(key);
      }
    }
    // Last to first, so that each slide goes in before one already there.
    wanted.toReversed().forEach((slide, i) => {
      const after = wanted[wanted.length - i];
      slides.set(slide.key, slide);
      if (!slide.el.isConnected) el.reader.insertBefore(slide.el, after?.el ?? null);
      slide.el.toggleAttribute('data-current', slide.page === page);
      slide.el.setAttribute('aria-hidden', slide.page === page ? 'false' : 'true');
    });

    const slide = currentSlide();
    slide.el.scrollIntoView({ behavior: 'instant', inline: 'start', block: 'nearest' });
    // A frame, or a turn of the loop where no frame comes: a tab in the
    // background gets no frames, and the track would be left free to scroll
    // with nothing to come to rest on.
    const snapBack = () => { el.reader.style.scrollSnapType = ''; };
    requestAnimationFrame(snapBack);
    setTimeout(snapBack);

    await fillSlide(slide);
    if (scrollTop) slide.el.scrollTop = scrollTop;
    // Nearest first, so the pages most likely to be swiped to arrive first.
    wanted
      .toSorted((a, b) => Math.abs(a.page - page) - Math.abs(b.page - page))
      .forEach((neighbour) => fillSlide(neighbour));
    preloadNeighbours(lang, page);
  }

  // Fetch likely next destinations while the connection is known to be
  // alive. Some networks silently drop idle connections, and the browser
  // then stalls ~10s before reconnecting, so a request made later (after
  // the reader has been reading a while) can be slow.
  function preloadNeighbours(lang, page) {
    const other = lang !== 'ar' ? 'ar' : (CODES.includes('en') ? 'en' : CODES[1]);
    const targets = [[lang, page + AHEAD + 1], [lang, page - AHEAD - 1], [other, page]];
    for (const [l, p] of targets) {
      if (p >= 1 && p <= TOTAL) fetchPage(l, p).catch(() => {});
    }
  }

  // Once the track is at rest on a slide that is not the current one, that
  // page is the one being read. This runs even with a finger on the screen: a
  // fast reader's next swipe often starts before the last one has settled, and
  // waiting for the finger to lift left that swipe nowhere to go. Rebuilding
  // keeps the same page under the finger, so it cannot be seen.
  function settle() {
    if (performance.now() - lastUserScroll > USER_SCROLL_MS) {
      // Nobody swiped: the track moved because its width changed (a pane or
      // window opening, a phone turning) while the page was being drawn. That
      // is not a page turn - put the current page back.
      alignCurrent();
      return;
    }
    const track = el.reader.getBoundingClientRect();
    const gap = (slide) => Math.abs(slide.el.getBoundingClientRect().left - track.left);
    const nearest = [...slides.values()].reduce((best, slide) => (gap(slide) < gap(best) ? slide : best));
    // A fiftieth of the page, which is far inside the half that would make
    // another slide the nearest one: a snap lands on whatever fraction of a
    // pixel the screen rounds to, and exactness here means waiting for ever.
    if (gap(nearest) > Math.max(4, track.width / 50)) {
      scheduleSettle();
    } else if (nearest.page !== state.page) {
      state = { ...state, page: nearest.page };
      render();
    }
  }

  /*
    A page is only ever adopted because the reader moved the track. When the
    reader has no width yet as the track is built (the tab or pane is still
    opening), putting the current page in view lands short, and settle() saw a
    neighbour at rest and adopted it - and again from there, so the reader
    drifted back a page or several by itself (45 -> 44, 20 -> 19 -> 15). So
    settle() only turns the page within a while of a touch, wheel, press or
    page turn; and when the track changes width, the current page is lined up
    again.
  */
  const USER_SCROLL_MS = 4000;
  let lastUserScroll = -Infinity;
  const markUserScroll = () => { lastUserScroll = performance.now(); };

  function alignCurrent() {
    const slide = currentSlide();
    if (!slide) return;
    el.reader.style.scrollSnapType = 'none';
    slide.el.scrollIntoView({ behavior: 'instant', inline: 'start', block: 'nearest' });
    const snapBack = () => { el.reader.style.scrollSnapType = ''; };
    requestAnimationFrame(snapBack);
    setTimeout(snapBack);
  }

  function scheduleSettle() {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 150);
  }

  /*
    Look as soon as the track stops moving, not only once it has been quiet for
    a while. A reader's next swipe usually begins before the one before it has
    finished, and every scroll event put the wait off again, so through a run
    of quick swipes the track was never rebuilt: the reader ran off the end of
    it and bounced there, with the page number and the dropdown left behind on
    the page the run started from, and no page ever new enough to show its
    spinner.

    At rest means the position held still from one frame to the next. Merely
    passing through a page's alignment is not rest: adopting a page mid-flight
    rebuilds the track under the momentum that is still running, and the swipe
    carries on into the page after it.
  */
  function settleSoon() {
    if (settleFrame !== null) return;

    settleFrame = requestAnimationFrame(() => {
      settleFrame = null;

      const at = el.reader.scrollLeft;

      if (at === lastScrollLeft) {
        settle();
      } else {
        lastScrollLeft = at;
        settleSoon();
      }
    });
  }

  function goTo(page) {
    page = clampPage(page);
    if (page === state.page) return;
    const neighbour = slides.get(slideKey(state.lang, page));
    markUserScroll();
    if (neighbour && Math.abs(page - state.page) === 1) {
      // The next page is already beside this one: slide to it. (Further pages
      // in the track jump instead, rather than gliding past the ones between.)
      neighbour.el.scrollIntoView({ behavior: reduceMotion.matches ? 'instant' : 'smooth', inline: 'start', block: 'nearest' });
      return;
    }
    state = { ...state, page };
    render();
  }

  function setLang(lang) {
    if (lang === state.lang) return;
    state = { ...state, lang };
    render({ keepScroll: true });
  }

  // ---- Contents: chapters and sections (book.js contents, from
  // contents.json), plus a box to go to a page by number. ----

  const CONTENTS = (window.BOOK.contents || []).map(([level, page, titles], i) => ({ level, page, titles, i }));
  const titleOf = (entry) => entry.titles[state.lang] ?? entry.titles.en ?? entry.titles.ar;

  // The entry the page is in: the last one starting on or before it.
  function entryFor(page, maxLevel = 3) {
    let found = null;
    for (const entry of CONTENTS) {
      if (entry.page > page) break;
      if (entry.level <= maxLevel) found = entry;
    }
    return found;
  }

  function applyContentsChrome(t) {
    // The button says where you are: the section (or chapter) you're in.
    const here = entryFor(state.page, 2);
    const title = here ? titleOf(here) : `${t.page} ${state.page}`;
    el.contentsLabel.textContent = title;
    el.contentsBtn.title = `${t.contents} — ${title}`;
    el.contentsBtn.setAttribute('aria-label', `${t.contents}: ${title}`);
    el.contentsTitle.textContent = t.contents;
    el.contentsClose.setAttribute('aria-label', t.close);
    el.contentsClose.title = t.close;
    el.pageJumpLabel.textContent = t.goToPage;
    el.pageInput.max = String(TOTAL);
    el.pageTotal.textContent = `${t.of} ${TOTAL}`;
    el.pageGo.textContent = t.go;
  }

  // The list: chapters, each with its sections folded away under a toggle,
  // built for the reader's language when the panel opens.
  function buildContents() {
    const t = LABELS[state.lang];
    const current = entryFor(state.page);
    const chapterOf = (entry) => {
      let chapter = null;
      for (const e of CONTENTS) {
        if (e.i > entry.i) break;
        if (e.level === 1) chapter = e;
      }
      return chapter;
    };
    const openChapter = current && chapterOf(current);
    el.contentsList.replaceChildren();
    let group = null;
    for (const entry of CONTENTS) {
      const li = document.createElement('li');
      li.className = `contents-entry level-${entry.level}`;
      const row = document.createElement('div');
      row.className = 'contents-row';
      const link = document.createElement('a');
      link.href = `#${state.lang}/${entry.page}`;
      link.className = 'contents-link';
      const title = document.createElement('span');
      title.textContent = titleOf(entry);
      const page = document.createElement('span');
      page.className = 'contents-page';
      page.textContent = entry.page;
      link.append(title, page);
      if (current && entry.i === current.i) link.setAttribute('aria-current', 'location');
      row.append(link);
      li.append(row);
      if (entry.level === 1) {
        group = document.createElement('ol');
        group.className = 'contents-sections';
        li.append(group);
        el.contentsList.append(li);
        group.hidden = entry !== openChapter;
        li.dataset.chapter = String(entry.i);
      } else if (group) {
        group.append(li);
      } else {
        el.contentsList.append(li);
      }
    }
    // A toggle for each chapter that has sections.
    for (const li of el.contentsList.querySelectorAll(':scope > li[data-chapter]')) {
      const sections = li.querySelector('.contents-sections');
      if (!sections.children.length) continue;
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'contents-toggle';
      toggle.setAttribute('aria-label', t.expand);
      toggle.setAttribute('aria-expanded', String(!sections.hidden));
      toggle.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
      toggle.addEventListener('click', () => {
        sections.hidden = !sections.hidden;
        toggle.setAttribute('aria-expanded', String(!sections.hidden));
      });
      li.querySelector('.contents-row').prepend(toggle);
    }
  }

  function openContents() {
    buildContents();
    el.pageInput.value = String(state.page);
    el.contents.showModal();
    const current = el.contentsList.querySelector('[aria-current]');
    if (current) current.scrollIntoView({ block: 'center' });
  }

  el.contentsBtn.addEventListener('click', openContents);
  el.contentsClose.addEventListener('click', () => el.contents.close());
  // A tap on the dimmed page around the panel closes it.
  el.contents.addEventListener('click', (e) => {
    if (e.target === el.contents) el.contents.close();
  });
  el.contentsList.addEventListener('click', (e) => {
    const link = e.target.closest('a.contents-link');
    if (!link) return;
    e.preventDefault();
    el.contents.close();
    goTo(link.getAttribute('href').split('/')[1]);
  });
  el.pageJump.addEventListener('submit', (e) => {
    e.preventDefault();
    el.contents.close();
    goTo(el.pageInput.value);
  });
  if (!CONTENTS.length) el.contentsList.hidden = true;

  // ---- Languages: on a multilingual site, a panel like the contents' listing every language. ----

  function openLanguages() {
    const t = LABELS[state.lang];
    let panel = document.getElementById('languages');
    if (!panel) {
      panel = document.createElement('dialog');
      panel.id = 'languages';
      panel.className = 'contents-panel languages-panel';
      panel.innerHTML = '<div class="contents-head"><h2 class="contents-title"></h2><button class="btn icon-btn languages-close" type="button"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><ol class="contents-list"></ol>';
      panel.addEventListener('click', (e) => {
        if (e.target === panel || e.target.closest('.languages-close')) panel.close();
        const link = e.target.closest('a[data-lang]');
        if (link) {
          e.preventDefault();
          panel.close();
          setLang(link.dataset.lang);
        }
      });
      document.body.append(panel);
    }
    panel.querySelector('.contents-title').textContent = t.language;
    panel.querySelector('.languages-close').setAttribute('aria-label', t.close);
    const list = panel.querySelector('.contents-list');
    list.replaceChildren(...LANGUAGES.map(({ code, name, dir }) => {
      const li = document.createElement('li');
      li.className = 'contents-entry level-1';
      const link = document.createElement('a');
      link.className = 'contents-link';
      link.href = `#${code}/${state.page}`;
      link.dataset.lang = code;
      link.lang = code;
      link.dir = dir;
      link.textContent = name;
      if (code === state.lang) link.setAttribute('aria-current', 'true');
      li.append(link);
      return li;
    }));
    panel.showModal();
  }

  // ---- Setup ----

  el.prev.addEventListener('click', () => goTo(state.page - 1));
  el.next.addEventListener('click', () => goTo(state.page + 1));
  el.lang.addEventListener('click', () => (MULTI ? openLanguages() : setLang(state.lang === 'ar' ? 'en' : 'ar')));
  Site.bindThemeToggle(el.theme);
  el.fontDown.addEventListener('click', () => changeFont(-FONT.step));
  el.fontUp.addEventListener('click', () => changeFont(FONT.step));
  applyFontScale();

  window.addEventListener('hashchange', () => {
    const next = parseHash();
    if (next && (next.lang !== state.lang || next.page !== state.page)) {
      state = next;
      render();
    }
  });

  // Arrow keys follow reading direction: in Arabic, left is forward.
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || el.contents.open) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const forwardKey = dirOf(state.lang) === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    goTo(state.page + (e.key === forwardKey ? 1 : -1));
  });

  // Swiping is the track scrolling. Wait for the scrolling to stop before
  // deciding where it came to rest.
  for (const type of ['touchstart', 'touchmove', 'wheel', 'pointerdown']) {
    el.reader.addEventListener(type, markUserScroll, { passive: true });
  }
  let trackWidth = el.reader.clientWidth;
  new ResizeObserver(() => {
    if (el.reader.clientWidth === trackWidth) return;
    trackWidth = el.reader.clientWidth;
    alignCurrent();
  }).observe(el.reader);
  el.reader.addEventListener('touchend', settleSoon, { passive: true });
  el.reader.addEventListener('touchcancel', settleSoon, { passive: true });
  el.reader.addEventListener('scroll', settleSoon, { passive: true });
  el.reader.addEventListener('scrollend', settle);

  render();
})();
