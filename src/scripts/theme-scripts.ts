/**
 * Thrico Home & Footer Core Scripts
 * - Feature column touch & integration marquee infinite scrolling (UnifiedPlatform & SecurityScale)
 * - UnifiedPlatform bleed scroll animation (--home-brain-bleed)
 * - Lucide icons initializer
 * - Domain name interactive typewriter micro-animation (SecurityScale)
 * - Footer CTA banner avatar orbit animation (Footer)
 * - Thrive home flow tab rotator fallback (FlowTabs)
 */

let featureTouchListenerBound = false;
let bleedScrollHandler = null;
let domainIntervalId = null;
let avatarOrbitAnimId = null;

// -------------------------------------------------------------
// 1. FEATURE COLUMN TOUCH & INTEGRATION MARQUEE
// -------------------------------------------------------------
export function initFeatureMarquee() {
  document.querySelectorAll<HTMLElement>('.integ-track').forEach((track) => {
    if (track.dataset.duplicated) return;
    track.dataset.duplicated = 'true';
    const tiles = Array.from(track.children);
    tiles.forEach((tile) => {
      track.appendChild(tile.cloneNode(true));
    });
  });

  const featureCols = document.querySelectorAll<HTMLElement>('.feature-col');
  featureCols.forEach((col) => {
    if (col.dataset.touchBound) return;
    col.dataset.touchBound = 'true';
    col.addEventListener(
      'touchstart',
      () => {
        featureCols.forEach((c) => {
          if (c !== col) c.classList.remove('is-active');
        });
        col.classList.toggle('is-active');
      },
      { passive: true }
    );
  });

  if (!featureTouchListenerBound) {
    featureTouchListenerBound = true;
    document.addEventListener(
      'touchstart',
      (e) => {
        if (!(e.target as HTMLElement | null)?.closest('.feature-col')) {
          document.querySelectorAll('.feature-col').forEach((col) => {
            col.classList.remove('is-active');
          });
        }
      },
      { passive: true }
    );
  }
}

// -------------------------------------------------------------
// 2. UNIFIED PLATFORM BLEED SCROLL ANIMATION
// -------------------------------------------------------------
export function initEnterpriseBleed() {
  const bleedSections = document.querySelectorAll<HTMLElement>('.ai-feature-wrapper');
  if (bleedSections.length === 0) return;

  bleedSections.forEach((section) => {
    section.style.setProperty('--home-brain-bleed', '0');
  });

  const updateBleed = () => {
    const h = window.innerHeight;
    const start = h * 0.9;
    const end = h * 0.1;

    document.querySelectorAll<HTMLElement>('.ai-feature-wrapper').forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= start && rect.top >= end) {
        const progress = (start - rect.top) / (start - end);
        section.style.setProperty('--home-brain-bleed', progress.toFixed(3));
      } else if (rect.top > start) {
        section.style.setProperty('--home-brain-bleed', '0');
      } else {
        section.style.setProperty('--home-brain-bleed', '1');
      }
    });
  };

  if (bleedScrollHandler) {
    window.removeEventListener('scroll', bleedScrollHandler);
  }
  bleedScrollHandler = updateBleed;
  updateBleed();
  window.addEventListener('scroll', bleedScrollHandler, { passive: true });
}

// -------------------------------------------------------------
// 3. LUCIDE ICONS INITIALIZER
// -------------------------------------------------------------
export function initIcons() {
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    lucide.createIcons();
  }
}

