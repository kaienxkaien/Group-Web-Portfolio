
const memberPanel = document.getElementById('member-panel');
const showPanelBtn = document.getElementById('show-panel-btn');
const landingHeading = document.getElementById('landing-heading');
const panelControls = document.getElementById('panel-controls');
const portfolioPanel = document.getElementById('portfolio-panel');
const shadowHost = document.getElementById('shadow-host');
const frame = document.getElementById('portfolio-frame');

// Each member's portfolio lives in its own folder.
const PORTFOLIOS = {
  niegas:  { name: 'James Justhin Niegas',        path: 'portfolios/niegas/index.html' },
  olivar:  { name: 'Christopher Denmark Olivar',  path: 'portfolios/olivar/index.html' },
  reyes:   { name: 'Jhaycee Reyes',               path: 'portfolios/reyes/index.html' },
  tabiano: { name: 'Ronnie Jr. Tabiano',          path: 'portfolios/tabiano/index.html' },
  vidal:   { name: 'Adrian Myles Vidal',          path: 'portfolios/vidal/index.html' },
  wapili:  { name: 'Isaac Manuel Wapili',         path: 'portfolios/wapili/index.html' },
  cagas:   { name: 'Joshua James Cagas',          path: 'portfolios/cagas/index.html' }
};
const memberButtons = document.querySelectorAll('#member-list .member-btn');

const PANEL_THEMES = {
  default: {
    bg: 'rgba(8, 10, 16, 0.64)', surface: 'rgba(20, 24, 36, 0.60)', hover: 'rgba(30, 36, 54, 0.80)',
    text: '#F3F4F6', muted: '#9CA3AF', border: 'rgba(255, 255, 255, 0.14)',
    accent: '#818CF8', accentText: '#080A10'
  },
  niegas: {
    bg: 'rgba(3, 7, 18, 0.64)', surface: 'rgba(11, 18, 32, 0.60)', hover: 'rgba(17, 24, 39, 0.82)',
    text: '#F3F4F6', muted: '#9CA3AF', border: 'rgba(255, 255, 255, 0.14)',
    accent: '#14B8A6', accentText: '#030712'
  },
  olivar: {
    bg: 'rgba(26, 26, 26, 0.64)', surface: 'rgba(37, 37, 37, 0.60)', hover: 'rgba(46, 46, 46, 0.82)',
    text: '#F3F4F6', muted: '#9CA3AF', border: 'rgba(255, 255, 255, 0.14)',
    accent: '#A78BFA', accentText: '#1A1A1A'
  },
  reyes: {
    bg: 'rgba(21, 18, 27, 0.66)', surface: 'rgba(34, 30, 40, 0.60)', hover: 'rgba(44, 40, 51, 0.82)',
    text: '#E8E0EE', muted: '#CCC3D7', border: 'rgba(211, 187, 255, 0.18)',
    accent: '#D3BBFF', accentText: '#3F008D'
  },
  tabiano: {
    bg: 'rgba(15, 20, 24, 0.66)', surface: 'rgba(27, 32, 36, 0.60)', hover: 'rgba(37, 43, 47, 0.82)',
    text: '#DEE3E8', muted: '#BDC8D1', border: 'rgba(129, 207, 255, 0.18)',
    accent: '#81CFFF', accentText: '#00344B'
  },
  vidal: {
    bg: 'rgba(20, 37, 74, 0.66)', surface: 'rgba(27, 49, 97, 0.58)', hover: 'rgba(35, 61, 117, 0.80)',
    text: '#FFFFFF', muted: '#CBD5E1', border: 'rgba(56, 189, 248, 0.22)',
    accent: '#38BDF8', accentText: '#0C1933'
  },
  wapili: {
    bg: 'rgba(15, 15, 18, 0.66)', surface: 'rgba(26, 26, 36, 0.60)', hover: 'rgba(34, 34, 48, 0.82)',
    text: '#F0EDE6', muted: '#A09D96', border: 'rgba(232, 201, 138, 0.20)',
    accent: '#E8C98A', accentText: '#0F0F12'
  },
  cagas: {
    bg: 'rgba(17, 16, 28, 0.66)', surface: 'rgba(28, 26, 46, 0.60)', hover: 'rgba(40, 37, 68, 0.82)',
    text: '#F3F2FF', muted: '#B5B2D6', border: 'rgba(129, 120, 255, 0.22)',
    accent: '#7C71F5', accentText: '#FFFFFF'
  }
};

