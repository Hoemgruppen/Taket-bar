(function () {
    'use strict';

    // ===== SEASON BADGE =====
    function updateSeasonBadges() {
        var now = new Date();
        var month = now.getMonth() + 1; // 1-12
        var isOpen = month >= 5 && month <= 9;

        var heroEl = document.getElementById('heroSeasonBadge');
        var navEl = document.getElementById('navSeasonBadge');

        if (isOpen) {
            heroEl.textContent = 'Åpent nå — mai til september';
            heroEl.className = 'hero-season-badge open';
            navEl.textContent = 'Åpent nå';
            navEl.className = 'nav-season-badge open';
        } else {
            heroEl.textContent = 'Vi åpner igjen i mai';
            heroEl.className = 'hero-season-badge closed';
            navEl.textContent = 'Sesong: mai–sept';
            navEl.className = 'nav-season-badge closed';
        }
    }

    // ===== NAVBAR SCROLL =====
    var navbar = document.getElementById('navbar');

    function onScroll() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // ===== MOBILE MENU =====
    var hamburger = document.getElementById('hamburger');
    var navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', function () {
        var isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ===== FADE-IN ON SCROLL =====
    var fadeElements = document.querySelectorAll('.fade-in');

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(function (el) {
        observer.observe(el);
    });

    // ===== BOOKING FORM =====
    var form = document.getElementById('bookingForm');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = document.getElementById('name').value.trim();
        var phone = document.getElementById('phone').value.trim();
        var date = document.getElementById('date').value;
        var guests = document.getElementById('guests').value;
        var message = document.getElementById('message').value.trim();

        if (!name || !date || !guests) return;

        var subject = encodeURIComponent('Bordbestilling — Taket Uteservering');
        var body = encodeURIComponent(
            'Hei!\n\n' +
            'Jeg ønsker å reservere bord på Taket.\n\n' +
            'Navn: ' + name + '\n' +
            'Telefon: ' + (phone || 'Ikke oppgitt') + '\n' +
            'Dato: ' + date + '\n' +
            'Antall gjester: ' + guests + '\n' +
            (message ? 'Melding: ' + message + '\n' : '') +
            '\nMvh,\n' + name
        );

        window.location.href = 'mailto:firmapost@hoemgruppen.no?subject=' + subject + '&body=' + body;
    });

    // ===== FOOTER YEAR =====
    var yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // ===== INIT =====
    updateSeasonBadges();
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();
