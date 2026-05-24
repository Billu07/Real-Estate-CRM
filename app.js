const moduleTitles = {
  "command-center": "Command Center",
  "sales-crm": "Sales CRM",
  "project-inventory": "Project & Inventory",
  "booking-collection": "Booking & Collection",
  construction: "Construction Tracker",
  legal: "Legal & Compliance",
  finance: "Accounts & Finance",
  landowner: "Landowner JV",
  "customer-care": "Customer Care",
  reporting: "Reports & BI",
};

const projectPresets = {
  purbachal: {
    available: 126,
    sold: 214,
    collection: 12.8,
    overdue: 1.9,
    progress: 68,
    handover: 42,
    pipeline: [68, 31, 17, 11],
  },
  uttara: {
    available: 89,
    sold: 167,
    collection: 10.6,
    overdue: 1.2,
    progress: 74,
    handover: 36,
    pipeline: [53, 24, 14, 9],
  },
  chattogram: {
    available: 104,
    sold: 149,
    collection: 9.4,
    overdue: 2.6,
    progress: 59,
    handover: 28,
    pipeline: [61, 29, 16, 10],
  },
};

const leads = [
  {
    name: "Rezaul Karim",
    phone: "01711324567",
    location: "Badda, Dhaka",
    budget: 9800000,
    source: "facebook",
    stage: "token",
    followup: "2026-05-24",
  },
  {
    name: "Sumaiya Akter",
    phone: "01814336611",
    location: "Mirpur DOHS",
    budget: 12500000,
    source: "property-portal",
    stage: "negotiation",
    followup: "2026-05-26",
  },
  {
    name: "Shamim Family",
    phone: "01976781199",
    location: "Uttara Sector 11",
    budget: 8800000,
    source: "referral",
    stage: "visit",
    followup: "2026-05-25",
  },
  {
    name: "Sakib Ahmed",
    phone: "01632999441",
    location: "Agrabad, Chattogram",
    budget: 7400000,
    source: "walk-in",
    stage: "new",
    followup: "2026-05-27",
  },
];

const units = [
  {
    code: "A-09-04",
    project: "purbachal",
    type: "3 Bed",
    floor: 9,
    size: 1540,
    rate: 8200,
    status: "available",
    facing: "South-East",
    view: "Lake + Park",
    legal: "All clear",
    bookingRisk: "Low",
  },
  {
    code: "A-11-02",
    project: "purbachal",
    type: "4 Bed",
    floor: 11,
    size: 1960,
    rate: 8700,
    status: "reserved",
    facing: "South",
    view: "Road + Open Sky",
    legal: "All clear",
    bookingRisk: "Medium",
  },
  {
    code: "B-07-03",
    project: "uttara",
    type: "3 Bed",
    floor: 7,
    size: 1490,
    rate: 7900,
    status: "available",
    facing: "East",
    view: "Internal court",
    legal: "Mutation verified",
    bookingRisk: "Low",
  },
  {
    code: "C-05-01",
    project: "chattogram",
    type: "Commercial",
    floor: 5,
    size: 1280,
    rate: 9100,
    status: "blocked",
    facing: "West",
    view: "Main road",
    legal: "NOC pending",
    bookingRisk: "High",
  },
  {
    code: "B-10-06",
    project: "uttara",
    type: "3 Bed",
    floor: 10,
    size: 1585,
    rate: 8350,
    status: "sold",
    facing: "South-East",
    view: "Lake view",
    legal: "Deed done",
    bookingRisk: "Closed",
  },
  {
    code: "D-08-03",
    project: "chattogram",
    type: "3 Bed",
    floor: 8,
    size: 1515,
    rate: 8040,
    status: "available",
    facing: "North-East",
    view: "Hill-side",
    legal: "All clear",
    bookingRisk: "Medium",
  },
];

