document.addEventListener("DOMContentLoaded", () => {
    const page = document.querySelector("[data-dashboard-page]");
    if (!page) return;

    const faNumber = new Intl.NumberFormat("fa-IR");
    const notificationStorageKey = "codeaction-dashboard-read-notifications";

    function initializeSidebar() {
        const sidebar = document.querySelector("[data-sidebar]");
        const overlay = document.querySelector("[data-dashboard-overlay]");
        const mobileButton = document.querySelector("[data-mobile-sidebar]");
        const collapseButton = document.querySelector("[data-sidebar-collapse]");
        const shell = document.querySelector("[data-dashboard]");

        const setMobileSidebarOpen = (isOpen) => {
            sidebar.classList.toggle("is-open", isOpen);
            overlay.hidden = !isOpen;
            document.body.classList.toggle("dashboard-menu-open", isOpen);
            mobileButton.setAttribute("aria-expanded", String(isOpen));
        };

        collapseButton.addEventListener("click", () => {
            const collapsed = shell.classList.toggle("is-collapsed");
            sidebar.classList.toggle("is-collapsed", collapsed);
            collapseButton.setAttribute("aria-expanded", String(!collapsed));
            const label = collapsed ? "باز کردن منوی کناری" : "جمع کردن منوی کناری";
            collapseButton.setAttribute("aria-label", label);
            collapseButton.title = label;
        });

        mobileButton.addEventListener("click", () => {
            setMobileSidebarOpen(true);
        });

        overlay.addEventListener("click", () => setMobileSidebarOpen(false));
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") setMobileSidebarOpen(false);
        });

        window.matchMedia("(max-width:1100px)").addEventListener("change", (event) => {
            if (!event.matches) setMobileSidebarOpen(false);
        });
    }

    function initializePopovers() {
        const notificationButton = document.querySelector("[data-notification-button]");
        const userButton = document.querySelector("[data-user-menu-button]");
        const notificationPopover = document.querySelector("[data-notification-popover]");
        const userPopover = document.querySelector("[data-user-popover]");

        const closePopovers = () => {
            notificationPopover.hidden = true;
            userPopover.hidden = true;
            notificationButton.setAttribute("aria-expanded", "false");
            userButton.setAttribute("aria-expanded", "false");
        };

        notificationButton.addEventListener("click", (event) => {
            event.stopPropagation();
            const shouldOpen = notificationPopover.hidden;
            closePopovers();
            notificationPopover.hidden = !shouldOpen;
            notificationButton.setAttribute("aria-expanded", String(shouldOpen));
        });

        userButton.addEventListener("click", (event) => {
            event.stopPropagation();
            const shouldOpen = userPopover.hidden;
            closePopovers();
            userPopover.hidden = !shouldOpen;
            userButton.setAttribute("aria-expanded", String(shouldOpen));
        });

        document.addEventListener("click", (event) => {
            if (!(event.target instanceof Element)) return;
            if (!event.target.closest(".dashboard-popover") &&
                !event.target.closest("[data-notification-button]") &&
                !event.target.closest("[data-user-menu-button]")) {
                closePopovers();
            }
        });
    }

    function initializeNotifications() {
        const notificationItems = [...document.querySelectorAll("[data-notification-item]")];
        const popoverItems = [...document.querySelectorAll("[data-notification-popover-item]")];
        const allItems = [...notificationItems, ...popoverItems];
        const defaultReadIds = popoverItems
            .filter((item) => item.dataset.read === "true")
            .map((item) => item.dataset.notificationId);
        let readIds = new Set(defaultReadIds);

        try {
            const savedIds = window.localStorage.getItem(notificationStorageKey);
            if (savedIds !== null) {
                const parsedIds = JSON.parse(savedIds);
                if (Array.isArray(parsedIds) && parsedIds.every((id) => typeof id === "string")) {
                    readIds = new Set(parsedIds);
                } else {
                    console.warn("Saved dashboard notification state has an unexpected format.");
                }
            }
        } catch (error) {
            console.warn("Could not load dashboard notification state.", error);
        }

        const filterButtons = [...document.querySelectorAll("[data-notification-filter]")];
        let activeFilter = "all";

        const saveReadState = () => {
            try {
                window.localStorage.setItem(notificationStorageKey, JSON.stringify([...readIds]));
            } catch (error) {
                console.warn("Could not save dashboard notification state.", error);
            }
        };

        const updateUnreadCounter = (counter, count) => {
            counter.textContent = faNumber.format(count);
            if (!counter.hasAttribute("data-count-up")) return;

            counter.dataset.countUp = String(count);
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

            const startAt = performance.now();
            const duration = 900;
            counter.textContent = faNumber.format(0);
            const update = (now) => {
                if (!counter.isConnected || Number(counter.dataset.countUp) !== count) return;
                const progress = Math.min((now - startAt) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 4);
                counter.textContent = faNumber.format(Math.round(count * eased));
                if (progress < 1) requestAnimationFrame(update);
            };
            requestAnimationFrame(update);
        };

        const applyFilter = () => {
            notificationItems.forEach((item) => {
                const isRead = readIds.has(item.dataset.notificationId);
                const categoryMatches = activeFilter === "all" ||
                    (activeFilter === "unread" && !isRead) ||
                    (activeFilter !== "unread" && item.dataset.category === activeFilter);
                item.hidden = !categoryMatches;
            });

            const emptyState = document.querySelector("[data-notifications-empty]");
            if (emptyState) {
                emptyState.hidden = notificationItems.some((item) => !item.hidden);
            }
        };

        const updateNotifications = () => {
            allItems.forEach((item) => {
                const isRead = readIds.has(item.dataset.notificationId);
                item.dataset.read = String(isRead);
                item.classList.toggle("is-unread", !isRead);
                const readButton = item.querySelector("[data-mark-read]");
                if (readButton) {
                    readButton.disabled = isRead;
                    readButton.textContent = isRead ? "خوانده‌شده" : "علامت خوانده‌شده";
                }
            });

            const uniqueIds = new Set(popoverItems.map((item) => item.dataset.notificationId));
            const unreadCount = [...uniqueIds].filter((id) => !readIds.has(id)).length;
            document.querySelectorAll("[data-unread-count]").forEach((counter) => {
                updateUnreadCounter(counter, unreadCount);
                counter.hidden = unreadCount === 0 &&
                    Boolean(counter.closest(".dashboard-nav__item, .dashboard-icon-button"));
            });
            document.querySelectorAll("[data-unread-summary]").forEach((summary) => {
                summary.textContent = `${faNumber.format(unreadCount)} خوانده‌نشده`;
            });
            document.querySelectorAll("[data-unread-total]").forEach((total) => {
                total.textContent = faNumber.format(unreadCount);
            });
            applyFilter();
        };

        notificationItems.forEach((item) => {
            const readButton = item.querySelector("[data-mark-read]");
            if (!readButton) return;
            readButton.addEventListener("click", () => {
                readIds.add(item.dataset.notificationId);
                saveReadState();
                updateNotifications();
            });
        });

        popoverItems.forEach((item) => {
            item.addEventListener("click", () => {
                readIds.add(item.dataset.notificationId);
                saveReadState();
            });
        });

        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                activeFilter = button.dataset.notificationFilter;
                filterButtons.forEach((filterButton) => {
                    const isActive = filterButton === button;
                    filterButton.classList.toggle("is-active", isActive);
                    filterButton.setAttribute("aria-pressed", String(isActive));
                });
                applyFilter();
            });
        });

        document.querySelectorAll("[data-mark-all]").forEach((button) => {
            button.addEventListener("click", () => {
                popoverItems.forEach((item) => readIds.add(item.dataset.notificationId));
                saveReadState();
                updateNotifications();
            });
        });

        updateNotifications();
    }

    function initializeCourseFilters() {
        const grid = document.querySelector("[data-course-grid]");
        if (!grid) return;

        const cards = [...grid.querySelectorAll("[data-course-card]")];
        const filterButtons = [...document.querySelectorAll("[data-course-filter]")];
        const sortControl = document.querySelector("[data-course-sort]");
        const emptyState = document.querySelector("[data-courses-empty]");

        const applyFilter = () => {
            const selectedFilter = filterButtons.find((button) => button.classList.contains("is-active"))?.dataset.courseFilter || "all";
            let visibleCount = 0;

            cards.forEach((card) => {
                const matches = selectedFilter === "all" ||
                    (selectedFilter === "active" && card.dataset.courseStatus === "active") ||
                    (selectedFilter === "completed" && card.dataset.courseStatus === "completed") ||
                    (selectedFilter === "telegram" && card.dataset.telegram === "active");
                card.hidden = !matches;
                if (matches) visibleCount += 1;
            });

            emptyState.hidden = visibleCount !== 0;
        };

        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                filterButtons.forEach((filterButton) => {
                    const isActive = filterButton === button;
                    filterButton.classList.toggle("is-active", isActive);
                    filterButton.setAttribute("aria-pressed", String(isActive));
                });
                applyFilter();
            });
        });

        sortControl.addEventListener("change", () => {
            const sortBy = sortControl.value;
            const sortedCards = [...cards].sort((first, second) => {
                if (sortBy === "progress") {
                    return Number(second.dataset.progress) - Number(first.dataset.progress);
                }
                if (sortBy === "name") {
                    return first.dataset.name.localeCompare(second.dataset.name, "fa");
                }
                return first.dataset.activityOrder - second.dataset.activityOrder;
            });
            sortedCards.forEach((card) => grid.appendChild(card));
            applyFilter();
        });

        applyFilter();
    }

    function initializeFavorites() {
        const cards = [...document.querySelectorAll("[data-favorite-card]")];
        const emptyState = document.querySelector("[data-favorites-empty]");
        if (!cards.length || !emptyState) return;

        cards.forEach((card) => {
            card.querySelector("[data-remove-favorite]").addEventListener("click", () => {
                card.hidden = true;
                emptyState.hidden = cards.some((favorite) => !favorite.hidden);
            });
        });
    }

    function initializeOrderFilters() {
        const filter = document.querySelector("[data-order-filter]");
        const orders = [...document.querySelectorAll("[data-order-card]")];
        const emptyState = document.querySelector("[data-orders-empty]");
        if (!filter) return;

        const applyFilter = () => {
            let visibleCount = 0;
            orders.forEach((order) => {
                const matches = filter.value === "all" || order.dataset.orderStatus === filter.value;
                order.hidden = !matches;
                if (matches) visibleCount += 1;
            });
            emptyState.hidden = visibleCount !== 0;
        };

        filter.addEventListener("change", applyFilter);
        applyFilter();
    }

    function initializeSupportForm() {
        const form = document.querySelector("[data-support-form]");
        if (!form) return;

        const category = form.querySelector("[name='category']");
        const feedback = form.querySelector("[data-support-feedback]");

        document.querySelectorAll("[data-support-shortcut]").forEach((button) => {
            button.addEventListener("click", () => {
                category.value = button.dataset.supportShortcut;
                category.focus();
            });
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!form.reportValidity()) return;
            feedback.textContent = "این فرم نمایشی است؛ ثبت و پیگیری درخواست به اتصال Backend نیاز دارد.";
        });
    }

    function initializeProfileForm() {
        const form = document.querySelector("[data-profile-form]");
        if (!form) return;

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!form.reportValidity()) return;
            form.querySelector("[data-profile-feedback]").textContent =
                "اطلاعات در این نسخه فقط نمایشی است؛ ذخیرهٔ واقعی به اتصال Backend نیاز دارد.";
        });

        const passwordButton = document.querySelector("[data-password-toggle]");
        const passwordFields = document.querySelector("[data-password-fields]");
        if (passwordButton && passwordFields) {
            passwordButton.addEventListener("click", () => {
                const isOpening = passwordFields.hidden;
                passwordFields.hidden = !isOpening;
                passwordButton.setAttribute("aria-expanded", String(isOpening));
            });
        }
    }

    function initializeProgressAnimations() {
        const counters = [...document.querySelectorAll("[data-count-up]")]
            .filter((counter) => !counter.hasAttribute("data-unread-count"));
        const bars = [...document.querySelectorAll("[data-progress-bar]")];
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduceMotion) return;

        bars.forEach((bar, index) => {
            const target = `${bar.dataset.progressTarget}%`;
            bar.style.transition = "none";
            bar.style.width = "0%";
            window.setTimeout(() => {
                if (!bar.isConnected) return;
                requestAnimationFrame(() => {
                    bar.style.transition = "width 1400ms cubic-bezier(.22,1,.36,1)";
                    bar.style.width = target;
                });
            }, index * 130);
        });

        counters.forEach((counter, index) => {
            const target = Number(counter.dataset.countUp);
            if (!Number.isFinite(target)) return;

            const ring = counter.closest("[data-progress-ring]");
            const suffix = counter.dataset.countSuffix || "";
            const startAt = performance.now() + index * 120;
            const duration = 1250;
            counter.textContent = `${faNumber.format(0)}${suffix}`;
            if (ring) ring.style.setProperty("--progress", 0);

            const update = (now) => {
                if (!counter.isConnected) return;
                if (now < startAt) {
                    requestAnimationFrame(update);
                    return;
                }
                const progress = Math.min((now - startAt) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 4);
                const current = Math.round(target * eased);
                counter.textContent = `${faNumber.format(current)}${suffix}`;
                if (ring) ring.style.setProperty("--progress", current);
                if (progress < 1) requestAnimationFrame(update);
            };
            requestAnimationFrame(update);
        });
    }

    initializeSidebar();
    initializePopovers();
    initializeNotifications();
    initializeCourseFilters();
    initializeFavorites();
    initializeOrderFilters();
    initializeSupportForm();
    initializeProfileForm();
    initializeProgressAnimations();
});
