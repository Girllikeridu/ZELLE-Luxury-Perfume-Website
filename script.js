gsap.registerPlugin(ScrollTrigger);
// ==========================================// HERO INTRO ANIMATION// ==========================================
const tl = gsap.timeline({
    defaults: {
        duration: 1,
        ease: "power2.out"
    }
});
tl.from(".hero-content .hero-subtitle", {
    opacity: 0,
    y: 30
});
tl.from(".hero-content h2", {
    opacity: 0,
    y: 50
}, "-=0.6");
tl.from(".hero-content .hero-description", {
    opacity: 0,
    y: 30
}, "-=0.6");
tl.from(".hero-content .hero-btn", {
    opacity: 0,
    y: 30
}, "-=0.6");
tl.eventCallback("onComplete", () => {
    console.log("Timeline completed!");
    console.log(
        "Paragraph opacity:",
        gsap.getProperty(".hero-description", "opacity")
    );
});
// ==========================================// VIDEO SOUND CONTROL// ==========================================
const heroVideo = document.querySelector("#perfumeVideo");
const collectionVideo = document.querySelector("#collectionVideo");
const productsVideo = document.querySelector("#productsIntroVideo");
const reviewsVideo = document.querySelector("#reviewsVideo");
const heroSoundBtn = document.querySelector("#heroSoundBtn");
const collectionSoundBtn = document.querySelector("#collectionSoundBtn");
const productsSoundBtn = document.querySelector("#productsSoundBtn");
const reviewsSoundBtn = document.querySelector("#reviewsSoundBtn");
// Music preference
let musicEnabled = false;
// Initially mute all videos
if (heroVideo) heroVideo.muted = true;
if (collectionVideo) collectionVideo.muted = true;
if (productsVideo) productsVideo.muted = true;
if (reviewsVideo) reviewsVideo.muted = true;
// Function to update button text
function updateSoundButton(video, button) {
    if (!video || !button) return;
    button.textContent = video.muted
        ? "🔇 SOUND OFF"
        : "🔊 SOUND ON";
}
// Function to control each video's sound
function setupSoundControl(video, button) {
    if (!video || !button) return;
    button.addEventListener("click", () => {
        video.muted = !video.muted;
        if (!video.muted) {
            video.play().catch(() => {});
        }
        updateSoundButton(video, button);
    });
}
setupSoundControl(heroVideo, heroSoundBtn);
setupSoundControl(collectionVideo, collectionSoundBtn);
setupSoundControl(productsVideo, productsSoundBtn);
setupSoundControl(reviewsVideo, reviewsSoundBtn);
// ========================================== DETECT WHICH SECTION IS VISIBLE // ==========================================
const sections = document.querySelectorAll(
    ".hero-section, .our-collection, .products-section, .about-us , .reviews-section"
);
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target.classList.contains("hero-section")) {
            heroVideo.currentTime = 0;
            heroVideo.muted = !musicEnabled;
            heroVideo.play().catch(() => {});
            collectionVideo.pause();
            collectionVideo.muted = true;
            productsVideo.muted = !musicEnabled;
            reviewsVideo.muted = true;reviewsVideo.pause();
            reviewsVideo.muted = true;
            aboutVideo.pause();
            aboutVideo.muted = true;
            updateSoundButton(heroVideo, heroSoundBtn);
            updateSoundButton(collectionVideo, collectionSoundBtn);
            updateSoundButton(reviewsVideo, reviewsSoundBtn);
            updateSoundButton(aboutVideo, aboutSoundBtn);
        }
        if (entry.target.classList.contains("our-collection")) {
            heroVideo.pause();
            heroVideo.muted = true;
            collectionVideo.currentTime = 0;
            collectionVideo.muted = !musicEnabled;
            collectionVideo.play().catch(() => {});
            productsVideo.muted = !musicEnabled;
            reviewsVideo.pause();
            reviewsVideo.muted = true;
            aboutVideo.pause();
            aboutVideo.muted = true;
            updateSoundButton(heroVideo, heroSoundBtn);
            updateSoundButton(collectionVideo, collectionSoundBtn);
            updateSoundButton(reviewsVideo, reviewsSoundBtn);
            updateSoundButton(aboutVideo, aboutSoundBtn);
        }
        if (entry.target.classList.contains("products-section")) {
            heroVideo.pause();
            heroVideo.muted = true;
            collectionVideo.pause();
            collectionVideo.muted = true;
            productsVideo.muted = !musicEnabled;
            reviewsVideo.pause();
            reviewsVideo.muted = true;
            aboutVideo.pause();
            aboutVideo.muted = true;
            updateSoundButton(heroVideo, heroSoundBtn);
            updateSoundButton(collectionVideo, collectionSoundBtn);
            updateSoundButton(productsVideo, productsSoundBtn);
            updateSoundButton(reviewsVideo, reviewsSoundBtn);
            updateSoundButton(aboutVideo, aboutSoundBtn);
        }
        if (entry.target.classList.contains("about-us")) {
            heroVideo.pause();
            heroVideo.muted = true;
            collectionVideo.pause();
            collectionVideo.muted = true;
            productsVideo.muted = !musicEnabled;
            reviewsVideo.pause();
            reviewsVideo.muted = true;
            aboutVideo.currentTime = 0;
            aboutVideo.muted = !musicEnabled;
            aboutVideo.play().catch(() => {});
            updateSoundButton(heroVideo, heroSoundBtn);
            updateSoundButton(reviewsVideo, reviewsSoundBtn);
            updateSoundButton(collectionVideo, collectionSoundBtn);
            updateSoundButton(aboutVideo, aboutSoundBtn);
        }
        if (entry.target.classList.contains("reviews-section")) {
            heroVideo.pause();
            heroVideo.muted = true;
            collectionVideo.pause();
            collectionVideo.muted = true;
            productsVideo.pause();
            productsVideo.muted = !musicEnabled;
            aboutVideo.pause();
            aboutVideo.muted = true;
            reviewsVideo.muted = !musicEnabled;
            reviewsVideo.play().catch(() => {});
            updateSoundButton(heroVideo, heroSoundBtn);
            updateSoundButton(collectionVideo, collectionSoundBtn);
            updateSoundButton(productsVideo, productsSoundBtn);
            updateSoundButton(reviewsVideo, reviewsSoundBtn);
            updateSoundButton(aboutVideo, aboutSoundBtn);
       }
    });
}, {
    threshold: 0.5
});
sections.forEach((section) => {
    observer.observe(section);
});
// ==========================================// WELCOME POPUP FUNCTIONALITY// ==========================================
const welcomePopup = document.querySelector(".welcome-popup");
const enterMusicBtn = document.querySelector("#enterBtn");
const enterNoMusicBtn = document.querySelector("#enterBtnNoMusic");
enterMusicBtn.addEventListener("click", function() {
    musicEnabled = true;
    welcomePopup.classList.add("hide-popup");
    heroVideo.muted = false;
    heroVideo.play().catch(() => {});
    collectionVideo.muted = true;
    productsVideo.muted = true;
    updateSoundButton(heroVideo, heroSoundBtn);
    updateSoundButton(collectionVideo, collectionSoundBtn);
    updateSoundButton(productsVideo, productsSoundBtn);
    updateSoundButton(reviewsVideo, reviewsSoundBtn);
    updateSoundButton(aboutVideo, aboutSoundBtn);
});
enterNoMusicBtn.addEventListener("click", function() {
    musicEnabled = false;
    welcomePopup.classList.add("hide-popup");
    heroVideo.muted = true;
    collectionVideo.muted = true;
    productsVideo.muted = true;
    heroVideo.play().catch(() => {});
    updateSoundButton(heroVideo, heroSoundBtn);
    updateSoundButton(collectionVideo, collectionSoundBtn);
    updateSoundButton(productsVideo, productsSoundBtn);
    updateSoundButton(reviewsVideo, reviewsSoundBtn);
    updateSoundButton(aboutVideo, aboutSoundBtn);
});
// ==========================================// PRODUCTS VIDEO ANIMATION// ==========================================
const productsStage = document.querySelector("#productsVideoStage");
const productsContent = document.querySelector("#productsContent");
if (productsVideo && productsStage && productsContent) {
    let videoStarted = false;
    let transitionStarted = false;
    // Initially hide product content
    gsap.set(productsContent, {
        autoAlpha: 0,
        y: 25
    });
    // OBSERVE PRODUCTS VIDEO
let hasLeftProducts = false;
const productsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        console.log("Products section detected:", entry.isIntersecting);
        if (entry.isIntersecting) {
            if (!videoStarted) {
                videoStarted = true;
                productsVideo.currentTime = 0;
                productsVideo.muted = window.matchMedia("(max-width: 768px)").matches || !musicEnabled;
                productsVideo.play().catch((error) => {
                    videoStarted = false;
                    console.log("Products video playback error:", error);
                });
            } else if (hasLeftProducts && !transitionStarted) {
                hasLeftProducts = false;
                productsVideo.currentTime = 0;
                productsVideo.muted = window.matchMedia("(max-width: 768px)").matches || !musicEnabled;
                productsVideo.play().catch((error) => {
                    console.log("Products video playback error:", error);
                });
            }
        } else if (videoStarted && !transitionStarted) {
            productsVideo.pause();
            hasLeftProducts = true;
        }
    });
}, {
    threshold: 0.1
});
productsObserver.observe(document.querySelector(".products-section"));
// ==========================================// SHOW PRODUCTS AFTER VIDEO// ==========================================
    function showProducts() {
        if (transitionStarted) return;
        transitionStarted = true;
        const tl = gsap.timeline();
        gsap.set(productsContent, {
            autoAlpha: 1,
            y: 0
        });
        tl.fromTo(".products-intro", {
            opacity: 0,
            y: 30
        }, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, 0);
        tl.fromTo(".product-page.active .product-heading", {
            opacity: 0,
            y: 25
        }, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out"
        }, 0.2);
        tl.fromTo(".product-page.active .product-card", {
            opacity: 0,
            y: 45,
            scale: 0.9
        }, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out"
        }, 0.35);
        tl.fromTo(".product-navigation", {
            opacity: 0,
            y: 20
        }, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out"
        }, 0.9);
        // FADE OUT OPENING VIDEO
        gsap.to(productsStage, {
            opacity: 0,
            duration: 1.3,
            ease: "power2.inOut",
            onComplete: () => {
                productsStage.style.visibility = "hidden";
                productsStage.style.pointerEvents = "none";
            }
        });
    }
