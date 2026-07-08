// ----------------------------------------------------
// CANDIDATE PLACEMENT PORTAL APPLICATION LOGIC
// ----------------------------------------------------

// Seed Database on first load
const SEED_CANDIDATES = [
  {
    candidateId: "CAD2026001",
    fullName: "Thoufic Kumar",
    email: "thoufic.k@college.edu",
    phone: "9876543210",
    department: "Computer Science",
    cgpa: 9.25,
    skills: "Java, Spring Boot, SQL, Git, React",
    resumeLink: "https://drive.google.com/file/d/thoufic-resume",
    placementStatus: "Placed"
  },
  {
    candidateId: "CAD2026002",
    fullName: "Sophia Patel",
    email: "sophia.patel@college.edu",
    phone: "9123456789",
    department: "Information Technology",
    cgpa: 8.90,
    skills: "Python, AWS, Node.js, React, Docker",
    resumeLink: "https://linkedin.com/in/sophiapatel",
    placementStatus: "In-Process"
  },
  {
    candidateId: "CAD2026003",
    fullName: "Rahul Sharma",
    email: "rahul.sharma@college.edu",
    phone: "9812345678",
    department: "Electronics & Communication",
    cgpa: 7.80,
    skills: "Embedded Systems, C++, IoT, MATLAB",
    resumeLink: "https://drive.google.com/file/d/rahul-resume",
    placementStatus: "Unplaced"
  },
  {
    candidateId: "CAD2026004",
    fullName: "Priya Nair",
    email: "priya.nair@college.edu",
    phone: "9823456781",
    department: "Computer Science",
    cgpa: 9.50,
    skills: "Python, Django, PostgreSQL, Kubernetes",
    resumeLink: "https://github.com/priyanair",
    placementStatus: "Placed"
  },
  {
    candidateId: "CAD2026005",
    fullName: "Michael Chang",
    email: "michael.c@college.edu",
    phone: "9834567812",
    department: "Mechanical Engineering",
    cgpa: 8.20,
    skills: "AutoCAD, SolidWorks, MATLAB, Python",
    resumeLink: "https://drive.google.com/file/d/michael-resume",
    placementStatus: "Placed"
  },
  {
    candidateId: "CAD2026006",
    fullName: "Ananya Roy",
    email: "ananya.roy@college.edu",
    phone: "9845678123",
    department: "MCA",
    cgpa: 8.70,
    skills: "Java, HTML, CSS, JavaScript, MySQL, PHP",
    resumeLink: "https://drive.google.com/file/d/ananya-resume",
    placementStatus: "In-Process"
  },
  {
    candidateId: "CAD2026007",
    fullName: "Vikram Singh",
    email: "vikram.s@college.edu",
    phone: "9856781234",
    department: "Electrical & Electronics",
    cgpa: 7.45,
    skills: "PLC, SCADA, Circuit Design, C",
    resumeLink: "https://drive.google.com/file/d/vikram-resume",
    placementStatus: "Unplaced"
  },
  {
    candidateId: "CAD2026008",
    fullName: "Sneha Reddy",
    email: "sneha.r@college.edu",
    phone: "9867812345",
    department: "MBA",
    cgpa: 9.10,
    skills: "Excel Analytics, Financial Modeling, Market Research",
    resumeLink: "https://linkedin.com/in/snehareddy",
    placementStatus: "Placed"
  }
];

// App State Memory
let candidates = [];
let tableSortField = "candidateId";
let tableSortAsc = true;
let chartInstanceDept = null;
let chartInstanceRatio = null;

