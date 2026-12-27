
const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const coursesToggle = document.getElementById("coursesToggle");

const coursesMenu = document.getElementById("coursesMenu");


// Mobile Navigation

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// Courses Dropdown

coursesToggle.addEventListener("click", function (event) {

    event.preventDefault();

    coursesMenu.classList.toggle("show");

});


// Close dropdown when clicking outside

document.addEventListener("click", function (event) {

    if (!event.target.closest(".dropdown")) {

        coursesMenu.classList.remove("show");

    }

});


// Close mobile menu after selecting a link

document.querySelectorAll(".nav-links li a").forEach(function (link) {

    link.addEventListener("click", function () {

        if (link !== coursesToggle) {

            navLinks.classList.remove("show");

        }

    });

});
