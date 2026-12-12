document.addEventListener("DOMContentLoaded", () => {
    const courses = [
        { id: 1, title: "توسعه فرانت‌اند با React", instructor: "علی رضایی", category: "فرانت‌اند", level: "پیشرفته", duration: "۲۴ ساعت", lessons: 32, price: 2490000, language: "فارسی", updated: "آذر ۱۴۰۵", image: "src/img/hero-architecture.svg", subtitle: "از مفاهیم پایه تا ساخت یک رابط کاربری قابل توسعه با React و JavaScript مدرن.", description: "این دوره مفاهیم React را در قالب پروژه‌های واقعی تمرین می‌کند تا بتوانید رابط‌های کاربری قابل نگهداری بسازید و منطق کامپوننت‌ها را درک کنید." },
        { id: 2, title: "الگوریتم‌ها و ساختار داده‌ها", instructor: "محمد شریفی", category: "مبانی برنامه‌نویسی", level: "متوسط", duration: "۱۸ ساعت", lessons: 26, price: 0, language: "فارسی", updated: "آبان ۱۴۰۵", image: "src/img/hero.png", subtitle: "مسائل رایج را با ساختار داده‌های مناسب حل کنید.", description: "مروری پروژه‌محور بر الگوریتم‌ها، تحلیل پیچیدگی و انتخاب ساختار داده برای حل مسئله." },
        { id: 3, title: "Python برای هوش مصنوعی", instructor: "نیلوفر کریمی", category: "هوش مصنوعی", level: "متوسط", duration: "۳۰ ساعت", lessons: 38, price: 3200000, language: "فارسی", updated: "آذر ۱۴۰۵", image: "src/img/hero-architecture.svg", subtitle: "Python را برای مدل‌سازی و هوش مصنوعی کاربردی یاد بگیرید.", description: "با ابزارهای اصلی داده، یادگیری ماشین و ساخت مدل‌های کاربردی آشنا شوید." },
        { id: 4, title: "طراحی تجربه و رابط کاربری", instructor: "سارا احمدی", category: "UI/UX", level: "مبتدی", duration: "۱۶ ساعت", lessons: 22, price: 1850000, language: "فارسی", updated: "شهریور ۱۴۰۵", image: "src/img/hero.png", subtitle: "تجربه‌های دیجیتال واضح، قابل استفاده و حرفه‌ای طراحی کنید.", description: "فرآیند تحقیق، وایرفریم، رابط کاربری و تست بهبود تجربه را تمرین کنید." },
        { id: 5, title: "جاوااسکریپت کاربردی و مدرن", instructor: "علی رضایی", category: "فرانت‌اند", level: "متوسط", duration: "۲۰ ساعت", lessons: 28, price: 1990000, language: "فارسی", updated: "آبان ۱۴۰۵", image: "src/img/hero-architecture.svg", subtitle: "جاوااسکریپت مدرن را برای وب واقعی یاد بگیرید.", description: "مبانی، DOM، ماژول‌ها و الگوهای مدرن JavaScript را در پروژه‌های عملی تمرین کنید." },
        { id: 6, title: "پایتون برای تحلیل داده", instructor: "محمد شریفی", category: "پایتون", level: "مبتدی", duration: "۱۴ ساعت", lessons: 20, price: 0, language: "فارسی", updated: "مرداد ۱۴۰۵", image: "src/img/hero.png", subtitle: "داده‌ها را پاکسازی، تحلیل و گزارش کنید.", description: "شروع کار با پایتون، Pandas و تحلیل مجموعه‌داده‌های واقعی." },
        { id: 7, title: "API و طراحی بک‌اند مقیاس‌پذیر", instructor: "محمد شریفی", category: "بک‌اند", level: "پیشرفته", duration: "۲۸ ساعت", lessons: 35, price: 2950000, language: "فارسی", updated: "آذر ۱۴۰۵", image: "src/img/hero-architecture.svg", subtitle: "APIهای امن و قابل نگهداری برای محصولات واقعی بسازید.", description: "طراحی مسیرهای API، پایگاه داده، احراز هویت و مقیاس‌پذیری بک‌اند." },
        { id: 8, title: "React Native برای اپلیکیشن‌های موبایل", instructor: "علی رضایی", category: "موبایل", level: "متوسط", duration: "۲۶ ساعت", lessons: 31, price: 2750000, language: "فارسی", updated: "مهر ۱۴۰۵", image: "src/img/hero.png", subtitle: "یک اپلیکیشن موبایل قابل توسعه بسازید.", description: "از چیدمان و ناوبری تا اتصال داده و انتشار اپلیکیشن با React Native." },
        { id: 9, title: "سیستم‌های طراحی برای تیم‌های محصول", instructor: "سارا احمدی", category: "UI/UX", level: "پیشرفته", duration: "۱۲ ساعت", lessons: 18, price: 2200000, language: "فارسی", updated: "آبان ۱۴۰۵", image: "src/img/hero-architecture.svg", subtitle: "سامانه‌های طراحی یکپارچه برای تیم‌های مقیاس‌پذیر.", description: "توکن‌ها، کامپوننت‌ها، مستندسازی و همکاری بین طراحی و توسعه." },
        { id: 10, title: "پایگاه داده‌های SQL عملی", instructor: "محمد شریفی", category: "بک‌اند", level: "مبتدی", duration: "۱۰ ساعت", lessons: 15, price: 890000, language: "فارسی", updated: "مرداد ۱۴۰۵", image: "src/img/hero.png", subtitle: "از پرس‌وجو تا طراحی پایگاه داده کاربردی.", description: "SQL، روابط داده، طراحی جدول و گزارش‌گیری عملی را یاد بگیرید." }
    ];

    const params = new URLSearchParams(window.location.search);
    const courseId = Number(params.get("course")) || 1;
    const course = courses.find(item => item.id === courseId) || courses[0];
    const formatCurrency = value => value ? `${new Intl.NumberFormat("fa-IR").format(value)} تومان` : "رایگان";
    const setText = (selector, value) => document.querySelectorAll(selector).forEach(element => element.textContent = value);

    setText("[data-course-title]", course.title);
    setText("[data-course-subtitle]", course.subtitle);
    setText("[data-course-description]", course.description);
    setText("[data-course-category]", course.category);
    setText("[data-course-category-badge]", course.category);
    setText("[data-course-status]", course.level);
    setText("[data-course-duration]", course.duration);
    setText("[data-course-lessons]", `${new Intl.NumberFormat("fa-IR").format(course.lessons)} درس`);
    setText("[data-course-language]", course.language);
    setText("[data-course-updated]", course.updated);
    setText("[data-course-instructor]", course.instructor);
    setText("[data-course-price]", formatCurrency(course.price));

    document.title = `${course.title} | CodeAction`;
    document.querySelectorAll("[data-course-title]").forEach((element, index) => {
        if (element.closest(".course-cover__title")) element.innerHTML = course.title.replace(" با ", "<br>با ");
    });
    document.querySelectorAll(".course-cover img").forEach(image => { image.src = course.image; image.alt = `پیش‌نمایش دوره ${course.title}`; });
    document.querySelectorAll("[data-purchase-label]").forEach(label => label.textContent = course.price ? "خرید دوره" : "دریافت رایگان");

    const outcomes = [
        "ساخت پروژه‌های نزدیک به محیط واقعی",
        "درک مفاهیم و انتخاب ابزارهای مناسب",
        "تمرین تمرین‌های مرحله‌ای و پروژه‌محور",
        "آماده شدن برای ادامه مسیر تخصصی"
    ];
    const outcomesRoot = document.querySelector("[data-learning-outcomes]");
    if (outcomesRoot) outcomesRoot.innerHTML = outcomes.map(text => `<p class="course-outcome">${text}</p>`).join("");

    const modules = [
        { title: "مبانی و آمادگی پروژه", count: 5, lessons: ["معرفی مسیر یادگیری", "بررسی محیط کار", "مفاهیم پایه", "ساختار پروژه"] },
        { title: "یادگیری مفاهیم اصلی", count: 10, lessons: ["اصول اصلی", "جزئیات کاربردی", "تمرین کدنویسی", "رفع ایراد"] },
        { title: "ساخت پروژه عملی", count: 8, lessons: ["طراحی ساختار پروژه", "پیاده‌سازی بخش‌های اصلی", "بهینه‌سازی", "تحویل و مرور"] }
    ];
    const curriculumRoot = document.querySelector("[data-curriculum]");
    if (curriculumRoot) curriculumRoot.innerHTML = modules.map((module, moduleIndex) => `
        <article class="course-module ${moduleIndex === 0 ? "is-open" : ""}">
            <button type="button" class="course-module__toggle" aria-expanded="${moduleIndex === 0}">
                <strong>${module.title}</strong><span>${new Intl.NumberFormat("fa-IR").format(module.count)} درس</span><i aria-hidden="true">⌄</i>
            </button>
            <div class="course-module__lessons">${module.lessons.map((lesson, lessonIndex) => `<div class="course-lesson"><span>${lesson}</span><span>${new Intl.NumberFormat("fa-IR").format(lessonIndex + 1)}۰ دقیقه</span></div>`).join("")}</div>
        </article>`).join("");

    document.querySelectorAll(".course-module__toggle").forEach(toggle => toggle.addEventListener("click", () => {
        const module = toggle.closest(".course-module");
        const open = module.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
    }));
    document.querySelector("[data-expand-all]")?.addEventListener("click", event => {
        const expand = event.currentTarget.getAttribute("aria-expanded") !== "true";
        event.currentTarget.setAttribute("aria-expanded", String(expand));
        event.currentTarget.textContent = expand ? "بستن همه" : "باز کردن همه";
        document.querySelectorAll(".course-module").forEach(module => {
            module.classList.toggle("is-open", expand);
            module.querySelector(".course-module__toggle")?.setAttribute("aria-expanded", String(expand));
        });
    });

    const requirementsRoot = document.querySelector("[data-requirements]");
    if (requirementsRoot) requirementsRoot.innerHTML = ["آشنایی اولیه با مفاهیم وب یا برنامه‌نویسی", "یک رایانه و مرورگر به‌روز", "علاقه به تمرین عملی و پروژه‌محور"].map(text => `<p>${text}</p>`).join("");
    const audienceRoot = document.querySelector("[data-audience]");
    if (audienceRoot) audienceRoot.innerHTML = ["توسعه‌دهندگان تازه‌کار", "افراد در حال تغییر مسیر شغلی", "توسعه‌دهندگان با تجربه که می‌خواهند مهارت را عمیق‌تر کنند"].map(text => `<p>${text}</p>`).join("");

    const faqs = [
        ["آیا فایل‌های دوره در وب‌سایت پخش می‌شوند؟", "خیر. پس از تأیید خرید، اطلاعات دسترسی اصلی از طریق کانال خصوصی تلگرام ارائه می‌شود."],
        ["آیا دوره یکبار خرید است؟", "بله، اطلاعات خرید و دسترسی با حساب کاربری شما نگهداری می‌شود."],
        ["پیش‌نیازهای اصلی چیست؟", "پیش‌نیازها در بخش مربوطه نوشته شده‌اند و در مراحل اولیه برای همه مرور می‌شوند."]
    ];
    const faqRoot = document.querySelector("[data-faq]");
    if (faqRoot) faqRoot.innerHTML = faqs.map(([question, answer]) => `<article class="course-faq-item"><button type="button" aria-expanded="false"><span>${question}</span><span aria-hidden="true">+</span></button><p>${answer}</p></article>`).join("");
    document.querySelectorAll(".course-faq-item button").forEach(button => button.addEventListener("click", () => {
        const item = button.closest(".course-faq-item");
        const open = item.classList.toggle("is-open");
        button.setAttribute("aria-expanded", String(open));
        button.lastElementChild.textContent = open ? "−" : "+";
    }));

    const related = courses.filter(item => item.id !== course.id).slice(0, 3);
    const relatedRoot = document.querySelector("[data-related-courses]");
    if (relatedRoot) relatedRoot.innerHTML = related.map(item => `
        <a class="course-related-card" href="course-detail.html?course=${item.id}">
            <img src="${item.image}" alt="" loading="lazy"><div><span>${item.category}</span><h3>${item.title}</h3><strong>${formatCurrency(item.price)}</strong></div>
        </a>`).join("");

    const tabs = [
        ["overview", "بررسی دوره"], ["curriculum", "سرفصل‌ها"], ["instructor", "مدرس"], ["requirements", "پیش‌نیازها"], ["audience", "مخاطب"], ["faq", "سوالات"]
    ];
    const mainContent = document.querySelector(".course-main-content");
    if (mainContent) {
        const tabRoot = document.createElement("nav");
        tabRoot.className = "course-tabs";
        tabRoot.setAttribute("aria-label", "بخش‌های دوره");
        tabRoot.innerHTML = tabs.map(([id, label], index) => `<button type="button" class="course-tab ${index === 0 ? "is-active" : ""}" data-course-tab="${id}">${label}</button>`).join("");
        mainContent.insertBefore(tabRoot, mainContent.firstChild);
        const sections = Array.from(mainContent.querySelectorAll(".course-section"));
        const activateTab = id => {
            sections.forEach(section => section.hidden = section.id !== id);
            tabRoot.querySelectorAll("[data-course-tab]").forEach(tab => tab.classList.toggle("is-active", tab.dataset.courseTab === id));
        };
        tabRoot.addEventListener("click", event => {
            const tab = event.target.closest("[data-course-tab]");
            if (tab) activateTab(tab.dataset.courseTab);
        });
        activateTab("overview");
    }

    const toast = document.createElement("div");
    toast.className = "course-detail-toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
    document.querySelectorAll("[data-purchase-action]").forEach(button => button.addEventListener("click", () => {
        toast.textContent = course.price ? "پرداخت این دوره در مرحله بعدی آماده‌سازی می‌شود." : "دوره رایگان برای شما آماده شده است.";
        toast.classList.add("is-visible");
        window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
    }));

    const header = document.querySelector("[data-header]");
    window.addEventListener("scroll", () => header?.classList.toggle("site-header--scrolled", window.scrollY > 12), { passive: true });
    document.querySelector("[data-back-to-top]")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const closeMenu = document.querySelector("[data-mobile-close]");
    const setMenu = open => {
        mobileMenu?.classList.toggle("is-open", open);
        mobileMenu?.setAttribute("aria-hidden", String(!open));
        mobileToggle?.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("overflow-hidden", open);
    };
    mobileToggle?.addEventListener("click", () => setMenu(mobileToggle.getAttribute("aria-expanded") !== "true"));
    closeMenu?.addEventListener("click", () => setMenu(false));
    mobileMenu?.addEventListener("click", event => { if (event.target === mobileMenu) setMenu(false); });

    const videoPlay = document.querySelector("[data-video-play]");
    videoPlay?.addEventListener("click", () => {
        const notice = document.querySelector(".course-video__notice");
        if (notice) notice.textContent = "ویدئوی معرفی به زودی منتشر می‌شود";
        toast.textContent = "ویدئوی معرفی این دوره هنوز تنظیم نشده است.";
        toast.classList.add("is-visible");
        window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
    });
});
