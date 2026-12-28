// LOGIN USER
const loginForm = document.getElementById("loginForm");

console.log("Login form found:", loginForm);

if (loginForm) {

    console.log("Login event listener loaded successfully");

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        console.log("Login button clicked successfully");

        const username = document.getElementById("loginUsername").value.trim();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        // Fixed Demo Login Credentials
        const validUsername = "svltacademy";
        const validPassword = "Learning@100";

        // Validate Login
        if (
            username.toLowerCase() === validUsername &&
            password === validPassword
        ) {

            // Store Logged-in User
            localStorage.setItem("loggedInUser", JSON.stringify({
                username: validUsername
            }));

            // Success Message
            message.textContent = "Login successful! Redirecting...";
            message.style.color = "green";

            console.log("User validated successfully");

            // Redirect to Shopping Page
            setTimeout(function() {

                console.log("Opening shopping page...");

                window.location.href = "./shopping.html";

            }, 1000);

        } else {

            // Error Message
            message.textContent = "Invalid username or password!";
            message.style.color = "red";

            console.log("Invalid login credentials");

        }

    });

} else {

    console.log("Login form not found. This page may not contain the login form.");

}