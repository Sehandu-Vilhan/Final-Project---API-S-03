
console.log("1111111111");

// basic arrays
let users = [];
const settings = ["WayGo Bus", "User", true]; // [App Name, Default Role, Notifications On]


// API CONNECTION
const API_URL = "https://api.freeprojectapi.com/api/BusBooking";

async function getBusLocations() {

    try {

        const response = await fetch(`${API_URL}/GetBusLocations`);

        if (!response.ok) {
            throw new Error("API request failed: " + response.status);
        }

        const data = await response.json();

        console.log("Locations loaded:", data);
        createLocationDropdown(data);

        return data;

    } catch (error) {

        console.log("API ERROR:", error);

    }

}

getBusLocations();


// close signup popup when clicking Sign in
document.querySelector(".signup-signin a").addEventListener("click", function () {
    document.getElementById("signupToggle").checked = false;
});

// close login modal when clicking Sign up
const signupLink = document.querySelector(".sign-up-link");
const loginModal = document.getElementById("authModal");

signupLink.addEventListener("click", function () {
    const modal = bootstrap.Modal.getInstance(loginModal);
    if (modal) {
        modal.hide();
    }
});







//   rrrrrrrrrrrrrrrrrrrrrrrrr rrrrrrrrrrrrrrr                           rrrrrrrrrrrrrrrrrrrr   registar     

const signupForm = document.getElementById("signupForm");



signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();



    let firstName = document.getElementById("Fname").value;
    let lastName = document.getElementById("Lname").value;
    let email = document.getElementById("Email").value;
    let password = document.getElementById("Password").value;
    let confirmPassword = document.getElementById("Cpassword").value;




    // check if passwords match
    if (password !== confirmPassword) {
        Swal.fire({
            title: "Passwords do not match!",
            icon: "error",
            draggable: true
        });
        return;
    }




    // save user in array: [firstName, lastName, email, password, role]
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



        // clear the form and close popup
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








// sssssssssssssssssssssssssssssss          ssssssssssssssss                  ssign in       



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
 















  
// dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd  delete all accunt   un commnet   gent with ai





//  const API_URL = "https://api.freeprojectapi.com/api/BusBooking";

// async function deleteTestAccounts() {

//     const testUserIds = [
//         15748,
//         15749,
//         15750,
//         15751,
//         15752,
//         15753,
//         15754
//     ];

//     for (let userId of testUserIds) {

//         try {

//             const response = await fetch(
//                 `${API_URL}/DeleteUserByUserId?userId=${userId}`,
//                 {
//                     method: "DELETE"
//                 }
//             );

//             console.log(
//                 "User ID:",
//                 userId,
//                 "Status:",
//                 response.status
//             );

//         } catch (error) {

//             console.log("Delete error:", error);

//         }
//     }

//     console.log("Deletion requests completed.");
// }

// // RUN DELETION
// deleteTestAccounts();




// aiiiiiiiiiiiiiiiiiiiii      









// Show User Profile
// Show User Profile
function showUserProfile(user) {

    sessionStorage.setItem("loggedUser", JSON.stringify(user));

    document.getElementById("profileName").textContent =
        user.fullName || user.userName;

    document.getElementById("profileEmail").textContent =
        user.emailId || user.userName;

    document.querySelector(".profile-avatar").textContent =
        (user.fullName || user.userName).charAt(0).toUpperCase();
}


console.log("Login response:", responseText);





















// Create location dropdowns
function createLocationDropdown(locations) {

    function fillDropdown(containerId, radioName, placeholder) {

        const container = document.getElementById(containerId);

        const selectedText = container.querySelector(".selected span");
        const options = container.querySelector(".options");

        selectedText.textContent = placeholder;
        options.innerHTML = "";

        locations.forEach(function(location, index) {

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

            radio.addEventListener("change", function() {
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





















// BOOTSTRAP DATE PICKER

$(document).ready(function () {

    $("#travelDate").datepicker({
        format: "yyyy-mm-dd",
        autoclose: true,
        todayHighlight: true,
        startDate: new Date(),
        orientation: "bottom"
    });

    $("#datepicker1").on("click", function () {
        $("#travelDate").datepicker("show");
    });

    $("#travelDate").on("changeDate", function () {

        const selectedDate = $(this).val();

        $("#datepicker1Value").text(selectedDate);

    });

});