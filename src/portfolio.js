document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("[data-header]");
    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const closeButton = document.querySelector("[data-mobile-close]");
    const mobileLinks = document.querySelectorAll("[data-mobile-link]");
    const filters = document.querySelectorAll("[data-category]");
    const projects = document.querySelectorAll("[data-portfolio-project]");
    const countLabel = document.querySelector("[data-portfolio-count]");
    const emptyState = document.querySelector("[data-portfolio-empty]");
    const clearButton = document.querySelector("[data-portfolio-clear]");
    const backToTop = document.querySelector("[data-back-to-top]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeCategory = "all";

    const setMenuState = (isOpen) => {
        if (!mobileMenu || !mobileToggle) return;
        mobileMenu.classList.toggle("is-open", isOpen);
        mobileMenu.setAttribute("aria-hidden", String(!isOpen));
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("overflow-hidden", isOpen);
    };

    mobileToggle?.addEventListener("click", () => setMenuState(mobileToggle.getAttribute("aria-expanded") !== "true"));
    closeButton?.addEventListener("click", () => setMenuState(false));
    mobileMenu?.addEventListener("click", (event) => { if (event.target === mobileMenu) setMenuState(false); });
    mobileLinks.forEach((link) => link.addEventListener("click", () => setMenuState(false)));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenuState(false); });
    window.addEventListener("scroll", () => header?.classList.toggle("site-header--scrolled", window.scrollY > 12), { passive: true });
    backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

    const updateProjects = () => {
        let visibleCount = 0;
        projects.forEach((project) => {
            const categories = (project.dataset.categories || "").split(" ");
            const isVisible = activeCategory === "all" || categories.includes(activeCategory);
            project.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });
        if (countLabel) countLabel.textContent = `${new Intl.NumberFormat("fa-IR").format(visibleCount)} پروژه`;
        if (emptyState) emptyState.hidden = visibleCount !== 0;
    };

    const setActiveFilter = (filter) => {
        activeCategory = filter.dataset.category || "all";
        filters.forEach((item) => {
            const isActive = item === filter;
            item.classList.toggle("is-active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });
        updateProjects();
    };

    filters.forEach((filter) => filter.addEventListener("click", () => setActiveFilter(filter)));
    clearButton?.addEventListener("click", () => setActiveFilter(document.querySelector('[data-category="all"]')));

    const revealItems = document.querySelectorAll("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) revealItems.forEach((item) => item.classList.add("is-visible"));
    else {
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                currentObserver.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => observer.observe(item));
    }
    updateProjects();
});