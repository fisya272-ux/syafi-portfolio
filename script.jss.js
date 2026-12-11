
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


/* =================================
   SLIDE PAGE TRANSITION SCRIPT
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const links = document.querySelectorAll(
        '.nav-links a[href$=".html"], a.btn[href$=".html"]'
    );

    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const destination = link.getAttribute("href");

            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                link.target === "_blank"
            ) {
                return;
            }

            if (!destination) return;

            event.preventDefault();

            document.body.classList.add("page-leaving");

            setTimeout(function () {
                window.location.href = destination;
            }, 400);

        });

    });

});
