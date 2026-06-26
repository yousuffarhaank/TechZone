// JavaScript for mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector("nav");

    navToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
});

// Show the popup after 5 seconds

  