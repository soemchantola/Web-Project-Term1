const menuBtn = document.getElementById("menuBtn");
const dashboardDrawer = document.getElementById("dashboardDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");

function openDrawer(){
    dashboardDrawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
}
function closeDrawer(){
    dashboardDrawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
}
menuBtn.addEventListener("click", () =>{
    const isOpen = dashboardDrawer.classList.contains("is-open");
    if(isOpen){
        closeDrawer();
    }else{
        openDrawer();
    }
});
closeDrawerBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (event)=>{
    if(event.key == "Escape"){
        closeDrawer();
    }
});

document.addEventListener("DOMContentLoaded", () => {
  const searchContainer = document.getElementById("searchContainer");
  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const searchInput = document.getElementById("dashboardSearchInput");

  if (!searchContainer || !searchToggleBtn || !searchInput) return;

  const roleRows = document.querySelectorAll(".rolesTable tbody tr");
  const submissionCards = document.querySelectorAll(".submissionCard");

  searchToggleBtn.addEventListener("click", () => {
    searchContainer.classList.toggle("is-open");
    if (searchContainer.classList.contains("is-open")) {
      searchInput.focus();
    } else {
      searchInput.value = "";
      filterDashboard("");
    }
  });

  searchInput.addEventListener("input", (event) => {
    filterDashboard(event.target.value);
  });

  function filterDashboard(query) {
    const term = query.trim().toLowerCase();

    roleRows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(term) ? "" : "none";
    });

    submissionCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(term) ? "" : "none";
    });
  }
});

const notificationContainer = document.getElementById("notificationContainer");
const notificationBtn = document.getElementById("notificationBtn");
const markReadBtn = document.getElementById("markReadBtn");
const notifDot = document.getElementById("notifDot");

if (notificationContainer && notificationBtn) {
  notificationBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = notificationContainer.classList.toggle("is-open");
    notificationBtn.setAttribute("aria-expanded", String(isOpen));
  });

  if (markReadBtn) {
    markReadBtn.addEventListener("click", () => {
      document.querySelectorAll(".notifItem.is-unread").forEach((item) => {
        item.classList.remove("is-unread");
      });
      if (notifDot) {
        notifDot.style.display = "none";
      }
    });
  }

  // Close dropdown when clicking anywhere outside
  document.addEventListener("click", (event) => {
    if (!notificationContainer.contains(event.target)) {
      notificationContainer.classList.remove("is-open");
      notificationBtn.setAttribute("aria-expanded", "false");
    }
  });
}


const profileContainer = document.getElementById("profileContainer");
const profileBtn = document.getElementById("profileBtn");
const logoutBtn = document.getElementById("logoutBtn");

if (profileContainer && profileBtn) {
  profileBtn.addEventListener("click", (event) => {
    event.stopPropagation();

    // Close notification dropdown if it is open
    if (notificationContainer && notificationBtn) {
      notificationContainer.classList.remove("is-open");
      notificationBtn.setAttribute("aria-expanded", "false");
    }

    const isOpen = profileContainer.classList.toggle("is-open");
    profileBtn.setAttribute("aria-expanded", String(isOpen));
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      alert("Signed out.");
    });
  }

  document.addEventListener("click", (event) => {
    if (!profileContainer.contains(event.target)) {
      profileContainer.classList.remove("is-open");
      profileBtn.setAttribute("aria-expanded", "false");
    }
  });
}



document.addEventListener("DOMContentLoaded", ()=>{
    const savedName = localStorage.getItem("profileFullName");
    const profileNameDisplay = document.querySelector(".profileName");
    if(savedName && profileNameDisplay){
        profileNameDisplay.textContent = savedName;
    }
});


const signOut = document.querySelector(".profileLogout");
const profileNameDisplay = document.querySelector(".profileName");
const noName = "No Name";
if(signOut){
    signOut.addEventListener("click", ()=>{
        if(profileNameDisplay){
            profileNameDisplay.textContent = noName; 
        }
        localStorage.setItem("profileFullName", noName);
    });
}


