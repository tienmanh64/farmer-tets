/**
 * Mandatory Mobile Landscape Enforcement, Touch Guards & PWA Service Worker Update Flow.
 */
let waitingWorker = null;

function isTouchCapable() {
  return ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || window.matchMedia?.('(pointer: coarse)').matches;
}

export function initPWAMobile(onResize) {
  function checkOrientation() {
    const isPortrait = window.innerHeight > window.innerWidth;
    const isMobile = isTouchCapable() && Math.min(window.innerWidth, window.innerHeight) <= 1024;
    const showOverlay = isPortrait && (isMobile || window.innerWidth < 768);
    const wasPortrait = document.body.classList.contains('is-mobile-portrait');
    document.body.classList.toggle('is-mobile-portrait', showOverlay);
    const ov = document.getElementById('portrait-overlay');
    if (ov) ov.setAttribute('aria-hidden', showOverlay ? 'false' : 'true');
    if (wasPortrait && !showOverlay && typeof onResize === 'function') {
      setTimeout(() => onResize(), 120);
    }
  }

  async function requestLandscapeLock() {
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) await el.requestFullscreen();
      if (screen.orientation?.lock) await screen.orientation.lock('landscape');
      setTimeout(() => { checkOrientation(); onResize?.(); }, 150);
    } catch {
      const st = document.getElementById('portrait-lock-status');
      if (st) st.textContent = 'Trình duyệt này yêu cầu xoay ngang thiết bị thủ công (tắt khóa xoay dọc trên máy).';
    }
  }

  // Block unintended browser zoom/scroll & rapid duplicate button triggers
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((ev) => {
    document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
  });
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    const t = e.target;
    if (t && t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA' && now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });

  let lastBtn = null;
  let lastBtnAt = 0;
  document.addEventListener('click', (e) => {
    const btn = e.target?.closest?.('button');
    if (!btn) return;
    const now = Date.now();
    if (btn === lastBtn && now - lastBtnAt < 200) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    lastBtn = btn;
    lastBtnAt = now;
  }, true);

  document.getElementById('btn-lock-landscape')?.addEventListener('click', requestLandscapeLock);
  window.addEventListener('resize', () => { checkOrientation(); onResize?.(); });
  window.addEventListener('orientationchange', () => setTimeout(() => { checkOrientation(); onResize?.(); }, 140));
  screen.orientation?.addEventListener?.('change', () => setTimeout(() => { checkOrientation(); onResize?.(); }, 120));
  window.visualViewport?.addEventListener?.('resize', () => { checkOrientation(); onResize?.(); });
  checkOrientation();

  // Service Worker registration + update banner
  const banner = document.getElementById('pwa-update-banner');
  document.getElementById('pwa-update-btn')?.addEventListener('click', () => {
    if (waitingWorker) waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    else location.reload();
  });
  document.getElementById('pwa-update-dismiss')?.addEventListener('click', () => banner?.classList.remove('visible'));

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('./service-worker.js', { scope: './' });
        if (reg.waiting) { waitingWorker = reg.waiting; banner?.classList.add('visible'); }
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              waitingWorker = nw;
              banner?.classList.add('visible');
            }
          });
        });
        let reloaded = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (!reloaded) { reloaded = true; location.reload(); }
        });
      } catch (e) {
        console.warn('[PWA] SW skipped:', e);
      }
    });
  }
}
