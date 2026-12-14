/**
 * ============================================================================
 * NGUYỄN DUY KHÁNH — PORTFOLIO EFFECTS ENGINE (duykhanh.cv)
 * Adapted from Coding Stella's Effects Collection (d:\Mekong green AI\Effect):
 * 1. 3D Perspective Tilt & Liquid Specular Sheen (TiltGlowCard)
 * 2. Demand-Driven Glowing Ribbon Cursor (Glowing Tubes Cursor)
 * 3. Mobile-Smooth Touch Safety:
 *    - Heavy pointer/canvas effects auto-disable on touch/mobile & reduced-motion
 *    - Demand-driven RAF loop sleeps immediately when pointer is idle (0% idle CPU)
 * ============================================================================
 */
window.TPL = window.TPL || {};

window.TPL.Effects = (function () {
    const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopMouse = () =>
        window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        window.innerWidth >= 1024;

    /* ------------------------------------------------------------------------
       1. 3D TILT + LIQUID SPECULAR SHEEN (DELEGATED, CLICK-SAFE, DESKTOP ONLY)
       ------------------------------------------------------------------------ */
    function initTiltGlowCards() {
        if (reduceMotion() || !isDesktopMouse()) return;

        const SELECTOR = '.project-card, .award-card, .press-card, .conduit-card';
        const MAX_TILT = 4.2;
        let activeCard = null;
        let pendingFrame = 0;
        let lastX = 0;
        let lastY = 0;

        function resetCard(card) {
            if (!card) return;
            card.style.removeProperty('--tilt-rx');
            card.style.removeProperty('--tilt-ry');
            card.classList.remove('is-tilting');
        }

        function applyTilt() {
            pendingFrame = 0;
            if (!activeCard) return;
            const rect = activeCard.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const px = Math.max(0, Math.min(1, (lastX - rect.left) / rect.width));
            const py = Math.max(0, Math.min(1, (lastY - rect.top) / rect.height));
            const rx = ((0.5 - py) * MAX_TILT * 2).toFixed(2);
            const ry = ((px - 0.5) * MAX_TILT * 2).toFixed(2);

            activeCard.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
            activeCard.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
            activeCard.style.setProperty('--tilt-rx', `${rx}deg`);
            activeCard.style.setProperty('--tilt-ry', `${ry}deg`);
            activeCard.classList.add('is-tilting');
        }

        document.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            const card = e.target.closest(SELECTOR);
            if (card !== activeCard) {
                resetCard(activeCard);
                activeCard = card;
            }
            if (!activeCard) return;
            lastX = e.clientX;
            lastY = e.clientY;
            if (!pendingFrame) {
                pendingFrame = requestAnimationFrame(applyTilt);
            }
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            resetCard(activeCard);
            activeCard = null;
        }, { passive: true });

        window.addEventListener('scroll', () => {
            if (activeCard) {
                resetCard(activeCard);
                activeCard = null;
            }
        }, { passive: true });
    }

    /* ------------------------------------------------------------------------
       2. DEMAND-DRIVEN GLOWING RIBBON CURSOR (AUTO-SLEEPS WHEN IDLE)
       ------------------------------------------------------------------------ */
    function initGlowingRibbonCursor() {
        if (reduceMotion() || !isDesktopMouse()) return;
        const canvas = document.getElementById('glow-ribbon-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let rafId = 0;
        let lastMove = 0;
        const POINTS = 16;
        const trail = Array.from({ length: POINTS }, () => ({ x: -200, y: -200 }));
        const target = { x: -200, y: -200, active: false };

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize, { passive: true });

        function render(now) {
            ctx.clearRect(0, 0, width, height);

            if (!target.active || document.hidden) {
                rafId = 0;
                return;
            }

            const idleMs = now - lastMove;
            const fade = Math.max(0, 1 - Math.max(0, idleMs - 140) / 520);
            if (fade <= 0.01) {
                rafId = 0;
                return;
            }

            trail[0].x += (target.x - trail[0].x) * 0.36;
            trail[0].y += (target.y - trail[0].y) * 0.36;
            for (let i = 1; i < POINTS; i++) {
                trail[i].x += (trail[i - 1].x - trail[i].x) * 0.34;
                trail[i].y += (trail[i - 1].y - trail[i].y) * 0.34;
            }

            const isLight = document.body.classList.contains('theme-light');
            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            for (let i = 0; i < POINTS - 1; i++) {
                const p0 = trail[i];
                const p1 = trail[i + 1];
                const t = 1 - i / (POINTS - 1);
                const alpha = t * (isLight ? 0.24 : 0.34) * fade;
                const lw = Math.max(0.8, t * 4.6);

                ctx.beginPath();
                ctx.moveTo(p0.x, p0.y);
                ctx.lineTo(p1.x, p1.y);
                const r = Math.round(56 + (245 - 56) * t);
                const g = Math.round(189 + (158 - 189) * t);
                const b = Math.round(248 + (11 - 248) * t);
                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
                ctx.lineWidth = lw;
                ctx.stroke();
            }
            ctx.restore();

            rafId = requestAnimationFrame(render);
        }

        window.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            if (!target.active) {
                for (let i = 0; i < POINTS; i++) {
                    trail[i].x = e.clientX;
                    trail[i].y = e.clientY;
                }
            }
            target.x = e.clientX;
            target.y = e.clientY;
            target.active = true;
            lastMove = performance.now();
            if (!rafId) {
                rafId = requestAnimationFrame(render);
            }
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            target.active = false;
        }, { passive: true });
    }

    /* ------------------------------------------------------------------------
       3. LIQUID MOBILE BOTTOM DOCK SYNC
       ------------------------------------------------------------------------ */
    function syncMobileDock(activeChapterId) {
        const dock = document.getElementById('mobileLiquidDock');
        if (!dock) return;
        const links = dock.querySelectorAll('.mobile-dock__item');
        links.forEach((link) => {
            const target = link.getAttribute('href') === `#${activeChapterId}`;
            link.classList.toggle('is-active', target);
        });
    }

    function init() {
        initTiltGlowCards();
        initGlowingRibbonCursor();
    }

    return {
        init,
        syncMobileDock
    };
})();
