const menuToggle = document.querySelector(".menu-toggle");
const sideMenu = document.querySelector(".side-menu");
const closeBtn = document.querySelector(".close-btn");
const menuLinks = document.querySelectorAll(".side-menu a");

// Open menu
menuToggle.addEventListener("click", () => {
    sideMenu.classList.add("active");
});

// Close menu with arrow
closeBtn.addEventListener("click", () => {
    sideMenu.classList.remove("active");
});

// Close menu completely when clicking a link
menuLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        // Smooth scroll
        const targetId = link.getAttribute("href").substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: "smooth" });

        // Fade out menu
        sideMenu.classList.remove("active");
    });
});


document.addEventListener("DOMContentLoaded", () => {
    document.body.style.opacity = "1";
    document.body.style.transform = "translateY(0)";
});
