// ========================================
// SVLT EVENT APP LOGIN
// ========================================

// Valid Login Credentials
const validUsername = "svltstudent";
const validPassword = "svlt@123";

// Wait until HTML is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Get HTML Elements
    const loginForm = document.getElementById("loginForm");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const errorMessage = document.getElementById("errorMessage");

    // Check whether login form exists
    if (!loginForm) {
        console.error("Login form not found!");
        return;
    }

    // Login Event
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get Entered Values
        const enteredUsername = usernameInput.value.trim();
        const enteredPassword = passwordInput.value;

        // Validate Credentials
        if (
            enteredUsername === validUsername &&
            enteredPassword === validPassword
        ) {

            errorMessage.textContent = "";

            // Save Login Session
            sessionStorage.setItem("svltLoggedIn", "true");

            // Redirect to EventHub
            window.location.href = "./event.html";

        } else {


            errorMessage.textContent =
                "Invalid username or password. Please try again.";

            passwordInput.value = "";
            passwordInput.focus();

        }

    });

});