document.addEventListener("DOMContentLoaded", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = document.querySelectorAll("[data-reveal]");
    const toast = document.querySelector("[data-copy-toast]");
    let toastTimer;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -30px" });
        revealItems.forEach((item) => observer.observe(item));
    }

    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("is-visible");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
    };

    const copyText = async (text) => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        textarea.remove();
        if (!copied) throw new Error("Copy failed");
    };

    document.querySelectorAll("[data-copy]").forEach((button) => {
        button.addEventListener("click", async () => {
            const text = button.dataset.copy;
            const label = button.dataset.copyLabel || "کپی";
            try {
                await copyText(text);
                showToast("کپی شد");
                button.classList.add("is-copied");
                const textNode = button.querySelector("[data-copy-text]");
                if (textNode) textNode.textContent = "کپی شد";
                if (button.textContent.trim() === label) button.textContent = "کپی شد";
                window.setTimeout(() => {
                    button.classList.remove("is-copied");
                    if (textNode) textNode.textContent = label;
                    if (button.textContent.trim() === "کپی شد" && !textNode) button.textContent = label;
                }, 1800);
            } catch (error) {
                showToast("امکان کپی وجود ندارد");
            }
        });
    });

    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const closeButton = document.querySelector("[data-mobile-close]");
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
    document.querySelectorAll("[data-mobile-link]").forEach((link) => link.addEventListener("click", () => setMenuState(false)));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenuState(false); });

    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
        document.querySelectorAll("[data-support-card]").forEach((card) => {
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${y * -3.5}deg) rotateY(${x * 3.5}deg) translateY(-5px)`;
            });
            card.addEventListener("pointerleave", () => {
                card.style.transform = "";
            });
        });
        document.querySelectorAll("[data-social-card]").forEach((card) => {
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(800px) rotateX(${y * -2.5}deg) rotateY(${x * 2.5}deg) translateY(-5px)`;
            });
            card.addEventListener("pointerleave", () => { card.style.transform = ""; });
        });
    }

    document.querySelector("[data-back-to-top]")?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
});