const mainTop = document.getElementsByClassName("top");
const volunteer = document.getElementsByClassName("volunteer");
const submittedButton = document.querySelector(".link2");

if(submittedButton){
    submittedButton.addEventListener("click", ()=>{
        hide

    });
}

const addOpportunityBtn = document.getElementById("addOpportunityBtn");
const addOpportunityForm = document.getElementById("addOpportunityForm");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.querySelector(".saveBtn");

const opportunityName = document.getElementById("opportunityName");
const organization = document.getElementById("organization");
const deadline = document.getElementById("deadline");

const opportunityTable = document.getElementById("opportunityTable");

if (addOpportunityBtn && addOpportunityForm && cancelBtn && saveBtn) {

    // Open Form
    addOpportunityBtn.addEventListener("click", function() {
        addOpportunityForm.style.display = "block";
    });

    // Close Form
    cancelBtn.addEventListener("click", function() {
        addOpportunityForm.style.display = "none";
    });

    // Save Opportunity
    saveBtn.addEventListener("click", function() {
        saveBtn.addEventListener("click", function() {
        const name = opportunityName.value.trim();
        const org = organization.value.trim();
        const date = new Date(deadline.value + "T00:00:00").toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
          });

          if (name === "" || org === "" || date === "") {
              alert("Please fill in all fields.");
              return;
          }

          const newRow = document.createElement("tr");

          newRow.innerHTML = `
              <td class="roleTitle">${name}</td>
              <td>${org}</td>
              <td><span>0 applied</span></td>
              <td><span class="badge badge--open">Open</span></td>
              <td>${date}</td>
          `;

          opportunityTable.appendChild(newRow);

          opportunityName.value = "";
          organization.value = "";
          deadline.value = "";

          addOpportunityForm.style.display = "none";

          alert("Opportunity added successfully!");
      });
    });

}

// DARK MODE

const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {
    darkModeBtn.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        console.log(
            document.body.classList.contains("dark-mode")
        );
    });
}

// CV PREVIEW
document.addEventListener("DOMContentLoaded", function() {

    const reviewButtons = document.querySelectorAll(".reviewBtn");
    const reviewModal = document.getElementById("reviewModal");
    const cvPreview = document.getElementById("cvPreview");
    const closeReviewBtn = document.getElementById("closeReviewBtn");

    // Check that the modal exists
    if (!reviewModal || !cvPreview || !closeReviewBtn) {
        return;
    }

    // Open CV
    reviewButtons.forEach(function(button) {
        button.addEventListener("click", function() {

            const cvFile = button.dataset.cv;

            cvPreview.innerHTML = "";

            if (cvFile.endsWith(".pdf")) {
                const pdf = document.createElement("iframe");
                pdf.src = cvFile;
                cvPreview.appendChild(pdf);
            } else {
                const image = document.createElement("img");
                image.src = cvFile;
                image.alt = "Applicant CV";
                cvPreview.appendChild(image);
            }

            reviewModal.style.display = "flex";
        });
    });

    // Close button
    closeReviewBtn.addEventListener("click", function() {
        reviewModal.style.display = "none";
        cvPreview.innerHTML = "";
    });
});

// SEARCH SUBMITTED CVS
document.addEventListener("DOMContentLoaded", function() {

    const cvSearchInput = document.getElementById("cvSearchInput");
    const cvTable = document.getElementById("cvTable");

    if (!cvSearchInput || !cvTable) return;

    cvSearchInput.addEventListener("input", function() {

        const searchValue = this.value.toLowerCase().trim();
        const rows = cvTable.querySelectorAll("tr");

        rows.forEach(function(row) {

            const applicantName = row.cells[0].textContent.toLowerCase();

            row.style.display = applicantName.includes(searchValue) ? "" : "none";

        });

    });

});