/* =========================================================
   DR. ANJALI — THE 27TH BIRTHDAY EXPERIENCE
   Interactive JavaScript (Zero external paid APIs)
========================================================= */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  /* -------------------------------------------------------
     1. LOADER
  ------------------------------------------------------- */
  const loader = $("#loader");
  const hideLoader = () => {
    if (!loader || loader.classList.contains("is-done")) return;
    loader.classList.add("is-done");
    setTimeout(() => loader.remove(), 650);
  };
  window.addEventListener("load", () => setTimeout(hideLoader, 750));
  setTimeout(hideLoader, 1800); // Safety fallback

  /* -------------------------------------------------------
     2. TOAST HELPER
  ------------------------------------------------------- */
  const toastEl = $("#toast");
  let toastTimer = null;
  function showToast(message, duration = 3000) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-open"), duration);
  }

  /* -------------------------------------------------------
     3. CONFETTI CANVAS ENGINE
  ------------------------------------------------------- */
  const confettiCanvas = $("#confettiCanvas");
  const ctx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  let particles = [];
  let confettiRaf = null;
  const PASTEL_COLORS = [
    "#ff8ab8", "#e85b94", "#c6b1ff", "#8b6ee6",
    "#ffd166", "#ffad82", "#7ee0c0", "#ffffff"
  ];

  function resizeCanvas() {
    if (!confettiCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;
    confettiCanvas.style.width = `${window.innerWidth}px`;
    confettiCanvas.style.height = `${window.innerHeight}px`;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function launchConfetti({ count = 90, originX = window.innerWidth / 2, originY = window.innerHeight * 0.4, spread = 12, gravity = 0.22 } = {}) {
    if (!ctx) return;
    const isPhone = window.innerWidth < 600;
    const actualCount = prefersReducedMotion
      ? Math.min(count, 20)
      : isPhone
        ? Math.min(count, 56)
        : count;
    const shapes = ["rect", "circle", "heart", "ribbon"];

    for (let i = 0; i < actualCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 0.75 + 0.35) * spread;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 5.5 + 2.5),
        size: Math.random() * 7 + 5,
        color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        gravity: gravity + Math.random() * 0.08,
        alpha: 1,
        life: Math.random() * 55 + 75
      });
    }

    if (!confettiRaf) tickConfetti();
  }

  function launchConfettiShower(bursts = 3) {
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        launchConfetti({
          count: 55,
          originX: window.innerWidth * (0.2 + i * 0.3),
          originY: window.innerHeight * 0.25,
          spread: 13
        });
      }, i * 240);
    }
  }

  function tickConfetti() {
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.988;
      p.rotation += p.vRot;
      p.life -= 1;
      p.alpha = Math.max(0, Math.min(1, p.life / 30));

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "ribbon") {
        ctx.fillRect(-p.size, -p.size / 4, p.size * 2, p.size / 2.2);
      } else if (p.shape === "heart") {
        const s = p.size * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.6);
        ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.8, -s * 1.5, 0, -s * 0.5);
        ctx.bezierCurveTo(s * 0.8, -s * 1.5, s * 1.4, -s * 0.4, 0, s * 0.6);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.72);
      }
      ctx.restore();
    });

    particles = particles.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);
    if (particles.length > 0) {
      confettiRaf = requestAnimationFrame(tickConfetti);
    } else {
      confettiRaf = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* -------------------------------------------------------
     4. AMBIENT FLOATING HEARTS / SPARKLES / FLOWERS
  ------------------------------------------------------- */
  const ambientLayer = $("#ambientLayer");
  if (ambientLayer && !prefersReducedMotion) {
    const glyphs = ["💗", "✨", "🌸", "⭐", "🤍", "🎀", "🦷", "💜", "🌷"];
    const total = window.innerWidth < 600 ? 8 : 16;
    for (let i = 0; i < total; i++) {
      const span = document.createElement("span");
      span.className = "ambient-item";
      span.textContent = glyphs[i % glyphs.length];
      span.style.left = `${Math.random() * 96 + 2}%`;
      span.style.fontSize = `${Math.random() * 14 + 14}px`;
      span.style.animationDuration = `${Math.random() * 12 + 13}s`;
      span.style.animationDelay = `${-Math.random() * 20}s`;
      span.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
      span.style.setProperty("--spin", `${(Math.random() - 0.5) * 80}deg`);
      ambientLayer.appendChild(span);
    }
  }

  /* -------------------------------------------------------
     5. WEB AUDIO API "HAPPY BIRTHDAY" MUSIC BOX (OFF BY DEFAULT)
  ------------------------------------------------------- */
  const floatingMusicBtn = $("#floatingMusicBtn");
  const cakeMusicBtn = $("#cakeMusicBtn");
  let audioCtx = null;
  let isMusicPlaying = false;
  let melodyTimer = null;
  let noteIndex = 0;

  // Classic Happy Birthday melody (note freq in Hz, duration in beats)
  const NOTES = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
    G4: 392.00, A4: 440.00, Bb4: 466.16, C5: 523.25
  };
  const BIRTHDAY_MELODY = [
    ["C4", 0.75], ["C4", 0.25], ["D4", 1], ["C4", 1], ["F4", 1], ["E4", 2],
    ["C4", 0.75], ["C4", 0.25], ["D4", 1], ["C4", 1], ["G4", 1], ["F4", 2],
    ["C4", 0.75], ["C4", 0.25], ["C5", 1], ["A4", 1], ["F4", 1], ["E4", 1], ["D4", 1.5],
    ["Bb4", 0.75], ["Bb4", 0.25], ["A4", 1], ["F4", 1], ["G4", 1], ["F4", 2.5]
  ];

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(freq, durationSec, volume = 0.08, type = "triangle") {
    const ac = ensureAudio();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    gain.gain.setValueAtTime(0.0001, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ac.currentTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + durationSec);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + durationSec + 0.02);
  }

  function playChime() {
    if (!isMusicPlaying) return;
    playTone(659.25, 0.16, 0.05, "sine");
    setTimeout(() => playTone(880, 0.22, 0.04, "sine"), 65);
  }

  function scheduleNextNote() {
    if (!isMusicPlaying) return;
    const [note, beats] = BIRTHDAY_MELODY[noteIndex];
    const beatMs = 430;
    const durMs = beats * beatMs;
    playTone(NOTES[note], (durMs / 1000) * 0.92, 0.075, "triangle");
    // Tiny sparkle overtone
    playTone(NOTES[note] * 2, (durMs / 1000) * 0.45, 0.02, "sine");

    noteIndex = (noteIndex + 1) % BIRTHDAY_MELODY.length;
    melodyTimer = setTimeout(scheduleNextNote, durMs + (noteIndex === 0 ? 700 : 25));
  }

  function updateMusicButtons() {
    if (floatingMusicBtn) {
      floatingMusicBtn.classList.toggle("is-playing", isMusicPlaying);
      floatingMusicBtn.setAttribute("aria-pressed", String(isMusicPlaying));
      const label = $(".music-label", floatingMusicBtn);
      if (label) label.textContent = isMusicPlaying ? "Music: ON" : "Music: OFF";
    }
    if (cakeMusicBtn) {
      cakeMusicBtn.classList.toggle("is-playing", isMusicPlaying);
      cakeMusicBtn.setAttribute("aria-pressed", String(isMusicPlaying));
      cakeMusicBtn.textContent = isMusicPlaying ? "🎵 Birthday Music: ON" : "🎵 Birthday Music: OFF";
    }
  }

  function toggleMusic() {
    isMusicPlaying = !isMusicPlaying;
    clearTimeout(melodyTimer);
    if (isMusicPlaying) {
      ensureAudio();
      scheduleNextNote();
      showToast("🎶 Cue the music-box Happy Birthday vibes!");
    } else {
      showToast("🔇 Music paused. Back to peaceful silence.");
    }
    updateMusicButtons();
  }

  floatingMusicBtn?.addEventListener("click", toggleMusic);
  cakeMusicBtn?.addEventListener("click", toggleMusic);

  /* -------------------------------------------------------
     7. SCROLL PROGRESS, STICKY NAV, BACK TO TOP & REVEAL
  ------------------------------------------------------- */
  const progressBar = $("#progressBar");
  const stickyNav = $("#stickyNav");
  const backToTopBtn = $("#backToTopBtn");
  const navLinks = $$(".nav-links a");
  const sections = $$("main section[id]");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    const showChrome = scrollTop > Math.max(260, window.innerHeight * 0.48);
    stickyNav?.classList.toggle("is-visible", showChrome);
    backToTopBtn?.classList.toggle("is-visible", showChrome);

    let currentId = "";
    for (const sec of sections) {
      if (scrollTop >= sec.offsetTop - 180) currentId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === currentId);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Mobile drawer toggle
  const navMenuBtn = $("#navMenuBtn");
  const mobileDrawer = $("#mobileDrawer");
  navMenuBtn?.addEventListener("click", () => {
    const expanded = navMenuBtn.getAttribute("aria-expanded") === "true";
    navMenuBtn.setAttribute("aria-expanded", String(!expanded));
    if (mobileDrawer) mobileDrawer.hidden = expanded;
  });
  $$("#mobileDrawer a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenuBtn?.setAttribute("aria-expanded", "false");
      if (mobileDrawer) mobileDrawer.hidden = true;
    });
  });

  // IntersectionObserver for section reveals
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }

  /* -------------------------------------------------------
     8. SECTION 1 — GRAND ENTRANCE & TOOTH EASTER EGG
  ------------------------------------------------------- */
  const heroToothBtn = $("#heroToothBtn");
  const toothBubble = $("#toothBubble");
  const openSurpriseBtn = $("#openSurpriseBtn");

  const TOOTH_QUIPS = [
    "9/10 dentists agree: I'm the cutest tooth here! ✨",
    "Stop poking me and open your gift! 🎁",
    "Reminder: cake counts as brushing... right?",
    "Happy 27th! Zero cavities allowed today. 🦷",
    "Your brother spent way too long animating me!",
    "Official diagnosis: 100% awesome sister. (Don't tell him I said that.)"
  ];
  let toothQuipIdx = 0;

  heroToothBtn?.addEventListener("click", () => {
    heroToothBtn.classList.remove("is-booped");
    void heroToothBtn.offsetWidth; // Restart animation
    heroToothBtn.classList.add("is-booped");

    if (toothBubble) {
      toothBubble.textContent = TOOTH_QUIPS[toothQuipIdx % TOOTH_QUIPS.length];
      toothBubble.classList.remove("is-pop");
      void toothBubble.offsetWidth;
      toothBubble.classList.add("is-pop");
      toothQuipIdx += 1;
    }

    const rect = heroToothBtn.getBoundingClientRect();
    launchConfetti({
      count: 26,
      originX: rect.left + rect.width / 2,
      originY: rect.top + rect.height * 0.4,
      spread: 8
    });
    playChime();
  });

  openSurpriseBtn?.addEventListener("click", () => {
    const rect = openSurpriseBtn.getBoundingClientRect();
    launchConfetti({
      count: 95,
      originX: rect.left + rect.width / 2,
      originY: rect.top + rect.height / 2,
      spread: 14
    });
    playChime();
    const giftSec = $("#gift");
    if (giftSec) {
      setTimeout(() => {
        giftSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 220);
    }
  });

  /* -------------------------------------------------------
     9. SECTION 2 — INTERACTIVE GIFT BOX
  ------------------------------------------------------- */
  const giftBoxBtn = $("#giftBoxBtn");
  const giftMessage = $("#giftMessage");
  const giftTapLabel = $("#giftTapLabel");
  const rewrapGiftBtn = $("#rewrapGiftBtn");

  function openGift() {
    if (!giftBoxBtn || giftBoxBtn.classList.contains("is-open")) return;
    giftBoxBtn.classList.add("is-open");
    giftBoxBtn.setAttribute("aria-expanded", "true");
    if (giftTapLabel) giftTapLabel.textContent = "UNWRAPPED! 🎉";
    if (giftMessage) giftMessage.hidden = false;

    const rect = giftBoxBtn.getBoundingClientRect();
    launchConfetti({
      count: 140,
      originX: rect.left + rect.width / 2,
      originY: rect.top + 48,
      spread: 15
    });
    setTimeout(() => launchConfetti({
      count: 55,
      originX: rect.left + rect.width / 2,
      originY: rect.top + 38,
      spread: 11
    }), 260);
    playChime();
  }

  giftBoxBtn?.addEventListener("click", () => {
    if (giftBoxBtn.classList.contains("is-open")) {
      const rect = giftBoxBtn.getBoundingClientRect();
      launchConfetti({ count: 60, originX: rect.left + rect.width / 2, originY: rect.top + 50, spread: 12 });
      return;
    }
    openGift();
  });

  rewrapGiftBtn?.addEventListener("click", () => {
    if (!giftBoxBtn) return;
    giftBoxBtn.classList.remove("is-open");
    giftBoxBtn.setAttribute("aria-expanded", "false");
    if (giftTapLabel) giftTapLabel.textContent = "TAP ME 🎁";
    if (giftMessage) giftMessage.hidden = true;
    showToast("🎁 Re-wrapped! Go ahead, pop it again.");
  });

  /* -------------------------------------------------------
     10. SECTION 3 — DENTIST ZONE (5 CERTIFICATES + JOKES)
  ------------------------------------------------------- */
  const CERTIFICATES = [
    {
      no: "CERT-001",
      icon: "🦷",
      title: "Professional Tooth Destroyer... oops, Tooth Saver!",
      note: "Granted after countless dramatic explanations about why we should floss (still not doing it).",
      stamp: "VERIFIED ✓",
      tilt: "-1.5deg",
      bg: "#ffe4ef",
      line: "rgba(232, 91, 148, 0.35)",
      solid: "#ff8ab8"
    },
    {
      no: "CERT-002",
      icon: "😁",
      title: "Official Smile Collector.",
      note: "Side hobby: fixing everyone's confidence while judging their sugar intake silently.",
      stamp: "CONFIRMED",
      tilt: "1.4deg",
      bg: "#efe8ff",
      line: "rgba(127, 98, 204, 0.35)",
      solid: "#a88ff5"
    },
    {
      no: "CERT-003",
      icon: "🛠️",
      title: "Expert in Fixing Teeth, Not Family Problems.",
      note: "Can handle a root canal in peace. Cannot survive a 10-minute sibling debate over dinner.",
      stamp: "100% TRUE",
      tilt: "-1.1deg",
      bg: "#ffeada",
      line: "rgba(255, 140, 82, 0.42)",
      solid: "#ffad82"
    },
    {
      no: "CERT-004",
      icon: "🤕",
      title: "27 Years of Being a Family's Permanent Headache.",
      note: "A rare, irreplaceable, loud-laughing variety. Zero cure discovered by modern medicine.",
      stamp: "LEGALLY BINDING",
      tilt: "1.8deg",
      bg: "#dff7ef",
      line: "rgba(57, 158, 126, 0.35)",
      solid: "#6fd1b2"
    },
    {
      no: "CERT-005",
      icon: "👑",
      title: "Certified Dentist. Uncertified Sister.",
      note: "Degree: 100% legitimate. Elder-sister license: permanently pending review by her brother.",
      stamp: "NO COMMENT",
      tilt: "-1.2deg",
      bg: "#fff3cc",
      line: "rgba(217, 145, 30, 0.38)",
      solid: "#ffd166"
    }
  ];

  const DENTAL_JOKES = [
    "Why did the tooth go to the party? Because it wanted to shine with all the bright minds! ✨",
    "What does a dentist call a bear with no teeth? A gummy bear. (Sorry, I had to.)",
    "Your favourite time of day is obviously tooth-hurty (2:30). Classic.",
    "Why don't siblings ever fight about floss? Because we're too busy fighting over the last slice of cake.",
    "Doctor's warning: brushing once a year does NOT count as a subscription plan.",
    "What did the dentist say to the birthday cake? 'I hate that I love you.'"
  ];

  const certificatesGrid = $("#certificatesGrid");
  const stampCountText = $("#stampCountText");
  const stampProgressFill = $("#stampProgressFill");
  const stampedSet = new Set();

  function updateStampMeter() {
    const count = stampedSet.size;
    if (stampCountText) stampCountText.textContent = `${count} / ${CERTIFICATES.length} Certificates Approved`;
    if (stampProgressFill) stampProgressFill.style.width = `${(count / CERTIFICATES.length) * 100}%`;
    if (count === CERTIFICATES.length) {
      launchConfettiShower(2);
      showToast("🏆 All 5 awards approved! Your clinic license is officially hilarious.");
    }
  }

  if (certificatesGrid) {
    CERTIFICATES.forEach((cert, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "cert-card";
      card.style.setProperty("--tilt", cert.tilt);
      card.style.setProperty("--accent-bg", cert.bg);
      card.style.setProperty("--accent-line", cert.line);
      card.style.setProperty("--accent-solid", cert.solid);
      card.innerHTML = `
        <div class="cert-top">
          <span class="cert-icon" aria-hidden="true">${cert.icon}</span>
          <span class="cert-no">${cert.no}</span>
        </div>
        <h3 class="cert-title">${cert.title}</h3>
        <p class="cert-note">${cert.note}</p>
        <div class="cert-footer">
          <span class="cert-action-label">Tap to stamp</span>
          <span aria-hidden="true">✍️</span>
        </div>
        <span class="cert-stamp" aria-hidden="true">${cert.stamp}</span>
      `;
      card.addEventListener("click", () => {
        const isStamped = card.classList.toggle("is-stamped");
        const label = $(".cert-action-label", card);
        if (isStamped) {
          stampedSet.add(i);
          if (label) label.textContent = "Approved by Dr. Anjali ✓";
          const rect = card.getBoundingClientRect();
          launchConfetti({ count: 18, originX: rect.left + rect.width / 2, originY: rect.top + rect.height / 2, spread: 7 });
          playChime();
        } else {
          stampedSet.delete(i);
          if (label) label.textContent = "Tap to stamp";
        }
        updateStampMeter();
      });
      certificatesGrid.appendChild(card);
    });
  }

  const jokeDispenserBtn = $("#jokeDispenserBtn");
  const jokeSlip = $("#jokeSlip");
  const jokeSlipText = $("#jokeSlipText");
  let jokeIdx = 0;

  jokeDispenserBtn?.addEventListener("click", () => {
    if (!jokeSlip || !jokeSlipText) return;
    const label = $(".joke-slip-label", jokeSlip);
    if (label) label.textContent = `CLINIC JOKE #${(jokeIdx % DENTAL_JOKES.length) + 1}:`;
    jokeSlipText.textContent = DENTAL_JOKES[jokeIdx % DENTAL_JOKES.length];
    jokeSlip.hidden = false;
    jokeSlip.style.animation = "none";
    void jokeSlip.offsetWidth;
    jokeSlip.style.animation = "";
    jokeIdx += 1;
    playChime();
  });

  /* -------------------------------------------------------
     11. SECTION 4 — OUR LITTLE MEMORY LANE (8 REAL PHOTOS)
     Ordered as a childhood → solo → sibling chaos timeline
  ------------------------------------------------------- */
  const MEMORIES = [
    {
      src: "images/WhatsApp%20Image%202026-12-24%20at%208.13.36%20PM4.jpeg",
      w: 720, h: 745,
      alt: "Childhood photograph of Anjali wearing a white dress, pearl necklace, and white hat",
      chapter: "01 • Then",
      title: "The Origin Story",
      tag: "Mini Boss",
      category: "solo",
      caption: "Future dentist already perfecting the innocent smile.",
      ratio: "1 / 1",
      pos: "center 18%",
      rot: "-2.4deg",
      tape: "#ffd0e5",
      tapeRot: "-4deg"
    },
    {
      src: "images/WhatsApp%20Image%202026-12-24%20at%208.13.36%20PM.jpeg",
      w: 532, h: 1152,
      alt: "Anjali smiling by the ocean waves in a pink t-shirt",
      chapter: "02 • Solo",
      title: "Beach Mode",
      tag: "Ocean Vibes",
      category: "solo",
      caption: "Ocean breeze, happy grin, main-character energy.",
      ratio: "3 / 4",
      pos: "center 40%",
      rot: "2.1deg",
      tape: "#dfd2ff",
      tapeRot: "3deg"
    },
    {
      src: "images/WhatsApp%20Image%202026-12-24%20at%208.41.39%20PM.jpeg",
      w: 864, h: 1152,
      alt: "Anjali smiling outdoors surrounded by lush green plants and rocks",
      chapter: "03 • Solo",
      title: "Into the Greenery",
      tag: "Outdoors",
      category: "solo",
      caption: "Natural lighting on point. Photo credit: favourite brother.",
      ratio: "3 / 4",
      pos: "center 20%",
      rot: "-1.8deg",
      tape: "#d4f5e9",
      tapeRot: "-2deg"
    },
    {
      src: "images/WhatsApp%20Image%202026-12-24%20at%208.13.36%20PM3.jpeg",
      w: 960, h: 1280,
      alt: "Anjali smiling in a cream and soft peach saree",
      chapter: "04 • Solo",
      title: "Doctor Who?",
      tag: "Iconic",
      category: "solo",
      caption: "Matching the birthday theme in cream & peach elegance.",
      ratio: "3 / 4",
      pos: "center 14%",
      rot: "2.4deg",
      tape: "#ffe0c2",
      tapeRot: "4deg"
    },
    {
      src: "images/WhatsApp%20Image%202026-12-24%20at%208.13.35%20PM.jpeg",
      w: 720, h: 1280,
      alt: "Black and white sibling selfie with floating heart filter",
      chapter: "05 • Duo",
      title: "Certified Sibling Energy",
      tag: "Selfie",
      category: "duo",
      caption: "Proof we can stand near each other without arguing.",
      ratio: "3 / 4",
      pos: "center 26%",
      rot: "-2.1deg",
      tape: "#ffc8df",
      tapeRot: "2deg"
    },
    {
      src: "images/WhatsApp%20Image%202026-12-24%20at%208.13.36%20PM2.jpeg",
      w: 899, h: 1599,
      alt: "Sibling car selfie in blue outfits with brother wearing sunglasses",
      chapter: "06 • Duo",
      title: "Co-Pilots of Chaos",
      tag: "Drive",
      category: "duo",
      caption: "One very cool brother. One sister silently judging.",
      ratio: "3 / 4",
      pos: "center 32%",
      rot: "1.9deg",
      tape: "#d7ccff",
      tapeRot: "-3deg"
    },
    {
      src: "images/WhatsApp%20Image%202026-12-24%20at%208.13.37%20PM5.jpeg",
      w: 961, h: 1280,
      alt: "Sunny car selfie with brother in sunglasses and Anjali smiling in pink",
      chapter: "07 • Duo",
      title: "Sunlight & Smiles",
      tag: "Good Vibes",
      category: "duo",
      caption: "Two geniuses, one sunlit car, zero regrets.",
      ratio: "3 / 4",
      pos: "center 22%",
      rot: "-1.5deg",
      tape: "#ffe3bf",
      tapeRot: "3deg"
    },
    {
      src: "images/WhatsApp%20Image%202026-12-24%20at%208.16.14%20PM6.jpeg",
      w: 576, h: 1280,
      alt: "Mirror selfie inside a store with Anjali taking the photo on her pink phone",
      chapter: "08 • Recent",
      title: "Mirror-Selfie Paparazzi",
      tag: "Classic",
      category: "duo",
      caption: "When your sister doubles as your reluctant photographer.",
      ratio: "3 / 4",
      pos: "center 26%",
      rot: "2.3deg",
      tape: "#cdeee3",
      tapeRot: "-4deg"
    }
  ];

  MEMORIES.push(...[{"src": "images/upright/family.jpg", "w": 1280, "h": 720, "alt": "Full House photo", "chapter": "09 • Family", "title": "Full House", "tag": "Family", "category": "family", "caption": "The whole squad, one staircase.", "ratio": "4 / 3", "pos": "85% center", "rot": "-1.8deg", "tape": "#ffd0e5", "tapeRot": "3deg"}, {"src": "images/WhatsApp%20Image%202026-12-24%20at%2010.41.05%20PM1.jpeg", "w": 1066, "h": 1600, "alt": "Doctor Loading: 100% photo", "chapter": "10 • Family", "title": "Doctor Loading: 100%", "tag": "Family", "category": "family", "caption": "Awards, certificates and proud faces.", "ratio": "3 / 4", "pos": "center 30%", "rot": "2deg", "tape": "#ffd0e5", "tapeRot": "3deg"}, {"src": "images/upright/balcony.jpg", "w": 1280, "h": 609, "alt": "Balcony Meeting photo", "chapter": "11 • Duo", "title": "Balcony Meeting", "tag": "Siblings", "category": "duo", "caption": "Agenda: absolutely nothing.", "ratio": "4 / 3", "pos": "center", "rot": "-1.8deg", "tape": "#ffd0e5", "tapeRot": "3deg"}, {"src": "images/WhatsApp%20Image%202026-12-24%20at%2010.41.20%20PM4.jpeg", "w": 2296, "h": 4080, "alt": "Cap, Gown & Brother photo", "chapter": "12 • Duo", "title": "Cap, Gown & Brother", "tag": "Siblings", "category": "duo", "caption": "He borrowed the cap. Obviously.", "ratio": "3 / 4", "pos": "center 30%", "rot": "2deg", "tape": "#ffd0e5", "tapeRot": "3deg"}, {"src": "images/WhatsApp%20Image%202026-12-24%20at%2010.41.21%20PM6.jpeg", "w": 1200, "h": 1599, "alt": "Rare Peace Treaty photo", "chapter": "13 • Duo", "title": "Rare Peace Treaty", "tag": "Siblings", "category": "duo", "caption": "A hug with no hidden agenda. Probably.", "ratio": "3 / 4", "pos": "center 30%", "rot": "-1.8deg", "tape": "#ffd0e5", "tapeRot": "3deg"}, {"src": "images/WhatsApp%20Image%202026-12-24%20at%2010.44.29%20PM.jpeg", "w": 652, "h": 1291, "alt": "Little Devils photo", "chapter": "14 • Duo", "title": "Little Devils", "tag": "Siblings", "category": "duo", "caption": "The filter just told the truth.", "ratio": "3 / 4", "pos": "center 30%", "rot": "2deg", "tape": "#ffd0e5", "tapeRot": "3deg"}]);

  const memoryGrid = $("#memoryGrid");
  const memoryDots = $("#memoryDots");
  const galleryViewToggle = $("#galleryViewToggle");
  const swipeHint = $("#swipeHint");
  const filterPills = $$(".filter-pill");
  const heartCounts = new Array(MEMORIES.length).fill(0);

  if (memoryGrid) {
    MEMORIES.forEach((mem, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card";
      card.dataset.category = mem.category;
      card.dataset.index = String(idx);
      card.style.setProperty("--rot", mem.rot);
      card.style.setProperty("--tape-color", mem.tape);
      card.style.setProperty("--tape-rot", mem.tapeRot);
      card.style.setProperty("--ratio", mem.ratio);
      card.style.setProperty("--pos", mem.pos);
      card.setAttribute("aria-label", `Open photo: ${mem.title}`);

      const loadAttrs = idx < 2
        ? `loading="eager" fetchpriority="high" decoding="async"`
        : `loading="lazy" decoding="async"`;

      card.innerHTML = `
        <span class="washi-tape" aria-hidden="true"></span>
        <div class="polaroid-photo-wrap">
          <img src="${mem.src}" width="${mem.w}" height="${mem.h}" alt="${mem.alt}" ${loadAttrs} />
          <div class="photo-fallback" hidden>
            <span>📸</span>
            <p>${mem.title}</p>
          </div>
          <span class="polaroid-zoom-chip">Tap to expand ⤢</span>
        </div>
        <div class="polaroid-body">
          <div class="polaroid-meta">
            <span class="polaroid-chapter">${mem.chapter}</span>
            <span class="polaroid-tag">${mem.tag}</span>
          </div>
          <p class="polaroid-caption">${mem.caption}</p>
        </div>
      `;

      const img = $("img", card);
      const fallback = $(".photo-fallback", card);
      img.addEventListener("error", () => {
        img.hidden = true;
        if (fallback) fallback.hidden = false;
      });

      card.addEventListener("click", () => openLightbox(idx));
      memoryGrid.appendChild(card);
    });
  }

  function renderMemoryDots() {
    if (!memoryDots || !memoryGrid) return;
    const visibleCards = $$(".polaroid-card", memoryGrid).filter((c) => !c.classList.contains("is-hidden"));
    const isCarousel = memoryGrid.classList.contains("is-carousel");
    memoryDots.classList.toggle("is-hidden", !isCarousel || visibleCards.length <= 1);
    memoryDots.innerHTML = "";
    if (!isCarousel) return;

    visibleCards.forEach((card, dotIdx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "memory-dot" + (dotIdx === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", `Go to photo ${dotIdx + 1}`);
      dot.addEventListener("click", () => {
        card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
      memoryDots.appendChild(dot);
    });
  }

  function syncActiveDot() {
    if (!memoryGrid || !memoryDots || !memoryGrid.classList.contains("is-carousel")) return;
    const visibleCards = $$(".polaroid-card", memoryGrid).filter((c) => !c.classList.contains("is-hidden"));
    const dots = $$(".memory-dot", memoryDots);
    if (!visibleCards.length || !dots.length) return;
    const gridCenter = memoryGrid.scrollLeft + memoryGrid.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    visibleCards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const d = Math.abs(cardCenter - gridCenter);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    });
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === bestIdx));
  }

  memoryGrid?.addEventListener("scroll", syncActiveDot, { passive: true });
  renderMemoryDots();

  galleryViewToggle?.addEventListener("click", () => {
    if (!memoryGrid) return;
    const nowCarousel = memoryGrid.classList.toggle("is-carousel");
    galleryViewToggle.setAttribute("aria-pressed", String(!nowCarousel));
    galleryViewToggle.textContent = nowCarousel ? "View All Grid ▦" : "Swipe View ↔";
    if (swipeHint) swipeHint.textContent = nowCarousel ? "← Swipe memories →" : "Showing all Polaroids";
    renderMemoryDots();
  });

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", String(active));
      });
      $$(".polaroid-card").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
      if (memoryGrid) memoryGrid.scrollLeft = 0;
      renderMemoryDots();
    });
  });

  $("#randomMemoryBtn")?.addEventListener("click", () => openLightbox(Math.floor(Math.random() * MEMORIES.length)));

  // Lightbox Modal Logic
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightboxImg");
  const lightboxFallback = $("#lightboxFallback");
  const lightboxTag = $("#lightboxTag");
  const lightboxCounter = $("#lightboxCounter");
  const lightboxTitle = $("#lightboxTitle");
  const lightboxCaption = $("#lightboxCaption");
  const lightboxHeartBtn = $("#lightboxHeartBtn");
  const lightboxHeartCount = $("#lightboxHeartCount");
  let activePhotoIdx = 0;

  function renderLightbox() {
    const mem = MEMORIES[activePhotoIdx];
    if (!mem || !lightboxImg) return;
    lightboxImg.hidden = false;
    if (lightboxFallback) lightboxFallback.hidden = true;
    lightboxImg.src = mem.src;
    lightboxImg.alt = mem.alt;
    lightboxImg.onerror = () => {
      lightboxImg.hidden = true;
      if (lightboxFallback) lightboxFallback.hidden = false;
    };
    if (lightboxTag) lightboxTag.textContent = `${mem.chapter} • ${mem.tag}`;
    if (lightboxCounter) lightboxCounter.textContent = `${activePhotoIdx + 1} / ${MEMORIES.length}`;
    if (lightboxTitle) lightboxTitle.textContent = mem.title;
    if (lightboxCaption) lightboxCaption.textContent = mem.caption;
    if (lightboxHeartCount) lightboxHeartCount.textContent = String(heartCounts[activePhotoIdx]);
  }

  function openLightbox(idx) {
    activePhotoIdx = idx;
    renderLightbox();
    if (lightbox) lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lightboxClose")?.focus();
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    activePhotoIdx = (activePhotoIdx + delta + MEMORIES.length) % MEMORIES.length;
    renderLightbox();
  }

  $("#lightboxClose")?.addEventListener("click", closeLightbox);
  $("#lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
  $("#lightboxNext")?.addEventListener("click", () => stepLightbox(1));
  $("[data-close='lightbox']")?.addEventListener("click", closeLightbox);

  lightboxHeartBtn?.addEventListener("click", () => {
    heartCounts[activePhotoIdx] += 1;
    if (lightboxHeartCount) lightboxHeartCount.textContent = String(heartCounts[activePhotoIdx]);
    const rect = lightboxHeartBtn.getBoundingClientRect();
    launchConfetti({ count: 16, originX: rect.left + rect.width / 2, originY: rect.top, spread: 7 });
    playChime();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Touch swipe inside lightbox
  let touchStartX = 0;
  lightbox?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox?.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 48) stepLightbox(dx > 0 ? -1 : 1);
  }, { passive: true });

  /* -------------------------------------------------------
     12. SECTION 5 — 27 LITTLE SURPRISES
  ------------------------------------------------------- */
  const SURPRISES = [
    "27 years old, still stealing the best food.",
    "Can fix everyone's teeth but can't fix her brother's attitude.",
    "Warning: Extremely professional dentist. Extremely dangerous elder sister.",
    "Your smile is now officially 27 years old.",
    "Floss today, cake tonight. It's called balance.",
    "Congratulations on surviving 27 years of Earth and too many years of me.",
    "May your coffee be strong and your patients actually floss.",
    "Fact: you're my favourite sister. (Don't do the math.)",
    "Officially at the age where 'staying in' sounds like a luxury vacation.",
    "Dr. Anjali: tough on cavities, even tougher during family debates.",
    "Reminder: cake calories don't count on your birthday. Science.",
    "Thank you for making people smile — even when you're rolling your eyes at me.",
    "You still have 100% elder-sister boss energy. Zero discount.",
    "9 out of 10 dentists recommend giving your brother extra cake today.",
    "Wishing you zero cancellations, zero headaches, and 27/10 vibes.",
    "Your superpower: looking calm in a saree while plotting mild chaos.",
    "Level 27 unlocked: back pain patch sold separately.",
    "You're basically the Tooth Fairy with an actual degree.",
    "No matter how old you get, I'm still the cooler sibling. Sorry.",
    "May every patient say 'That didn't hurt at all!' (and mean it).",
    "27 reasons to celebrate — and at least 26 involve dessert.",
    "Plot twist: you're actually pretty awesome. Don't screenshot this.",
    "Here's to louder laughs, better selfies, and zero toothaches.",
    "If wisdom teeth actually brought wisdom, you'd be unstoppable.",
    "Birthday rule #1: you're allowed to ignore group chats all day.",
    "Keep shining brighter than a freshly polished molar! ✨",
    "Happy 27th, Doc! Now pass the cake before I eat it all. 🎂"
  ];

  // [icon, title, type, ...content]. SURPRISES[i] is revealed as each tile's bonus line.
  const UNLOCKS = [
    ["🎭","Drama Queen Certification","hold","Hold to stamp the certificate","Certified. Performance of the year, every year."],
    ["👑","Professional Family Boss","quiz","Who makes the rules at home?",["Me","Also me"],"Correct. There was never another option."],
    ["🦷","Dentist Mode Activated","tap",5,"Polish the tooth","Sparkling! Invoice sent to your brother."],
    ["👒","Childhood Memory Unlocked","pic",0,"Tiny boss, big hat."],
    ["💅","Attitude Level: Unlimited","stat",[["Attitude",100],["Patience with brother",3],["Eye-roll speed",97]]],
    ["🍟","Certified Snack Thief","run","Catch the last snack","Caught! It was mine, by the way."],
    ["🏆","Favourite Sister Award","say","Winner, out of a very competitive field of one."],
    ["🎁","Mystery Memory","blur",13],
    ["🤕","Family’s Permanent Headache","tap",7,"Apply headache balm","No cure found. Keeping you anyway."],
    ["🌟","The Birthday Legend","pic",3,"Legend. Saree edition."],
    ["🍰","Cake Law","pick","Pick a box",["An empty plate. Tragic.","CAKE! First slice is yours.","One (1) brotherly compliment. Expires today."]],
    ["📸","Proud Moment","pic",9,"Fine, this one was seriously impressive."],
    ["🚗","Co-Pilot Licence","quiz","Best road-trip role?",["Navigator","DJ","Sleeping"],"Licence granted. Snacks not included."],
    ["😎","Cool Sibling Test","quiz","Who is the cooler sibling?",["My brother","Me"],"Answer recorded as: your brother."],
    ["🥻","Saree Calm, Inner Chaos","stat",[["Looks calm",99],["Actually plotting",88]]],
    ["🩹","Level 27 Starter Kit","pick","Choose your loot",["Back pain patch.","An early bedtime.","A reusable “I told you so”."]],
    ["🧚","Tooth Fairy Upgrade","tap",4,"Wave the wand","Fairy with a degree. Coins not included."],
    ["🥇","Cooler Sibling Trophy","run","Claim the trophy","You caught it. It still says my name."],
    ["😌","Painless Patient","hold","Hold very still","That didn’t hurt at all! (Meaning it.)"],
    ["🍨","Dessert Inspector","quiz","Birthday calories count?",["No","Absolutely not"],"Science agrees. Brother approves."],
    ["🤫","Secret Compliment","blur",2],
    ["🤳","Selfie Evidence","pic",4,"Exhibit A: we can get along."],
    ["🦉","Wisdom Tooth Scan","stat",[["Wisdom found",12],["Confidence anyway",100]]],
    ["📵","Do Not Disturb Pass","hold","Hold to mute every group chat","Muted. Peace for exactly one day."],
    ["✨","Polished Molar Glow","pic",1,"Shine level: beach."],
    ["🫂","Peace Treaty","pic",12,"Valid until the next argument."],
    ["🎂","Last Slice Negotiation","run","Grab the last slice","Yours. Happy birthday, Doc."]
  ];
  const KEY = "anjali27-unlocked";
  const surprisesGrid = $("#surprisesGrid");
  const banner = $("#surprisesCompleteBanner");
  const um = $("#unlockModal"), umBody = $("#umBody");
  let orderIndices = SURPRISES.map((_, i) => i);
  const openedCards = new Set();
  try { JSON.parse(localStorage.getItem(KEY) || "[]").forEach((i) => openedCards.add(i)); } catch (e) {}
  let soundOn = true, peek = false, lastTile = null;

  function updateSurprisesMeter(celebrate) {
    const n = openedCards.size;
    $("#surprisesCountText").textContent = `${n} / 27 Unlocked`;
    $("#surprisesProgressFill").style.width = `${(n / 27) * 100}%`;
    banner.hidden = n !== 27;
    if (celebrate && n === 27) { launchConfettiShower(4); showToast("👑 All 27 collected! Your final reward is ready."); }
    try { localStorage.setItem(KEY, JSON.stringify([...openedCards])); } catch (e) {}
  }

  function renderSurprises() {
    surprisesGrid.innerHTML = "";
    orderIndices.forEach((i) => {
      const [icon, title] = UNLOCKS[i];
      const done = openedCards.has(i);
      const b = document.createElement("button");
      b.type = "button";
      b.className = `badge b${i % 5}${done ? " is-done" : ""}`;
      b.dataset.i = i;
      b.innerHTML = `<small>${String(i + 1).padStart(2, "0")}</small><span>${done || peek ? icon : "🔒"}</span><em>${done || peek ? title : "Locked"}</em>`;
      b.setAttribute("aria-label", `Achievement ${i + 1}, ${done ? title : "locked"}`);
      b.addEventListener("click", () => openUnlock(i));
      surprisesGrid.appendChild(b);
    });
    updateSurprisesMeter(false);
  }

  const add = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    if (tag === "button") el.type = "button";
    umBody.appendChild(el);
    return el;
  };
  const photo = (n, cls) => {
    const img = add("img", "", cls);
    img.src = MEMORIES[n].src;
    img.alt = MEMORIES[n].alt;
    return img;
  };

  function unlock(i, message) {
    if (message) add("p", message, "um-result");
    add("p", SURPRISES[i], "um-bonus");
    if (openedCards.has(i)) return;
    openedCards.add(i);
    if (soundOn) [659, 880, 1175].forEach((f, k) => setTimeout(() => playTone(f, 0.2, 0.05, "sine"), k * 80));
    launchConfetti({ count: 30, spread: 8 });
    renderSurprises();
    updateSurprisesMeter(true);
  }

  function showModal(icon, title) {
    $("#umIcon").textContent = icon;
    $("#umTitle").textContent = title;
    umBody.innerHTML = "";
    um.hidden = false;
    document.body.style.overflow = "hidden";
    $("#umClose").focus();
  }

  function openUnlock(i) {
    const [icon, title, type, a, b, c] = UNLOCKS[i];
    lastTile = i;
    showModal(icon, title);
    let done = false;
    const finish = (msg) => { if (!done) { done = true; unlock(i, msg); } };
    if (type === "say") finish(a);
    if (type === "pic") { photo(a); finish(b); }
    if (type === "stat") {
      a.forEach(([label, v]) => {
        add("p", `${label}: ${v}%`, "um-label");
        add("div", "", "um-bar").style.setProperty("--v", `${v}%`);
      });
      finish();
    }
    if (type === "quiz") {
      add("p", a);
      b.forEach((o) => add("button", o, "btn btn-soft").addEventListener("click", () => finish(c)));
    }
    if (type === "pick") {
      add("p", a);
      b.forEach((prize, k) => add("button", `🎁 ${k + 1}`, "btn btn-soft").addEventListener("click", () => finish(prize)));
    }
    if (type === "tap") {
      let n = 0;
      const btn = add("button", `${b} (0/${a})`, "btn btn-primary");
      btn.addEventListener("click", () => {
        if (n >= a) return;
        btn.textContent = `${b} (${++n}/${a})`;
        $("#umIcon").style.transform = `scale(${1 + n * 0.08}) rotate(${n % 2 ? 10 : -10}deg)`;
        if (n === a) finish(c);
      });
    }
    if (type === "hold") {
      const btn = add("button", a, "btn btn-primary um-hold");
      let t;
      const start = () => { btn.classList.add("is-holding"); clearTimeout(t); t = setTimeout(() => finish(b), 1200); };
      const stop = () => { btn.classList.remove("is-holding"); clearTimeout(t); };
      btn.addEventListener("pointerdown", start);
      ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => btn.addEventListener(ev, stop));
      btn.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) start(); });
      btn.addEventListener("keyup", stop);
      btn.addEventListener("contextmenu", (e) => e.preventDefault());
    }
    if (type === "run") {
      let n = 0;
      const btn = add("button", a, "btn btn-primary um-run");
      btn.addEventListener("click", () => {
        if (++n > 3) { btn.style.transform = ""; finish(b); return; }
        btn.style.transform = `translateX(${n % 2 ? 45 : -45}px)`;
        btn.textContent = ["Too slow!", "Nope!", "Last chance!"][n - 1];
      });
    }
    if (type === "blur") {
      const img = photo(a, "um-blur");
      const btn = add("button", "Reveal photo", "btn btn-primary");
      btn.addEventListener("click", () => {
        img.classList.remove("um-blur");
        btn.remove();
        finish(i === 7 ? "Evidence of your true form. 😈" : "You’re actually pretty great. Delete after reading.");
      });
    }
  }

  function closeUnlock() {
    um.hidden = true;
    umBody.innerHTML = "";
    $("#umIcon").style.transform = "";
    document.body.style.overflow = "";
    $(`.badge[data-i="${lastTile}"]`)?.focus();
  }
  $("#umClose").addEventListener("click", closeUnlock);
  um.addEventListener("click", (e) => { if (e.target === um) closeUnlock(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !um.hidden) closeUnlock(); });

  $("#finalRewardBtn").addEventListener("click", () => {
    showModal("👑", "Ultimate Sister Award");
    photo(11);
    add("p", "Reward: one day of being right about everything. Terms decided by your brother.", "um-result");
    launchConfettiShower(5);
  });
  $("#soundBtn").addEventListener("click", (e) => {
    soundOn = !soundOn;
    e.currentTarget.textContent = soundOn ? "🔔 Sound on" : "🔕 Sound off";
    e.currentTarget.setAttribute("aria-pressed", String(soundOn));
  });
  $("#shuffleSurprisesBtn").addEventListener("click", () => {
    orderIndices.sort(() => Math.random() - 0.5);
    renderSurprises();
  });
  $("#revealAllSurprisesBtn").addEventListener("click", () => {
    peek = !peek;
    renderSurprises();
    showToast(peek ? "👀 Peeking! Tap each badge to actually unlock it." : "🙈 Hidden again.");
  });
  $("#resetSurprisesBtn").addEventListener("click", () => {
    openedCards.clear();
    peek = false;
    orderIndices = SURPRISES.map((_, i) => i);
    renderSurprises();
    showToast("↺ All 27 locked again!");
  });
  renderSurprises();

  /* -------------------------------------------------------
     13. SECTION 6 — DENTAL EMERGENCY QUIZ
  ------------------------------------------------------- */
  const dentalCases = [
    {
      patient: "The Coffee Enthusiast ☕",
      avatar: "😬",
      problem: "“Doctor, I have stubborn stains from coffee. Can you make my smile sparkle again?”",
      question: "Which is the most appropriate first step?",
      options: ["Professional dental examination and cleaning", "Scrub harder with a hard-bristled brush", "Use a sharp object to scrape the stains", "Stop brushing for a week"],
      answer: 0,
      explanation: "A dentist can assess the stains and recommend suitable professional cleaning. Please don't scrape teeth with sharp objects!",
      reaction: "The coffee lover is ready for a fresh start! ✨"
    },
    {
      patient: "The Popcorn Emergency 🍿",
      avatar: "😣",
      problem: "“A popcorn kernel is stuck between my teeth. I have tried poking it with a pen!”",
      question: "What should this patient use?",
      options: ["A safety pin", "Dental floss, used gently", "A metal fork", "Nothing ever — just ignore it"],
      answer: 1,
      explanation: "Gently use dental floss to clean between teeth. Avoid sharp objects that can injure the gums.",
      reaction: "Kernel crisis averted. Please hide the stationery! 😅"
    },
    {
      patient: "The Sweet-Tooth Fan 🍬",
      avatar: "🫣",
      problem: "“I have a toothache and my dentist found a cavity. Can I fix it with chewing gum?”",
      question: "What is the sensible next step?",
      options: ["Cover it with chewing gum", "Wait until the tooth disappears", "Visit the dentist for an assessment and suitable treatment", "Brush only that tooth once a month"],
      answer: 2,
      explanation: "A dentist must assess the cavity and decide the right treatment. A filling may be appropriate depending on the extent of decay.",
      reaction: "Candy privileges temporarily under review! 🍭"
    },
    {
      patient: "The Nervous New Patient 😳",
      avatar: "🧍",
      problem: "“I came for my regular dental check-up. What will help the dentist examine my mouth?”",
      question: "Which instrument is commonly used for a basic visual examination?",
      options: ["Dental mirror and explorer/probe", "Kitchen spoon", "Paintbrush", "Flashlight from a phone only"],
      answer: 0,
      explanation: "A dental mirror helps view different surfaces, while an appropriate dental probe may help the clinician examine teeth.",
      reaction: "All checked! You survived the dental chair! 🪥"
    },
    {
      patient: "The Brush-and-Rush Champion 🏃",
      avatar: "😁",
      problem: "“I brush for five seconds while running out the door. That's enough, right?”",
      question: "Which daily habit is best?",
      options: ["Brush once a week for five minutes", "Brush twice daily for about two minutes with fluoride toothpaste", "Brush only after eating sweets", "Rinse with water and never brush"],
      answer: 1,
      explanation: "A common recommendation is to brush twice a day for about two minutes using fluoride toothpaste, and clean between teeth daily.",
      reaction: "A+ for effort. Now set that two-minute timer! ⏱️"
    }
  ];

  const de = {
    caseLabel: $("#deCaseLabel"),
    scorePill: $("#deScorePill"),
    progressBar: $("#deProgressBar"),
    progressFill: $("#deProgressFill"),
    quizView: $("#deQuizView"),
    patientStage: $("#dePatientStage"),
    avatar: $("#dePatientAvatar"),
    patientTag: $("#dePatientTag"),
    patientName: $("#dePatientName"),
    problem: $("#deProblemText"),
    options: $("#deOptionsGrid"),
    feedback: $("#deFeedbackBox"),
    feedbackBadge: $("#deFeedbackBadge"),
    reaction: $("#deReactionText"),
    explanation: $("#deExplanationText"),
    next: $("#deNextBtn"),
    results: $("#deResultsView"),
    finalScore: $("#deFinalScore"),
    savedCount: $("#deSavedCount"),
    resultMessage: $("#deResultMessage"),
    certScore: $("#deCertScore"),
    replay: $("#deReplayBtn")
  };
  let deIndex = 0;
  let deScore = 0;
  let deAnswered = false;

  function renderDentalCase() {
    const item = dentalCases[deIndex];
    if (!item || !de.options) return;
    deAnswered = false;
    de.patientStage.classList.remove("is-happy", "is-ouch", "slide-in");
    void de.patientStage.offsetWidth;
    de.patientStage.classList.add("slide-in");
    if (de.quizView) de.quizView.hidden = false;
    if (de.results) de.results.hidden = true;
    if (de.feedback) de.feedback.hidden = true;
    if (de.caseLabel) de.caseLabel.textContent = `Patient ${deIndex + 1} / ${dentalCases.length}`;
    if (de.scorePill) de.scorePill.textContent = `Score: ${deScore} / 100`;
    if (de.progressBar) de.progressBar.setAttribute("aria-valuenow", String(deIndex));
    if (de.progressFill) de.progressFill.style.width = `${(deIndex / dentalCases.length) * 100}%`;
    if (de.avatar) de.avatar.textContent = item.avatar;
    if (de.patientTag) de.patientTag.textContent = `CASE #${deIndex + 1}`;
    if (de.patientName) de.patientName.textContent = item.patient;
    if (de.problem) de.problem.textContent = item.problem;
    de.options.innerHTML = "";
    item.options.map((o, i) => [o, i]).sort(() => Math.random() - 0.5).forEach(([option, idx], pos) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "de-option-card";
      button.innerHTML = `<span class="de-option-icon" aria-hidden="true">🦷</span><span class="de-option-body"><span class="de-option-letter">OPTION ${String.fromCharCode(65 + pos)}</span><span class="de-option-label">${option}</span></span><span class="de-option-status" aria-hidden="true"></span>`;
      button.dataset.i = idx;
      button.addEventListener("click", () => answerDentalCase(idx, button));
      de.options.appendChild(button);
    });
  }

  function answerDentalCase(choice, chosenButton) {
    if (deAnswered) return;
    deAnswered = true;
    const item = dentalCases[deIndex];
    const correct = choice === item.answer;
    if (correct) deScore += 20;

    $$(".de-option-card", de.options).forEach((button) => {
      const idx = Number(button.dataset.i);
      button.disabled = true;
      if (idx === item.answer) {
        button.classList.add("is-correct");
        const status = $(".de-option-status", button);
        if (status) status.textContent = "✓";
      } else if (button === chosenButton) {
        button.classList.add("is-wrong");
        const status = $(".de-option-status", button);
        if (status) status.textContent = "✕";
      } else button.classList.add("is-muted");
    });

    if (de.feedback) de.feedback.hidden = false;
    de.avatar.textContent = correct ? "🤩" : "😵";
    de.patientStage.classList.add(correct ? "is-happy" : "is-ouch");
    if (de.feedbackBadge) de.feedbackBadge.textContent = correct ? "CORRECT! +20 POINTS" : "NOT QUITE!";
    if (de.feedback) {
      de.feedback.classList.toggle("is-correct", correct);
      de.feedback.classList.toggle("is-wrong", !correct);
    }
    if (de.reaction) de.reaction.textContent = item.reaction;
    if (de.explanation) de.explanation.textContent = item.explanation;
    if (de.scorePill) de.scorePill.textContent = `Score: ${deScore} / 100`;
    if (de.next) de.next.textContent = deIndex === dentalCases.length - 1 ? "See My Result 🏆" : "Next Patient →";
    if (correct) {
      const rect = chosenButton.getBoundingClientRect();
      launchConfetti({ count: 28, originX: rect.left + rect.width / 2, originY: rect.top, spread: 7 });
      playChime();
    }
  }

  function showDentalResults() {
    if (de.quizView) de.quizView.hidden = true;
    if (de.results) de.results.hidden = false;
    if (de.progressBar) de.progressBar.setAttribute("aria-valuenow", String(dentalCases.length));
    if (de.progressFill) de.progressFill.style.width = "100%";
    if (de.finalScore) de.finalScore.textContent = String(deScore);
    if (de.savedCount) de.savedCount.textContent = `${deScore / 20} / 5 Patients Saved`;
    if (de.certScore) de.certScore.textContent = `${deScore} / 100`;
    if (de.resultMessage) {
      de.resultMessage.textContent = deScore === 100
        ? "PERFECT SCORE! Dr. Anjali has officially saved the birthday clinic. 👑"
        : deScore >= 60
          ? "Great work, Doc! The clinic is smiling and the cake is waiting. 🎂"
          : "The patients survived, the birthday girl gets cake, and that's what matters. 😂";
    }
    launchConfettiShower(4);
    showToast("🏆 Birthday Dental Superstar certificate unlocked!", 4000);
  }

  de.next?.addEventListener("click", () => {
    if (!deAnswered) return;
    if (deIndex < dentalCases.length - 1) {
      deIndex += 1;
      renderDentalCase();
    } else {
      showDentalResults();
    }
  });

  de.replay?.addEventListener("click", () => {
    deIndex = 0;
    deScore = 0;
    renderDentalCase();
    showToast("🦷 New clinic shift! Five patients need you.");
  });

  renderDentalCase();

  /* -------------------------------------------------------
     14. SECTION 7 — BIRTHDAY CAKE (EXACTLY 27 CANDLES)
  ------------------------------------------------------- */
  const candlesTopRow = $("#candlesTopRow");
  const candlesBottomRow = $("#candlesBottomRow");
  const candlesLitCount = $("#candlesLitCount");
  const blowCandlesBtn = $("#blowCandlesBtn");
  const cakeWishCard = $("#cakeWishCard");
  const balloonsLayer = $("#balloonsLayer");

  const CANDLE_COLORS = ["#ff8ab8", "#a88ff5", "#ffad82", "#5ecfa8", "#ffd166"];
  const allCandles = [];

  function createCandle(i) {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "candle";
    c.style.setProperty("--c-a", CANDLE_COLORS[i % CANDLE_COLORS.length]);
    c.setAttribute("aria-label", `Candle ${i + 1}, lit. Tap to blow out`);
    const flame = document.createElement("span");
    flame.className = "flame";
    flame.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;
    c.appendChild(flame);

    c.addEventListener("click", () => {
      if (c.classList.contains("is-out")) {
        c.classList.remove("is-out");
        c.setAttribute("aria-label", `Candle ${i + 1}, lit. Tap to blow out`);
        updateCandlesState();
      } else {
        extinguishCandle(c, i);
      }
    });
    return c;
  }

  function addSmoke(candle) {
    const puff = document.createElement("span");
    puff.className = "smoke-puff";
    candle.appendChild(puff);
    setTimeout(() => puff.remove(), 900);
  }

  function extinguishCandle(candle, idx) {
    if (candle.classList.contains("is-out")) return;
    candle.classList.add("is-out");
    candle.setAttribute("aria-label", `Candle ${idx + 1}, blown out. Tap to relight`);
    addSmoke(candle);
    updateCandlesState();
  }

  function releaseBalloons() {
    if (!balloonsLayer || prefersReducedMotion) return;
    const colors = ["#ff8ab8", "#c6b1ff", "#ffd166", "#ffad82", "#8de6c9", "#ffb3d1"];
    for (let i = 0; i < 14; i++) {
      const b = document.createElement("span");
      b.className = "balloon";
      b.style.left = `${Math.random() * 92 + 4}%`;
      b.style.setProperty("--b-color", colors[i % colors.length]);
      b.style.setProperty("--b-dur", `${(Math.random() * 2.5 + 4.8).toFixed(2)}s`);
      b.style.setProperty("--b-drift", `${(Math.random() - 0.5) * 90}px`);
      b.style.animationDelay = `${(i * 0.14).toFixed(2)}s`;
      balloonsLayer.appendChild(b);
      setTimeout(() => b.remove(), 8200);
    }
  }

  let alreadyCelebratedAllOut = false;
  function updateCandlesState() {
    const lit = allCandles.filter((c) => !c.classList.contains("is-out")).length;
    if (candlesLitCount) candlesLitCount.textContent = String(lit);

    if (lit === 0) {
      if (blowCandlesBtn) blowCandlesBtn.textContent = "Relight All 27 Candles 🕯️";
      if (cakeWishCard) cakeWishCard.hidden = false;
      if (!alreadyCelebratedAllOut) {
        alreadyCelebratedAllOut = true;
        launchConfettiShower(4);
        releaseBalloons();
        playChime();
        showToast("🎉 Happy 27th Birthday, Dr. Anjali! Wish granted!");
      }
    } else {
      alreadyCelebratedAllOut = false;
      if (blowCandlesBtn) blowCandlesBtn.textContent = `Blow Out ${lit === 27 ? "All 27" : `Remaining ${lit}`} Candles 🌬️`;
      if (cakeWishCard) cakeWishCard.hidden = true;
    }
  }

  if (candlesTopRow && candlesBottomRow) {
    // 12 on top row + 15 on front row = EXACTLY 27 candles!
    for (let i = 0; i < 27; i++) {
      const candle = createCandle(i);
      allCandles.push(candle);
      if (i < 12) candlesTopRow.appendChild(candle);
      else candlesBottomRow.appendChild(candle);
    }
    updateCandlesState();
  }

  blowCandlesBtn?.addEventListener("click", () => {
    const litCandles = allCandles.filter((c) => !c.classList.contains("is-out"));
    if (litCandles.length === 0) {
      // Relight all
      allCandles.forEach((c, idx) => {
        c.classList.remove("is-out");
        c.setAttribute("aria-label", `Candle ${idx + 1}, lit. Tap to blow out`);
      });
      updateCandlesState();
      showToast("🕯️ All 27 candles relit! Make another wish.");
      return;
    }
    // Sweep blow-out animation!
    const wrap = $(".cake-wrap");
    wrap.classList.add("is-windy");
    setTimeout(() => wrap.classList.remove("is-windy"), 1400);
    litCandles.forEach((candle, step) => {
      const origIdx = allCandles.indexOf(candle);
      setTimeout(() => extinguishCandle(candle, origIdx), step * 42);
    });
  });

  /* -------------------------------------------------------
     15. SECTION 8 — PRESCRIPTION & EASTER EGGS
  ------------------------------------------------------- */
  const claimCakeBtn = $("#claimCakeBtn");
  const rxStamp = $("#rxStamp");
  const finePrintBtn = $("#finePrintBtn");
  const finePrintText = $("#finePrintText");

  claimCakeBtn?.addEventListener("click", () => {
    rxStamp?.classList.add("is-stamped");
    const rect = claimCakeBtn.getBoundingClientRect();
    launchConfetti({ count: 90, originX: rect.left + rect.width / 2, originY: rect.top, spread: 13 });
    playChime();
    showToast("🎂 Coupon Activated: 1x Unlimited Cake Slice (Redeem with family!)");
  });

  finePrintBtn?.addEventListener("click", () => {
    if (!finePrintText) return;
    finePrintText.hidden = !finePrintText.hidden;
  });

  // Easter Egg #4: Tap top-nav tooth logo 5 times!
  const navToothEgg = $("#navToothEgg");
  let eggTaps = 0;
  let eggResetTimer = null;
  navToothEgg?.addEventListener("click", () => {
    eggTaps += 1;
    clearTimeout(eggResetTimer);
    eggResetTimer = setTimeout(() => { eggTaps = 0; }, 2200);
    if (eggTaps === 5) {
      eggTaps = 0;
      launchConfettiShower(4);
      playChime();
      showToast("🥚 SECRET FOUND: +100 sibling points to Dr. Anjali! (Still can't redeem them.)", 4200);
    } else if (eggTaps === 3) {
      showToast("👀 Keep tapping... something sparkly is close.");
    }
  });

  // Bonus Konami code Easter egg for desktop!
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let konamiPos = 0;
  document.addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === KONAMI[konamiPos]) {
      konamiPos += 1;
      if (konamiPos === KONAMI.length) {
        konamiPos = 0;
        launchConfettiShower(5);
        showToast("🌈 CHEAT CODE UNLOCKED: Infinite Cake Mode for Dr. Anjali!", 4500);
      }
    } else {
      konamiPos = 0;
    }
  });
})();
