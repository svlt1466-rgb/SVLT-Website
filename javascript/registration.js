
const registrationForm =
    document.getElementById("registrationForm");

const message = document.getElementById("message");

registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const selectedUser = document.querySelector(
        'input[name="userType"]:checked'
    );

    const country = document.getElementById("country").value;

    if (password !== confirmPassword) {

        message.style.color = "red";
        message.textContent = "Password does not match!";
        return;
    }

    if (!selectedUser) {

        message.style.color = "red";
        message.textContent = "Please select user type!";
        return;
    }

    // Get existing users
    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    // Check duplicate email
    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {

        message.style.color = "red";
        message.textContent = "Email already registered!";
        return;
    }

    // Create new user
    const newUser = {
        email: email,
        password: password,
        userType: selectedUser.value,
        country: country
    };

    // Add new user
    users.push(newUser);

    // Save users
    localStorage.setItem("users", JSON.stringify(users));

    message.style.color = "green";
    message.textContent = "Registration Successful!";

    registrationForm.reset();

});
