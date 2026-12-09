document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("[data-header]");
    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const closeButton = document.querySelector("[data-mobile-close]");
    const mobileLinks = document.querySelectorAll("[data-mobile-link]");
    const hero = document.querySelector(".hero-editorial");
    const heroScene = document.querySelector("[data-hero-scene]");
    const heroObject = document.querySelector("[data-hero-object]");
    const growthVisual = document.querySelector("[data-growth-visual]");
    const growthOutcome = document.querySelector("[data-growth-outcome]");
    const growthStory = document.querySelector("[data-growth-scroll-story]");
    const growthStages = growthVisual?.querySelectorAll(".hero-growth-stage");
    const growthChartLine = growthVisual?.querySelector(".hero-growth-chart-line");
    const growthFinalRing = growthVisual?.querySelector(".hero-growth-final-ring");
    let growthScrollFrame = null;
    const floatingChips = document.querySelectorAll("[data-float]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const trustSection = document.querySelector(".trust-section");
    if (trustSection) {
        const statNumbers = Array.from(trustSection.querySelectorAll(".trust-stat-number"));
        let hasAnimated = false;

        const startCountUp = () => {
            if (hasAnimated || !statNumbers.length) return;
            hasAnimated = true;

            const counters = statNumbers.map((number) => ({
                element: number,
                target: Number(number.dataset.count),
                duration: 1400 + Math.min(Number(number.dataset.count) * 8, 800),
            }));
            const startTime = performance.now();

            const updateCounters = (now) => {
                const elapsed = now - startTime;
                let allComplete = true;

                counters.forEach(({ element, target, duration }) => {
                    const progress = Math.min(1, elapsed / duration);
                    const easedProgress = 1 - (1 - progress) ** 3;
                    element.textContent = String(Math.round(target * easedProgress));
                    allComplete = allComplete && progress === 1;
                });

                if (!allComplete) window.requestAnimationFrame(updateCounters);
                else counters.forEach(({ element, target }) => { element.textContent = String(target); });
            };

            statNumbers.forEach((number) => { number.textContent = "0"; });
            window.requestAnimationFrame(updateCounters);
        };

        if (!reduceMotion) {
            if ("IntersectionObserver" in window) {
                const trustObserver = new IntersectionObserver((entries, observer) => {
                    if (!entries.some((entry) => entry.isIntersecting)) return;
                    startCountUp();
                    observer.disconnect();
                }, { threshold: 0.2 });

                trustObserver.observe(trustSection);
            } else {
                startCountUp();
            }
        }
    }

    const setMenuState = (isOpen) => {
        if (!mobileMenu || !mobileToggle) return;

        mobileMenu.classList.toggle("is-open", isOpen);
        mobileMenu.setAttribute("aria-hidden", String(!isOpen));
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("overflow-hidden", isOpen);
        document.documentElement.classList.toggle("overflow-hidden", isOpen);
    };

    const updateGrowthStory = () => {
        if (!growthStory || !growthVisual) return;

        const storyStart = growthStory.offsetTop;
        const storyDistance = Math.max(window.innerHeight * 0.85, growthStory.offsetHeight * 0.42);
        const progress = Math.max(0, Math.min(1, (window.scrollY - storyStart) / storyDistance));
        const activeStage = Math.min(3, Math.floor(progress * 4));

        growthVisual.style.setProperty("--growth-progress", progress.toFixed(3));
        growthVisual.style.setProperty("--outcome-depth", progress > 0.7 ? "20px" : "0px");
        growthVisual.classList.toggle("is-scroll-active", progress > 0.02);
        growthVisual.classList.toggle("is-growth-complete", progress > 0.74);
        growthChartLine?.classList.toggle("is-scroll-highlighted", progress > 0.42);
        growthFinalRing?.classList.toggle("is-scroll-active", progress > 0.7);
        growthOutcome?.classList.toggle("is-scroll-active", progress > 0.7);

        growthStages?.forEach((stage, index) => {
            stage.classList.toggle("is-active", index === activeStage);
            stage.classList.toggle("is-passed", index < activeStage);
        });
    };

    const requestGrowthStoryUpdate = () => {
        if (growthScrollFrame) return;
        growthScrollFrame = window.requestAnimationFrame(() => {
            growthScrollFrame = null;
            updateGrowthStory();
        });
    };

    const handleScroll = () => {
        if (!header) return;
        header.classList.toggle("site-header--scrolled", window.scrollY > 12);

        if (heroScene && !reduceMotion) {
            const scrollShift = Math.min(window.scrollY * 0.12, 40);
            heroScene.style.setProperty("--scroll-shift", `${scrollShift}px`);
        }

        if (!reduceMotion) requestGrowthStoryUpdate();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (growthStory && reduceMotion) {
        updateGrowthStory();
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

    if (growthVisual) {
        if (reduceMotion) {
            growthVisual.classList.add("is-visible");
        } else {
            const growthObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    growthVisual.classList.add("is-visible");
                    growthOutcome?.setAttribute("aria-hidden", "false");
                    observer.unobserve(entry.target);
                });
            }, { threshold: 0.35 });

            growthObserver.observe(growthVisual);
        }
    }

    if (hero && heroScene && heroObject && !reduceMotion) {
        const resetMotion = () => {
            heroObject.style.setProperty("--object-x", "0px");
            heroObject.style.setProperty("--object-y", "0px");
            heroObject.style.setProperty("--tilt-x", "0deg");
            heroObject.style.setProperty("--tilt-y", "0deg");
        };

        const updateMotion = (event) => {
            const rect = hero.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            heroObject.style.setProperty("--object-x", `${x * 6}px`);
            heroObject.style.setProperty("--object-y", `${y * 6}px`);
            heroObject.style.setProperty("--tilt-x", `${x * 2.4}deg`);
            heroObject.style.setProperty("--tilt-y", `${y * -2.4}deg`);
        };

        hero.addEventListener("pointermove", updateMotion);
        hero.addEventListener("pointerleave", resetMotion);
        resetMotion();
    }

    const portfolioRoot = document.querySelector("[data-portfolio-slider]");
    if (portfolioRoot) {
        const portfolioShell = portfolioRoot.closest(".portfolio-shell");
        const portfolioProjects = Array.from(portfolioRoot.querySelectorAll(".portfolio-project"));
        const prevButton = portfolioRoot.querySelector('[data-slide="prev"]');
        const nextButton = portfolioRoot.querySelector('[data-slide="next"]');
        const progressItems = Array.from(portfolioShell ? portfolioShell.querySelectorAll(".portfolio-progress-item") : []);
        const viewport = portfolioRoot.querySelector(".portfolio-viewport");
        let activeIndex = 0;
        let isTransitioning = false;
        let queuedIndex = null;
        let touchStartX = 0;
        let touchStartY = 0;
        let autoplayTimer;

        const normalizePortfolioIndex = (index) => {
            if (!portfolioProjects.length) return 0;
            return (index + portfolioProjects.length) % portfolioProjects.length;
        };

        const updatePortfolioState = () => {
            if (!portfolioProjects.length) return;

            portfolioProjects.forEach((project, index) => {
                const relativeIndex = (index - activeIndex + portfolioProjects.length) % portfolioProjects.length;
                const isActive = index === activeIndex;
                const isNext = relativeIndex === 1;
                const isPrev = relativeIndex === portfolioProjects.length - 1;

                project.classList.toggle("is-active", isActive);
                project.classList.toggle("is-next", isNext);
                project.classList.toggle("is-prev", isPrev);
                project.classList.toggle("is-hidden", !isActive && !isNext && !isPrev);
                project.setAttribute("aria-hidden", String(!isActive));
            });

            progressItems.forEach((item, index) => {
                const isActiveStep = index === activeIndex;
                item.classList.toggle("is-active", isActiveStep);

                if (isActiveStep) {
                    item.setAttribute("aria-current", "true");
                } else {
                    item.removeAttribute("aria-current");
                }
            });
        };

        const initializePortfolioSlider = () => {
            if (!portfolioProjects.length) return;
            const initialIndex = portfolioProjects.findIndex((project) => project.classList.contains("is-active"));
            activeIndex = initialIndex >= 0 ? initialIndex : 0;
            updatePortfolioState();
        };

        const showPortfolioSlide = (index) => {
            if (!portfolioProjects.length) return;

            const nextIndex = normalizePortfolioIndex(index);

            if (isTransitioning) {
                queuedIndex = nextIndex;
                return;
            }

            activeIndex = nextIndex;
            updatePortfolioState();
            isTransitioning = true;

            window.setTimeout(() => {
                isTransitioning = false;

                if (queuedIndex !== null) {
                    const pendingIndex = queuedIndex;
                    queuedIndex = null;
                    showPortfolioSlide(pendingIndex);
                }
            }, 520);
        };

        const schedulePortfolioAutoplay = () => {
            window.clearTimeout(autoplayTimer);
            if (reduceMotion) return;
            autoplayTimer = window.setTimeout(() => {
                showPortfolioSlide(activeIndex + 1);
                schedulePortfolioAutoplay();
            }, 3000);
        };

        prevButton?.addEventListener("click", () => {
            showPortfolioSlide(activeIndex - 1);
            schedulePortfolioAutoplay();
        });
        nextButton?.addEventListener("click", () => {
            showPortfolioSlide(activeIndex + 1);
            schedulePortfolioAutoplay();
        });

        progressItems.forEach((item) => {
            item.addEventListener("click", () => {
                const stepIndex = Number(item.dataset.step);
                if (Number.isNaN(stepIndex)) return;
                showPortfolioSlide(stepIndex);
                schedulePortfolioAutoplay();
            });
        });

        viewport?.addEventListener("touchstart", (event) => {
            const touch = event.changedTouches[0];
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
        }, { passive: true });

        viewport?.addEventListener("touchend", (event) => {
            const touch = event.changedTouches[0];
            const deltaX = touch.clientX - touchStartX;
            const deltaY = touch.clientY - touchStartY;

            if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
                if (deltaX < 0) {
                    showPortfolioSlide(activeIndex + 1);
                    schedulePortfolioAutoplay();
                } else {
                    showPortfolioSlide(activeIndex - 1);
                    schedulePortfolioAutoplay();
                }
            }
        }, { passive: true });

        portfolioRoot.addEventListener("keydown", (event) => {
            if (!portfolioRoot.contains(event.target)) return;

            if (event.key === "ArrowRight") {
                event.preventDefault();
                showPortfolioSlide(activeIndex + 1);
                schedulePortfolioAutoplay();
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();
                showPortfolioSlide(activeIndex - 1);
                schedulePortfolioAutoplay();
            }
        });

        initializePortfolioSlider();
        portfolioRoot.addEventListener("mouseenter", () => window.clearTimeout(autoplayTimer));
        portfolioRoot.addEventListener("mouseleave", schedulePortfolioAutoplay);
        portfolioRoot.addEventListener("focusin", () => window.clearTimeout(autoplayTimer));
        portfolioRoot.addEventListener("focusout", schedulePortfolioAutoplay);
        schedulePortfolioAutoplay();
    }

    const testimonialRoot = document.querySelector("[data-testimonials]");
    if (testimonialRoot) {
        const slides = testimonialRoot.querySelectorAll("[data-testimonial-slide]");
        const steps = testimonialRoot.querySelectorAll("[data-testimonial-step]");
        const viewport = testimonialRoot.querySelector("[data-testimonial-viewport]");
        const track = testimonialRoot.querySelector("[data-testimonial-track]");
        const current = testimonialRoot.querySelector("[data-testimonial-current]");
        const total = testimonialRoot.querySelector("[data-testimonial-total]");
        let activeIndex = 0;
        let visibleCount = 1;
        let autoplayTimer;

        const measureSlider = () => {
            if (!viewport || !track || !slides.length) return;
            const firstSlide = slides[0];
            const slideStyle = window.getComputedStyle(firstSlide);
            const trackStyle = window.getComputedStyle(track);
            const gap = parseFloat(trackStyle.columnGap || trackStyle.gap) || 0;
            const slideWidth = firstSlide.getBoundingClientRect().width;
            visibleCount = Math.max(1, Math.round((viewport.clientWidth + gap) / (slideWidth + gap)));
            const maxStartIndex = Math.max(0, slides.length - visibleCount);
            track.style.transform = `translateX(-${Math.min(activeIndex, maxStartIndex) * (slideWidth + gap)}px)`;
        };

        const showTestimonial = (index) => {
            if (!slides.length) return;
            activeIndex = (index + slides.length) % slides.length;
            slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === activeIndex));
            steps.forEach((step, stepIndex) => { step.classList.toggle("is-active", stepIndex === activeIndex); step.toggleAttribute("aria-current", stepIndex === activeIndex); });
            if (current) current.textContent = String(activeIndex + 1).padStart(2, "0");
            if (total) total.textContent = String(slides.length).padStart(2, "0");
            measureSlider();
        };
        const scheduleTestimonialAutoplay = () => {
            window.clearTimeout(autoplayTimer);
            if (reduceMotion) return;
            autoplayTimer = window.setTimeout(() => {
                showTestimonial(activeIndex + 1);
                scheduleTestimonialAutoplay();
            }, 3000);
        };
        testimonialRoot.querySelector("[data-testimonial-prev]")?.addEventListener("click", () => {
            showTestimonial(activeIndex - 1);
            scheduleTestimonialAutoplay();
        });
        testimonialRoot.querySelector("[data-testimonial-next]")?.addEventListener("click", () => {
            showTestimonial(activeIndex + 1);
            scheduleTestimonialAutoplay();
        });
        steps.forEach((step) => step.addEventListener("click", () => {
            showTestimonial(Number(step.dataset.testimonialStep));
            scheduleTestimonialAutoplay();
        }));
        viewport?.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") {
                showTestimonial(activeIndex + 1);
                scheduleTestimonialAutoplay();
            }
            if (event.key === "ArrowRight") {
                showTestimonial(activeIndex - 1);
                scheduleTestimonialAutoplay();
            }
        });
        window.addEventListener("resize", measureSlider, { passive: true });
        showTestimonial(0);
        testimonialRoot.addEventListener("mouseenter", () => window.clearTimeout(autoplayTimer));
        testimonialRoot.addEventListener("mouseleave", scheduleTestimonialAutoplay);
        testimonialRoot.addEventListener("focusin", () => window.clearTimeout(autoplayTimer));
        testimonialRoot.addEventListener("focusout", scheduleTestimonialAutoplay);
        scheduleTestimonialAutoplay();
    }

    const articlesSection = document.querySelector("[data-articles-section]");
    if (articlesSection) {
        const slides = articlesSection.querySelectorAll("[data-article-slide]");
        const prevButton = articlesSection.querySelector("[data-article-prev]");
        const nextButton = articlesSection.querySelector("[data-article-next]");
        const currentLabel = articlesSection.querySelector("[data-article-current]");
        const totalLabel = articlesSection.querySelector("[data-article-total]");
        let activeIndex = 0;
        let touchStartX = 0;
        let touchStartY = 0;
        let autoplayTimer;

        const updateArticleState = () => {
            slides.forEach((slide, index) => {
                slide.classList.toggle("is-active", index === activeIndex);
                slide.setAttribute("aria-hidden", String(index !== activeIndex));
            });

            if (currentLabel) {
                currentLabel.textContent = String(activeIndex + 1).padStart(2, "0");
            }

            if (totalLabel) {
                totalLabel.textContent = String(slides.length).padStart(2, "0");
            }
        };

        const showArticle = (index) => {
            if (!slides.length) return;
            activeIndex = (index + slides.length) % slides.length;
            updateArticleState();
            window.clearTimeout(autoplayTimer);
            autoplayTimer = window.setTimeout(showNextArticle, 3000);
        };

        const showNextArticle = () => showArticle(activeIndex + 1);

        prevButton?.addEventListener("click", () => showArticle(activeIndex - 1));
        nextButton?.addEventListener("click", () => showArticle(activeIndex + 1));

        const sliderViewport = articlesSection.querySelector("[data-article-viewport]");
        if (sliderViewport) {
            sliderViewport.addEventListener("touchstart", (event) => {
                const touch = event.changedTouches[0];
                touchStartX = touch.clientX;
                touchStartY = touch.clientY;
            }, { passive: true });

            sliderViewport.addEventListener("touchend", (event) => {
                const touch = event.changedTouches[0];
                const deltaX = touch.clientX - touchStartX;
                const deltaY = touch.clientY - touchStartY;

                if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
                    if (deltaX < 0) {
                        showArticle(activeIndex + 1);
                    } else {
                        showArticle(activeIndex - 1);
                    }
                }
            }, { passive: true });
        }

        articlesSection.addEventListener("keydown", (event) => {
            if (event.key === "ArrowRight") {
                showArticle(activeIndex + 1);
            }

            if (event.key === "ArrowLeft") {
                showArticle(activeIndex - 1);
            }
        });

        articlesSection.addEventListener("mouseenter", () => window.clearTimeout(autoplayTimer));
        articlesSection.addEventListener("mouseleave", () => {
            window.clearTimeout(autoplayTimer);
            autoplayTimer = window.setTimeout(showNextArticle, 3000);
        });
        articlesSection.addEventListener("focusin", () => window.clearTimeout(autoplayTimer));
        articlesSection.addEventListener("focusout", () => {
            window.clearTimeout(autoplayTimer);
            autoplayTimer = window.setTimeout(showNextArticle, 3000);
        });

        updateArticleState();
        if (!reduceMotion) autoplayTimer = window.setTimeout(showNextArticle, 3000);
    }

    const faqItems = document.querySelectorAll(".faq-accordion-item");
    if (faqItems.length) {
        const setFaqState = (item, shouldOpen) => {
            const button = item.querySelector(".faq-trigger");
            const answer = item.querySelector(".faq-answer");
            const icon = item.querySelector(".faq-icon");
            const number = item.querySelector(".faq-number");

            if (!button || !answer || !icon || !number) return;

            item.classList.toggle("is-open", shouldOpen);
            item.classList.toggle("border-blue-200", shouldOpen);
            item.classList.toggle("shadow-[0_18px_38px_rgba(59,130,246,0.06)]", shouldOpen);
            button.setAttribute("aria-expanded", String(shouldOpen));
            answer.classList.toggle("is-open", shouldOpen);
            answer.classList.toggle("max-h-[260px]", shouldOpen);
            answer.classList.toggle("opacity-100", shouldOpen);
            answer.classList.toggle("max-h-0", !shouldOpen);
            answer.classList.toggle("opacity-0", !shouldOpen);
            icon.classList.toggle("rotate-45", shouldOpen);
            icon.classList.toggle("text-blue-600", shouldOpen);
            icon.classList.toggle("bg-blue-50", shouldOpen);
            icon.classList.toggle("border-blue-200", shouldOpen);
            number.classList.toggle("text-blue-600", shouldOpen);
            number.classList.toggle("font-bold", shouldOpen);
        };

        faqItems.forEach((item, index) => {
            const button = item.querySelector(".faq-trigger");
            if (!button) return;

            button.addEventListener("click", () => {
                const isCurrentlyOpen = item.classList.contains("is-open");

                faqItems.forEach((faqItem) => setFaqState(faqItem, faqItem === item && !isCurrentlyOpen));

                if (index === 0 && isCurrentlyOpen) {
                    setFaqState(item, false);
                }
            });
        });

        const firstItem = faqItems[0];
        if (firstItem) {
            setFaqState(firstItem, true);
        }
    }

    // ========== SERVICES SECTION: SCROLL-DRIVEN PROGRESSION ==========
    
    const servicesSection = document.querySelector("[data-services-section]");
    const servicesStageWrapper = document.querySelector("[data-services-stage-wrapper]");
    const servicesStage = document.querySelector("[data-services-stage]");
    const servicesContainer = document.querySelector(".services-content");
    const serviceItems = document.querySelectorAll(".services-service");
    const progressItems = document.querySelectorAll(".services-progress-item");
    const scrollHint = document.querySelector("[data-services-scroll-hint]");
    
    if (servicesSection && servicesContainer && serviceItems.length > 0) {
        const totalServices = serviceItems.length;
        let currentActiveIndex = 0;
        let scrollHintVisible = true;
        let scrollHintHideTime = 0;
        
        const updateActiveService = (index) => {
            if (index === currentActiveIndex) return;
            
            currentActiveIndex = index;
            
            // Update service items by toggling is-active class
            serviceItems.forEach((service, idx) => {
                if (idx === index) {
                    service.classList.add('is-active');
                } else {
                    service.classList.remove('is-active');
                }
            });
            
            // Update progress indicators
            progressItems.forEach((item, idx) => {
                if (idx === index) {
                    item.setAttribute("aria-current", "true");
                } else {
                    item.removeAttribute("aria-current");
                }
            });
        };
        
        const handleServicesScroll = () => {
            if (!servicesStageWrapper) return;
            
            // Get the services section position
            const rect = servicesStageWrapper.getBoundingClientRect();
            const sectionTop = rect.top;
            const sectionHeight = rect.height;
            const windowHeight = window.innerHeight;
            
            // Calculate scroll progress through the services section
            // When the section is centered in viewport, we're at the start
            // As we scroll down and the section moves up, progress increases
            let scrollProgress = 0;
            
            if (sectionTop < windowHeight / 2) {
                // Section has passed the center point, calculate progress
                const scrolled = (windowHeight / 2) - sectionTop;
                const totalScroll = sectionHeight + windowHeight;
                scrollProgress = Math.max(0, Math.min(1, scrolled / totalScroll));
            }
            
            // Update CSS variable for any opacity/transform effects
            document.documentElement.style.setProperty("--ca-scroll-progress", scrollProgress);
            
            // Determine active service based on progress
            const activeIndex = Math.floor(scrollProgress * totalServices);
            const clampedIndex = Math.max(0, Math.min(totalServices - 1, activeIndex));
            
            updateActiveService(clampedIndex);
            
            // Fade out scroll hint after user scrolls
            const now = Date.now();
            if (scrollProgress > 0 && scrollHintVisible) {
                if (scrollHintHideTime === 0) {
                    scrollHintHideTime = now + 2000; // Delay before hiding
                }
                if (now > scrollHintHideTime) {
                    scrollHintVisible = false;
                    if (scrollHint) {
                        scrollHint.style.opacity = "0";
                        scrollHint.style.pointerEvents = "none";
                        scrollHint.style.transition = "opacity 300ms ease-out";
                    }
                }
            } else if (scrollProgress === 0 && !scrollHintVisible) {
                scrollHintVisible = true;
                scrollHintHideTime = 0;
                if (scrollHint) {
                    scrollHint.style.opacity = "1";
                    scrollHint.style.pointerEvents = "auto";
                }
            }
        };
        
        // Add pointer parallax effect on desktop (subtle)
        if (!reduceMotion && servicesStage) {
            document.addEventListener("pointermove", (e) => {
                const stageRect = servicesStage.getBoundingClientRect();
                
                // Only apply parallax if pointer is near the services stage
                if (stageRect.top < window.innerHeight && stageRect.bottom > 0) {
                    const x = (e.clientX - stageRect.left) / stageRect.width - 0.5;
                    const y = (e.clientY - stageRect.top) / stageRect.height - 0.5;
                    
                    // Very subtle parallax (4px max offset)
                    const parallaxX = x * 8;
                    const parallaxY = y * 8;
                    
                    serviceItems.forEach((service, idx) => {
                        if (idx === currentActiveIndex) {
                            const visual = service.querySelector(".services-service-visual");
                            if (visual && visual.querySelector(".services-digital-core")) {
                                const core = visual.querySelector(".services-digital-core");
                                core.style.transform = `translateX(${parallaxX}px) translateY(${parallaxY}px) perspective(1200px)`;
                            }
                        }
                    });
                }
            });
            
            // Reset parallax on mouse leave
            document.addEventListener("pointerleave", () => {
                serviceItems.forEach((service) => {
                    const visual = service.querySelector(".services-service-visual");
                    if (visual && visual.querySelector(".services-digital-core")) {
                        const core = visual.querySelector(".services-digital-core");
                        core.style.transform = "";
                    }
                });
            });
        }
        
        // Attach scroll event listener
        window.addEventListener("scroll", handleServicesScroll, { passive: true });
        
        // Initial update
        updateActiveService(0);
        handleServicesScroll();
    }

    const backToTop = document.querySelector("[data-back-to-top]");
    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "auto" : "smooth",
        });
    });
});
