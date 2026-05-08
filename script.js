//Selecting essential DOM elements for interaction
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");

//Function to handle section visibility based on navigation
function showSection(targetId) {
    //Hide all sections before showing the selected one
    sections.forEach(section => {
        section.classList.remove("active-section");
        section.classList.add("hidden-section");
    });

    //Locate the specific section and make it visible
    const target = document.querySelector(targetId);
    if (target) {
        target.classList.add("active-section");
        target.classList.remove("hidden-section");
    }
}

//Event listeners for navigation links to perform SPA-style transitions
navLinks.forEach(link => {
    //// Prevent default browser jumping to anchor
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        showSection(targetId);

        //Auto-close the mobile menu when a navigation item is clicked
        if (document.body.classList.contains("show-mobile-menu")) {
            menuOpenButton.click();
        }
    });
});

//Toggling the mobile menu class on the body element
menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});

//Closing the mobile menu
menuCloseButton.addEventListener("click", () => menuOpenButton.click());
//Initially show the home section on page load
showSection("#home");