// DOM Selectors
const DOMElements = {
  viewLogin: document.getElementById('view-login'),
  viewPortal: document.getElementById('view-portal'),
  
  formLogin: document.getElementById('form-login'),
  loginUser: document.getElementById('login-username'),
  loginPass: document.getElementById('login-password'),
  errLoginUser: document.getElementById('err-login-username'),
  errLoginPass: document.getElementById('err-login-password'),
  
  pageTitle: document.getElementById('page-title'),
  dateDisplay: document.getElementById('date-display'),
  
  sidebar: document.getElementById('app-sidebar'),
  btnSidebarToggle: document.getElementById('btn-sidebar-toggle'),
  btnHamburger: document.getElementById('btn-hamburger'),
  btnLogout: document.getElementById('btn-logout'),
  navItems: document.querySelectorAll('.nav-item'),
  sectionViews: document.querySelectorAll('.section-view'),
  
  // Dashboard KPI Elements
  kpiTotal: document.getElementById('kpi-total'),
  kpiPlaced: document.getElementById('kpi-placed'),
  kpiProcess: document.getElementById('kpi-process'),
  kpiUnplaced: document.getElementById('kpi-unplaced'),
  kpiAvgCgpa: document.getElementById('kpi-avg-cgpa'),
  kpiRate: document.getElementById('kpi-rate'),
  
  // Search Portal Elements
  formSearchFilter: document.getElementById('form-search-filter'),
  filterQuery: document.getElementById('filter-query'),
  filterDept: document.getElementById('filter-dept'),
  filterStatus: document.getElementById('filter-status'),
  filterMinCgpa: document.getElementById('filter-min-cgpa'),
  btnSearchReset: document.getElementById('btn-search-reset'),
  searchResultsCount: document.getElementById('search-results-count'),
  searchResultsGrid: document.getElementById('search-results-grid'),
  
  // Registration Form
  formRegister: document.getElementById('form-register-candidate'),
  regId: document.getElementById('reg-id'),
  regName: document.getElementById('reg-name'),
  regEmail: document.getElementById('reg-email'),
  regPhone: document.getElementById('reg-phone'),
  regDept: document.getElementById('reg-dept'),
  regCgpa: document.getElementById('reg-cgpa'),
  regSkills: document.getElementById('reg-skills'),
  regResume: document.getElementById('reg-resume'),
  regStatus: document.getElementById('reg-status'),
  btnRegisterReset: document.getElementById('btn-register-reset'),
  
  // Management Table
  tableSearch: document.getElementById('manage-table-search'),
  tableBody: document.getElementById('manage-table-body'),
  tableShowingCount: document.getElementById('table-count-showing'),
  tableTotalCount: document.getElementById('table-count-total'),
  tableHeadersSort: document.querySelectorAll('#table-candidates th.sortable'),
  
  // Reports Center
  formReportFilter: document.getElementById('form-report-filter'),
  reportDept: document.getElementById('report-dept'),
  reportStatus: document.getElementById('report-status'),
  reportMinCgpa: document.getElementById('report-min-cgpa'),
  reportOutputContainer: document.getElementById('report-output-container'),
  reportDocDate: document.getElementById('report-doc-date'),
  reportDocMetaDept: document.getElementById('report-doc-meta-dept'),
  reportDocMetaStatus: document.getElementById('report-doc-meta-status'),
  reportTileFound: document.getElementById('report-tile-found'),
  reportTilePlaced: document.getElementById('report-tile-placed'),
  reportTileCgpa: document.getElementById('report-tile-cgpa'),
  reportTileRate: document.getElementById('report-tile-rate'),
  reportTableBody: document.getElementById('report-table-body'),
  btnReportCSV: document.getElementById('btn-report-csv'),
  btnReportPrint: document.getElementById('btn-report-print'),
  
  // Modals
  modalViewDetails: document.getElementById('modal-view-details'),
  modalEditCandidate: document.getElementById('modal-edit-candidate'),
  modalDeleteConfirm: document.getElementById('modal-delete-confirm'),
  
  toastContainer: document.getElementById('toast-container')
};

// ----------------------------------------------------
// Initialization Routine
// ----------------------------------------------------
function init() {
  loadDatabase();
  setDateDisplay();
  setupEventListeners();
  checkAuthSession();
}

function checkAuthSession() {
  const auth = sessionStorage.getItem('placements_auth_session');
  if (auth === 'true') {
    DOMElements.viewLogin.classList.remove('active');
    DOMElements.viewPortal.style.display = 'grid';
    renderDashboard();
    renderSearchPortal();
    renderManagementTable();
  } else {
    DOMElements.viewLogin.classList.add('active');
    DOMElements.viewPortal.style.display = 'none';
  }
}

function loadDatabase() {
  const stored = localStorage.getItem('placements_candidates');
  if (stored) {
    candidates = JSON.parse(stored);
  } else {
    candidates = [...SEED_CANDIDATES];
    localStorage.setItem('placements_candidates', JSON.stringify(candidates));
  }
}

function saveDatabase() {
  localStorage.setItem('placements_candidates', JSON.stringify(candidates));
}

function setDateDisplay() {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  DOMElements.dateDisplay.textContent = new Date().toLocaleDateString('en-US', options);
}

