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
        (s) => `
      <div class="stat-card">
        <div class="stat-card__header">${escapeHtml(s.label)}</div>
        <div class="stat-card__value">${escapeHtml(s.value)}</div>
      </div>`
      )
      .join("");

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
    document.getElementById("songDisplayTitle").textContent = `${CFG.letter.song.artist} - ${CFG.letter.song.title}`;
    document.getElementById("songArtistTag").textContent = CFG.letter.song.artist;
    document.getElementById("vinylLabel").src = CFG.letter.song.vinylCover;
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
     8. MUSIC DECK / YOUTUBE EMBED + VINYL
     ========================= */
  function initMusicDeck() {
    const deck = document.getElementById("musicDeck");
    const facade = document.getElementById("ytFacade");
    const slot = document.getElementById("ytIframeSlot");
    const vinylToggle = document.getElementById("vinylToggle");

    facade.addEventListener("click", () => {
      const id = encodeURIComponent(CFG.letter.song.youtubeId);
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
      iframe.title = `${CFG.letter.song.artist} - ${CFG.letter.song.title}`;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;

      facade.hidden = true;
      slot.hidden = false;
      slot.innerHTML = "";
      slot.appendChild(iframe);
      deck.classList.add("is-playing");
    });

    const toggleSpin = () => deck.classList.toggle("is-playing");
    vinylToggle.addEventListener("click", toggleSpin);
    vinylToggle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleSpin();
      }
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

    // Hub replay button -> Very first screen (happy new year printer receipt)
    const btnBackToStart = document.getElementById("btnBackToStart");
    if (btnBackToStart) {
      btnBackToStart.addEventListener("click", () => {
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
