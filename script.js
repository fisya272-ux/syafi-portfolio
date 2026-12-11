
/* ==========================================
   SYAFI PORTFOLIO PAGE TRANSITION
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const links = document.querySelectorAll(".nav-links a, .btn");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const href = link.getAttribute("href");

            // Ignore special links
            if (
                !href ||
                href.startsWith("#") ||
                href.startsWith("mailto:") ||
                href.startsWith("tel:") ||
                link.hasAttribute("download") ||
                link.target === "_blank" ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
            ) {
                return;
            }

            const destination = new URL(
                href,
                window.location.href
            );

            // Only transition within the same website
            if (
                destination.origin !== window.location.origin ||
                destination.href === window.location.href
            ) {
                return;
            }

            event.preventDefault();

            // Navigate immediately for reduced-motion users
            if (reduceMotion) {
                window.location.href = destination.href;
                return;
            }

            // Start page exit animation
            document.body.classList.add("fade-out");

            // Open next page after animation
            setTimeout(function () {
                window.location.href = destination.href;
            }, 400);

        });

    });

});


/* =========================================
   CINEMATIC PAGE TRANSITION SCRIPT
========================================= */

document.addEventListener("click", function (event) {

    const link = event.target.closest("a[href]");

    if (!link) return;

    // Ignore special clicks and external tabs
    if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        link.target === "_blank" ||
        link.hasAttribute("download")
    ) {
        return;
    }

    const destination = link.getAttribute("href");

    if (
        !destination ||
        destination.startsWith("#") ||
        destination.startsWith("mailto:") ||
        destination.startsWith("tel:") ||
        destination.startsWith("javascript:")
    ) {
        return;
    }

    const targetURL = new URL(destination, window.location.href);

    // Only transition between pages on the same website
    if (targetURL.origin !== window.location.origin) return;

    // Don't animate the current page again
    if (targetURL.href === window.location.href) return;

    event.preventDefault();

    // Prevent repeated clicks
    if (document.body.classList.contains("page-leaving")) return;

    document.body.classList.add("page-leaving");

    // Navigate after curtain covers the screen
    setTimeout(function () {
        window.location.href = targetURL.href;
    }, 650);

});

/* =========================================
   CINEMATIC INTRO CONTROLLER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("introScreen");

    if (!intro) return;

    // Prevent scrolling during intro
    document.body.style.overflow = "hidden";

    // Start cinematic exit after loading
    setTimeout(function () {

        intro.classList.add("intro-exit");

        // Remove intro after animation
        setTimeout(function () {

            intro.remove();
            document.body.style.overflow = "";

        }, 1000);

    }, 3500);

});

document.addEventListener("DOMContentLoaded", () => {

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(
        ".fav-section .section-heading, " +
        ".fav-music-card, " +
        ".fav-movie-card, " +
        ".fav-club-section .section-heading, " +
        ".club-card, " +
        ".fav-ending"
    );

    // Make elements visible first as a safe fallback
    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.08
        });

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => {
            element.classList.add("show");
        });
    }

    // 3D MOVIE POSTER EFFECT
    if (window.matchMedia("(pointer: fine)").matches) {

        document.querySelectorAll(".fav-movie-card").forEach(card => {
            const poster = card.querySelector(".movie-poster");

            if (!poster) return;

            card.addEventListener("mousemove", event => {
                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX = (rect.height / 2 - y) / 30;
                const rotateY = (x - rect.width / 2) / 30;

                poster.style.transform =
                    `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener("mouseleave", () => {
                poster.style.transform =
                    "perspective(1000px) rotateX(0) rotateY(0)";
            });
        });
    }

});