// ----------------------------------------------------
// Event Listeners Setup
// ----------------------------------------------------
function setupEventListeners() {
  // Login Submit
  DOMElements.formLogin.addEventListener('submit', handleLogin);
  
  // Logout Trigger
  DOMElements.btnLogout.addEventListener('click', handleLogout);

  // Sidebar navigation link toggle
  DOMElements.navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const targetSectionId = btn.getAttribute('data-target');
      switchSection(targetSectionId);
      
      // Close sidebar automatically on mobile layout after navigation clicks
      if (window.innerWidth <= 768) {
        DOMElements.sidebar.classList.remove('mobile-active');
      }
    });
  });

  // Sidebar collapse togglers
  DOMElements.btnSidebarToggle.addEventListener('click', () => {
    DOMElements.viewPortal.classList.toggle('sidebar-collapsed');
  });
  DOMElements.btnHamburger.addEventListener('click', () => {
    DOMElements.sidebar.classList.add('mobile-active');
  });

  // Close sidebar on clicking outside it in mobile layouts
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && 
        DOMElements.sidebar.classList.contains('mobile-active') && 
        !DOMElements.sidebar.contains(e.target) && 
        !DOMElements.btnHamburger.contains(e.target)) {
      DOMElements.sidebar.classList.remove('mobile-active');
    }
  });

  // --- Search Portal Listeners ---
  DOMElements.formSearchFilter.addEventListener('submit', (e) => {
    e.preventDefault();
    renderSearchPortal();
  });
  DOMElements.btnSearchReset.addEventListener('click', () => {
    DOMElements.formSearchFilter.reset();
    renderSearchPortal();
  });
  DOMElements.filterQuery.addEventListener('input', () => {
    renderSearchPortal();
  });

  // --- Registration Form Listeners ---
  DOMElements.formRegister.addEventListener('submit', handleRegisterSubmit);
  DOMElements.btnRegisterReset.addEventListener('click', () => {
    DOMElements.formRegister.reset();
    clearValidationErrors(DOMElements.formRegister);
  });

  // --- Management Table Listeners ---
  DOMElements.tableSearch.addEventListener('input', () => {
    renderManagementTable();
  });
  
  DOMElements.tableHeadersSort.forEach(th => {
    th.addEventListener('click', () => {
      const field = th.getAttribute('data-sort');
      if (tableSortField === field) {
        tableSortAsc = !tableSortAsc;
      } else {
        tableSortField = field;
        tableSortAsc = true;
      }
      
      // Update Sort Icons
      DOMElements.tableHeadersSort.forEach(h => {
        const icon = h.querySelector('.sort-icon');
        if (h === th) {
          icon.textContent = tableSortAsc ? "▲" : "▼";
        } else {
          icon.textContent = "⇅";
        }
      });
      
      renderManagementTable();
    });
  });

  // Edit Candidate form handler
  document.getElementById('form-edit-candidate').addEventListener('submit', handleEditSubmit);

  // Delete Confirm button click
  document.getElementById('btn-delete-confirmed').addEventListener('click', handleDeleteConfirmed);

  // --- Report Center Listeners ---
  DOMElements.formReportFilter.addEventListener('submit', handleReportCompile);
  DOMElements.btnReportPrint.addEventListener('click', () => {
    window.print();
  });
  DOMElements.btnReportCSV.addEventListener('click', handleCSVExport);
}

// ----------------------------------------------------
// Authentication Handlers
// ----------------------------------------------------
function handleLogin(e) {
  e.preventDefault();
  
  const userVal = DOMElements.loginUser.value.trim();
  const passVal = DOMElements.loginPass.value;
  let hasError = false;

  if (!userVal) {
    DOMElements.loginUser.parentElement.parentElement.classList.add('has-error');
    hasError = true;
  } else {
    DOMElements.loginUser.parentElement.parentElement.classList.remove('has-error');
  }

  if (!passVal) {
    DOMElements.loginPass.parentElement.parentElement.classList.add('has-error');
    hasError = true;
  } else {
    DOMElements.loginPass.parentElement.parentElement.classList.remove('has-error');
  }

  if (hasError) return;

  if (userVal === "admin" && passVal === "admin123") {
    sessionStorage.setItem('placements_auth_session', 'true');
    DOMElements.viewLogin.classList.remove('active');
    DOMElements.viewPortal.style.display = 'grid';
    
    // Switch to Dashboard active navigation
    switchSection('section-dashboard');
    
    DOMElements.formLogin.reset();
    showToast("Login Authentication Successful", "success");
    
    // Reload state
    loadDatabase();
    renderDashboard();
    renderSearchPortal();
    renderManagementTable();
  } else {
    showToast("Invalid credentials. Try again.", "error");
    DOMElements.loginUser.parentElement.parentElement.classList.add('has-error');
    DOMElements.loginPass.parentElement.parentElement.classList.add('has-error');
  }
}

function handleLogout() {
  sessionStorage.removeItem('placements_auth_session');
  DOMElements.viewPortal.style.display = 'none';
  DOMElements.viewLogin.classList.add('active');
  showToast("Logged out successfully", "info");
}

