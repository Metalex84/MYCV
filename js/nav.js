"use strict";

const header = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
const sections = navLinks
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);

if (header && sections.length) {
    let framePending = false;

    function updateActiveSection() {
        const marker = header.getBoundingClientRect().height + 48;
        let activeSection = sections[0];

        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= marker) {
                activeSection = section;
            }
        });

        // La última sección puede ser más corta que la ventana.
        if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) {
            activeSection = sections[sections.length - 1];
        }

        navLinks.forEach((link) => {
            if (link.hash === `#${activeSection.id}`) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
        framePending = false;
    }

    function scheduleUpdate() {
        if (!framePending) {
            window.requestAnimationFrame(updateActiveSection);
            framePending = true;
        }
    }

    function measureHeader() {
        document.documentElement.style.setProperty("--header-height", `${Math.ceil(header.getBoundingClientRect().height)}px`);
        scheduleUpdate();
    }

    if ("ResizeObserver" in window) {
        new ResizeObserver(measureHeader).observe(header);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measureHeader, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("load", measureHeader);
    measureHeader();
}
