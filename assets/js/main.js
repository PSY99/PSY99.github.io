document.addEventListener("DOMContentLoaded", function () {
    var navToggle = document.getElementById("nav-toggle");
    var navMenu = document.getElementById("nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", function () {
            var expanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!expanded));
            navMenu.classList.toggle("is-open", !expanded);
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navToggle.setAttribute("aria-expanded", "false");
                navMenu.classList.remove("is-open");
            });
        });
    }

    var lightbox = document.getElementById("figure-lightbox");
    var lightboxImg = document.getElementById("lightbox-image");
    var lightboxTitle = document.getElementById("lightbox-title");
    var lastFocused = null;

    if (!lightbox || !lightboxImg || !lightboxTitle) {
        return;
    }

    function openLightbox(src, title) {
        lastFocused = document.activeElement;
        lightboxImg.src = src;
        lightboxImg.alt = title || "";
        lightboxTitle.textContent = title || "";
        lightbox.hidden = false;
        document.body.classList.add("lightbox-open");
        var closeBtn = lightbox.querySelector(".lightbox-close");
        if (closeBtn) {
            closeBtn.focus();
        }
    }

    function closeLightbox() {
        if (lightbox.hidden) {
            return;
        }
        lightbox.hidden = true;
        document.body.classList.remove("lightbox-open");
        lightboxImg.src = "";
        if (lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
        }
    }

    document.querySelectorAll("[data-lightbox-src]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            openLightbox(
                btn.getAttribute("data-lightbox-src"),
                btn.getAttribute("data-lightbox-title")
            );
        });
    });

    lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
        el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });
});
