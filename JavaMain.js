console.log("1111111111");

// basic arrays
let users = [];
const settings = ["WayGo Bus", "User", true]; // [App Name, Default Role, Notifications On]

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



signupForm.addEventListener("submit", function (event) {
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
    let newUser = [firstName, lastName, email, password, settings[1]];
    users.push(newUser);




    console.log("Users array:", users);
    console.log("Settings array:", settings);




    // clear the form and close popup
    signupForm.reset();
    document.getElementById("signupToggle").checked = false;




    Swal.fire({
        title: "Successfully Added!",
        text: "You were added to " + settings[0] + "!",
        icon: "success",
        draggable: true
    });
});








// sssssssssssssssssssssssssssssss          ssssssssssssssss                  ssign in       



const authForm = document.getElementById("authForm");

authForm.addEventListener("submit", function (event) {
    event.preventDefault();



    let loginEmail = document.getElementById("authUser").value;
    let loginPass = document.getElementById("authPass").value;



    let found = false;
    let foundName = "";



    // check if user exists
    for (let i = 0; i < users.length; i++) {
        if (users[i][2] === loginEmail && users[i][3] === loginPass) {
            found = true;
            foundName = users[i][0];
        }
    }



    if (found) {
        authForm.reset();

        const modal = bootstrap.Modal.getInstance(loginModal);
        if (modal) {
            modal.hide();
        }




        Swal.fire({
            title: "Successfully Logged In!",
            text: "Welcome back, " + foundName + "!",
            icon: "success",
            draggable: true
        });


    } else {

        Swal.fire({
            title: "Wrong email or password!",
            icon: "error",
            draggable: true
        });


    }
});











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
