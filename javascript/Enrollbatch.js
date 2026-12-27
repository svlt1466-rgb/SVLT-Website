document.addEventListener("DOMContentLoaded", function () {

    const registrationForm =
        document.getElementById("registrationForm");

    const successMessage =
        document.getElementById("successMessage");

    console.log("Registration JS loaded!");

    if (!registrationForm || !successMessage) {
        console.error("Form or success message not found!");
        return;
    }

    registrationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        console.log("Submit button clicked!");

        // Check form validation
        if (!registrationForm.checkValidity()) {
            registrationForm.reportValidity();
            return;
        }

        console.log("Enrollment completed successfully!");

        // Hide registration form
        registrationForm.style.display = "none";

        // Display success message
        successMessage.style.display = "block";

    });

});