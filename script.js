console.log("website loaded");

/* =========================
   ELEMENTS (SAFE INIT)
========================= */

const btn = document.getElementById("enterBtn");
const cursor = document.querySelector(".cursor");
const blur = document.querySelector(".cursor-blur");
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

const typingText = document.querySelector(".typing-text");
const typingSection = document.querySelector(".typing-section");

/* =========================
   CUSTOM CURSOR (SAFE)
========================= */

if (cursor && blur) {
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        blur.style.left = e.clientX + "px";
        blur.style.top = e.clientY + "px";
    });
}

/* =========================
   LOADER (SAFE GSAP)
========================= */

window.onload = function () {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        if (loader) {
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";

                if (typeof gsap !== "undefined") {
                    gsap.fromTo(
                        ".content",
                        { opacity: 0, y: 50 },
                        { opacity: 1, y: 0, duration: 1.5 }
                    );
                }
            }, 800);
        }

    }, 1200);
};

/* =========================
   ENTER BUTTON (SAFE)
========================= */

if (btn) {
    btn.addEventListener("click", () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth"
        });
    });
}

/* =========================
   MUSIC (SAFE)
========================= */

let playing = false;

if (musicToggle && music) {
    musicToggle.addEventListener("click", () => {

        try {
            if (!playing) {
                music.play().catch(() => {});
            } else {
                music.pause();
            }
            playing = !playing;
        } catch (e) {
            console.log("music error ignored");
        }
    });
}

/* =========================
   PARTICLES (SAFE CHECK)
========================= */

if (typeof particlesJS !== "undefined" && document.getElementById("particles-js")) {

    particlesJS("particles-js", {
        particles: {
            number: { value: 60 },
            color: { value: "#ffffff" },
            opacity: { value: 0.3 },
            size: { value: 3 },
            line_linked: { enable: true, opacity: 0.2 },
            move: { enable: true, speed: 1 }
        }
    });
}

/* =========================
   SCROLL REVEAL (SAFE)
========================= */

const hiddenElements = document.querySelectorAll(".hidden");

if (hiddenElements.length > 0) {

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    hiddenElements.forEach((el) => revealObserver.observe(el));
}

/* =========================
   TYPING EFFECT (SAFE)
========================= */

let index = 0;
let typingStarted = false;

const message =
"I didn't plan to care this much... but then you happened.";

function typeEffect() {

    if (!typingText) return;

    if (index < message.length) {
        typingText.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeEffect, 70);
    }
}

if (typingSection) {

    const typingObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting && !typingStarted) {
                typingStarted = true;
                typeEffect();
                typingObserver.disconnect();
            }
        });

    }, { threshold: 0.5 });

    typingObserver.observe(typingSection);
}

/* =========================
   LIGHTBOX (FULL SAFE FIX)
========================= */

const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

if (galleryItems && lightbox && lightboxImg) {

    galleryItems.forEach((img) => {

        img.addEventListener("click", () => {
            lightbox.classList.add("active");
            lightboxImg.src = img.src;
        });

    });
}

if (closeLightbox && lightbox) {
    closeLightbox.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });
}

if (lightbox) {
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove("active");
        }
    });
}

/* =========================
   PROPOSAL SECTION
========================= */

const proposalText   = document.getElementById("proposalText");
const proposalBtns   = document.getElementById("proposalButtons");
const proposalResult = document.getElementById("proposalResult");
const yesBtn         = document.getElementById("yesBtn");
const noBtn          = document.getElementById("noBtn");
const resultText     = document.getElementById("resultText");
const heartsBurst    = document.getElementById("heartsBurst");

/* ---- YOUR PARAGRAPH ---- */
const proposalParagraph = "heyyyy adi i hope you liked it... (i spent all my brain cells on this..) since we first started talking i just thought you'd be another weird discord girl but well i'm lucky to have you in my life and i love you so so so much and you're the best thing that has happened to me... me doing all these efforts really mean that i want you to be the one for me.... i love everything about you.. your hair, your eyes, your cheeks, your smile everything... i spent 2 weeks on this website just for you because i really really love you... and i hope you get it... i also added cigarettes after sex to make you feel special :) now just be my girlfriend and lets see where this takes us... let me support you in all your highs and lows cutie i love you mwah \u2014 dev \uD83C\uDF38";
/* ------------------------ */