const collectionAccounts = [
  {
    customer: "Md. Nasir Uddin",
    unit: "B-09",
    due: 820000,
    date: "2026-04-06",
    owner: "Recovery Team 1",
  },
  {
    customer: "Jannatul Ferdous",
    unit: "A-04",
    due: 265000,
    date: "2026-05-20",
    owner: "Nabila",
  },
  {
    customer: "Mizanur Rahman",
    unit: "C-12",
    due: 480000,
    date: "2026-05-10",
    owner: "Accounts Lead",
  },
  {
    customer: "Fahmida Sultana",
    unit: "A-03",
    due: 190000,
    date: "2026-05-29",
    owner: "Auto reminder",
  },
];

const moduleTabs = [...document.querySelectorAll(".module-tab")];
const moduleViews = [...document.querySelectorAll(".module-view")];
const moduleHeading = document.getElementById("moduleHeading");
const liveClock = document.getElementById("liveClock");
const toast = document.getElementById("toast");
const projectSelector = document.getElementById("projectSelector");
const pipelineColumns = [...document.querySelectorAll("#pipelineColumns .pipe-stage p")];

const leadSearch = document.getElementById("leadSearch");
const leadSourceFilter = document.getElementById("leadSourceFilter");
const leadStatusFilter = document.getElementById("leadStatusFilter");
const leadTableBody = document.getElementById("leadTableBody");

const unitProjectFilter = document.getElementById("unitProjectFilter");
const unitStatusFilter = document.getElementById("unitStatusFilter");
const unitFloorFilter = document.getElementById("unitFloorFilter");
const unitTableBody = document.getElementById("unitTableBody");
const unitDetailContent = document.getElementById("unitDetailContent");

const installmentTableBody = document.getElementById("installmentTableBody");
const bookingSummary = document.getElementById("bookingSummary");
const collectionTableBody = document.getElementById("collectionTableBody");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function formatTaka(amount) {
  return `Tk ${Number(amount).toLocaleString("en-BD")}`;
}

function shortDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-BD", {
    timeZone: "Asia/Dhaka",
    month: "short",
    day: "2-digit",
  });
}

