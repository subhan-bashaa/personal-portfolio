/* ==========================================================================
   MODERN AMBIENT DEVELOPER PORTFOLIO - JAVASCRIPT
   Handles: Preloader, Dynamic Role Typing, Scroll Progress, Scroll Spy,
   Interactive Certificate Modal, and Navigation
   ========================================================================== */

// ======================================
// 1. PRELOADER
// ======================================
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }, 600);
    }
});

// ======================================
// 2. TYPING ANIMATION
// ======================================
const typingText = document.getElementById("typing");
const words = [
    "AI & GenAI Developer.",
    "Full-Stack Developer.",
    "LLM & RAG Architect.",
    "AI Agents Engineer.",
    "Software Engineer."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (!deleting) {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 2000);
            return;
        }
    } else {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();

// ======================================
// 3. SCROLL PROGRESS BAR
// ======================================
window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    const bar = document.getElementById("progress-bar");
    if (bar) bar.style.width = progress + "%";
});

// ======================================
// 4. NAVBAR ACTIVE TRACKING & SCROLL STATE
// ======================================
const header = document.querySelector(".header");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        header?.classList.add("scrolled");
    } else {
        header?.classList.remove("scrolled");
    }

    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 200;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// ======================================
// 5. MOBILE MENU TOGGLE
// ======================================
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
        });
    });
}

// ======================================
// 6. CERTIFICATE MODAL
// ======================================
const modal = document.getElementById("certificateModal");
const certificateFrame = document.getElementById("certificateFrame");
const closeBtn = document.querySelector(".close-btn");

function openCertificate(file) {
    if (!modal || !certificateFrame) return;
    certificateFrame.src = file;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeModal() {
    if (!modal || !certificateFrame) return;
    modal.style.display = "none";
    certificateFrame.src = "";
    document.body.style.overflow = "auto";
}

if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
}

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});

// ======================================
// 7. CONSOLE LOG
// ======================================
console.log(
    "%c⚡ Developer Portfolio Loaded Successfully: Shaik Subhan Basha ⚡",
    "color: #a855f7; font-weight: bold; font-size: 13px;"
);
