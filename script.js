/* =====================================================================
   NADHIF AZHAR - NEO-BRUTALISM INTERACTIVE ENGINE
   Interactive Filters • Scrubbable Audio Player • Retro OS Lightbox
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------------------------------
    // 0. WELCOME ENTRY GATE (100% RELIABLE AUDIO START ON ALL DEVICES)
    // -----------------------------------------------------------------
    const welcomeGate = document.getElementById('welcomeGate');
    const enterWithMusicBtn = document.getElementById('enterWithMusicBtn');

    // -----------------------------------------------------------------
    // 1. TOP SCROLL PROGRESS, STICKY NAV & ACTIVE SECTION TRACKING
    // -----------------------------------------------------------------
    const nav = document.getElementById('siteNav');
    const progressBar = document.getElementById('scrollProgress');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
    const sections = document.querySelectorAll('header[id], section[id], footer[id]');

    const onScroll = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressBar && max > 0) {
            progressBar.style.width = `${(y / max) * 100}%`;
        }
        if (nav) {
            nav.classList.toggle('scrolled', y > 10);
        }

        let currentId = '';
        sections.forEach((sec) => {
            if (y >= sec.offsetTop - 160) {
                currentId = sec.id;
            }
        });

        navAnchors.forEach((a) => {
            a.classList.toggle('is-active', a.getAttribute('href') === `#${currentId}`);
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.innerHTML = isOpen
                ? '<i class="fas fa-xmark" aria-hidden="true"></i>'
                : '<i class="fas fa-bars" aria-hidden="true"></i>';
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
            });
        });
    }

    // -----------------------------------------------------------------
    // 2. RETRO PORTRAIT WINDOW CONTROLS (Tilt Toggle & Maximize)
    // -----------------------------------------------------------------
    const portraitWindow = document.getElementById('portraitWindow');
    const tiltToggleDot = document.getElementById('tiltToggleDot');
    const maximizeDot = document.getElementById('maximizeDot');
    const heroPortraitTrigger = document.getElementById('heroPortraitTrigger');

    if (portraitWindow && tiltToggleDot) {
        tiltToggleDot.addEventListener('click', () => {
            portraitWindow.classList.toggle('is-straight');
        });
    }

    if (maximizeDot && heroPortraitTrigger) {
        maximizeDot.addEventListener('click', () => {
            heroPortraitTrigger.click();
        });
    }

    // -----------------------------------------------------------------
    // 3. INTERACTIVE RETRO AUDIO PLAYER WITH SCRUBBABLE TIMELINE
    // -----------------------------------------------------------------
    const audio = document.getElementById('bgMusic');
    const retroPlayer = document.getElementById('retroPlayer');
    const musicBtn = document.getElementById('musicToggleBtn');
    const musicIcon = document.getElementById('musicIcon');
    const playerTime = document.getElementById('playerTime');
    const progressTrack = document.getElementById('playerProgress');
    const progressFill = document.getElementById('playerProgressFill');

    const formatTime = (sec) => {
        if (!Number.isFinite(sec)) return '0:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (audio && musicBtn) {
        audio.volume = 0.45;
        let userPaused = false;

        audio.addEventListener('play', () => {
            if (retroPlayer) retroPlayer.classList.add('is-playing');
            if (musicIcon) musicIcon.className = 'fas fa-pause';
            musicBtn.setAttribute('aria-pressed', 'true');
            musicBtn.setAttribute('aria-label', 'Jeda musik');
            sessionStorage.setItem('music_playing', '1');
        });

        audio.addEventListener('pause', () => {
            if (retroPlayer) retroPlayer.classList.remove('is-playing');
            if (musicIcon) musicIcon.className = 'fas fa-play';
            musicBtn.setAttribute('aria-pressed', 'false');
            musicBtn.setAttribute('aria-label', 'Putar musik');
            if (userPaused) {
                sessionStorage.setItem('music_playing', '0');
            }
        });

        audio.addEventListener('timeupdate', () => {
            if (audio.duration && progressFill) {
                progressFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
            }
            if (playerTime) {
                playerTime.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
            }
            if (!audio.paused) {
                sessionStorage.setItem('music_time', String(audio.currentTime));
            }
        });

        const saveAudioBeforeLeave = () => {
            sessionStorage.setItem('music_time', String(audio.currentTime || 0));
            sessionStorage.setItem('music_playing', audio.paused ? '0' : '1');
        };
        window.addEventListener('pagehide', saveAudioBeforeLeave);
        window.addEventListener('beforeunload', saveAudioBeforeLeave);

        audio.addEventListener('loadedmetadata', () => {
            if (playerTime) {
                playerTime.textContent = `0:00 / ${formatTime(audio.duration)}`;
            }
        });

        // Putar otomatis saat halaman dibuka; jika ditahan Autoplay Policy browser,
        // langsung putar otomatis pada sentuhan/klik/tombol pertama di mana saja (capture phase).
        const unlockEvents = ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click'];
        let unlockBound = false;

        const removeUnlockListeners = () => {
            if (!unlockBound) return;
            unlockBound = false;
            unlockEvents.forEach((ev) => document.removeEventListener(ev, unlockAutoplay, true));
        };

        const bindUnlockListeners = () => {
            if (unlockBound || userPaused) return;
            unlockBound = true;
            unlockEvents.forEach((ev) => document.addEventListener(ev, unlockAutoplay, { capture: true, passive: true }));
        };

        const unlockAutoplay = (e) => {
            if (userPaused) {
                removeUnlockListeners();
                return;
            }
            if (e && musicBtn.contains(e.target)) {
                removeUnlockListeners();
                return;
            }
            audio.muted = false;
            audio.play().then(removeUnlockListeners).catch(() => {});
        };

        const tryAutoplay = () => {
            if (userPaused || !audio.paused) return;
            audio.muted = false;
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise
                    .then(() => removeUnlockListeners())
                    .catch(() => bindUnlockListeners());
            }
        };

        const dismissWelcomeGate = (shouldPlay) => {
            sessionStorage.setItem('portfolio_entered', '1');
            if (welcomeGate) {
                welcomeGate.classList.add('is-dismissed');
            }
            document.body.classList.remove('gate-locked');

            if (shouldPlay) {
                userPaused = false;
                audio.muted = false;
                const p = audio.play();
                if (p !== undefined) {
                    p.then(() => removeUnlockListeners()).catch(() => bindUnlockListeners());
                }
            } else {
                userPaused = true;
                removeUnlockListeners();
                audio.pause();
            }
        };

        if (enterWithMusicBtn) {
            enterWithMusicBtn.addEventListener('click', () => dismissWelcomeGate(true));
        }

        // Jika sudah pernah masuk di sesi ini (misal kembali dari halaman Sosial Media),
        // langsung lanjutkan lagu dari detik terakhir tanpa menampilkan welcome screen lagi.
        const gateSkipped = document.documentElement.classList.contains('skip-welcome');
        const savedTime = parseFloat(sessionStorage.getItem('music_time') || '0');
        const wasPlaying = sessionStorage.getItem('music_playing') !== '0';

        if (gateSkipped || !welcomeGate) {
            sessionStorage.setItem('portfolio_entered', '1');
            const seekAndResume = () => {
                if (Number.isFinite(savedTime) && savedTime > 0 && (!audio.duration || savedTime < audio.duration)) {
                    try { audio.currentTime = savedTime; } catch {}
                }
                if (wasPlaying) {
                    tryAutoplay();
                } else {
                    userPaused = true;
                }
            };

            if (audio.readyState >= 1) {
                seekAndResume();
            } else {
                audio.addEventListener('loadedmetadata', seekAndResume, { once: true });
                if (wasPlaying) tryAutoplay();
            }
            window.addEventListener('load', () => {
                if (wasPlaying && !userPaused && audio.paused) tryAutoplay();
            }, { once: true });
        }

        musicBtn.addEventListener('click', async () => {
            removeUnlockListeners();
            if (!audio.paused) {
                userPaused = true;
                audio.pause();
                return;
            }
            userPaused = false;
            try {
                await audio.play();
            } catch {
                if (playerTime) playerTime.textContent = 'Klik ulang';
            }
        });

        if (progressTrack) {
            progressTrack.addEventListener('click', (e) => {
                if (!audio.duration) return;
                const rect = progressTrack.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                audio.currentTime = ratio * audio.duration;
            });
        }
    }

    // -----------------------------------------------------------------
    // 4. INTERACTIVE PROJECT CATEGORY FILTER
    // -----------------------------------------------------------------
    const projectFilters = document.querySelectorAll('[data-project-filter]');
    const projectCards = document.querySelectorAll('.project-card[data-category]');

    projectFilters.forEach((btn) => {
        btn.addEventListener('click', () => {
            const selected = btn.dataset.projectFilter;
            projectFilters.forEach((b) => b.classList.toggle('is-active', b === btn));
            projectCards.forEach((card) => {
                const match = selected === 'all' || card.dataset.category === selected;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    // -----------------------------------------------------------------
    // 5. INTERACTIVE FUTSAL TOURNAMENT YEAR FILTER
    // -----------------------------------------------------------------
    const yearFilters = document.querySelectorAll('[data-year-filter]');
    const expCards = document.querySelectorAll('.exp-card[data-year]');

    yearFilters.forEach((btn) => {
        btn.addEventListener('click', () => {
            const selected = btn.dataset.yearFilter;
            yearFilters.forEach((b) => b.classList.toggle('is-active', b === btn));
            expCards.forEach((card) => {
                const match = selected === 'all' || card.dataset.year === selected;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    // -----------------------------------------------------------------
    // 6. RETRO OS LIGHTBOX PREVIEW WINDOW
    // -----------------------------------------------------------------
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    if (lightbox && lightboxImg) {
        const closeLightbox = () => {
            lightbox.classList.remove('is-open');
            document.body.style.overflow = '';
        };

        document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
            trigger.addEventListener('click', () => {
                const img = trigger.querySelector('img');
                if (!img) return;
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                if (lightboxTitle) {
                    lightboxTitle.textContent = 'Pratinjau';
                }
                if (lightboxCaption) {
                    lightboxCaption.textContent = trigger.dataset.caption || img.alt;
                }
                lightbox.classList.add('is-open');
                document.body.style.overflow = 'hidden';
            });
        });

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
        });
    }

    // -----------------------------------------------------------------
    // 6B. SOSIAL MEDIA OVERLAY MODAL (KEEPS AUDIO PLAYING SEAMLESSLY)
    // -----------------------------------------------------------------
    const socialModal = document.getElementById('socialModal');
    const socialModalClose = document.getElementById('socialModalClose');
    const socialBackBtn = document.getElementById('socialBackBtn');

    if (socialModal) {
        const openSocialModal = (e) => {
            e.preventDefault();
            socialModal.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        };

        const closeSocialModal = () => {
            socialModal.classList.remove('is-open');
            document.body.style.overflow = '';
        };

        document.querySelectorAll('[data-open-social]').forEach((trigger) => {
            trigger.addEventListener('click', openSocialModal);
        });

        if (socialModalClose) socialModalClose.addEventListener('click', closeSocialModal);
        if (socialBackBtn) socialBackBtn.addEventListener('click', closeSocialModal);
        socialModal.addEventListener('click', (e) => {
            if (e.target === socialModal) closeSocialModal();
        });
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && socialModal.classList.contains('is-open')) closeSocialModal();
        });
    }

    // -----------------------------------------------------------------
    // 7. SMOOTH SCROLL REVEAL
    // -----------------------------------------------------------------
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

        reveals.forEach((el, idx) => {
            el.style.transitionDelay = `${Math.min((idx % 4) * 55, 165)}ms`;
            observer.observe(el);
        });
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // -----------------------------------------------------------------
    // 8. ONE-CLICK COPY EMAIL
    // -----------------------------------------------------------------
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.dataset.email || 'nadhifazhar19@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                const prev = copyEmailBtn.innerHTML;
                copyEmailBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Disalin';
                setTimeout(() => { copyEmailBtn.innerHTML = prev; }, 2000);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    // -----------------------------------------------------------------
    // 9. FORM PESAN ANONIM (WEB3FORMS + TIMEOUT + OPTIONAL REPLY EMAIL)
    // -----------------------------------------------------------------
    const anonForm = document.getElementById('anonMessageForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    const wantReplyToggle = document.getElementById('wantReplyToggle');
    const replyEmailWrap = document.getElementById('replyEmailWrap');
    const senderEmail = document.getElementById('senderEmail');

    if (wantReplyToggle && replyEmailWrap && senderEmail) {
        wantReplyToggle.addEventListener('change', () => {
            const wantsReply = wantReplyToggle.checked;
            replyEmailWrap.hidden = !wantsReply;
            senderEmail.required = wantsReply;
            if (wantsReply) {
                senderEmail.focus();
            } else {
                senderEmail.value = '';
            }
        });
    }

    if (anonForm && formStatus) {
        const setStatus = (type, msg) => {
            formStatus.className = `form-status is-visible is-${type}`;
            formStatus.textContent = msg;
        };

        anonForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            setStatus('loading', 'Mengirim pesan...');
            if (submitBtn) submitBtn.disabled = true;

            const formData = new FormData(anonForm);
            const rawName = (formData.get('name') || '').toString().trim();
            const rawEmail = (formData.get('email') || '').toString().trim();
            const rawMessage = (formData.get('message') || '').toString().trim();
            const accessKey = (formData.get('access_key') || '').toString().trim();
            const wantsReply = Boolean(wantReplyToggle?.checked && rawEmail);

            const payload = {
                access_key: accessKey,
                from_name: rawName || 'Portofolio Nadhif',
                subject: rawName ? `Pesan dari ${rawName} (Portofolio)` : 'Pesan Anonim Baru (Portofolio)',
                name: rawName || 'Anonim',
                message: rawMessage
            };

            if (wantsReply) {
                payload.email = rawEmail;
            }

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 12000);

            try {
                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload),
                    signal: controller.signal
                });
                const json = await res.json();
                if (res.ok && json.success) {
                    setStatus('success', 'Pesan berhasil terkirim!');
                    anonForm.reset();
                    if (replyEmailWrap && senderEmail) {
                        replyEmailWrap.hidden = true;
                        senderEmail.required = false;
                    }
                } else {
                    setStatus('error', 'Gagal: ' + (json.message || 'Terjadi kesalahan.'));
                }
            } catch (err) {
                if (err.name === 'AbortError') {
                    setStatus('error', 'Koneksi terlalu lama (timeout). Silakan coba kirim lagi.');
                } else {
                    setStatus('error', 'Gagal mengirim pesan. Periksa koneksi internet Anda lalu coba lagi.');
                }
                console.error(err);
            } finally {
                clearTimeout(timeoutId);
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
});
