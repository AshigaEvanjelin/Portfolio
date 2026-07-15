// ==========================================
// 1. BACK TO TOP BUTTON LOGIC
// ==========================================

// Get the button element from the HTML
const backToTopBtn = document.getElementById("backToTopBtn");

// Listen for the scroll event on the window
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    // If the user scrolls down more than 300px from the top, show the button
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.style.display = "block";
    } else {
        // Otherwise, hide it
        backToTopBtn.style.display = "none";
    }
}

// When the user clicks the button, smoothly scroll back to the top of the page
backToTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ==========================================
// 2. SCROLL FADE-IN ANIMATION EFFECT
// ==========================================

// Select all sections or structural elements you want to fade in
// To make it easy, we apply it to our standard structural class containers
const sectionsToAnimate = document.querySelectorAll(".about-card, .edu-card, .skills-category, .intern-card, .project-card, .cert-card, .contact-card");

// Attach the 'fade-in' class to all targeted items on page load
sectionsToAnimate.forEach(element => {
    element.classList.add("fade-in");
});

// Create a function to check if an element is visible within the browser window
function checkVisibility() {
    const triggerBottom = (window.innerHeight / 5) * 4; // Set point to trigger animation

    sectionsToAnimate.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        // If the top of the element is within view, add the 'appear' class
        if (elementTop < triggerBottom) {
            element.classList.add("appear");
        }
    });
}

// Run the function once on load to show elements already visible on screen
window.addEventListener("DOMContentLoaded", checkVisibility);

// Run the function every time the user scrolls
window.addEventListener("scroll", checkVisibility);