let pIndex = 0;
let proposalStarted = false;

function typeProposal() {
    if (!proposalText) return;
    if (pIndex < proposalParagraph.length) {
        proposalText.innerHTML += proposalParagraph.charAt(pIndex);
        pIndex++;
        setTimeout(typeProposal, 35);
    } else {
        // typing done — show buttons
        setTimeout(showProposalButtons, 700);
    }
}

function showProposalButtons() {
    if (!proposalBtns || !noBtn) return;

    proposalBtns.style.display = "flex";

    // place No button at a safe random spot on screen
    setTimeout(() => {
        const margin = 30;
        const btnW = noBtn.offsetWidth  || 130;
        const btnH = noBtn.offsetHeight || 52;
        const x = margin + Math.random() * (window.innerWidth  - btnW - margin * 2);
        const y = margin + Math.random() * (window.innerHeight - btnH - margin * 2);
        noBtn.style.left = x + "px";
        noBtn.style.top  = y + "px";
        noBtn.style.opacity = "1";
    }, 100);
}

/* run away on hover */
function escapeNo() {
    if (!noBtn) return;
    const margin = 30;
    const btnW = noBtn.offsetWidth  || 130;
    const btnH = noBtn.offsetHeight || 52;
    const x = margin + Math.random() * (window.innerWidth  - btnW - margin * 2);
    const y = margin + Math.random() * (window.innerHeight - btnH - margin * 2);
    noBtn.style.left = x + "px";
    noBtn.style.top  = y + "px";
}

if (noBtn) {
    noBtn.style.opacity = "0";
    noBtn.addEventListener("mouseenter", escapeNo);
    noBtn.addEventListener("mousemove",  escapeNo);
    noBtn.addEventListener("touchstart", (e) => { e.preventDefault(); escapeNo(); });
}

/* YES */
if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        if (proposalBtns) proposalBtns.style.display = "none";
        if (proposalResult) proposalResult.style.display = "block";
        if (resultText)  resultText.textContent  = "She said YES!! \uD83D\uDC96\u2728";
        if (heartsBurst) heartsBurst.innerHTML = "\uD83D\uDC96 \uD83C\uDF38 \uD83D\uDC95 \u2728 \uD83D\uDC97 \uD83C\uDF37 \uD83D\uDC9E";
        launchHearts();
    });
}

function launchHearts() {
    const emojis = ["\uD83D\uDC96","\uD83C\uDF38","\uD83D\uDC95","\u2728","\uD83D\uDC97","\uD83C\uDF37","\uD83D\uDC9E","\u2B50","\uD83C\uDF80"];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const h = document.createElement("div");
            h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            const dur = 2.5 + Math.random() * 2;
            const rot = (Math.random() > 0.5 ? "" : "-") + (15 + Math.floor(Math.random() * 35));
            h.style.cssText = `
                position:fixed;
                font-size:${1.2 + Math.random() * 1.8}rem;
                left:${Math.random() * 100}vw;
                top:108vh;
                z-index:9999999;
                pointer-events:none;
                animation: riseUp ${dur}s ease-out forwards;
                --rot: ${rot}deg;
            `;
            document.body.appendChild(h);
            setTimeout(() => h.remove(), (dur + 0.5) * 1000);
        }, i * 70);
    }
}

/* riseUp keyframe */
const riseStyle = document.createElement("style");
riseStyle.textContent = `
@keyframes riseUp {
    0%   { transform: translateY(0)       rotate(0deg);    opacity: 1; }
    100% { transform: translateY(-120vh)  rotate(var(--rot, 30deg)); opacity: 0; }
}`;
document.head.appendChild(riseStyle);

/* observe final section */
const finalSection = document.querySelector(".final-section");
if (finalSection) {
    const finalObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting && !proposalStarted) {
                proposalStarted = true;
                typeProposal();
                finalObs.disconnect();
            }
        });
    }, { threshold: 0.3 });
    finalObs.observe(finalSection);
}