// ==========================================// DETECT VIDEO ENDING// ==========================================
productsVideo.addEventListener("ended", () => {
    showProducts();
});
// ==========================================// PRODUCTS PAGE SLIDING ANIMATION// ==========================================
const productPage1 = document.querySelector("#productPage1");
const productPage2 = document.querySelector("#productPage2");
const productNext = document.querySelector("#productNext");
const productPrev = document.querySelector("#productPrev");
const productCounter = document.querySelector("#productCounter");
let currentProductPage = 1;
let isAnimating = false;
function changeProductPage(direction) {
    if (isAnimating) return;
    const currentPage = currentProductPage === 1
        ? productPage1
        : productPage2;
    const nextPage = currentProductPage === 1
        ? productPage2
        : productPage1;
    isAnimating = true;
    // Prepare incoming page
    nextPage.style.display = "block";
    gsap.set(nextPage, {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        xPercent: direction === "next" ? 100 : -100,
        opacity: 0
    });
    const nextHeading = nextPage.querySelector(".product-heading");
    const nextCards = nextPage.querySelectorAll(".product-card");
    const tl = gsap.timeline({
        defaults: {
            ease: "power3.inOut"
        },
        onComplete: () => {
            currentPage.classList.remove("active");
            currentPage.style.display = "none";
            nextPage.classList.add("active");
            gsap.set(nextPage, {
                clearProps: "position,top,left,width,transform,opacity"
            });
            currentProductPage = currentProductPage === 1 ? 2 : 1;
            productCounter.textContent =
                currentProductPage === 1 ? "01 / 02" : "02 / 02";
            isAnimating = false;
        }
    });
    // OUTGOING PAGE
    tl.to(currentPage, {
        xPercent: direction === "next" ? -100 : 100,
        opacity: 0,
        duration: 0.75
    }, 0);
    // INCOMING PAGE
    tl.to(nextPage, {
        xPercent: 0,
        opacity: 1,
        duration: 0.85,
        ease: "power3.out"
    }, 0.1);
    // INCOMING HEADING
    tl.fromTo(nextHeading, {
        opacity: 0,
        y: 20
    }, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
    }, 0.35);
    // INCOMING PERFUME BOTTLES
    tl.fromTo(nextCards, {
        opacity: 0,
        y: 30,
        scale: 0.92,
        rotationY: direction === "next" ? 10 : -10
    }, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out"
    }, 0.4);
}
productNext.addEventListener("click", () => {
    if (currentProductPage === 1) {
        changeProductPage("next");
    }
});
productPrev.addEventListener("click", () => {
    if (currentProductPage === 2) {
        changeProductPage("previous");
    }
});}
// ================= ABOUT US TEXT ANIMATION =================
const aboutSection = document.querySelector(".about-us");
if (aboutSection) {
    const aboutSubtitle = aboutSection.querySelector(".about-subtitle");
    const aboutHeading = aboutSection.querySelector(".about-heading");
    const aboutTagline = aboutSection.querySelector(".about-tagline");
    const aboutParagraph = aboutSection.querySelector(".about-para");
    const aboutButton = aboutSection.querySelector(".about-btn");
    const aboutElements = [
        aboutSubtitle,
        aboutHeading,
        aboutTagline,
        aboutParagraph,
        aboutButton
    ];
    gsap.set(aboutElements, {
        autoAlpha: 0,
        y: 35
    });
    const aboutTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: aboutSection,
            start: "top 65%",
            once: true
        }
    });
    aboutTimeline.to(aboutSubtitle, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
    });
    aboutTimeline.to(aboutHeading, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.4");
    aboutTimeline.to(aboutTagline, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.5");
    aboutTimeline.to(aboutParagraph, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out"
    }, "-=0.4");
    aboutTimeline.to(aboutButton, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.3");
}
// ABOUT US VIDEO SOUND
const aboutVideo = document.getElementById("aboutVideo");
const aboutSoundBtn = document.getElementById("aboutSoundBtn");
if (aboutVideo && aboutSoundBtn) {
    aboutSoundBtn.addEventListener("click", () => {
        aboutVideo.muted = !aboutVideo.muted;

        aboutSoundBtn.textContent = aboutVideo.muted
            ? "🔇 SOUND OFF"
            : "🔊 SOUND ON";
    });
}
// ========================================== // EXPERIENCE SECTION ANIMATION // ==========================================
const experienceTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".experience-section",
        start: "top 75%",
        toggleActions: "play reverse play reverse"
    }
});
experienceTimeline.from(".experience-content > *", {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});
experienceTimeline.from(".experience-card", {
    y: 70,
    opacity: 0,
    duration: 1.2,
    stagger: 0.25,
    ease: "power3.out"
}, "-=0.3");