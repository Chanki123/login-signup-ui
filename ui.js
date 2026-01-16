// Get form elements
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");
const formTitle = document.getElementById("formTitle");

// Show Signup form
function showSignup() {
    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
    formTitle.textContent = "Sign Up";
    message.textContent = "";
}

// Show Login form
function showLogin() {
    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    formTitle.textContent = "Login";
    message.textContent = "";
}

// Login validation
loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = loginEmail.value.trim();
    const password = loginPassword.value.trim();

    if (!email || !password) {
        message.textContent = "All fields are required!";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Login successful!";
});

// Signup validation
signupForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = signupName.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value.trim();

    if (!name || !email || !password) {
        message.textContent = "All fields are required!";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Signup successful! You can login now.";
});
