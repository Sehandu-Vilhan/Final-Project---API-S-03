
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
            throw new Error("API request failed");
        }

        const data = await response.json();

        console.log("Locations loaded:", data);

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

        const data = await response.json();

        console.log("Registration response:", data);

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

        const data = await response.json();

        console.log("Login response:", data);

        if (!response.ok || data.result === false) {
            throw new Error(data.message || "Wrong email or password!");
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
            title: "Wrong email or password!",
            text: error.message,
            icon: "error",
            draggable: true
        });


    }
});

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
            throw new Error("API request failed");
        }

        const data = await response.json();

        console.log("Locations loaded:", data);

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

        const data = await response.json();

        console.log("Registration response:", data);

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

        const data = await response.json();

        console.log("Login response:", data);

        if (!response.ok || data.result === false) {
            throw new Error(data.message || "Wrong email or password!");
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
            title: "Wrong email or password!",
            text: error.message,
            icon: "error",
            draggable: true
        });


    }
});
