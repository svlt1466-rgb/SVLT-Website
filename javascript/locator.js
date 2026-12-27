
document.addEventListener("DOMContentLoaded", function () {

    const get = (id) => document.getElementById(id);

    // =====================================
    // 1. Button and Link Practice
    // =====================================

    window.showMessage = function () {
        get("buttonMessage").textContent =
            "You clicked the button!";
    };

    window.disableSubmitButton = function () {
        get("submitButton").disabled = true;

        get("buttonMessage").textContent =
            "Submit button is disabled!";
    };

    window.enableSubmitButton = function () {
        get("submitButton").disabled = false;

        get("buttonMessage").textContent =
            "Submit button is enabled!";
    };


    // =====================================
    // 2. Dynamic Elements Practice
    // =====================================

    window.showDynamicElement = function () {
        get("dynamicText").style.display = "block";
    };

    window.hideDynamicElement = function () {
        get("dynamicText").style.display = "none";
    };

    window.addNewElement = function () {
        const container = get("dynamicContainer");

        const newElement = document.createElement("p");

        newElement.textContent =
            "New Element Added Successfully!";

        newElement.className = "dynamic-item";

        container.appendChild(newElement);
    };


    // =====================================
    // 3. Alert Practice
    // =====================================

    window.confirmAction = function () {
        const result = confirm(
            "Do you want to continue?"
        );

        get("alertMessage").textContent = result
            ? "You selected OK."
            : "You selected Cancel.";
    };

    window.promptAction = function () {
        const result = prompt(
            "Please enter your name:"
        );

        get("alertMessage").textContent =
            result === null
                ? "You cancelled the prompt."
                : "Hello, " + (result.trim() || "Learner") + "!";
    };


    // =====================================
    // 4. File Upload Practice
    // =====================================

    get("uploadFile").addEventListener("change", function () {

        const file = this.files && this.files[0];

        if (file) {
            console.log("Selected file: " + file.name);
        }

    });


    // =====================================
    // 5. Form Validation Practice
    // =====================================

    get("practiceForm").addEventListener("submit", function (event) {

        event.preventDefault();

        if (!this.checkValidity()) {
            this.reportValidity();
            return;
        }

        get("formMessage").textContent =
            "Practice form submitted successfully!";

        get("formMessage").classList.add("success-message");

    });


    // =====================================
    // 6. Dependent Dynamic Dropdown
    // =====================================

    const locationData = {

        India: {
            Karnataka: [
                "Bangalore",
                "Mysore",
                "Vijayapura"
            ],

            Telangana: [
                "Hyderabad",
                "Warangal"
            ],

            TamilNadu: [
                "Chennai",
                "Coimbatore"
            ]
        },

        USA: {
            California: [
                "Los Angeles",
                "San Francisco"
            ],

            Texas: [
                "Houston",
                "Austin"
            ],

            Florida: [
                "Miami",
                "Orlando"
            ]
        },

        Australia: {
            "New South Wales": [
                "Sydney",
                "Newcastle"
            ],

            Victoria: [
                "Melbourne",
                "Geelong"
            ],

            Queensland: [
                "Brisbane",
                "Gold Coast"
            ]
        }

    };


    const countryDropdown = get("countryDropdown");

    const stateDropdown = get("stateDropdown");

    const dynamicCityDropdown = get("dynamicCityDropdown");

    const dropdownMessage = get("dropdownMessage");


    // Reset Dropdown Options
    function resetSelect(selectElement, placeholder) {

        selectElement.innerHTML = "";

        const option = document.createElement("option");

        option.value = "";

        option.textContent = placeholder;

        selectElement.appendChild(option);

    }


    // Country Selection
    countryDropdown.addEventListener("change", function () {

        const country = this.value;

        resetSelect(stateDropdown, "-- Select State --");

        resetSelect(
            dynamicCityDropdown,
            "-- Select State First --"
        );

        stateDropdown.disabled = true;

        dynamicCityDropdown.disabled = true;

        if (!country) {

            dropdownMessage.textContent =
                "Select a country to load its states.";

            return;

        }

        Object.keys(locationData[country]).forEach(function (state) {

            const option = document.createElement("option");

            option.value = state;

            option.textContent = state;

            stateDropdown.appendChild(option);

        });

        stateDropdown.disabled = false;

        dropdownMessage.textContent =
            "States loaded for " + country + ".";

    });


    // State Selection
    stateDropdown.addEventListener("change", function () {

        const country = countryDropdown.value;

        const state = this.value;

        resetSelect(
            dynamicCityDropdown,
            "-- Select City --"
        );

        dynamicCityDropdown.disabled = true;

        if (!country || !state) {

            dropdownMessage.textContent =
                "Select a state to load its cities.";

            return;

        }

        locationData[country][state].forEach(function (city) {

            const option = document.createElement("option");

            option.value = city;

            option.textContent = city;

            dynamicCityDropdown.appendChild(option);

        });

        dynamicCityDropdown.disabled = false;

        dropdownMessage.textContent =
            "Cities loaded for " + state + ".";

    });


    // City Selection
    dynamicCityDropdown.addEventListener("change", function () {

        dropdownMessage.textContent = this.value

            ? "Selected location: " +
              countryDropdown.value + " → " +
              stateDropdown.value + " → " +
              this.value

            : "Choose a city.";

    });

});
