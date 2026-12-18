const navToggle = document.getElementById("nav-toggle");
const navMenu = document.querySelector("nav ul");

if (navToggle && navMenu) {
    const closeMenu = () => {
        navMenu.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
    };

    const openMenu = () => {
        navMenu.classList.add("open");
        navToggle.classList.add("open");
        navToggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("nav-open");
    };

    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.contains("open");
        if (isOpen) closeMenu();
        else openMenu();
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) closeMenu();
    });
}
