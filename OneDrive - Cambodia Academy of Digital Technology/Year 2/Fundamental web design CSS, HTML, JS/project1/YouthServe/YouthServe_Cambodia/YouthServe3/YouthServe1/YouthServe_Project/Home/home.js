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
