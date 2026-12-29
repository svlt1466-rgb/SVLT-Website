
 // ========================================
 // EVENTHUB - EVENT MANAGEMENT
 // ========================================

 // 1. LOAD DATA FROM LOCAL STORAGE
 let events = JSON.parse(localStorage.getItem("events")) || [];
 let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
 let selectedEventId = null;
 let eventReturnTimer = null;

 // 2. SAVE DATA
 function saveEvents() {
     localStorage.setItem("events", JSON.stringify(events));
 }

 function saveBookings() {
     localStorage.setItem("bookings", JSON.stringify(bookings));
 }

 // 3. NAVIGATION
 function showSection(sectionId, button) {
     document.querySelectorAll(".section").forEach(section => {
         section.classList.remove("active");
     });

     const selectedSection = document.getElementById(sectionId);

     if (!selectedSection) {
         console.error("Section not found:", sectionId);
         return;
     }

     selectedSection.classList.add("active");

     document.querySelectorAll(".nav-links button").forEach(btn => {
         btn.classList.remove("active");
     });

     if (button) button.classList.add("active");

     displayAllEvents();

     if (sectionId === "manageBooking") {
         displayAllBookings();
     }
 }

 // 4. OPEN AND CLOSE THE SEPARATE NEW EVENT PAGE
 function openNewEventPage() {
     if (eventReturnTimer) {
         clearTimeout(eventReturnTimer);
         eventReturnTimer = null;
     }

     const eventForm = document.getElementById("eventForm");
     const successMessage = document.getElementById("successMessage");

     if (eventForm) eventForm.reset();

     if (successMessage) {
         successMessage.textContent = "";
         successMessage.style.color = "";
     }

     showSection("newEvent");

     window.scrollTo({
         top: 0,
         behavior: "smooth"
     });
 }

 function closeNewEventPage() {
     if (eventReturnTimer) {
         clearTimeout(eventReturnTimer);
         eventReturnTimer = null;
     }

     const eventForm = document.getElementById("eventForm");
     const successMessage = document.getElementById("successMessage");

     if (eventForm) eventForm.reset();

     if (successMessage) {
         successMessage.textContent = "";
         successMessage.style.color = "";
     }

     showSection("events");

     window.scrollTo({
         top: 0,
         behavior: "smooth"
     });
 }

 // 5. DOM CONTENT LOADED
 document.addEventListener("DOMContentLoaded", function () {

     console.log("EventHub JavaScript loaded successfully!");

     // ========================================
     // CHECK LOGIN SESSION
     // ========================================

     if (sessionStorage.getItem("svltLoggedIn") !== "true") {

         window.location.replace("./event.html");

         return;
     }

     console.log("Login session verified!");

     // ========================================
     // LOGOUT FUNCTIONALITY
     // ========================================

     const logoutBtn = document.getElementById("logoutBtn");

     if (logoutBtn) {

         logoutBtn.addEventListener("click", function (e) {

             e.preventDefault();

             const confirmLogout = confirm(
                 "Are you sure you want to logout?"
             );

             if (!confirmLogout) {
                 return;
             }

             // REMOVE LOGIN SESSION
             sessionStorage.removeItem("svltLoggedIn");
             sessionStorage.removeItem("lastBookingRef");

             console.log("User logged out successfully!");

             // REDIRECT TO LOGIN PAGE
             window.location.replace("./eventlogin.html");

         });

     } else {

         console.error(
             "Logout button not found! Check logoutBtn ID in event.html"
         );

     }

     // ========================================
     // EVENT FORM SUBMISSION
     // ========================================

     const eventForm = document.getElementById("eventForm");

     if (eventForm) {
         eventForm.addEventListener("submit", function (e) {
             e.preventDefault();
             createNewEvent();
         });
     }

     // ========================================
     // EVENT DATE AND TIME
     // ========================================

     const dateTimeInput = document.getElementById("eventDateTime");

     if (dateTimeInput) {
         dateTimeInput.addEventListener("change", function () {

             const selectedValue = this.value;

             this.setAttribute("value", selectedValue);

             console.log("Selected Date & Time:", selectedValue);

         });
     }

     // ========================================
     // BOOKING FORM SUBMISSION
     // ========================================

     const bookingForm = document.getElementById("seatBookingForm");

     if (bookingForm) {
         bookingForm.addEventListener("submit", function (e) {
             e.preventDefault();
             confirmSeatBooking();
         });
     }

     // ========================================
     // BOOKING STATUS FILTER
     // ========================================

     const bookingStatusFilter =
         document.getElementById("bookingStatusFilter");

     if (bookingStatusFilter) {
         bookingStatusFilter.addEventListener("change", function () {
             displayAllBookings();
         });
     }

     // ========================================
     // INITIAL DISPLAY
     // ========================================

     displayAllEvents();
     displayAllBookings();

 });

 // 6. CREATE NEW EVENT
 function createNewEvent() {

     const name = document.getElementById("eventName").value.trim();

     const description =
         document.getElementById("eventDescription").value.trim();

     const city = document.getElementById("city").value.trim();

     const category = document.getElementById("category").value;

     const dateTimeInput =
         document.getElementById("eventDateTime");

     const eventDateTime = dateTimeInput
         ? dateTimeInput.value
         : "";

     const price = Number(document.getElementById("price").value);

     const seats = Number(document.getElementById("seats").value);

     const successMessage =
         document.getElementById("successMessage");

     if (successMessage) {
         successMessage.textContent = "";
         successMessage.style.color = "";
     }

     // REQUIRED FIELD VALIDATION
     if (!name || !description || !city || !category || !eventDateTime) {

         if (successMessage) {
             successMessage.textContent =
                 "Please fill all required fields.";

             successMessage.style.color = "red";

         } else {
             alert("Please fill all required fields.");
         }

         return;
     }

     // DUPLICATE EVENT VALIDATION
     const duplicateEvent = events.find(event =>
         String(event.name).trim().toLowerCase() === name.toLowerCase()
     );

     if (duplicateEvent) {

         if (successMessage) {
             successMessage.textContent =
                 "Event already exists! Please use a different event name.";

             successMessage.style.color = "red";

         } else {
             alert(
                 "Event already exists! Please use a different event name."
             );
         }

         return;
     }

     // PRICE VALIDATION
     if (!Number.isFinite(price) || price < 0) {
         alert("Please enter a valid event price.");
         return;
     }

     // SEATS VALIDATION
     if (!Number.isInteger(seats) || seats < 1) {
         alert("Please enter a valid number of seats.");
         return;
     }

     // CREATE EVENT OBJECT
     const event = {
         id: Date.now(),
         name: name,
         description: description,
         city: city,
         category: category,
         eventDateTime: eventDateTime,
         price: price,
         seats: seats
     };

     // SAVE EVENT
     events.push(event);
     saveEvents();

     // SUCCESS MESSAGE
     if (successMessage) {
         successMessage.textContent =
             "Event created successfully!";

         successMessage.style.color = "green";
     }

     const eventForm = document.getElementById("eventForm");

     if (eventForm) eventForm.reset();

     displayAllEvents();

     console.log("New Event Created:", event);

     // RETURN TO EVENTS PAGE AFTER 15 SECONDS
     if (eventReturnTimer) clearTimeout(eventReturnTimer);

     eventReturnTimer = setTimeout(function () {

         if (successMessage) {
             successMessage.textContent = "";
         }

         showSection("events");

         window.scrollTo({
             top: 0,
             behavior: "smooth"
         });

         eventReturnTimer = null;

     }, 15000);
 }

 // 7. GET BOOKED SEATS
 function getBookedSeats(eventId) {

     return bookings
         .filter(booking =>
             booking.eventId === eventId &&
             booking.status !== "cancelled"
         )
         .reduce((total, booking) =>
             total + Number(booking.seats), 0);
 }

 // 8. GET AVAILABLE SEATS
 function getAvailableSeats(event) {
     return Number(event.seats) - getBookedSeats(event.id);
 }

 // 9. DISPLAY EVENT CARDS
 function displayEventCards(containerId) {

     const container = document.getElementById(containerId);

     if (!container) return;

     container.innerHTML = "";

     if (events.length === 0) {

         const empty = document.createElement("p");

         empty.className = "empty";

         empty.textContent = "No events available yet.";

         container.appendChild(empty);

         return;
     }

     events.forEach(function (event) {

         const card = document.createElement("div");

         card.className = "event-card";

         const title = document.createElement("h3");

         title.textContent = event.name;

         const description = document.createElement("p");

         description.className = "event-description";

         description.textContent =
             "Description: " + event.description;

         const location = document.createElement("p");

         location.textContent =
             "Location: " + event.city;

         const eventDateTime = document.createElement("p");

         eventDateTime.textContent =
             "Event Date & Time: " +
             (event.eventDateTime
                 ? new Date(event.eventDateTime).toLocaleString()
                 : "Not specified");

         const price = document.createElement("p");

         price.textContent =
             "Price: ₹" + Number(event.price).toFixed(2);

         const availableSeats = getAvailableSeats(event);

         const seats = document.createElement("p");

         seats.textContent =
             "Available Seats: " + availableSeats;

         card.append(
             title,
             description,
             location,
             eventDateTime,
             price,
             seats
         );

         // BOOK SEAT BUTTON
         if (containerId === "homeEventList") {

             const bookButton = document.createElement("button");

             bookButton.className = "book-btn";

             bookButton.textContent =
                 availableSeats > 0 ? "Book Seat" : "Sold Out";

             bookButton.disabled = availableSeats <= 0;

             bookButton.addEventListener("click", function () {
                 bookSeat(event.id);
             });

             card.appendChild(bookButton);
         }

         // DELETE EVENT BUTTON
         if (
             containerId === "createdEventList" ||
             containerId === "eventList"
         ) {

             const deleteButton = document.createElement("button");

             deleteButton.className = "delete-btn";

             deleteButton.textContent = "Delete Event";

             deleteButton.addEventListener("click", function () {
                 deleteEvent(event.id);
             });

             card.appendChild(deleteButton);
         }

         container.appendChild(card);

     });
 }

 // 10. DISPLAY ALL EVENTS
 function displayAllEvents() {

     displayEventCards("homeEventList");

     displayEventCards("createdEventList");

     displayEventCards("eventList");
 }

 // 11. OPEN BOOKING PAGE
 function bookSeat(eventId) {

     selectedEventId = eventId;

     const selectedEvent = events.find(event =>
         event.id === eventId
     );

     if (!selectedEvent) {
         alert("Event not found!");
         return;
     }

     const availableSeats = getAvailableSeats(selectedEvent);

     if (availableSeats <= 0) {
         alert("Sorry! All seats are booked.");
         return;
     }

     const bookingEventName =
         document.getElementById("bookingEventName");

     if (bookingEventName) {
         bookingEventName.textContent = selectedEvent.name;
     }

     const bookingForm =
         document.getElementById("seatBookingForm");

     if (bookingForm) bookingForm.reset();

     const seatInput =
         document.getElementById("numberOfSeats");

     if (seatInput) seatInput.max = availableSeats;

     const bookingMessage =
         document.getElementById("bookingMessage");

     if (bookingMessage) {
         bookingMessage.innerHTML = "";
     }

     const viewBookingContainer =
         document.getElementById("viewBookingContainer");

     if (viewBookingContainer) {
         viewBookingContainer.style.display = "none";
     }

     showSection("booking");
 }

 // 12. CONFIRM SEAT BOOKING
 function confirmSeatBooking() {

     const selectedEvent = events.find(event =>
         event.id === selectedEventId
     );

     if (!selectedEvent) {
         alert("Please select an event from Home page.");
         return;
     }

     // GET CUSTOMER DETAILS
     const name =
         document.getElementById("customerName").value.trim();

     const phone =
         document.getElementById("customerPhone").value.trim();

     const email =
         document.getElementById("customerEmail").value.trim();

     const seats =
         Number(document.getElementById("numberOfSeats").value);

     // VALIDATE CUSTOMER DETAILS
     if (!name || !phone || !email) {
         alert("Please fill all customer details.");
         return;
     }

     if (!/^[0-9]{10}$/.test(phone)) {
         alert("Please enter a valid 10-digit phone number.");
         return;
     }

     if (!Number.isInteger(seats) || seats < 1) {
         alert("Please enter a valid number of seats.");
         return;
     }

     // CHECK AVAILABLE SEATS AGAIN
     const availableSeats = getAvailableSeats(selectedEvent);

     if (seats > availableSeats) {
         alert("Only " + availableSeats + " seats are available.");
         return;
     }

     // GENERATE BOOKING REFERENCE
     const bookingRef =
         "EVT-" +
         Date.now().toString(36).toUpperCase() +
         "-" +
         Math.random().toString(36).substring(2, 7).toUpperCase();

     // CALCULATE TOTAL AMOUNT
     const totalAmount = Number(selectedEvent.price) * seats;

     // CREATE BOOKING
     const booking = {
         bookingRef: bookingRef,
         eventId: selectedEvent.id,
         eventName: selectedEvent.name,
         name: name,
         phone: phone,
         email: email,
         seats: seats,
         total: totalAmount,
         status: "confirmed",
         bookingDate: new Date().toLocaleString()
     };

     // SAVE BOOKING
     bookings.push(booking);

     saveBookings();

     sessionStorage.setItem("lastBookingRef", bookingRef);

     // DISPLAY CONFIRMATION
     const bookingMessage =
         document.getElementById("bookingMessage");

     if (bookingMessage) {

         bookingMessage.innerHTML = "";

         const confirmation =
             document.createElement("div");

         confirmation.className = "booking-confirmation";

         const heading = document.createElement("h2");

         heading.textContent = "Booking Confirmed!";

         const success = document.createElement("p");

         success.textContent =
             "Your event booking was successful!";

         const reference = document.createElement("p");

         reference.textContent =
             "Booking Reference: " + bookingRef;

         const eventName = document.createElement("p");

         eventName.textContent =
             "Event: " + selectedEvent.name;

         const customerName = document.createElement("p");

         customerName.textContent =
             "Name: " + name;

         const bookedSeats = document.createElement("p");

         bookedSeats.textContent =
             "Seats Booked: " + seats;

         const total = document.createElement("p");

         total.textContent =
             "Total Amount: ₹" + totalAmount.toFixed(2);

         const remainingSeats = document.createElement("p");

         remainingSeats.textContent =
             "Remaining Seats: " +
             getAvailableSeats(selectedEvent);

         const thankYou = document.createElement("p");

         thankYou.textContent =
             "Thank you for booking with EventHub!";

         confirmation.append(
             heading,
             success,
             reference,
             eventName,
             customerName,
             bookedSeats,
             total,
             remainingSeats,
             thankYou
         );

         bookingMessage.appendChild(confirmation);
     }

     // RESET BOOKING FORM
     const bookingForm =
         document.getElementById("seatBookingForm");

     if (bookingForm) bookingForm.reset();

     // SHOW VIEW BOOKING BUTTON
     const viewBookingContainer =
         document.getElementById("viewBookingContainer");

     if (viewBookingContainer) {
         viewBookingContainer.style.display = "block";
     }

     // REFRESH PAGES
     displayAllEvents();

     displayAllBookings();

     console.log("Booking Successful:", booking);
 }

 // 13. DISPLAY ALL BOOKINGS IN TABLE
 function displayAllBookings(highlightRef = null) {

     const tableBody =
         document.getElementById("bookingTableBody");

     const totalCount =
         document.getElementById("totalBookingCount");

     const bookingList =
         document.getElementById("bookingList");

     // SUPPORT OLDER BOOKING-LIST CONTAINER
     if (!tableBody) {

         if (bookingList) {
             displayBookingCards(highlightRef);
         }

         return;
     }

     tableBody.innerHTML = "";

     // UPDATE TOTAL BOOKING COUNT
     if (totalCount) {
         totalCount.textContent =
             bookings.length + " total bookings";
     }

     // GET SELECTED FILTER
     const filterElement =
         document.getElementById("bookingStatusFilter");

     const filter = filterElement
         ? filterElement.value
         : "all";

     // FILTER BOOKINGS
     const filteredBookings = bookings.filter(booking => {

         if (filter === "all") return true;

         return (booking.status || "confirmed") === filter;

     });

     if (filteredBookings.length === 0) {

         const row = document.createElement("tr");

         const cell = document.createElement("td");

         cell.colSpan = 8;

         cell.className = "empty-table";

         cell.textContent = "No bookings available yet.";

         row.appendChild(cell);

         tableBody.appendChild(row);

         return;
     }

     filteredBookings.forEach(function (booking) {

         const row = document.createElement("tr");

         if (booking.bookingRef === highlightRef) {
             row.classList.add("highlight-booking");
         }

         // BOOKING REFERENCE
         const refCell = document.createElement("td");

         refCell.textContent = booking.bookingRef;

         // CUSTOMER
         const customerCell = document.createElement("td");

         customerCell.textContent = booking.name;

         // EVENT
         const eventCell = document.createElement("td");

         eventCell.textContent = booking.eventName;

         // QUANTITY
         const quantityCell = document.createElement("td");

         quantityCell.textContent = booking.seats;

         // TOTAL
         const totalCell = document.createElement("td");

         const totalAmount =
             booking.total !== undefined
                 ? Number(booking.total)
                 : Number(booking.seats) *
                   Number(
                       events.find(e => e.id === booking.eventId)?.price || 0
                   );

         totalCell.textContent =
             "₹" + totalAmount.toFixed(2);

         // STATUS
         const statusCell = document.createElement("td");

         const status = booking.status || "confirmed";

         const statusBadge = document.createElement("span");

         statusBadge.className =
             "booking-status " + status;

         statusBadge.textContent =
             status.charAt(0).toUpperCase() + status.slice(1);

         statusCell.appendChild(statusBadge);

         // BOOKING DATE
         const dateCell = document.createElement("td");

         dateCell.textContent = booking.bookingDate || "";

         // ACTIONS
         const actionsCell = document.createElement("td");

         if (status === "confirmed") {

             const cancelButton =
                 document.createElement("button");

             cancelButton.className = "delete-btn";

             cancelButton.textContent = "Cancel";

             cancelButton.addEventListener("click", function () {
                 cancelBooking(booking.bookingRef);
             });

             actionsCell.appendChild(cancelButton);

         } else {

             actionsCell.textContent = "No Actions";

         }

         row.append(
             refCell,
             customerCell,
             eventCell,
             quantityCell,
             totalCell,
             statusCell,
             dateCell,
             actionsCell
         );

         tableBody.appendChild(row);

     });
 }

 // 14. OPTIONAL BOOKING CARD DISPLAY
 function displayBookingCards(highlightRef = null) {

     const bookingList =
         document.getElementById("bookingList");

     if (!bookingList) return;

     bookingList.innerHTML = "";

     if (bookings.length === 0) {

         bookingList.textContent =
             "No bookings available yet.";

         return;
     }

     bookings.forEach(function (booking) {

         const card = document.createElement("div");

         card.className = "booking-card";

         if (booking.bookingRef === highlightRef) {
             card.classList.add("highlight-booking");
         }

         const details = [
             "Booking Reference: " + booking.bookingRef,
             "Customer Name: " + booking.name,
             "Phone: " + booking.phone,
             "Email: " + booking.email,
             "Event: " + booking.eventName,
             "Seats: " + booking.seats,
             "Status: " + (booking.status || "confirmed"),
             "Booking Date: " + booking.bookingDate
         ];

         const heading = document.createElement("h3");

         heading.textContent = booking.eventName;

         card.appendChild(heading);

         details.forEach(detail => {

             const paragraph = document.createElement("p");

             paragraph.textContent = detail;

             card.appendChild(paragraph);

         });

         bookingList.appendChild(card);

     });
 }

 // 15. VIEW MY LATEST BOOKING
 function viewMyBooking() {

     const bookingRef =
         sessionStorage.getItem("lastBookingRef");

     if (!bookingRef) {
         alert("No recent booking found!");
         return;
     }

     const foundBooking = bookings.find(b =>
         b.bookingRef === bookingRef
     );

     if (!foundBooking) {
         alert("Booking not found!");
         return;
     }

     showSection("manageBooking");

     displayAllBookings(bookingRef);

     setTimeout(function () {

         const bookingRow =
             document.querySelector(".highlight-booking");

         if (bookingRow) {

             bookingRow.scrollIntoView({
                 behavior: "smooth",
                 block: "center"
             });

         }

     }, 100);
 }

 // 16. VALIDATE BOOKING REFERENCE
 function validateBookingReference() {

     const searchInput =
         document.getElementById("searchBookingRef");

     const validationMessage =
         document.getElementById("validationMessage");

     if (!searchInput || !validationMessage) return;

     const enteredRef =
         searchInput.value.trim().toUpperCase();

     validationMessage.textContent = "";

     if (!enteredRef) {

         validationMessage.textContent =
             "Please enter a booking reference.";

         validationMessage.style.color = "red";

         return;
     }

     const foundBooking = bookings.find(function (booking) {

         return booking.bookingRef.toUpperCase() === enteredRef;

     });

     if (foundBooking) {

         validationMessage.textContent =
             "Valid Booking Reference! " +
             "Customer: " + foundBooking.name +
             " | Event: " + foundBooking.eventName +
             " | Seats: " + foundBooking.seats +
             " | Status: " + (foundBooking.status || "confirmed");

         validationMessage.style.color = "green";

         displayAllBookings(foundBooking.bookingRef);

     } else {

         validationMessage.textContent =
             "Invalid Booking Reference! No booking found.";

         validationMessage.style.color = "red";

     }
 }

 // 17. CANCEL BOOKING
 function cancelBooking(bookingRef) {

     const confirmCancel = confirm(
         "Are you sure you want to cancel this booking?"
     );

     if (!confirmCancel) return;

     const booking = bookings.find(b =>
         b.bookingRef === bookingRef
     );

     if (!booking) {
         alert("Booking not found!");
         return;
     }

     if (booking.status === "cancelled") {
         alert("This booking is already cancelled.");
         return;
     }

     // UPDATE STATUS
     booking.status = "cancelled";

     saveBookings();

     // REFRESH DATA
     displayAllBookings();

     displayAllEvents();

     alert(
         "Booking cancelled successfully! Seats are now available."
     );

     console.log("Booking Cancelled:", booking);
 }

 // 18. DELETE EVENT
 function deleteEvent(id) {

     const relatedBookings = bookings.filter(booking =>
         booking.eventId === id &&
         booking.status !== "cancelled"
     );

     if (relatedBookings.length > 0) {

         alert(
             "This event has active bookings. " +
             "Cancel the bookings before deleting the event."
         );

         return;
     }

     const confirmDelete = confirm(
         "Are you sure you want to delete this event?"
     );

     if (!confirmDelete) return;

     events = events.filter(event => event.id !== id);

     saveEvents();

     displayAllEvents();

     console.log("Event deleted successfully!");
 }

 // ==========================================
 // 19. MANAGE EVENTS - TABLE DISPLAY
 // ==========================================

 function displayManageEvents() {

     const tableBody =
         document.getElementById("manageEventTableBody");

     if (!tableBody) return;

     const searchInput =
         document.getElementById("manageEventSearch");

     const search = searchInput
         ? searchInput.value.trim().toLowerCase()
         : "";

     tableBody.innerHTML = "";

     const total = document.getElementById("manageEventTotal");

     if (total) {
         total.textContent = events.length + " total";
     }

     const filteredEvents = events.filter(event => {

         return (
             String(event.name || "").toLowerCase().includes(search) ||
             String(event.category || "General").toLowerCase().includes(search) ||
             String(event.city || "").toLowerCase().includes(search)
         );

     });

     if (filteredEvents.length === 0) {

         const row = document.createElement("tr");

         const cell = document.createElement("td");

         cell.colSpan = 7;

         cell.className = "empty-table";

         cell.textContent = search
             ? "No matching events found."
             : "No events created yet.";

         row.appendChild(cell);

         tableBody.appendChild(row);

         return;
     }

     filteredEvents.forEach(event => {

         const row = document.createElement("tr");

         // TITLE
         const titleCell = document.createElement("td");

         titleCell.textContent = event.name;

         row.appendChild(titleCell);

         // CATEGORY
         const categoryCell = document.createElement("td");

         const categoryBadge = document.createElement("span");

         categoryBadge.className = "manage-category";

         categoryBadge.textContent = event.category || "General";

         categoryCell.appendChild(categoryBadge);

         row.appendChild(categoryCell);

         // CITY
         const cityCell = document.createElement("td");

         cityCell.textContent = event.city;

         row.appendChild(cityCell);

         // DATE
         const dateCell = document.createElement("td");

         dateCell.textContent = event.eventDateTime
             ? new Date(event.eventDateTime).toLocaleString()
             : "Not specified";

         row.appendChild(dateCell);

         // PRICE
         const priceCell = document.createElement("td");

         priceCell.textContent =
             "₹" + Number(event.price).toLocaleString("en-IN");

         row.appendChild(priceCell);

         // SEATS
         const booked = getBookedSeats(event.id);

         const totalSeats = Number(event.seats);

         const seatsCell = document.createElement("td");

         seatsCell.className = "manage-seats";

         seatsCell.textContent = booked + "/" + totalSeats;

         row.appendChild(seatsCell);

         // ACTIONS
         const actionsCell = document.createElement("td");

         const editButton = document.createElement("button");

         editButton.className = "manage-edit-btn";

         editButton.textContent = "Edit";

         editButton.onclick = function () {
             editManageEvent(event.id);
         };

         const deleteButton = document.createElement("button");

         deleteButton.className = "manage-delete-btn";

         deleteButton.textContent = "Delete";

         deleteButton.onclick = function () {
             deleteEvent(event.id);
         };

         actionsCell.append(editButton, deleteButton);

         row.appendChild(actionsCell);

         tableBody.appendChild(row);

     });

 }

 // ==========================================
 // 20. SEARCH EVENTS
 // ==========================================

 function filterManageEvents() {
     displayManageEvents();
 }

 // ==========================================
 // 21. EDIT EVENT
 // ==========================================

 function editManageEvent(id) {

     const event = events.find(e => e.id === id);

     if (!event) {
         alert("Event not found!");
         return;
     }

     document.getElementById("editEventId").value = event.id;

     document.getElementById("editEventName").value = event.name || "";

     document.getElementById("editEventDescription").value =
         event.description || "";

     document.getElementById("editEventCategory").value =
         event.category || "General";

     document.getElementById("editEventDateTime").value =
         event.eventDateTime || "";

     document.getElementById("editEventCity").value =
         event.city || "";

     document.getElementById("editEventPrice").value =
         event.price || 0;

     document.getElementById("editEventSeats").value =
         event.seats || 1;

     document.getElementById("editEventModal").style.display = "flex";
 }

 // ==========================================
 // 22. SAVE EVENT CHANGES
 // ==========================================

 function saveEventChanges() {

     const id = Number(
         document.getElementById("editEventId").value
     );

     const event = events.find(e => e.id === id);

     if (!event) {
         alert("Event not found!");
         return;
     }

     const name =
         document.getElementById("editEventName").value.trim();

     const description =
         document.getElementById("editEventDescription").value.trim();

     const category =
         document.getElementById("editEventCategory").value.trim();

     const dateTime =
         document.getElementById("editEventDateTime").value;

     const city =
         document.getElementById("editEventCity").value.trim();

     const price =
         Number(document.getElementById("editEventPrice").value);

     const seats =
         Number(document.getElementById("editEventSeats").value);

     // REQUIRED FIELD VALIDATION
     if (!name || !description || !dateTime || !city) {
         alert("Please fill all required fields.");
         return;
     }

     // PRICE VALIDATION
     if (!Number.isFinite(price) || price < 0) {
         alert("Enter a valid price.");
         return;
     }

     // SEATS VALIDATION
     if (!Number.isInteger(seats) || seats < 1) {
         alert("Enter a valid seat count.");
         return;
     }

     const booked = getBookedSeats(id);

     if (seats < booked) {
         alert("Total seats cannot be less than booked seats.");
         return;
     }

     // UPDATE EVENT
     event.name = name;

     event.description = description;

     event.category = category || "General";

     event.eventDateTime = dateTime;

     event.city = city;

     event.price = price;

     event.seats = seats;

     saveEvents();

     closeEditEventModal();

     displayAllEvents();

     displayManageEvents();

     alert("Event updated successfully!");
 }

 // ==========================================
 // 23. CLOSE EDIT POPUP
 // ==========================================

 function closeEditEventModal() {

     document.getElementById("editEventModal").style.display = "none";

 }

 // ==========================================
 // 24. REFRESH MANAGE EVENTS
 // ==========================================

 // Refresh the table whenever existing event lists update.
 const originalDisplayAllEvents = displayAllEvents;

 displayAllEvents = function () {

     originalDisplayAllEvents();

     displayManageEvents();

 };
