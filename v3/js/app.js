/*================
 Template Name: 
 Description: 
 Version: 1.0
 Author: https://themeforest.net/user/themetags
=======================*/
"use strict";

document.addEventListener("DOMContentLoaded", function() {
    const body = document.querySelector("body");

    // Start Gsap
    if (document.body.getAttribute('data-animation') === "true" && window.matchMedia("(min-width: 767px)").matches) {
        initGsapAnimations();
    }

    function initGsapAnimations() {
        // Register GSAP and ScrollTrigger plugins
        gsap.registerPlugin(ScrollTrigger);

        // Split the text into characters for title animations
        const splitHeading = new SplitText(".title_animation", {
            type: "chars"
        });
        gsap.utils.toArray(".title_animation").forEach(element => {
            // Split the text into characters for each element
            const splitHeading = new SplitText(element, {
                type: "chars"
            });
            const delay = element.getAttribute("ani-delay") || 0; // Default to 0 if no attribute

            // Create a timeline for each element
            gsap.timeline({
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            }).from(splitHeading.chars, {
                duration: 0.05,
                opacity: 0.5,
                y: 10,
                stagger: 0.04,
                ease: "power2.out"
            });
        });
        // Fade Bottom
        gsap.utils.toArray(".fade_bottom").forEach(element => {
            const delay = parseFloat(element.getAttribute("data-ami-delay"));
            gsap.from(element, {
                duration: 1.5,
                opacity: 0,
                y: 30,
                ease: "power2.out",
                delay: delay,
                force3D: true,
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none none none"
                }
            });
        });

        // Fade Top
        gsap.utils.toArray(".fade_top").forEach(element => {
            const delay = parseFloat(element.getAttribute("data-ami-delay"));
            gsap.from(element, {
                duration: 1.5,
                opacity: 0,
                y: -30,
                ease: "power2.out",
                delay: delay,
                force3D: true,
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none none none"
                }
            });
        });

        // Fade Left
        gsap.utils.toArray(".fade_left").forEach(element => {
            const delay = parseFloat(element.getAttribute("data-ami-delay"));
            gsap.from(element, {
                duration: 1.5,
                opacity: 0,
                x: -30,
                ease: "power2.out",
                delay: delay,
                force3D: true,
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            });
        });

        // Fade Right
        gsap.utils.toArray(".fade_right").forEach(element => {
            const delay = parseFloat(element.getAttribute("data-ami-delay"));
            gsap.from(element, {
                duration: 1.5,
                opacity: 0,
                x: 30,
                ease: "power2.out",
                delay: delay,
                force3D: true,
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            });
        });

        // img_animation_size
        gsap.utils.toArray(".img_animation_size").forEach(element => {
            const delay = parseFloat(element.getAttribute("data-ami-delay")) || 0;
            gsap.from(element, {
                duration: 1.5,
                opacity: 0,
                x: '-5%',
                clipPath: 'inset(0 100% 0 0)',
                ease: 'power1.inOut',
                delay: delay,
                force3D: true,
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            });
        });
        const animateLine3d = gsap.utils.toArray(".animate-line-3d");
        animateLine3d.forEach(item => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: item,
                    start: "top 90%",
                    end: "bottom 60%",
                    toggleActions: "play none none none"
                }
            });
            const animateLine3dSplitted = new SplitText(item, {
                type: "chars, words, lines"
            });
            gsap.set(item, {
                perspective: 400
            });
            animateLine3dSplitted.split({
                type: "lines"
            });
            tl.from(animateLine3dSplitted.lines, {
                duration: 1,
                delay: 0.3,
                opacity: 0,
                rotationX: -80,
                force3D: true,
                transformOrigin: "top center -50",
                stagger: 0.1,
                onComplete: () => {
                    animateLine3dSplitted.revert();
                }
            });
        });
    }
    // End Gsap

    // Slide Up
    const slideUp = (target, duration = 500) => {
        target.style.transitionProperty = "height, margin, padding";
        target.style.transitionDuration = duration + "ms";
        target.style.boxSizing = "border-box";
        target.style.height = target.offsetHeight + "px";
        target.offsetHeight;
        target.style.overflow = "hidden";
        target.style.height = 0;
        target.style.paddingTop = 0;
        target.style.paddingBottom = 0;
        target.style.marginTop = 0;
        target.style.marginBottom = 0;
        window.setTimeout(() => {
            target.style.display = "none";
            target.style.removeProperty("height");
            target.style.removeProperty("padding-top");
            target.style.removeProperty("padding-bottom");
            target.style.removeProperty("margin-top");
            target.style.removeProperty("margin-bottom");
            target.style.removeProperty("overflow");
            target.style.removeProperty("transition-duration");
            target.style.removeProperty("transition-property");
        }, duration);
    };
    // Slide Down
    const slideDown = (target, duration = 500) => {
        target.style.removeProperty("display");
        let display = window.getComputedStyle(target).display;
        if (display === "none") display = "block";
        target.style.display = display;
        let height = target.offsetHeight;
        target.style.overflow = "hidden";
        target.style.height = 0;
        target.style.paddingTop = 0;
        target.style.paddingBottom = 0;
        target.style.marginTop = 0;
        target.style.marginBottom = 0;
        target.offsetHeight;
        target.style.boxSizing = "border-box";
        target.style.transitionProperty = "height, margin, padding";
        target.style.transitionDuration = duration + "ms";
        target.style.height = height + "px";
        target.style.removeProperty("padding-top");
        target.style.removeProperty("padding-bottom");
        target.style.removeProperty("margin-top");
        target.style.removeProperty("margin-bottom");
        window.setTimeout(() => {
            target.style.removeProperty("height");
            target.style.removeProperty("overflow");
            target.style.removeProperty("transition-duration");
            target.style.removeProperty("transition-property");
        }, duration);
    };

    // Slide Toggle
    const slideToggle = (target, duration = 500) => {
        if (target.attributes.style === undefined || target.style.display === "none") {
            return slideDown(target, duration);
        } else {
            return slideUp(target, duration);
        }
    };

    // Primary Menu
    const mdScreen = "(max-width: 991px)";
    const mdScreenSize = window.matchMedia(mdScreen);
    const containSub1 = document.querySelectorAll(".contain-sub-1 > a");
    const containMegaMenu = document.querySelectorAll(".contain-mega-menu > a");
    const mdScreenSizeActive = screen => {
        if (screen.matches) {
            // if menu has sub
            containSub1.forEach(e => {
                e.addEventListener("click", el => {
                    el.preventDefault();
                    el.stopPropagation();
                    el.target.classList.toggle("active");
                    const menuSub = e.nextElementSibling;
                    slideToggle(menuSub, 500);
                });
            });
            // if menu has sub end

            // if menu has mega menu
            containMegaMenu.forEach(e => {
                e.addEventListener("click", el => {
                    el.preventDefault();
                    el.stopPropagation();
                    el.target.classList.toggle("active");
                    const menuSub = e.nextElementSibling;
                    slideToggle(menuSub, 500);
                });
            });
            // if menu has mega menu end
        } else {
            containSub1.forEach(e => {
                e.addEventListener("click", el => {
                    el.preventDefault();
                });
            });
            containMegaMenu.forEach(e => {
                e.addEventListener("click", el => {
                    el.preventDefault();
                });
            });
        }
    };
    mdScreenSize.addEventListener("change", e => {
        if (e.matches) {
            window.location.reload();
            mdScreenSizeActive(e);
        } else {
            mdScreenSize.removeEventListener("change", e => {
                mdScreenSizeActive(e);
            });
            window.location.reload();
        }
    });
    mdScreenSizeActive(mdScreenSize);

    // Sticky Header
    window.addEventListener("scroll", () => {
        const fixedHeader = document.querySelector(".navbar-overlay");
        const navbarTop = document.querySelector(".navbar-top");
        if (navbarTop) {
            const navTop = navbarTop.offsetHeight;
            const scrolled = window.scrollY;
            const navbarTopRemove = () => {
                if (scrolled > navTop) {
                    body.classList.add("navbar-top-toggle");
                } else if (scrolled < navTop) {
                    body.classList.remove("navbar-top-toggle");
                } else {
                    body.classList.remove("navbar-top-toggle");
                }
            };
            navbarTopRemove();
        }
        if (fixedHeader) {
            const headerTop = fixedHeader.offsetHeight;
            const scrolled = window.scrollY;
            const headerFixed = () => {
                if (scrolled > headerTop) {
                    body.classList.add("navbar-sticky-init");
                } else if (scrolled < headerTop) {
                    body.classList.remove("navbar-sticky-init");
                } else {
                    body.classList.remove("navbar-sticky-init");
                }
            };
            setTimeout(headerFixed, 100);
        }
    });

    // Horizontal Scrolling
    const scrollers = document.querySelectorAll(".scroller-x");
    scrollers.forEach(scroller => {
        scroller.setAttribute("data-animated", true);
        const scrollerInner = scroller.querySelector(".scroller-x__list");
        const scrollerContent = Array.from(scrollerInner.children);
        scrollerContent.forEach(item => {
            const duplicatedItem = item.cloneNode(true);
            duplicatedItem.setAttribute("aria-hidden", true);
            scrollerInner.appendChild(duplicatedItem);
        });
    });

    // Service Slider
    const serviceSlider = document.querySelector(".service_slider_1");
    if (serviceSlider) {
        new Swiper(serviceSlider, {
            loop: true,
            speed: 700,
            spaceBetween: 24,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: '.swiper_button_next',
                prevEl: '.swiper_button_prev'
            },
            breakpoints: {
                768: {
                    slidesPerView: 2
                },
                992: {
                    slidesPerView: 2
                },
                1200: {
                    slidesPerView: 5
                }
            }
        });
    }



});

/**
 * Preloader
 */
const preloader = document.querySelector("#preloader");
window.addEventListener("load", () => {
    if (preloader) {
        preloader.style.display = "none";
    }
});
$(function() {
    "use strict";

    $(".popup-init").magnificPopup({
        type: "iframe"
    });
});