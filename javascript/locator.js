document.addEventListener("DOMContentLoaded", function () {
  const get = (id) => document.getElementById(id);

  // Clear text fields
  get("clearFieldsBtn").addEventListener("click", function () {
    ["username", "email", "password", "about"].forEach((id) => {
      get(id).value = "";
    });
  });

  // Button locator practice
  get("clickMeBtn").addEventListener("click", function () {
    get("buttonMessage").textContent = "Click Me button clicked successfully!";
  });

  get("doubleClickBtn").addEventListener("dblclick", function () {
    get("buttonMessage").textContent = "Double-click event triggered!";
  });

  get("rightClickBtn").addEventListener("contextmenu", function (event) {
    event.preventDefault();
    get("buttonMessage").textContent = "Right-click event triggered!";
  });

  // Dynamic element practice
  get("showHideBtn").addEventListener("click", function () {
    const message = get("dynamicMessage");
    const isHidden = message.hidden;
    message.hidden = !isHidden;
    this.textContent = message.hidden ? "Show Message" : "Hide Message";
  });

  get("changeTextBtn").addEventListener("click", function () {
    get("dynamicMessage").textContent =
      "The text has changed! Practise asserting this updated message.";
  });

  get("enableBtn").addEventListener("click", function () {
    get("dynamicInput").disabled = false;
    get("dynamicInput").placeholder = "You can type now";
    get("dynamicInput").focus();
  });

  // Dialog practice
  get("alertBtn").addEventListener("click", function () {
    alert("Hello! This is a sample alert.");
    get("dialogMessage").textContent = "Alert was displayed and accepted.";
  });

  get("confirmBtn").addEventListener("click", function () {
    const result = confirm("Do you want to continue?");
    get("dialogMessage").textContent = result
      ? "You selected OK."
      : "You selected Cancel.";
  });

  get("promptBtn").addEventListener("click", function () {
    const result = prompt("Please enter your name:");
    get("dialogMessage").textContent = result === null
      ? "You cancelled the prompt."
      : "Hello, " + (result.trim() || "Learner") + "!";
  });

  // File upload feedback
  get("uploadFile").addEventListener("change", function () {
    const file = this.files && this.files[0];
    get("fileMessage").textContent = file
      ? "Selected file: " + file.name
      : "No file selected.";
  });

  // Practice form validation and success message
  get("practiceForm").addEventListener("submit", function (event) {
    event.preventDefault();

    if (!this.checkValidity()) {
      this.reportValidity();
      return;
    }

    get("formMessage").textContent = "Practice form submitted successfully!";
    get("formMessage").classList.add("success-message");
  });

  // Dependent dynamic dropdown practice
  const locationData = {
    India: {
      Karnataka: ["Bangalore", "Mysore", "Vijayapura"],
      Telangana: ["Hyderabad", "Warangal"],
      TamilNadu: ["Chennai", "Coimbatore"]
    },
    USA: {
      California: ["Los Angeles", "San Francisco"],
      Texas: ["Houston", "Austin"],
      Florida: ["Miami", "Orlando"]
    },
    Australia: {
      "New South Wales": ["Sydney", "Newcastle"],
      Victoria: ["Melbourne", "Geelong"],
      Queensland: ["Brisbane", "Gold Coast"]
    }
  };

  const countryDropdown = get("countryDropdown");
  const stateDropdown = get("stateDropdown");
  const dynamicCityDropdown = get("dynamicCityDropdown");
  const dropdownMessage = get("dropdownMessage");

  function resetSelect(selectElement, placeholder) {
    selectElement.innerHTML = "";
    const option = document.createElement("option");
    option.value = "";
    option.textContent = placeholder;
    selectElement.appendChild(option);
  }

  countryDropdown.addEventListener("change", function () {
    const country = this.value;

    resetSelect(stateDropdown, "-- Select state --");
    resetSelect(dynamicCityDropdown, "-- Select state first --");
    stateDropdown.disabled = true;
    dynamicCityDropdown.disabled = true;

    if (!country) {
      resetSelect(stateDropdown, "-- Select country first --");
      dropdownMessage.textContent = "Select a country to load its states.";
      return;
    }

    Object.keys(locationData[country]).forEach(function (state) {
      const option = document.createElement("option");
      option.value = state;
      option.textContent = state;
      stateDropdown.appendChild(option);
    });

    stateDropdown.disabled = false;
    dropdownMessage.textContent = "States loaded for " + country + ".";
  });

  stateDropdown.addEventListener("change", function () {
    const country = countryDropdown.value;
    const state = this.value;

    resetSelect(dynamicCityDropdown, "-- Select city --");
    dynamicCityDropdown.disabled = true;

    if (!country || !state) {
      dropdownMessage.textContent = "Select a state to load its cities.";
      return;
    }

    locationData[country][state].forEach(function (city) {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      dynamicCityDropdown.appendChild(option);
    });

    dynamicCityDropdown.disabled = false;
    dropdownMessage.textContent = "Cities loaded for " + state + ".";
  });

  dynamicCityDropdown.addEventListener("change", function () {
    dropdownMessage.textContent = this.value
      ? "Selected location: " + countryDropdown.value + " → " +
        stateDropdown.value + " → " + this.value
      : "Choose a city.";
  });

});
