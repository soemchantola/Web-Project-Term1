// YouthServe Organizations page.
// Demo applications are stored in this browser only; no data is sent to NGOs.

const categories = window.youthServeOrganizations || [];
const overviewSection = document.getElementById("organizationOverview");
const detailSection = document.getElementById("organizationDetail");
const applicationsSection = document.getElementById("myDemoApplications");
const categoryContainer = document.getElementById("organizationCategories");
const resultsContainer = document.getElementById("organizationResults");
const searchInput = document.getElementById("orgSearch");
const locationFilter = document.getElementById("locationFilter");
const roleTypeFilter = document.getElementById("roleTypeFilter");
const applicationModal = document.getElementById("applicationModal");
const applicationForm = document.getElementById("organizationApplicationForm");
const cvInput = document.getElementById("cvFile");
const cvFeedback = document.getElementById("cvFeedback");

let activeCategory = null;
let selectedRole = null;
let previousFocus = null;
const MAX_CV_SIZE = 5 * 1024 * 1024;
const ALLOWED_CV_EXTENSIONS = ["pdf", "doc", "docx"];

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

function getApplications() {
    try {
        return JSON.parse(localStorage.getItem("youthServeApplications")) || [];
    } catch (error) {
        return [];
    }
}

function saveApplications(applications) {
    localStorage.setItem("youthServeApplications", JSON.stringify(applications));
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function makeCategoryCards() {
    categoryContainer.innerHTML = "";

    categories.forEach(function(category) {
        const card = createElement("button", "organization-card category-card reveal");
        card.type = "button";
        card.setAttribute("aria-label", "Explore " + category.category + " organizations");

        const symbol = createElement("span", "org-symbol symbol-" + category.color, category.icon);
        const tag = createElement("span", "tag", category.category);
        const title = createElement("h2", "", category.title);
        const description = createElement("p", "", category.summary);
        const count = createElement("span", "category-count", category.organizations.length + " Cambodia-focused organizations to explore");
        const link = createElement("span", "text-link", "Explore opportunities →");

        card.append(symbol, tag, title, description, count, link);
        card.addEventListener("click", function() {
            openCategory(category.id);
        });
        categoryContainer.appendChild(card);
    });
}

function fillFilters(category) {
    locationFilter.innerHTML = '<option value="all">All locations</option>';
    roleTypeFilter.innerHTML = '<option value="all">All role types</option>';

    const locations = new Set();
    const roleTypes = new Set();

    category.organizations.forEach(function(organization) {
        locations.add(organization.location);
        organization.roles.forEach(function(role) {
            locations.add(role.location);
            roleTypes.add(role.type);
        });
    });

    Array.from(locations).sort().forEach(function(location) {
        const option = document.createElement("option");
        option.value = location;
        option.textContent = location;
        locationFilter.appendChild(option);
    });

    Array.from(roleTypes).sort().forEach(function(type) {
        const option = document.createElement("option");
        option.value = type;
        option.textContent = type;
        roleTypeFilter.appendChild(option);
    });
}

function openCategory(categoryId) {
    activeCategory = categories.find(function(category) {
        return category.id === categoryId;
    });
    if (!activeCategory) return;

    overviewSection.classList.add("hidden");
    applicationsSection.classList.add("hidden");
    detailSection.classList.remove("hidden");
    document.getElementById("detailCategory").textContent = activeCategory.category;
    document.getElementById("detailTitle").textContent = activeCategory.title;
    document.getElementById("detailSummary").textContent = activeCategory.summary;

    searchInput.value = "";
    fillFilters(activeCategory);
    renderOrganizations();
    history.replaceState(null, "", "#" + activeCategory.id);
    detailSection.focus();
}

function addRoleCard(organization, role, parent) {
    const roleCard = createElement("article", "role-card");
    const label = createElement("span", "demo-role-label");
    const title = createElement("h3", "roles-title", role.title);
    const type = createElement("p", "", "Role type: " + role.type);
    const location = createElement("p", "", "Location: " + role.location);
    const description = createElement("p", "", role.description);
    const applyButton = createElement("button", "button", "Apply / Upload CV");
    applyButton.type = "button";
    applyButton.addEventListener("click", function() {
        openApplicationForm(organization, role);
    });
    roleCard.append(label, title, type, location, description, applyButton);
    parent.appendChild(roleCard);
}

function renderOrganizations() {
    if (!activeCategory) return;
    resultsContainer.innerHTML = "";

    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedLocation = locationFilter.value;
    const selectedType = roleTypeFilter.value;
    let visibleCount = 0;

    activeCategory.organizations.forEach(function(organization) {
        const matchingRoles = organization.roles.filter(function(role) {
            const matchesSearch = !searchTerm ||
                (organization.name + " " + organization.focus + " " + organization.description + " " + role.title + " " + role.type).toLowerCase().includes(searchTerm);
            const matchesLocation = selectedLocation === "all" || organization.location === selectedLocation || role.location === selectedLocation;
            const matchesType = selectedType === "all" || role.type === selectedType;
            return matchesSearch && matchesLocation && matchesType;
        });

        const matchesOrganizationSearch = !searchTerm ||
            (organization.name + " " + organization.focus + " " + organization.description).toLowerCase().includes(searchTerm);
        if (!matchingRoles.length && !matchesOrganizationSearch) return;
        if (!matchingRoles.length && (selectedType !== "all" || selectedLocation !== "all")) return;

        visibleCount += 1;
        const card = createElement("article", "org-result-card");
        const top = createElement("div", "org-result-top");
        const heading = createElement("div");
        const name = createElement("h3", "", organization.name);
        const focus = createElement("p", "", "Focus: " + organization.focus);
        heading.append(name, focus);
        const tag = createElement("span", "tag", organization.location);
        top.append(heading, tag);

        const description = createElement("p", "", organization.description);
        const contact = createElement("p", "org-contact", "Published contact: " + organization.contact);
        const website = createElement("a", "org-external-link", "Visit official website →");
        website.href = organization.website;
        website.target = "_blank";
        website.rel = "noopener noreferrer";

        const roleHeading = createElement("h4", "", "Related sample opportunities");
        const roleList = createElement("div", "role-list");
        matchingRoles.forEach(function(role) {
            addRoleCard(organization, role, roleList);
        });

        card.append(top, description, contact, website, roleHeading);
        if (matchingRoles.length) card.appendChild(roleList);
        else card.appendChild(createElement("p", "muted", "No sample roles match the selected filters."));
        resultsContainer.appendChild(card);
    });

    if (!visibleCount) {
        resultsContainer.appendChild(createElement("p", "empty-results", "No organizations or sample roles match. Try another search or filter."));
    }
}

function openApplicationForm(organization, role) {
    selectedRole = { organization: organization, role: role };
    previousFocus = document.activeElement;
    applicationForm.reset();
    document.getElementById("selectedOrganization").value = organization.name;
    document.getElementById("selectedRole").value = role.title;
    cvFeedback.textContent = "Choose a file up to 5 MB. It will not be uploaded.";
    cvFeedback.className = "file-feedback";
    applicationModal.classList.remove("hidden");
    document.body.classList.add("modal-open");
    document.getElementById("applicantName").focus();
}

function closeApplicationForm() {
    applicationModal.classList.add("hidden");
    document.body.classList.remove("modal-open");
    selectedRole = null;
    if (previousFocus) previousFocus.focus();
}

function validateCv(file) {
    if (!file) return { valid: false, message: "Please choose a CV file." };
    const extension = file.name.split(".").pop().toLowerCase();
    if (!ALLOWED_CV_EXTENSIONS.includes(extension)) {
        return { valid: false, message: "File type not accepted. Choose PDF, DOC or DOCX." };
    }
    if (file.size > MAX_CV_SIZE) {
        return { valid: false, message: "File is too large. The maximum size is 5 MB." };
    }
    return { valid: true, message: file.name + " · " + (file.size / (1024 * 1024)).toFixed(2) + " MB. File stays on your device." };
}

function showMyApplications() {
    overviewSection.classList.add("hidden");
    detailSection.classList.add("hidden");
    applicationsSection.classList.remove("hidden");
    renderMyApplications();
    history.replaceState(null, "", "#applications");
    applicationsSection.focus();
}

function renderMyApplications() {
    const list = document.getElementById("myApplicationList");
    list.innerHTML = "";
    const user = getCurrentUser();
    const emailInput = user ? user.email.toLowerCase() : "";
    const myApplications = getApplications().filter(function(application) {
        return emailInput && application.email && application.email.toLowerCase() === emailInput && application.source === "organizations-demo";
    });

    if (!myApplications.length) {
        list.appendChild(createElement("p", "empty-applications-demo", user ? "You have no saved demo applications yet." : "Log in to view demo applications saved under your account."));
        return;
    }

    myApplications.slice().reverse().forEach(function(application) {
        const card = createElement("article", "my-demo-application");
        const details = createElement("div");
        details.appendChild(createElement("strong", "", application.role || application.opportunity));
        details.appendChild(createElement("p", "", application.organization + " · " + application.date));
        details.appendChild(createElement("p", "", "CV selected: " + (application.cvName || "Not provided") + " · Status: " + (application.status || "Pending")));
        const withdraw = createElement("button", "withdraw-button", "Withdraw demo submission");
        withdraw.type = "button";
        withdraw.addEventListener("click", function() {
            const confirmed = window.confirm("Remove this demo submission from this browser?");
            if (!confirmed) return;
            saveApplications(getApplications().filter(function(item) {
                return item.id !== application.id;
            }));
            renderMyApplications();
        });
        card.append(details, withdraw);
        list.appendChild(card);
    });
}

// Category cards and search filters.
makeCategoryCards();
searchInput.addEventListener("input", renderOrganizations);
locationFilter.addEventListener("change", renderOrganizations);
roleTypeFilter.addEventListener("change", renderOrganizations);

document.getElementById("backToOrganizations").addEventListener("click", function() {
    detailSection.classList.add("hidden");
    applicationsSection.classList.add("hidden");
    overviewSection.classList.remove("hidden");
    activeCategory = null;
    history.replaceState(null, "", window.location.pathname);
    overviewSection.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("openMyApplications").addEventListener("click", showMyApplications);

document.getElementById("closeApplicationModal").addEventListener("click", closeApplicationForm);
document.getElementById("cancelApplication").addEventListener("click", closeApplicationForm);
applicationModal.addEventListener("click", function(event) {
    if (event.target === applicationModal) closeApplicationForm();
});

document.addEventListener("keydown", function(event) {
    if (applicationModal.classList.contains("hidden")) return;

    if (event.key === "Escape") {
        closeApplicationForm();
        return;
    }

    // Keep keyboard focus inside the open dialog.
    if (event.key === "Tab") {
        const focusable = applicationModal.querySelectorAll("button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

cvInput.addEventListener("change", function() {
    const result = validateCv(cvInput.files[0]);
    cvFeedback.textContent = result.message;
    cvFeedback.className = result.valid ? "file-feedback valid" : "file-feedback error";
});

applicationForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!selectedRole) return;

    const file = cvInput.files[0];
    const cvResult = validateCv(file);
    cvFeedback.textContent = cvResult.message;
    cvFeedback.className = cvResult.valid ? "file-feedback valid" : "file-feedback error";
    if (!cvResult.valid) {
        cvInput.focus();
        return;
    }

    const email = document.getElementById("applicantEmail").value.trim().toLowerCase();
    const portfolio = document.getElementById("portfolioLink").value.trim();
    if (portfolio && !/^https?:\/\//i.test(portfolio)) {
        document.getElementById("portfolioLink").setCustomValidity("Enter a link beginning with http:// or https://");
        document.getElementById("portfolioLink").reportValidity();
        return;
    }
    document.getElementById("portfolioLink").setCustomValidity("");

    const application = {
        id: "org-demo-" + Date.now(),
        source: "organizations-demo",
        name: document.getElementById("applicantName").value.trim(),
        email: email,
        phone: document.getElementById("applicantPhone").value.trim(),
        organization: selectedRole.organization.name,
        role: selectedRole.role.title,
        opportunity: selectedRole.role.title,
        note: document.getElementById("applicationNote").value.trim(),
        portfolio: portfolio,
        cvName: file.name,
        cvSize: file.size,
        status: "Pending",
        date: new Date().toLocaleDateString()
    };

    const applications = getApplications();
    applications.push(application);
    saveApplications(applications);
    closeApplicationForm();
    window.alert("Your demo application has been saved in this browser. It has NOT been sent to the organization.");
    showMyApplications();
});

// Restore a category detail view when its URL hash is opened directly.
const initialHash = window.location.hash.replace("#", "");
if (initialHash === "applications") {
    showMyApplications();
} else if (initialHash) {
    openCategory(initialHash);
}

// Log out of the website.
document.querySelectorAll("[data-logout]").forEach(function(button) {
    button.addEventListener("click", function() {
        localStorage.removeItem("youthServeCurrentUser");
        window.location.href = "../Home/home.html";
    });
});

updateNavigation();
