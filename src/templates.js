document.addEventListener("DOMContentLoaded", () => {
    // Demo catalog only: replace with verified inventory before a real release.
    const templates = [
        { id: "nova-shop", title: "Nova فروشگاهی", category: "فروشگاه اینترنتی", description: "قالب مدرن برای فروش محصولات و طراحی تجربه خرید ساده.", price: 890000, style: "مدرن", tags: ["فروشگاه", "محصول", "شاپ"], isNew: true, isBestSeller: true, popularity: 92, art: "shop" },
        { id: "astra-corp", title: "Astra شرکتی", category: "شرکتی", description: "نمایش حرفه‌ای خدمات، پروژه‌ها و هویت یک تیم شرکت.", price: 720000, style: "مینیمال", tags: ["شرکت", "خدمات", "برند"], isNew: true, isBestSeller: true, popularity: 88, art: "corp" },
        { id: "persona", title: "Persona شخصی", category: "شخصی", description: "رزومه و نمونه‌کارهای شخصی با فضای بصری شفاف.", price: 390000, style: "مینیمال", tags: ["رزومه", "پرتفوی", "فریلنسر"], isNew: false, isBestSeller: false, popularity: 64, art: "personal" },
        { id: "academy", title: "Academy آموزشی", category: "آموزشی", description: "معرفی دوره‌ها، استادها و مسیرهای یادگیری آموزشی.", price: 680000, style: "خلاقانه", tags: ["دوره", "آموزش", "کلاس"], isNew: true, isBestSeller: false, popularity: 76, art: "academy" },
        { id: "medica", title: "Medica کلینیک", category: "پزشکی", description: "معرفی تخصص، پزشک‌ها و خدمات یک مرکز درمانی.", price: 760000, style: "مینیمال", tags: ["کلینیک", "پزشک", "درمان"], isNew: false, isBestSeller: true, popularity: 84, art: "medical" },
        { id: "savora", title: "Savora رستوران", category: "رستوران", description: "نمایش منو، محیط رستوران و خدمات همراه سفارش.", price: 540000, style: "لوکس", tags: ["رستوران", "منو", "کافه"], isNew: true, isBestSeller: false, popularity: 71, art: "restaurant" },
        { id: "daily-news", title: "Daily خبرورز", category: "خبری", description: "چیدمان محتوا و خبرهای روز برای مجله‌های دیجیتال.", price: 620000, style: "مدرن", tags: ["خبر", "مجله", "مقاله"], isNew: false, isBestSeller: false, popularity: 69, art: "news" },
        { id: "object-one", title: "Object معرفی محصول", category: "معرفی محصول", description: "صفحه متمرکز بر معرفی ویژگی‌ها و استفاده از یک محصول.", price: 480000, style: "لوکس", tags: ["محصول", "سرویس", "لانچ"], isNew: false, isBestSeller: true, popularity: 81, art: "product" },
        { id: "shop-luxe", title: "Luxe فروشگاهی", category: "فروشگاه اینترنتی", description: "فروشگاه حرفه‌ای برای کالاهای لوکس و مجموعه‌های ویژه.", price: 980000, style: "لوکس", tags: ["فروشگاه", "لوکس", "محصول"], isNew: false, isBestSeller: true, popularity: 95, art: "luxe" },
        { id: "studio-flow", title: "Studio شرکتی", category: "شرکتی", description: "نمایش خلاقانه پروژه‌ها، خدمات و مسیر رشد یک استودیو.", price: 590000, style: "خلاقانه", tags: ["استودیو", "شرکت", "پروژه"], isNew: true, isBestSeller: false, popularity: 73, art: "studio" }
    ];

    const categories = ["فروشگاه اینترنتی", "شرکتی", "شخصی", "آموزشی", "پزشکی", "رستوران", "خبری", "معرفی محصول"];
    const categoryDescriptions = {
        "فروشگاه اینترنتی": "فروش محصولات و خدمات",
        "شرکتی": "معرفی شرکت و خدمات",
        "شخصی": "رزومه و هویت شخصی",
        "آموزشی": "دوره‌ها و محتوای آموزشی",
        "پزشکی": "کلینیک و خدمات درمانی",
        "رستوران": "منو و خدمات رستوران",
        "خبری": "خبر و محتوای روزانه",
        "معرفی محصول": "نمایش محصول و سرویس"
    };
    const categoryIcons = {
        "فروشگاه اینترنتی": "◫",
        "شرکتی": "▦",
        "شخصی": "●",
        "آموزشی": "△",
        "پزشکی": "＋",
        "رستوران": "♨",
        "خبری": "▤",
        "معرفی محصول": "◇"
    };

    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const storage = {
        get(key, fallback) {
            try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (_) { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
        }
    };
    let favorites = storage.get("codeaction_template_favorites", []);
    let cart = storage.get("codeaction_template_cart", []);
    let state = { category: "all", price: "all", sort: "newest", search: "" };

    const formatPrice = (price) => `${new Intl.NumberFormat("fa-IR").format(price)} تومان`;
    const showToast = (message) => {
        const toast = $("[data-toast]");
        if (!toast) return;
        toast.textContent = message;
        toast.classList.remove("hidden", "translate-y-4", "opacity-0");
        if (!reduceMotion && typeof toast.animate === "function") {
            toast.animate(
                [
                    { opacity: 0, transform: "translateY(18px) scale(.98)" },
                    { opacity: 1, transform: "translateY(0) scale(1)" }
                ],
                { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" }
            );
        }
        window.clearTimeout(showToast.timer);
        showToast.timer = window.setTimeout(() => {
            if (!reduceMotion && typeof toast.animate === "function") {
                const exit = toast.animate(
                    [
                        { opacity: 1, transform: "translateY(0)" },
                        { opacity: 0, transform: "translateY(10px)" }
                    ],
                    { duration: 180, easing: "ease-in" }
                );
                exit.finished.finally(() => toast.classList.add("hidden", "translate-y-4", "opacity-0"));
            } else {
                toast.classList.add("hidden", "translate-y-4", "opacity-0");
            }
        }, 2200);
    };

    const setPanel = (panel, open) => {
        if (!panel) return;
        panel.setAttribute("aria-hidden", String(!open));
        if (panel.hasAttribute("data-filter-panel")) {
            panel.classList.toggle("translate-x-full", !open);
        } else {
            panel.classList.toggle("translate-x-[-105%]", !open);
        }
        if (open && !reduceMotion) {
            animateElement(panel, [
                { transform: panel.hasAttribute("data-filter-panel") ? "translateX(100%)" : "translateX(-105%)" },
                { transform: "translateX(0)" }
            ], { duration: 320, easing: "cubic-bezier(.16,1,.3,1)", fill: "none" });
        }
        const overlay = $("[data-panel-overlay]");
        if (overlay) overlay.classList.toggle("hidden", !open);
        document.body.classList.toggle("overflow-hidden", open);
    };

    const openFavorites = () => setPanel($("[data-favorites-panel]"), true);
    const openCart = () => setPanel($("[data-cart-panel]"), true);

    const updateCounters = () => {
        $$("[data-favorite-count]").forEach((node) => {
            node.textContent = favorites.length ? String(favorites.length) : "0";
            node.classList.toggle("hidden", favorites.length === 0);
            if (favorites.length > 0 && !reduceMotion) animateElement(node, [
                { transform: "scale(.7)" },
                { transform: "scale(1.18)", offset: .55 },
                { transform: "scale(1)" }
            ], { duration: 220, fill: "none" });
        });
        $$("[data-cart-count]").forEach((node) => {
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            node.textContent = String(count);
            node.classList.toggle("hidden", count === 0);
            if (count > 0 && !reduceMotion) animateElement(node, [
                { transform: "scale(.7)", opacity: .4 },
                { transform: "scale(1.18)", opacity: 1, offset: .55 },
                { transform: "scale(1)", opacity: 1 }
            ], { duration: 260, fill: "none" });
        });
    };

    const animateElement = (element, keyframes, options = {}) => {
        if (!element || reduceMotion || typeof element.animate !== "function") return null;
        return element.animate(keyframes, {
            duration: 420,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "both",
            ...options
        });
    };

    const initializePageLoader = () => {
        const loader = $("[data-marketplace-loader]");
        if (!loader) return Promise.resolve();
        const progress = $("[data-loader-progress]", loader);
        const percent = $("[data-loader-percent]", loader);
        const status = $("[data-loader-status]", loader);
        const logo = $("[data-loader-logo]", loader);
        const subtitle = $("[data-loader-subtitle]", loader);
        const light = $("[data-loader-light]", loader);
        let value = 8;

        const setProgress = (next, message) => {
            value = Math.max(value, next);
            progress.style.width = `${value}%`;
            percent.textContent = `${new Intl.NumberFormat("fa-IR").format(value)}٪`;
            if (message) status.textContent = message;
        };

        if (!reduceMotion) {
            animateElement(logo, [
                { opacity: 0, transform: "translateY(10px) scale(.94)" },
                { opacity: 1, transform: "translateY(0) scale(1)" }
            ], { duration: 700, easing: "cubic-bezier(.16,1,.3,1)" });
            animateElement(subtitle, [
                { opacity: 0, transform: "translateY(8px)" },
                { opacity: 1, transform: "translateY(0)" }
            ], { duration: 520, delay: 180 });
            animateElement(light, [
                { opacity: .55, transform: "scale(.96)" },
                { opacity: 1, transform: "scale(1.04)" }
            ], { duration: 2800, iterations: Infinity, easing: "ease-in-out", direction: "alternate" });
        }

        setProgress(18, "در حال آماده‌سازی محیط...");
        window.setTimeout(() => setProgress(46, "در حال بارگذاری منابع..."), 120);
        window.setTimeout(() => setProgress(72, "در حال آماده‌سازی قالب‌ها..."), 300);

        const readiness = Promise.resolve().then(async () => {
            if (document.fonts?.ready) await document.fonts.ready;
            const criticalImages = Array.from(document.images).filter((image) => image.loading !== "lazy");
            await Promise.race([
                Promise.all(criticalImages.map((image) => image.complete ? Promise.resolve() : new Promise((resolve) => {
                    image.addEventListener("load", resolve, { once: true });
                    image.addEventListener("error", resolve, { once: true });
                }))),
                new Promise((resolve) => window.setTimeout(resolve, 1800))
            ]);
        }).catch(() => {});

        return Promise.race([readiness, new Promise((resolve) => window.setTimeout(resolve, 2200))]).then(() => {
            setProgress(100, "آماده‌ایم!");
            if (reduceMotion) {
                loader.hidden = true;
                return;
            }
            return new Promise((resolve) => window.setTimeout(resolve, 180));
        }).then(() => {
            if (loader.hidden) return;
            if (!reduceMotion) {
                animateElement($("[data-loader-composition]", loader), [
                    { opacity: 1, transform: "translateY(0) scale(1)" },
                    { opacity: 0, transform: "translateY(-18px) scale(.98)" }
                ], { duration: 360, easing: "cubic-bezier(.4,0,1,1)" });
                const exit = animateElement(loader, [
                    { opacity: 1 },
                    { opacity: 0 }
                ], { duration: 520, delay: 110, easing: "cubic-bezier(.4,0,1,1)" });
                if (exit) {
                    exit.finished.catch(() => {}).finally(() => {
                        loader.hidden = true;
                        document.body.removeAttribute("data-loading");
                        initializePageEntrance();
                    });
                    return;
                }
            }
            loader.hidden = true;
            document.body.removeAttribute("data-loading");
            initializePageEntrance();
        });
    };

    const artColors = [
        "from-[#4F46E5] to-[#A78BFA]",
        "from-[#10152F] to-[#4F46E5]",
        "from-[#EEF2FF] to-[#C4B5FD]",
        "from-[#FDF2F8] to-[#A78BFA]",
        "from-[#ECFDF5] to-[#60A5FA]",
        "from-[#FFF1F2] to-[#FDBA74]",
        "from-[#EFF6FF] to-[#93C5FD]",
        "from-[#FFFBEB] to-[#C4B5FD]"
    ];

    const paintPreview = (node, template) => {
        node.className = "template-preview absolute inset-0 overflow-hidden";
        const index = templates.findIndex((item) => item.id === template.id);
        node.innerHTML = `
            <div class="absolute inset-0 bg-gradient-to-br ${artColors[index % artColors.length]}"></div>
            <div class="absolute inset-x-5 top-4 h-4 rounded-full bg-white/65"></div>
            <div class="absolute right-6 top-12 h-[68%] w-[58%] rounded-t-[32px] bg-white/80 p-4 shadow-xl">
                <span class="block h-2 w-16 rounded-full bg-[#4F46E5]/35"></span>
                <span class="mt-3 block h-4 w-28 rounded-md bg-[#080B24]/80"></span>
                <span class="mt-2 block h-3 w-20 rounded-md bg-[#080B24]/25"></span>
                <div class="mt-5 grid grid-cols-2 gap-2">
                    <span class="h-16 rounded-lg bg-[#E9E7FF]"></span>
                    <span class="h-16 rounded-lg bg-[#F1F5F9]"></span>
                </div>
            </div>
            <div class="absolute bottom-5 left-5 h-20 w-20 rounded-full border-[10px] border-white/25"></div>
        `;
    };

    const makeCard = (template) => {
        const fragment = $("#template-card-template").content.cloneNode(true);
        const card = $(".template-card", fragment);
        card.dataset.templateId = template.id;
        $("[data-card-category]", card).textContent = template.category;
        $("[data-details]", card).textContent = template.title;
        $("[data-card-description]", card).textContent = template.description;
        $("[data-card-price]", card).textContent = formatPrice(template.price);
        paintPreview($("[data-preview-art]", card), template);

        const badges = $("[data-card-badges]", card);
        if (template.isNew) {
            const badge = document.createElement("span");
            badge.className = "rounded-full bg-white/95 px-2 py-1 text-[9px] font-bold text-[#4F46E5] shadow-sm";
            badge.textContent = "جدید";
            badges.appendChild(badge);
        }
        if (template.isBestSeller) {
            const badge = document.createElement("span");
            badge.className = "rounded-full bg-[#080B24]/90 px-2 py-1 text-[9px] font-bold text-white shadow-sm";
            badge.textContent = "پرفروش";
            badges.appendChild(badge);
        }

        const favoriteButton = $("[data-favorite]", card);
        const active = favorites.includes(template.id);
        favoriteButton.classList.toggle("text-[#E11D48]", active);
        favoriteButton.setAttribute("aria-pressed", String(active));

        favoriteButton.addEventListener("click", () => toggleFavorite(template.id));
        $("[data-details-overlay]", card).addEventListener("click", () => openTemplateDetails(template));
        $("[data-details]", card).addEventListener("click", () => openTemplateDetails(template));
        $("[data-add-cart]", card).addEventListener("click", () => addToCart(template));
        return fragment;
    };

    const getVisibleTemplates = () => {
        let result = templates.filter((template) => {
            const haystack = `${template.title} ${template.category} ${template.description} ${template.tags.join(" ")}`.replace(/\s+/g, " ");
            const categoryMatch = state.category === "all" || template.category === state.category;
            const priceMatch = state.price === "all" || (state.price === "under" ? template.price <= 500000 : template.price > 500000);
            const searchMatch = !state.search || haystack.toLowerCase().includes(state.search.toLowerCase());
            return categoryMatch && priceMatch && searchMatch;
        });
        if (state.sort === "price-low") result.sort((a, b) => a.price - b.price);
        if (state.sort === "price-high") result.sort((a, b) => b.price - a.price);
        if (state.sort === "popular") result.sort((a, b) => b.popularity - a.popularity);
        if (state.sort === "newest") result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        return result;
    };

    const renderCatalog = () => {
        const grid = $("[data-template-grid]");
        const empty = $("[data-empty-state]");
        const result = getVisibleTemplates();
        grid.replaceChildren();
        result.forEach((template) => grid.appendChild(makeCard(template)));
        initializeCardMotion();
        $("[data-result-count]").textContent = `${new Intl.NumberFormat("fa-IR").format(result.length)} قالب`;
        empty.classList.toggle("hidden", result.length !== 0);

        $$("[data-category-filter]").forEach((button) => {
            const active = state.category === button.dataset.categoryFilter;
            button.classList.toggle("border-[#4F46E5]", active);
            button.classList.toggle("bg-[#EEF2FF]", active);
            button.classList.toggle("text-[#4F46E5]", active);
        });
    };

    const renderCollections = () => {
        const newest = templates.filter((template) => template.isNew).slice(0, 4);
        const newestGrid = $("[data-newest-grid]");
        newestGrid.replaceChildren();
        newest.forEach((template) => newestGrid.appendChild(makeCard(template)));

        const best = templates.filter((template) => template.isBestSeller).slice(0, 3);
        const bestGrid = $("[data-best-grid]");
        bestGrid.replaceChildren();
        best.forEach((template) => {
            const fragment = makeCard(template);
            const card = $(".template-card", fragment);
            card.classList.remove("border-slate-200", "bg-white");
            card.classList.add("border-white/10", "bg-white");
            bestGrid.appendChild(fragment);
        });
    };

    const syncFavoriteCards = () => {
        $$("[data-favorite]").forEach((button) => {
            const id = button.closest("[data-template-id]")?.dataset.templateId;
            const active = id ? favorites.includes(id) : false;
            button.classList.toggle("text-[#E11D48]", active);
            button.setAttribute("aria-pressed", String(active));
        });
    };

    const toggleFavorite = (id) => {
        const template = templates.find((item) => item.id === id);
        if (!template) return;
        if (favorites.includes(id)) {
            favorites = favorites.filter((item) => item !== id);
            showToast("از علاقه‌مندی‌ها حذف شد");
        } else {
            favorites.push(id);
            showToast("به علاقه‌مندی‌ها اضافه شد");
        }
        if (!reduceMotion) {
            $$("[data-favorite]").forEach((button) => {
                if (button.closest("[data-template-id]")?.dataset.templateId === id) {
                    animateElement(button, [
                        { transform: "scale(1)" },
                        { transform: "scale(.82) rotate(-5deg)", offset: .45 },
                        { transform: "scale(1.12)", offset: .72 },
                        { transform: "scale(1)" }
                    ], { duration: 320, fill: "none" });
                }
            });
        }
        storage.set("codeaction_template_favorites", favorites);
        updateCounters();
        syncFavoriteCards();
        renderFavorites();
    };

    const addToCart = (template) => {
        const existing = cart.find((item) => item.id === template.id);
        if (existing) existing.quantity += 1;
        else cart.push({ id: template.id, title: template.title, price: template.price, quantity: 1 });
        storage.set("codeaction_template_cart", cart);
        updateCounters();
        renderCart();
        if (!reduceMotion) $$("[data-cart-open]").forEach((button) => animateElement(button, [
            { transform: "translateY(0) scale(1)" },
            { transform: "translateY(-4px) scale(1.05)", offset: .55 },
            { transform: "translateY(0) scale(1)" }
        ], { duration: 300, fill: "none" }));
        showToast("قالب به سبد اضافه شد");
    };

    const renderCart = () => {
        const container = $("[data-cart-items]");
        container.replaceChildren();
        if (!cart.length) {
            const empty = document.createElement("div");
            empty.className = "grid min-h-[300px] place-items-center text-center";
            const copy = document.createElement("div");
            const title = document.createElement("p");
            title.className = "font-[Morabba] text-lg";
            title.textContent = "سبد خرید خالی است";
            const text = document.createElement("p");
            text.className = "mt-2 text-sm text-[#6B7280]";
            text.textContent = "قالب مورد علاقه‌ت را از کاتالوگ انتخاب کن.";
            copy.append(title, text);
            empty.appendChild(copy);
            container.appendChild(empty);
        } else {
            cart.forEach((item) => {
                const row = document.createElement("article");
                row.className = "mb-3 flex items-center gap-3 rounded-2xl border border-slate-200 p-3";
                const copy = document.createElement("div");
                copy.className = "min-w-0 flex-1";
                const title = document.createElement("h3");
                title.className = "truncate text-sm";
                title.textContent = item.title;
                const price = document.createElement("p");
                price.className = "mt-1 text-xs text-[#4F46E5]";
                price.textContent = formatPrice(item.price);
                copy.append(title, price);
                const remove = document.createElement("button");
                remove.type = "button";
                remove.className = "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#FFF1F2] text-[#E11D48]";
                remove.setAttribute("aria-label", `حذف ${item.title}`);
                remove.textContent = "×";
                remove.addEventListener("click", () => {
                    cart = cart.filter((entry) => entry.id !== item.id);
                    storage.set("codeaction_template_cart", cart);
                    updateCounters();
                    renderCart();
                });
                row.append(copy, remove);
                container.appendChild(row);
            });
        }
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        $("[data-cart-subtotal]").textContent = formatPrice(subtotal);
    };

    const renderFavorites = () => {
        const container = $("[data-favorites-items]");
        container.replaceChildren();
        const items = templates.filter((template) => favorites.includes(template.id));
        if (!items.length) {
            const empty = document.createElement("div");
            empty.className = "grid min-h-[300px] place-items-center text-center";
            const copy = document.createElement("div");
            const title = document.createElement("p");
            title.className = "font-[Morabba] text-lg";
            title.textContent = "هنوز قالبی ذخیره نکردی";
            const text = document.createElement("p");
            text.className = "mt-2 text-sm text-[#6B7280]";
            text.textContent = "روی قلب هر قالب کلیک کن.";
            copy.append(title, text);
            empty.appendChild(copy);
            container.appendChild(empty);
            return;
        }
        items.forEach((template) => {
            const row = document.createElement("article");
            row.className = "mb-3 flex items-center gap-3 rounded-2xl border border-slate-200 p-3";
            const copy = document.createElement("div");
            copy.className = "min-w-0 flex-1";
            const title = document.createElement("h3");
            title.className = "truncate text-sm";
            title.textContent = template.title;
            const price = document.createElement("p");
            price.className = "mt-1 text-xs text-[#4F46E5]";
            price.textContent = formatPrice(template.price);
            copy.append(title, price);
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#FFF1F2] text-[#E11D48]";
            remove.setAttribute("aria-label", `حذف ${template.title}`);
            remove.textContent = "×";
            remove.addEventListener("click", () => toggleFavorite(template.id));
            row.append(copy, remove);
            container.appendChild(row);
        });
    };

    const openTemplateDetails = (template) => {
        const modal = $("[data-details-modal]");
        $("[data-details-modal-title]", modal).textContent = "مشاهده جزئیات قالب";
        $("[data-details-category]", modal).textContent = template.category;
        $("[data-details-title]", modal).textContent = template.title;
        $("[data-details-description]", modal).textContent = template.description;
        $("[data-details-price]", modal).textContent = formatPrice(template.price);
        const addButton = $("[data-details-add-cart]", modal);
        addButton.onclick = () => addToCart(template);
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        openModalMotion(modal);
        document.body.classList.add("overflow-hidden");
        const close = $("[data-details-close]", modal);
        close.focus();
    };

    const closeTemplateDetails = () => {
        const modal = $("[data-details-modal]");
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        document.body.classList.remove("overflow-hidden");
    };

    const openSearch = () => {
        const panel = $("[data-search-panel]");
        panel.classList.remove("hidden");
        panel.classList.add("flex");
        openModalMotion(panel);
        const input = $("[data-dialog-search]", panel);
        window.setTimeout(() => input.focus(), 50);
    };
    const closeSearch = () => {
        const panel = $("[data-search-panel]");
        panel.classList.add("hidden");
        panel.classList.remove("flex");
    };

    const resetFilters = () => {
        state = { category: "all", price: "all", sort: "newest", search: "" };
        $("[data-sort]").value = "newest";
        $$("[data-category]").forEach((button) => button.setAttribute("aria-pressed", "false"));
        renderCatalog();
        showToast("فیلترها پاک شدند");
    };

    const setCategory = (category) => {
        state.category = category;
        $$("[data-category]").forEach((button) => {
            button.setAttribute("aria-pressed", String(button.dataset.category === category));
            button.classList.toggle("border-[#4F46E5]", button.dataset.category === category);
            button.classList.toggle("bg-[#F8F8FF]", button.dataset.category === category);
        });
        renderCatalog();
        $("#marketplace").scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const finderState = { step: 0, purpose: "", style: "" };
    const finderContent = $("[data-finder-content]");
    const renderFinder = () => {
        finderContent.replaceChildren();
        if (!reduceMotion) animateElement(finderContent, [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: 260, fill: "none" });
        const progress = document.createElement("div");
        progress.className = "h-1 overflow-hidden rounded-full bg-slate-100";
        const progressValue = document.createElement("div");
        progressValue.className = "h-full rounded-full bg-[#4F46E5] transition-all";
        progressValue.style.width = finderState.step === 0 ? "33%" : finderState.step === 1 ? "66%" : "100%";
        progress.appendChild(progressValue);
        finderContent.appendChild(progress);

        if (finderState.step < 2) {
            const question = document.createElement("p");
            question.className = "mt-6 font-[Morabba] text-2xl";
            question.textContent = finderState.step === 0 ? "برای چه کاری سایت می‌خوای؟" : "چه سبک طراحی را دوست داری؟";
            finderContent.appendChild(question);
            const options = document.createElement("div");
            options.className = finderState.step === 0 ? "mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4" : "mt-5 grid grid-cols-2 gap-2";
            const values = finderState.step === 0 ? categories : ["مینیمال", "مدرن", "لوکس", "خلاقانه"];
            values.forEach((value) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "min-h-16 rounded-xl border border-slate-200 px-3 text-xs font-bold transition hover:border-[#A78BFA] hover:bg-[#F7F8FF]";
                button.textContent = value;
                button.addEventListener("click", () => {
                    if (finderState.step === 0) finderState.purpose = value;
                    else finderState.style = value;
                    finderState.step += 1;
                    renderFinder();
                });
                options.appendChild(button);
            });
            finderContent.appendChild(options);
            const actions = document.createElement("div");
            actions.className = "mt-6 flex items-center justify-between";
            const back = document.createElement("button");
            back.type = "button";
            back.className = "h-10 rounded-xl border border-slate-200 px-4 text-xs";
            back.textContent = "بازگشت";
            back.disabled = finderState.step === 0;
            back.addEventListener("click", () => { finderState.step -= 1; renderFinder(); });
            const close = document.createElement("button");
            close.type = "button";
            close.className = "h-10 rounded-xl bg-[#080B24] px-4 text-xs text-white";
            close.textContent = "بستن";
            close.addEventListener("click", () => closeFinder());
            actions.append(back, close);
            finderContent.appendChild(actions);
        } else {
            let matches = templates.filter((template) => template.category === finderState.purpose && (finderState.style === "خلاقانه" || template.style === finderState.style));
            if (!matches.length) matches = templates.filter((template) => template.category === finderState.purpose).slice(0, 3);
            if (!matches.length) matches = templates.filter((template) => template.style === finderState.style).slice(0, 3);
            if (!matches.length) matches = templates.slice(0, 3);
            const title = document.createElement("p");
            title.className = "mt-5 font-[Morabba] text-2xl";
            title.textContent = "قالب‌های مناسب پیشنهاد شده";
            finderContent.appendChild(title);
            const grid = document.createElement("div");
            grid.className = "mt-5 grid gap-3 sm:grid-cols-3";
            matches.slice(0, 3).forEach((template) => grid.appendChild(makeCard(template)));
            finderContent.appendChild(grid);
            const reset = document.createElement("button");
            reset.type = "button";
            reset.className = "mt-5 h-10 rounded-xl border border-slate-200 px-4 text-xs";
            reset.textContent = "شروع دوباره";
            reset.addEventListener("click", () => { finderState.step = 0; finderState.purpose = ""; finderState.style = ""; renderFinder(); });
            finderContent.appendChild(reset);
        }
    };
    const openFinder = () => {
        finderState.step = 0;
        finderState.purpose = "";
        finderState.style = "";
        renderFinder();
        const modal = $("[data-finder-modal]");
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        openModalMotion(modal);
        document.body.classList.add("overflow-hidden");
    };
    const closeFinder = () => {
        const modal = $("[data-finder-modal]");
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        document.body.classList.remove("overflow-hidden");
    };

    const megaCategories = $("[data-mega-categories]");
    categories.forEach((category) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "flex min-h-14 items-center gap-3 rounded-xl border border-white/8 px-3 text-right text-xs text-white/80 transition hover:border-[#A78BFA]/30 hover:bg-white/[0.05]";
        const icon = document.createElement("span");
        icon.className = "grid h-8 w-8 place-items-center rounded-lg bg-[#A78BFA]/10 text-[#A78BFA]";
        icon.textContent = categoryIcons[category];
        const copy = document.createElement("span");
        const title = document.createElement("strong");
        title.className = "block";
        title.textContent = category;
        const description = document.createElement("small");
        description.className = "mt-1 block text-[9px] text-white/40";
        description.textContent = categoryDescriptions[category];
        copy.append(title, description);
        button.append(icon, copy);
        button.addEventListener("click", () => {
            setCategory(category);
            const menu = $("[data-mega-menu]");
            menu.classList.add("hidden");
            $("[data-mega-toggle]").setAttribute("aria-expanded", "false");
        });
        megaCategories.appendChild(button);
    });

    const mobileCategories = $("[data-mobile-categories]");
    ["all", ...categories].forEach((category) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "h-11 rounded-xl border border-slate-200 text-[11px]";
        button.textContent = category === "all" ? "همه قالب‌ها" : category;
        button.addEventListener("click", () => {
            state.category = category;
            renderCatalog();
        });
        mobileCategories.appendChild(button);
    });

    $("[data-mega-toggle]").addEventListener("click", (event) => {
        const menu = $("[data-mega-menu]");
        const open = menu.classList.contains("hidden");
        menu.classList.toggle("hidden", !open);
        event.currentTarget.setAttribute("aria-expanded", String(open));
        event.currentTarget.querySelector("svg")?.setAttribute("data-open", String(open));
        if (open && !reduceMotion) {
            animateElement(menu, [
                { opacity: 0, transform: "translateY(-8px)" },
                { opacity: 1, transform: "translateY(0)" }
            ], { duration: 260, fill: "none" });
            $$("[data-mega-categories] > *", menu).forEach((item, index) => animateElement(item, [
                { opacity: 0, transform: "translateY(8px)" },
                { opacity: 1, transform: "translateY(0)" }
            ], { duration: 260, delay: 60 + index * 35, fill: "none" }));
        }
    });

    let mobileOpen = false;
    const setMobileMenu = (open) => {
        mobileOpen = open;
        const menu = $("[data-mobile-menu]");
        const overlay = $("[data-mobile-overlay]");
        menu.classList.toggle("translate-x-full", !open);
        overlay.classList.toggle("hidden", !open);
        menu.setAttribute("aria-hidden", String(!open));
        $("[data-mobile-toggle]").setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("overflow-hidden", open);
    };
    $("[data-mobile-toggle]").addEventListener("click", () => setMobileMenu(!mobileOpen));
    $("[data-mobile-close]").addEventListener("click", () => setMobileMenu(false));
    $("[data-mobile-overlay]").addEventListener("click", () => setMobileMenu(false));

    $$("[data-favorites-open]").forEach((button) => button.addEventListener("click", openFavorites));
    $$("[data-cart-open]").forEach((button) => button.addEventListener("click", openCart));
    $$("[data-favorites-close]").forEach((button) => button.addEventListener("click", () => setPanel($("[data-favorites-panel]"), false)));
    $$("[data-cart-close]").forEach((button) => button.addEventListener("click", () => setPanel($("[data-cart-panel]"), false)));
    $("[data-panel-overlay]").addEventListener("click", () => {
        setPanel($("[data-cart-panel]"), false);
        setPanel($("[data-favorites-panel]"), false);
        setPanel($("[data-filter-panel]"), false);
    });

    $$("[data-search-open]").forEach((button) => button.addEventListener("click", openSearch));
    $("[data-search-close]").addEventListener("click", closeSearch);
    $("[data-search-panel]").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeSearch(); });
    $("[data-dialog-search]").addEventListener("input", (event) => {
        state.search = event.target.value.trim();
        renderCatalog();
    });
    $("[data-dialog-search-form]").addEventListener("submit", (event) => {
        event.preventDefault();
        closeSearch();
        $("#marketplace").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $$("[data-popular]").forEach((button) => button.addEventListener("click", () => {
        $("[data-dialog-search]").value = button.dataset.popular;
        state.search = button.dataset.popular;
        renderCatalog();
        closeSearch();
        $("#marketplace").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    $("[data-hero-search-form]").addEventListener("submit", (event) => {
        event.preventDefault();
        state.search = $("[data-search-input]").value.trim();
        renderCatalog();
        $("#marketplace").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("[data-search-input]").addEventListener("input", (event) => {
        state.search = event.target.value.trim();
        renderCatalog();
    });

    $$("[data-finder-open]").forEach((button) => button.addEventListener("click", openFinder));
    $("[data-finder-close]").addEventListener("click", closeFinder);
    $("[data-finder-modal]").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeFinder(); });
    $("[data-details-close]").addEventListener("click", closeTemplateDetails);
    $("[data-details-modal]").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeTemplateDetails(); });

    $$("[data-category]").forEach((button) => button.addEventListener("click", () => setCategory(button.dataset.category)));
    $$("[data-clear-category]").forEach((button) => button.addEventListener("click", () => setCategory("all")));
    $$("[data-filter-all]").forEach((button) => button.addEventListener("click", () => setCategory("all")));
    $$("[data-category-filter]").forEach((button) => button.addEventListener("click", () => setCategory(button.dataset.categoryFilter)));
    $$("[data-business-category]").forEach((button) => button.addEventListener("click", () => setCategory(button.dataset.businessCategory)));
    $$("[data-reset-filters]").forEach((button) => button.addEventListener("click", resetFilters));

    $("[data-sort]").addEventListener("change", (event) => {
        state.sort = event.target.value;
        renderCatalog();
    });
    $$("[data-price-filter]").forEach((button) => button.addEventListener("click", () => {
        state.price = button.dataset.priceFilter;
        renderCatalog();
    }));
    $("[data-filter-open]").addEventListener("click", () => setPanel($("[data-filter-panel]"), true));
    $$("[data-filter-close]").forEach((button) => button.addEventListener("click", () => setPanel($("[data-filter-panel]"), false)));

    $("[data-checkout]").addEventListener("click", () => showToast("پرداخت واقعی در این نسخه فعال نیست"));
    $("[data-back-to-top]").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    $("[data-announcement-close]").addEventListener("click", () => {
        const announcement = $("[data-announcement]");
        announcement.style.opacity = "0";
        window.setTimeout(() => announcement.remove(), 300);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        closeSearch();
        closeFinder();
        closeTemplateDetails();
        setPanel($("[data-cart-panel]"), false);
        setPanel($("[data-favorites-panel]"), false);
        setPanel($("[data-filter-panel]"), false);
        setMobileMenu(false);
    });

    const initializePageEntrance = () => {
        if (reduceMotion) return;
        const header = $("[data-header]");
        const logo = $("a", header);
        const navItems = $$("nav[aria-label=\"منو اصلی\"] > *", header);
        const actions = $$("div.flex.items-center.gap-1\\.5", header);
        animateElement(header, [
            { opacity: 0, transform: "translateY(-10px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: 520 });
        if (logo) animateElement(logo, [
            { opacity: 0, transform: "translateX(8px)" },
            { opacity: 1, transform: "translateX(0)" }
        ], { duration: 480, delay: 100 });
        navItems.forEach((item, index) => animateElement(item, [
            { opacity: 0, transform: "translateY(-5px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: 360, delay: 150 + index * 55 }));
        actions.forEach((item) => animateElement(item, [
            { opacity: 0, transform: "scale(.96)" },
            { opacity: 1, transform: "scale(1)" }
        ], { duration: 380, delay: 300 }));

        const heroCopy = $('[aria-labelledby="hero-title"] [data-reveal]');
        const heroVisual = $('[aria-labelledby="hero-title"] div[data-reveal]:last-child');
        if (heroCopy) animateElement(heroCopy, [
            { opacity: 0, transform: "translateY(22px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: 680, delay: 150, easing: "cubic-bezier(.16,1,.3,1)" });
        if (heroVisual) animateElement(heroVisual, [
            { opacity: 0, transform: "translateX(-28px) scale(.98)" },
            { opacity: 1, transform: "translateX(0) scale(1)" }
        ], { duration: 820, delay: 260, easing: "cubic-bezier(.16,1,.3,1)" });
    };

    const initializeScrollSystem = () => {
        const progress = $("[data-scroll-progress]");
        let progressFrame = null;
        const updateScrollProgress = () => {
            progressFrame = null;
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
            if (progress) progress.style.transform = `scaleX(${ratio})`;
            $("[data-header]").classList.toggle("shadow-[0_14px_50px_rgba(8,11,36,.22)]", window.scrollY > 20);
            const backToTop = $("[data-back-to-top]");
            if (backToTop) {
                backToTop.classList.toggle("hidden", window.scrollY < 700);
                backToTop.classList.toggle("translate-y-4", window.scrollY < 700);
                backToTop.classList.toggle("opacity-0", window.scrollY < 700);
            }
        };
        window.addEventListener("scroll", () => {
            if (!progressFrame) progressFrame = window.requestAnimationFrame(updateScrollProgress);
        }, { passive: true });
        updateScrollProgress();

        if (!("IntersectionObserver" in window)) {
            $$("[data-reveal]").forEach((element) => element.classList.remove("translate-y-5", "opacity-0"));
            return;
        }
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const element = entry.target;
                observer.unobserve(element);
                if (reduceMotion) {
                    element.classList.remove("translate-y-5", "opacity-0");
                    return;
                }
                element.classList.remove("translate-y-5", "opacity-0");
                element.classList.add("translate-y-0", "opacity-100");
                const children = element.matches("[data-category-grid], [data-template-grid], [data-newest-grid], [data-best-grid]")
                    ? $$(":scope > *", element)
                    : [];
                children.forEach((child, index) => animateElement(child, [
                    { opacity: 0, transform: "translateY(16px)" },
                    { opacity: 1, transform: "translateY(0)" }
                ], { duration: 520, delay: Math.min(index * 55, 260), easing: "cubic-bezier(.16,1,.3,1)" }));
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

        $$("[data-reveal]").forEach((element) => {
            if (!reduceMotion) element.classList.add("translate-y-5", "opacity-0", "transition", "duration-700");
            revealObserver.observe(element);
        });
    };

    const initializeCardMotion = () => {
        if (reduceMotion) return;
        $$(".template-card").forEach((card) => {
            card.addEventListener("pointerenter", () => {
                if (window.innerWidth < 1024) return;
                animateElement(card, [
                    { transform: "translateY(0)" },
                    { transform: "translateY(-5px)" }
                ], { duration: 220 });
                const artwork = $(".template-preview", card);
                if (artwork) animateElement(artwork, [
                    { transform: "scale(1)" },
                    { transform: "scale(1.025)" }
                ], { duration: 420 });
            });
            card.addEventListener("pointerleave", () => {
                animateElement(card, [
                    { transform: "translateY(-5px)" },
                    { transform: "translateY(0)" }
                ], { duration: 220 });
                const artwork = $(".template-preview", card);
                if (artwork) animateElement(artwork, [
                    { transform: "scale(1.025)" },
                    { transform: "scale(1)" }
                ], { duration: 260 });
            });
        });
    };

    const initializeInteractionMotion = () => {
        $$("button, .template-card [data-details-overlay], .template-card [data-add-cart]").forEach((button) => {
            button.addEventListener("pointerdown", () => {
                if (!reduceMotion) animateElement(button, [
                    { transform: "scale(1)" },
                    { transform: "scale(.975)" }
                ], { duration: 90, fill: "none" });
            });
            button.addEventListener("pointerup", () => {
                if (!reduceMotion) animateElement(button, [
                    { transform: "scale(.975)" },
                    { transform: "scale(1)" }
                ], { duration: 150, fill: "none" });
            });
        });

        if (!reduceMotion) $$("[data-category]").forEach((card, index) => animateElement(card, [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: 520, delay: 80 + index * 45 }));

        $$("details").forEach((details) => {
            details.addEventListener("toggle", () => {
                if (!details.open || reduceMotion) return;
                const answer = $("p", details);
                if (answer) animateElement(answer, [
                    { opacity: 0, transform: "translateY(-5px)" },
                    { opacity: 1, transform: "translateY(0)" }
                ], { duration: 260 });
            });
        });
    };

    const openModalMotion = (modal) => {
        if (reduceMotion) return;
        const surface = $("div", modal);
        animateElement(modal, [
            { opacity: 0 },
            { opacity: 1 }
        ], { duration: 220 });
        if (surface) animateElement(surface, [
            { opacity: 0, transform: "translateY(14px) scale(.985)" },
            { opacity: 1, transform: "translateY(0) scale(1)" }
        ], { duration: 360, easing: "cubic-bezier(.16,1,.3,1)" });
    };

    renderCatalog();
    renderCollections();
    renderCart();
    renderFavorites();
    updateCounters();
    initializeCardMotion();
    initializeScrollSystem();
    initializeInteractionMotion();
    initializePageLoader();
});
