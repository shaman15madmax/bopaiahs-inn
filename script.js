
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu when a navigation link is clicked

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =========================================
   AUTOMATIC GALLERY CAROUSEL
========================================= */

const galleryTrack = document.getElementById("galleryTrack");
const galleryCarousel = document.getElementById("galleryCarousel");
const galleryNext = document.getElementById("galleryNext");
const galleryPrev = document.getElementById("galleryPrev");
const galleryCounter = document.getElementById("galleryCounter");

if (galleryTrack && galleryCarousel) {

    const originalSlides = Array.from(
        galleryTrack.querySelectorAll(".gallery-slide")
    );

    const totalSlides = originalSlides.length;

    if (totalSlides > 1) {

        // Clone first and last slides for seamless looping

        const firstClone = originalSlides[0].cloneNode(true);
        const lastClone = originalSlides[totalSlides - 1].cloneNode(true);

        galleryTrack.appendChild(firstClone);
        galleryTrack.insertBefore(lastClone, originalSlides[0]);

        let currentIndex = 1;
        let autoplay;

        galleryTrack.style.transform =
            `translateX(-${currentIndex * 100}%)`;


        function updateGallery() {

            galleryTrack.style.transition =
                "transform 0.8s cubic-bezier(0.22, 0.61, 0.36, 1)";

            galleryTrack.style.transform =
                `translateX(-${currentIndex * 100}%)`;

            let displayIndex = currentIndex - 1;

            if (displayIndex < 0) {
                displayIndex = totalSlides - 1;
            }

            if (displayIndex >= totalSlides) {
                displayIndex = 0;
            }

            if (galleryCounter) {
                galleryCounter.textContent =
                    `${String(displayIndex + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;
            }

        }


        function nextSlide() {
            currentIndex++;
            updateGallery();
        }


        function previousSlide() {
            currentIndex--;
            updateGallery();
        }


        // Reset position after reaching a cloned slide

        galleryTrack.addEventListener("transitionend", function () {

            if (currentIndex === totalSlides + 1) {

                galleryTrack.style.transition = "none";
                currentIndex = 1;

                galleryTrack.style.transform =
                    `translateX(-${currentIndex * 100}%)`;

            }

            if (currentIndex === 0) {

                galleryTrack.style.transition = "none";
                currentIndex = totalSlides;

                galleryTrack.style.transform =
                    `translateX(-${currentIndex * 100}%)`;

            }

        });


        function startAutoplay() {
            clearInterval(autoplay);
            autoplay = setInterval(nextSlide, 3000);
        }


        function stopAutoplay() {
            clearInterval(autoplay);
        }


        // Next button

        if (galleryNext) {

            galleryNext.addEventListener("click", function () {
                nextSlide();
                startAutoplay();
            });

        }


        // Previous button

        if (galleryPrev) {

            galleryPrev.addEventListener("click", function () {
                previousSlide();
                startAutoplay();
            });

        }


        // Pause while visitor interacts with gallery

        galleryCarousel.addEventListener("mouseenter", stopAutoplay);
        galleryCarousel.addEventListener("mouseleave", startAutoplay);

        galleryCarousel.addEventListener("focusin", stopAutoplay);

        galleryCarousel.addEventListener("focusout", function (event) {

            if (!galleryCarousel.contains(event.relatedTarget)) {
                startAutoplay();
            }

        });


        // Detect whether gallery is visible on screen

        if ("IntersectionObserver" in window) {

            const galleryObserver = new IntersectionObserver(

                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {
                            startAutoplay();
                        } else {
                            stopAutoplay();
                        }

                    });

                },

                {
                    threshold: 0.2
                }

            );

            galleryObserver.observe(galleryCarousel);

        } else {

            startAutoplay();

        }


        // Start gallery

        updateGallery();

        if (!("IntersectionObserver" in window)) {
            startAutoplay();
        }

    }

}


/* =========================================
   AUTOMATIC FOOTER YEAR
========================================= */

const footerYear = document.getElementById("footerYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(`

    .about-content,
    .about-image,

    .accommodation-card,

    .experiences-heading > *,
    .experience-card,

    .explore-heading,
    .explore-map,

    .attractions-heading > *,
    .attraction-card,

    .gallery .section-heading,
    .gallery-carousel,

    .faq-heading,
    .faq-item,
    .faq-bottom,

    .footer-brand,
    .footer-links,
    .footer-contact,
    .footer-bottom

`);


const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (
    !prefersReducedMotion &&
    "IntersectionObserver" in window
) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );


    revealElements.forEach(function (element) {

        element.classList.add("scroll-reveal");

        const siblingIndex = Array.from(
            element.parentElement.children
        ).indexOf(element);

        element.style.transitionDelay =
            `${Math.min(siblingIndex * 100, 300)}ms`;

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("is-visible");
    });

}
