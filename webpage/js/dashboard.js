const topSearchForm = document.getElementById("topSearchForm");
const jobSearchInput = document.getElementById("jobSearchInput");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const filterInputs = document.querySelectorAll(".filter-option input");
const saveButtons = document.querySelectorAll(".save-btn");
const viewButtons = document.querySelectorAll(".job-actions .secondary-btn");
const recentButtons = document.querySelectorAll(".recent-list button");

if (topSearchForm) {
  topSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchValue = jobSearchInput.value.trim();
    console.log("Search submitted:", searchValue);

    // BACKEND TODO:
    // Jay/backend team can connect search algorithm + Express API here.
    // Example: GET /api/jobs/search?q=searchValue
  });
}

if (clearFiltersBtn) {
  clearFiltersBtn.addEventListener("click", () => {
    filterInputs.forEach((input) => {
      input.checked = false;
    });

    console.log("Filters cleared");

    // BACKEND TODO:
    // Reload all jobs without filters here.
  });
}

filterInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const selectedFilters = Array.from(filterInputs)
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => checkbox.value);

    console.log("Selected filters:", selectedFilters);

    // BACKEND TODO:
    // POST selectedFilters to /api/jobs/filter later.
  });
});

saveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const jobCard = button.closest(".job-card");
    const jobId = jobCard.dataset.jobId;

    button.classList.toggle("saved");
    button.textContent = button.classList.contains("saved") ? "♥" : "♡";

    console.log("Save clicked:", jobId);

    // BACKEND TODO:
    // POST /api/jobs/:jobId/save later.
  });
});

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const jobCard = button.closest(".job-card");
    if (!jobCard) return;

    const jobId = jobCard.dataset.jobId;

    console.log("View details clicked:", jobId);

    if (jobId === "product-designer") {
      window.location.href = "job-details.html";
      return;
    }

    if (jobId === "full-stack-developer") {
      window.location.href = "job2.html";
      return;
    }

    if (jobId === "data-scientist") {
      window.location.href = "job3.html";
      return;
    }

    // BACKEND TODO:
    // Later backend can replace this hardcoded routing with dynamic job pages.
    window.location.href = "job-details.html";
  });
});

recentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const cleanText = button.textContent.replace(/[💼📍💵]/g, "").trim();

    jobSearchInput.value = cleanText;
    jobSearchInput.focus();

    console.log("Recent search selected:", cleanText);
  });
});