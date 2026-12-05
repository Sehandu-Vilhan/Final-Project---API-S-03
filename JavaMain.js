console.log("1111111111");

// BASIC ARRAYS
let users = [];

const settings = ["WayGo Bus", "User", true];

// API CONNECTION
const API_URL = "https://api.freeprojectapi.com/api/BusBooking";

// Stores the real bus schedules from the API
let allSchedules = [];


// =========================================
// GET ARRAY FROM API RESPONSE
// (the API can send the list in different formats)
// =========================================

function getArrayFromResponse(data) {

    if (Array.isArray(data)) {
        return data;
    }

    if (data && Array.isArray(data.data)) {
        return data.data;
    }

    if (data && Array.isArray(data.result)) {
        return data.result;
    }

    if (data && data.data && Array.isArray(data.data.result)) {
        return data.data.result;
    }

    return [];

}


// =========================================
// GET AVAILABLE BUS SCHEDULES
// =========================================

async function getAvailableRoutes() {

    try {

        const response = await fetch(`${API_URL}/GetAvailableRoutes`);

        if (!response.ok) {
            throw new Error("Schedules request failed: " + response.status);
        }

        const data = await response.json();

        allSchedules = getArrayFromResponse(data);

        console.log("Schedules loaded:", allSchedules);

        // Check the real field names of one schedule
        console.log("First schedule:", allSchedules[0]);

    } catch (error) {

        console.log("SCHEDULES ERROR:", error);

    }

}


// =========================================
// GET BUS LOCATIONS
// =========================================

async function getBusLocations() {

    try {

        const response = await fetch(`${API_URL}/GetBusLocations`);

        if (!response.ok) {
            throw new Error("API request failed: " + response.status);
        }

        const data = await response.json();

        console.log("Locations loaded:", data);

        // Load schedules first so we know which location IDs really have buses
        await getAvailableRoutes();

        // Collect the location IDs used by the real schedules
        const usedIds = [];

        allSchedules.forEach(function (schedule) {

            usedIds.push(String(schedule.fromLocation));
            usedIds.push(String(schedule.toLocation));

        });

        // Keep only the locations that have schedules
        let usableLocations = data.filter(function (location) {

            return usedIds.includes(String(location.locationId));

        });

        // If schedules could not be matched, show all locations
        if (usableLocations.length === 0) {
            usableLocations = data;
        }

        createLocationDropdown(usableLocations);

        return data;

    } catch (error) {

        console.log("API ERROR:", error);

    }

}

getBusLocations();


// =========================================
// SIGNUP AND LOGIN POPUP CONTROLS
// =========================================

// Close signup popup when clicking Sign in
document.querySelector(".signup-signin a").addEventListener("click", function () {

    document.getElementById("signupToggle").checked = false;

});


// Close login modal when clicking Sign up
const signupLink = document.querySelector(".sign-up-link");

const loginModal = document.getElementById("authModal");

signupLink.addEventListener("click", function () {

    const modal = bootstrap.Modal.getInstance(loginModal);

    if (modal) {
        modal.hide();
    }

});


// =========================================
// REGISTER USER
// =========================================

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    let firstName = document.getElementById("Fname").value;
    let lastName = document.getElementById("Lname").value;
    let email = document.getElementById("Email").value;
    let password = document.getElementById("Password").value;
    let confirmPassword = document.getElementById("Cpassword").value;


    // Check passwords
    if (password !== confirmPassword) {

        Swal.fire({
            title: "Passwords do not match!",
            icon: "error",
            draggable: true
        });

        return;

    }


    // Create new user
    let newUser = {

        userId: 0,
        userName: email,
        emailId: email,
        fullName: firstName + " " + lastName,
        role: settings[1],
        createdDate: new Date().toISOString(),
        password: password,
        projectName: "BusBooking"

    };


    try {

        const response = await fetch(`${API_URL}/AddNewUser`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newUser)

        });


        const responseText = await response.text();

        console.log("Registration response:", responseText);

        let data = {};

        if (responseText) {

            try {
                data = JSON.parse(responseText);
            } catch {
                data = { message: responseText };
            }

        }


        if (!response.ok || data.result === false) {
            throw new Error(data.message || "Registration failed");
        }


        signupForm.reset();

        document.getElementById("signupToggle").checked = false;


        Swal.fire({
            title: "Successfully Added!",
            text: "You were added to " + settings[0] + "!",
            icon: "success",
            draggable: true
        });


    } catch (error) {

        console.log("Registration error:", error);

        Swal.fire({
            title: "Registration Failed!",
            text: error.message,
            icon: "error",
            draggable: true
        });

    }

});