function updateClock() {
  const now = new Date();
  const stamp = now.toLocaleString("en-BD", {
    timeZone: "Asia/Dhaka",
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  liveClock.textContent = `Dhaka Time | ${stamp}`;
}

function switchModule(moduleId) {
  moduleTabs.forEach((tab) => {
    const isActive = tab.dataset.module === moduleId;
    tab.classList.toggle("active", isActive);
  });

  moduleViews.forEach((view) => {
    view.classList.toggle("active", view.id === moduleId);
  });

  moduleHeading.textContent = moduleTitles[moduleId] || "Real Estate ERP";
}

function applyProjectPreset(projectId) {
  const preset = projectPresets[projectId];
  if (!preset) return;

  document.getElementById("kpiAvailable").textContent = preset.available;
  document.getElementById("kpiSold").textContent = preset.sold;
  document.getElementById("kpiCollection").textContent = `Tk ${preset.collection.toFixed(1)} Cr`;
  document.getElementById("kpiOverdue").textContent = `Tk ${preset.overdue.toFixed(1)} Cr`;
  document.getElementById("kpiProgress").textContent = `${preset.progress}%`;
  document.getElementById("kpiHandover").textContent = `${preset.handover} Units`;

  pipelineColumns.forEach((column, index) => {
    if (preset.pipeline[index] !== undefined) {
      column.textContent = preset.pipeline[index];
    }
  });
}

function stageLabel(stage) {
  const map = {
    new: "New",
    visit: "Site Visit",
    negotiation: "Negotiation",
    token: "Token Paid",
  };
  return map[stage] || stage;
}

function sourceLabel(source) {
  const map = {
    facebook: "Facebook",
    "property-portal": "Property Portal",
    referral: "Referral",
    "walk-in": "Walk-in",
  };
  return map[source] || source;
}

function projectLabel(project) {
  const map = {
    purbachal: "Purbachal Skyline",
    uttara: "Uttara Lakeside",
    chattogram: "Chattogram Bay",
  };
  return map[project] || project;
}

function renderLeads() {
  const term = leadSearch.value.trim().toLowerCase();
  const source = leadSourceFilter.value;
  const stage = leadStatusFilter.value;

  const filtered = leads.filter((lead) => {
    const matchesTerm =
      !term ||
      lead.name.toLowerCase().includes(term) ||
      lead.phone.includes(term) ||
      lead.location.toLowerCase().includes(term);
    const matchesSource = source === "all" || lead.source === source;
    const matchesStage = stage === "all" || lead.stage === stage;
    return matchesTerm && matchesSource && matchesStage;
  });

  leadTableBody.innerHTML = filtered
    .map(
      (lead) => `
      <tr>
        <td>${lead.name}</td>
        <td>${lead.phone}</td>
        <td>${lead.location}</td>
        <td>${formatTaka(lead.budget)}</td>
        <td>${sourceLabel(lead.source)}</td>
        <td>${stageLabel(lead.stage)}</td>
        <td>${lead.followup}</td>
      </tr>
    `,
    )
    .join("");
}

function renderUnits() {
  const project = unitProjectFilter.value;
  const status = unitStatusFilter.value;
  const floorTerm = unitFloorFilter.value.trim();

  const filtered = units.filter((unit) => {
    const projectMatch = project === "all" || unit.project === project;
    const statusMatch = status === "all" || unit.status === status;
    const floorMatch = !floorTerm || String(unit.floor).includes(floorTerm);
    return projectMatch && statusMatch && floorMatch;
  });

  unitTableBody.innerHTML = filtered
    .map(
      (unit) => `
      <tr data-code="${unit.code}">
        <td>${unit.code}</td>
        <td>${projectLabel(unit.project)}</td>
        <td>${unit.type}</td>
        <td>${unit.floor}</td>
        <td>${unit.size}</td>
        <td>${formatTaka(unit.rate)}</td>
        <td><span class="status ${unit.status}">${unit.status}</span></td>
      </tr>
    `,
    )
    .join("");

  [...unitTableBody.querySelectorAll("tr")].forEach((row) => {
    row.addEventListener("click", () => {
      const unit = units.find((item) => item.code === row.dataset.code);
      if (!unit) return;
      renderUnitDetail(unit);
    });
  });
}

function renderUnitDetail(unit) {
  const total = unit.size * unit.rate;
  const isToggleAllowed = unit.status === "available" || unit.status === "reserved";
  const toggleLabel =
    unit.status === "available"
      ? "Reserve This Unit"
      : unit.status === "reserved"
        ? "Move Back to Available"
        : "Status Locked in Demo";

  unitDetailContent.innerHTML = `
    <h4>${unit.code} - ${unit.type}</h4>
    <p><strong>Project:</strong> ${projectLabel(unit.project)}</p>
    <p><strong>Facing:</strong> ${unit.facing}</p>
    <p><strong>View:</strong> ${unit.view}</p>
    <p><strong>Legal:</strong> ${unit.legal}</p>
    <p><strong>Booking Risk:</strong> ${unit.bookingRisk}</p>
    <p><strong>Total Value:</strong> ${formatTaka(total)}</p>
    <p><strong>Status:</strong> <span class="status ${unit.status}">${unit.status}</span></p>
    <button class="primary-btn" id="toggleReserveBtn" ${isToggleAllowed ? "" : "disabled"}>${toggleLabel}</button>
  `;

  const toggleButton = document.getElementById("toggleReserveBtn");
  toggleButton.addEventListener("click", () => {
    if (unit.status === "available") {
      unit.status = "reserved";
      unit.bookingRisk = "Medium";
      showToast(`${unit.code} reserved for soft booking.`);
    } else if (unit.status === "reserved") {
      unit.status = "available";
      unit.bookingRisk = "Low";
      showToast(`${unit.code} moved back to inventory.`);
    } else {
      showToast("Only available/reserved units can be toggled in demo.");
      return;
    }
    renderUnits();
    renderUnitDetail(unit);
  });
}

function dayDiff(dateString) {
  const now = new Date();
  const due = new Date(`${dateString}T00:00:00`);
  const ms = now.getTime() - due.getTime();
  return Math.max(0, Math.floor(ms / 86400000));
}

function renderCollections() {
  collectionTableBody.innerHTML = collectionAccounts
    .map((item) => {
      const late = dayDiff(item.date);
      const lateText = late > 0 ? late : "-";
      const action =
        late > 30
          ? `<span class="pill danger">Escalate</span>`
          : late > 0
            ? `<span class="pill warn">Follow-up</span>`
            : `<span class="pill ok">On Track</span>`;

      return `
        <tr>
          <td>${item.customer}</td>
          <td>${item.unit}</td>
          <td>${formatTaka(item.due)}</td>
          <td>${item.date}</td>
          <td>${lateText}</td>
          <td>${item.owner}</td>
          <td>${action}</td>
        </tr>
      `;
    })
    .join("");
}

function buildInstallmentSchedule(totalValue, downPercent, months) {
  const downPayment = Math.round((totalValue * downPercent) / 100);
  const remaining = totalValue - downPayment;
  const monthly = Math.round(remaining / months);

  bookingSummary.textContent = `Down Payment ${formatTaka(downPayment)} | Remaining ${formatTaka(
    remaining,
  )} | Monthly ${formatTaka(monthly)} for ${months} months`;

  const start = new Date();
  start.setMonth(start.getMonth() + 1);
  const rows = [];

  for (let index = 0; index < Math.min(months, 18); index += 1) {
    const dueDate = new Date(start.getFullYear(), start.getMonth() + index, 10);
    rows.push(`
      <tr>
        <td>#${index + 1}</td>
        <td>${dueDate.toISOString().slice(0, 10)}</td>
        <td>${formatTaka(monthly)}</td>
        <td><span class="pill ok">Planned</span></td>
      </tr>
    `);
  }

  if (months > 18) {
    rows.push(`
      <tr>
        <td colspan="4">... ${months - 18} more installments generated in full ERP ledger view</td>
      </tr>
    `);
  }

  installmentTableBody.innerHTML = rows.join("");
}

function refreshPulse() {
  const available = Number(document.getElementById("kpiAvailable").textContent);
  const sold = Number(document.getElementById("kpiSold").textContent);
  const progressText = document.getElementById("kpiProgress").textContent;
  const progress = Number(progressText.replace("%", ""));

  const delta = Math.floor(Math.random() * 5) - 2;
  const soldDelta = Math.floor(Math.random() * 3);
  const progressDelta = Math.floor(Math.random() * 3) - 1;

  document.getElementById("kpiAvailable").textContent = Math.max(40, available + delta);
  document.getElementById("kpiSold").textContent = Math.max(120, sold + soldDelta);
  document.getElementById("kpiProgress").textContent = `${Math.min(99, Math.max(45, progress + progressDelta))}%`;

  const barGroups = [...document.querySelectorAll("#cashflowBars .bar-group")];
  barGroups.forEach((group) => {
    const actualBar = group.querySelector(".actual");
    const targetBar = group.querySelector(".target");
    const baseA = Number(actualBar.style.height.replace("%", ""));
    const baseT = Number(targetBar.style.height.replace("%", ""));
    actualBar.style.height = `${Math.min(96, Math.max(44, baseA + (Math.floor(Math.random() * 7) - 3)))}%`;
    targetBar.style.height = `${Math.min(92, Math.max(42, baseT + (Math.floor(Math.random() * 5) - 2)))}%`;
  });

  showToast("Command center refreshed with latest pulse.");
}

function initEventHandlers() {
  moduleTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchModule(tab.dataset.module));
  });

  projectSelector.addEventListener("change", () => {
    applyProjectPreset(projectSelector.value);
    renderUnits();
    showToast(`Switched project to ${projectSelector.options[projectSelector.selectedIndex].text}`);
  });

  leadSearch.addEventListener("input", renderLeads);
  leadSourceFilter.addEventListener("change", renderLeads);
  leadStatusFilter.addEventListener("change", renderLeads);

  unitProjectFilter.addEventListener("change", renderUnits);
  unitStatusFilter.addEventListener("change", renderUnits);
  unitFloorFilter.addEventListener("input", renderUnits);

  document.getElementById("followupForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const leadName = data.get("leadName");
    const phone = data.get("phone");
    const budget = Number(data.get("budget"));
    const followDate = data.get("followDate");
    const executive = data.get("executive");
    const note = data.get("note");

    leads.unshift({
      name: String(leadName),
      phone: String(phone),
      location: "New inquiry",
      budget,
      source: "walk-in",
      stage: "new",
      followup: String(followDate),
    });

    const timeline = document.getElementById("followupTimeline");
    const item = document.createElement("li");
    item.innerHTML = `<p><strong>${shortDate(followDate)}:</strong> ${executive} -> ${leadName} (${note || "Fresh follow-up created"})</p><span>Priority: Medium</span>`;
    timeline.prepend(item);

    renderLeads();
    event.currentTarget.reset();
    showToast("Follow-up saved and timeline updated.");
  });

  document.getElementById("bookingForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const customerName = data.get("customerName");
    const totalValue = Number(data.get("totalValue"));
    const downPercent = Number(data.get("downPercent"));
    const months = Number(data.get("installmentMonths"));

    if (months < 1 || totalValue < 1000000) {
      showToast("Please enter valid booking values.");
      return;
    }

    buildInstallmentSchedule(totalValue, downPercent, months);
    showToast(`Payment schedule generated for ${customerName}.`);
  });

  document.getElementById("broadcastForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const segment = data.get("segment");
    document.getElementById("broadcastNote").textContent = `Campaign sent to "${segment}" on ${new Date().toLocaleString("en-BD", {
      timeZone: "Asia/Dhaka",
    })}.`;
    showToast("Broadcast campaign queued.");
  });

  document.getElementById("reportForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const reportWindow = data.get("window");
    const sections = data.get("sections");
    const output = document.getElementById("reportOutput");

    output.textContent = `${reportWindow}: Sales velocity remains strong with ${document.getElementById("kpiSold").textContent} units sold and collection at ${
      document.getElementById("kpiCollection").textContent
    }. Construction completion stands at ${
      document.getElementById("kpiProgress").textContent
    }, while overdue portfolio requires targeted recovery in 19 high-risk accounts. Pack type selected: ${sections}. Recommendation: focus on fast-closing inventory and pre-handover service quality to maximize referral conversion.`;
    showToast("Executive summary generated.");
  });

  document.getElementById("refreshPulse").addEventListener("click", refreshPulse);

  const modal = document.getElementById("taskModalBackdrop");
  document.getElementById("openTaskModal").addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  document.getElementById("closeTaskModal").addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.add("hidden");
    }
  });

  document.getElementById("quickTaskForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = data.get("taskTitle");
    const owner = data.get("taskOwner");
    const list = document.getElementById("priorityTasks");
    const row = document.createElement("li");
    row.innerHTML = `<input type="checkbox" /> ${title} - Owner: ${owner}`;
    list.prepend(row);
    modal.classList.add("hidden");
    event.currentTarget.reset();
    showToast("Task added to execution board.");
  });
}

function init() {
  switchModule("command-center");
  applyProjectPreset(projectSelector.value);
  renderLeads();
  renderUnits();
  renderCollections();
  updateClock();
  setInterval(updateClock, 1000);
  initEventHandlers();
}

init();
