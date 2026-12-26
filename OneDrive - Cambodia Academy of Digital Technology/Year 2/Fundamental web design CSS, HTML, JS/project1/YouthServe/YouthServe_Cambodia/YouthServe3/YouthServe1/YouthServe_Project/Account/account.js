// Shared navigation behavior for this page.
function getUsers() {
    return JSON.parse(localStorage.getItem("youthServeUsers")) || [];
}

function getCurrentUser() {
    const email = localStorage.getItem("youthServeCurrentUser");
    return getUsers().find(function(user) {
        return user.email === email;
    });
}

function updateNavigation() {
    const user = getCurrentUser();

    document.querySelectorAll("[data-guest]").forEach(function(item) {
        item.classList.toggle("hidden", Boolean(user));
    });

    document.querySelectorAll("[data-user]").forEach(function(item) {
        item.classList.toggle("hidden", !user);
    });
}

document.querySelectorAll("[data-logout]").forEach(function(button) {
    button.addEventListener("click", function() {
        localStorage.removeItem("youthServeCurrentUser");
        window.location.href = "../Home/home.html";
    });
});

updateNavigation();

// ACCOUNT PAGE: switch between the login and registration forms.
function showLoginForm() {
    const loginArea = document.getElementById("loginFormArea");
    const registerArea = document.getElementById("registerFormArea");

    if (!loginArea || !registerArea) return;

    loginArea.classList.remove("hidden");
    registerArea.classList.add("hidden");
    document.getElementById("showLogin").classList.add("active");
    document.getElementById("showRegister").classList.remove("active");
}

function showRegisterForm() {
    const loginArea = document.getElementById("loginFormArea");
    const registerArea = document.getElementById("registerFormArea");

    if (!loginArea || !registerArea) return;

    loginArea.classList.add("hidden");
    registerArea.classList.remove("hidden");
    document.getElementById("showLogin").classList.remove("active");
    document.getElementById("showRegister").classList.add("active");
}

const loginTab = document.getElementById("showLogin");
const registerTab = document.getElementById("showRegister");

if (loginTab) loginTab.addEventListener("click", showLoginForm);
if (registerTab) registerTab.addEventListener("click", showRegisterForm);

const goRegister = document.getElementById("goRegister");
const goLogin = document.getElementById("goLogin");

if (goRegister) goRegister.addEventListener("click", showRegisterForm);
if (goLogin) goLogin.addEventListener("click", showLoginForm);

// Open the requested tab when the page has ?mode=register.
const pageMode = new URLSearchParams(window.location.search).get("mode");
if (pageMode === "register") showRegisterForm();

// Save a new account in this browser for the class project demo.
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const user = {
            name: document.getElementById("registerName").value.trim(),
            email: document.getElementById("registerEmail").value.trim().toLowerCase(),
            phone: document.getElementById("registerPhone").value.trim(),
            password: document.getElementById("registerPassword").value
        };

        const users = getUsers();
        const emailExists = users.some(function(savedUser) {
            return savedUser.email === user.email;
        });

        if (emailExists) {
            alert("This email is already registered. Please log in.");
            return;
        }

        users.push(user);
        localStorage.setItem("youthServeUsers", JSON.stringify(users));
        localStorage.setItem("youthServeCurrentUser", user.email);

        alert("Welcome to YouthServe! Your account has been created.");
        window.location.href = "../Profile/profile.html";
    });
}

// Check the saved email and password.
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const foundUser = getUsers().find(function(user) {
            return user.email === email && user.password === password;
        });

        if (foundUser) {
            localStorage.setItem("youthServeCurrentUser", foundUser.email);
            alert("Login successful. Welcome back!");
            window.location.href = "../Profile/profile.html";
        } else {
            alert("Email or password is incorrect. Please try again.");
        }
    });
}
