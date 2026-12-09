document.addEventListener("DOMContentLoaded", () => {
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
        document.documentElement.classList.toggle("overflow-hidden", isOpen);
    };

    if (header) {
        const updateHeaderState = () => {
            header.classList.toggle("site-header--scrolled", window.scrollY > 12);
        };

        updateHeaderState();
        window.addEventListener("scroll", updateHeaderState, { passive: true });
    }

    if (mobileToggle) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
            setMenuState(!isOpen);
        });
    }

    if (closeButton) {
        closeButton.addEventListener("click", () => setMenuState(false));
    }

    if (mobileMenu) {
        mobileMenu.addEventListener("click", (event) => {
            if (event.target === mobileMenu) {
                setMenuState(false);
            }
        });
    }

    mobileLinks.forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
        const isOpen = mobileToggle && mobileToggle.getAttribute("aria-expanded") === "true";
        if (event.key === "Escape" && isOpen) {
            setMenuState(false);
        }
    });

    const form = document.querySelector("[data-project-request-form]");
    const steps = Array.from(document.querySelectorAll(".request-step"));
    const progressItems = Array.from(document.querySelectorAll("[data-step-indicator]"));
    const nextButton = document.querySelector("[data-next-step]");
    const prevButton = document.querySelector("[data-prev-step]");
    const submitButton = document.querySelector(".request-button--submit");
    const successState = document.querySelector("[data-success-state]");
    const errorState = document.querySelector("[data-error-state]");
    const formPanel = document.querySelector(".request-form-panel");
    const retryButton = document.querySelector("[data-retry-submit]");
    const additionalNotes = document.querySelector("[data-additional-notes]");
    const notesCounter = document.querySelector("[data-notes-counter]");
    const notesError = document.querySelector("[data-notes-error]");
    let currentStep = 0;

    const updateNotesCounter = () => {
        if (!additionalNotes || !notesCounter) return;

        const length = additionalNotes.value.length;
        notesCounter.textContent = `${length.toLocaleString("fa-IR")} / ۳۰۰۰`;
    };

    const updateProgress = () => {
        progressItems.forEach((item, index) => {
            const isActive = index === currentStep;
            const isComplete = index < currentStep;
            item.classList.toggle("is-active", isActive);
            item.classList.toggle("is-complete", isComplete);
            item.setAttribute("aria-current", isActive ? "step" : "false");
        });
    };

    const updateStepUI = () => {
        steps.forEach((step, index) => {
            const isVisible = index === currentStep;
            step.hidden = !isVisible;
            step.classList.toggle("is-active", isVisible);
        });

        prevButton.hidden = currentStep === 0;
        nextButton.hidden = currentStep === steps.length - 1;
        submitButton.hidden = currentStep !== steps.length - 1;

        if (currentStep === 0) {
            nextButton.textContent = "ادامه";
        } else if (currentStep === steps.length - 2) {
            nextButton.textContent = "ادامه";
        }

        updateProgress();

        const activeStep = steps[currentStep];
        if (activeStep) {
            const firstInput = activeStep.querySelector("input, textarea, button, select");
            if (firstInput && !reduceMotion) {
                setTimeout(() => firstInput.focus({ preventScroll: true }), 80);
            }
        }
    };

    const setFieldError = (input, message) => {
        const field = input.closest(".request-field");
        const error = field ? field.querySelector(".request-field__error") : null;
        if (field) {
            field.classList.add("has-error");
        }
        if (error) {
            error.textContent = message;
            error.hidden = false;
        }
        input.setAttribute("aria-invalid", "true");
    };

    const clearFieldError = (input) => {
        const field = input.closest(".request-field");
        const error = field ? field.querySelector(".request-field__error") : null;
        if (field) {
            field.classList.remove("has-error");
        }
        if (error) {
            error.hidden = true;
        }
        input.setAttribute("aria-invalid", "false");
    };

    const validateRequestType = () => {
        const group = document.querySelector('[data-group-required="request_type"]');
        const checked = group ? group.querySelectorAll('input[type="checkbox"]:checked').length : 0;
        const error = group ? group.closest(".request-field")?.querySelector(".request-field__error") : null;

        if (group && checked === 0) {
            group.closest(".request-field")?.classList.add("has-error");
            if (error) error.hidden = false;
            return false;
        }

        if (group) {
            group.closest(".request-field")?.classList.remove("has-error");
            if (error) error.hidden = true;
        }

        return true;
    };

    const validatePhone = () => {
        const phoneInput = document.getElementById("phone-number");
        if (!phoneInput) return true;
        const value = phoneInput.value.trim();
        const pattern = /^09\d{9}$/;

        if (!value || !pattern.test(value.replace(/\s+/g, ""))) {
            setFieldError(phoneInput, "لطفاً شماره تماس معتبر وارد کنید.");
            return false;
        }

        clearFieldError(phoneInput);
        return true;
    };

    const validateStep = (stepIndex) => {
        const step = steps[stepIndex];
        if (!step) return true;

        let isValid = true;
        step.querySelectorAll("input[required], textarea[required]").forEach((input) => {
            if (input.type === "checkbox" && input.name === "consent") {
                if (!input.checked) {
                    isValid = false;
                    const consentError = document.querySelector(".request-field__error--consent");
                    if (consentError) consentError.hidden = false;
                    input.setAttribute("aria-invalid", "true");
                } else {
                    const consentError = document.querySelector(".request-field__error--consent");
                    if (consentError) consentError.hidden = true;
                    input.setAttribute("aria-invalid", "false");
                }
                return;
            }

            if (input.type === "text" || input.type === "url" || input.type === "tel" || input.type === "email" || input.tagName === "TEXTAREA") {
                if (!input.value.trim()) {
                    isValid = false;
                    setFieldError(input, input.name === "phone_number" ? "لطفاً شماره تماس معتبر وارد کنید." : input.id === "full-name" ? "لطفاً نام و نام خانوادگی را وارد کنید." : input.id === "project-description" ? "لطفاً توضیح پروژه را وارد کنید." : "لطفاً این فیلد را وارد کنید.");
                } else {
                    clearFieldError(input);
                }
            }
        });

        if (stepIndex === 0) {
            isValid = validateRequestType() && isValid;
        }

        if (stepIndex === 3) {
            isValid = validatePhone() && isValid;
        }

        if (stepIndex === 2 && additionalNotes) {
            const isTooLong = additionalNotes.value.trim().length > 3000;
            if (notesError) notesError.hidden = !isTooLong;
            if (isTooLong) isValid = false;
        }

        return isValid;
    };

    nextButton?.addEventListener("click", () => {
        if (!validateStep(currentStep)) return;
        if (currentStep < steps.length - 1) {
            currentStep += 1;
            updateStepUI();
        }
    });

    prevButton?.addEventListener("click", () => {
        if (currentStep > 0) {
            currentStep -= 1;
            updateStepUI();
        }
    });

    form?.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!validateStep(currentStep)) return;

        const formData = new FormData(form);
        form.dataset.submissionReady = formData.has("additional_notes") ? "true" : "false";

        submitButton.disabled = true;
        submitButton.textContent = "در حال ارسال درخواست...";
        submitButton.classList.add("is-loading");

        window.setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = "ارسال درخواست پروژه";
            submitButton.classList.remove("is-loading");

            successState.hidden = false;
            form.hidden = true;
            formPanel.classList.add("is-success");
            document.querySelector(".request-progress")?.classList.add("is-hidden");
            if (document.querySelector(".request-form-panel > .request-header-block")) {
                document.querySelector(".request-form-panel > .request-header-block").style.display = "none";
            }
        }, 1200);
    });

    retryButton?.addEventListener("click", () => {
        errorState.hidden = true;
        form.hidden = false;
        submitButton.disabled = false;
        submitButton.textContent = "ارسال درخواست پروژه";
    });

    const uploadInput = document.querySelector("[data-upload-input]");
    const filePreview = document.querySelector("[data-file-preview]");
    const fileName = document.querySelector("[data-file-name]");
    const removeButton = document.querySelector("[data-remove-file]");

    uploadInput?.addEventListener("change", () => {
        const file = uploadInput.files[0];
        if (!file) return;

        if (file.size > 10 * 1024 * 1024) {
            filePreview.hidden = true;
            uploadInput.value = "";
            const uploadError = document.querySelector("[data-upload-error]") || document.createElement("small");
            uploadError.className = "request-field__error request-field__error--upload";
            uploadError.textContent = "حجم فایل انتخاب‌شده بیشتر از ۱۰ مگابایت است.";
            uploadError.hidden = false;
            const uploadField = uploadInput.closest(".request-field--upload");
            if (uploadField && !uploadField.querySelector(".request-field__error--upload")) {
                uploadField.appendChild(uploadError);
            }
            return;
        }

        const uploadError = document.querySelector(".request-field__error--upload");
        if (uploadError) {
            uploadError.remove();
        }

        filePreview.hidden = false;
        fileName.textContent = file.name;
    });

    removeButton?.addEventListener("click", () => {
        uploadInput.value = "";
        filePreview.hidden = true;
    });

    additionalNotes?.addEventListener("input", () => {
        if (notesError) notesError.hidden = additionalNotes.value.length <= 3000;
        updateNotesCounter();
    });

    document.querySelectorAll(".request-card input").forEach((input) => {
        const card = input.closest(".request-card");

        const syncCard = () => {
            if (card) {
                card.classList.toggle("is-selected", input.checked);
            }
        };

        input.addEventListener("change", syncCard);
        syncCard();
    });

    document.querySelectorAll(".request-faq__question").forEach((button) => {
        button.addEventListener("click", () => {
            const isOpen = button.getAttribute("aria-expanded") === "true";
            const answer = document.getElementById(button.getAttribute("aria-controls"));

            button.setAttribute("aria-expanded", String(!isOpen));
            if (answer) {
                answer.hidden = isOpen;
            }
        });
    });

    const backToTop = document.querySelector("[data-back-to-top]");
    backToTop?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });

    updateStepUI();
    document.querySelectorAll(".request-field__error").forEach((error) => {
        error.hidden = true;
    });
    document.querySelector(".request-field__error--consent")?.setAttribute("hidden", "hidden");
    updateNotesCounter();
});
