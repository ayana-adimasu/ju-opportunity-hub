
"use strict";

document.addEventListener("DOMContentLoaded", function () {

  const opportunities = JUHub.getOpportunities();

  const main = document.querySelector("main");

  const starter = main.querySelector(".empty-state");

  if (starter) {
    starter.remove();
  }

  const dashboard = document.createElement("section");

  dashboard.className = "admin-dashboard";

  dashboard.innerHTML = `
    <h2>Admin Dashboard</h2>

    <div class="admin-stats">

      <div class="admin-card">
        <h3>Total Opportunities</h3>
        <p id="total-count"></p>
      </div>

      <div class="admin-card">
        <h3>Pending Submissions</h3>
        <p id="pending-count"></p>
      </div>

      <div class="admin-card">
        <h3>Approved Opportunities</h3>
        <p id="approved-count"></p>
      </div>

    </div>

    <h2>Manage Opportunities</h2>

    <div class="admin-controls">

      <input
        type="text"
        id="search-input"
        placeholder="Search by title or organization..."
      >

      <select id="status-filter">
        <option value="all">All Opportunities</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>

    </div>

    <div id="opportunity-list"></div>
  `;

  main.appendChild(dashboard);

  const totalCount = document.querySelector("#total-count");
  const pendingCount = document.querySelector("#pending-count");
  const approvedCount = document.querySelector("#approved-count");

  const searchInput = document.querySelector("#search-input");
  const statusFilter = document.querySelector("#status-filter");
  const opportunityList = document.querySelector("#opportunity-list");

  function updateStatistics() {

    const pending = opportunities.filter(function (opportunity) {
      return opportunity.status === "pending";
    });

    const approved = opportunities.filter(function (opportunity) {
      return opportunity.status === "approved";
    });

    totalCount.textContent = opportunities.length;
    pendingCount.textContent = pending.length;
    approvedCount.textContent = approved.length;

  }

  function displayOpportunities() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedStatus = statusFilter.value;

    const filteredOpportunities = opportunities.filter(function (opportunity) {

      const matchesSearch =
        (opportunity.title || "").toLowerCase().includes(searchText) ||
        (opportunity.organization || "").toLowerCase().includes(searchText);

      const matchesStatus =
        selectedStatus === "all" ||
        opportunity.status === selectedStatus;

      return matchesSearch && matchesStatus;

    });

    opportunityList.innerHTML = "";

    if (filteredOpportunities.length === 0) {

      opportunityList.textContent = "No matching opportunities found.";

      return;
    }

    filteredOpportunities.forEach(function (opportunity) {

      const card = document.createElement("article");

      card.className = "admin-card";

      const title = document.createElement("h3");
      title.textContent = opportunity.title;

      const organization = document.createElement("p");
      organization.textContent = "Organization: " + opportunity.organization;

      const category = document.createElement("p");
      category.textContent = "Category: " + opportunity.category;

      const location = document.createElement("p");
      location.textContent = "Location: " + opportunity.location;

      const deadline = document.createElement("p");
      deadline.textContent = "Deadline: " + opportunity.deadline;

      const description = document.createElement("p");
      description.textContent = "Description: " + opportunity.description;

      const status = document.createElement("p");
      status.textContent = "Status: " + opportunity.status;

      const applicationLink = document.createElement("a");
      applicationLink.textContent = "Application Link";
      applicationLink.href = opportunity.link;
      applicationLink.target = "_blank";
      applicationLink.rel = "noopener noreferrer";

      card.append(
        title,
        organization,
        category,
        location,
        deadline,
        description,
        status,
        applicationLink
      );

      opportunityList.appendChild(card);

    });

  }

  searchInput.addEventListener("input", displayOpportunities);

  statusFilter.addEventListener("change", displayOpportunities);

  updateStatistics();

  displayOpportunities();

});