// ----------------------------------------------------
// SPA Section Switcher
// ----------------------------------------------------
function switchSection(targetSectionId) {
  // Toggle Nav Items
  DOMElements.navItems.forEach(item => {
    if (item.getAttribute('data-target') === targetSectionId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Toggle View Sections
  DOMElements.sectionViews.forEach(view => {
    if (view.id === targetSectionId) {
      view.classList.add('active');
    } else {
      view.classList.remove('active');
    }
  });

  // Update Page Title
  let title = "Dashboard";
  if (targetSectionId === "section-search") title = "Search Candidate Database";
  if (targetSectionId === "section-register") title = "Candidate Registration Portal";
  if (targetSectionId === "section-manage") title = "Database Records Registry";
  if (targetSectionId === "section-reports") title = "Placement Analytics Reports";
  DOMElements.pageTitle.textContent = title;

  // Perform view-specific refreshes
  if (targetSectionId === "section-dashboard") {
    renderDashboard();
  } else if (targetSectionId === "section-search") {
    renderSearchPortal();
  } else if (targetSectionId === "section-manage") {
    renderManagementTable();
  }
}

// ----------------------------------------------------
// SECTION 1: Dashboard Analytics & Charts
// ----------------------------------------------------
function renderDashboard() {
  const total = candidates.length;
  const placed = candidates.filter(c => c.placementStatus === "Placed").length;
  const process = candidates.filter(c => c.placementStatus === "In-Process").length;
  const unplaced = candidates.filter(c => c.placementStatus === "Unplaced").length;
  
  // Calculate average CGPA
  const avgCgpa = total > 0 
    ? (candidates.reduce((sum, c) => sum + parseFloat(c.cgpa), 0) / total).toFixed(2)
    : "0.00";
    
  // Calculate Placement Rate
  const placementRate = total > 0 
    ? ((placed / total) * 100).toFixed(1)
    : "0.0";

  // Inject metric elements
  DOMElements.kpiTotal.textContent = total;
  DOMElements.kpiPlaced.textContent = placed;
  DOMElements.kpiProcess.textContent = process;
  DOMElements.kpiUnplaced.textContent = unplaced;
  DOMElements.kpiAvgCgpa.textContent = avgCgpa;
  DOMElements.kpiRate.textContent = `${placementRate}%`;

  // Draw Charts
  renderDepartmentStatusChart();
  renderPlacementRatioChart();
}

function renderDepartmentStatusChart() {
  const depts = [
    "Computer Science", 
    "Information Technology", 
    "Electronics & Communication", 
    "Electrical & Electronics", 
    "Mechanical Engineering", 
    "Civil Engineering",
    "MCA",
    "MBA"
  ];

  const placedData = [];
  const processData = [];
  const unplacedData = [];

  depts.forEach(dept => {
    const list = candidates.filter(c => c.department === dept);
    placedData.push(list.filter(c => c.placementStatus === "Placed").length);
    processData.push(list.filter(c => c.placementStatus === "In-Process").length);
    unplacedData.push(list.filter(c => c.placementStatus === "Unplaced").length);
  });

  const ctx = document.getElementById('chart-department-status').getContext('2d');
  
  if (chartInstanceDept) {
    chartInstanceDept.destroy();
  }

  chartInstanceDept = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ["CSE", "IT", "ECE", "EEE", "Mech", "Civil", "MCA", "MBA"],
      datasets: [
        {
          label: 'Placed',
          data: placedData,
          backgroundColor: '#10b981',
          borderColor: '#10b981',
          borderWidth: 1
        },
        {
          label: 'In-Process',
          data: processData,
          backgroundColor: '#f59e0b',
          borderColor: '#f59e0b',
          borderWidth: 1
        },
        {
          label: 'Unplaced',
          data: unplacedData,
          backgroundColor: '#ef4444',
          borderColor: '#ef4444',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          stacked: true,
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#9ca3af' }
        },
        y: {
          stacked: true,
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#9ca3af', stepSize: 1 }
        }
      },
      plugins: {
        legend: {
          labels: { color: '#f3f4f6', font: { family: 'Outfit' } }
        }
      }
    }
  });
}

function renderPlacementRatioChart() {
  const placed = candidates.filter(c => c.placementStatus === "Placed").length;
  const process = candidates.filter(c => c.placementStatus === "In-Process").length;
  const unplaced = candidates.filter(c => c.placementStatus === "Unplaced").length;

  const ctx = document.getElementById('chart-placement-ratio').getContext('2d');

  if (chartInstanceRatio) {
    chartInstanceRatio.destroy();
  }

  // If no candidates are stored yet, show default placeholder metrics
  const total = placed + process + unplaced;
  const chartData = total > 0 ? [placed, process, unplaced] : [0, 0, 1];
  const chartColors = total > 0 ? ['#10b981', '#f59e0b', '#ef4444'] : ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.05)', '#ef4444'];

  chartInstanceRatio = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Placed', 'In-Process', 'Unplaced'],
      datasets: [{
        data: chartData,
        backgroundColor: chartColors,
        borderWidth: 1,
        borderColor: '#0f1224'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#f3f4f6', font: { family: 'Outfit' } }
        }
      }
    }
  });
}

