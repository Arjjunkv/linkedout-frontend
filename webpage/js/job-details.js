

const backToDashboardBtn = document.getElementById("backToDashboardBtn");
const saveJobBtn = document.getElementById("saveJobBtn");
const applyNowBtn = document.getElementById("applyNowBtn");
const jobDetailsSearchForm = document.getElementById("jobDetailsSearchForm");
const jobDetailsSearchInput = document.getElementById("jobDetailsSearchInput");
const relatedJobsContainer = document.getElementById("relatedJobsContainer");
const copyJobLinkBtn = document.getElementById("copyJobLinkBtn");

backToDashboardBtn.addEventListener("click", () => {
  window.location.href = "dashboard.html";
});

saveJobBtn.addEventListener("click", () => {
  saveJobBtn.classList.toggle("saved");
  saveJobBtn.textContent = saveJobBtn.classList.contains("saved") ? "♥" : "♡";

  console.log("Selected job saved/unsaved");

  // BACKEND TODO:
  // Jay/backend team can connect save-job API here later.
  // Example: POST /api/jobs/:jobId/save
});

applyNowBtn.addEventListener("click", () => {
  console.log("Apply now clicked from job details page");
  alert("Frontend only: Apply Now works. Backend can connect application API later.");

  // BACKEND TODO:
  // Jay/backend team can create application document in MongoDB here later.
  // Example: POST /api/applications
});

jobDetailsSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchValue = jobDetailsSearchInput.value.trim();
  console.log("Job details search:", searchValue);

  // BACKEND TODO:
  // Later send this search value to dashboard/search results.
  // Example:
  // window.location.href = `dashboard.html?search=${encodeURIComponent(searchValue)}`;
});

copyJobLinkBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    alert("Job link copied.");
  } catch (error) {
    console.log("Copy failed:", error);
    alert("Could not copy link. Copy it manually from the browser address bar.");
  }
});

relatedJobsContainer.addEventListener("click", (event) => {
  const relatedCard = event.target.closest(".related-card");
  if (!relatedCard) return;

  const jobId = relatedCard.dataset.jobId;
  console.log("Related job selected:", jobId);

  // BACKEND TODO:
  // Later load selected related job by ID.
  // Example:
  // window.location.href = `job-details.html?id=${jobId}`;
});