// =========================================
// LOGIN USER
// =========================================

const authForm = document.getElementById("authForm");

authForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    let loginEmail = document.getElementById("authUser").value;
    let loginPass = document.getElementById("authPass").value;


    try {

        const response = await fetch(`${API_URL}/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                userName: loginEmail,
                password: loginPass

            })

        });


        const responseText = await response.text();

        console.log("Login response:", responseText);

        let data = {};

        if (responseText) {

            try {
                data = JSON.parse(responseText);
            } catch {
                data = { message: responseText };
            }

        }


        if (!response.ok || data.result === false) {
            throw new Error(data.message || "Wrong email or password!");
        }


        // Save user details
        let loggedUser = data.data;

        if (loggedUser) {
            showUserProfile(loggedUser);
        }


        authForm.reset();


        const modal = bootstrap.Modal.getInstance(loginModal);

        if (modal) {
            modal.hide();
        }


        Swal.fire({
            title: "Successfully Logged In!",
            text: "Welcome back!",
            icon: "success",
            draggable: true
        });


    } catch (error) {

        console.log("Login error:", error);

        Swal.fire({
            title: "Login Failed!",
            text: error.message,
            icon: "error",
            draggable: true
        });

    }

});


// =========================================
// SHOW USER PROFILE
// =========================================

function showUserProfile(user) {

    sessionStorage.setItem("loggedUser", JSON.stringify(user));

    document.getElementById("profileName").textContent =
        user.fullName || user.userName;

    document.getElementById("profileEmail").textContent =
        user.emailId || user.userName;

    document.querySelector(".profile-avatar").textContent =
        (user.fullName || user.userName).charAt(0).toUpperCase();

}


// =========================================
// CREATE LOCATION DROPDOWNS
// =========================================

function createLocationDropdown(locations) {

    function fillDropdown(containerId, radioName, placeholder) {

        const container = document.getElementById(containerId);

        const selectedText = container.querySelector(".selected span");

        const options = container.querySelector(".options");

        selectedText.textContent = placeholder;

        options.innerHTML = "";


        locations.forEach(function (location, index) {

            const inputId = radioName + "-" + index;

            const option = document.createElement("div");

            option.innerHTML = `
                <input
                    type="radio"
                    id="${inputId}"
                    name="${radioName}"
                    value="${location.locationId}"
                >

                <label class="option" for="${inputId}">
                    ${location.locationName}
                </label>
            `;


            options.appendChild(option);

            const radio = option.querySelector("input");

            radio.addEventListener("change", function () {

                selectedText.textContent = location.locationName;

            });

        });

    }


    fillDropdown(
        "fromLocations",
        "fromLocation",
        "Select starting location"
    );

    fillDropdown(
        "toLocations",
        "toLocation",
        "Select destination"
    );

}


// =========================================
// BOOTSTRAP DATE PICKER
// =========================================

$(document).ready(function () {

    // Check whether the datepicker library loaded
    if (typeof $.fn.datepicker !== "function") {

        console.error("Bootstrap Datepicker did not load!");

        return;

    }


    // Initialize calendar
    $("#travelDate").datepicker({

        format: "yyyy-mm-dd",

        autoclose: true,

        todayHighlight: true,

      startDate: new Date(2026, 9, 25),

        orientation: "bottom",

        container: "body"

    });


    // Open calendar when clicking date button
    $("#datepicker1").on("click", function () {

        $("#travelDate").datepicker("show");

    });


    // Display selected date
    $("#travelDate").on("changeDate", function () {

        const selectedDate = $(this).val();

        $("#datepicker1Value").text(selectedDate);

        console.log("Selected travel date:", selectedDate);

    });

});


// =========================================
// CHECK IF A SCHEDULE MATCHES THE SEARCH
// =========================================

function scheduleMatches(schedule, fromId, toId, travelDate) {

    // Take only the date part (yyyy-mm-dd) of the schedule date
    const scheduleDate = String(
        schedule.scheduleDate || schedule.departureTime || ""
    ).substring(0, 10);

    return (
        String(schedule.fromLocation) === String(fromId) &&
        String(schedule.toLocation) === String(toId) &&
        scheduleDate === travelDate
    );

}


// =========================================
// SEARCH AVAILABLE BUSES
// =========================================

// TEMPORARY SAMPLE BUS DATA

const sampleBuses = [

    {
        from: "Colombo Fort",
        to: "Kandy",
        busName: "Express Travel",
        busVehicleNo: "NB-1234",
        departureTime: "08:00 AM",
        arrivalTime: "11:30 AM",
        price: 1500,
        totalSeats: 40
    },

    {
        from: "Colombo Fort",
        to: "Kandy",
        busName: "City Express",
        busVehicleNo: "NC-5678",
        departureTime: "10:00 AM",
        arrivalTime: "01:30 PM",
        price: 1800,
        totalSeats: 35
    },

    {
        from: "Colombo Fort",
        to: "Galle",
        busName: "Southern Express",
        busVehicleNo: "NA-4567",
        departureTime: "09:00 AM",
        arrivalTime: "11:30 AM",
        price: 1200,
        totalSeats: 45
    },

    {
        from: "Makumbura",
        to: "Matara",
        busName: "Highway Express",
        busVehicleNo: "NB-7890",
        departureTime: "07:30 AM",
        arrivalTime: "10:00 AM",
        price: 1600,
        totalSeats: 40
    }

];


// SEARCH BUTTON

const searchButton = document.getElementById("searchBusesBtn");

searchButton.addEventListener("click", function () {

    const fromLocation = document.querySelector(
        'input[name="fromLocation"]:checked'
    );

    const toLocation = document.querySelector(
        'input[name="toLocation"]:checked'
    );

    const travelDate = document.getElementById("travelDate").value;

    const results = document.getElementById("busResults");


    // CHECK INPUTS

    if (!fromLocation || !toLocation || !travelDate) {

        Swal.fire({
            title: "Missing Information",
            text: "Please select From, To and Travel Date.",
            icon: "warning"
        });

        return;

    }


    if (fromLocation.value === toLocation.value) {

        Swal.fire({
            title: "Invalid Locations",
            text: "Starting location and destination cannot be the same.",
            icon: "warning"
        });

        return;

    }


    // GET LOCATION NAMES

    const fromName = fromLocation.nextElementSibling.textContent.trim();

    const toName = toLocation.nextElementSibling.textContent.trim();


    // FIND MATCHING BUSES

    const buses = sampleBuses.filter(function (bus) {

        return bus.from === fromName && bus.to === toName;

    });


    // NO BUSES

    if (buses.length === 0) {

        results.innerHTML = `
            <h3>No buses found</h3>
            <p>Try another route.</p>
        `;

        return;

    }


    // DISPLAY BUSES

    results.innerHTML = "<h2>Available Buses</h2>";

    buses.forEach(function (bus) {

        const card = document.createElement("div");

        card.className = "bus-card";


        const busName = document.createElement("h3");
        busName.textContent = bus.busName;

        const vehicle = document.createElement("p");
        vehicle.textContent = "Vehicle: " + bus.busVehicleNo;

        const departure = document.createElement("p");
        departure.textContent = "Departure: " + bus.departureTime;

        const arrival = document.createElement("p");
        arrival.textContent = "Arrival: " + bus.arrivalTime;

        const price = document.createElement("p");
        price.textContent = "Price: Rs. " + bus.price;

        const seats = document.createElement("p");
        seats.textContent = "Total Seats: " + bus.totalSeats;


        card.appendChild(busName);
        card.appendChild(vehicle);
        card.appendChild(departure);
        card.appendChild(arrival);
        card.appendChild(price);
        card.appendChild(seats);

        results.appendChild(card);

    });

});
