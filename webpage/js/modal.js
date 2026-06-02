const applyModal = document.getElementById("applyModal");
const applyNowBtn = document.getElementById("applyNowBtn");
const closeApplyModalBtn = document.getElementById("closeApplyModalBtn");
const applyForm = document.getElementById("applyForm");

if (applyNowBtn && applyModal) {
  applyNowBtn.addEventListener("click", () => {
    applyModal.classList.add("active");
  });
}

if (closeApplyModalBtn && applyModal) {
  closeApplyModalBtn.addEventListener("click", () => {
    applyModal.classList.remove("active");
  });
}

if (applyModal) {
  applyModal.addEventListener("click", (event) => {
    if (event.target === applyModal) {
      applyModal.classList.remove("active");
    }
  });
}

if (applyForm) {
  applyForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const applicationData = {
      name: document.getElementById("applicantNameInput").value.trim(),
      email: document.getElementById("applicantEmailInput").value.trim(),
      resumeFile: document.getElementById("resumeInput").files[0]?.name || "No file selected",
      coverLetter: document.getElementById("coverLetterInput").value.trim(),
    };

    console.log("Application submitted:", applicationData);

    // BACKEND TODO:
    // Jay/backend team can connect Express + MongoDB here later.
    // Example:
    // fetch("/api/applications", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(applicationData),
    // });

    alert("Application submitted successfully.");
    applyModal.classList.remove("active");
    applyForm.reset();
  });
}
