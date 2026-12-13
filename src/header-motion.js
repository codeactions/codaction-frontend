document.addEventListener("DOMContentLoaded", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    document.querySelectorAll("[data-header]").forEach((header) => {
        const inner = header.querySelector(".mobile-header-row");
        const spotlight = document.createElement("span");
        spotlight.className = "site-header__spotlight";
        spotlight.setAttribute("aria-hidden", "true");
        header.prepend(spotlight);

        header.addEventListener("pointerenter", () => header.classList.add("is-pointer-active"));
        header.addEventListener("pointerleave", () => {
            header.classList.remove("is-pointer-active");
            if (inner) {
                inner.style.setProperty("--header-tilt-x", "0deg");
                inner.style.setProperty("--header-tilt-y", "0deg");
                inner.style.setProperty("--header-move-x", "0px");
                inner.style.setProperty("--header-move-y", "0px");
            }
        });

        header.addEventListener("pointermove", (event) => {
            if (window.innerWidth < 1024) return;
            const rect = header.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const normalizedX = (x / rect.width - 0.5) * 2;
            const normalizedY = (y / rect.height - 0.5) * 2;

            header.style.setProperty("--header-x", `${x}px`);
            header.style.setProperty("--header-y", `${y}px`);
            if (inner) {
                inner.style.setProperty("--header-tilt-x", `${normalizedY * -1.2}deg`);
                inner.style.setProperty("--header-tilt-y", `${normalizedX * 1.8}deg`);
                inner.style.setProperty("--header-move-x", `${normalizedX * 1.5}px`);
                inner.style.setProperty("--header-move-y", `${normalizedY * 1}px`);
            }
        });

        const nav = header.querySelector('nav[aria-label="منو اصلی"]');
        if (!nav) return;

        const tracker = document.createElement("span");
        tracker.className = "header-nav-tracker";
        tracker.setAttribute("aria-hidden", "true");
        nav.append(tracker);

        const links = Array.from(nav.querySelectorAll(".header-link, .nav-link"));

        const moveTracker = (link, visible = true) => {
            if (!link) {
                tracker.classList.remove("is-visible");
                return;
            }
            const navRect = nav.getBoundingClientRect();
            const linkRect = link.getBoundingClientRect();
            tracker.style.width = `${linkRect.width}px`;
            tracker.style.setProperty("--tracker-x", `${linkRect.left - navRect.left}px`);
            tracker.style.setProperty("--tracker-scale", "1");
            tracker.classList.toggle("is-visible", visible);
        };

        const activeLink = links.find((link) => link.classList.contains("active"));
        tracker.classList.remove("is-visible");

        links.forEach((link) => {
            link.addEventListener("pointerenter", (event) => {
                nav.classList.add("is-nav-hovering");
                links.forEach((item) => item.classList.remove("is-nav-hover"));
                link.classList.add("is-nav-hover");
                moveTracker(link);

                const rect = link.getBoundingClientRect();
                link.style.setProperty("--link-x", `${(event.clientX - (rect.left + rect.width / 2)) * 0.09}px`);
                link.style.setProperty("--link-y", `${(event.clientY - (rect.top + rect.height / 2)) * 0.12}px`);
            });

            link.addEventListener("pointermove", (event) => {
                const rect = link.getBoundingClientRect();
                link.style.setProperty("--link-x", `${(event.clientX - (rect.left + rect.width / 2)) * 0.12}px`);
                link.style.setProperty("--link-y", `${(event.clientY - (rect.top + rect.height / 2)) * 0.16}px`);
            });

            link.addEventListener("pointerleave", () => {
                link.classList.remove("is-nav-hover");
                link.style.setProperty("--link-x", "0px");
                link.style.setProperty("--link-y", "0px");
            });
        });

        nav.addEventListener("pointerleave", () => {
            nav.classList.remove("is-nav-hovering");
            links.forEach((link) => link.classList.remove("is-nav-hover"));
            tracker.classList.remove("is-visible");
        });

        window.addEventListener("resize", () => tracker.classList.remove("is-visible"));
    });
});
