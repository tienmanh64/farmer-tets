/**
 * Farmers PWA & Mobile Landscape Controller
 * - Enforces Landscape orientation on phones/tablets with animated Rotate Overlay.
 * - Uses Screen Orientation API (`screen.orientation.lock('landscape')`) when supported.
 * - Automatically hides overlay and refits canvas when device rotates to landscape.
 * - Blocks accidental pinch-zoom/scroll/double-tap outside canvas and prevents ghost clicks.
 * - Registers Service Worker with smooth update notification (never traps users on old version).
 */
(function (global) {
  'use strict';

  const isTouchCapable = () =>
    ('ontouchstart' in global) ||
    (navigator.maxTouchPoints > 0) ||
    (global.matchMedia && global.matchMedia('(pointer: coarse)').matches);

  function isMobileOrTabletViewport() {
    const shortest = Math.min(global.innerWidth, global.innerHeight);
    return isTouchCapable() && shortest <= 1024;
  }

  function updateOrientationState() {
    const isPortrait = global.innerHeight > global.innerWidth;
    const shouldLockPrompt = isPortrait && (isMobileOrTabletViewport() || global.innerWidth < 768);
    const wasPortrait = document.body.classList.contains('is-mobile-portrait');

    document.body.classList.toggle('is-mobile-portrait', shouldLockPrompt);

    const overlay = document.getElementById('portrait-overlay');
    if (overlay) {
      overlay.setAttribute('aria-hidden', shouldLockPrompt ? 'false' : 'true');
    }

    // When rotating back to landscape, immediately refit the game canvas without distortion
    if (wasPortrait && !shouldLockPrompt && typeof global.__farmersResize === 'function') {
      setTimeout(() => global.__farmersResize(true), 120);
    }
  }

  async function requestLandscapeLock() {
    try {
      const docEl = document.documentElement;
      if (!document.fullscreenElement && docEl.requestFullscreen) {
        await docEl.requestFullscreen();
      } else if (!document.webkitFullscreenElement && docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      }
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        await screen.orientation.lock('landscape');
      }
      setTimeout(() => {
        updateOrientationState();
        if (typeof global.__farmersResize === 'function') global.__farmersResize(true);
      }, 150);
      return true;
    } catch (e) {
      // Browser (e.g. iOS Safari) does not allow programmatic lock -> keep rotate guide visible
      const hint = document.getElementById('portrait-lock-status');
      if (hint) {
        hint.textContent = 'Trình duyệt này yêu cầu xoay ngang điện thoại thủ công (tắt khóa xoay dọc trên máy).';
      }
      return false;
    }
  }

  // ==================== ANTI-ZOOM / ANTI-SCROLL / ANTI-GHOST-CLICK ====================
  function setupTouchGuards() {
    // Prevent iOS Safari pinch-zoom gesture on the page shell
    ['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
      document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
    });

    // Prevent double-tap zoom on non-input elements
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
      const now = Date.now();
      const target = e.target;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');
      if (!isInput && now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    }, { passive: false });

    // Prevent accidental rapid duplicate click firing on touch buttons (<220ms)
    let lastBtn = null;
    let lastBtnTime = 0;
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('button') : null;
      if (!btn) return;
      const now = Date.now();
      if (btn === lastBtn && now - lastBtnTime < 220) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      lastBtn = btn;
      lastBtnTime = now;
    }, true);
  }

  // ==================== SERVICE WORKER & VERSION UPDATE FLOW ====================
  let waitingWorker = null;

  function showUpdateBanner(worker) {
    waitingWorker = worker;
    const banner = document.getElementById('pwa-update-banner');
    if (banner) banner.classList.add('visible');
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    // Only register on http(s) origins (GitHub Pages / localhost)
    if (!/^https?:$/.test(global.location.protocol)) return;

    global.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('./service-worker.js', { scope: './' });

        if (reg.waiting) {
          showUpdateBanner(reg.waiting);
        }

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              showUpdateBanner(newWorker);
            }
          });
        });

        let refreshing = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (refreshing) return;
          refreshing = true;
          global.location.reload();
        });

        // Periodically check for new GitHub Pages deployments (every 30 minutes)
        setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
      } catch (err) {
        console.warn('[PWA] Service Worker registration skipped:', err);
      }
    });
  }

  // ==================== PWA INSTALL PROMPT SUPPORT ====================
  let deferredInstallPrompt = null;
  global.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    global.__farmersCanInstallPWA = true;
  });

  global.FarmersPWA = {
    requestLandscapeLock,
    updateOrientationState,
    async promptInstall() {
      if (!deferredInstallPrompt) return false;
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      return choice && choice.outcome === 'accepted';
    },
  };

  // ==================== INIT ====================
  function init() {
    setupTouchGuards();
    updateOrientationState();

    global.addEventListener('resize', updateOrientationState);
    global.addEventListener('orientationchange', () => setTimeout(updateOrientationState, 120));
    if (screen.orientation && typeof screen.orientation.addEventListener === 'function') {
      screen.orientation.addEventListener('change', () => setTimeout(updateOrientationState, 100));
    }
    if (global.visualViewport) {
      global.visualViewport.addEventListener('resize', updateOrientationState);
    }

    const lockBtn = document.getElementById('btn-lock-landscape');
    if (lockBtn) {
      lockBtn.addEventListener('click', () => requestLandscapeLock());
    }

    const updateBtn = document.getElementById('pwa-update-btn');
    if (updateBtn) {
      updateBtn.addEventListener('click', () => {
        if (waitingWorker) {
          waitingWorker.postMessage({ type: 'SKIP_WAITING' });
        } else {
          global.location.reload();
        }
      });
    }

    const dismissBtn = document.getElementById('pwa-update-dismiss');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        const banner = document.getElementById('pwa-update-banner');
        if (banner) banner.classList.remove('visible');
      });
    }

    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
