document.addEventListener("DOMContentLoaded", () => {
    const courses = [
        { id: 1, title: "طراحی رابط کاربری حرفه‌ای", instructor: "سارا احمدی", progress: 65, completed: 13, total: 20, telegram: "active", telegramUrl: "", lastActivity: "امروز، ۱۰:۴۰", purchaseDate: "۲۸ مهر ۱۴۰۵", price: "۱٬۸۵۰٬۰۰۰ تومان", image: "src/img/hero-architecture.svg", status: "active" },
        { id: 2, title: "توسعه فرانت‌اند با React", instructor: "علی رضایی", progress: 42, completed: 12, total: 32, telegram: "active", telegramUrl: "", lastActivity: "دیروز", purchaseDate: "۵ آبان ۱۴۰۵", price: "۲٬۴۹۰٬۰۰۰ تومان", image: "src/img/hero.png", status: "active" },
        { id: 3, title: "جاوااسکریپت کاربردی و مدرن", instructor: "علی رضایی", progress: 100, completed: 28, total: 28, telegram: "active", telegramUrl: "", lastActivity: "۱۰ روز پیش", purchaseDate: "۱۲ شهریور ۱۴۰۵", price: "۱٬۹۹۰٬۰۰۰ تومان", image: "src/img/hero-architecture.svg", status: "completed" }
    ];
    const notifications = [
        { id: 1, title: "دسترسی تلگرام آماده شد", text: "دسترسی دوره «طراحی رابط کاربری حرفه‌ای» فعال است.", date: "۱۰ دقیقه پیش", category: "دسترسی تلگرام", unread: true },
        { id: 2, title: "پرداخت سفارش شما تایید شد", text: "سفارش #CA-2841 با موفقیت ثبت شد.", date: "دیروز", category: "وضعیت پرداخت", unread: true },
        { id: 3, title: "جلسه جدید منتشر شد", text: "قسمت جدید در دوره React در دسترس است.", date: "۲ روز پیش", category: "اطلاعیه آموزشی", unread: true },
        { id: 4, title: "خوش آمدی به CodeAction", text: "محل مناسب برای شروع مسیر یادگیری شما.", date: "۲۰ مهر ۱۴۰۵", category: "اطلاعیه کداکشن", unread: false }
    ];
    const orders = [
        { id: "CA-2841", course: "طراحی رابط کاربری حرفه‌ای", date: "۲۸ مهر ۱۴۰۵", amount: "۱٬۸۵۰٬۰۰۰ تومان", status: "موفق", method: "درگاه بانکی" },
        { id: "CA-2764", course: "توسعه فرانت‌اند با React", date: "۵ آبان ۱۴۰۵", amount: "۲٬۴۹۰٬۰۰۰ تومان", status: "موفق", method: "درگاه بانکی" },
        { id: "CA-2630", course: "جاوااسکریپت کاربردی و مدرن", date: "۱۲ شهریور ۱۴۰۵", amount: "۱٬۹۹۰٬۰۰۰ تومان", status: "موفق", method: "درگاه بانکی" }
    ];
    const favorites = [
        { title: "Python برای هوش مصنوعی", instructor: "نیلوفر کریمی", category: "هوش مصنوعی", price: "۳٬۲۰۰٬۰۰۰ تومان", image: "src/img/hero.png" },
        { title: "API و طراحی بک‌اند مقیاس‌پذیر", instructor: "محمد شریفی", category: "بک‌اند", price: "۲٬۹۵۰٬۰۰۰ تومان", image: "src/img/hero-architecture.svg" }
    ];

    const content = document.querySelector("[data-dashboard-content]");
    const navItems = [...document.querySelectorAll("[data-view]")];
    const title = document.querySelector("[data-section-title]");
    const kicker = document.querySelector("[data-section-kicker]");
    const titles = {
        overview: ["نمای کلی", "پنل یادگیری"], courses: ["دوره‌های من", "کتابخانه آموزشی"],
        progress: ["ادامه یادگیری", "پیشرفت یادگیری"], favorites: ["دوره‌های علاقه‌مندی", "ذخیره‌های من"],
        certificates: ["گواهینامه‌های من", "دستاوردهای آموزشی"], orders: ["سفارش‌ها و خریدها", "مرکز مالی"],
        transactions: ["تراکنش‌ها", "مرکز مالی"], notifications: ["اعلان‌ها", "مرکز ارتباطات"],
        support: ["پشتیبانی", "کمک و راهنمایی"], profile: ["پروفایل و تنظیمات", "حساب کاربری"]
    };

    const icon = (name) => ({
        course: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3"></rect><path d="M8 8h8M8 12h5M8 16h7"></path></svg>',
        progress: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
        complete: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9"></circle><path d="m8 12 2.5 2.5L16 9"></path></svg>',
        clock: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
        certificate: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="9" r="5"></circle><path d="m8.5 13-1 8 4.5-2.5 4.5 2.5-1-8"></path></svg>',
        bell: '<svg viewBox="0 0 24 24" fill="none"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 20h4"></path></svg>'
    }[name]);

    const statCards = [
        ["course", "دوره‌های خریداری‌شده", "۳", "indigo"],
        ["progress", "در حال یادگیری", "۲", "blue"],
        ["complete", "دوره‌های تکمیل‌شده", "۱", "emerald"],
        ["clock", "ساعت یادگیری", "۴۸", "amber"],
        ["certificate", "گواهینامه‌ها", "—", "violet"],
        ["bell", "اعلان خوانده‌نشده", "۳", "rose"]
    ].map(([sym, label, value, color]) =>
        `<button type="button" class="dashboard-stat dashboard-stat--${color}" data-stat="${label}" aria-label="${label}: ${value}">
            <span class="dashboard-stat__icon">${icon(sym)}</span>
            <span><strong>${value}</strong><small>${label}</small></span>
        </button>`).join("");

    function courseCard(course) {
        const telegramLabel = course.telegram === "active" ? "دسترسی فعال" : "در انتظار فعال‌سازی";
        const action = course.status === "completed" ? "مشاهده گواهینامه" : "ادامه یادگیری";
        return `<article class="dashboard-course-card">
            <div class="dashboard-course-card__cover"><img src="${course.image}" alt="${course.title}"><span class="${course.status === "completed" ? "is-complete" : ""}">${course.status === "completed" ? "تکمیل‌شده" : "در حال یادگیری"}</span></div>
            <div class="dashboard-course-card__body">
                <h3>${course.title}</h3><p>${course.instructor}</p>
                <div class="dashboard-progress-row"><span>${telegramLabel}</span><strong>${course.progress}٪</strong></div>
                <div class="dashboard-progress"><span style="width:${course.progress}%"></span></div>
                <small>${course.completed} از ${course.total} جلسه</small>
                <button type="button" class="dashboard-course-card__action" data-view-link="${course.status === "completed" ? "certificates" : "progress"}">${action}<b>←</b></button>
            </div>
        </article>`;
    }

    function renderOverview() {
        const latest = courses[0];
        content.innerHTML = `
            <section class="dashboard-welcome"><div><p>سلام محمد، خوش اومدی! 👋</p><span>همه‌چیز برای ادامه مسیر یادگیریت آماده است.</span></div><time>یکشنبه، ۲۴ آذر ۱۴۰۵</time></section>
            <section class="dashboard-stats" aria-label="خلاصه وضعیت">${statCards}</section>
            <section class="dashboard-overview-grid">
                <article class="dashboard-continue">
                    <div class="dashboard-section-heading"><div><span>اولویت امروز</span><h2>ادامه یادگیری</h2></div><button type="button" data-view-link="progress">همه دوره‌ها</button></div>
                    <div class="dashboard-continue__body"><img src="${latest.image}" alt="پیش‌نمایش ${latest.title}">
                        <div class="dashboard-continue__copy"><div class="dashboard-badges"><span class="is-success">دسترسی فعال</span><span>آخرین فعالیت: ${latest.lastActivity}</span></div><h3>${latest.title}</h3><p>مدرس: ${latest.instructor}</p>
                            <div class="dashboard-progress-row"><span>پیشرفت یادگیری</span><strong>${latest.progress}٪</strong></div><div class="dashboard-progress"><span style="width:${latest.progress}%"></span></div><small>${latest.completed} جلسه از ${latest.total} جلسه تکمیل‌شده</small>
                            <button type="button" class="dashboard-primary" data-view-link="support">بررسی دسترسی تلگرام ←</button>
                        </div>
                    </div>
                </article>
                <aside class="dashboard-side-card"><div class="dashboard-section-heading"><div><span>وضعیت حساب</span><h2>فعالیت‌های فوری</h2></div></div>
                    <button type="button" class="dashboard-action-row" data-view-link="courses"><span class="dashboard-action-row__icon">۳</span><span><strong>دوره‌های من</strong><small>همه دوره‌ها یک‌جا</small></span><b>←</b></button>
                    <button type="button" class="dashboard-action-row" data-view-link="orders"><span class="dashboard-action-row__icon">۰</span><span><strong>پرداخت در انتظار</strong><small>همه پرداخت‌ها بررسی شدند</small></span><b>←</b></button>
                    <button type="button" class="dashboard-action-row" data-view-link="support"><span class="dashboard-action-row__icon">${icon("progress")}</span><span><strong>ارتباط با پشتیبانی</strong><small>پاسخگویی مستقیم</small></span><b>←</b></button>
                </aside>
            </section>
            <section class="dashboard-courses-preview"><div class="dashboard-section-heading"><div><span>کتابخانه آموزشی</span><h2>دوره‌های من</h2></div><button type="button" data-view-link="courses">مشاهده همه</button></div><div class="dashboard-course-grid">${courses.map(courseCard).join("")}</div></section>`;
        bindViewLinks();
    }

    function renderCourses() {
        content.innerHTML = `<section class="dashboard-toolbar"><div class="dashboard-filter-pills" data-course-filter><button type="button" class="is-active" data-filter="all">همه</button><button type="button" data-filter="active">در حال یادگیری</button><button type="button" data-filter="completed">تکمیل‌شده</button><button type="button" data-filter="telegram">دسترسی فعال</button></div><select class="dashboard-select" data-course-sort aria-label="مرتب‌سازی"><option value="activity">آخرین فعالیت</option><option value="progress">بیشترین پیشرفت</option><option value="name">نام دوره</option></select></section><div class="dashboard-course-grid dashboard-course-grid--large" data-course-grid>${courses.map(courseCard).join("")}</div>`;
        bindViewLinks();
        content.querySelectorAll("[data-filter]").forEach((button) => button.addEventListener("click", () => {
            content.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("is-active"));
            button.classList.add("is-active");
            const filter = button.dataset.filter;
            const filtered = filter === "all" ? courses : filter === "completed" ? courses.filter((course) => course.status === "completed") : courses.filter((course) => filter === "telegram" ? course.telegram === "active" : course.status === "active");
            content.querySelector("[data-course-grid]").innerHTML = filtered.map(courseCard).join("");
            bindViewLinks();
        }));
    }

    function renderProgress() {
        content.innerHTML = `<section class="dashboard-progress-hero"><div class="dashboard-progress-ring" style="--progress:58"><strong>٪۵۸</strong><span>پیشرفت کلی</span></div><div><span>وضعیت یادگیری</span><h2>۲ دوره فعال — مسیرت در حال پیشرفت است</h2><p>آخرین جلسه امروز، ۱۰:۴۰ در دوره طراحی رابط کاربری حرفه‌ای ثبت شد.</p></div></section><section class="dashboard-progress-grid">${courses.map((course) => `<article class="dashboard-progress-card"><div><span>${course.status === "completed" ? "تکمیل‌شده" : "در حال یادگیری"}</span><h3>${course.title}</h3></div><strong>${course.progress}٪</strong><div class="dashboard-progress"><span style="width:${course.progress}%"></span></div><small>${course.completed} از ${course.total} جلسه</small></article>`).join("")}</section><section class="dashboard-weekly"><div class="dashboard-section-heading"><div><span>فعالیت هفتگی</span><h2>۴۸ ساعت یادگیری ثبت‌شده</h2></div></div><div class="dashboard-week-chart">${[42,65,35,78,58,88,68].map((height, index) => `<div><span style="height:${height}%"></span><small>${["ش","ی","د","س","چ","پ","ج"][index]}</small></div>`).join("")}</div></section>`;
    }

    function renderOrders() {
        content.innerHTML = `<section class="dashboard-table-toolbar"><input type="search" placeholder="جست‌وجو در شماره یا نام دوره…" data-order-search><select class="dashboard-select" data-order-filter aria-label="وضعیت پرداخت"><option value="all">همه پرداخت‌ها</option><option value="موفق">پرداخت موفق</option><option value="pending">در انتظار پرداخت</option></select></section><div class="dashboard-orders" data-order-list>${orders.map(orderRow).join("")}</div>`;
        const search = content.querySelector("[data-order-search]");
        const filter = content.querySelector("[data-order-filter]");
        const refresh = () => {
            const term = search.value.trim();
            const filtered = orders.filter((order) => (!term || `${order.id} ${order.course}`.includes(term)) && (filter.value === "all" || order.status === filter.value));
            content.querySelector("[data-order-list]").innerHTML = filtered.length ? filtered.map(orderRow).join("") : '<div class="dashboard-empty">سفارشی با این مشخصات پیدا نشد.</div>';
        };
        search.addEventListener("input", refresh);
        filter.addEventListener("change", refresh);
    }
    function orderRow(order) {
        return `<article><div><span>شماره سفارش</span><strong>${order.id}</strong></div><div><span>دوره</span><strong>${order.course}</strong></div><div><span>تاریخ</span><strong>${order.date}</strong></div><div><span>مبلغ</span><strong>${order.amount}</strong></div><span class="dashboard-status is-success">${order.status}</span></article>`;
    }

    function renderFavorites() {
        content.innerHTML = `<section class="dashboard-favorites">${favorites.map((course, index) => `<article><img src="${course.image}" alt="${course.title}"><div><span>${course.category}</span><h3>${course.title}</h3><p>${course.instructor}</p><strong>${course.price}</strong></div><button type="button" data-remove-favorite="${index}" aria-label="حذف ${course.title} از علاقه‌مندی‌ها">حذف از علاقه‌مندی</button></article>`).join("")}</section>`;
        content.querySelectorAll("[data-remove-favorite]").forEach((button) => button.addEventListener("click", () => { favorites.splice(Number(button.dataset.removeFavorite), 1); renderFavorites(); }));
    }

    function renderCertificates() {
        content.innerHTML = `<section class="dashboard-empty-state"><span class="dashboard-empty-state__icon">${icon("certificate")}</span><h2>هنوز گواهینامه‌ای دریافت نکردی</h2><p>بعد از تکمیل دوره‌های واجد شرایط، گواهینامه‌ها اینجا نمایش داده می‌شوند.</p><button type="button" class="dashboard-primary" data-view-link="courses">بازگشت به دوره‌ها</button></section>`;
        bindViewLinks();
    }

    function renderNotifications() {
        content.innerHTML = `<section class="dashboard-notification-page"><div class="dashboard-filter-pills"><button type="button" class="is-active">همه</button><button type="button">خوانده‌نشده</button><button type="button">دسترسی تلگرام</button><button type="button">وضعیت پرداخت</button></div><div class="dashboard-notification-list">${notifications.map((item) => `<article class="${item.unread ? "is-unread" : ""}" data-notification-id="${item.id}"><span class="dashboard-notification-dot"></span><div><span>${item.category} · ${item.date}</span><h3>${item.title}</h3><p>${item.text}</p></div><button type="button" data-read="${item.id}" ${item.unread ? "" : "disabled"}>${item.unread ? "علامت خوانده‌شده" : "خوانده‌شده"}</button></article>`).join("")}</div></section>`;
        content.querySelectorAll("[data-read]").forEach((button) => button.addEventListener("click", () => { const item = notifications.find((notification) => notification.id === Number(button.dataset.read)); if (item) item.unread = false; renderNotifications(); updateUnread(); }));
    }

    function renderTransactions() {
        content.innerHTML = `<section class="dashboard-transactions"><article><div><span>شناسه تراکنش</span><strong>TRX-88420</strong></div><div><span>تاریخ</span><strong>۲۸ مهر ۱۴۰۵</strong></div><div><span>شرح</span><strong>خرید دوره طراحی رابط کاربری حرفه‌ای</strong></div><div><span>مبلغ</span><strong class="is-debit">− ۱٬۸۵۰٬۰۰۰ تومان</strong></div><span class="dashboard-status is-success">موفق</span></article></section>`;
    }

    function renderSupport() {
        content.innerHTML = `<section class="dashboard-support-grid"><article class="dashboard-support-form"><span>ثبت درخواست جدید</span><h2>چه مشکلی داری؟</h2><div class="dashboard-support-shortcuts">${["خرید دوره","فعالسازی تلگرام","مشکل پرداخت","مشکل ورود","دسترسی دوره","سایر موارد"].map((label) => `<button type="button">${label}</button>`).join("")}</div><label>موضوع <input type="text" placeholder="موضوع درخواست"></label><label>شرح مشکل <textarea rows="5" placeholder="کوتاه توضیح بده…"></textarea></label><button type="button" class="dashboard-primary" data-support-submit>ثبت درخواست</button><p data-support-feedback></p></article><aside class="dashboard-support-faq"><span>پاسخ‌های سریع</span><h2>سوالات متداول</h2><details><summary>دوره را کجا و چگونه مشاهده کنم؟</summary><p>دوره‌های اصلی از طریق دسترسی تلگرام ارائه می‌شوند.</p></details><details><summary>در انتظار فعال‌سازی تلگرام چطور پیگیری کنم؟</summary><p>موضوع «فعالسازی تلگرام» را در تیکت پشتیبانی ثبت کنید.</p></details><details><summary>پرداخت من ثبت نشده است؟</summary><p>شماره سفارش و زمان پرداخت را در تیکت پرداخت بنویسید.</p></details></aside></section>`;
        content.querySelectorAll(".dashboard-support-shortcuts button").forEach((button) => button.addEventListener("click", () => content.querySelector(".dashboard-support-form input").value = button.textContent));
        content.querySelector("[data-support-submit]").addEventListener("click", () => content.querySelector("[data-support-feedback]").textContent = "این فرم نمایشی Frontend است؛ ثبت واقعی به Backend نیاز دارد.");
    }

    function renderProfile() {
        content.innerHTML = `<section class="dashboard-profile"><aside><span class="dashboard-profile__avatar">م</span><h2>محمد رضایی</h2><p>کاربر شماره #۲۸۴۱</p><button type="button">ویرایش تصویر پروفایل</button></aside><form><div class="dashboard-section-heading"><div><span>اطلاعات حساب</span><h2>پروفایل شخصی</h2></div></div><div class="dashboard-profile-fields"><label>نام و نام خانوادگی<input type="text" value="محمد رضایی"></label><label>شماره موبایل<input type="tel" value="۰۹۱۲***۰۰۴۸"></label><label>ایمیل<input type="email" placeholder="example@email.com"></label><label>تاریخ عضویت<input type="text" value="۲۰ مهر ۱۴۰۵" disabled></label></div><div class="dashboard-profile-actions"><button type="button" class="dashboard-primary" data-save-profile>ذخیره تغییرات</button><button type="button" class="dashboard-secondary" data-password>تغییر گذرواژه</button></div><p data-profile-feedback></p></form></section>`;
        content.querySelector("[data-save-profile]").addEventListener("click", () => content.querySelector("[data-profile-feedback]").textContent = "تغییرات فقط نمایشی است.");
        content.querySelector("[data-password]").addEventListener("click", () => content.querySelector("[data-profile-feedback]").textContent = "تغییر گذرواژه به API احراز هویت نیاز دارد.");
    }

    function bindViewLinks() {
        content.querySelectorAll("[data-view-link]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.viewLink)));
    }
    function closePopovers() {
        document.querySelector("[data-notification-popover]").hidden = true;
        document.querySelector("[data-user-popover]").hidden = true;
    }
    function closeMobileSidebar() {
        document.querySelector("[data-sidebar]").classList.remove("is-open");
        document.querySelector("[data-dashboard-overlay]").hidden = true;
        document.body.classList.remove("dashboard-menu-open");
    }
    function setView(view) {
        navItems.forEach((item) => { item.classList.toggle("is-active", item.dataset.view === view); item.toggleAttribute("aria-current", item.dataset.view === view); });
        if (!titles[view]) view = "overview";
        title.textContent = titles[view][0];
        kicker.textContent = titles[view][1];
        const renderers = { overview: renderOverview, courses: renderCourses, progress: renderProgress, favorites: renderFavorites, certificates: renderCertificates, orders: renderOrders, transactions: renderTransactions, notifications: renderNotifications, support: renderSupport, profile: renderProfile };
        renderers[view]();
        closePopovers();
        closeMobileSidebar();
        history.replaceState(null, "", `#${view}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function updateUnread() {
        const count = notifications.filter((item) => item.unread).length;
        document.querySelectorAll("[data-unread-nav],[data-unread-top]").forEach((element) => element.textContent = count);
        document.querySelector("[data-unread-popover]").textContent = `${count} خوانده‌نشده`;
    }

    navItems.forEach((item) => item.addEventListener("click", () => setView(item.dataset.view)));
    document.querySelectorAll("[data-user-menu-button]").forEach((button) => button.addEventListener("click", (event) => { event.stopPropagation(); const popover = document.querySelector("[data-user-popover]"); popover.hidden = !popover.hidden; document.querySelector("[data-notification-popover]").hidden = true; }));
    document.querySelector("[data-notification-button]").addEventListener("click", (event) => { event.stopPropagation(); const popover = document.querySelector("[data-notification-popover]"); popover.hidden = !popover.hidden; document.querySelector("[data-user-popover]").hidden = true; });
    document.addEventListener("click", (event) => { if (!event.target.closest(".dashboard-popover") && !event.target.closest("[data-user-menu-button]") && !event.target.closest("[data-notification-button]")) closePopovers(); });
    document.querySelector("[data-sidebar-collapse]").addEventListener("click", () => { document.querySelector("[data-dashboard]").classList.toggle("is-collapsed"); document.querySelector("[data-sidebar]").classList.toggle("is-collapsed"); });
    document.querySelector("[data-mobile-sidebar]").addEventListener("click", () => { document.querySelector("[data-sidebar]").classList.add("is-open"); document.querySelector("[data-dashboard-overlay]").hidden = false; document.body.classList.add("dashboard-menu-open"); });
    document.querySelector("[data-dashboard-overlay]").addEventListener("click", closeMobileSidebar);

    const searchDialog = document.querySelector("[data-search-dialog]");
    const searchInput = document.querySelector("[data-search-input]");
    const searchResults = document.querySelector("[data-search-results]");
    const openSearch = () => { searchDialog.showModal(); requestAnimationFrame(() => searchInput.focus()); };
    document.querySelector("[data-search-open]").addEventListener("click", openSearch);
    document.querySelector("[data-search-close]").addEventListener("click", () => searchDialog.close());
    document.addEventListener("keydown", (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); } if (event.key === "Escape") closeMobileSidebar(); });
    searchInput.addEventListener("input", () => {
        const term = searchInput.value.trim();
        if (!term) { searchResults.innerHTML = "<span>دنبال چه چیزی هستی؟</span>"; return; }
        const matches = [
            ...courses.filter((course) => `${course.title} ${course.instructor}`.includes(term)).map((course) => ({ title: course.title, meta: "دوره", view: "courses" })),
            ...orders.filter((order) => `${order.id} ${order.course}`.includes(term)).map((order) => ({ title: `${order.course} — ${order.id}`, meta: "سفارش", view: "orders" })),
            ...notifications.filter((item) => `${item.title} ${item.text}`.includes(term)).map((item) => ({ title: item.title, meta: item.category, view: "notifications" }))
        ].slice(0, 7);
        searchResults.innerHTML = matches.length ? matches.map((match) => `<button type="button" data-search-view="${match.view}"><span><strong>${match.title}</strong><small>${match.meta}</small></span><b>←</b></button>`).join("") : '<div class="dashboard-empty">نتیجه‌ای پیدا نشد.</div>';
        searchResults.querySelectorAll("[data-search-view]").forEach((button) => button.addEventListener("click", () => { searchDialog.close(); setView(button.dataset.searchView); }));
    });

    const notificationList = document.querySelector("[data-notification-list]");
    const renderPopover = () => {
        notificationList.innerHTML = notifications.slice(0, 4).map((item) => `<button type="button" class="${item.unread ? "is-unread" : ""}" data-pop-notification="${item.id}"><span>${item.category}</span><strong>${item.title}</strong><small>${item.date}</small></button>`).join("");
        notificationList.querySelectorAll("[data-pop-notification]").forEach((button) => button.addEventListener("click", () => { const item = notifications.find((notification) => notification.id === Number(button.dataset.popNotification)); if (item) item.unread = false; updateUnread(); closePopovers(); setView("notifications"); }));
    };
    renderPopover();
    document.querySelector("[data-mark-all]").addEventListener("click", () => { notifications.forEach((item) => item.unread = false); updateUnread(); renderPopover(); });
    document.querySelectorAll("[data-view-link]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.viewLink)));

    updateUnread();
    const initialView = location.hash.replace("#", "");
    setView(titles[initialView] ? initialView : "overview");
});
