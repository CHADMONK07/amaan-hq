
document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide icons.
    if (window.lucide) {
        window.lucide.createIcons();
    }

    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".primary-navigation");
    const themeToggle = document.querySelector(".theme-toggle");

    // -----------------------------------------
    // THEME MANAGEMENT
    // -----------------------------------------

    const applyTheme = (isLight) => {
        document.body.classList.toggle("light-theme", isLight);

        if (themeToggle) {
            themeToggle.setAttribute("aria-pressed", String(isLight));
            themeToggle.setAttribute(
                "aria-label",
                isLight ? "Switch to dark theme" : "Switch to light theme"
            );
        }
    };

    let savedTheme = null;

    try {
        savedTheme = window.localStorage.getItem("amaans-hq-theme");
    } catch (_error) {
        // Continue without local storage if unavailable.
    }

    applyTheme(savedTheme === "light");

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isLight = !document.body.classList.contains("light-theme");

            applyTheme(isLight);

            try {
                window.localStorage.setItem(
                    "amaans-hq-theme",
                    isLight ? "light" : "dark"
                );
            } catch (_error) {
                // Theme switching still works for the current page.
            }
        });
    }

    // -----------------------------------------
    // MOBILE NAVIGATION
    // -----------------------------------------

    const closeNavigation = () => {
        if (!menuToggle || !navigation) return;

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.innerHTML = '<i data-lucide="menu"></i>';

        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.innerHTML = isOpen
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            if (window.lucide) {
                window.lucide.createIcons();
            }
        });

        // Close navigation after selecting a section.
        navigation.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeNavigation);
        });

        // Close navigation with Escape.
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeNavigation();
            }
        });

        // Close navigation when clicking outside it.
        document.addEventListener("click", (event) => {
            if (
                navigation.classList.contains("open") &&
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeNavigation();
            }
        });
    }

    // -----------------------------------------
    // HEADER SCROLL EFFECT
    // -----------------------------------------

    const updateHeader = () => {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 15);
        }
    };

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    // -----------------------------------------
    // SCROLL REVEAL ANIMATIONS
    // -----------------------------------------

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    // -----------------------------------------
    // ACTIVE NAVIGATION HIGHLIGHT
    // -----------------------------------------

    const sections = document.querySelectorAll("main section[id]");

    const navLinks = document.querySelectorAll(
        ".primary-navigation a[href^='#']"
    );

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        navLinks.forEach((link) => {
                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") ===
                                    `#${entry.target.id}`
                            );
                        });
                    }
                });
            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });
    }

    // -----------------------------------------
    // AUTOMATIC FOOTER YEAR
    // -----------------------------------------

    const year = document.getElementById("current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // -----------------------------------------
    // FLASH MESSAGE MANAGEMENT
    // -----------------------------------------

    document.querySelectorAll(".flash-message").forEach((message) => {
        window.setTimeout(() => {
            message.style.opacity = "0";
            message.style.transform = "translateY(-8px)";
            message.style.transition = "opacity .35s, transform .35s";

            window.setTimeout(() => {
                message.remove();
            }, 400);
        }, 5000);
    });
});
