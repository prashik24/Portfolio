/**
 * =========================================================================
 * OVERVIEW HERO BACKGROUND CANVAS
 * - Dark Mode: Flowing Aurora Borealis curtains, Milky Way twinkling starfield,
 *   shooting stars, and smooth moving color-shifting planets (no moon, no 3D wireframes).
 * - Light Mode: Preserves clean original subtle ambient dust particles.
 * =========================================================================
 */

(function () {
  'use strict';

  const heroSection = document.getElementById('hero');
  const canvas = document.getElementById('hero-bg-canvas');
  if (!heroSection || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationFrameId = null;
  let lastTimestamp = null;
  let isSectionVisible = true;
  let isTabActive = true;

  // Mouse parallax state (normalized 0..1 relative to hero)
  const mouse = {
    x: 0.5,
    y: 0.5,
    tx: 0.5,
    ty: 0.5
  };

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  let isLight = isLightTheme();

  // Watch for live theme toggle
  const themeObserver = new MutationObserver(() => {
    isLight = isLightTheme();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  /* -------------------------------------------------------------------------
   * SCENE ENTITIES
   * ------------------------------------------------------------------------- */
  let stars = [];
  let lightDust = [];
  let meteors = [];
  let planets = [];
  let nextMeteorTime = 1400;

  function initScene() {
    stars = [];
    lightDust = [];
    meteors = [];
    planets = [];

    const isMobile = width < 768;

    // 1. Dark Mode: Milky Way & twinkling starfield
    const starCount = isMobile ? 95 : 185;
    const starTints = [
      [255, 255, 255],   // crisp white
      [224, 242, 254],   // ice white-blue
      [167, 243, 208],   // faint aurora glint
      [186, 230, 253],   // sky blue
      [254, 243, 199]    // soft warm starlight
    ];

    for (let i = 0; i < starCount; i++) {
      const layer = Math.random();
      const isSparkle = i % 16 === 0;
      let sx = Math.random() * width;
      let sy = Math.random() * height;

      // Concentrate ~33% softly along a diagonal Milky Way band
      if (i % 3 === 0) {
        const tBand = Math.random();
        sx = tBand * width;
        sy = Math.max(
          4,
          Math.min(height - 4, (0.74 - tBand * 0.52) * height + (Math.random() - 0.5) * height * 0.36)
        );
      }

      stars.push({
        x: sx,
        y: sy,
        r: isSparkle ? 1.85 + Math.random() * 0.9 : 0.42 + layer * 1.4,
        depth: 0.2 + layer * 0.85,
        baseAlpha: 0.25 + Math.random() * 0.68,
        twinkleSpeed: 0.001 + Math.random() * 0.0028,
        phase: Math.random() * Math.PI * 2,
        color: starTints[Math.floor(Math.random() * starTints.length)],
        isSparkle
      });
    }

    // 2. Light Mode: Original subtle ambient dust only
    const dustCount = isMobile ? 12 : 20;
    for (let i = 0; i < dustCount; i++) {
      lightDust.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 0.8 + Math.random() * 1.2,
        alpha: 0.15 + Math.random() * 0.3,
        pulseSpeed: 0.002 + Math.random() * 0.002
      });
    }

    // 3. Dark Mode: Moving color-shifting planets (no 3D wireframes)
    const planetDefs = isMobile
      ? [
          { x: 0.12, y: 0.20, r: 16, type: 'ringed', hue: 195, hueSpeed: 0.28, speed: 0.32 },
          { x: 0.88, y: 0.24, r: 14, type: 'banded', hue: 265, hueSpeed: 0.34, speed: 0.28 },
          { x: 0.16, y: 0.86, r: 12, type: 'ice',    hue: 160, hueSpeed: 0.30, speed: 0.35 }
        ]
      : [
          { x: 0.08, y: 0.23, r: 24, type: 'ringed', hue: 195, hueSpeed: 0.28, speed: 0.38 },
          { x: 0.91, y: 0.20, r: 20, type: 'banded', hue: 265, hueSpeed: 0.34, speed: 0.34 },
          { x: 0.12, y: 0.83, r: 17, type: 'ice',    hue: 160, hueSpeed: 0.30, speed: 0.42 },
          { x: 0.88, y: 0.83, r: 22, type: 'ringed', hue: 220, hueSpeed: 0.24, speed: 0.30 },
          { x: 0.47, y: 0.13, r: 13, type: 'ice',    hue: 300, hueSpeed: 0.40, speed: 0.46 }
        ];

    for (let i = 0; i < planetDefs.length; i++) {
      const d = planetDefs[i];
      const ang = Math.random() * Math.PI * 2;
      planets.push({
        x: d.x * width,
        y: d.y * height,
        r: d.r,
        type: d.type,
        hue: d.hue,
        hueSpeed: d.hueSpeed,
        wanderAngle: ang,
        wanderRate: (i % 2 === 0 ? 1 : -1) * (0.004 + Math.random() * 0.005),
        moveSpeed: d.speed,
        vx: Math.cos(ang) * d.speed,
        vy: Math.sin(ang) * d.speed,
        ringTilt: i % 2 === 0 ? -0.36 : 0.32,
        depth: 0.35 + (i % 3) * 0.2
      });
    }
  }

  function spawnMeteor() {
    const startX = width * (0.18 + Math.random() * 0.72);
    const startY = height * (0.04 + Math.random() * 0.25);
    const angle = Math.PI * (0.73 + Math.random() * 0.12);
    const speed = 9.5 + Math.random() * 5;
    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 85 + Math.random() * 60,
      alpha: 1,
      decay: 0.016 + Math.random() * 0.009
    });
  }

  /* -------------------------------------------------------------------------
   * RENDERERS
   * ------------------------------------------------------------------------- */
  function drawAurora(timestamp) {
    const curtains = [
      { yBase: 0.22, amp: 26, freq: 0.0038, speed: 0.00055, c1: 'rgba(16, 185, 129, 0.14)', c2: 'rgba(6, 182, 212, 0.09)', h: 170 },
      { yBase: 0.30, amp: 32, freq: 0.0031, speed: -0.00042, c1: 'rgba(56, 189, 248, 0.13)', c2: 'rgba(99, 102, 241, 0.09)', h: 190 },
      { yBase: 0.14, amp: 20, freq: 0.0045, speed: 0.00068, c1: 'rgba(139, 92, 246, 0.08)', c2: 'rgba(16, 185, 129, 0.07)', h: 140 }
    ];

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    for (let c = 0; c < curtains.length; c++) {
      const cur = curtains[c];
      const steps = 14;
      const stepW = width / steps;

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = i * stepW;
        const wave =
          Math.sin(x * cur.freq + timestamp * cur.speed + c * 2.1) * cur.amp +
          Math.cos(x * cur.freq * 0.6 - timestamp * cur.speed * 0.8) * (cur.amp * 0.45);
        const y = height * cur.yBase + wave;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(width, 0);
      ctx.lineTo(0, 0);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, height * cur.yBase - cur.h * 0.7, 0, height * cur.yBase + cur.h * 0.6);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(0.55, cur.c2);
      grad.addColorStop(0.88, cur.c1);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fill();
    }

    const drift = Math.sin(timestamp * 0.00035) * 45;
    const nebula = ctx.createRadialGradient(
      width * 0.74 + drift, height * 0.55, 20,
      width * 0.74 + drift, height * 0.55, width * 0.46
    );
    nebula.addColorStop(0, 'rgba(59, 130, 246, 0.11)');
    nebula.addColorStop(0.55, 'rgba(6, 182, 212, 0.06)');
    nebula.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, width, height);

    ctx.restore();
  }

  function updateAndDrawPlanets(dtFactor) {
    // 1. Update smooth roaming motion & color shifting
    for (let i = 0; i < planets.length; i++) {
      const p = planets[i];
      p.hue = (p.hue + p.hueSpeed * dtFactor) % 360;

      if (!prefersReducedMotion) {
        p.wanderAngle += p.wanderRate * dtFactor;
        const tvx = Math.cos(p.wanderAngle) * p.moveSpeed;
        const tvy = Math.sin(p.wanderAngle) * p.moveSpeed;
        p.vx += (tvx - p.vx) * 0.03 * dtFactor;
        p.vy += (tvy - p.vy) * 0.03 * dtFactor;
        p.x += p.vx * dtFactor;
        p.y += p.vy * dtFactor;

        const m = p.r * 1.9;
        const maxX = Math.max(m + 1, width - m);
        const maxY = Math.max(m + 1, height - m);

        if (p.x < m) {
          p.x = m;
          p.vx = Math.abs(p.vx);
          p.wanderAngle = Math.atan2(p.vy, p.vx);
        } else if (p.x > maxX) {
          p.x = maxX;
          p.vx = -Math.abs(p.vx);
          p.wanderAngle = Math.atan2(p.vy, p.vx);
        }

        if (p.y < m) {
          p.y = m;
          p.vy = Math.abs(p.vy);
          p.wanderAngle = Math.atan2(p.vy, p.vx);
        } else if (p.y > maxY) {
          p.y = maxY;
          p.vy = -Math.abs(p.vy);
          p.wanderAngle = Math.atan2(p.vy, p.vx);
        }
      }
    }

    // 2. Non-colliding separation so planets glide cleanly past each other
    for (let i = 0; i < planets.length; i++) {
      for (let j = i + 1; j < planets.length; j++) {
        const a = planets[i];
        const b = planets[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minDist = (a.r + b.r) * 2.4;

        if (dist > 0 && dist < minDist) {
          const nx = dx / dist;
          const ny = dy / dist;
          const push = (minDist - dist) * 0.25;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
          a.wanderAngle = Math.atan2(-ny, -nx);
          b.wanderAngle = Math.atan2(ny, nx);
        }
      }
    }

    // 3. Draw luminous 3D-shaded planets
    for (let i = 0; i < planets.length; i++) {
      const p = planets[i];
      const px = p.x + (mouse.x - 0.5) * -28 * p.depth;
      const py = p.y + (mouse.y - 0.5) * -28 * p.depth;
      const h1 = p.hue.toFixed(1);
      const h2 = ((p.hue + 42) % 360).toFixed(1);
      const h3 = ((p.hue + 85) % 360).toFixed(1);

      // Outer atmospheric glow halo
      const aura = ctx.createRadialGradient(px, py, p.r * 0.4, px, py, p.r * 2.3);
      aura.addColorStop(0, `hsla(${h1}, 90%, 66%, 0.28)`);
      aura.addColorStop(0.5, `hsla(${h2}, 85%, 56%, 0.10)`);
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 2.3, 0, Math.PI * 2);
      ctx.fill();

      // Back ring half (behind planet)
      if (p.type === 'ringed') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(p.ringTilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 2.05, p.r * 0.52, 0, Math.PI, Math.PI * 2);
        ctx.strokeStyle = `hsla(${h2}, 88%, 74%, 0.52)`;
        ctx.lineWidth = Math.max(2.2, p.r * 0.16);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.65, p.r * 0.4, 0, Math.PI, Math.PI * 2);
        ctx.strokeStyle = `hsla(${h1}, 92%, 82%, 0.35)`;
        ctx.lineWidth = Math.max(1.2, p.r * 0.08);
        ctx.stroke();
        ctx.restore();
      }

      // Clipped sphere body with crescent specular lighting
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.clip();

      const sphereGrad = ctx.createRadialGradient(
        px - p.r * 0.36, py - p.r * 0.36, p.r * 0.08,
        px + p.r * 0.18, py + p.r * 0.18, p.r * 1.15
      );
      sphereGrad.addColorStop(0, `hsla(${h1}, 95%, 80%, 0.95)`);
      sphereGrad.addColorStop(0.45, `hsla(${h2}, 82%, 52%, 0.92)`);
      sphereGrad.addColorStop(0.82, `hsla(${h3}, 75%, 24%, 0.95)`);
      sphereGrad.addColorStop(1, `hsla(${h3}, 80%, 10%, 0.98)`);
      ctx.fillStyle = sphereGrad;
      ctx.fillRect(px - p.r, py - p.r, p.r * 2, p.r * 2);

      // Subtle cloud bands on banded planets
      if (p.type === 'banded') {
        ctx.rotate(0.2);
        ctx.fillStyle = `hsla(${h1}, 90%, 84%, 0.16)`;
        ctx.fillRect(px - p.r * 1.4, py - p.r * 0.38, p.r * 2.8, p.r * 0.22);
        ctx.fillStyle = `hsla(${h3}, 85%, 70%, 0.14)`;
        ctx.fillRect(px - p.r * 1.4, py + p.r * 0.12, p.r * 2.8, p.r * 0.18);
      }

      // Luminous rim arc
      ctx.strokeStyle = `hsla(${h1}, 95%, 84%, 0.45)`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(px, py, p.r - 0.6, Math.PI * 0.85, Math.PI * 1.75);
      ctx.stroke();

      ctx.restore();

      // Front ring half (in front of planet)
      if (p.type === 'ringed') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(p.ringTilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 2.05, p.r * 0.52, 0, 0, Math.PI);
        ctx.strokeStyle = `hsla(${h2}, 90%, 78%, 0.72)`;
        ctx.lineWidth = Math.max(2.2, p.r * 0.16);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.65, p.r * 0.4, 0, 0, Math.PI);
        ctx.strokeStyle = `hsla(${h1}, 95%, 86%, 0.48)`;
        ctx.lineWidth = Math.max(1.2, p.r * 0.08);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  /* -------------------------------------------------------------------------
   * RESIZE & VISIBILITY LISTENERS
   * ------------------------------------------------------------------------- */
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = heroSection.clientWidth;
    height = heroSection.clientHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initScene();
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  }, { passive: true });

  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    if (width > 0 && height > 0) {
      mouse.tx = (e.clientX - rect.left) / width;
      mouse.ty = (e.clientY - rect.top) / height;
    }
  }, { passive: true });

  heroSection.addEventListener('mouseleave', () => {
    mouse.tx = 0.5;
    mouse.ty = 0.5;
  }, { passive: true });

  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isSectionVisible = entry.isIntersecting;
      if (isSectionVisible && isTabActive && !animationFrameId) {
        animationFrameId = requestAnimationFrame(animate);
      }
    });
  }, { threshold: 0.05 });
  heroObserver.observe(heroSection);

  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (isSectionVisible && isTabActive && !animationFrameId) {
      animationFrameId = requestAnimationFrame(animate);
    }
  });

  /* -------------------------------------------------------------------------
   * SMOOTH ANIMATION LOOP
   * ------------------------------------------------------------------------- */
  function animate(timestamp) {
    if (!isSectionVisible || !isTabActive) {
      animationFrameId = null;
      lastTimestamp = null;
      return;
    }

    const rawDelta = lastTimestamp === null ? 16.67 : timestamp - lastTimestamp;
    lastTimestamp = timestamp;
    const dtFactor = Math.min(rawDelta, 50) / 16.67;

    ctx.clearRect(0, 0, width, height);
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;

    if (!isLight) {
      // Dark Mode: Flowing Aurora + Milky Way Stars + Shooting Stars + Moving Planets
      drawAurora(timestamp);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const px = s.x + (mouse.x - 0.5) * -22 * s.depth;
        const py = s.y + (mouse.y - 0.5) * -22 * s.depth;
        const tw = prefersReducedMotion
          ? 0.85
          : 0.52 + 0.48 * Math.sin(timestamp * s.twinkleSpeed + s.phase);
        const alpha = Math.max(0.08, s.baseAlpha * tw);
        const [r, g, b] = s.color;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        if (s.isSparkle) {
          const sz = s.r * (0.85 + 0.35 * tw);
          ctx.beginPath();
          ctx.moveTo(px, py - sz * 2.1);
          ctx.lineTo(px + sz * 0.55, py - sz * 0.55);
          ctx.lineTo(px + sz * 2.1, py);
          ctx.lineTo(px + sz * 0.55, py + sz * 0.55);
          ctx.lineTo(px, py + sz * 2.1);
          ctx.lineTo(px - sz * 0.55, py + sz * 0.55);
          ctx.lineTo(px - sz * 2.1, py);
          ctx.lineTo(px - sz * 0.55, py - sz * 0.55);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        if (timestamp > nextMeteorTime) {
          spawnMeteor();
          nextMeteorTime = timestamp + 2400 + Math.random() * 2600;
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx * dtFactor;
          m.y += m.vy * dtFactor;
          m.alpha -= m.decay * dtFactor;
          if (m.alpha <= 0) {
            meteors.splice(i, 1);
            continue;
          }
          const mag = Math.hypot(m.vx, m.vy);
          const tx = m.x - (m.vx / mag) * m.len;
          const ty = m.y - (m.vy / mag) * m.len;
          const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
          grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
          grad.addColorStop(0.25, `rgba(103, 232, 249, ${m.alpha * 0.78})`);
          grad.addColorStop(0.65, `rgba(52, 211, 153, ${m.alpha * 0.3})`);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      updateAndDrawPlanets(dtFactor);
    } else {
      // Light Mode: Keep original clean subtle ambient blue dust (no 3D shapes, no planets)
      for (let i = 0; i < lightDust.length; i++) {
        const d = lightDust[i];
        if (!prefersReducedMotion) {
          d.x += d.vx * dtFactor;
          d.y += d.vy * dtFactor;
          if (d.x < 0) d.x = width;
          if (d.x > width) d.x = 0;
          if (d.y < 0) d.y = height;
          if (d.y > height) d.y = 0;
        }
        const a = Math.max(0.05, d.alpha + Math.sin(timestamp * d.pulseSpeed) * 0.12);
        ctx.fillStyle = `rgba(59, 130, 246, ${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  resize();
  animationFrameId = requestAnimationFrame(animate);
})();