function applyPanelTheme(slug) {
  const t = PANEL_THEMES[slug] || PANEL_THEMES.default;
  [memberPanel, showPanelBtn].forEach((el) => {
    if (!el) return;
    el.style.setProperty('--panel-bg', t.bg);
    el.style.setProperty('--panel-surface', t.surface);
    el.style.setProperty('--panel-surface-hover', t.hover);
    el.style.setProperty('--panel-text', t.text);
    el.style.setProperty('--panel-muted', t.muted);
    el.style.setProperty('--panel-border', t.border);
    el.style.setProperty('--panel-accent', t.accent);
    el.style.setProperty('--panel-accent-text', t.accentText);
  });

  memberButtons.forEach((btn) => {
    if (btn.dataset.slug === slug) {
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}


const warpOverlay = document.getElementById('warp-transition');
function triggerWarp() {
  if (!warpOverlay) return;
  warpOverlay.classList.add('is-active');
  setTimeout(() => {
    warpOverlay.classList.remove('is-active');
  }, 220);
}

const panelTabIcon = document.getElementById('panel-tab-icon');

function toggleSidePanel(hide) {
  const shouldHide = typeof hide === 'boolean'
    ? hide
    : document.body.getAttribute('data-panel-hidden') !== 'true';
  if (shouldHide) {
    document.body.setAttribute('data-panel-hidden', 'true');
  } else {
    document.body.removeAttribute('data-panel-hidden');
  }
  if (showPanelBtn) {
    showPanelBtn.setAttribute('aria-expanded', shouldHide ? 'false' : 'true');
    showPanelBtn.title = shouldHide ? 'Show side panel' : 'Hide side panel';
  }
  if (panelTabIcon) {
    panelTabIcon.textContent = shouldHide ? 'chevron_right' : 'chevron_left';
  }
}

function animateBlocksIntoSlots(firstRects, isEnteringSplit) {
  memberButtons.forEach((btn, i) => {
    const first = firstRects[i];
    const last = btn.getBoundingClientRect();
    if (!first || !last || !last.width || !last.height) return;

    const dx = first.left - last.left;
    const dy = first.top - last.top;
    const sx = first.width / last.width;
    const sy = first.height / last.height;

    btn.classList.remove('is-docked');
    const delay = isEnteringSplit ? i * 75 : (memberButtons.length - 1 - i) * 58;

    btn.style.transformOrigin = 'top left';
    const anim = btn.animate(
      [
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
          boxShadow: '0 18px 38px -10px rgba(0, 0, 0, 0.85)',
          opacity: 0.92
        },
        {
          offset: 0.28,
          transform: `translate3d(${dx * 0.72}px, ${dy * 0.72 - 14}px, 0) scale(${sx * 1.035}, ${sy * 1.035})`,
          boxShadow: '0 26px 48px -12px rgba(0, 0, 0, 0.92)',
          opacity: 1
        },
        {
          transform: 'translate3d(0, 0, 0) scale(1, 1)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 8px 24px -12px rgba(0, 0, 0, 0.6)',
          opacity: 1
        }
      ],
      {
        duration: 920,
        delay,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'both'
      }
    );

    anim.onfinish = () => {
      btn.style.transformOrigin = '';
      anim.cancel();
      btn.classList.add('is-docked');
      setTimeout(() => btn.classList.remove('is-docked'), 660);
    };
  });
}

function enterSplitMode(slug) {
  const wasCenter = document.body.getAttribute('data-mode') !== 'split';
  const firstRects = wasCenter
    ? Array.from(memberButtons).map((btn) => btn.getBoundingClientRect())
    : [];

  if (wasCenter) triggerWarp();
  document.body.setAttribute('data-mode', 'split');
  if (showPanelBtn) showPanelBtn.hidden = false;
  if (wasCenter) toggleSidePanel(false);
  landingHeading.hidden = true;
  panelControls.hidden = false;
  portfolioPanel.hidden = false;
  applyPanelTheme(slug);
  portfolioPanel.scrollTo({ top: 0, behavior: 'instant' });
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (wasCenter) {
    animateBlocksIntoSlots(firstRects, true);

    panelControls.style.transition = 'none';
    panelControls.style.opacity = '0';
    panelControls.style.transform = 'translateX(-20px)';

    portfolioPanel.classList.add('opacity-0');
    void memberPanel.offsetWidth;

    panelControls.style.transition = 'opacity 680ms cubic-bezier(0.16, 1, 0.3, 1) 260ms, transform 680ms cubic-bezier(0.16, 1, 0.3, 1) 260ms';
    panelControls.style.opacity = '1';
    panelControls.style.transform = 'translateX(0)';

    portfolioPanel.classList.remove('opacity-0');

    setTimeout(() => {
      panelControls.style.transition = '';
      panelControls.style.opacity = '';
      panelControls.style.transform = '';
    }, 1050);
  } else {
    portfolioPanel.classList.remove('opacity-0');
  }
}

const blockLoader = document.getElementById('block-loader');
const blockLoaderName = document.getElementById('block-loader-name');
let loaderHideTimer = null;
let loaderMountTimer = null;

function showBlockLoader(slug, label) {
  if (!blockLoader) return;
  clearTimeout(loaderHideTimer);
  clearTimeout(loaderMountTimer);
  const t = PANEL_THEMES[slug] || PANEL_THEMES.default;
  blockLoader.style.setProperty('--loader-accent', t.accent);
  if (blockLoaderName) {
    blockLoaderName.textContent = label ? `Loading ${label}` : 'Loading Portfolio';
  }
  blockLoader.hidden = false;
  void blockLoader.offsetWidth;
  blockLoader.classList.add('is-visible');
}

function hideBlockLoader(immediate) {
  if (!blockLoader) return;
  clearTimeout(loaderHideTimer);
  blockLoader.classList.remove('is-visible');
  if (immediate) {
    clearTimeout(loaderMountTimer);
    blockLoader.hidden = true;
  } else {
    loaderHideTimer = setTimeout(() => {
      blockLoader.hidden = true;
    }, 360);
  }
}

function unloadFrame() {
  frame.onload = null;
  frame.src = 'about:blank';
}

function openPortfolio(slug) {
  const entry = PORTFOLIOS[slug];
  if (!entry) return;

  const isAlreadySplit = document.body.getAttribute('data-mode') === 'split';
  showBlockLoader(slug, entry.name);

  const mountContent = () => {
    shadowHost.hidden = false;
    enterSplitMode(slug);

    // Hide the loader once the member's page has actually loaded (with a safety timeout).
    const minVisible = new Promise((r) => setTimeout(r, isAlreadySplit ? 440 : 680));
    const loaded = new Promise((r) => {
      frame.onload = r;
      setTimeout(r, 6000);
    });
    frame.src = entry.path;
    Promise.all([minVisible, loaded]).then(() => {
      shadowHost.classList.remove('is-switching');
      hideBlockLoader(false);
      try {
        // Same-origin (http/https): let Escape inside the portfolio return to the hub.
        frame.contentWindow.addEventListener('keydown', onHubKeydown);
      } catch (_) { /* file:// is treated as cross-origin; Back button still works */ }
    });
  };

  if (isAlreadySplit) {
    shadowHost.classList.add('is-switching');
    loaderMountTimer = setTimeout(mountContent, 240);
  } else {
    shadowHost.classList.remove('is-switching');
    mountContent();
  }
  history.replaceState(null, '', '#' + slug);
}

function closePortfolio() {
  hideBlockLoader(true);
  const firstRects = Array.from(memberButtons).map((btn) => btn.getBoundingClientRect());
  triggerWarp();
  toggleSidePanel(false);
  if (showPanelBtn) showPanelBtn.hidden = true;
  portfolioPanel.classList.add('opacity-0');
  history.replaceState(null, '', location.pathname + location.search);
  setTimeout(() => {
    portfolioPanel.hidden = true;
    shadowHost.hidden = true;
    unloadFrame();   // also stops any audio the portfolio was playing
    panelControls.hidden = true;
    landingHeading.hidden = false;
    document.body.setAttribute('data-mode', 'center');
    applyPanelTheme('default');
    animateBlocksIntoSlots(firstRects, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 360);
}

memberButtons.forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    btn.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

function onHubKeydown(e) {
  if (e.key === 'Escape' && document.body.getAttribute('data-mode') === 'split') {
    closePortfolio();
  }
}
document.addEventListener('keydown', onHubKeydown);

// Deep link: index.html#wapili opens that portfolio directly.
(function openFromHash() {
  const slug = location.hash.slice(1);
  if (PORTFOLIOS[slug]) openPortfolio(slug);
})();

/* Animated Deep Space Starfield, (Center Mode) */
(function initStarfield() {
  const canvas = document.getElementById('starfield-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  const stars = [];
  const STAR_COUNT = 160;
  let shootingStar = null;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedStars() {
    stars.length = 0;
    const tints = ['255,255,255', '199,210,254', '165,243,252', '221,214,254'];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.35,
        baseAlpha: Math.random() * 0.65 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.025 + 0.008,
        driftX: (Math.random() - 0.5) * 0.08,
        driftY: -Math.random() * 0.12 - 0.03,
        tint: tints[i % tints.length]
      });
    }
  }

  resize();
  seedStars();
  window.addEventListener('resize', () => { resize(); seedStars(); });

  function draw() {
    if (document.body.getAttribute('data-mode') === 'center') {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.speed;
        s.x += s.driftX;
        s.y += s.driftY;
        if (s.y < -4) s.y = h + 4;
        if (s.x < -4) s.x = w + 4;
        if (s.x > w + 4) s.x = -4;
        const alpha = s.baseAlpha * (0.65 + 0.35 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!shootingStar && Math.random() < 0.007) {
        shootingStar = {
          x: Math.random() * w * 0.8,
          y: Math.random() * h * 0.4,
          vx: 9 + Math.random() * 5,
          vy: 4 + Math.random() * 3,
          life: 0,
          maxLife: 34
        };
      }
      if (shootingStar) {
        const st = shootingStar;
        const progress = st.life / st.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.85;
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 5, st.y - st.vy * 5);
        grad.addColorStop(0, `rgba(224, 231, 255, ${alpha})`);
        grad.addColorStop(1, 'rgba(129, 140, 248, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 5, st.y - st.vy * 5);
        ctx.stroke();
        st.x += st.vx;
        st.y += st.vy;
        st.life++;
        if (st.life >= st.maxLife) shootingStar = null;
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
