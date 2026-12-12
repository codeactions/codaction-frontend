document.addEventListener("DOMContentLoaded", () => {
    // Handle the mobile menu, header, and sticky search
    const header = document.querySelector("[data-header]");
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

    mobileToggle?.addEventListener("click", () => setMenuState(mobileToggle.getAttribute("aria-expanded") !== "true"));
    closeButton?.addEventListener("click", () => setMenuState(false));
    mobileMenu?.addEventListener("click", (event) => { if (event.target === mobileMenu) setMenuState(false); });
    mobileLinks.forEach((link) => link.addEventListener("click", () => setMenuState(false)));
    const stickySearch = document.querySelector("[data-course-sticky-search]");
    const stickySearchInput = document.querySelector("[data-sticky-course-search]");
    const clearStickySearch = document.querySelector("[data-clear-sticky-search]");
    const updateStickySearch = () => {
        if (!stickySearch) return;
        const shouldShow = window.scrollY > 260;
        stickySearch.classList.toggle("-translate-y-24", !shouldShow);
        stickySearch.classList.toggle("translate-y-0", shouldShow);
        stickySearch.classList.toggle("opacity-0", !shouldShow);
        stickySearch.classList.toggle("opacity-100", shouldShow);
        stickySearch.classList.toggle("pointer-events-none", !shouldShow);
        stickySearch.classList.toggle("pointer-events-auto", shouldShow);
        stickySearch.setAttribute("aria-hidden", String(!shouldShow));
    };
    window.addEventListener("scroll", () => {
        header?.classList.toggle("site-header--scrolled", window.scrollY > 12);
        updateStickySearch();
    }, { passive: true });
    updateStickySearch();
    document.querySelector("[data-back-to-top]")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuState(false);
            closeFilterDrawer();
        }
    });

    // Reveal sections while respecting the user's reduced-motion preference
    if (!reduceMotion) {
        const heroCopy = document.querySelector("[data-courses-hero-copy]");
        const heroVisual = document.querySelector("[data-courses-hero]");
        heroCopy?.animate([
            { opacity: 0, transform: "translateY(24px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: 700, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
        heroVisual?.animate([
            { opacity: 0, transform: "translateX(24px) rotate(2deg)" },
            { opacity: 1, transform: "translateX(0) rotate(0)" }
        ], { duration: 850, delay: 120, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
        document.querySelectorAll("[data-float-card], [data-float-card-secondary]").forEach((element, index) => {
            element.animate([
                { transform: "translateY(0)" },
                { transform: `translateY(${index ? "-5" : "-8"}px)` },
                { transform: "translateY(0)" }
            ], { duration: index ? 5200 : 6500, iterations: Infinity, easing: "ease-in-out" });
        });
    }

    const revealItems = document.querySelectorAll("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1 }));
    } else {
        revealItems.forEach((item) => {
            item.style.opacity = "0";
            item.style.transform = "translateY(18px)";
            item.style.transition = "opacity 700ms cubic-bezier(.22,1,.36,1), transform 700ms cubic-bezier(.22,1,.36,1)";
        });
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => revealObserver.observe(item));
    }

    if (!reduceMotion) {
        const categoryCards = document.querySelectorAll("[data-category-list] [data-category]");
        categoryCards.forEach((card, index) => {
            card.animate([
                { opacity: 0, transform: "translateY(14px)" },
                { opacity: 1, transform: "translateY(0)" }
            ], {
                duration: 520,
                delay: index * 55,
                easing: "cubic-bezier(.22,1,.36,1)",
                fill: "both"
            });
        });
    }

    // Demo course data; replace this collection with the API response when connected
    const courses = [
        { id: 1, title: "توسعه فرانت‌اند با React", instructor: "علی رضایی", category: "frontend", categoryLabel: "فرانت‌اند", level: "پیشرفته", duration: "۲۴ ساعت", lessons: 32, price: 2490000, free: false, rating: 4.9, students: "نمونه نمایش", date: "2026-11-20", image: "src/img/hero-architecture.svg" },
        { id: 2, title: "الگوریتم‌ها و ساختار داده‌ها", instructor: "محمد شریفی", category: "backend", categoryLabel: "مبانی برنامه‌نویسی", level: "متوسط", duration: "۱۸ ساعت", lessons: 26, price: 0, free: true, rating: 4.8, students: "نمونه نمایش", date: "2026-10-28", image: "src/img/hero.png" },
        { id: 3, title: "Python برای هوش مصنوعی", instructor: "نیلوفر کریمی", category: "ai", categoryLabel: "هوش مصنوعی", level: "متوسط", duration: "۳۰ ساعت", lessons: 38, price: 3200000, free: false, rating: 4.9, students: "نمونه نمایش", date: "2026-12-01", image: "src/img/hero-architecture.svg" },
        { id: 4, title: "طراحی تجربه و رابط کاربری", instructor: "سارا احمدی", category: "design", categoryLabel: "UI/UX", level: "مبتدی", duration: "۱۶ ساعت", lessons: 22, price: 1850000, free: false, rating: 4.7, students: "نمونه نمایش", date: "2026-09-14", image: "src/img/hero.png" },
        { id: 5, title: "جاوااسکریپت کاربردی و مدرن", instructor: "علی رضایی", category: "frontend", categoryLabel: "فرانت‌اند", level: "متوسط", duration: "۲۰ ساعت", lessons: 28, price: 1990000, free: false, rating: 4.8, students: "نمونه نمایش", date: "2026-11-08", image: "src/img/hero-architecture.svg" },
        { id: 6, title: "پایتون برای تحلیل داده", instructor: "محمد شریفی", category: "python", categoryLabel: "پایتون", level: "مبتدی", duration: "۱۴ ساعت", lessons: 20, price: 0, free: true, rating: 4.6, students: "نمونه نمایش", date: "2026-08-21", image: "src/img/hero.png" },
        { id: 7, title: "API و طراحی بک‌اند مقیاس‌پذیر", instructor: "محمد شریفی", category: "backend", categoryLabel: "بک‌اند", level: "پیشرفته", duration: "۲۸ ساعت", lessons: 35, price: 2950000, free: false, rating: 4.9, students: "نمونه نمایش", date: "2026-12-03", image: "src/img/hero-architecture.svg" },
        { id: 8, title: "React Native برای اپلیکیشن‌های موبایل", instructor: "علی رضایی", category: "mobile", categoryLabel: "موبایل", level: "متوسط", duration: "۲۶ ساعت", lessons: 31, price: 2750000, free: false, rating: 4.7, students: "نمونه نمایش", date: "2026-10-12", image: "src/img/hero.png" },
        { id: 9, title: "سیستم‌های طراحی برای تیم‌های محصول", instructor: "سارا احمدی", category: "design", categoryLabel: "UI/UX", level: "پیشرفته", duration: "۱۲ ساعت", lessons: 18, price: 2200000, free: false, rating: 4.8, students: "نمونه نمایش", date: "2026-11-25", image: "src/img/hero-architecture.svg" },
        { id: 10, title: "پایگاه داده‌های SQL عملی", instructor: "محمد شریفی", category: "backend", categoryLabel: "بک‌اند", level: "مبتدی", duration: "۱۰ ساعت", lessons: 15, price: 890000, free: false, rating: 4.5, students: "نمونه نمایش", date: "2026-07-30", image: "src/img/hero.png" }
    ];

    // Shared catalog state used by both desktop and mobile controls
    const state = { category: "all", query: "", levels: [], price: "all", instructor: "all", sort: "newest", visibleCount: 6 };
    const grid = document.querySelector("[data-course-grid]");
    const resultCount = document.querySelector("[data-result-count]");
    const loadMoreButton = document.querySelector("[data-load-more]");
    const emptyState = document.querySelector("[data-empty-state]");
    const activeChips = document.querySelector("[data-active-chips]");
    const searchInput = document.querySelector("[data-course-search]");
    const clearSearch = document.querySelector("[data-clear-search]");
    const sortSelect = document.querySelector("[data-course-sort]");
    const faNumber = new Intl.NumberFormat("fa-IR");
    const faCurrency = new Intl.NumberFormat("fa-IR");
    const categoryMeta = {
        all: { label: "همه دوره‌ها" },
        frontend: { label: "فرانت‌اند" },
        backend: { label: "بک‌اند" },
        python: { label: "پایتون" },
        design: { label: "طراحی UI/UX" },
        ai: { label: "هوش مصنوعی" },
        mobile: { label: "توسعه موبایل" }
    };

    // Format course data and render course cards
    const formatPrice = (course) => course.free ? "رایگان" : `${faCurrency.format(course.price)} تومان`;

    const renderCard = (course) => {
        const levelClass = course.level === "مبتدی" ? "bg-emerald-50 text-emerald-700" : course.level === "متوسط" ? "bg-blue-50 text-blue-700" : "bg-violet-50 text-violet-700";
        return `
            <article class="course-card group overflow-hidden rounded-[1.35rem] border border-slate-200/80 bg-white shadow-[0_14px_45px_rgba(15,23,42,.055)] transition duration-300 hover:-translate-y-1.5 hover:border-[#A78BFA]/60 hover:shadow-[0_22px_55px_rgba(79,70,229,.13)]" data-course-id="${course.id}">
                <a href="course-detail.html?course=${course.id}" class="relative block aspect-[16/9] overflow-hidden bg-[#080B24]" aria-label="مشاهده دوره ${course.title}">
                    <img src="${course.image}" alt="پیش‌نمایش دوره ${course.title}" loading="lazy" decoding="async" class="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-[1.045]">
                    <div class="absolute inset-0 bg-gradient-to-t from-[#080B24]/55 via-transparent to-transparent"></div>
                    <span class="absolute right-3 top-3 rounded-full ${course.free ? "bg-emerald-400 text-emerald-950" : "bg-white/95 text-[#080B24]"} px-3 py-1.5 text-[11px] font-bold">${course.free ? "رایگان" : "نمونه دوره"}</span>
                </a>
                <div class="p-5">
                    <div class="flex items-center justify-between gap-3"><span class="text-xs font-bold text-[#4F46E5]">${course.categoryLabel}</span><span class="rounded-full px-2.5 py-1 text-[10px] font-bold ${levelClass}">${course.level}</span></div>
                    <h3 class="mt-3 min-h-[3.4rem] font-[Morabba] text-xl font-bold leading-[1.35] text-[#0B1026]"><a href="course-detail.html?course=${course.id}" class="transition hover:text-[#4F46E5]">${course.title}</a></h3>
                    <p class="mt-2 text-xs text-slate-500">مدرس: ${course.instructor}</p>
                    <div class="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500"><span>${course.duration}</span><span class="h-1 w-1 rounded-full bg-slate-300"></span><span>${faNumber.format(course.lessons)} درس</span><span class="mr-auto text-sm font-bold text-amber-500">★ ${faNumber.format(course.rating)}</span></div>
                    <div class="mt-4 flex items-center justify-between gap-3"><strong class="text-sm ${course.free ? "text-emerald-600" : "text-[#0B1026]"}">${formatPrice(course)}</strong><a href="course-detail.html?course=${course.id}" class="inline-flex h-10 items-center gap-2 rounded-lg bg-[#EEF2FF] px-3 text-xs font-bold text-[#4F46E5] transition group-hover:bg-[#4F46E5] group-hover:text-white" aria-label="مشاهده دوره ${course.title}">مشاهده <span aria-hidden="true" class="transition group-hover:-translate-x-1">←</span></a></div>
                </div>
            </article>`;
    };

    // Combine search and filter criteria, then apply the selected sort order
    const getFilteredCourses = () => {
        const query = state.query.trim().toLocaleLowerCase("fa");
        let filtered = courses.filter((course) => {
            const matchesCategory = state.category === "all" || course.category === state.category;
            const matchesQuery = !query || `${course.title} ${course.instructor} ${course.categoryLabel}`.toLocaleLowerCase("fa").includes(query);
            const matchesLevel = !state.levels.length || state.levels.includes(course.level);
            const matchesPrice = state.price === "all" || (state.price === "free" ? course.free : !course.free);
            const matchesInstructor = state.instructor === "all" || course.instructor === state.instructor;
            return matchesCategory && matchesQuery && matchesLevel && matchesPrice && matchesInstructor;
        });
        filtered = [...filtered].sort((a, b) => {
            if (state.sort === "newest") return b.date.localeCompare(a.date);
            if (state.sort === "popular") return b.lessons - a.lessons;
            if (state.sort === "price-low") return a.price - b.price;
            if (state.sort === "price-high") return b.price - a.price;
            if (state.sort === "rating") return b.rating - a.rating;
            return 0;
        });
        return filtered;
    };

    // Render active filters and allow each one to be removed independently
    const updateChips = () => {
        const chips = [];
        if (state.category !== "all") chips.push({ key: "category", label: categoryMeta[state.category]?.label || "دسته‌بندی" });
        state.levels.forEach((level) => chips.push({ key: "level", value: level, label: level }));
        if (state.price !== "all") chips.push({ key: "price", label: state.price === "free" ? "رایگان" : "پولی" });
        if (state.instructor !== "all") chips.push({ key: "instructor", label: state.instructor });
        if (activeChips) {
            activeChips.innerHTML = chips.map((chip) => `<button type="button" class="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#A78BFA]/35 bg-[#F7F8FF] px-3 text-xs font-bold text-[#4F46E5] transition duration-200 hover:border-[#4F46E5] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]" data-chip="${chip.key}" ${chip.value ? `data-value="${chip.value}"` : ""}>${chip.label}<svg class="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9"></path></svg></button>`).join("");
        }
        activeChips?.querySelectorAll("[data-chip]").forEach((chip) => chip.addEventListener("click", () => {
            const key = chip.dataset.chip;
            if (key === "category") setCategory("all");
            if (key === "level") { state.levels = state.levels.filter((level) => level !== chip.dataset.value); syncFilterInputs(); }
            if (key === "price") { state.price = "all"; syncFilterInputs(); }
            if (key === "instructor") { state.instructor = "all"; syncFilterInputs(); }
            state.visibleCount = 6;
            updateCourses();
        }));
    };

    // Update counts, categories, and the course results
    const updateCourses = () => {
        const filtered = getFilteredCourses();
        const visible = filtered.slice(0, state.visibleCount);
        if (grid) {
            grid.classList.add("opacity-70");
            window.requestAnimationFrame(() => {
                grid.innerHTML = visible.map(renderCard).join("");
                grid.classList.remove("opacity-70");
            });
        }
        if (resultCount) resultCount.textContent = `${faNumber.format(filtered.length)} دوره مطابق فیلترها پیدا شد`;
        document.querySelectorAll("[data-category-count-item]").forEach((countElement) => {
            const card = countElement.closest("[data-category]");
            const category = card?.dataset.category || "all";
            const count = category === "all" ? courses.length : courses.filter((course) => course.category === category).length;
            countElement.textContent = `${faNumber.format(count)} دوره`;
        });
        const categoryCount = document.querySelector("[data-category-count]");
        if (categoryCount) categoryCount.textContent = faNumber.format(new Set(courses.map((course) => course.category)).size);
        const activeFilterCount = (state.category !== "all" ? 1 : 0) + state.levels.length + (state.price !== "all" ? 1 : 0) + (state.instructor !== "all" ? 1 : 0) + (state.query ? 1 : 0);
        document.querySelectorAll("[data-active-filter-count], [data-mobile-active-count]").forEach((element) => { element.textContent = faNumber.format(activeFilterCount); });
        const mobileResultLabel = document.querySelector("[data-mobile-result-label]");
        if (mobileResultLabel) mobileResultLabel.textContent = `نمایش ${faNumber.format(filtered.length)} دوره`;
        if (loadMoreButton) loadMoreButton.classList.toggle("hidden", state.visibleCount >= filtered.length || filtered.length === 0);
        if (emptyState) emptyState.classList.toggle("hidden", filtered.length !== 0);
        updateChips();
    };

    const setCategory = (category) => {
        state.category = category;
        state.visibleCount = 6;
        document.querySelectorAll("[data-category]").forEach((button) => {
            const active = button.dataset.category === category;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
            const indicator = button.querySelector(".category-selected");
            indicator?.classList.toggle("scale-0", !active);
            if (active) {
                button.classList.add("border-[#4F46E5]", "bg-[#F8F8FF]", "shadow-[0_16px_45px_rgba(79,70,229,.12)]");
                button.classList.remove("border-slate-200/90", "bg-white");
            } else {
                button.classList.remove("border-[#4F46E5]", "bg-[#F8F8FF]", "shadow-[0_16px_45px_rgba(79,70,229,.12)]");
                button.classList.add("border-slate-200/90", "bg-white");
            }
        });
        updateCourses();
    };

    // Handle search, category selection, sorting, and pagination events
    document.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => setCategory(button.dataset.category)));
    const syncSearchInputs = (value) => {
        if (searchInput) searchInput.value = value;
        if (stickySearchInput) stickySearchInput.value = value;
        if (clearSearch) clearSearch.classList.toggle("hidden", !value);
        if (clearStickySearch) clearStickySearch.classList.toggle("hidden", !value);
    };
    searchInput?.addEventListener("input", () => { state.query = searchInput.value; state.visibleCount = 6; syncSearchInputs(searchInput.value); updateCourses(); });
    stickySearchInput?.addEventListener("input", () => { state.query = stickySearchInput.value; state.visibleCount = 6; syncSearchInputs(stickySearchInput.value); updateCourses(); });
    clearSearch?.addEventListener("click", () => { syncSearchInputs(""); state.query = ""; searchInput?.focus(); updateCourses(); });
    clearStickySearch?.addEventListener("click", () => { syncSearchInputs(""); state.query = ""; stickySearchInput?.focus(); updateCourses(); });
    document.querySelectorAll("[data-search-suggestion]").forEach((button) => button.addEventListener("click", () => { const value = button.dataset.searchSuggestion || ""; syncSearchInputs(value); state.query = value; updateCourses(); document.querySelector("#catalog")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }));
    sortSelect?.addEventListener("change", () => { state.sort = sortSelect.value; state.visibleCount = 6; updateCourses(); });
    loadMoreButton?.addEventListener("click", () => { state.visibleCount += 6; updateCourses(); });

    // Keep desktop and mobile filter controls synchronized
    const syncFilterInputs = () => {
        document.querySelectorAll("[data-level]").forEach((input) => {
            input.checked = state.levels.includes(input.value);
            const checkIcon = input.closest("label")?.querySelector("svg");
            checkIcon?.classList.toggle("scale-0", !input.checked);
            checkIcon?.classList.toggle("scale-100", input.checked);
        });
        document.querySelectorAll("[data-mobile-level]").forEach((input) => { input.checked = state.levels.includes(input.value); input.closest("label")?.classList.toggle("border-[#4F46E5]", input.checked); input.closest("label")?.classList.toggle("bg-[#F7F8FF]", input.checked); input.closest("label")?.classList.toggle("text-[#4F46E5]", input.checked); });
        document.querySelectorAll("[data-price]").forEach((input) => { input.checked = input.value === state.price; });
        document.querySelectorAll("[data-mobile-price]").forEach((input) => { input.checked = input.value === state.price; });
        document.querySelectorAll("[data-instructor]").forEach((select) => { select.value = state.instructor; });
        document.querySelectorAll("[data-mobile-instructor]").forEach((select) => { select.value = state.instructor; });
        const levelSummary = document.querySelector("[data-level-summary]");
        if (levelSummary) levelSummary.textContent = state.levels.length ? `${faNumber.format(state.levels.length)} انتخاب` : "همه سطح‌ها";
        const priceSummary = document.querySelector("[data-price-summary]");
        if (priceSummary) priceSummary.textContent = state.price === "all" ? "همه دوره‌ها" : state.price === "free" ? "رایگان" : "پولی";
    };

    document.querySelectorAll("[data-level]").forEach((input) => input.addEventListener("change", () => { state.levels = Array.from(document.querySelectorAll("[data-level]:checked")).map((item) => item.value); state.visibleCount = 6; syncFilterInputs(); updateCourses(); }));
    document.querySelectorAll("[data-price]").forEach((input) => input.addEventListener("change", () => { state.price = input.value; state.visibleCount = 6; syncFilterInputs(); updateCourses(); }));
    document.querySelectorAll("[data-instructor]").forEach((select) => select.addEventListener("change", () => { state.instructor = select.value; state.visibleCount = 6; syncFilterInputs(); updateCourses(); }));

    // Reset all controls and catalog state to their defaults
    const clearAll = () => {
        state.category = "all";
        state.query = "";
        state.levels = [];
        state.price = "all";
        state.instructor = "all";
        state.sort = "newest";
        state.visibleCount = 6;
        if (searchInput) searchInput.value = "";
        syncSearchInputs("");
        clearSearch?.classList.add("hidden");
        if (sortSelect) sortSelect.value = "newest";
        setCategory("all");
        syncFilterInputs();
        updateCourses();
    };
    document.querySelectorAll("[data-clear-all], [data-empty-clear], [data-mobile-clear]").forEach((button) => button.addEventListener("click", clearAll));

    // Toggle the mobile filter drawer and manage focus
    const drawer = document.querySelector("[data-mobile-filter-drawer]");
    const overlay = document.querySelector("[data-filter-overlay]");
    let drawerOpener = null;
    function openFilterDrawer() {
        drawerOpener = document.activeElement;
        drawer?.classList.remove("translate-y-full");
        drawer?.setAttribute("aria-hidden", "false");
        overlay?.classList.remove("hidden");
        window.requestAnimationFrame(() => overlay?.classList.remove("opacity-0"));
        document.body.classList.add("overflow-hidden");
        drawer?.querySelector("[data-close-filters]")?.focus();
    }
    function closeFilterDrawer() {
        drawer?.classList.add("translate-y-full");
        drawer?.setAttribute("aria-hidden", "true");
        overlay?.classList.add("opacity-0");
        window.setTimeout(() => overlay?.classList.add("hidden"), reduceMotion ? 0 : 300);
        document.body.classList.remove("overflow-hidden");
        drawerOpener?.focus();
    }
    document.querySelectorAll("[data-open-filters]").forEach((button) => button.addEventListener("click", openFilterDrawer));
    document.querySelector("[data-close-filters]")?.addEventListener("click", closeFilterDrawer);
    overlay?.addEventListener("click", closeFilterDrawer);
    document.querySelector("[data-apply-filters]")?.addEventListener("click", closeFilterDrawer);
    document.querySelectorAll("[data-mobile-level]").forEach((input) => input.addEventListener("change", () => { state.levels = Array.from(document.querySelectorAll("[data-mobile-level]:checked")).map((item) => item.value); input.closest("label")?.classList.toggle("border-[#4F46E5]", input.checked); input.closest("label")?.classList.toggle("bg-[#F7F8FF]", input.checked); syncFilterInputs(); updateCourses(); }));
    document.querySelectorAll("[data-mobile-price]").forEach((input) => input.addEventListener("change", () => { state.price = input.value; syncFilterInputs(); updateCourses(); }));
    document.querySelector("[data-mobile-instructor]")?.addEventListener("change", (event) => { state.instructor = event.target.value; syncFilterInputs(); updateCourses(); });

    // Toggle expandable desktop filter groups
    document.querySelectorAll("[data-filter-toggle]").forEach((toggle) => toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        const panel = toggle.parentElement?.querySelector("[data-filter-panel]");
        panel?.classList.toggle("hidden", expanded);
        toggle.querySelector("[data-filter-chevron]")?.classList.toggle("rotate-180", expanded);
    }));

    // Show demo recommendations for the selected learning level
    document.querySelector("[data-discovery-form]")?.addEventListener("submit", (event) => {
        event.preventDefault();
        const level = new FormData(event.currentTarget).get("level") || "مبتدی";
        state.levels = [level];
        state.category = "all";
        syncFilterInputs();
        setCategory("all");
        updateCourses();
        const result = document.querySelector("[data-discovery-result]");
        if (result) {
            result.innerHTML = `<strong>پیشنهاد برای سطح ${level}:</strong> <span>ابتدا به مجموعه «دوره‌های ${level}» نگاهی بیندازید. فیلتر سطح نیز در کاتالوگ فعال شد.</span>`;
            result.classList.remove("hidden");
        }
        document.querySelector("#catalog")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });

    syncFilterInputs();
    updateCourses();
});