// ----------------------------------------------------
// SECTION 2: Advanced Search Portal
// ----------------------------------------------------
function renderSearchPortal() {
  const query = DOMElements.filterQuery.value.trim().toLowerCase();
  const deptFilter = DOMElements.filterDept.value;
  const statusFilter = DOMElements.filterStatus.value;
  const minCgpaFilter = parseFloat(DOMElements.filterMinCgpa.value) || 0;

  // Filter candidates list
  const filtered = candidates.filter(c => {
    const matchesQuery = !query || 
      c.fullName.toLowerCase().includes(query) || 
      c.candidateId.toLowerCase().includes(query) || 
      c.skills.toLowerCase().includes(query);
      
    const matchesDept = !deptFilter || c.department === deptFilter;
    const matchesStatus = !statusFilter || c.placementStatus === statusFilter;
    const matchesCgpa = parseFloat(c.cgpa) >= minCgpaFilter;

    return matchesQuery && matchesDept && matchesStatus && matchesCgpa;
  });

  DOMElements.searchResultsCount.textContent = filtered.length;
  DOMElements.searchResultsGrid.innerHTML = "";

  if (filtered.length === 0) {
    DOMElements.searchResultsGrid.innerHTML = `
      <div class="col-span-2 text-center py-3 w-100 card glass" style="grid-column: 1 / -1;">
        <p class="text-muted">No candidates match your active search queries.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(c => {
    const initials = c.fullName.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
    
    // Status Badge classes
    let statusClass = "status-unplaced";
    if (c.placementStatus === "Placed") statusClass = "status-placed";
    if (c.placementStatus === "In-Process") statusClass = "status-process";

    // Split skills stack
    const skillsList = c.skills.split(',').map(s => s.trim()).slice(0, 3);
    const skillsHTML = skillsList.map(s => `<span class="skill-tag">${s}</span>`).join('');

    const profileCard = document.createElement('div');
    profileCard.className = "card glass candidate-profile-card";
    profileCard.innerHTML = `
      <div class="candidate-card-header">
        <div class="candidate-card-avatar">${initials}</div>
        <div class="candidate-card-info">
          <h4>${c.fullName}</h4>
          <span>ID: ${c.candidateId}</span>
        </div>
        <span class="status-badge ${statusClass}">${c.placementStatus}</span>
      </div>
      <div class="candidate-card-body">
        <div class="candidate-meta-row">
          <span class="candidate-meta-label">Department</span>
          <span class="candidate-meta-val">${c.department}</span>
        </div>
        <div class="candidate-meta-row">
          <span class="candidate-meta-label">Academic CGPA</span>
          <span class="candidate-meta-val">${parseFloat(c.cgpa).toFixed(2)}</span>
        </div>
        <div class="candidate-meta-row mt-0-5 flex-column align-start">
          <span class="candidate-meta-label">Top Skills</span>
          <div class="candidate-card-skills">${skillsHTML}</div>
        </div>
      </div>
      <button class="btn btn-secondary btn-block text-sm" onclick="openDetailsModal('${c.candidateId}')">
        <span>View Profile Sheet</span>
      </button>
    `;

    DOMElements.searchResultsGrid.appendChild(profileCard);
  });
}

// ----------------------------------------------------
// SECTION 3: Candidate Registration Form
// ----------------------------------------------------
function handleRegisterSubmit(e) {
  e.preventDefault();
  
  const fields = {
    id: DOMElements.regId,
    name: DOMElements.regName,
    email: DOMElements.regEmail,
    phone: DOMElements.regPhone,
    dept: DOMElements.regDept,
    cgpa: DOMElements.regCgpa,
    skills: DOMElements.regSkills,
    resume: DOMElements.regResume,
    status: DOMElements.regStatus
  };

  let hasError = false;
  
  // Reset previous visual errors
  clearValidationErrors(DOMElements.formRegister);

  // Field Required validation checks
  const requiredKeys = ['id', 'name', 'email', 'phone', 'dept', 'cgpa', 'skills'];
  requiredKeys.forEach(k => {
    if (!fields[k].value.trim()) {
      fields[k].parentElement.classList.add('has-error');
      hasError = true;
    }
  });

  // Verify unique Candidate ID
  const newId = fields.id.value.trim().toUpperCase();
  if (newId) {
    const duplicate = candidates.some(c => c.candidateId.toLowerCase() === newId.toLowerCase());
    if (duplicate) {
      showToast(`ID ${newId} is already registered!`, "error");
      fields.id.parentElement.classList.add('has-error');
      document.getElementById('err-reg-id').textContent = "Candidate ID already exists.";
      document.getElementById('err-reg-id').style.display = "flex";
      hasError = true;
    }
  }

  // Validate Email Syntax
  if (fields.email.value.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(fields.email.value.trim())) {
      fields.email.parentElement.classList.add('has-error');
      hasError = true;
    }
  }

  // Validate Phone number length (10 digits)
  if (fields.phone.value.trim()) {
    const num = fields.phone.value.trim().replace(/\D/g, '');
    if (num.length < 10) {
      fields.phone.parentElement.classList.add('has-error');
      hasError = true;
    }
  }

  // CGPA limits check
  if (fields.cgpa.value) {
    const val = parseFloat(fields.cgpa.value);
    if (isNaN(val) || val < 0 || val > 10) {
      fields.cgpa.parentElement.classList.add('has-error');
      hasError = true;
    }
  }

  // URL check
  if (fields.resume.value.trim()) {
    try {
      new URL(fields.resume.value.trim());
    } catch (_) {
      fields.resume.parentElement.classList.add('has-error');
      hasError = true;
    }
  }

  if (hasError) {
    showToast("Please check form fields validation", "error");
    return;
  }

  // Create new candidate record
  const newCandidate = {
    candidateId: newId,
    fullName: fields.name.value.trim(),
    email: fields.email.value.trim(),
    phone: fields.phone.value.trim(),
    department: fields.dept.value,
    cgpa: parseFloat(fields.cgpa.value),
    skills: fields.skills.value.trim(),
    resumeLink: fields.resume.value.trim() || "#",
    placementStatus: fields.status.value
  };

  candidates.push(newCandidate);
  saveDatabase();
  showToast("Candidate registered successfully!", "success");
  DOMElements.formRegister.reset();

  // Redirect page navigation to Search Portal
  switchSection('section-search');
}

function clearValidationErrors(formEl) {
  const groups = formEl.querySelectorAll('.form-group');
  groups.forEach(g => g.classList.remove('has-error'));
  
  // Restore ID error message default text
  const idError = document.getElementById('err-reg-id');
  if (idError) {
    idError.textContent = "Unique Candidate ID is required.";
  }
}

// ----------------------------------------------------
// SECTION 4: Database Records Management
// ----------------------------------------------------
function renderManagementTable() {
  const tableSearchVal = DOMElements.tableSearch.value.trim().toLowerCase();
  
  let records = [...candidates];

  // Quick Table Search filter
  if (tableSearchVal) {
    records = records.filter(c => 
      c.fullName.toLowerCase().includes(tableSearchVal) || 
      c.candidateId.toLowerCase().includes(tableSearchVal) ||
      c.department.toLowerCase().includes(tableSearchVal)
    );
  }

  // Column Sort logic
  records.sort((a, b) => {
    let valA = a[tableSortField];
    let valB = b[tableSortField];

    if (typeof valA === 'string') {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }
    
    if (valA < valB) return tableSortAsc ? -1 : 1;
    if (valA > valB) return tableSortAsc ? 1 : -1;
    return 0;
  });

  DOMElements.tableShowingCount.textContent = records.length;
  DOMElements.tableTotalCount.textContent = candidates.length;
  DOMElements.tableBody.innerHTML = "";

  if (records.length === 0) {
    DOMElements.tableBody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center text-muted" style="padding: 2rem;">No matching candidate files found.</td>
      </tr>
    `;
    return;
  }

  records.forEach(c => {
    let statusClass = "status-unplaced";
    if (c.placementStatus === "Placed") statusClass = "status-placed";
    if (c.placementStatus === "In-Process") statusClass = "status-process";

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${c.candidateId}</strong></td>
      <td>${c.fullName}</td>
      <td>${c.department}</td>
      <td>${parseFloat(c.cgpa).toFixed(2)}</td>
      <td><span class="skill-tag" style="max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block;">${c.skills}</span></td>
      <td><span class="status-badge ${statusClass}">${c.placementStatus}</span></td>
      <td class="actions-col">
        <button class="btn-table-action btn-edit-row" title="Edit candidate record" onclick="openEditModal('${c.candidateId}')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        </button>
        <button class="btn-table-action btn-delete-row" title="Delete record" onclick="openDeleteModal('${c.candidateId}')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
        </button>
      </td>
    `;
    DOMElements.tableBody.appendChild(tr);
  });
}

// Edit Form submit callback
function handleEditSubmit(e) {
  e.preventDefault();

  const originalIndex = parseInt(document.getElementById('edit-original-index').value);
  const editInputs = {
    name: document.getElementById('edit-name'),
    email: document.getElementById('edit-email'),
    phone: document.getElementById('edit-phone'),
    dept: document.getElementById('edit-dept'),
    cgpa: document.getElementById('edit-cgpa'),
    skills: document.getElementById('edit-skills'),
    resume: document.getElementById('edit-resume'),
    status: document.getElementById('edit-status')
  };

  let hasError = false;
  
  // Clear previous edit dialog validation errors
  const groups = e.currentTarget.querySelectorAll('.form-group');
  groups.forEach(g => g.classList.remove('has-error'));

  // Mandatory fields check
  const keys = ['name', 'email', 'phone', 'dept', 'cgpa', 'skills'];
  keys.forEach(k => {
    if (!editInputs[k].value.trim()) {
      editInputs[k].parentElement.classList.add('has-error');
      hasError = true;
    }
  });

  // Email check
  if (editInputs.email.value.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editInputs.email.value.trim())) {
      editInputs.email.parentElement.classList.add('has-error');
      hasError = true;
    }
  }

  // Phone length check
  if (editInputs.phone.value.trim()) {
    const num = editInputs.phone.value.trim().replace(/\D/g, '');
    if (num.length < 10) {
      editInputs.phone.parentElement.classList.add('has-error');
      hasError = true;
    }
  }

  // CGPA limits check
  if (editInputs.cgpa.value) {
    const val = parseFloat(editInputs.cgpa.value);
    if (isNaN(val) || val < 0 || val > 10) {
      editInputs.cgpa.parentElement.classList.add('has-error');
      hasError = true;
    }
  }

  // Resume URL validation
  if (editInputs.resume.value.trim()) {
    try {
      new URL(editInputs.resume.value.trim());
    } catch (_) {
      editInputs.resume.parentElement.classList.add('has-error');
      hasError = true;
    }
  }

  if (hasError) {
    showToast("Please fix the validation errors.", "error");
    return;
  }

  // Update candidate memory database record
  candidates[originalIndex] = {
    ...candidates[originalIndex],
    fullName: editInputs.name.value.trim(),
    email: editInputs.email.value.trim(),
    phone: editInputs.phone.value.trim(),
    department: editInputs.dept.value,
    cgpa: parseFloat(editInputs.cgpa.value),
    skills: editInputs.skills.value.trim(),
    resumeLink: editInputs.resume.value.trim() || "#",
    placementStatus: editInputs.status.value
  };

  saveDatabase();
  closeEditModal();
  showToast("Candidate record updated successfully", "success");
  
  // Refresh views
  renderManagementTable();
  renderDashboard();
}

// Delete confirm button callback
function handleDeleteConfirmed() {
  const deleteId = document.getElementById('delete-student-id').value;
  const originalIndex = candidates.findIndex(c => c.candidateId === deleteId);
  
  if (originalIndex !== -1) {
    candidates.splice(originalIndex, 1);
    saveDatabase();
    closeDeleteModal();
    showToast("Record deleted successfully", "success");
    
    // Refresh states
    renderManagementTable();
    renderDashboard();
  }
}

// ----------------------------------------------------
// SECTION 5: Report Center Logic
// ----------------------------------------------------
function handleReportCompile(e) {
  e.preventDefault();

  const deptFilter = DOMElements.reportDept.value;
  const statusFilter = DOMElements.reportStatus.value;
  const minCgpaFilter = parseFloat(DOMElements.reportMinCgpa.value) || 0;

  // Filter report list data
  const reportList = candidates.filter(c => {
    const matchesDept = !deptFilter || c.department === deptFilter;
    const matchesStatus = !statusFilter || c.placementStatus === statusFilter;
    const matchesCgpa = parseFloat(c.cgpa) >= minCgpaFilter;
    return matchesDept && matchesStatus && matchesCgpa;
  });

  // Calculate Report Aggregates
  const total = reportList.length;
  const placedCount = reportList.filter(c => c.placementStatus === "Placed").length;
  
  const avgCgpa = total > 0 
    ? (reportList.reduce((sum, c) => sum + parseFloat(c.cgpa), 0) / total).toFixed(2)
    : "0.00";

  const rate = total > 0 
    ? ((placedCount / total) * 100).toFixed(1)
    : "0.0";

  // Populate Document headers
  DOMElements.reportDocDate.textContent = `Generated on: ${new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute:'2-digit'
  })}`;
  
  DOMElements.reportDocMetaDept.textContent = deptFilter || "All Departments";
  DOMElements.reportDocMetaStatus.textContent = statusFilter ? `${statusFilter} Students` : "All Placement Statuses";

  // Fill Report tiles
  DOMElements.reportTileFound.textContent = total;
  DOMElements.reportTilePlaced.textContent = placedCount;
  DOMElements.reportTileCgpa.textContent = avgCgpa;
  DOMElements.reportTileRate.textContent = `${rate}%`;

  // Draw report table rows
  DOMElements.reportTableBody.innerHTML = "";

  if (reportList.length === 0) {
    DOMElements.reportTableBody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center text-muted" style="padding: 2rem;">No candidate records found matching report criteria.</td>
      </tr>
    `;
  } else {
    reportList.forEach(c => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${c.candidateId}</strong></td>
        <td>${c.fullName}</td>
        <td>${c.email}</td>
        <td>${c.phone}</td>
        <td>${c.department}</td>
        <td>${parseFloat(c.cgpa).toFixed(2)}</td>
        <td>${c.placementStatus}</td>
      `;
      DOMElements.reportTableBody.appendChild(tr);
    });
  }

  // Show report container
  DOMElements.reportOutputContainer.style.display = 'block';
  showToast("Report generated successfully", "success");
}

function handleCSVExport() {
  const deptFilter = DOMElements.reportDept.value || "All";
  const statusFilter = DOMElements.reportStatus.value || "All";
  const minCgpaFilter = parseFloat(DOMElements.reportMinCgpa.value) || 0;

  // Re-run filter queries
  const reportList = candidates.filter(c => {
    const matchesDept = !deptFilter || deptFilter === "All" || c.department === deptFilter;
    const matchesStatus = !statusFilter || statusFilter === "All" || c.placementStatus === statusFilter;
    const matchesCgpa = parseFloat(c.cgpa) >= minCgpaFilter;
    return matchesDept && matchesStatus && matchesCgpa;
  });

  if (reportList.length === 0) {
    showToast("No data to export", "error");
    return;
  }

  // Compose CSV Content string
  let csvContent = "Candidate ID,Full Name,Email,Phone,Department,CGPA,Skills,Placement Status\n";

  reportList.forEach(c => {
    // Sanitize values to prevent double-comma quotes collision
    const nameClean = c.fullName.replace(/"/g, '""');
    const skillsClean = c.skills.replace(/"/g, '""');
    
    csvContent += `"${c.candidateId}","${nameClean}","${c.email}","${c.phone}","${c.department}",${parseFloat(c.cgpa).toFixed(2)},"${skillsClean}","${c.placementStatus}"\n`;
  });

  // Create downloadable Blob link
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  
  link.setAttribute("href", url);
  link.setAttribute("download", `placement_report_${deptFilter.toLowerCase().replace(/[^a-z0-9]/g, '_')}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showToast("CSV Download initiated", "success");
}

// ----------------------------------------------------
// Toast Notification Engine
// ----------------------------------------------------
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="toast-icon"><polyline points="20 6 9 17 4 12"/></svg>`;
  } else if (type === 'error') {
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="toast-icon"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else {
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="toast-icon"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }

  toast.innerHTML = `
    ${iconSvg}
    <span>${message}</span>
  `;

  DOMElements.toastContainer.appendChild(toast);

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.style.animation = 'slide-in-toast 0.4s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 450);
  }, 3500);
}

// ----------------------------------------------------
// Modal Controller Triggers (Global Scope binds)
// ----------------------------------------------------
window.openDetailsModal = function(candidateId) {
  const c = candidates.find(item => item.candidateId === candidateId);
  if (!c) return;

  const initials = c.fullName.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  document.getElementById('modal-detail-avatar').textContent = initials;
  document.getElementById('modal-detail-name').textContent = c.fullName;
  document.getElementById('modal-detail-id').textContent = c.candidateId;
  document.getElementById('modal-detail-dept').textContent = c.department;
  document.getElementById('modal-detail-email').textContent = c.email;
  document.getElementById('modal-detail-phone').textContent = c.phone;
  document.getElementById('modal-detail-cgpa').textContent = `${parseFloat(c.cgpa).toFixed(2)} / 10.00`;
  document.getElementById('modal-detail-skills').textContent = c.skills;
  
  // Placement Status Badge Customization
  const statusBadge = document.getElementById('modal-detail-badge');
  statusBadge.textContent = c.placementStatus;
  statusBadge.className = "badge"; // Clear previous status
  if (c.placementStatus === "Placed") {
    statusBadge.style.backgroundColor = "rgba(16, 185, 129, 0.15)";
    statusBadge.style.borderColor = "rgba(16, 185, 129, 0.25)";
    statusBadge.style.color = "var(--success)";
  } else if (c.placementStatus === "In-Process") {
    statusBadge.style.backgroundColor = "rgba(245, 158, 11, 0.15)";
    statusBadge.style.borderColor = "rgba(245, 158, 11, 0.25)";
    statusBadge.style.color = "var(--warning)";
  } else {
    statusBadge.style.backgroundColor = "rgba(239, 68, 68, 0.15)";
    statusBadge.style.borderColor = "rgba(239, 68, 68, 0.25)";
    statusBadge.style.color = "var(--error)";
  }

  // Resume URL Setup
  const resumeBtn = document.getElementById('modal-detail-resume');
  if (c.resumeLink && c.resumeLink !== "#") {
    resumeBtn.setAttribute('href', c.resumeLink);
    resumeBtn.style.display = "inline-flex";
  } else {
    resumeBtn.removeAttribute('href');
    resumeBtn.style.display = "none";
  }

  DOMElements.modalViewDetails.classList.add('active');
};

window.closeDetailsModal = function() {
  DOMElements.modalViewDetails.classList.remove('active');
};

window.openEditModal = function(candidateId) {
  const originalIndex = candidates.findIndex(item => item.candidateId === candidateId);
  if (originalIndex === -1) return;

  const c = candidates[originalIndex];

  document.getElementById('edit-original-index').value = originalIndex;
  document.getElementById('edit-id').value = c.candidateId;
  document.getElementById('edit-name').value = c.fullName;
  document.getElementById('edit-email').value = c.email;
  document.getElementById('edit-phone').value = c.phone;
  document.getElementById('edit-dept').value = c.department;
  document.getElementById('edit-cgpa').value = c.cgpa;
  document.getElementById('edit-skills').value = c.skills;
  document.getElementById('edit-resume').value = c.resumeLink === "#" ? "" : c.resumeLink;
  document.getElementById('edit-status').value = c.placementStatus;

  // Clear previous validation errors
  const groups = DOMElements.modalEditCandidate.querySelectorAll('.form-group');
  groups.forEach(g => g.classList.remove('has-error'));

  DOMElements.modalEditCandidate.classList.add('active');
};

window.closeEditModal = function() {
  DOMElements.modalEditCandidate.classList.remove('active');
};

window.openDeleteModal = function(candidateId) {
  const c = candidates.find(item => item.candidateId === candidateId);
  if (!c) return;

  document.getElementById('delete-student-id').value = c.candidateId;
  document.getElementById('delete-student-name').textContent = `${c.fullName} (${c.candidateId})`;
  DOMElements.modalDeleteConfirm.classList.add('active');
};

window.closeDeleteModal = function() {
  DOMElements.modalDeleteConfirm.classList.remove('active');
};

// Modal Overlay Click-off Close bindings
window.addEventListener('click', (e) => {
  if (e.target === DOMElements.modalViewDetails) closeDetailsModal();
  if (e.target === DOMElements.modalEditCandidate) closeEditModal();
  if (e.target === DOMElements.modalDeleteConfirm) closeDeleteModal();
});

// Run application
document.addEventListener('DOMContentLoaded', init);
