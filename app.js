(function () {
  "use strict";

  const CFG = window.GIFT_CONFIG;
  const STORAGE_KEY = "hny_2027_bucket_state_v2";

  let currentScreenId = "screen-printer";
  let currentSlide = 0;
  let activeTypingTimer = null;
  let introTyped = false;
  let letterTyped = false;

  /* =========================
     1. AMBIENT BOKEH ORBS
     ========================= */
  function initBokeh() {
    const layer = document.getElementById("bokehLayer");
    if (!layer) return;
    const count = 18;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const orb = document.createElement("span");
      orb.className = "bokeh-orb";
      const size = 28 + Math.random() * 96;
      orb.style.width = `${size}px`;
      orb.style.height = `${size}px`;
      orb.style.left = `${Math.random() * 100}%`;
      orb.style.top = `${Math.random() * 100}%`;
      orb.style.setProperty("--op", (0.18 + Math.random() * 0.42).toFixed(2));
      orb.style.setProperty("--dur", `${10 + Math.random() * 14}s`);
      orb.style.setProperty("--dx", `${(Math.random() - 0.5) * 36}px`);
      orb.style.setProperty("--dy", `${(Math.random() - 0.5) * 44}px`);
      orb.style.animationDelay = `${-Math.random() * 12}s`;
      frag.appendChild(orb);
    }
    layer.appendChild(frag);
  }

  /* =========================
     1B. WARM NEW YEAR FIREWORKS (Screen 1)
     ========================= */
  const Fireworks = (() => {
    let canvas, ctx, rafId = null, running = false;
    let w = 0, h = 0, dpr = 1;
    let rockets = [];
    let particles = [];
    let launchTimer = 0;
    const palette = ["#ffe4b5", "#fce5cf", "#ffcb88", "#f7b2a6", "#ffd6cc", "#fff2db"];

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function launchRocket(targetX, targetY) {
      const x = typeof targetX === "number" ? targetX : w * (0.12 + Math.random() * 0.76);
      const startY = h + 10;
      const peakY = typeof targetY === "number" ? targetY : h * (0.12 + Math.random() * 0.34);
      const color = palette[Math.floor(Math.random() * palette.length)];
      rockets.push({
        x,
        y: startY,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -(Math.sqrt(2 * 0.14 * Math.max(120, startY - peakY)) + Math.random() * 0.4),
        peakY,
        color,
        trail: []
      });
    }

    function explode(x, y, color) {
      const count = 34 + Math.floor(Math.random() * 18);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.4 + Math.random() * 3.1;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          size: 1.5 + Math.random() * 2,
          color: Math.random() > 0.25 ? color : "#fff7e6",
          gravity: 0.042
        });
      }
      // Subtle glowing core flash
      particles.push({
        x, y, vx: 0, vy: 0,
        alpha: 0.65, decay: 0.06,
        size: 16, color, gravity: 0, isFlash: true
      });
    }

    function step() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);

      launchTimer--;
      if (launchTimer <= 0 && rockets.length < 3) {
        launchRocket();
        launchTimer = 42 + Math.floor(Math.random() * 44);
      }

      // Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.14;

        for (let t = 0; t < r.trail.length; t++) {
          const p = r.trail[t];
          ctx.globalAlpha = (t / r.trail.length) * 0.55;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }

        if (r.vy >= -0.4 || r.y <= r.peakY) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isFlash ? p.size * p.alpha : p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(step);
    }

    function init() {
      canvas = document.getElementById("fireworksCanvas");
      if (!canvas) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      ctx = canvas.getContext("2d");
      resize();
      window.addEventListener("resize", resize);

      // Bonus: tap/click background on Screen 1 to launch an extra firework
      document.addEventListener("pointerdown", (e) => {
        if (!running) return;
        if (e.target.closest("button, a, .receipt")) return;
        launchRocket(e.clientX, Math.min(e.clientY, h * 0.65));
      });
    }

    function start() {
      if (!canvas || !ctx) return;
      if (running) {
        // Trigger a celebratory double burst on replay
        launchRocket(w * 0.18, h * 0.22);
        launchRocket(w * 0.82, h * 0.2);
        return;
      }
      running = true;
      canvas.classList.add("is-active");
      rockets = [];
      particles = [];
      launchTimer = 28;
      // Opening celebratory bursts flanking the receipt
      setTimeout(() => running && launchRocket(w * 0.16, h * 0.22), 260);
      setTimeout(() => running && launchRocket(w * 0.84, h * 0.18), 520);
      step();
    }

    function stop() {
      if (!running) return;
      running = false;
      if (canvas) canvas.classList.remove("is-active");
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (ctx) ctx.clearRect(0, 0, w, h);
    }

    return { init, start, stop };
  })();

  /* =========================
     2. CRISP 4-SIDED SERRATED RECEIPT CLIP-PATH
     ========================= */
  function buildZigZagPolygon(width, height, tooth = 14, depth = 8, flatTop = false) {
    if (width <= 0 || height <= 0) return "none";

    const pts = [];
    let cols = Math.max(8, Math.round(width / tooth));
    if (cols % 2 !== 0) cols += 1;
    const stepX = width / cols;
    let rows = Math.max(8, Math.round(height / tooth));
    if (rows % 2 !== 0) rows += 1;
    const stepY = height / rows;

    // Top edge (left -> right)
    if (flatTop) {
      pts.push(`0px 0px`);
      pts.push(`${width}px 0px`);
    } else {
      for (let i = 0; i <= cols; i++) {
        const x = i * stepX;
        const y = i % 2 === 0 ? depth : 0;
        pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
      }
    }

    // Right edge (top -> bottom)
    for (let j = 1; j <= rows; j++) {
      const y = j * stepY;
      const x = j % 2 === 0 ? width - depth : width;
      pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
    }

    // Bottom edge (right -> left)
    for (let i = cols - 1; i >= 0; i--) {
      const x = i * stepX;
      const y = i % 2 === 0 ? height - depth : height;
      pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
    }

    // Left edge (bottom -> top)
    for (let j = rows - 1; j >= 1; j--) {
      const y = j * stepY;
      const x = j % 2 === 0 ? depth : 0;
      pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
    }

    return `polygon(${pts.join(", ")})`;
  }

  function applySerratedEdges() {
    document.querySelectorAll(".receipt").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const flatTop = el.dataset.topFlat === "true";
      el.style.clipPath = buildZigZagPolygon(rect.width, rect.height, 18, 8.5, flatTop);
    });
  }

  /* =========================
     3. TYPEWRITER ENGINE
     ========================= */
  function stopTyping() {
    if (activeTypingTimer) {
      clearTimeout(activeTypingTimer);
      activeTypingTimer = null;
    }
  }

  function renderFullParagraphs(container, paragraphs) {
    container.innerHTML = "";
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      container.appendChild(p);
    });
  }

  function typeParagraphs(container, paragraphs, speedMs, onDone) {
    stopTyping();
    container.innerHTML = "";

    let pIdx = 0;
    let cIdx = 0;
    let currentP = document.createElement("p");
    const cursor = document.createElement("span");
    cursor.className = "type-cursor";
    currentP.appendChild(cursor);
    container.appendChild(currentP);

    let finished = false;
    function finishAll() {
      if (finished) return;
      finished = true;
      stopTyping();
      renderFullParagraphs(container, paragraphs);
      if (onDone) onDone();
    }

    // Clicking the body instantly finishes the typing
    container.onclick = finishAll;

    function tick() {
      if (finished) return;
      const text = paragraphs[pIdx];
      if (cIdx < text.length) {
        const ch = text.charAt(cIdx);
        cursor.insertAdjacentText("beforebegin", ch);
        cIdx++;
        const delay = ch === "." || ch === "," ? speedMs * 4.2 : speedMs;
        activeTypingTimer = setTimeout(tick, delay);
      } else {
        pIdx++;
        if (pIdx < paragraphs.length) {
          cIdx = 0;
          currentP = document.createElement("p");
          currentP.appendChild(cursor);
          container.appendChild(currentP);
          applySerratedEdges();
          activeTypingTimer = setTimeout(tick, speedMs * 8);
        } else {
          cursor.remove();
          finished = true;
          activeTypingTimer = null;
          if (onDone) onDone();
        }
      }
    }

    tick();
  }

  /* =========================
     4. SCREEN NAVIGATION
     ========================= */
  function showScreen(targetId) {
    if (currentScreenId === targetId) return;
    stopTyping();

    document.querySelectorAll(".screen").forEach((s) => {
      s.classList.remove("screen--active");
    });

    const next = document.getElementById(targetId);
    if (!next) return;
    next.classList.add("screen--active");
    currentScreenId = targetId;

    window.scrollTo({ top: 0, behavior: "smooth" });
    if (targetId === "screen-printer") {
      Fireworks.start();
    } else {
      Fireworks.stop();
    }
    requestAnimationFrame(() => {
      applySerratedEdges();
      if (targetId === "screen-letter" && !letterTyped) {
        letterTyped = true;
        const body = document.getElementById("letterBody");
        const sig = document.getElementById("letterSignature");
        sig.textContent = CFG.letter.signature;
        sig.classList.remove("letter-signature--visible");
        typeParagraphs(body, CFG.letter.paragraphs, 14, () => {
          sig.classList.add("letter-signature--visible");
          applySerratedEdges();
        });
      }
    });
  }

  /* =========================
     5. POPULATE ALL CONTENT FROM CONFIG
     ========================= */
  function populateContent() {
    // Intro
    document.getElementById("introHeading1").textContent = CFG.intro.headingLine1;
    document.getElementById("introHeading2").textContent = CFG.intro.headingLine2;

    // Hub
    document.getElementById("hubTitle").textContent = CFG.hub.title;
    document.getElementById("hubSubtitle").textContent = CFG.hub.subtitle;

    // Wrapped
    document.getElementById("wrappedTitle").textContent = CFG.wrapped.title;
    document.getElementById("wrappedSubtitle").textContent = CFG.wrapped.subtitle;
    const statsWrap = document.getElementById("wrappedStats");
    statsWrap.innerHTML = CFG.wrapped.stats
      .map(
        (s, idx) => `
      <div class="stat-card" role="button" tabindex="0" data-stat-idx="${idx}" title="Tap me!">
        <div class="stat-card__header">${escapeHtml(s.label)}</div>
        <div class="stat-card__value">${escapeHtml(s.value)}</div>
      </div>`
      )
      .join("");

    statsWrap.querySelectorAll(".stat-card").forEach((card) => {
      const trigger = () => {
        card.classList.remove("is-popped");
        void card.offsetWidth;
        card.classList.add("is-popped");
        spawnWrappedRain(Number(card.dataset.statIdx));
      };
      card.addEventListener("click", trigger);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });

    document.getElementById("soundtrackTitle").textContent = CFG.wrapped.soundtrackTitle;
    const tracksWrap = document.getElementById("soundtrackTracks");
    tracksWrap.innerHTML = CFG.wrapped.tracks
      .map(
        (t) => `
      <div class="track-card">
        <img class="track-card__cover" src="${escapeHtml(t.cover)}" alt="${escapeHtml(t.alt)}" />
        <div class="track-card__artist">${escapeHtml(t.artist)}</div>
      </div>`
      )
      .join("");

    // Highlights
    document.getElementById("highlightsTitle").textContent = CFG.highlights.title;
    document.getElementById("highlightsSubtitle").textContent = CFG.highlights.subtitle;
    buildCarouselDots();
    renderSlide(0, false);

    // Bucket List
    document.getElementById("bucketTitle").textContent = CFG.bucketList.title;
    document.getElementById("bucketSubtitle").textContent = CFG.bucketList.subtitle;
    renderBucketList();

    // Letter & Song
    document.getElementById("letterTitle").textContent = CFG.letter.title;
    document.getElementById("letterSubtitle").textContent = CFG.letter.subtitle;
    document.getElementById("songDisplayTitle").textContent = CFG.letter.song.title;
    document.getElementById("songArtistTag").textContent = CFG.letter.song.artist;
    document.getElementById("vinylLabel").src = CFG.letter.song.vinylCover;
    const audioEl = document.getElementById("audioPlayer");
    if (audioEl && CFG.letter.song.audioSrc) {
      audioEl.src = CFG.letter.song.audioSrc;
    }
  }

  /* =========================
     5B. WRAPPED STAT RAIN GIMMICKS
     ========================= */
  const DOOM_SVG = `
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <!-- Green cloak hood -->
      <path d="M10 40 C10 14, 22 4, 32 4 C42 4, 54 14, 54 40 L58 58 C48 62, 16 62, 6 58 Z" fill="#1e6b3a" stroke="#0d3b1e" stroke-width="2.5"/>
      <!-- Hood inner shadow -->
      <path d="M18 38 C18 18, 25 11, 32 11 C39 11, 46 18, 46 38 L44 50 C36 53, 28 53, 20 50 Z" fill="#0e2a17"/>
      <!-- Silver Doctor Doom metal mask -->
      <path d="M21 22 C21 17, 43 17, 43 22 L44 40 C44 46, 38 51, 32 51 C26 51, 20 46, 20 40 Z" fill="#c7d0d6" stroke="#536068" stroke-width="1.8"/>
      <!-- Brow ridge -->
      <path d="M21 27 L32 30 L43 27" fill="none" stroke="#6d7b85" stroke-width="2"/>
      <!-- Glowing eyes -->
      <ellipse cx="26.5" cy="32" rx="3" ry="1.8" fill="#6cff91"/>
      <ellipse cx="37.5" cy="32" rx="3" ry="1.8" fill="#6cff91"/>
      <!-- Metallic mouth grille -->
      <rect x="25" y="39" width="14" height="8" rx="2" fill="#8b969e" stroke="#485258" stroke-width="1.2"/>
      <line x1="28.5" y1="39" x2="28.5" y2="47" stroke="#30383d" stroke-width="1.3"/>
      <line x1="32" y1="39" x2="32" y2="47" stroke="#30383d" stroke-width="1.3"/>
      <line x1="35.5" y1="39" x2="35.5" y2="47" stroke="#30383d" stroke-width="1.3"/>
      <!-- Gold clasp -->
      <circle cx="19" cy="54" r="3.5" fill="#d9a63a" stroke="#6e4e11" stroke-width="1"/>
      <circle cx="45" cy="54" r="3.5" fill="#d9a63a" stroke="#6e4e11" stroke-width="1"/>
    </svg>
  `;

  function getRainLayer() {
    let layer = document.getElementById("rainLayer");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "rainLayer";
      layer.className = "rain-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
    return layer;
  }

  function spawnWrappedRain(statIdx) {
    const layer = getRainLayer();
    const count = 26;

    const presets = {
      0: { items: ["7", "7", "7", "✨", "💛"], className: "rain-drop--seven" },
      1: { items: ["🐠", "🐟", "🪼", "🐢", "🐙", "🦈", "🐚", "🫧"], className: "" },
      2: { items: ["🐷", "🐽", "🐖", "💕", "💗"], className: "" },
      3: { items: ["DOOM", "DOOM", "DOOM", "💚", "⚡"], className: "rain-drop--doom" }
    };

    const preset = presets[statIdx] || presets[0];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      const token = preset.items[Math.floor(Math.random() * preset.items.length)];
      el.className = "rain-drop";

      if (token === "DOOM") {
        el.classList.add("rain-drop--doom");
        el.innerHTML = DOOM_SVG;
        el.style.setProperty("--size", `${34 + Math.random() * 20}px`);
      } else {
        if (token === "7") {
          el.classList.add("rain-drop--seven");
          el.style.setProperty("--size", `${28 + Math.random() * 22}px`);
        } else {
          el.style.setProperty("--size", `${24 + Math.random() * 18}px`);
        }
        el.textContent = token;
      }

      const x = Math.random() * 94 + 2;
      const delay = Math.random() * 0.85;
      const dur = 1.9 + Math.random() * 1.45;
      const drift = (Math.random() - 0.5) * 90;
      const r0 = (Math.random() - 0.5) * 40;
      const r1 = r0 + (Math.random() - 0.5) * 260;

      el.style.setProperty("--x", `${x.toFixed(1)}%`);
      el.style.setProperty("--delay", `${delay.toFixed(2)}s`);
      el.style.setProperty("--dur", `${dur.toFixed(2)}s`);
      el.style.setProperty("--drift", `${drift.toFixed(0)}px`);
      el.style.setProperty("--r0", `${r0.toFixed(0)}deg`);
      el.style.setProperty("--r1", `${r1.toFixed(0)}deg`);

      layer.appendChild(el);
      setTimeout(() => el.remove(), (delay + dur + 0.15) * 1000);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* =========================
     6. HIGHLIGHTS CAROUSEL
     ========================= */
  function buildCarouselDots() {
    const dotsWrap = document.getElementById("carouselDots");
    dotsWrap.innerHTML = "";
    CFG.highlights.slides.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "carousel-dot";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", `Go to photo ${idx + 1}`);
      btn.addEventListener("click", () => renderSlide(idx, true));
      dotsWrap.appendChild(btn);
    });
  }

  function renderSlide(index, animate) {
    const slides = CFG.highlights.slides;
    currentSlide = (index + slides.length) % slides.length;
    const item = slides[currentSlide];
    const img = document.getElementById("slideImage");
    const cap = document.getElementById("slideCaption");

    const swap = () => {
      img.src = item.image;
      img.alt = item.alt;
      cap.textContent = item.caption;
      img.classList.remove("is-switching");
      cap.style.opacity = "1";
    };

    if (animate) {
      img.classList.add("is-switching");
      cap.style.opacity = "0.2";
      setTimeout(swap, 150);
    } else {
      swap();
    }

    document.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
      dot.classList.toggle("carousel-dot--active", idx === currentSlide);
      dot.setAttribute("aria-selected", String(idx === currentSlide));
    });
  }

  function initCarouselControls() {
    document.getElementById("btnPrevSlide").addEventListener("click", () => renderSlide(currentSlide - 1, true));
    document.getElementById("btnNextSlide").addEventListener("click", () => renderSlide(currentSlide + 1, true));

    // Touch swipe support
    const frame = document.getElementById("polaroidTouch");
    let startX = null;
    frame.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    frame.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) {
        renderSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1, true);
      }
      startX = null;
    }, { passive: true });

    // Keyboard arrow support
    window.addEventListener("keydown", (e) => {
      if (currentScreenId !== "screen-highlights") return;
      if (e.key === "ArrowLeft") renderSlide(currentSlide - 1, true);
      if (e.key === "ArrowRight") renderSlide(currentSlide + 1, true);
    });
  }

  /* =========================
     7. INTERACTIVE BUCKET LIST
     ========================= */
  function loadBucketState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveBucketState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function renderBucketList() {
    const ul = document.getElementById("bucketListContainer");
    const state = loadBucketState();
    ul.innerHTML = "";

    CFG.bucketList.items.forEach((text, idx) => {
      const li = document.createElement("li");
      li.className = "bucket-item";
      if (state[idx] === "done") li.classList.add("is-done");
      if (state[idx] === "skipped") li.classList.add("is-skipped");

      li.innerHTML = `
        <span class="bucket-item__text" title="${escapeHtml(text)}">${escapeHtml(text)}</span>
        <div class="bucket-item__actions">
          <button class="bucket-btn bucket-btn--check" type="button" aria-label="Mark done: ${escapeHtml(text)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </button>
          <button class="bucket-btn bucket-btn--skip" type="button" aria-label="Skip: ${escapeHtml(text)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      `;

      const [checkBtn, skipBtn] = li.querySelectorAll(".bucket-btn");
      checkBtn.addEventListener("click", () => {
        const s = loadBucketState();
        s[idx] = s[idx] === "done" ? undefined : "done";
        saveBucketState(s);
        li.classList.toggle("is-done", s[idx] === "done");
        li.classList.remove("is-skipped");
      });

      skipBtn.addEventListener("click", () => {
        const s = loadBucketState();
        s[idx] = s[idx] === "skipped" ? undefined : "skipped";
        saveBucketState(s);
        li.classList.toggle("is-skipped", s[idx] === "skipped");
        li.classList.remove("is-done");
      });

      ul.appendChild(li);
    });
  }

  /* =========================
     8. MUSIC DECK / LOCAL MP3 PLAYER + CD DISC
     ========================= */
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function resetAudioPlayer() {
    const deck = document.getElementById("musicDeck");
    const audio = document.getElementById("audioPlayer");
    const playBtn = document.getElementById("audioPlayBtn");
    const fill = document.getElementById("audioProgressFill");
    const curEl = document.getElementById("audioCurrentTime");
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    if (deck) deck.classList.remove("is-playing");
    if (playBtn) playBtn.setAttribute("aria-label", "Play song");
    if (fill) fill.style.width = "0%";
    if (curEl) curEl.textContent = "0:00";
  }

  function initMusicDeck() {
    const deck = document.getElementById("musicDeck");
    const audio = document.getElementById("audioPlayer");
    const playBtn = document.getElementById("audioPlayBtn");
    const vinylToggle = document.getElementById("vinylToggle");
    const progress = document.getElementById("audioProgress");
    const fill = document.getElementById("audioProgressFill");
    const curEl = document.getElementById("audioCurrentTime");
    const durEl = document.getElementById("audioDuration");

    if (!audio || !playBtn) return;

    const togglePlay = () => {
      if (audio.paused) {
        audio.play().catch(() => {
          // Playback blocked by browser — leave UI paused
          deck.classList.remove("is-playing");
        });
      } else {
        audio.pause();
      }
    };

    playBtn.addEventListener("click", togglePlay);
    vinylToggle.addEventListener("click", togglePlay);
    vinylToggle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        togglePlay();
      }
    });

    audio.addEventListener("play", () => {
      deck.classList.add("is-playing");
      playBtn.setAttribute("aria-label", "Pause song");
    });

    audio.addEventListener("pause", () => {
      deck.classList.remove("is-playing");
      playBtn.setAttribute("aria-label", "Play song");
    });

    audio.addEventListener("loadedmetadata", () => {
      durEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {
      if (!audio.duration) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      fill.style.width = `${pct.toFixed(2)}%`;
      curEl.textContent = formatTime(audio.currentTime);
      progress.setAttribute("aria-valuenow", String(Math.round(pct)));
    });

    audio.addEventListener("ended", () => {
      deck.classList.remove("is-playing");
      playBtn.setAttribute("aria-label", "Play song");
      fill.style.width = "0%";
      curEl.textContent = "0:00";
    });

    // Seek on tap/click along the progress bar
    progress.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = progress.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * audio.duration;
    });
  }

  /* =========================
     9. WIRE UP NAVIGATION
     ========================= */
  function initNavigation() {
    // Cover -> Intro letter (stays inside printer receipt)
    document.getElementById("btnToIntro").addEventListener("click", () => {
      document.getElementById("pane-cover").classList.remove("printer-pane--active");
      document.getElementById("pane-intro").classList.add("printer-pane--active");
      applySerratedEdges();

      if (!introTyped) {
        introTyped = true;
        const body = document.getElementById("introBody");
        typeParagraphs(body, CFG.intro.paragraphs, 18, () => applySerratedEdges());
      }
    });

    // Intro -> Hub
    document.getElementById("btnToHub").addEventListener("click", () => {
      showScreen("screen-hub");
    });

    // Hub tiles -> Gift screens
    document.querySelectorAll(".gift-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        showScreen(tile.dataset.target);
      });
    });

    // Back star buttons -> Hub
    document.querySelectorAll("[data-back]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showScreen(btn.dataset.back);
      });
    });

    // Hub replay button -> Full clean reset to very first screen (no saved session state)
    const btnBackToStart = document.getElementById("btnBackToStart");
    if (btnBackToStart) {
      btnBackToStart.addEventListener("click", () => {
        stopTyping();

        // Clear saved bucket list state & re-render fresh
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        renderBucketList();

        // Reset typewriter flags & text containers so both letters re-type fresh
        introTyped = false;
        letterTyped = false;
        const introBody = document.getElementById("introBody");
        const letterBody = document.getElementById("letterBody");
        const letterSig = document.getElementById("letterSignature");
        if (introBody) introBody.innerHTML = "";
        if (letterBody) letterBody.innerHTML = "";
        if (letterSig) letterSig.classList.remove("letter-signature--visible");

        // Reset Highlights carousel back to slide 1
        renderSlide(0, false);

        // Reset local MP3 player & spinning disc
        resetAudioPlayer();

        // Reset Screen 1 printer pane & replay slide-down animation
        document.getElementById("pane-intro").classList.remove("printer-pane--active");
        document.getElementById("pane-cover").classList.add("printer-pane--active");
        const printerWrap = document.getElementById("printerReceiptWrap");
        if (printerWrap) {
          printerWrap.style.animation = "none";
          void printerWrap.offsetHeight;
          printerWrap.style.animation = "";
        }

        showScreen("screen-printer");
      });
    }
  }

  /* =========================
     INIT
     ========================= */
  document.addEventListener("DOMContentLoaded", () => {
    initBokeh();
    Fireworks.init();
    Fireworks.start();
    populateContent();
    initCarouselControls();
    initMusicDeck();
    initNavigation();
    applySerratedEdges();

    let resizeRaf = null;
    const scheduleEdges = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(applySerratedEdges);
    };

    window.addEventListener("resize", scheduleEdges);

    // Keep jagged edges perfectly synced whenever card content grows (e.g. typewriter lines)
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(scheduleEdges);
      document.querySelectorAll(".receipt").forEach((el) => ro.observe(el));
    }

    // Re-sync after web fonts finish loading
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleEdges);
    }
  });
})();