// -------------------------------------------------------------
// 4. DOMAIN TYPEWRITER ANIMATION (SecurityScale)
// -------------------------------------------------------------
export function initDomainTypewriter() {
  const domainCard = document.getElementById('card-domain');
  const domainText = document.getElementById('c3-domain-text');
  const domainCursor = document.getElementById('c3-cursor');
  const checkBadge = document.getElementById('c3-check-badge');

  if (!domainCard || !domainText || !checkBadge) return;

  const fullDomain = 'yourdomain.com';
  let typeTimer = null;
  let isTyping = false;

  function startTypewriter() {
    if (typeTimer) clearInterval(typeTimer);
    isTyping = true;

    domainText.textContent = '';
    if (domainCursor) domainCursor.classList.add('active');
    checkBadge.style.transform = 'scale(0)';
    checkBadge.style.opacity = '0';
    checkBadge.classList.remove('pop-active');

    let index = 0;
    typeTimer = setInterval(() => {
      if (index < fullDomain.length) {
        domainText.textContent += fullDomain[index];
        index++;
      } else {
        clearInterval(typeTimer);
        typeTimer = null;
        isTyping = false;
        if (domainCursor) domainCursor.classList.remove('active');
        checkBadge.classList.add('pop-active');
      }
    }, 60);
  }

  domainCard.onmouseenter = () => {
    startTypewriter();
  };

  if (domainIntervalId) {
    clearInterval(domainIntervalId);
    domainIntervalId = null;
  }

  if (window.matchMedia('(max-width: 768px)').matches) {
    startTypewriter();
    domainIntervalId = setInterval(() => {
      if (!isTyping) {
        startTypewriter();
      }
    }, 4500);
  }
}

