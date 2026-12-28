/* ==========================================================================
   lynkx — shared scripts (upgraded)
   - Text visibility safe (no GSAP dependency for content)
   - "Coming soon" pricing messaging
   - Clients page support
   - Panel chips show ALL videos with mobile-shot indicators
   - Contact form submits to FormAPI (no JS interception)
   ========================================================================== */
(function(){
  "use strict";

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var currentPage = document.body.getAttribute('data-page') || 'home';
  var BASE = '';

  /* ============================================================
     NAV CONFIG — Clients added
     ============================================================ */
  var NAV = [
    { href: BASE+'index.html',    page:'home',     label:'Home',              icon:'home' },
    { href: BASE+'videos.html',   page:'videos',   label:'Video previews',    icon:'play' },
    { href: BASE+'clients.html',  page:'clients',  label:'Clients',           icon:'user' },
    { href: BASE+'pricing.html',  page:'pricing',  label:'Bundles & Pricing', icon:'tag' },
    { href: BASE+'tools.html',    page:'tools',    label:'Free tools',        icon:'tool' },
    { href: BASE+'about.html',    page:'about',    label:'Studio',            icon:'user' },
    { href: BASE+'faq.html',      page:'faq',      label:'FAQ',               icon:'help' }
  ];

  var ICONS = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>',
    play: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></svg>',
    tag:  '<svg viewBox="0 0 24 24"><path d="M3 9l2-4h14l2 4-9 12z"/><path d="M3 9h18"/></svg>',
    tool: '<svg viewBox="0 0 24 24"><path d="M14 5a4 4 0 0 0-5.5 5.5L3 16v4h4l5.5-5.5A4 4 0 0 0 18 9l-2 2-2-2 2-2a4 4 0 0 0-2-2z"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8c-.6.4-1 .9-1 1.7v.5M12 17h.01"/></svg>'
  };

  /* ============================================================
     INJECT PANEL
     ============================================================ */
  function buildNav(){
    return NAV.map(function(item){
      var active = item.page === currentPage ? ' class="is-active"' : '';
      return '<a href="' + item.href + '"' + active + '>' + ICONS[item.icon] + item.label + '</a>';
    }).join('');
  }

  function buildPanel(){
    return [
      '<aside class="panel" id="panel">',
        '<div class="panel__head">',
          '<a class="brand" href="' + BASE + 'index.html">',
            '<span class="brand__row"><span class="brand__mark">L</span><span class="brand__name">lynkx</span></span>',
            '<span class="brand__tag">where links connect</span>',
          '</a>',
          '<button class="panel__close" id="panelClose" aria-label="Close menu">×</button>',
        '</div>',
        '<div class="panel__body" data-lenis-prevent>',
          '<span class="panel__label">Browse</span>',
          '<nav class="panel__nav" id="panelNav">' + buildNav() + '</nav>',
          '<span class="panel__label">All previews</span>',
          '<div class="chips" id="panelChips"></div>',
          '<a class="panel__promo" href="' + BASE + 'tools.html">',
            '<span class="panel__promo-tag">free</span>',
            '<h4>Free tools &amp; links</h4>',
            '<p>Every day tools we use to ship fast.</p>',
          '</a>',
        '</div>',
        '<div class="panel__foot">',
          '<a class="panel__cta" href="' + BASE + 'pricing.html">',
            '<span class="panel__cta-label">Pricing<span>Available soon · see previews</span></span>',
            '<span class="panel__cta-price">Soon</span>',
          '</a>',
          '<div class="panel__meta">',
            '<a href="' + BASE + 'faq.html">FAQ</a>',
            '<a href="' + BASE + 'contact.html">Contact</a>',
            '<a href="' + BASE + 'licence.html">Licence</a>',
            '<a href="' + BASE + 'privacy.html">Privacy</a>',
            '<a href="' + BASE + 'changelog.html">Changelog</a>',
          '</div>',
        '</div>',
      '</aside>'
    ].join('');
  }

  /* ============================================================
     INJECT FOOTER
     ============================================================ */
  function buildFooter(){
    return [
      '<footer class="foot">',
        '<div class="shell">',
          '<div class="foot__grid">',
            '<div>',
              '<span class="foot__brand"><span class="brand__mark">L</span><span class="brand__name">lynkx</span></span>',
              '<p class="foot__about">A small studio making distinctive website templates — hand-built, hand-tested, hand-documented. Where links connect.</p>',
            '</div>',
            '<div class="foot__col">',
              '<h4>Browse</h4>',
              '<ul>',
                '<li><a href="' + BASE + 'videos.html">Video previews</a></li>',
                '<li><a href="' + BASE + 'clients.html">Clients</a></li>',
                '<li><a href="' + BASE + 'pricing.html">Pricing</a></li>',
                '<li><a href="' + BASE + 'tools.html">Free tools</a></li>',
              '</ul>',
            '</div>',
            '<div class="foot__col">',
              '<h4>Info</h4>',
              '<ul>',
                '<li><a href="' + BASE + 'about.html">About</a></li>',
                '<li><a href="' + BASE + 'faq.html">FAQ</a></li>',
                '<li><a href="' + BASE + 'changelog.html">Changelog</a></li>',
              '</ul>',
            '</div>',
            '<div class="foot__col">',
              '<h4>Support</h4>',
              '<ul>',
                '<li><a href="' + BASE + 'contact.html">Contact</a></li>',
                '<li><a href="' + BASE + 'licence.html">Licence</a></li>',
                '<li><a href="' + BASE + 'privacy.html">Privacy</a></li>',
              '</ul>',
            '</div>',
          '</div>',
          '<div class="foot__base">',
            '<span>© <span class="js-year"></span> lynkx studio</span>',
            '<span>Where links connect</span>',
          '</div>',
        '</div>',
      '</footer>'
    ].join('');
  }

  /* ============================================================
     INJECT EVERYTHING
     ============================================================ */
  var body = document.body;
  body.insertAdjacentHTML('afterbegin', buildPanel());
  var mainEl = document.querySelector('main.main');
  if (mainEl) {
    mainEl.insertAdjacentHTML('afterend', buildFooter());
  } else {
    body.insertAdjacentHTML('beforeend', buildFooter());
  }

  document.querySelectorAll('.js-year').forEach(function(el){
    el.textContent = new Date().getFullYear();
  });

  /* ============================================================
     PANEL TOGGLE
     ============================================================ */
  var panel = document.getElementById('panel');
  var backdrop = document.getElementById('backdrop');
  var menuBtn = document.getElementById('menuBtn');
  var closeBtn = document.getElementById('panelClose');

  function openPanel(){
    if (!panel) return;
    panel.classList.add('open');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closePanel(){
    if (!panel) return;
    panel.classList.remove('open');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  if (menuBtn) menuBtn.addEventListener('click', openPanel);
  if (closeBtn) closeBtn.addEventListener('click', closePanel);
  if (backdrop) backdrop.addEventListener('click', closePanel);
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && panel && panel.classList.contains('open')) closePanel();
  });

  /* ============================================================
     PROGRESS
     ============================================================ */
  var bar = document.getElementById('progressBar');
  if (bar){
    var pending = false;
    function updateProgress(){
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
      pending = false;
    }
    window.addEventListener('scroll', function(){
      if (!pending){ pending = true; requestAnimationFrame(updateProgress); }
    }, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  /* ============================================================
     IMAGE FALLBACK
     ============================================================ */
  document.querySelectorAll('img').forEach(function(img){
    img.addEventListener('error', function(){
      this.style.display = 'none';
    }, { once: true });
  });

  /* ============================================================
     LENIS SMOOTH SCROLL
     ============================================================ */
  var lenis = null;
  if (!reduce && typeof Lenis !== 'undefined'){
    lenis = new Lenis({
      duration: 1.15,
      easing: function(t){ return Math.min(1, 1.001 - Math.pow(2, -10*t)); },
      smoothWheel: true,
      touchMultiplier: 1.5
    });
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined'){
      gsap.registerPlugin(ScrollTrigger);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function(time){ lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ============================================================
     TEXT VISIBILITY GUARD
     The `.display .line > span` elements are hidden by GSAP below.
     Only hide them if GSAP is actually available. Otherwise they
     stay visible by default.
     ============================================================ */
  var gsapReady = (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined');

  /* ============================================================
     VIDEO CARDS
     ============================================================ */
  var videos = window.LYNKX_VIDEOS || [];
  var expandedCard = null;

  function buildExpandPanel(item){
    var shots = item.mobileShots || [];
    var shotsHTML = '';

    if (shots.length){
      shotsHTML = '<div class="vcard__mobiles">';
      shots.forEach(function(shot, i){
        var src   = typeof shot === 'string' ? shot : shot.src;
        var label = typeof shot === 'string' ? ('Mobile · ' + (i + 1)) : (shot.label || ('Mobile · ' + (i + 1)));
        shotsHTML +=
          '<figure>' +
            '<img src="' + src + '" alt="Mobile view of ' + item.title + '">' +
            '<figcaption>' + label + '</figcaption>' +
          '</figure>';
      });
      shotsHTML += '</div>';
    }

    var priceLine = item.price
      ? '<span class="vcard__soon">Launch price · $' + item.price + ' — available soon</span>'
      : '';

    return [
      '<div class="vcard__expand">',
        shotsHTML,
        '<div class="vcard__actions">',
          '<button class="btn btn--solid" type="button" disabled>Not yet available</button>',
          priceLine,
          '<span class="vcard__actions-note">Preview muted · Esc to close</span>',
        '</div>',
      '</div>'
    ].join('');
  }

  function buildVideoCard(item){
    var card = document.createElement('article');
    card.className = 'vcard';
    card.dataset.id = item.id;
    card.dataset.cat = item.category || '';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    var posterHTML = item.poster
      ? '<img class="vcard__poster" src="' + item.poster + '" alt="">'
      : '';

    var priceHTML = item.price
      ? '<span class="vcard__price">$' + item.price + '</span>'
      : '';

    card.innerHTML = [
      '<button class="vcard__close" aria-label="Close preview">×</button>',
      '<div class="vcard__media">',
        '<video class="vcard__video" muted loop playsinline preload="none" src="' + item.src + '"></video>',
        posterHTML,
        '<span class="vcard__top">',
          item.badge ? '<span class="vcard__badge vcard__badge--new">' + item.badge + '</span>' : '',
          '<span class="vcard__badge">Preview</span>',
        '</span>',
        '<span class="vcard__play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>',
        item.duration ? '<span class="vcard__dur">' + item.duration + '</span>' : '',
      '</div>',
      '<div class="vcard__meta">',
        '<span class="vcard__cat">' + item.catLabel + '</span>',
        priceHTML,
      '</div>',
      '<h3 class="vcard__title">' + item.title + '</h3>',
      '<p class="vcard__desc">' + item.description + '</p>',
      '<div class="vcard__tags">',
        '<span class="tag">Video preview</span>',
        '<span class="tag">Single HTML</span>',
        item.price ? '<span class="tag tag--soon">Price soon</span>' : '',
      '</div>',
      buildExpandPanel(item)
    ].join('');

    var vid = card.querySelector('.vcard__video');

    card.addEventListener('mouseenter', function(){
      if (card.classList.contains('is-expanded')) return;
      if (window.matchMedia('(hover: hover)').matches && !reduce){
        vid.currentTime = 0;
        var p = vid.play();
        if (p && p.catch) p.catch(function(){});
      }
    });
    card.addEventListener('mouseleave', function(){
      if (card.classList.contains('is-expanded')) return;
      vid.pause();
    });

    card.addEventListener('click', function(e){
      if (e.target.closest('.vcard__close')){
        e.stopPropagation();
        collapseCard(card);
        return;
      }
      if (e.target.closest('a')) return;
      if (card.classList.contains('is-expanded')) return;
      expandCard(card, item);
    });

    card.addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        if (!card.classList.contains('is-expanded')) expandCard(card, item);
      }
    });

    return card;
  }

  function renderAll(){
    var homeGrid = document.getElementById('homePreviewGrid');
    var videoGrid = document.getElementById('videoGrid');

    videos.forEach(function(item){
      if (homeGrid) homeGrid.appendChild(buildVideoCard(item));
      if (videoGrid) videoGrid.appendChild(buildVideoCard(item));
    });

    var statCount = document.getElementById('statCount');
    if (statCount) statCount.textContent = String(videos.length).padStart(2, '0');

    var videoCountLabel = document.getElementById('videoCountLabel');
    if (videoCountLabel) videoCountLabel.textContent =
      String(videos.length).padStart(2, '0') + ' templates';

    var filterCount = document.getElementById('filterCount');
    if (filterCount) filterCount.textContent =
      String(videos.length).padStart(2, '0') + ' templates';

    /* Panel chips — ALL videos, with mobile-shot indicator */
    var chipHost = document.getElementById('panelChips');
    if (chipHost){
      videos.forEach(function(item){
        var a = document.createElement('a');
        a.className = 'chip';
        a.href = 'javascript:void(0)';
        var thumb = item.poster || (item.mobileShots && item.mobileShots[0]
          ? (typeof item.mobileShots[0] === 'string' ? item.mobileShots[0] : item.mobileShots[0].src)
          : '');
        var thumbHTML = thumb ? '<img src="' + thumb + '" alt="">' : '';
        var shotCount = (item.mobileShots || []).length;
        var shotTag = shotCount ? '<span class="chip__shots">' + shotCount + ' 📱</span>' : '';
        var priceTag = item.price ? '$<b>' + item.price + '</b>' : 'soon';
        a.innerHTML = [
          '<span class="chip__thumb">' + thumbHTML + '</span>',
          '<span class="chip__name">' + item.title + shotTag + '</span>',
          '<span class="chip__price">' + priceTag + '</span>'
        ].join('');
        a.addEventListener('click', function(e){
          e.preventDefault();
          closePanel();
          setTimeout(function(){
            var cards = document.querySelectorAll('.vcard');
            var target = null;
            cards.forEach(function(c){
              if (c.dataset.id === item.id && c.style.display !== 'none') target = c;
            });
            if (target) expandCard(target, item);
          }, 200);
        });
        chipHost.appendChild(a);
      });
    }
  }
  renderAll();

  /* ============================================================
     FILTERS
     ============================================================ */
  var filterBar = document.getElementById('filterBar');
  var videoGrid = document.getElementById('videoGrid');
  if (filterBar && videoGrid){
    filterBar.addEventListener('click', function(e){
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      var filter = btn.getAttribute('data-filter');
      filterBar.querySelectorAll('.filter-btn').forEach(function(b){
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      if (expandedCard) collapseCard(expandedCard);
      var visible = 0;
      videoGrid.querySelectorAll('.vcard').forEach(function(card){
        var cats = ' ' + (card.getAttribute('data-cat') || '') + ' ';
        var show = filter === 'all' || cats.indexOf(' ' + filter + ' ') !== -1;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      var countEl = document.getElementById('filterCount');
      if (countEl) countEl.textContent = String(visible).padStart(2,'0') + ' ' +
        (visible === 1 ? 'template' : 'templates');
    });
  }

  /* ============================================================
     INLINE EXPANDER
     ============================================================ */
  function expandCard(card, item){
    if (expandedCard && expandedCard !== card) collapseCard(expandedCard);
    if (card.classList.contains('is-expanded')) return;

    var vid = card.querySelector('.vcard__video');
    if (vid){
      vid.currentTime = 0;
      vid.muted = true;
      var p = vid.play();
      if (p && p.catch) p.catch(function(){});
    }

    card.classList.add('is-expanded');
    expandedCard = card;

    setTimeout(function(){
      if (lenis){
        lenis.scrollTo(card, { offset: -40, duration: 1.2 });
      } else {
        card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    }, 120);
  }

  function collapseCard(card){
    card.classList.remove('is-expanded');
    var vid = card.querySelector('.vcard__video');
    if (vid) vid.pause();
    if (expandedCard === card) expandedCard = null;
  }

  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && expandedCard){
      var wasExpanded = expandedCard;
      collapseCard(wasExpanded);
      if (lenis){
        lenis.scrollTo(wasExpanded, { offset: -100, duration: 0.9 });
      } else {
        wasExpanded.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }
    }
  });

  /* ============================================================
     CLIENTS PAGE
     ============================================================ */
  var clients = window.LYNKX_CLIENTS || [];
  var clientsGrid = document.getElementById('clientsGrid');
  var clientsEmpty = document.getElementById('clientsEmpty');

  if (clientsGrid){
    if (clients.length === 0 && clientsEmpty){
      clientsEmpty.style.display = '';
    } else if (clients.length > 0){
      if (clientsEmpty) clientsEmpty.style.display = 'none';
      clients.forEach(function(client){
        var article = document.createElement('article');
        article.className = 'client-card';
        var shotHTML = client.screenshot
          ? '<div class="client-card__shot"><img src="' + client.screenshot + '" alt="' + client.name + ' website screenshot" loading="lazy"></div>'
          : '';
        var quoteHTML = client.testimonial
          ? '<blockquote class="client-card__quote">' + client.testimonial + '</blockquote>'
          : '';
        var linkHTML = client.url
          ? '<a class="link-arrow link-arrow--accent" href="' + client.url + '" target="_blank" rel="noopener">Visit site →</a>'
          : '';
        article.innerHTML = [
          shotHTML,
          '<div class="client-card__body">',
            '<span class="client-card__name">' + client.name + '</span>',
            client.role ? '<span class="client-card__role">' + client.role + '</span>' : '',
            quoteHTML,
            linkHTML,
          '</div>'
        ].join('');
        clientsGrid.appendChild(article);
      });
    }
  }

  /* ============================================================
     GSAP ANIMATIONS — only if GSAP loaded
     ============================================================ */
  if (!gsapReady || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  // Hide display lines now that we know GSAP is present
  document.querySelectorAll('.display .line > span').forEach(function(span){
    gsap.set(span, { yPercent: 110 });
  });

  document.querySelectorAll('.display').forEach(function(el){
    var spans = el.querySelectorAll('.line > span');
    if (!spans.length) return;
    gsap.to(spans, {
      yPercent: 0, duration: 1.05, stagger: 0.09, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 92%' }
    });
  });

  gsap.utils.toArray('.vcard, .step, .tool, .pcard, .tl__item, .faq details, .jrow, .client-card').forEach(function(el){
    gsap.from(el, {
      y: 32, opacity: 0, duration: .95, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 92%' }
    });
  });

  gsap.utils.toArray('.vcard__media, .feat__media').forEach(function(el){
    gsap.fromTo(el,
      { clipPath: 'inset(100% 0 0 0)' },
      { clipPath: 'inset(0% 0 0 0)', duration: 1.15, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%' } }
    );
  });

  document.querySelectorAll('.step__icon .draw').forEach(function(path){
    try {
      var len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut',
        scrollTrigger: { trigger: path.closest('.step'), start: 'top 88%' }
      });
    } catch(e){}
  });

  var heroTl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
  var heroStatus = document.querySelector('.hero__status');
  if (heroStatus) heroTl.from(heroStatus, { y: -12, opacity: 0, duration: .8 }, 0);
  var heroBtns = document.querySelectorAll('.hero__cta .btn');
  if (heroBtns.length) heroTl.from(heroBtns, { y: 16, opacity: 0, duration: .8, stagger: 0.08 }, 0.4);
  var heroStats = document.querySelectorAll('.hero__stats .hero__stat');
  if (heroStats.length) heroTl.from(heroStats, { y: 20, opacity: 0, duration: .9, stagger: 0.08 }, 0.55);
  var heroHand = document.querySelector('.hero__hand');
  if (heroHand) heroTl.from(heroHand, { opacity: 0, rotate: -12, y: -8, duration: 1 }, 0.7);

  window.addEventListener('load', function(){ ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready){
    document.fonts.ready.then(function(){ ScrollTrigger.refresh(); });
  }
})();
