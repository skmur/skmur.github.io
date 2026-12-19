/**
 * Sonia Murthy — Personal Website
 * Pure black canvas with all 13 original risograph shapes suspended in a calm,
 * coupled spring-physics constellation: each shape roams gently within a wider
 * neighborhood around its starting place while physically nudging and swaying
 * in response to neighboring shapes.
 */
(function () {
    'use strict';

    // Sparkle specs: [x%, y%, sizePx, imgIdx, depth, optionalLink]
    // The 4 largest stars link to the external artworks and papers; smaller stars remain ambient.
    const SPARKLE_SPECS = [
        [4, 5, 16, 1, 0.25],
        [18, 7.5, 68, 1, 0.45, {
            href: 'archive/Dove_agricultural_augury_kantu.pdf',
            label: 'Dove (1993)',
            ariaLabel: "Michael R. Dove (1993) — Uncertainty, Humility, and Adaptation in the Tropical Forest: The Agricultural Augury of the Kantu' (PDF)"
        }],
        [23, 6, 14, 2, 0.3],   [38, 10, 22, 1, 0.5],
        [56, 7, 22, 1, 0.4],   [71, 4, 15, 2, 0.35],
        [91.5, 9.5, 68, 1, 0.55, {
            href: 'https://www.artic.edu/exhibitions/10279/ellsworth-kelly-spectrum-colors-arranged-by-chance',
            label: 'Kelly (1951–53)',
            ariaLabel: 'Ellsworth Kelly (1951–53) — Spectrum Colors Arranged by Chance (Art Institute of Chicago)'
        }],
        [6, 22, 12, 1, 0.25],
        [15, 31, 18, 2, 0.4],  [3, 45, 15, 2, 0.35],
        [8.5, 58, 66, 1, 0.6, {
            href: 'archive/Rutherford_theoria_and_darsan.pdf',
            label: 'Rutherford (2000)',
            ariaLabel: 'Ian Rutherford (2000) — Theoria and Darśan: Pilgrimage and Vision in Greece and India (PDF)'
        }],
        [4, 76, 22, 1, 0.45],
        [14, 86, 22, 1, 0.5],  [28, 90, 18, 2, 0.35], [44, 86, 14, 1, 0.3],  [62, 91, 24, 1, 0.45],
        [75, 90, 22, 2, 0.55],
        [92, 83.5, 58, 2, 0.5, {
            href: 'https://collections.vam.ac.uk/item/O1193787/computer-composition-with-lines-photograph-a-michael-noll/',
            label: 'Noll (1964)',
            ariaLabel: 'A. Michael Noll (1964) — Computer Composition with Lines (V&A Museum)'
        }],
        [95, 74, 16, 2, 0.4],  [82, 22, 22, 1, 0.5],
        [95, 24, 20, 1, 0.35], [82, 12, 16, 2, 0.4],  [66, 16, 12, 1, 0.3],  [48, 15, 11, 2, 0.25],
        [31, 18, 14, 1, 0.3],  [19, 79, 16, 2, 0.4],  [36, 80, 20, 1, 0.45], [53, 82, 13, 2, 0.3],
        [72, 75, 18, 1, 0.4],  [88, 43, 22, 2, 0.45], [9, 42, 22, 2, 0.5],   [79, 30, 16, 1, 0.45],
        [45, 4, 22, 2, 0.4],   [26, 95, 22, 1, 0.35]
    ];

    const ORIGINAL_SHAPES = [
        { src: 'images/v2/cluster-blue.svg',   x: 11,   y: 17,   size: 108, rot: 0,   o: 0.46, depth: 0.35 },
        {
            src: 'images/v2/eye-1.svg',
            x: 29, y: 13, size: 136, rot: 0, o: 0.64, depth: 0.42,
            href: 'mailto:soniamurthy@g.harvard.edu',
            label: 'email',
            ariaLabel: 'Email Sonia Murthy at soniamurthy@g.harvard.edu'
        },
        { src: 'images/v2/cluster-purple.svg', x: 42,   y: 16,   size: 116, rot: 0,   o: 0.40, depth: 0.48 },
        {
            src: 'images/v2/tetris-1.svg',
            x: 75.5, y: 12.5, size: 138, rot: 0, imgRot: 180, o: 0.66, depth: 0.50,
            href: 'https://scholar.google.com/citations?hl=en&user=MFLudqMAAAAJ&view_op=list_works',
            label: 'google scholar',
            ariaLabel: 'Google Scholar publications'
        },
        {
            src: 'images/v2/cube-1.svg',
            x: 90.5, y: 24, size: 128, rot: 0, o: 0.62, depth: 0.55,
            href: 'https://dl.acm.org/doi/pdf/10.1145/3772363.3798591',
            label: 'interface design',
            ariaLabel: 'Interface design paper (CHI 2026 PDF)'
        },
        {
            src: 'images/v2/flower-pink.svg',
            x: 8.5, y: 42, size: 118, rot: -12, o: 0.62, depth: 0.44,
            href: 'https://aclanthology.org/2025.naacl-long.561.pdf',
            label: 'conceptual diversity',
            ariaLabel: 'Conceptual diversity paper (NAACL 2025 PDF)'
        },
        { src: 'images/v2/eye-2.svg',          x: 91,   y: 51,   size: 120, rot: 0,   o: 0.42, depth: 0.40 },
        { src: 'images/v2/cube-2.svg',         x: 9,    y: 71,   size: 118, rot: 0,   o: 0.46, depth: 0.58 },
        { src: 'images/v2/flower-blue.svg',    x: 88.5, y: 71,   size: 144, rot: 15,  o: 0.46, depth: 0.46 },
        {
            src: 'images/v2/tetris-2.svg',
            x: 23, y: 82, size: 156, rot: 0, o: 0.62, depth: 0.42,
            href: 'https://proceedings.iclr.cc/paper_files/paper/2026/file/dc74a7c09fcf71705f433b52067edc05-Paper-Conference.pdf',
            label: 'cognitive interpretability',
            ariaLabel: 'Cognitive interpretability paper (ICLR 2026 PDF)'
        },
        { src: 'images/v2/flower-purple.svg',  x: 40,   y: 79,   size: 132, rot: 10,  o: 0.42, depth: 0.46 },
        {
            src: 'images/v2/bindu.svg',
            x: 62, y: 84, size: 130, rot: 0, o: 0.66, depth: 0.44,
            href: 'writing/Murthy_divine_machinery.pdf',
            label: 'divine machinery',
            ariaLabel: 'Read Divine Machinery essay (PDF)'
        },
        {
            src: 'images/v2/cube-3.svg',
            x: 82.5, y: 84, size: 124, rot: 0, o: 0.62, depth: 0.60,
            href: 'https://arxiv.org/pdf/2611.36627',
            label: 'evaluations',
            ariaLabel: 'Evaluations paper (arXiv PDF)'
        }
    ];

    const state = {
        mx: -999,
        my: -999,
        t: 0,
        lastTime: 0,
        w: window.innerWidth,
        h: window.innerHeight,
        introRect: null,
        portraitRect: null,
        omRect: null
    };

    const dom = {
        stage: document.getElementById('bg-stage'),
        canvas: document.getElementById('constellation-canvas'),
        cursorOrb: document.querySelector('.cursor-orb'),
        homeStage: document.querySelector('.home-stage'),
        introCol: document.querySelector('.home-intro-col'),
        portraitEl: document.querySelector('.home-portrait'),
        omEl: document.querySelector('.home-om')
    };

    const ctx = dom.canvas ? dom.canvas.getContext('2d') : null;
    let sparkleNodes = [];
    let shapeNodes = [];
    let neighborSprings = [];

    function initCursor() {
        document.addEventListener('mousemove', (e) => {
            state.mx = e.clientX;
            state.my = e.clientY;
            if (dom.cursorOrb) {
                dom.cursorOrb.style.left = e.clientX + 'px';
                dom.cursorOrb.style.top = e.clientY + 'px';
            }
        });
    }

    function updateContentRects() {
        state.introRect = dom.introCol ? dom.introCol.getBoundingClientRect() : null;
        state.portraitRect = dom.portraitEl ? dom.portraitEl.getBoundingClientRect() : null;
        state.omRect = dom.omEl ? dom.omEl.getBoundingClientRect() : null;
    }

    // Automatically size the portrait column (and gently scale text on tighter desktop widths)
    // so the portrait and intro text block stay roughly the same height at every screen size
    function syncPortraitHeight() {
        if (!dom.homeStage || !dom.introCol || !dom.portraitEl) return;
        if (window.innerWidth <= 760) {
            dom.homeStage.style.removeProperty('--portrait-col-w');
            document.documentElement.style.setProperty('--text-scale', '1');
            updateContentRects();
            return;
        }

        const stageW = dom.homeStage.clientWidth;
        if (stageW < 500) {
            updateContentRects();
            return;
        }

        const aspect = 940 / 897; // natural portrait.svg height / width
        const minW = Math.max(210, stageW * 0.26);
        const maxW = Math.min(415, stageW * 0.41);

        const solveWidth = () => {
            const measure = (pW) => {
                dom.homeStage.style.setProperty('--portrait-col-w', `${pW.toFixed(1)}px`);
                const textH = dom.introCol.getBoundingClientRect().height;
                // Keep the portrait slightly smaller (~94% of text height) and vertically centered beside the text
                const targetH = textH * 0.94;
                const portraitVisH = pW * aspect * 0.94;
                return { err: Math.abs(portraitVisH - targetH), diff: targetH - portraitVisH, textH: targetH, portraitVisH };
            };

            let bestW = (minW + maxW) * 0.5;
            let bestRes = { err: Infinity, diff: 0, textH: 0, portraitVisH: 0 };
            const steps = 12;
            for (let i = 0; i <= steps; i++) {
                const cand = minW + ((maxW - minW) * i) / steps;
                const res = measure(cand);
                if (res.err < bestRes.err) {
                    bestRes = res;
                    bestW = cand;
                }
            }

            const stepSize = (maxW - minW) / steps;
            const refineMin = Math.max(minW, bestW - stepSize);
            const refineMax = Math.min(maxW, bestW + stepSize);
            for (let i = 0; i <= 8; i++) {
                const cand = refineMin + ((refineMax - refineMin) * i) / 8;
                const res = measure(cand);
                if (res.err < bestRes.err) {
                    bestRes = res;
                    bestW = cand;
                }
            }

            dom.homeStage.style.setProperty('--portrait-col-w', `${bestW.toFixed(1)}px`);
            return { bestW, ...bestRes };
        };

        // First solve at full typography scale
        document.documentElement.style.setProperty('--text-scale', '1');
        let sol = solveWidth();

        // On narrower desktop screens where the text block is still taller than the portrait
        // even at the best column split, gently scale down text size and re-solve once
        if (sol.diff > 18 && sol.textH > 0) {
            const scale = Math.max(0.84, Math.min(0.98, Math.sqrt(sol.portraitVisH / sol.textH)));
            document.documentElement.style.setProperty('--text-scale', scale.toFixed(3));
            sol = solveWidth();
        }

        updateContentRects();
    }

    function computeShapeRadius(spec, w) {
        const minPx = spec.size * 0.68;
        const vwPx = (spec.size / 14.4) * (w / 100);
        const maxPx = spec.size * 1.18;
        const width = Math.max(minPx, Math.min(maxPx, vwPx));
        return width * 0.5;
    }

    function buildNeighborSprings() {
        neighborSprings = [];
        const n = shapeNodes.length;
        const maxPairDist = Math.min(state.w, state.h) * 0.44;
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                const dx = shapeNodes[j].homeX - shapeNodes[i].homeX;
                const dy = shapeNodes[j].homeY - shapeNodes[i].homeY;
                const d = Math.hypot(dx, dy);
                if (d < maxPairDist) {
                    neighborSprings.push({ i, j, restDist: d });
                }
            }
        }
    }

    function buildStage() {
        dom.stage.innerHTML = '';
        sparkleNodes = [];
        shapeNodes = [];

        const w = window.innerWidth;
        const h = window.innerHeight;
        state.w = w;
        state.h = h;
        syncPortraitHeight();

        SPARKLE_SPECS.forEach((sp, i) => {
            const [xPct, yPct, size, imgIdx, depth, linkSpec] = sp;
            const isLink = Boolean(linkSpec && linkSpec.href);
            let el;
            let imgEl;

            if (isLink) {
                const a = document.createElement('a');
                a.className = 'stage-sparkle stage-sparkle--link';
                a.href = linkSpec.href;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.setAttribute('aria-label', linkSpec.ariaLabel || linkSpec.label || '');
                a.style.width = size + 'px';
                a.style.left = xPct + '%';
                a.style.top = yPct + '%';

                imgEl = document.createElement('img');
                imgEl.src = `images/v2/sparkle-${imgIdx}.svg`;
                imgEl.alt = '';
                imgEl.style.opacity = '0.70';
                a.appendChild(imgEl);

                const cap = document.createElement('span');
                cap.className = 'stage-sparkle-label';
                cap.textContent = linkSpec.label;
                a.appendChild(cap);

                dom.stage.appendChild(a);
                el = a;
            } else {
                imgEl = document.createElement('img');
                imgEl.src = `images/v2/sparkle-${imgIdx}.svg`;
                imgEl.alt = '';
                imgEl.className = 'stage-sparkle';
                imgEl.style.width = size + 'px';
                imgEl.style.left = xPct + '%';
                imgEl.style.top = yPct + '%';
                imgEl.setAttribute('aria-hidden', 'true');
                dom.stage.appendChild(imgEl);
                el = imgEl;
            }

            const sNode = {
                el,
                imgEl,
                isLink,
                hovered: false,
                baseXPct: xPct,
                baseYPct: yPct,
                x: (xPct / 100) * w,
                y: (yPct / 100) * h,
                ox: 0,
                oy: 0,
                depth,
                seed: i * 1.718
            };

            if (isLink) {
                el.addEventListener('mouseenter', () => { sNode.hovered = true; });
                el.addEventListener('mouseleave', () => { sNode.hovered = false; });
                el.addEventListener('focus', () => { sNode.hovered = true; });
                el.addEventListener('blur', () => { sNode.hovered = false; });
            }

            sparkleNodes.push(sNode);
        });

        ORIGINAL_SHAPES.forEach((spec, i) => {
            const isLink = Boolean(spec.href);
            const wrap = document.createElement(isLink ? 'a' : 'div');
            wrap.className = isLink ? 'stage-shape stage-shape--link' : 'stage-shape';
            wrap.style.width = `clamp(${Math.round(spec.size * 0.68)}px, ${(spec.size / 14.4).toFixed(2)}vw, ${Math.round(spec.size * 1.18)}px)`;
            wrap.style.left = '0px';
            wrap.style.top = '0px';

            if (isLink) {
                wrap.href = spec.href;
                if (!spec.href.startsWith('mailto:')) {
                    wrap.target = '_blank';
                    wrap.rel = 'noopener noreferrer';
                }
                wrap.setAttribute('aria-label', spec.ariaLabel || spec.label || '');
            } else {
                wrap.style.opacity = String(spec.o);
                wrap.setAttribute('aria-hidden', 'true');
            }

            const img = document.createElement('img');
            img.src = spec.src;
            img.alt = '';
            if (isLink) {
                img.style.opacity = String(spec.o);
            }
            if (spec.imgRot) {
                img.style.transform = `rotate(${spec.imgRot}deg)`;
            }
            wrap.appendChild(img);

            if (isLink && spec.label) {
                const cap = document.createElement('span');
                cap.className = 'stage-shape-label';
                cap.textContent = spec.label;
                wrap.appendChild(cap);
            }

            dom.stage.appendChild(wrap);

            const homeX = (spec.x / 100) * w;
            const homeY = (spec.y / 100) * h;
            const initAngle = i * 2.39996 + 0.4;
            const initSpeed = 0.08 + (i % 3) * 0.025;
            const radius = computeShapeRadius(spec, w);

            const node = {
                el: wrap,
                spec,
                isLink,
                hovered: false,
                seed: (i + 1) * 2.399,
                homeX,
                homeY,
                x: homeX,
                y: homeY,
                vx: Math.cos(initAngle) * initSpeed,
                vy: Math.sin(initAngle) * initSpeed,
                ax: 0,
                ay: 0,
                rot: spec.rot,
                vrot: 0,
                radius,
                mass: (spec.size / 120) * (spec.size / 120),
                maxReach: 72 + spec.depth * 42,
                opacity: spec.o
            };

            if (isLink) {
                wrap.addEventListener('mouseenter', () => { node.hovered = true; });
                wrap.addEventListener('mouseleave', () => { node.hovered = false; });
                wrap.addEventListener('focus', () => { node.hovered = true; });
                wrap.addEventListener('blur', () => { node.hovered = false; });
            }

            shapeNodes.push(node);
        });

        buildNeighborSprings();
    }

    function resizeCanvas() {
        const newW = window.innerWidth;
        const newH = window.innerHeight;
        const sx = state.w > 0 ? newW / state.w : 1;
        const sy = state.h > 0 ? newH / state.h : 1;

        for (const node of shapeNodes) {
            node.homeX = (node.spec.x / 100) * newW;
            node.homeY = (node.spec.y / 100) * newH;
            node.x *= sx;
            node.y *= sy;
            node.radius = computeShapeRadius(node.spec, newW);
        }
        for (const s of sparkleNodes) {
            s.x = (s.baseXPct / 100) * newW;
            s.y = (s.baseYPct / 100) * newH;
        }

        state.w = newW;
        state.h = newH;
        syncPortraitHeight();
        buildNeighborSprings();

        if (!dom.canvas) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        dom.canvas.width = newW * dpr;
        dom.canvas.height = newH * dpr;
        dom.canvas.style.width = newW + 'px';
        dom.canvas.style.height = newH + 'px';
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Soft rounded-box buoyancy cushion keeping shapes from passing through the portrait or text
    function applyBoxCushion(node, rect, padTop, padRight, padBottom, padLeft) {
        if (!rect || rect.width === 0 || rect.height === 0) return;
        const left = rect.left - padLeft;
        const right = rect.right + padRight;
        const top = rect.top - padTop;
        const bottom = rect.bottom + padBottom;

        if (node.x > left && node.x < right && node.y > top && node.y < bottom) {
            const dLeft = node.x - left;
            const dRight = right - node.x;
            const dTop = node.y - top;
            const dBottom = bottom - node.y;
            const minD = Math.min(dLeft, dRight, dTop, dBottom);

            let nx = 0, ny = 0;
            if (minD === dLeft) nx = -1;
            else if (minD === dRight) nx = 1;
            else if (minD === dTop) ny = -1;
            else ny = 1;

            // Smooth elastic deflection + gentle tangential glide around the border
            const depthNorm = Math.min(1.5, minD / 42);
            const push = (0.012 + depthNorm * 0.038);
            node.ax += nx * push;
            node.ay += ny * push;

            // Softly damp inward velocity component so shapes never punch through
            const inward = -(node.vx * nx + node.vy * ny);
            if (inward > 0) {
                node.vx += nx * inward * 0.14;
                node.vy += ny * inward * 0.14;
            }
        }
    }

    function stepPhysics(dt) {
        const w = state.w;
        const h = state.h;
        const n = shapeNodes.length;

        for (let i = 0; i < n; i++) {
            shapeNodes[i].ax = 0;
            shapeNodes[i].ay = 0;
        }

        // 1. Coupled elastic springs between neighboring shapes — moving one gently sways its neighbors
        for (const sp of neighborSprings) {
            const a = shapeNodes[sp.i];
            const b = shapeNodes[sp.j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 0.01) continue;

            const stretch = dist - sp.restDist;
            const force = stretch * 0.000018;
            const nx = dx / dist;
            const ny = dy / dist;

            a.ax += (nx * force) / a.mass;
            a.ay += (ny * force) / a.mass;
            b.ax -= (nx * force) / b.mass;
            b.ay -= (ny * force) / b.mass;
        }

        // 2. Soft close-range buoyant repulsion + subtle tangential swirl + gentle spin exchange
        for (let i = 0; i < n; i++) {
            const a = shapeNodes[i];
            for (let j = i + 1; j < n; j++) {
                const b = shapeNodes[j];
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const distSq = dx * dx + dy * dy;
                if (distSq < 0.01) continue;

                const minDist = (a.radius + b.radius) * 1.15 + 32;
                if (distSq < minDist * minDist) {
                    const dist = Math.sqrt(distSq);
                    const nx = dx / dist;
                    const ny = dy / dist;
                    const tx = -ny;
                    const ty = nx;
                    const overlap = 1 - dist / minDist;

                    const push = overlap * overlap * 0.022;
                    const swirlDir = ((i + j) % 2 === 0) ? 1 : -1;
                    const swirl = overlap * 0.006 * swirlDir;

                    const fx = -nx * push + tx * swirl;
                    const fy = -ny * push + ty * swirl;

                    a.ax += fx / a.mass;
                    a.ay += fy / a.mass;
                    b.ax -= fx / b.mass;
                    b.ay -= fy / b.mass;

                    const relTang = (b.vx - a.vx) * tx + (b.vy - a.vy) * ty;
                    a.vrot += relTang * overlap * 0.008 * dt;
                    b.vrot -= relTang * overlap * 0.008 * dt;
                }
            }
        }

        // 3. Soft home-neighborhood tether, calm ambient breeze, content border cushions & edge cushion
        const intro = state.introRect;
        const portrait = state.portraitRect;
        const om = state.omRect;
        for (let i = 0; i < n; i++) {
            const node = shapeNodes[i];

            if (node.hovered) {
                node.vx *= Math.pow(0.82, dt);
                node.vy *= Math.pow(0.82, dt);
                // Gently level the shape horizontally while hovered so the centered text reads flat and crisp
                node.vrot *= Math.pow(0.82, dt);
                node.rot += (0 - node.rot) * Math.min(1, 0.10 * dt);
            } else {
                // Soft harmonic tether keeping each shape grounded in its own ~75-110px neighborhood
                const hx = node.homeX - node.x;
                const hy = node.homeY - node.y;
                const hDist = Math.hypot(hx, hy);
                const kHome = 0.000036;
                node.ax += hx * kHome;
                node.ay += hy * kHome;

                // Smooth progressive boundary once a shape reaches the rim of its neighborhood
                if (hDist > node.maxReach && hDist > 0.01) {
                    const excess = hDist - node.maxReach;
                    const pull = excess * 0.00024;
                    node.ax += (hx / hDist) * pull;
                    node.ay += (hy / hDist) * pull;
                }

                // Slow, layered ambient breeze so shapes trace calm, organic arcs
                const breezeX =
                    Math.sin(state.t * 0.28 + node.seed) * 0.0017 +
                    Math.cos(state.t * 0.53 + node.seed * 1.9) * 0.0009;
                const breezeY =
                    Math.cos(state.t * 0.24 + node.seed * 1.3) * 0.0017 +
                    Math.sin(state.t * 0.47 + node.seed * 2.3) * 0.0009;
                node.ax += breezeX;
                node.ay += breezeY;

                // Maintain a clean, soft border around the portrait, intro text, and top-center Om icon
                const r = node.radius;
                applyBoxCushion(node, intro, r * 0.92 + 24, r * 0.92 + 28, r * 0.92 + 28, r * 0.85 + 22);
                applyBoxCushion(node, portrait, r * 0.85 + 20, r * 0.80 + 18, r * 0.72 + 10, r * 0.85 + 22);
                applyBoxCushion(node, om, r * 0.85 + 16, r * 0.85 + 24, r * 0.85 + 20, r * 0.85 + 24);

                // Soft viewport edge cushion (allows drifting close to edges without clipping)
                const pad = Math.max(24, node.radius * 0.45);
                const cushion = 55;
                if (node.x < pad + cushion) {
                    const d = (pad + cushion - node.x) / cushion;
                    node.ax += d * d * 0.018;
                } else if (node.x > w - pad - cushion) {
                    const d = (node.x - (w - pad - cushion)) / cushion;
                    node.ax -= d * d * 0.018;
                }
                if (node.y < pad + cushion) {
                    const d = (pad + cushion - node.y) / cushion;
                    node.ay += d * d * 0.018;
                } else if (node.y > h - pad - cushion) {
                    const d = (node.y - (h - pad - cushion)) / cushion;
                    node.ay -= d * d * 0.018;
                }

                // Calm fluid damping & gentle speed ceiling
                const damp = Math.pow(0.988, dt);
                node.vx = (node.vx + node.ax * dt) * damp;
                node.vy = (node.vy + node.ay * dt) * damp;

                const speed = Math.hypot(node.vx, node.vy);
                const maxSpeed = 0.30;
                if (speed > maxSpeed) {
                    const s = maxSpeed / speed;
                    node.vx *= s;
                    node.vy *= s;
                }

                const targetRot = node.spec.rot + Math.sin(state.t * 0.24 + node.seed) * 6.0;
                node.vrot += (targetRot - node.rot) * 0.00045 * dt;
                node.vrot *= Math.pow(0.972, dt);
            }

            node.x += node.vx * dt;
            node.y += node.vy * dt;
            node.rot += node.vrot * dt;

            const breath = 1 + Math.sin(state.t * 0.30 + node.seed * 1.7) * 0.024;
            node.el.style.transform = `translate3d(${node.x.toFixed(2)}px, ${node.y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${node.rot.toFixed(2)}deg) scale(${breath.toFixed(4)})`;
        }

        // 4. Sparkles stay anchored in place with their original gentle micro-breath & twinkle
        for (const s of sparkleNodes) {
            const baseX = (s.baseXPct / 100) * w;
            const baseY = (s.baseYPct / 100) * h;
            const targetOx = s.hovered ? 0 : Math.sin(state.t * 0.45 + s.seed) * 3.5;
            const targetOy = s.hovered ? 0 : Math.cos(state.t * 0.38 + s.seed * 1.2) * 3.5;

            if (s.isLink) {
                // Smoothly ease offset (never snaps on hover/unhover) and let pure CSS drive the 0.45s dissolve
                const ease = Math.min(1, 0.08 * dt);
                s.ox += (targetOx - s.ox) * ease;
                s.oy += (targetOy - s.oy) * ease;
            } else {
                s.ox = targetOx;
                s.oy = targetOy;
                const twinkle = 0.22 + 0.32 * (0.5 + 0.5 * Math.sin(state.t * 1.4 + s.seed * 3));
                s.el.style.opacity = twinkle.toFixed(2);
            }

            s.x = baseX + s.ox;
            s.y = baseY + s.oy;
            s.el.style.transform = `translate3d(calc(-50% + ${s.ox.toFixed(2)}px), calc(-50% + ${s.oy.toFixed(2)}px), 0)`;
        }
    }

    function drawConstellation() {
        if (!ctx) return;
        const w = state.w;
        const h = state.h;
        ctx.clearRect(0, 0, w, h);

        // Delicate threads along the coupled neighbor springs
        ctx.lineWidth = 0.75;
        for (const sp of neighborSprings) {
            const a = shapeNodes[sp.i];
            const b = shapeNodes[sp.j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 320) {
                const norm = 1 - dist / 320;
                ctx.strokeStyle = `rgba(210, 195, 255, ${(norm * norm * 0.16).toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            }
        }

        // Subtle distant star-to-star web
        const nodes = [];
        for (const s of sparkleNodes) nodes.push({ x: s.x, y: s.y });
        for (const sh of shapeNodes) nodes.push({ x: sh.x, y: sh.y });

        ctx.lineWidth = 0.65;
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const distSq = dx * dx + dy * dy;
                if (distSq < 145 * 145) {
                    const norm = 1 - Math.sqrt(distSq) / 145;
                    ctx.strokeStyle = `rgba(200, 185, 255, ${(norm * 0.095).toFixed(3)})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }

        // Gentle cursor constellation filaments
        if (state.mx > -500) {
            ctx.lineWidth = 0.85;
            for (const n of nodes) {
                const dx = n.x - state.mx;
                const dy = n.y - state.my;
                const dist = Math.hypot(dx, dy);
                if (dist < 190) {
                    const strength = 1 - dist / 190;
                    ctx.strokeStyle = `rgba(65, 186, 238, ${(strength * 0.34).toFixed(3)})`;
                    ctx.beginPath();
                    ctx.moveTo(state.mx, state.my);
                    ctx.lineTo(n.x, n.y);
                    ctx.stroke();
                }
            }
        }
    }

    function tick(now) {
        if (!state.lastTime) state.lastTime = now;
        const dt = Math.min(Math.max((now - state.lastTime) / 16.667, 0.2), 2.5);
        state.lastTime = now;
        state.t += 0.0055 * dt;

        stepPhysics(dt);
        drawConstellation();
        requestAnimationFrame(tick);
    }

    function init() {
        initCursor();
        resizeCanvas();
        buildStage();
        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('load', syncPortraitHeight);
        if (dom.portraitEl) {
            dom.portraitEl.addEventListener('load', syncPortraitHeight);
        }
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(syncPortraitHeight);
        }
        requestAnimationFrame(tick);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
