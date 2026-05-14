/* ══════════════════════════════════════════════════════
   MATIYAS & HERAN — Wedding Invitation Script
══════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────
   SPLASH PARTICLES
────────────────────────────── */
(function spawnParticles() {
    const splash = document.getElementById('splash');
    const colors = ['#c9a96e', '#e8d5a3', '#d4899a', '#ffffff', '#b56576'];
    for (let i = 0; i < 28; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = 4 + Math.random() * 8;
        p.style.cssText = `
            left: ${Math.random() * 100}%;
            width: ${size}px;
            height: ${size}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            animation-duration: ${7 + Math.random() * 9}s;
            animation-delay: ${-Math.random() * 10}s;
        `;
        splash.appendChild(p);
    }
})();

/* ──────────────────────────────
   SPLASH — OPEN INVITATION
────────────────────────────── */
document.getElementById('open-btn').addEventListener('click', () => {
    const splash = document.getElementById('splash');
    splash.classList.add('fade-out');

    setTimeout(() => {
        splash.style.display = 'none';
        const main = document.getElementById('main');
        main.classList.remove('hidden');

        // Kick off scroll reveal after reveal classes are in DOM
        setTimeout(() => {
            initReveal();
            checkAllVisible(); // Trigger anything already in view
        }, 80);

        // Attempt autoplay music
        const music = document.getElementById('bg-music');
        if (music) music.play().catch(() => {});
    }, 1000);
});

/* ──────────────────────────────
   MUSIC TOGGLE
────────────────────────────── */
const musicBtn = document.getElementById('music-btn');
const bgMusic  = document.getElementById('bg-music');
bgMusic.volume = 0.15;

musicBtn.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
        bgMusic.play().catch(() => {});
        musicBtn.classList.remove('paused');
    } else {
        bgMusic.pause();
        musicBtn.classList.add('paused');
    }
});

/* ──────────────────────────────
   SCROLL REVEAL — IntersectionObserver
────────────────────────────── */
let revealObserver;

function initReveal() {
    const targets = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale'
    );

    revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach(el => revealObserver.observe(el));
}

function checkAllVisible() {
    // Elements already in the viewport at load
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
        .forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.92) {
                el.classList.add('visible');
            }
        });
}

/* ──────────────────────────────
   COUNTDOWN TIMER
────────────────────────────── */
const WEDDING_DATE = new Date('June 5, 2026 14:30:00').getTime();

function tickCountdown() {
    const diff = WEDDING_DATE - Date.now();
    if (diff <= 0) {
        document.querySelector('.cd-timer').innerHTML =
            '<p style="color:#c9a96e;font-family:Cormorant Garamond,serif;font-size:1.6rem;font-style:italic;grid-column:1/-1;">The Celebration Has Begun! 🎉</p>';
        return;
    }

    const pad = n => String(n).padStart(2, '0');
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    document.getElementById('cd-days').textContent  = pad(d);
    document.getElementById('cd-hours').textContent = pad(h);
    document.getElementById('cd-mins').textContent  = pad(m);
    document.getElementById('cd-secs').textContent  = pad(s);
}

setInterval(tickCountdown, 1000);
tickCountdown();

/* ──────────────────────────────
   GALLERY SLIDER
────────────────────────────── */
let currentSlide = 0;
let autoAdvance;

const slider     = document.getElementById('slider');
const dotsWrap   = document.getElementById('slider-dots');
const totalSlides = slider ? slider.children.length : 0;

function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const d = document.createElement('div');
        d.className = 'dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => goToSlide(i));
        dotsWrap.appendChild(d);
    }
}

function updateDots() {
    dotsWrap.querySelectorAll('.dot').forEach((d, i) =>
        d.classList.toggle('active', i === currentSlide)
    );
}

function goToSlide(n) {
    currentSlide = ((n % totalSlides) + totalSlides) % totalSlides;
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    updateDots();
    resetAutoAdvance();
}

function resetAutoAdvance() {
    clearInterval(autoAdvance);
    autoAdvance = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

document.getElementById('sl-prev').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('sl-next').addEventListener('click', () => goToSlide(currentSlide + 1));

// Touch / swipe
let touchStartX = 0;
slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
slider.addEventListener('touchend',   e => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 44) goToSlide(currentSlide + (dx > 0 ? 1 : -1));
}, { passive: true });

buildDots();
resetAutoAdvance();

/* ──────────────────────────────
   TOGGLE BUTTON GROUPS
────────────────────────────── */
function bindToggleGroup(groupId, hiddenId) {
    const grp    = document.getElementById(groupId);
    const hidden = document.getElementById(hiddenId);
    if (!grp || !hidden) return;

    grp.querySelectorAll('.tog').forEach(btn => {
        btn.addEventListener('click', () => {
            grp.querySelectorAll('.tog').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            hidden.value = btn.dataset.val;
        });
    });
}

bindToggleGroup('attend-group', 'attendance');
bindToggleGroup('relation-group', 'relationship');

/* ──────────────────────────────
   RSVP FORM SUBMIT
────────────────────────────── */
document.getElementById('rsvp-submit').addEventListener('click', () => {
    const name       = document.getElementById('guest-name').value.trim();
    const attendance = document.getElementById('attendance').value;
    const response   = document.getElementById('rsvp-response');
    const qrWrap     = document.getElementById('qr-wrap');

    // Validation
    if (!name) {
        response.innerHTML = `
            <p style="color:#b56576;font-family:'Jost',sans-serif;font-size:.88rem;font-weight:500;margin-top:8px;">
                Please enter your full name to continue.
            </p>`;
        document.getElementById('guest-name').focus();
        return;
    }

    /* ── ATTENDING ── */
    if (attendance === 'yes') {
        response.innerHTML = `
            <p style="
                color:#3d2040;
                font-family:'Cormorant Garamond',serif;
                font-size:1.25rem;
                font-style:italic;
                line-height:1.7;
                margin-bottom:.4rem;
            ">
                Thank you, <strong>${name}</strong>!
            </p>
            <p style="
                color:#9e8a94;
                font-family:'Jost',sans-serif;
                font-size:.85rem;
                font-weight:300;
                letter-spacing:.5px;
            ">
                Your RSVP has been received. We can't wait to celebrate with you! 🥂
            </p>`;

        qrWrap.style.display = 'block';
        qrWrap.innerHTML = `
            <p class="qr-label">Your Event Pass</p>
            <div id="qrcode"></div>`;

        new QRCode(document.getElementById('qrcode'), {
            text: `Matiyas & Heran Wedding\nJune 5, 2026\nEthiopian Skylight Hotel, Addis Ababa\nGuest: ${name}`,
            width: 200, height: 200,
            colorDark: '#3d2040', colorLight: '#ffffff'
        });

    /* ── NOT ATTENDING ── */
    } else {
        response.innerHTML = '';
        qrWrap.style.display = 'none';
        qrWrap.innerHTML = '';

        response.innerHTML = `
            <div class="missed-card">
                <div class="missed-icon">💌</div>
                <h3>You Will Be Missed</h3>
                <p>
                    We completely understand, <strong>${name}</strong>.<br>
                    Your love and support means the world to us, even from afar.
                    We appreciate your warm wishes so much.
                </p>
                <p class="missed-verse">"Present in spirit, always in our hearts."</p>
            </div>`;
    }
});
