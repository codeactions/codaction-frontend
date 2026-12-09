document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("[data-header]");
    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const closeButton = document.querySelector("[data-mobile-close]");
    const mobileLinks = document.querySelectorAll("[data-mobile-link]");
    const searchInput = document.querySelector("[data-article-search]");
    const filters = document.querySelectorAll("[data-category]");
    const articles = Array.from(document.querySelectorAll("[data-category][data-search]"));
    const countLabel = document.querySelector("[data-results-count]");
    const emptyState = document.querySelector("[data-article-empty]");
    const clearButton = document.querySelector("[data-clear-filters]");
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

    const updateArticles = () => {
        const query = (searchInput?.value || "").trim().toLocaleLowerCase("fa");
        let visibleCount = 0;
        articles.forEach((article) => {
            const matchesCategory = activeCategory === "all" || article.dataset.category === activeCategory;
            const matchesSearch = !query || article.dataset.search.toLocaleLowerCase("fa").includes(query);
            const isVisible = matchesCategory && matchesSearch;
            article.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });
        if (countLabel) countLabel.textContent = `${new Intl.NumberFormat("fa-IR").format(visibleCount)} مقاله`;
        if (emptyState) emptyState.hidden = visibleCount !== 0;
    };

    filters.forEach((filter) => filter.addEventListener("click", () => {
        activeCategory = filter.dataset.category || "all";
        filters.forEach((item) => { const active = item === filter; item.classList.toggle("is-active", active); item.setAttribute("aria-pressed", String(active)); });
        updateArticles();
    }));
    searchInput?.addEventListener("input", updateArticles);
    clearButton?.addEventListener("click", () => { activeCategory = "all"; if (searchInput) searchInput.value = ""; filters.forEach((item) => { const active = item.dataset.category === "all"; item.classList.toggle("is-active", active); item.setAttribute("aria-pressed", String(active)); }); updateArticles(); searchInput?.focus(); });

    const revealItems = document.querySelectorAll("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) revealItems.forEach((item) => item.classList.add("is-visible"));
    else { const observer = new IntersectionObserver((entries, currentObserver) => { entries.forEach((entry) => { if (!entry.isIntersecting) return; entry.target.classList.add("is-visible"); currentObserver.unobserve(entry.target); }); }, { threshold: 0.12 }); revealItems.forEach((item) => observer.observe(item)); }
    updateArticles();
});