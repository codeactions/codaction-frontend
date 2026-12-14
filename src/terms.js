document.addEventListener("DOMContentLoaded", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const faNumber = new Intl.NumberFormat("fa-IR");

    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const closeButton = document.querySelector("[data-mobile-close]");
    const mobileLinks = document.querySelectorAll("[data-mobile-link]");

    const setMobileMenu = (isOpen) => {
        if (!mobileToggle || !mobileMenu) return;
        mobileMenu.classList.toggle("is-open", isOpen);
        mobileMenu.setAttribute("aria-hidden", String(!isOpen));
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("overflow-hidden", isOpen);
    };

    mobileToggle?.addEventListener("click", () => {
        setMobileMenu(mobileToggle.getAttribute("aria-expanded") !== "true");
    });
    closeButton?.addEventListener("click", () => setMobileMenu(false));
    mobileMenu?.addEventListener("click", (event) => {
        if (event.target === mobileMenu) setMobileMenu(false);
    });
    mobileLinks.forEach((link) => link.addEventListener("click", () => setMobileMenu(false)));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMobileMenu(false);
    });

    const tocToggle = document.querySelector("[data-toc-toggle]");
    const tocList = document.querySelector("[data-toc-list]");
    tocToggle?.addEventListener("click", () => {
        const isOpen = tocList.classList.toggle("is-open");
        tocToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const target = document.querySelector(targetId);
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
            if (tocList?.contains(link)) {
                tocList.classList.remove("is-open");
                tocToggle?.setAttribute("aria-expanded", "false");
            }
        });
    });

    const sections = [...document.querySelectorAll("[data-terms-section]")];
    const tocLinks = [...document.querySelectorAll("[data-toc-link]")];
    let scrollFrame = null;

    const updateScrollState = () => {
        const scrollTop = window.scrollY;
        const documentSection = document.querySelector(".terms-document");
        const finalSection = sections[sections.length - 1];
        const readingStart = documentSection.getBoundingClientRect().top + scrollTop;
        const readingEnd = finalSection.getBoundingClientRect().bottom + scrollTop;
        const scrollRange = readingEnd - readingStart - window.innerHeight;
        const progress = scrollRange > 0
            ? Math.max(0, Math.min(1, (scrollTop - readingStart) / scrollRange))
            : 0;
        const percent = Math.round(progress * 100);
        document.querySelector("[data-reading-progress]").style.width = `${percent}%`;
        document.querySelector("[data-reading-percent]").textContent = `${faNumber.format(percent)}٪`;

        const header = document.querySelector("[data-header]");
        header?.classList.toggle("site-header--scrolled", scrollTop > 12);

        let activeId = sections[0]?.id;
        const marker = scrollTop + (window.innerWidth <= 768 ? 170 : 130);
        sections.forEach((section) => {
            if (section.offsetTop <= marker) activeId = section.id;
        });
        tocLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
        });
    };

    const requestScrollUpdate = () => {
        if (scrollFrame) return;
        scrollFrame = window.requestAnimationFrame(() => {
            scrollFrame = null;
            updateScrollState();
        });
    };

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);
    updateScrollState();

    const revealSections = document.querySelectorAll("[data-terms-section]");
    if ("IntersectionObserver" in window && !reducedMotion) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        revealSections.forEach((section) => observer.observe(section));
    } else {
        revealSections.forEach((section) => section.classList.add("is-visible"));
    }

    const searchInput = document.querySelector("[data-terms-search]");
    const clearSearch = document.querySelector("[data-clear-search]");
    const searchStatus = document.querySelector("[data-search-status]");

    const applySearch = () => {
        const query = searchInput.value.trim().toLocaleLowerCase("fa");
        clearSearch.hidden = query.length === 0;
        let matchCount = 0;

        sections.forEach((section) => {
            const text = section.textContent.toLocaleLowerCase("fa");
            const isMatch = query === "" || text.includes(query);
            section.classList.toggle("is-search-hidden", !isMatch);
            section.classList.toggle("is-search-match", query !== "" && isMatch);
            if (isMatch && query !== "") matchCount += 1;
        });

        if (query === "") {
            searchStatus.textContent = "از جستجو برای یافتن سریع یک موضوع استفاده کنید.";
        } else if (matchCount === 0) {
            searchStatus.textContent = "نتیجه‌ای پیدا نشد. عبارت دیگری را امتحان کنید.";
        } else {
            searchStatus.textContent = `${faNumber.format(matchCount)} بخش مرتبط پیدا شد.`;
        }
    };

    searchInput?.addEventListener("input", applySearch);
    clearSearch?.addEventListener("click", () => {
        searchInput.value = "";
        applySearch();
        searchInput.focus();
    });

    const consent = document.querySelector("[data-terms-consent]");
    const confirmButton = document.querySelector("[data-terms-confirm]");
    const termsStatus = document.querySelector("[data-terms-status]");
    let submitted = false;

    consent?.addEventListener("change", () => {
        confirmButton.disabled = !consent.checked || submitted;
    });

    confirmButton?.addEventListener("click", () => {
        if (!consent.checked || submitted) return;
        submitted = true;
        confirmButton.disabled = true;
        confirmButton.textContent = "تأیید شد";
        termsStatus.textContent = "تأیید شما در این مرورگر ثبت شد.";
        try {
            window.localStorage.setItem("codeaction-terms-accepted", "true");
        } catch (error) {
            termsStatus.textContent = "تأیید در این صفحه ثبت شد؛ ذخیره دائمی در مرورگر ممکن نبود.";
        }
    });

    try {
        if (window.localStorage.getItem("codeaction-terms-accepted") === "true") {
            consent.checked = true;
            submitted = true;
            confirmButton.disabled = true;
            confirmButton.textContent = "قبلاً تأیید شده";
            termsStatus.textContent = "پذیرش قبلی این صفحه در این مرورگر موجود است.";
        }
    } catch (error) {
        // Local acceptance state is optional and has no backend implication.
    }

    document.querySelector("[data-go-to-accept]")?.addEventListener("click", () => {
        document.querySelector("#accept-terms")?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start"
        });
    });

    document.querySelector("[data-back-to-top]")?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
});
