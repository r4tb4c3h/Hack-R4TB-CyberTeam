/**
 * R4TB CyberTeam — To Be Continued
 * Efek kecil biar halaman terasa hidup: jam, glitch, dan "terminal" mengetik.
 */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  // ---------- JAM ----------
  const clockEl = $('clock');
  const footTimeEl = $('foot-time');

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateClock() {
    const now = new Date();
    const h = pad(now.getHours());
    const m = pad(now.getMinutes());
    const s = pad(now.getSeconds());
    const t = `${h}:${m}:${s}`;
    if (clockEl) clockEl.textContent = t;
    if (footTimeEl) footTimeEl.textContent = `${h}:${m}`;
  }

  // ---------- GLITCH ----------
  const glitchEl = document.querySelector('.glitch');

  function triggerGlitch() {
    if (!glitchEl) return;
    // hormati preferensi reduced motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    glitchEl.classList.add('glitching');
    // durasi singkat, lalu bersih
    const dur = 120 + Math.random() * 140;
    setTimeout(() => glitchEl.classList.remove('glitching'), dur);
  }

  function scheduleGlitch() {
    // glitch sesekali, acak tapi nggak norak
    const next = 2200 + Math.random() * 4200;
    setTimeout(() => {
      triggerGlitch();
      // kadang dobel glitch cepat
      if (Math.random() > 0.6) {
        setTimeout(triggerGlitch, 180 + Math.random() * 120);
      }
      scheduleGlitch();
    }, next);
  }

  // ---------- TERMINAL TYPING ----------
  const typingEl = $('typing-cmd');
  const footMsgEl = $('terminal-foot-msg');
  const pendingEl = $('pending-text');

  const commands = [
    { cmd: 'echo "stay tuned..."', msg: 'menunggu perintah berikutnya...' },
    { cmd: 'ping r4tb.online -c 1', msg: 'koneksi aman. situs utama aktif.' },
    { cmd: 'ls ./next_project', msg: 'direktori masih disiapkan...' },
    { cmd: 'cat ./status.log', msg: 'status: to_be_continued' },
    { cmd: 'whois r4tb --motto', msg: 'Running For The Best.' }
  ];

  let cmdIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let typingTimer = null;

  function typeLoop() {
    if (!typingEl) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      typingEl.textContent = commands[0].cmd;
      return;
    }

    const current = commands[cmdIndex].cmd;

    if (!deleting) {
      // mengetik
      charIndex++;
      typingEl.textContent = current.slice(0, charIndex);
      if (footMsgEl) footMsgEl.textContent = 'mengetik...';

      if (charIndex >= current.length) {
        // selesai ngetik, jeda sebelum hapus
        if (footMsgEl) footMsgEl.textContent = commands[cmdIndex].msg;
        deleting = true;
        typingTimer = setTimeout(typeLoop, 2200);
        return;
      }
      typingTimer = setTimeout(typeLoop, 38 + Math.random() * 55);
    } else {
      // menghapus
      charIndex--;
      typingEl.textContent = current.slice(0, Math.max(0, charIndex));

      if (charIndex <= 0) {
        deleting = false;
        cmdIndex = (cmdIndex + 1) % commands.length;
        typingTimer = setTimeout(typeLoop, 450);
        return;
      }
      typingTimer = setTimeout(typeLoop, 22 + Math.random() * 25);
    }
  }

  // ---------- STATUS PENDING (kedip halus) ----------
  function animatePending() {
    if (!pendingEl) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const states = ['to_be_continued', 'to_be_continued.', 'to_be_continued..', 'to_be_continued...'];
    let i = 0;
    setInterval(() => {
      i = (i + 1) % states.length;
      pendingEl.textContent = states[i];
    }, 700);
  }

  // ---------- REVEAL HALUS SAAT LOAD ----------
  function revealOnLoad() {
    const targets = [
      document.querySelector('.eyebrow'),
      document.querySelector('.hero__title'),
      document.querySelector('.hero__lead'),
      document.querySelector('.hero__tbc'),
      document.querySelector('.hero__actions'),
      document.querySelector('.terminal'),
      document.querySelector('.strip'),
      document.querySelector('.footer')
    ].filter(Boolean);

    targets.forEach((el) => el.classList.add('reveal'));

    // stagger
    targets.forEach((el, i) => {
      setTimeout(() => el.classList.add('is-visible'), 80 + i * 90);
    });
  }

  // ---------- INIT ----------
  function init() {
    updateClock();
    setInterval(updateClock, 1000);
    revealOnLoad();
    scheduleGlitch();
    animatePending();
    // mulai ngetik setelah sedikit delay
    setTimeout(typeLoop, 900);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