// -------------------------------------------------------------
// 5. CTA BANNER AVATAR ORBIT ANIMATION (Footer)
// -------------------------------------------------------------
export function initAvatarOrbitAnimation() {
  if (avatarOrbitAnimId) {
    cancelAnimationFrame(avatarOrbitAnimId);
    avatarOrbitAnimId = null;
  }

  const leftTrack1Nodes = [
    { id: 'left-avatar-0', angle: (30 * Math.PI) / 180 },
    { id: 'left-avatar-1', angle: 0 },
    { id: 'left-avatar-2', angle: (-30 * Math.PI) / 180 },
  ];

  const leftTrack2Nodes = [
    { id: 'left-avatar-3', angle: (-45 * Math.PI) / 180 },
    { id: 'left-avatar-4', angle: (-15 * Math.PI) / 180 },
    { id: 'left-avatar-5', angle: (15 * Math.PI) / 180 },
    { id: 'left-avatar-6', angle: (45 * Math.PI) / 180 },
  ];

  const leftOrbit1 = {
    cx: -115.0,
    cy: 227.0,
    r: 378.9,
    startAngle: (45 * Math.PI) / 180,
    endAngle: (-45 * Math.PI) / 180,
    speed: (0.068 * Math.PI) / 180,
    direction: -1,
  };

  const leftOrbit2 = {
    cx: -170.0,
    cy: 227.0,
    r: 310.0,
    startAngle: (-60 * Math.PI) / 180,
    endAngle: (60 * Math.PI) / 180,
    speed: (0.074 * Math.PI) / 180,
    direction: +1,
  };

  const track1Nodes = [
    { id: 'avatar-0', angle: (150 * Math.PI) / 180 },
    { id: 'avatar-1', angle: (180 * Math.PI) / 180 },
    { id: 'avatar-2', angle: (210 * Math.PI) / 180 },
  ];

  const track2Nodes = [
    { id: 'avatar-3', angle: (225 * Math.PI) / 180 },
    { id: 'avatar-4', angle: (195 * Math.PI) / 180 },
    { id: 'avatar-5', angle: (165 * Math.PI) / 180 },
    { id: 'avatar-6', angle: (135 * Math.PI) / 180 },
  ];

  const orbit1 = {
    cx: 1395.0,
    cy: 227.0,
    r: 378.9,
    startAngle: (135 * Math.PI) / 180,
    endAngle: (225 * Math.PI) / 180,
    speed: (0.068 * Math.PI) / 180,
    direction: +1,
  };

  const orbit2 = {
    cx: 1450.0,
    cy: 227.0,
    r: 310.0,
    startAngle: (240 * Math.PI) / 180,
    endAngle: (120 * Math.PI) / 180,
    speed: (0.074 * Math.PI) / 180,
    direction: -1,
  };

  const mobTrack1Nodes = [
    { id: 'mob-avatar-0', angle: (224.0 * Math.PI) / 180 },
    { id: 'mob-avatar-1', angle: (255.33 * Math.PI) / 180 },
    { id: 'mob-avatar-2', angle: (286.67 * Math.PI) / 180 },
  ];

  const mobTrack2Nodes = [
    { id: 'mob-avatar-6', angle: (337.0 * Math.PI) / 180 },
    { id: 'mob-avatar-5', angle: (304.75 * Math.PI) / 180 },
    { id: 'mob-avatar-4', angle: (272.5 * Math.PI) / 180 },
    { id: 'mob-avatar-3', angle: (240.25 * Math.PI) / 180 },
  ];

  const mobOrbit1 = {
    cx: 190,
    cy: 572,
    r: 322,
    startAngle: (224.0 * Math.PI) / 180,
    endAngle: (318.0 * Math.PI) / 180,
    speed: (0.068 * Math.PI) / 180,
    direction: +1,
  };

  const mobOrbit2 = {
    cx: 190,
    cy: 658,
    r: 261,
    startAngle: (337.0 * Math.PI) / 180,
    endAngle: (208.0 * Math.PI) / 180,
    speed: (0.075 * Math.PI) / 180,
    direction: -1,
  };

  const allAvatarItems = [];

  function registerNodes(nodes, orbit) {
    nodes.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) {
        allAvatarItems.push({ el, orbit, angle: item.angle });
      }
    });
  }

  registerNodes(leftTrack1Nodes, leftOrbit1);
  registerNodes(leftTrack2Nodes, leftOrbit2);
  registerNodes(track1Nodes, orbit1);
  registerNodes(track2Nodes, orbit2);
  registerNodes(mobTrack1Nodes, mobOrbit1);
  registerNodes(mobTrack2Nodes, mobOrbit2);

  if (allAvatarItems.length === 0) return;

  let isPaused = false;
  allAvatarItems.forEach((item) => {
    item.el.onmouseenter = () => {
      isPaused = true;
    };
    item.el.onmouseleave = () => {
      isPaused = false;
    };
    item.el.addEventListener('touchstart', () => {
      isPaused = true;
    }, { passive: true });
    item.el.addEventListener('touchend', () => {
      isPaused = false;
    }, { passive: true });
  });

  let lastTime = performance.now();

  function animate(time) {
    const dt = Math.min((time - lastTime) / 16.667, 3);
    lastTime = time;

    if (!isPaused) {
      allAvatarItems.forEach((item) => {
        const orb = item.orbit;

        if (orb.direction === +1) {
          item.angle += orb.speed * dt;
          if (item.angle >= orb.endAngle) {
            const overshoot = item.angle - orb.endAngle;
            item.angle = orb.startAngle + overshoot;
          }
        } else {
          item.angle -= orb.speed * dt;
          if (item.angle <= orb.endAngle) {
            const overshoot = orb.endAngle - item.angle;
            item.angle = orb.startAngle - overshoot;
          }
        }

        const x = orb.cx + orb.r * Math.cos(item.angle);
        const y = orb.cy + orb.r * Math.sin(item.angle);
        item.el.setAttribute('transform', `translate(${x.toFixed(2)}, ${y.toFixed(2)})`);
      });
    }

    avatarOrbitAnimId = requestAnimationFrame(animate);
  }

  avatarOrbitAnimId = requestAnimationFrame(animate);
}

