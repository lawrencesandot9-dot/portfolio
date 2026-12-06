document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Spring physics shared by the card hover interactions (Anime.js v4 API).
    const springEase = anime.createSpring({ mass: 1, stiffness: 80, damping: 10, velocity: 0 });

    // 0. Respect the user's motion preference.
    if (!prefersReducedMotion) {
        anime.animate('.status-dot', {
            scale: [1, 1.45],
            duration: 900,
            ease: 'inOutSine',
            loop: true,
            alternate: true
        });

        // 1. Initial load: slow, staggered fade-in up.
        anime.animate('.stagger-item', {
            translateY: [30, 0],
            opacity: [0, 1],
            duration: 1300,
            delay: anime.stagger(140),
            ease: 'outCubic'
        });

        anime.animate('.stagger-card-item', {
            translateY: [30, 0],
            opacity: [0, 1],
            duration: 1100,
            delay: anime.stagger(120, { start: 500 }),
            ease: 'outCubic'
        });
    }

    // 2. Project cards: spring hover + keyboard activation.
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        if (!prefersReducedMotion) {
            card.addEventListener('mouseenter', () => {
                card.classList.add('is-hovered');
                anime.animate(card, { scale: 1.02, ease: springEase });
            });

            card.addEventListener('mouseleave', () => {
                card.classList.remove('is-hovered');
                anime.animate(card, { scale: 1, ease: springEase });
            });
        }

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                card.click();
            }
        });
    });

    // 3. Project detail content.
    const projectData = {
        'nexus': {
            title: 'Nexus — Local AI Agent Workspace',
            meta: 'Solo developer · Python, Flask, JavaScript, Termux',
            sections: [
                { label: 'Problem', text: 'Running AI agents usually means depending on a cloud dashboard and sending every prompt to a third party.' },
                { label: 'What I built', text: 'A PIN-protected Flask workspace that routes prompts through a local FreeLLMAPI gateway, streams responses, and can execute terminal commands as a tool. It also includes a workforce dashboard for agent roles and live system and network telemetry.' },
                { label: 'Result', text: 'The full workspace runs on an Android phone through Termux, with routing, storage, and telemetry kept on-device.' }
            ],
            links: [
                { label: 'Request a walkthrough', href: 'mailto:lawrencesandot9@gmail.com?subject=Nexus%20walkthrough' }
            ]
        },
        'vl-notifier': {
            title: 'VL Notifier — Offline-First Lecturer PWA',
            meta: 'Solo developer · JavaScript, IndexedDB, Service Workers',
            sections: [
                { label: 'Problem', text: 'Lecturers in areas with unreliable internet can miss schedule changes and reminders.' },
                { label: 'What I built', text: 'An installable PWA that caches its app shell with a service worker, stores schedules and reminders in IndexedDB, and keeps working after the first load with no connection.' },
                { label: 'Result', text: 'Schedules and reminders stay available offline, and the app installs to the home screen like a native application.' }
            ],
            links: [
                { label: 'Request a walkthrough', href: 'mailto:lawrencesandot9@gmail.com?subject=VL%20Notifier%20walkthrough' }
            ]
        },
        'zellie-fleurs': {
            title: 'Zellie Fleurs — Floral Boutique & Admin Studio',
            meta: 'Solo developer · PHP 8, SQLite, JavaScript',
            sections: [
                { label: 'Problem', text: 'Small storefronts often ship with weak input handling and no real order workflow.' },
                { label: 'What I built', text: 'A complete boutique: storefront, cart, checkout, order tracking, and an admin studio — with CSRF protection, server-side validation, prepared statements, and a 140+ check automated test suite.' },
                { label: 'Result', text: 'An end-to-end commerce flow that runs comfortably in Termux on Android, with tests covering the critical paths.' }
            ],
            links: [
                { label: 'View the code on GitHub', href: 'https://github.com/lawrencesandot9-dot/zellie-fleurs', external: true }
            ]
        },
        'emberkeep': {
            title: 'Emberkeep — Offline Turn-Based Dungeon Crawler',
            meta: 'Solo developer · Vanilla JS, HTML5, Anime.js, Android APK',
            sections: [
                { label: 'The Problem', text: 'Mobile RPGs usually depend on a connection or a heavy engine, and many browser games stop at a prototype. Emberkeep needed to be a complete, offline run that still felt native on an Android phone.' },
                { label: 'Architecture', text: 'The game separates a pure, dependency-free engine from a thin UI layer. data.js defines every class, skill, enemy, and boss stat; engine.js exposes a deterministic BattleEngine for a single fight and a RunEngine for floors, campfires, merchants, XP, and save/restore; app.js renders state and drives the animation layer.' },
                { label: 'Solution', text: 'Three classes — Knight, Rogue, and Mage — each bring a distinct skill (Shield Bash, Backstab, Fireball), with crits, evasion, burn, and cooldowns resolved by the same engine. Five floors build to a final boss, then endless mode continues the run. Anime.js powers the combat feedback, WebAudio synthesises the sound effects, and the build ships as a signed, offline Android APK.' }
            ],
            links: [
                { label: 'View the code on GitHub', href: 'https://github.com/lawrencesandot9-dot/emberkeep', external: true },
                { label: 'Download the APK', href: 'https://github.com/lawrencesandot9-dot/emberkeep/releases/latest', external: true }
            ]
        },
        'flashgenius': {
            title: 'FlashGenius — AI Flashcards from Messy Notes',
            meta: 'Solo developer · Python, Flet, OpenAI-compatible APIs',
            sections: [
                { label: 'Problem', text: 'Turning raw notes, PDFs, and slide decks into study material is slow and manual.' },
                { label: 'What I built', text: 'A mobile-first Flet app that imports PDF, DOCX, PPTX, XLSX, and image files, then generates multiple-choice, true/false, identification, or mixed flashcards through a local LLM gateway. It includes a 3D flip-card study interface.' },
                { label: 'Result', text: 'One upload produces a ready-to-study deck, and the app can run against a local gateway so notes never need a cloud account.' }
            ],
            links: [
                { label: 'Request a walkthrough', href: 'mailto:lawrencesandot9@gmail.com?subject=FlashGenius%20walkthrough' }
            ]
        }
    };

    const modal = document.getElementById('modal');
    const modalContent = document.querySelector('.modal-content');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.modal-close');

    let lastFocused = null;
    let isClosing = false;

    const renderProject = (data) => {
        const sections = data.sections
            .map(section => `<p class="modal-text"><strong>${section.label}.</strong> ${section.text}</p>`)
            .join('');
        const links = data.links
            .map(link => `<a href="${link.href}"${link.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${link.label}</a>`)
            .join('');
        return `<h3 class="modal-title" id="modal-title">${data.title}</h3>
                <p class="modal-meta">${data.meta}</p>
                ${sections}
                <div class="modal-links">${links}</div>`;
    };

    const openModal = (card, data) => {
        if (modal.classList.contains('active') || isClosing) return;

        lastFocused = card;
        modalBody.innerHTML = renderProject(data);
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');

        if (prefersReducedMotion) {
            modal.style.opacity = '1';
            modalContent.style.opacity = '1';
            modalContent.style.transform = 'none';
            closeBtn.focus();
            return;
        }

        anime.animate(modal, {
            opacity: [0, 1],
            duration: 320,
            ease: 'outQuad'
        });

        anime.animate(modalContent, {
            scale: [0.94, 1],
            opacity: [0, 1],
            duration: 480,
            ease: 'outBack',
            onComplete: () => {
                if (modal.classList.contains('active') && closeBtn) closeBtn.focus();
            }
        });
    };

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            const data = projectData[projectId];
            if (!data) return;
            openModal(card, data);
        });
    });

    const closeModal = () => {
        if (!modal.classList.contains('active') || isClosing) return;
        isClosing = true;

        const finish = () => {
            isClosing = false;
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            modal.style.opacity = '';
            modalContent.style.opacity = '';
            modalContent.style.transform = '';

            if (lastFocused && document.body.contains(lastFocused)) {
                lastFocused.focus();
            }
        };

        if (prefersReducedMotion) {
            finish();
            return;
        }

        anime.animate(modal, {
            opacity: [1, 0],
            duration: 280,
            ease: 'inQuad'
        });

        anime.animate(modalContent, {
            scale: [1, 0.94],
            opacity: [1, 0],
            duration: 240,
            ease: 'inQuad',
            onComplete: finish
        });
    };

    closeBtn.addEventListener('click', closeModal);

    // Clicking the backdrop (but not the content inside it) closes the modal.
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Escape closes the modal from anywhere on the page.
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Keep keyboard focus inside the open dialog.
    modal.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab' || !modal.classList.contains('active')) return;

        const focusable = modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    });
});
