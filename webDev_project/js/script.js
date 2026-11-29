// Get the current page name
const currentPage = window.location.pathname.split("/").pop();

// Get all navigation links
const navigationLinks = document.querySelectorAll("nav a");

// Highlight the active page
navigationLinks.forEach(function(link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
    else {
        link.classList.remove("active");
    }

});