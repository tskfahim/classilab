'use strict';
(function ($) {
    const config = {
        init() {
            this.navbarCollapse();
            this.scrollToTop();
            this.fixedHeader();
            this.backgroundImage();
            this.activeMenuClass($("ul.sidebar-menu-list"));
            this.togglePassword();
            this.activeSelect2();
            this.testimonialSlider();
            this.activeOdometer();
            this.sectionSubheadingBg();
            this.fancyBox();
            this.transformedSlider();
            this.teamSlider();
            this.featuredSlider();
            this.customCursor();
            this.dashboardSidebar();

            //! Project Owner Preference
            this.hideNavbar();
            this.sidebarDropdown();
            this.userDropdown();
            this.sidebarOverlay();

            this.brandSlider();
            this.productFilter();

            this.categorySticky();
            this.productView();
        },

        navbarCollapse() {
            function hideNavbarCollapse() {
                new bootstrap.Collapse($('.navbar-collapse')[0]).hide();
                $('.navbar-collapse').trigger('hide.bs.collapse');
            }

            $('.navbar-collapse').on({
                'show.bs.collapse': function () {
                    $('body').addClass('scroll-hide');
                    $('.body-overlay').addClass('show').on('click', hideNavbarCollapse);
                },
                'hide.bs.collapse': function () {
                    $('body').removeClass('scroll-hide');
                    $('.body-overlay').removeClass('show').unbind('click', hideNavbarCollapse);
                },
            });

        },

        fixedHeader() {
            $(window).on("scroll", function () {
                if ($(window).scrollTop() >= 200) {
                    $(".header").addClass("fixed-header");
                } else {
                    $(".header").removeClass("fixed-header");
                }
            });
        },

        scrollToTop() {
            if ($('.progress-wrap').length > 0) {
                const progressPath = document.querySelector('.progress-wrap path');
                const pathLength = progressPath.getTotalLength();

                progressPath.style.transition = 'none';
                progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
                progressPath.style.strokeDashoffset = pathLength;
                progressPath.getBoundingClientRect();

                progressPath.style.transition = 'stroke-dashoffset 10ms linear';

                const updateProgress = () => {
                    const scroll = $(window).scrollTop();
                    const height = $(document).height() - $(window).height();
                    const progress = pathLength - (scroll * pathLength / height);
                    progressPath.style.strokeDashoffset = progress;
                };

                updateProgress();
                $(window).on('scroll', updateProgress);

                const offset = 50;
                const duration = 550;

                $(window).on('scroll', () => {
                    $('.progress-wrap').toggleClass('active-progress', $(window).scrollTop() > offset);
                });

                $('.progress-wrap').on('click', (event) => {
                    event.preventDefault();
                    $('html, body').animate({ scrollTop: 0 }, duration);
                });
            }
        },

        backgroundImage() {
            $(".bg-img").css("background-image", function () {
                return `url(${$(this).data("background-image")})`;
            });

        },

        activeMenuClass(selector) {
            if (!$(selector).length) return;

            let fileName = window.location.pathname.split("/").reverse()[0];
            selector.find("li").each(function () {
                let anchor = $(this).find("a");
                if ($(anchor).attr("href") == fileName) {
                    $(this).addClass("active");
                }
            });
            // if any li has active element add class
            selector.children("li").each(function () {
                if ($(this).find(".active").length) {
                    $(this).addClass("active");
                }
            });
            // if no file name return
            if ("" == fileName) {
                selector.find("li").eq(0).addClass("active");
            }
        },

        togglePassword() {
            $(".toggle-password").on("click", function () {
                $(this).toggleClass("fa-eye");
                var input = $($(this).attr("id"));
                if (input.attr("type") == "password") {
                    input.attr("type", "text");
                } else {
                    input.attr("type", "password");
                }
            });
        },

        activeSelect2() {
            function formatState(state) {
                const icon = $(state.element).data("icon");
                if (!state.id || !icon) {
                    return state.text;
                }
                let $state = $(
                    `<span class="d-flex align-items-center">
                        <img src="${$(state.element).data('icon')}" 
                            class="img-icon me-2 flex-shrink-0" />
                        ${state.text}
                    </span>`
                );
                return $state;
            };

            $('.select2').each((index, select) => {
                $(select).wrap('<div class="select2-wrapper"></div>').select2({
                    dropdownParent: $(select).closest('.select2-wrapper'),
                    templateResult: formatState,
                    templateSelection: formatState

                });
            });
        },


        testimonialSlider() {
            const swiper = new Swiper(".testimonial-slide", {
                slidesPerView: 1,
                spaceBetween: 24,
                autoplay: false,
                pagination: {
                    el: ".swiper-pagination",
                    clickable: true,
                },
                navigation: {
                    nextEl: ".say-next",
                    prevEl: ".say-prev",
                },
                breakpoints: {
                    640: {
                        slidesPerView: 2,
                    },
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 3,
                    },
                },
            });
        },

        activeOdometer() {
            // Odometer counter start
            if ($('.odometer').length > 0) {

                $.fn.isInViewport = function () {
                    let elementTop = $(this).offset().top;
                    let elementBottom = elementTop + $(this).outerHeight();
                    let viewportTop = $(window).scrollTop();
                    let viewportBottom = viewportTop + $(window).height();
                    return elementBottom > viewportTop && elementTop < viewportBottom;
                };

                function startOdometer() {
                    $('.odometer').each(function () {
                        if ($(this).isInViewport()) {
                            if (!$(this).data('odometer-started')) {
                                $(this).data('odometer-started', true);
                                this.innerHTML = $(this).data('odometer-final');
                            }
                        }
                    });
                }
                $(window).on('scroll', startOdometer);
                $(window).on('load', startOdometer);
                $(document).ready(startOdometer);
            }
        },

        hideNavbar() {
            $('.sidebar-menu__close, .sidebar-overlay').on('click', function () {
                $('.sidebar-menu').removeClass('show-sidebar');
                $('.sidebar-overlay').removeClass('show');
            });
        },

        sidebarDropdown() {
            $('.has-dropdown > a').click(function () {
                $('.sidebar-submenu').slideUp(200);
                if ($(this).parent().hasClass('active')) {
                    $('.has-dropdown').removeClass('active');
                    $(this).parent().removeClass('active');
                } else {
                    $('.has-dropdown').removeClass('active');
                    $(this).next('.sidebar-submenu').slideDown(200);
                    $(this).parent().addClass('active');
                }
            });
        },

        userDropdown() {
            $('.user-info__button').on('click', function () {
                $('.user-info-dropdown').toggleClass('show');
            });
            $('.user-info__button').attr('tabindex', -1).focus();

            $('.user-info__button').on('focusout', function () {
                $('.user-info-dropdown').removeClass('show');
            });

        },

        sidebarOverlay() {
            $('.navigation-bar').on('click', function () {
                $('.sidebar-menu').addClass('show-sidebar');
                $('.sidebar-overlay').addClass('show');
            });
        },

        sectionSubheadingBg() {
            $("[data-bg*='#']").each(function () {
                const bg = $(this).data('bg');
                if (bg) {
                    $(this).css('--data-bg', bg);
                }
            });

        },

        fancyBox() {
            Fancybox.bind("[data-fancybox]");
        },

        transformedSlider() {
            const swiper = new Swiper(".transformed-slide", {
                slidesPerView: 1,
                spaceBetween: 30,
                speed: 800,
                effect: "transformed",
                transformed: {
                    transform: {
                        translateX: 100,
                        translateY: 100,
                        rotateX: 10,
                        rotateY: 10,
                        rotateZ: 10,
                        scale: 1,
                        skewX: 10,
                        skewY: 10,
                    },
                },
                autoplay: {
                    delay: 3000,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: ".trans_next",
                    prevEl: ".trans_prev",
                },
            });
        },

        teamSlider() {
            const swiper = new Swiper(".team-slide", {
                slidesPerView: 1,
                spaceBetween: 24,
                autoplay: {
                    delay: 3000,
                    disableOnInteraction: false,
                },
                autoplay: false,
                pagination: {
                    el: ".swiper-pagination",
                    clickable: true,
                },
                breakpoints: {
                    640: {
                        slidesPerView: 2,
                    },
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 3,
                    },
                },
            });
        },

        customCursor() {
            function moveCursor(containerSel, itemSel, cursorSel = '.custom-cursor') {
                const $container = $(containerSel);

                let $active = null,
                    $cursor = null;
                let parentEl = null;
                let x = 0,
                    y = 0,
                    dirty = false;

                // show on enter
                $container.on('mouseenter', itemSel, function () {
                    $active = $(this);
                    $cursor = $active.find(cursorSel);
                    if (!$cursor.length) {
                        $active = null;
                        $cursor = null;
                        parentEl = null;
                        return;
                    }
                    parentEl = $cursor[0].offsetParent || this;
                    $cursor.addClass('show');
                });

                // hide on leave
                $container.on('mouseleave', itemSel, function () {
                    if (!$active || this !== $active[0]) return;
                    if ($cursor) $cursor.removeClass('show');
                    $active = $cursor = null;
                    parentEl = null;
                });

                // track pointer
                $container.on('mousemove', itemSel, function (e) {
                    if (!$active || this !== $active[0] || !$cursor || !$cursor[0]) return;

                    // if layout changed, keep the parent in sync
                    const currentParent = $cursor[0].offsetParent || this;
                    if (currentParent !== parentEl) parentEl = currentParent;

                    const rect = parentEl.getBoundingClientRect();
                    x = e.clientX - rect.left;
                    y = e.clientY - rect.top;
                    dirty = true;
                });

                // rAF writer: at most one DOM write per frame
                (function loop() {
                    if (dirty && $cursor && $cursor[0]) {
                        $cursor[0].style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
                        dirty = false;
                    }
                    requestAnimationFrame(loop);
                })();
            }

            // usage:
            moveCursor('.features-list', '.features-list__item');
            moveCursor('.story-wrapper', '.story-wrapper__item');

        },

        dashboardSidebar() {
            // Open sidebar
            $('.sidebar-control-btn').on('click', function () {
                $('.sidebar-menu').addClass('show');
                $('.sidebar-overlay').addClass('show');
            });

            // Close sidebar
            $('.sidebar-menu__close, .sidebar-overlay').on('click', function () {
                $('.sidebar-menu').removeClass('show');
                $('.sidebar-overlay').removeClass('show');
            });

        },

        brandSlider() {
            const brandSwiper = new Swiper('.brands-slider', {
                loop: true,
                spaceBetween: 50,
                slidesPerView: 'auto',
                centeredSlides: true,
                allowTouchMove: false,
                speed: 6000,
                autoplay: {
                    delay: 0,
                    disableOnInteraction: false,
                },
            });
        },

        featuredSlider() {
            const featuredSwiper = new Swiper('.featured-slide', {
                slidesPerView: 3,
                spaceBetween: 15,
                speed: 900,
                autoplay: {
                    delay: 5500,
                    disableOnInteraction: false,
                },
                autoplay: false,
                navigation: {
                    nextEl: ".featured-next",
                    prevEl: ".featured-prev",
                },
                breakpoints: {
                    0: { slidesPerView: 1 },
                    767: { slidesPerView: 2 },
                    1024: { slidesPerView: 2.5, },
                    1300: { slidesPerView: 3, },
                    1400: { slidesPerView: 3, },
                },
            });
        },

        productFilter() {
            $('.product-filter-arrow-btn, .filter-closs').on('click', function () {
                $('.filters-sidebar').toggleClass('show');
            });
        },

        categorySticky() {
            $('.categories-sticky').stickySidebar({
                topSpacing: 80,
                bottomSpacing: 80,
                containerSelector: '.categories-section',
            });
        },

        productView() {
            const gridBtn = document.querySelector(".grid-view");
            const listBtn = document.querySelector(".list-view");
            const products = document.querySelectorAll(".product-item");

            listBtn.addEventListener("click", function () {
                products.forEach(item => {
                    item.classList.remove("product-grid-view", "col-xl-6");
                    item.classList.add("product-list-view", "col-xl-12");
                });

                listBtn.classList.add("active");
                gridBtn.classList.remove("active");
            });

            gridBtn.addEventListener("click", function () {
                products.forEach(item => {
                    item.classList.remove("product-list-view", "col-xl-12");
                    item.classList.add("product-grid-view", "col-xl-6");
                });

                gridBtn.classList.add("active");
                listBtn.classList.remove("active");
            });
        }

    }


    document.addEventListener("DOMContentLoaded", function () {
        config.init();
    })

    $(window).on('load', function () {
        $('#preloader').delay(500).fadeOut(500);
    });


})(jQuery);