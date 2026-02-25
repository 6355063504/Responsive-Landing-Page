// Get hamburger menu button
const hamburger = document.getElementById("hamburger");

// Get navigation links container
const navLinks = document.getElementById("navLinks");

// Get all navigation links
const links = document.querySelectorAll(".nav-links a");

// Get all sections
const sections = document.querySelectorAll(".section");


// =============================
// Toggle Mobile Menu
// =============================
hamburger.addEventListener("click", () => {

  // Toggle hamburger animation
  hamburger.classList.toggle("active");

  // Show / Hide menu
  navLinks.classList.toggle("active");

});


// =============================
// Highlight Active Link on Scroll
// =============================
window.addEventListener("scroll", () => {

  let current = "";

  // Loop through all sections
  sections.forEach(section => {

    // Get section top position
    const sectionTop = section.offsetTop - 150;

    // Check if scroll reached section
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }

  });

  // Remove active class from all links
  links.forEach(link => {
    link.classList.remove("active");

    // Add active class to current section link
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }

  });

});