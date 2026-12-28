
const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const message = document.getElementById("message");

const togglePassword = document.getElementById("togglePassword");
const windowHandleLink = document.getElementById("windowHandleLink");

// Show or hide password
if (togglePassword && password) {

    togglePassword.addEventListener("click", function () {

        if (password.type === "password") {
            password.type = "text";
            togglePassword.textContent = "Hide";
        } else {
            password.type = "password";
            togglePassword.textContent = "Show";
        }

    });

}

// Window Handle Practice Link
if (windowHandleLink) {

    windowHandleLink.addEventListener("click", function () {
        console.log("Window Handle Practice link clicked");
    });

}

// Login form submission
if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const enteredEmail = email.value.trim().toLowerCase();
        const enteredPassword = password.value;

        // Display message helper
        function showMessage(text, color) {
            message.textContent = text;
            message.style.color = color;
        }

        // Validate empty fields
        if (!enteredEmail || !enteredPassword) {
            showMessage("Please enter all details!", "red");
            return;
        }

        // Demo credentials
        const validEmail = "student@svlt.com";
        const validPassword = "Test@123";

        if (
            enteredEmail === validEmail &&
            enteredPassword === validPassword
        ) {

            showMessage(
                "Login Successful! Welcome Student.",
                "green"
            );

            return;
        }

        // Get registered users
        const users = JSON.parse(
            localStorage.getItem("users") || "[]"
        );

        // Find registered email
        const matchedUser = users.find(user =>
            user.email &&
            user.email.trim().toLowerCase() === enteredEmail
        );

        // Check registration
        if (!matchedUser) {

            showMessage(
                "User is not registered! Please register first.",
                "red"
            );

            return;
        }

        // Check password
        if (matchedUser.password !== enteredPassword) {

            showMessage(
                "Invalid password! Please try again.",
                "red"
            );

            return;
        }

        // Successful login
        showMessage(
            "Login Successful! Welcome " +
            (matchedUser.userType || "Student"),
            "green"
        );

        console.log("Logged in user:", matchedUser);

        // Role-based redirection can be added here

    });

}

// Forgot password
const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        alert(
            "Please contact the administrator to reset your password."
        );

    });

}
