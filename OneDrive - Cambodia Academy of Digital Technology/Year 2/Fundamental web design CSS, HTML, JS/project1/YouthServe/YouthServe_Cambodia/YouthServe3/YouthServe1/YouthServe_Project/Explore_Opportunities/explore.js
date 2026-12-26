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

// Sample volunteer opportunities shown on the Explore page.
const opportunities = [
    {
        title: "Community Beach Cleanup",
        organization: "Green Cambodia",
        category: "Environment",
        location: "Kep, Cambodia",
        duration: "1 day",
        deadline: "May 28",
        description: "Join young changemakers restoring Kep's beautiful beaches and keeping the coastline clean."
    },
    {
        title: "English Teaching Volunteer",
        organization: "Education for All",
        category: "Education",
        location: "Phnom Penh",
        duration: "8 weeks",
        deadline: "June 04",
        description: "Support after-school English lessons for students aged 10–14 alongside local educators."
    },
    {
        title: "Animal Shelter Assistant",
        organization: "Paw Rescue",
        category: "Animal Welfare",
        location: "Siem Reap",
        duration: "4 weeks",
        deadline: "June 12",
        description: "Help care for rescued animals, support daily shelter activities, and create adoption content."
    },
    {
        title: "Youth Event Volunteer",
        organization: "Youth Connect",
        category: "Events & Culture",
        location: "Remote & Phnom Penh",
        duration: "2 weeks",
        deadline: "June 18",
        description: "Help deliver a youth leadership forum through teamwork, coordination, and creativity."
    }
];

// Search opportunities by title, category, organization, or location.
const searchInput = document.getElementById("opportunitySearch");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        const searchText = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll("#opportunityGrid .opportunity-card");
        let visibleCount = 0;

        cards.forEach(function(card) {
            const cardText = card.getAttribute("data-search") || "";
            const showCard = cardText.includes(searchText);
            card.classList.toggle("hidden", !showCard);
            if (showCard) visibleCount++;
        });

        const noResults = document.getElementById("noResults");
        if (noResults) noResults.classList.toggle("hidden", visibleCount !== 0);
    });
}

// Open the selected opportunity and its application form.
const opportunityModal = document.getElementById("opportunityModal");

document.querySelectorAll(".apply-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const selected = opportunities[Number(button.getAttribute("data-index"))];

        document.getElementById("opportunityDetails").innerHTML =
            "<p class='eyebrow'>" + selected.category + "</p>" +
            "<h2>" + selected.title + "</h2>" +
            "<p class='muted'><strong>Organization:</strong> " + selected.organization + "</p>" +
            "<p class='muted'>" + selected.description + "</p>" +
            "<p class='muted'><strong>Location:</strong> " + selected.location + "</p>" +
            "<p class='muted'><strong>Duration:</strong> " + selected.duration +
            " · <strong>Deadline:</strong> " + selected.deadline + "</p>";

        document.getElementById("applicationOpportunity").value = selected.title;

        const user = getCurrentUser();
        document.getElementById("applicantName").value = user ? user.name : "";
        document.getElementById("applicantEmail").value = user ? user.email : "";

        opportunityModal.classList.remove("hidden");
    });
});

// Close the application popup.
const closeOpportunity = document.getElementById("closeOpportunity");

if (closeOpportunity) {
    closeOpportunity.addEventListener("click", function() {
        opportunityModal.classList.add("hidden");
    });
}

if (opportunityModal) {
    opportunityModal.addEventListener("click", function(event) {
        if (event.target === opportunityModal) {
            opportunityModal.classList.add("hidden");
        }
    });
}

// Save the application details for this browser demo.
const applicationForm = document.getElementById("applicationForm");

if (applicationForm) {
    applicationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const user = getCurrentUser();

        if (!user) {
            alert("Please log in or create an account before applying.");
            window.location.href = "../Account/account.html?mode=login";
            return;
        }

        const cvFile = document.getElementById("applicantCV").files[0];

        if (!cvFile) {
            alert("Please choose your CV file.");
            return;
        }

        const allowedTypes = [".pdf", ".doc", ".docx"];
        const fileName = cvFile.name.toLowerCase();
        const validFile = allowedTypes.some(function(extension) {
            return fileName.endsWith(extension);
        });

        if (!validFile) {
            alert("Please choose a PDF, DOC, or DOCX file.");
            return;
        }

        const application = {
            name: document.getElementById("applicantName").value,
            email: document.getElementById("applicantEmail").value,
            reason: document.getElementById("applicantReason").value,
            opportunity: document.getElementById("applicationOpportunity").value,
            cvName: cvFile.name,
            date: new Date().toLocaleDateString()
        };

        const applications = JSON.parse(localStorage.getItem("youthServeApplications")) || [];
        applications.push(application);
        localStorage.setItem("youthServeApplications", JSON.stringify(applications));

        alert("Your application has been saved! Selected CV: " + cvFile.name);
        applicationForm.reset();
        opportunityModal.classList.add("hidden");
    });
}
