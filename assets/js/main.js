const header = document.querySelector(".masthead");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

function setMenuOpen(open) {
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.classList.toggle("close", open);
    navMenu.classList.toggle("is-open", open);
}

header.classList.add("has-menu");
navToggle.addEventListener("click", () => {
    setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
    if (!navToggle.contains(event.target)) setMenuOpen(false);
});
header.addEventListener("focusout", event => {
    if (!header.contains(event.relatedTarget)) setMenuOpen(false);
});
header.addEventListener("keydown", event => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
    }
});
window.matchMedia("(max-width: 924px)").addEventListener("change", () => setMenuOpen(false));

// Keep the same section when switching languages.
const language = header.querySelector(".nav-lang");
function updateSection() {
    const hash = location.hash;
    if (language) language.hash = document.getElementById(hash.slice(1)) ? hash : "";
}
updateSection();
window.addEventListener("hashchange", updateSection);

// Figure links still open the original image without dialog support or JavaScript.
const lightbox = document.getElementById("figure-lightbox");
if (lightbox && lightbox.showModal) {
    const image = lightbox.querySelector("img");
    const original = lightbox.querySelector(".lightbox-body");
    const title = document.getElementById("lightbox-title");

    document.querySelectorAll(".pub-figure-btn").forEach(link => {
        link.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            title.textContent = link.dataset.lightboxTitle;
            original.href = image.src = link.href;
            lightbox.showModal();
        });
    });
    lightbox.addEventListener("click", event => {
        if (event.target === lightbox || event.target.closest("[data-lightbox-close]")) {
            lightbox.close();
        }
    });
    lightbox.addEventListener("close", () => image.removeAttribute("src"));
}
