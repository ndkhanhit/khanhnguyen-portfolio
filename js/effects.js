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
       3. EXECUTIVE AI NEURAL CONSTELLATION BACKGROUND (DESKTOP + MOBILE LIGHT)
       ------------------------------------------------------------------------ */
    function initAmbientNeuralCanvas() {
        if (reduceMotion()) return;
        const canvas = document.getElementById('ambient-neural-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let lowPower = window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches;
        let nodes = [];
        let rafId = 0;
        const mouse = { x: -9999, y: -9999, active: false };

        function buildNodes() {
            const count = lowPower ? 20 : 48;
            nodes = Array.from({ length: count }, (_, idx) => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * (lowPower ? 0.22 : 0.34),
                vy: (Math.random() - 0.5) * (lowPower ? 0.22 : 0.34),
                r: 1.1 + Math.random() * 1.6,
                tone: idx % 5 === 0 ? 'amber' : (idx % 7 === 0 ? 'teal' : 'cyan'),
                phase: Math.random() * Math.PI * 2
            }));
        }

        function resize() {
            lowPower = window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches;
            const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.2 : 1.6);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (!nodes.length || Math.abs(nodes.length - (lowPower ? 20 : 48)) > 5) {
                buildNodes();
            }
        }

        resize();
        window.addEventListener('resize', resize, { passive: true });

        if (!lowPower) {
            window.addEventListener('pointermove', (e) => {
                if (e.pointerType !== 'mouse') return;
                mouse.x = e.clientX;
                mouse.y = e.clientY;
                mouse.active = true;
            }, { passive: true });
            document.addEventListener('mouseleave', () => {
                mouse.active = false;
            }, { passive: true });
        }

        function tick(now) {
            if (document.hidden) {
                rafId = requestAnimationFrame(tick);
                return;
            }

            ctx.clearRect(0, 0, width, height);
            const isLight = document.body.classList.contains('theme-light');
            const linkDist = lowPower ? 125 : 155;
            const linkDistSq = linkDist * linkDist;
            const t = now * 0.0012;

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;

                if (n.x < -20) n.x = width + 20;
                if (n.x > width + 20) n.x = -20;
                if (n.y < -20) n.y = height + 20;
                if (n.y > height + 20) n.y = -20;

                if (!lowPower && mouse.active) {
                    const dx = mouse.x - n.x;
                    const dy = mouse.y - n.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < 32000 && d2 > 400) {
                        n.x += dx * 0.0014;
                        n.y += dy * 0.0014;
                    }
                }
            }

            // Draw neural constellation links
            ctx.lineWidth = 0.85;
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < linkDistSq) {
                        const proximity = 1 - Math.sqrt(d2) / linkDist;
                        let alpha = proximity * (isLight ? 0.14 : 0.22);
                        if (!lowPower && mouse.active) {
                            const mx = (a.x + b.x) * 0.5 - mouse.x;
                            const my = (a.y + b.y) * 0.5 - mouse.y;
                            if (mx * mx + my * my < 36000) alpha *= 1.8;
                        }
                        ctx.strokeStyle = isLight
                            ? `rgba(3, 105, 161, ${alpha.toFixed(3)})`
                            : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            // Draw luminous nodes
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                const pulse = 0.55 + 0.45 * Math.sin(t * 2 + n.phase);
                const alpha = (isLight ? 0.35 : 0.55) * pulse;
                if (n.tone === 'amber') {
                    ctx.fillStyle = isLight ? `rgba(234, 88, 12, ${alpha})` : `rgba(245, 158, 11, ${alpha})`;
                } else if (n.tone === 'teal') {
                    ctx.fillStyle = isLight ? `rgba(5, 150, 105, ${alpha})` : `rgba(52, 211, 153, ${alpha})`;
                } else {
                    ctx.fillStyle = isLight ? `rgba(3, 105, 161, ${alpha})` : `rgba(56, 189, 248, ${alpha})`;
                }
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fill();
            }

            rafId = requestAnimationFrame(tick);
        }

        rafId = requestAnimationFrame(tick);
    }

    /* ------------------------------------------------------------------------
       4. LIQUID MOBILE BOTTOM DOCK SYNC
       ------------------------------------------------------------------------ */
    const DOCK_SECTION_MAP = {
        home: 'home',
        about: 'home',
        publications: 'publications',
        projects: 'projects',
        activities: 'activities',
        awards: 'activities',
        services: 'contact',
        contact: 'contact'
    };

    function syncMobileDock(activeChapterId) {
        const dock = document.getElementById('mobileLiquidDock');
        if (!dock) return;
        const mapped = DOCK_SECTION_MAP[activeChapterId] || activeChapterId;
        const links = dock.querySelectorAll('.mobile-dock__item');
        links.forEach((link) => {
            const target = link.getAttribute('href') === `#${mapped}`;
            link.classList.toggle('is-active', target);
        });
    }

    /* ------------------------------------------------------------------------
       5. ANIMATED HERO ROLE ROTATOR (TRILINGUAL VI / EN / ZH)
       ------------------------------------------------------------------------ */
    let roleTimer = 0;
    let roleIdx = 0;

    function startHeroRoleRotator() {
        const el = document.getElementById('heroRoleRotator');
        const DATA = window.TPL.DATA;
        if (!el || !DATA || !DATA.heroRoles) return;

        function getList() {
            const lang = document.documentElement.dataset.lang || 'vi';
            return DATA.heroRoles[lang] || DATA.heroRoles.vi;
        }

        function setImmediate() {
            const list = getList();
            roleIdx = roleIdx % list.length;
            el.textContent = list[roleIdx];
        }

        setImmediate();
        if (reduceMotion()) return;

        clearInterval(roleTimer);
        roleTimer = setInterval(() => {
            if (document.hidden) return;
            const list = getList();
            el.classList.add('is-switching');
            setTimeout(() => {
                roleIdx = (roleIdx + 1) % list.length;
                el.textContent = list[roleIdx];
                el.classList.remove('is-switching');
            }, 220);
        }, 3200);
    }

    /* ------------------------------------------------------------------------
       6. SMOOTH COUNT-UP HERO METRICS
       ------------------------------------------------------------------------ */
    function initCountUpMetrics() {
        const els = document.querySelectorAll('[data-count-to]');
        if (!els.length || reduceMotion()) return;

        const duration = 1200;
        const start = performance.now() + 350;

        function step(now) {
            if (now < start) {
                requestAnimationFrame(step);
                return;
            }
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            els.forEach((el) => {
                const target = parseInt(el.getAttribute('data-count-to'), 10);
                const prefix = el.getAttribute('data-count-prefix') || '';
                const suffix = el.getAttribute('data-count-suffix') || '';
                const current = Math.max(1, Math.round(eased * target));
                el.textContent = `${prefix}${current}${suffix}`;
            });
            if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    /* ------------------------------------------------------------------------
       7. FLOATING QUICK-CONNECT SCROLL VISIBILITY (HIDES ON HERO MARQUEE)
       ------------------------------------------------------------------------ */
    function initFloatingQuickConnect() {
        const dock = document.querySelector('.floating-quick-connect');
        if (!dock) return;
        let ticking = false;

        function update() {
            ticking = false;
            const y = window.pageYOffset || document.documentElement.scrollTop || 0;
            dock.classList.toggle('is-visible', y > 360);
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });
        update();
    }

    function init() {
        initAmbientNeuralCanvas();
        initTiltGlowCards();
        initGlowingRibbonCursor();
        startHeroRoleRotator();
        initCountUpMetrics();
        initFloatingQuickConnect();
    }

    return {
        init,
        syncMobileDock,
        refreshHeroRoles: startHeroRoleRotator
    };
})();
