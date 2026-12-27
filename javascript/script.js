
const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const message = document.getElementById("message");

const togglePassword = document.getElementById("togglePassword");

// Show or hide password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Window Handle Practice Link
const windowHandleLink = document.getElementById("windowHandleLink");

windowHandleLink.addEventListener("click", function () {
    console.log("Window Handle Practice link clicked");
});

// Login form submission
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const enteredEmail = email.value.trim();
    const enteredPassword = password.value;

    // Existing demo credentials
    const validEmail = "student@svlt.com";
    const validPassword = "Test@123";

    // Get registered users
    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    // Check manually created user
    if (
        enteredEmail === validEmail &&
        enteredPassword === validPassword
    ) {

        message.textContent = "Login Successful! Welcome Student.";
        message.style.color = "green";
        return;
    }

    // Check registered users
    const matchedUser = users.find(user =>
        user.email === enteredEmail &&
        user.password === enteredPassword
    );

    if (matchedUser) {

        message.style.color = "green";

        message.textContent =
            "Login Successful! Welcome " + matchedUser.userType;

        console.log("Logged in user:", matchedUser);

        // Role-based redirection
        // if (matchedUser.userType === "Admin") {
        //     window.location.href = "admin.html";
        // } else {
        //     window.location.href = "user.html";
        // }

    } else {

        message.textContent = "Invalid Email or Password!";
        message.style.color = "red";

    }

});

// Forgot password
document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {

        event.preventDefault();

        alert("Please contact the administrator to reset your password.");

    });
