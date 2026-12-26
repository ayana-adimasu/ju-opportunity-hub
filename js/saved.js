(function () {
  "use strict";

  const savedList = document.getElementById("saved-list");
  const emptyState = document.getElementById("empty-state");

  function displaySavedOpportunities() {
    const savedIds = window.JUHub.getSavedIds();
    const opportunities = window.JUHub.getOpportunities();

    savedList.innerHTML = "";

    const savedOpportunities = opportunities.filter(function (opportunity) {
      return savedIds.includes(String(opportunity.id));
    });

    // Show empty message when there are no saved opportunities
    if (savedOpportunities.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    savedOpportunities.forEach(function (opportunity) {
      const card = document.createElement("article");
      card.className = "saved-card";

      const information = document.createElement("div");

      const title = document.createElement("h2");
      title.textContent = opportunity.title;

      const organization = document.createElement("p");
      organization.textContent = opportunity.organization;

      const category = document.createElement("p");
      category.textContent = "Category: " + opportunity.category;

      const deadline = document.createElement("p");
      deadline.textContent = "Deadline: " + opportunity.deadline;

      information.appendChild(title);
      information.appendChild(organization);
      information.appendChild(category);
      information.appendChild(deadline);

      const actions = document.createElement("div");
      actions.className = "saved-actions";

      const viewButton = document.createElement("a");
      viewButton.href =
        "details.html?id=" + encodeURIComponent(opportunity.id);
      viewButton.className = "button";
      viewButton.textContent = "View Details";

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "remove-button";
      removeButton.textContent = "Remove";

      removeButton.addEventListener("click", function () {
        const updatedIds = window.JUHub.getSavedIds().filter(function (id) {
          return String(id) !== String(opportunity.id);
        });

        window.JUHub.saveSavedIds(updatedIds);

        displaySavedOpportunities();
      });

      actions.appendChild(viewButton);
      actions.appendChild(removeButton);

      card.appendChild(information);
      card.appendChild(actions);

      savedList.appendChild(card);
    });
  }

  displaySavedOpportunities();

})();