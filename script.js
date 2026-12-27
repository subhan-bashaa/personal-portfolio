/* ==========================================================================
   SHAIK SUBHAN BASHA — PORTFOLIO INTERACTIVITY
   Handles: Scroll Progress, Sticky Glass Navbar & Scroll Spy, Mobile Menu,
   Certificate Modal Viewer, and Demo Placeholder Feedback
   ========================================================================== */

// ======================================
// 1. SCROLL PROGRESS, NAVBAR & SCROLL SPY
// ======================================
const navbarHeader = document.getElementById("navbar");
const progressBar = document.getElementById("progress-bar");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

function updateScrollUI() {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (progressBar && scrollHeight > 0) {
        progressBar.style.width = `${(scrollTop / scrollHeight) * 100}%`;
    }

    if (navbarHeader) {
        navbarHeader.classList.toggle("scrolled", window.scrollY > 24);
    }

    if (sections.length && navLinks.length) {
        let currentId = sections[0].getAttribute("id");
        sections.forEach((section) => {
            const top = section.offsetTop - 140;
            if (window.scrollY >= top) {
                currentId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
    }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("load", updateScrollUI);

// ======================================
// 2. MOBILE NAVIGATION TOGGLE
// ======================================
const menuToggle = document.getElementById("menuToggle");
const navLinksContainer = document.getElementById("navLinks");

if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinksContainer.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        const icon = menuToggle.querySelector("i");
        if (icon) {
            icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        }
    });

    navLinksContainer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinksContainer.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.className = "fa-solid fa-bars";
            }
        });
    });
}

// ======================================
// 3. CERTIFICATE MODAL VIEWER
// ======================================
const modal = document.getElementById("certificateModal");
const certificateFrame = document.getElementById("certificateFrame");
const modalTitle = document.getElementById("modalTitle");
const closeModalBtn = document.getElementById("closeModalBtn");

function openCertificate(file, title = "Certificate Viewer") {
    if (!modal || !certificateFrame) return;
    certificateFrame.src = file;
    if (modalTitle) {
        modalTitle.textContent = title;
    }
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeModal() {
    if (!modal || !certificateFrame) return;
    modal.style.display = "none";
    certificateFrame.src = "";
    document.body.style.overflow = "";
}

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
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
// 4. LIVE DEMO PLACEHOLDER TOAST
// ======================================
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");
let toastTimeout;

function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3400);
}

document.querySelectorAll("[data-demo-placeholder]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        const projectName = btn.getAttribute("data-demo-placeholder") || "Project";
        showToast(`${projectName} Live Demo URL placeholder — update href in index.html.`);
    });
});
