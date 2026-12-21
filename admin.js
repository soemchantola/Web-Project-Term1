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


// UPDATED: Replaced the broken `hide` ReferenceError with smooth scrolling to .queue
const submittedButton = document.querySelector(".link2");

if (submittedButton) {
  submittedButton.addEventListener("click", () => {
    document.querySelector(".queue")?.scrollIntoView({ behavior: "smooth" });
  });
}




// ADDED: Modal open/close, table row creation, and localStorage persistence for volunteer opportunities
document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "youthserve_opportunities";
  const openBtn = document.getElementById("openAddOppBtn");
  const modal = document.getElementById("addOppModal");
  const closeBtn = document.getElementById("closeOppModalBtn");
  const cancelBtn = document.getElementById("cancelOppBtn");
  const form = document.getElementById("addOppForm");
  const tbody = document.querySelector(".rolesTable tbody");

  if (!openBtn || !modal || !form || !tbody) return;

  function renderRow({ title, org, status, deadline }) {
    const tr = document.createElement("tr");
    const isOpen = status === "open";

    const tdTitle = document.createElement("td");
    tdTitle.className = "roleTitle";
    tdTitle.textContent = title;

    const tdOrg = document.createElement("td");
    tdOrg.textContent = org;

    const tdApplicants = document.createElement("td");
    tdApplicants.innerHTML =
      "<span>0 applied</span><small>(0 pending CVs)</small>";

    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `badge ${isOpen ? "badge--open" : "badge--closed"}`;
    badge.textContent = isOpen ? "Open" : "Closed";
    tdStatus.appendChild(badge);

    const tdDeadline = document.createElement("td");
    tdDeadline.textContent = deadline;

    tr.append(tdTitle, tdOrg, tdApplicants, tdStatus, tdDeadline);
    tbody.appendChild(tr);
  }

  function loadSavedOpportunities() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      saved.forEach(renderRow);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function openModal() {
    modal.classList.remove("is-hidden");
    modal.setAttribute("aria-hidden", "false");
    form.querySelector('input[name="title"]')?.focus();
  }

  function closeModal() {
    modal.classList.add("is-hidden");
    modal.setAttribute("aria-hidden", "true");
    form.reset();
  }

  loadSavedOpportunities();

  openBtn.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  cancelBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const entry = {
      title: String(data.get("title") || "").trim(),
      org: String(data.get("org") || "").trim(),
      status: data.get("status") === "closed" ? "closed" : "open",
      deadline: String(data.get("deadline") || "").trim(),
    };
    if (!entry.title || !entry.org || !entry.deadline) return;

    renderRow(entry);

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    existing.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

    closeModal();
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "youthserve_opportunities";
  const clearExpiredBtn = document.getElementById("clearExpiredBtn");
  const tbody = document.querySelector(".rolesTable tbody");

  function isExpired(deadlineText) {
    const parsed = new Date(deadlineText);
    if (Number.isNaN(parsed.getTime())) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(
      parsed.getFullYear(),
      parsed.getMonth(),
      parsed.getDate()
    );
    return deadline < today;
  }

  function clearExpiredOpportunities() {
    if (!tbody) return 0;

    let removedCount = 0;
    tbody.querySelectorAll("tr").forEach((row) => {
      const cells = row.querySelectorAll("td");
      if (cells.length < 5) return;

      const deadlineText = cells[4].textContent.trim();
      if (isExpired(deadlineText)) {
        row.remove();
        removedCount += 1;
      }
    });

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      const activeOnly = saved.filter((item) => !isExpired(item.deadline));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(activeOnly));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }

    return removedCount;
  }

  clearExpiredBtn?.addEventListener("click", () => {
    const removed = clearExpiredOpportunities();
    if (removed === 0) {
      alert("No expired volunteer opportunities to clear.");
    }
  });
});
