
// Get the form elements
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

// Get the toggle buttons
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

// Get the switch links
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// Get the message element
const message = document.getElementById("message");

// FastAPI backend URL
const API_URL = "http://127.0.0.1:8000";


// Function to display Login form
function displayLogin() {

    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    message.textContent = "";
}


// Function to display Sign Up form
function displaySignup() {

    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    message.textContent = "";
}


// Toggle between forms
loginTab.addEventListener("click", displayLogin);

signupTab.addEventListener("click", displaySignup);

showSignup.addEventListener("click", function(event) {

    event.preventDefault();

    displaySignup();

});

showLogin.addEventListener("click", function(event) {

    event.preventDefault();

    displayLogin();

});


// Helper function to display messages
function showMessage(text, color) {

    message.textContent = text;
    message.style.color = color;

}


// Helper function to read backend responses
async function getResponseData(response) {

    const data = await response.json();

    if (!response.ok) {

        if (typeof data.detail === "string") {
            throw new Error(data.detail);
        }

        if (Array.isArray(data.detail)) {
            throw new Error(
                data.detail.map(error => error.msg).join(", ")
            );
        }

        throw new Error("Something went wrong. Please try again.");

    }

    return data;

}


// SIGN UP FORM SUBMISSION
signupForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("signupEmail").value.trim();

    const password = document.getElementById("signupPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;


    // Check if passwords match
    if (password !== confirmPassword) {

        showMessage("Passwords do not match!", "red");

        return;

    }


    // Check password length
    if (password.length < 8) {

        showMessage("Password must be at least 8 characters.", "red");

        return;

    }


    // Send registration data to FastAPI
    try {

        showMessage("Creating your account...", "#2563eb");

        const response = await fetch(`${API_URL}/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: fullName,
                email: email,
                password: password

            })

        });


        const data = await getResponseData(response);


        // Registration successful
        console.log("Registered user:", data);

        signupForm.reset();

        displayLogin();

        document.getElementById("loginEmail").value = email;

        showMessage(
            "Account created successfully! You can now log in.",
            "green"
        );


    } catch (error) {

        showMessage(error.message, "red");

        console.error("Registration error:", error);

    }

});


// LOGIN FORM SUBMISSION
loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();

    const password = document.getElementById("loginPassword").value;


    // Send login details to FastAPI
    try {

        showMessage("Logging you in...", "#2563eb");

        const response = await fetch(`${API_URL}/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                email: email,
                password: password

            })

        });


        const data = await getResponseData(response);


        // Store authentication token
        localStorage.setItem("access_token", data.access_token);

        localStorage.setItem("token_type", data.token_type);


        showMessage(
            "Login successful! Welcome back.",
            "green"
        );

        console.log("Login successful");


        loginForm.reset();


    } catch (error) {

        showMessage(error.message, "red");

        console.error("Login error:", error);

    }

});
