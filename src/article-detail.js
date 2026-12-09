document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("[data-header]");
    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const closeButton = document.querySelector("[data-mobile-close]");
    const mobileLinks = document.querySelectorAll("[data-mobile-link]");
    const progressBar = document.querySelector("[data-reading-progress]");
    const article = document.querySelector("[data-article-body]");
    const toc = document.querySelector("[data-toc]");
    const tocToggle = document.querySelector("[data-toc-toggle]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

    const updateProgress = () => {
        if (!article || !progressBar) return;
        const articleTop = article.getBoundingClientRect().top + window.scrollY;
        const distance = Math.max(article.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(1, Math.max(0, (window.scrollY - articleTop + 120) / distance));
        progressBar.style.width = `${progress * 100}%`;
        header?.classList.toggle("site-header--scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    tocToggle?.addEventListener("click", () => {
        const isOpen = toc?.classList.toggle("is-open") || false;
        tocToggle.setAttribute("aria-expanded", String(isOpen));
    });
    toc?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
        if (window.innerWidth < 1101 && toc?.classList.contains("is-open")) {
            toc.classList.remove("is-open");
            tocToggle?.setAttribute("aria-expanded", "false");
        }
    }));

    const tocLinks = Array.from(toc?.querySelectorAll("a") || []);
    const headings = tocLinks.map((link) => document.getElementById(link.getAttribute("href")?.slice(1))).filter(Boolean);
    if (headings.length && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            tocLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
        }), { rootMargin: "-18% 0px -68% 0px" });
        headings.forEach((heading) => observer.observe(heading));
    }

    document.querySelectorAll("[data-copy-code]").forEach((button) => button.addEventListener("click", async () => {
        const code = button.closest(".article-code")?.querySelector("code")?.textContent || "";
        try { await navigator.clipboard.writeText(code); button.textContent = "کپی شد"; window.setTimeout(() => { button.textContent = "کپی"; }, 1600); } catch { button.textContent = "کپی نشد"; }
    }));
    document.querySelector("[data-copy-link]")?.addEventListener("click", async (event) => {
        const button = event.currentTarget;
        try { await navigator.clipboard.writeText(window.location.href); button.textContent = "لینک کپی شد"; window.setTimeout(() => { button.textContent = "کپی لینک"; }, 1800); } catch { button.textContent = "کپی نشد"; }
    });
    document.querySelectorAll("[data-share]").forEach((link) => link.addEventListener("click", (event) => {
        event.preventDefault();
        const shareUrl = link.href.replace("ARTICLE_URL", encodeURIComponent(window.location.href));
        window.open(shareUrl, "share-window", "noopener,noreferrer,width=620,height=520");
    }));
    if (reduceMotion) document.documentElement.style.scrollBehavior = "auto";
});