// -------------------------------------------------------------
// 6. THRIVE HOME FLOW TAB ROTATOR FALLBACK
// -------------------------------------------------------------
export function initThriveHomeFlow() {
  if (
    typeof window !== 'undefined' &&
    (window.initThriveModules || window.thriveApp || document.querySelector('.section-thrive-home-flow[data-module]'))
  ) {
    return;
  }

  const flowSections = document.querySelectorAll('.section-thrive-home-flow');
  if (flowSections.length === 0) return;

  flowSections.forEach((section) => {
    const arrows = section.querySelectorAll('.thrive-flow_tab-arrow');
    arrows.forEach((btn) => {
      ['pointerdown', 'touchstart', 'mousedown'].forEach((ev) => {
        btn.addEventListener(ev, (e) => e.stopPropagation(), { passive: true });
      });
    });

    const tabList = section.querySelector<HTMLElement>('.thrive-flow_tab-list');
    const tabBtns = section.querySelectorAll<HTMLElement>('.t-tab-btn[data-unique]');
    const cards = section.querySelectorAll<HTMLElement>('.thrive-flow_card[data-unique]');
    const textWrapper = section.querySelector('.thrive-flow_text [data-uses="text"] p');

    if (tabBtns.length === 0) return;

    function setActiveTab(uniqueId) {
      tabBtns.forEach((btn) => {
        const isMatch = btn.getAttribute('data-unique') === String(uniqueId);
        btn.classList.toggle('active', isMatch);
        btn.classList.toggle('is-active', isMatch);
        btn.classList.toggle('t-mod-active', isMatch);
        if (isMatch && tabList) {
          const btnLeft = btn.offsetLeft;
          const btnWidth = btn.offsetWidth;
          const listWidth = tabList.clientWidth;
          tabList.scrollTo({
            left: btnLeft - listWidth / 2 + btnWidth / 2,
            behavior: 'smooth',
          });
        }
      });

      cards.forEach((card) => {
        const isMatch = card.getAttribute('data-unique') === String(uniqueId);
        card.style.display = isMatch ? 'flex' : 'none';
        card.classList.toggle('active', isMatch);
        card.classList.toggle('is-active', isMatch);
        card.classList.toggle('t-mod-active', isMatch);

        if (isMatch && textWrapper) {
          const cardText = card.querySelector('.t-util-hide-live [data-uses="text"] p');
          if (cardText) {
            textWrapper.textContent = cardText.textContent;
          }
        }
      });
    }

    tabBtns.forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-unique');
        if (id) setActiveTab(id);
      };
    });

    const prevBtn = section.querySelector<HTMLElement>('.thrive-flow_tab-arrow.t-mod-prev');
    const nextBtn = section.querySelector<HTMLElement>('.thrive-flow_tab-arrow.t-mod-next');

    if (prevBtn) {
      prevBtn.onclick = (e) => {
        e.stopPropagation();
        const currentActive = section.querySelector('.t-tab-btn.is-active, .t-tab-btn.active, .t-tab-btn.t-mod-active');
        const currentId = currentActive ? parseInt(currentActive.getAttribute('data-unique'), 10) : 1;
        const nextId = currentId <= 1 ? tabBtns.length : currentId - 1;
        setActiveTab(nextId);
      };
    }

    if (nextBtn) {
      nextBtn.onclick = (e) => {
        e.stopPropagation();
        const currentActive = section.querySelector('.t-tab-btn.is-active, .t-tab-btn.active, .t-tab-btn.t-mod-active');
        const currentId = currentActive ? parseInt(currentActive.getAttribute('data-unique'), 10) : 1;
        const nextId = currentId >= tabBtns.length ? 1 : currentId + 1;
        setActiveTab(nextId);
      };
    }
  });
}

// -------------------------------------------------------------
// MASTER INITIALIZER
// -------------------------------------------------------------
export function initThemeScripts() {
  initFeatureMarquee();
  initEnterpriseBleed();
  initIcons();
  initDomainTypewriter();
  initAvatarOrbitAnimation();
  initThriveHomeFlow();
}

// NOTE: Do NOT auto-run on import. In Next.js this module is evaluated before
// React hydration, and mutating the DOM here causes hydration mismatches.
// AppShell calls initThemeScripts() inside useEffect after hydration.
