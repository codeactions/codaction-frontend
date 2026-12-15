document.addEventListener("DOMContentLoaded", () => {
    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const closeButton = document.querySelector("[data-mobile-close]");
    const mobileLinks = document.querySelectorAll("[data-mobile-link]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setMenuState = (isOpen) => {
        if (!mobileMenu || !mobileToggle) return;
        mobileMenu.classList.toggle("is-open", isOpen);
        mobileMenu.setAttribute("aria-hidden", String(!isOpen));
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("overflow-hidden", isOpen);
    };

    mobileToggle?.addEventListener("click", () => setMenuState(mobileMenu?.getAttribute("aria-hidden") === "true"));
    closeButton?.addEventListener("click", () => setMenuState(false));
    mobileLinks.forEach((link) => link.addEventListener("click", () => setMenuState(false)));

    document.querySelector("[data-back-to-top]")?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });

    const revealItems = document.querySelectorAll("[data-about-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
});
