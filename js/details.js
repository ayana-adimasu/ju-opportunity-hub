(function () {
  "use strict";

  // Get the opportunity ID from the URL
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  // Get HTML elements
  const hero = document.querySelector(".details-hero");
  const layout = document.querySelector(".details-layout");
  const notice = document.querySelector(".details-notice");
  const errorMessage = document.getElementById("details-error");

  // Find the opportunity
  const opportunity =
    id && window.JUHub
      ? window.JUHub.getOpportunityById(id)
      : null;

  // Check if the opportunity exists
  if (!opportunity) {
    hero.hidden = true;
    layout.hidden = true;
    notice.hidden = true;
    errorMessage.hidden = false;
    return;
  }

  // Display opportunity information
  document.getElementById("opportunity-title").textContent =
    opportunity.title;

  document.getElementById("opportunity-category").textContent =
    opportunity.category;

  document.getElementById("opportunity-category-sidebar").textContent =
    opportunity.category;

  document.getElementById("opportunity-organization").textContent =
    opportunity.organization;

  document.getElementById("opportunity-description").textContent =
    opportunity.description;

  document.getElementById("about-description").textContent =
    opportunity.description;

  document.getElementById("opportunity-location").textContent =
    opportunity.location;

  document.getElementById("opportunity-deadline").textContent =
    opportunity.deadline;

  document.getElementById("opportunity-status").textContent =
    opportunity.status;

  // Set the application link
  const applyButton = document.getElementById("apply-button");

  try {
    const url = new URL(opportunity.link);

    if (url.protocol === "https:" || url.protocol === "http:") {
      applyButton.href = url.href;
    } else {
      applyButton.hidden = true;
    }
  } catch {
    applyButton.hidden = true;
  }

  // Save opportunity functionality
  const saveButton = document.getElementById("save-button");

  if (saveButton) {
    const savedIds = window.JUHub.getSavedIds();

    // Update button when the page loads
    if (savedIds.includes(String(id))) {
      saveButton.textContent = "Saved";
      saveButton.disabled = true;
    }

    // Save opportunity when clicked
    saveButton.addEventListener("click", function () {
      const currentSavedIds = window.JUHub.getSavedIds();

      if (!currentSavedIds.includes(String(id))) {
        currentSavedIds.push(String(id));
        window.JUHub.saveSavedIds(currentSavedIds);

        saveButton.textContent = "Saved";
        saveButton.disabled = true;
      }
    });
  }

  // Update browser tab title
  document.title = opportunity.title + " | JU Opportunity Hub";
})();