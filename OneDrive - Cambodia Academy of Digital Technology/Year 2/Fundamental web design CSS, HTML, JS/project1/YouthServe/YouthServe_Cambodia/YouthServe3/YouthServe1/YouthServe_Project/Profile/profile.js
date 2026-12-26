// PROFILE PAGE - beginner-friendly JavaScript

// Get all registered users from the browser.
function getUsers() {
    return JSON.parse(localStorage.getItem("youthServeUsers")) || [];
}

// Find the user who is currently logged in.
function getCurrentUser() {
    const email = localStorage.getItem("youthServeCurrentUser");

    return getUsers().find(function(user) {
        return user.email === email;
    });
}

// Get all applications saved in the browser.
function getApplications() {
    return JSON.parse(localStorage.getItem("youthServeApplications")) || [];
}

// Show text safely on the page.
function safeText(value) {
    const element = document.createElement("span");
    element.textContent = value || "";
    return element.innerHTML;
}

// Show the user's name, email and phone number.
function showProfile(user) {
    document.getElementById("welcomeName").textContent = user.name.split(" ")[0];
    document.getElementById("profileName").textContent = user.name;

    // Create initials from the user's name.
    const initials = user.name
        .split(" ")
        .map(function(part) {
            return part[0];
        })
        .join("")
        .slice(0, 2)
        .toUpperCase();

    document.getElementById("profileInitials").textContent = initials;

    // Display personal information.
    document.getElementById("profileInformation").innerHTML =
        "<div class='profile-info-row'><strong>Full name</strong>" +
        safeText(user.name) + "</div>" +
        "<div class='profile-info-row'><strong>Email address</strong>" +
        safeText(user.email) + "</div>" +
        "<div class='profile-info-row'><strong>Phone number</strong>" +
        safeText(user.phone) + "</div>";
}

// Show application cards and update the statistics.
function showApplications(user) {
    const allApplications = getApplications();

    // Only show applications belonging to the logged-in user.
    const myApplications = allApplications.filter(function(application) {
        return application.email.toLowerCase() === user.email.toLowerCase();
    });

    const total = myApplications.length;

    // Count applications by status.
    const accepted = myApplications.filter(function(application) {
        return (application.status || "Pending").toLowerCase() === "accepted";
    }).length;

    const pending = myApplications.filter(function(application) {
        return (application.status || "Pending").toLowerCase() === "pending";
    }).length;

    document.getElementById("totalApplications").textContent = total;
    document.getElementById("pendingApplications").textContent = pending;
    document.getElementById("acceptedApplications").textContent = accepted;

    const applicationList = document.getElementById("applicationList");
    applicationList.innerHTML = "";

    // Show a friendly message if the user has no applications.
    if (total === 0) {
        applicationList.innerHTML =
            "<div class='empty-applications'>" +
                "<div class='empty-icon'>♡</div>" +
                "<h3>Your volunteer story starts here!</h3>" +
                "<p>You haven't applied for an opportunity yet. Explore the opportunities and find something meaningful to join.</p>" +
                "<a class='button button-green' href='../Explore_Opportunities/explore.html'>Explore opportunities →</a>" +
            "</div>";
        return;
    }

    // Create one card for each application.
    myApplications.forEach(function(application) {
        const status = application.status || "Pending";
        const statusClass = status.toLowerCase();

        const card = document.createElement("div");
        card.className = "application-item";

        const details = document.createElement("div");
        details.innerHTML =
            "<strong>" + safeText(application.opportunity) + "</strong>" +
            "<p>CV selected: " + safeText(application.cvName || "Not provided") + "</p>" +
            "<p>Applied on: " + safeText(application.date || "Date not available") + "</p>";

        const badge = document.createElement("span");
        badge.className = "application-status " + statusClass;
        badge.textContent = "● " + status;

        card.appendChild(details);
        card.appendChild(badge);
        applicationList.appendChild(card);
    });
}

// Open the edit profile popup.
const editProfileButton = document.getElementById("editProfileButton");
const editProfileModal = document.getElementById("editProfileModal");
const closeEditModal = document.getElementById("closeEditModal");

if (editProfileButton) {
    editProfileButton.addEventListener("click", function() {
        const user = getCurrentUser();

        document.getElementById("editName").value = user.name;
        document.getElementById("editEmail").value = user.email;
        document.getElementById("editPhone").value = user.phone;

        editProfileModal.classList.remove("hidden");
    });
}

// Close the edit popup.
if (closeEditModal) {
    closeEditModal.addEventListener("click", function() {
        editProfileModal.classList.add("hidden");
    });
}

// Close popup when clicking outside the form.
if (editProfileModal) {
    editProfileModal.addEventListener("click", function(event) {
        if (event.target === editProfileModal) {
            editProfileModal.classList.add("hidden");
        }
    });
}

// Save the updated profile information.
const editProfileForm = document.getElementById("editProfileForm");

if (editProfileForm) {
    editProfileForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const oldUser = getCurrentUser();

        const updatedUser = {
            name: document.getElementById("editName").value.trim(),
            email: document.getElementById("editEmail").value.trim().toLowerCase(),
            phone: document.getElementById("editPhone").value.trim(),
            password: oldUser.password
        };

        const users = getUsers();

        // Check whether another account already uses this email.
        const emailUsed = users.some(function(user) {
            return user.email.toLowerCase() === updatedUser.email &&
                   user.email.toLowerCase() !== oldUser.email.toLowerCase();
        });

        if (emailUsed) {
            alert("This email address is already used by another account.");
            return;
        }

        // Replace the old account information with the new information.
        const userIndex = users.findIndex(function(user) {
            return user.email.toLowerCase() === oldUser.email.toLowerCase();
        });

        users[userIndex] = updatedUser;
        localStorage.setItem("youthServeUsers", JSON.stringify(users));
        localStorage.setItem("youthServeCurrentUser", updatedUser.email);

        // Update the email on the user's previous applications too.
        const applications = getApplications();

        applications.forEach(function(application) {
            if (application.email.toLowerCase() === oldUser.email.toLowerCase()) {
                application.email = updatedUser.email;
            }
        });

        localStorage.setItem("youthServeApplications", JSON.stringify(applications));

        showProfile(updatedUser);
        showApplications(updatedUser);
        editProfileModal.classList.add("hidden");

        alert("Your profile has been updated!");
    });
}

// Log out of the website.
document.querySelectorAll("[data-logout]").forEach(function(button) {
    button.addEventListener("click", function() {
        localStorage.removeItem("youthServeCurrentUser");
        window.location.href = "../Home/home.html";
    });
});

// Start the profile page.
const currentUser = getCurrentUser();

if (!currentUser) {
    // If nobody is logged in, go to the login page.
    window.location.href = "../Account/account.html?mode=login";
} else {
    showProfile(currentUser);
    showApplications(currentUser);
}
