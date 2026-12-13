document.addEventListener("DOMContentLoaded", ()=>{
  const fullNameInput = document.getElementById("fullName");
  const buttonSave = document.querySelector(".saveBtn");

  const savedName = localStorage.getItem("profileFullName");
  if (savedName && fullNameInput) {
    fullNameInput.value = savedName;
  }

  if(buttonSave && fullNameInput){
    buttonSave.addEventListener("click", (e)=>{
      e.preventDefault();

      const newName = fullNameInput.value.trim();
      if(!newName){
        alert("Please enter your fullname.");
        return;
      }

      localStorage.setItem("profileFullName", newName);
      window.location.href = "admin.html";
    });
  }
});


