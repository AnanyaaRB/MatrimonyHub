/* =========================================================
   MATRIMONYHUB - MARRIAGE BUREAU MANAGEMENT SYSTEM
   HTML + CSS + JAVASCRIPT + LOCAL STORAGE
========================================================= */

const STORAGE_KEY = "matrimonyhub_data_v1";

const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "fa-chart-pie", group: "MAIN" },
    { id: "clients", label: "Client Directory", icon: "fa-users", group: "MAIN" },
    { id: "registration", label: "Register Client", icon: "fa-user-plus", group: "MAIN" },
    { id: "matches", label: "Matchmaking", icon: "fa-heart", group: "MAIN" },
    { id: "inquiries", label: "Inquiries & Interests", icon: "fa-envelope-open-text", group: "MANAGEMENT" },
    { id: "messages", label: "Communication", icon: "fa-comments", group: "MANAGEMENT" },
    { id: "stories", label: "Success Stories", icon: "fa-ring", group: "MANAGEMENT" },
    { id: "gallery", label: "Photo Gallery", icon: "fa-images", group: "MANAGEMENT" },
    { id: "reports", label: "Reports & Analytics", icon: "fa-chart-column", group: "MANAGEMENT" }
];

const defaultClients = [
    {
        id: 1001, name: "Priya Sharma", gender: "Female", dob: "1999-04-12",
        maritalStatus: "Never Married", religion: "Hindu", caste: "Brahmin",
        motherTongue: "Tamil", familyType: "Nuclear", familyValues: "Traditional",
        fatherOccupation: "Business", motherOccupation: "Teacher", siblings: "1",
        education: "MBA", occupation: "Marketing Manager", income: "8-10 LPA",
        location: "Chennai", ageMin: 28, ageMax: 35,
        prefReligion: "Hindu", prefCaste: "Any", prefEducation: "Any",
        prefOccupation: "Any", prefLocation: "Tamil Nadu",
        phone: "9876543210", email: "priya@example.com",
        about: "Ambitious and family-oriented professional who enjoys reading and travelling.",
        status: "Active", image: "", createdAt: "2026-11-20"
    },
    {
        id: 1002, name: "Arjun Kumar", gender: "Male", dob: "1996-08-20",
        maritalStatus: "Never Married", religion: "Hindu", caste: "Brahmin",
        motherTongue: "Tamil", familyType: "Nuclear", familyValues: "Moderate",
        fatherOccupation: "Retired", motherOccupation: "Homemaker", siblings: "1",
        education: "B.Tech", occupation: "Software Engineer", income: "12-15 LPA",
        location: "Bangalore", ageMin: 24, ageMax: 29,
        prefReligion: "Hindu", prefCaste: "Any", prefEducation: "Any",
        prefOccupation: "Any", prefLocation: "Any",
        phone: "9876543211", email: "arjun@example.com",
        about: "Software professional who enjoys music, fitness and exploring new places.",
        status: "Active", image: "", createdAt: "2026-11-22"
    },
    {
        id: 1003, name: "Meera Krishnan", gender: "Female", dob: "1998-02-15",
        maritalStatus: "Never Married", religion: "Hindu", caste: "Iyer",
        motherTongue: "Tamil", familyType: "Joint", familyValues: "Traditional",
        fatherOccupation: "Engineer", motherOccupation: "Doctor", siblings: "2",
        education: "M.Tech", occupation: "Data Analyst", income: "6-8 LPA",
        location: "Coimbatore", ageMin: 27, ageMax: 33,
        prefReligion: "Hindu", prefCaste: "Any", prefEducation: "Any",
        prefOccupation: "Any", prefLocation: "Tamil Nadu",
        phone: "9876543212", email: "meera@example.com",
        about: "Friendly person with an interest in technology, books and family activities.",
        status: "Active", image: "", createdAt: "2026-11-24"
    },
    {
        id: 1004, name: "Rahul Verma", gender: "Male", dob: "1994-06-10",
        maritalStatus: "Never Married", religion: "Hindu", caste: "Baniya",
        motherTongue: "Hindi", familyType: "Nuclear", familyValues: "Moderate",
        fatherOccupation: "Business", motherOccupation: "Homemaker", siblings: "0",
        education: "MBA", occupation: "Business Analyst", income: "10-12 LPA",
        location: "Chennai", ageMin: 25, ageMax: 30,
        prefReligion: "Hindu", prefCaste: "Any", prefEducation: "Any",
        prefOccupation: "Any", prefLocation: "Any",
        phone: "9876543213", email: "rahul@example.com",
        about: "Career-focused and positive person who enjoys sports and travelling.",
        status: "Active", image: "", createdAt: "2026-11-26"
    },
    {
        id: 1005, name: "Ananya R", gender: "Female", dob: "2000-01-05",
        maritalStatus: "Never Married", religion: "Hindu", caste: "Any",
        motherTongue: "Tamil", familyType: "Nuclear", familyValues: "Moderate",
        fatherOccupation: "Private Employee", motherOccupation: "Homemaker", siblings: "1",
        education: "B.Tech", occupation: "Student", income: "Not Applicable",
        location: "Erode", ageMin: 25, ageMax: 30,
        prefReligion: "Any", prefCaste: "Any", prefEducation: "Any",
        prefOccupation: "Any", prefLocation: "Tamil Nadu",
        phone: "9876543214", email: "ananya@example.com",
        about: "Creative and curious individual who enjoys learning and exploring technology.",
        status: "Active", image: "", createdAt: "2026-11-28"
    },
    {
        id: 1006, name: "Karthik Raj", gender: "Male", dob: "1997-11-18",
        maritalStatus: "Never Married", religion: "Hindu", caste: "Any",
        motherTongue: "Tamil", familyType: "Joint", familyValues: "Traditional",
        fatherOccupation: "Government Employee", motherOccupation: "Teacher", siblings: "1",
        education: "M.Sc", occupation: "Financial Analyst", income: "8-10 LPA",
        location: "Madurai", ageMin: 24, ageMax: 29,
        prefReligion: "Hindu", prefCaste: "Any", prefEducation: "Any",
        prefOccupation: "Any", prefLocation: "Tamil Nadu",
        phone: "9876543215", email: "karthik@example.com",
        about: "Responsible and family-oriented individual who enjoys sports and music.",
        status: "Active", image: "", createdAt: "2026-11-29"
    }
];

const defaultData = {
    clients: defaultClients,
    inquiries: [
        { id: 2001, clientId: 1001, from: "Arjun Kumar", subject: "Profile Interest", message: "I am interested in viewing this profile.", status: "Pending", date: "2026-12-01" },
        { id: 2002, clientId: 1002, from: "Priya Sharma", subject: "Match Request", message: "Would like to know more about this match.", status: "Approved", date: "2026-12-02" },
        { id: 2003, clientId: 1003, from: "Rahul Verma", subject: "Profile Enquiry", message: "Please share additional profile details.", status: "Pending", date: "2026-12-03" }
    ],
    messages: [
        { id: 3001, sender: "Priya Sharma", role: "Client", message: "Hello, I would like to know about my suggested matches.", date: "2026-12-04 10:30 AM" },
        { id: 3002, sender: "Bureau Admin", role: "Staff", message: "Certainly! We have found some compatible profiles for you.", date: "2026-12-04 11:00 AM" }
    ],
    stories: [
        { id: 4001, couple: "Aarav & Nisha", date: "2026-10-12", location: "Chennai", story: "They connected through MatrimonyHub and discovered shared values, interests and life goals. Their families happily celebrated their wedding.", image: "" },
        { id: 4002, couple: "Vikram & Sneha", date: "2026-09-25", location: "Coimbatore", story: "A beautiful journey that began with a profile recommendation and grew into a lifelong partnership.", image: "" },
        { id: 4003, couple: "Aditya & Kavya", date: "2026-08-18", location: "Bangalore", story: "Their families connected through our bureau and found a wonderful match built on trust and understanding.", image: "" }
    ],
    matches: [],
    notifications: [
        { id: 5001, title: "Welcome to MatrimonyHub", message: "Your bureau management dashboard is ready.", date: "2026-12-01", read: false }
    ],
    // Accounts are created through the Create Account form.
    users: [],
    darkMode: false,
    loggedIn: false,
    currentUser: null,
    gallery: []
};

let data = loadData();
let currentPage = "dashboard";
let selectedClientId = null;
let registrationStep = 1;
let registrationDraft = {};
let directorySearch = "";
let directoryStatus = "All";
let directoryGender = "All";
let matchClientId = null;

// DATA MANAGEMENT

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            const merged = { ...structuredClone(defaultData), ...parsed };

            // Ensure all collections exist even if older saved data is incomplete.
            ["clients", "inquiries", "messages", "stories", "matches", "notifications", "users", "gallery"]
                .forEach(key => {
                    if (!Array.isArray(merged[key])) merged[key] = [];
                });

            // Remove the old hard-coded demo admin account, if it exists in saved data.
            merged.users = merged.users.filter(user =>
                !(String(user.email || "").trim().toLowerCase() === "admin@matrimonyhub.com" &&
                  user.password === "admin123" &&
                  user.name === "Bureau Admin")
            );

            // If the removed legacy demo admin was the active session, return to login.
            if (merged.currentUser &&
                String(merged.currentUser.email || "").trim().toLowerCase() === "admin@matrimonyhub.com") {
                merged.loggedIn = false;
                merged.currentUser = null;
            }
            return merged;
        }
    } catch (error) {
        console.error("Could not load saved data", error);
    }
    return structuredClone(defaultData);
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function nextId(collection) {
    return Math.max(0, ...collection.map(item => Number(item.id) || 0)) + 1;
}

function today() {
    return new Date().toISOString().slice(0, 10);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;",
        '"': "&quot;", "'": "&#39;"
    })[char]);
}

function initials(name) {
    return String(name || "?").split(" ").filter(Boolean).slice(0, 2).map(word => word[0]).join("").toUpperCase();
}

function calculateAge(dob) {
    if (!dob) return 0;
    const birth = new Date(dob);
    if (Number.isNaN(birth.getTime())) return 0;
    const now = new Date();
    let age = now.getFullYear() - birth.getFullYear();
    if (now.getMonth() < birth.getMonth() ||
        (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) age--;
    return age;
}

function formatDate(date) {
    if (!date) return "—";
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric"
    });
}

function notify(title, message, read = false) {
    data.notifications.unshift({
        id: nextId(data.notifications), title, message,
        date: new Date().toLocaleString("en-IN"), read
    });
    data.notifications = data.notifications.slice(0, 50);
    saveData();
}

function toast(message, type = "success") {
    let container = document.querySelector(".toast-container");
    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";
        document.body.appendChild(container);
    }
    const item = document.createElement("div");
    item.className = `toast ${type}`;
    const icon = type === "error" ? "fa-circle-exclamation" :
        type === "warning" ? "fa-triangle-exclamation" : "fa-circle-check";
    item.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHTML(message)}</span>`;
    container.appendChild(item);
    setTimeout(() => item.remove(), 3500);
}

function statusClass(status) {
    return String(status || "").toLowerCase().replace(/\s+/g, "-");
}

function statusBadge(status) {
    return `<span class="status-badge status-${statusClass(status)}">${escapeHTML(status)}</span>`;
}

function clientById(id) {
    return data.clients.find(client => client.id === Number(id));
}

function avatar(client, extraClass = "") {
    if (client?.image) {
        return `<div class="table-avatar ${extraClass}"><img src="${client.image}" alt="${escapeHTML(client.name)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%"></div>`;
    }
    return `<div class="table-avatar ${extraClass}">${escapeHTML(initials(client?.name))}</div>`;
}
// MATCHMAKING ENGINE

function compatibilityScore(a, b) {
    if (!a || !b || a.gender === b.gender) return 0;

    let score = 0;
    let total = 0;

    function compare(weight, condition) {
        total += weight;
        if (condition) score += weight;
    }

    const ageA = calculateAge(a.dob);
    const ageB = calculateAge(b.dob);

    compare(25,
        ageB >= Number(a.ageMin || 18) && ageB <= Number(a.ageMax || 60) &&
        ageA >= Number(b.ageMin || 18) && ageA <= Number(b.ageMax || 60)
    );

    compare(20,
        (!a.prefReligion || a.prefReligion === "Any" || a.prefReligion === b.religion) &&
        (!b.prefReligion || b.prefReligion === "Any" || b.prefReligion === a.religion)
    );

    compare(15,
        (!a.prefCaste || a.prefCaste === "Any" || a.prefCaste === b.caste) &&
        (!b.prefCaste || b.prefCaste === "Any" || b.prefCaste === a.caste)
    );

    compare(15,
        (!a.prefEducation || a.prefEducation === "Any" || a.prefEducation === b.education) &&
        (!b.prefEducation || b.prefEducation === "Any" || b.prefEducation === a.education)
    );

    compare(10,
        (!a.prefOccupation || a.prefOccupation === "Any" ||
            b.occupation.toLowerCase().includes(a.prefOccupation.toLowerCase())) &&
        (!b.prefOccupation || b.prefOccupation === "Any" ||
            a.occupation.toLowerCase().includes(b.prefOccupation.toLowerCase()))
    );

    compare(10,
        (!a.prefLocation || a.prefLocation === "Any" ||
            b.location.toLowerCase().includes(a.prefLocation.toLowerCase()) ||
            a.prefLocation.toLowerCase().includes(b.location.toLowerCase())) &&
        (!b.prefLocation || b.prefLocation === "Any" ||
            a.location.toLowerCase().includes(b.prefLocation.toLowerCase()) ||
            b.prefLocation.toLowerCase().includes(a.location.toLowerCase()))
    );

    compare(5, a.motherTongue === b.motherTongue);

    return Math.round((score / total) * 100);
}

function generateMatches() {
    const eligible = data.clients.filter(c => c.status === "Active");
    const results = [];

    eligible.forEach(client => {
        eligible.forEach(other => {
            if (client.id === other.id || client.gender === other.gender) return;

            const alreadyAdded = results.some(m =>
                (m.clientId === client.id && m.matchedId === other.id) ||
                (m.clientId === other.id && m.matchedId === client.id)
            );

            if (alreadyAdded) return;

            const score = compatibilityScore(client, other);
            if (score >= 25) {
                results.push({
                    id: results.length + 1,
                    clientId: client.id,
                    matchedId: other.id,
                    score,
                    status: "Suggested",
                    date: today()
                });
            }
        });
    });

    data.matches = results.sort((a, b) => b.score - a.score);
    saveData();
    return results;
}
function renderMatchTable(matches) {
    if (!matches || matches.length === 0) {
        return `<p style="padding:20px;text-align:center;color:#777;">
            No matchmaking suggestions available yet.
        </p>`;
    }

    const safeText = value => String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

    const rows = matches.map(match => {
        const client = data.clients.find(c =>
            String(c.id) === String(match.clientId)
        );

        const matchedClient = data.clients.find(c =>
            String(c.id) === String(match.matchedId)
        );

        return `
            <tr>
                <td>${safeText(client?.name || "Unknown Client")}</td>
                <td>${safeText(matchedClient?.name || "Unknown Client")}</td>
                <td><strong>${safeText(match.score)}%</strong></td>
                <td>${safeText(match.status || "Suggested")}</td>
                <td>${safeText(match.date || "-")}</td>
            </tr>
        `;
    }).join("");

    return `
        <div style="width:100%;overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;text-align:left;">
                <thead>
                    <tr style="background:#D6EAF8;">
                        <th style="padding:12px;">Client</th>
                        <th style="padding:12px;">Suggested Match</th>
                        <th style="padding:12px;">Compatibility</th>
                        <th style="padding:12px;">Status</th>
                        <th style="padding:12px;">Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows}
                </tbody>
            </table>
        </div>
    `;
}
// APPLICATION SHELL

function renderApp() {
    if (!data.loggedIn) {
        renderLogin();
        return;
    }

    document.body.classList.toggle("dark-mode", data.darkMode);

    document.getElementById("app").innerHTML = `
        <div class="app-layout">
            <aside class="sidebar" id="sidebar">
                <div class="brand">
                    <div class="brand-icon"><i class="fa-solid fa-heart"></i></div>
                    <div>
                        <div class="brand-name">MatrimonyHub</div>
                        <small>Marriage Bureau</small>
                    </div>
                </div>
                <div class="sidebar-content">
                    ${renderNavigation()}
                </div>
                <div class="sidebar-footer">
                    <div class="sidebar-user">
                        <div class="user-avatar">${escapeHTML(initials(data.currentUser?.name || "Admin"))}</div>
                        <div class="user-info">
                            <strong>${escapeHTML(data.currentUser?.name || "Bureau Admin")}</strong>
                            <small>${escapeHTML(data.currentUser?.role || "Staff")}</small>
                        </div>
                    </div>
                </div>
            </aside>

            <div class="sidebar-overlay" id="sidebarOverlay" onclick="toggleSidebar()"></div>

            <main class="main-content">
                <header class="topbar">
                    <div class="topbar-left">
                        <button class="icon-button" onclick="toggleSidebar()" aria-label="Toggle menu">
                            <i class="fa-solid fa-bars"></i>
                        </button>
                        <div>
                            <h2>${escapeHTML(pageTitle())}</h2>
                            <div class="topbar-subtitle">Welcome to your marriage bureau workspace</div>
                        </div>
                    </div>
                    <div class="topbar-actions">
                        <button class="icon-button" onclick="showNotifications()" title="Notifications">
                            <i class="fa-regular fa-bell"></i>
                            ${data.notifications.some(n => !n.read) ? '<span class="notification-dot"></span>' : ""}
                        </button>
                        <button class="icon-button" onclick="toggleDarkMode()" title="Toggle dark mode">
                            <i class="fa-solid ${data.darkMode ? "fa-sun" : "fa-moon"}"></i>
                        </button>
                        <button class="icon-button" onclick="logout()" title="Logout">
                            <i class="fa-solid fa-right-from-bracket"></i>
                        </button>
                    </div>
                </header>

                <section class="page-content" id="pageContent">
                    ${renderPage()}
                </section>
            </main>
            <div class="toast-container"></div>
        </div>
    `;
}

function renderNavigation() {
    let html = "";
    let previousGroup = "";
    navItems.forEach(item => {
        if (item.group !== previousGroup) {
            html += `<div class="nav-label">${item.group}</div><ul class="nav-links">`;
            previousGroup = item.group;
        }
        html += `
            <li>
                <button class="nav-link ${currentPage === item.id ? "active" : ""}" onclick="navigate('${item.id}')">
                    <i class="fa-solid ${item.icon}"></i>
                    <span>${item.label}</span>
                </button>
            </li>`;
        const next = navItems[navItems.indexOf(item) + 1];
        if (!next || next.group !== item.group) html += "</ul>";
    });
    return html;
}

function pageTitle() {
    if (currentPage === "profile") return "Client Profile";
    const item = navItems.find(n => n.id === currentPage);
    return item ? item.label : "Dashboard";
}

function navigate(page) {
    currentPage = page;
    if (page !== "registration") registrationStep = 1;
    renderApp();
}

function toggleSidebar() {
    document.getElementById("sidebar")?.classList.toggle("open");
    document.getElementById("sidebarOverlay")?.classList.toggle("show");
}

function toggleDarkMode() {
    data.darkMode = !data.darkMode;
    saveData();
    renderApp();
}

function logout() {
    data.loggedIn = false;
    data.currentUser = null;
    saveData();
    renderApp();
}

function renderPage() {
    switch (currentPage) {
        case "dashboard": return renderDashboard();
        case "clients": return renderClients();
        case "registration": return renderRegistration();
        case "profile": return renderProfile();
        case "matches": return renderMatches();
        case "inquiries": return renderInquiries();
        case "messages": return renderMessages();
        case "stories": return renderStories();
        case "gallery": return renderGallery();
        case "reports": return renderReports();
        default: return renderDashboard();
    }
}

// LOGIN AND REGISTER

function renderLogin(message = "") {
    document.body.classList.remove("dark-mode");
    document.getElementById("app").innerHTML = `
        <div class="auth-page">
            <div class="auth-banner">
                <div class="brand" style="padding:0;border:0;margin-bottom:40px">
                    <div class="brand-icon" style="background:white;color:#1A5276">
                        <i class="fa-solid fa-heart"></i>
                    </div>
                    <div class="brand-name" style="color:white">MatrimonyHub</div>
                </div>
                <h1>Bringing Hearts Together, Building Forever.</h1>
                <p>A trusted space for meaningful connections. Manage client profiles, discover compatible matches and celebrate beautiful beginnings.</p>
                <p><i class="fa-solid fa-shield-heart"></i> Trust · Compatibility · Togetherness</p>
            </div>
            <div class="auth-form-wrap">
                <form class="auth-form" id="loginForm" onsubmit="handleLogin(event)">
                    <h2>Welcome Back</h2>
                    <p>Sign in to your MatrimonyHub account.</p>
                    <div class="form-group">
                        <label for="loginEmail">Email Address</label>
                        <input class="form-control" id="loginEmail" name="email" type="email" placeholder="Enter your email" autocomplete="username" required>
                    </div>
                    <div class="form-group">
                        <label for="loginPassword">Password</label>
                        <input class="form-control" id="loginPassword" name="password" type="password" placeholder="Enter your password" autocomplete="current-password" required>
                    </div>
                    <button class="btn btn-primary" type="submit">Sign In <i class="fa-solid fa-arrow-right"></i></button>
                    <p style="margin-top:18px;text-align:center">
                        Don't have an account?
                                                <a href="#" onclick="showAuthRegister(event)" style="color:var(--primary);font-weight:800">Create account</a>
                    </p>
                    ${message ? `<p class="auth-feedback" role="status">${escapeHTML(message)}</p>` : ""}
                </form>
            </div>
        </div>
        <div class="toast-container"></div>
    `;
}

function handleLogin(event) {
    event.preventDefault();

    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    if (!emailInput || !passwordInput) return;

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const user = (data.users || []).find(account =>
        String(account.email || "").trim().toLowerCase() === email &&
        account.password === password
    );

    if (!user) {
        const emailExists = (data.users || []).some(account =>
            String(account.email || "").trim().toLowerCase() === email
        );
        toast(emailExists ? "Incorrect password. Please enter the password used when you registered." : "Account not found. Please create an account first.", "error");
        return;
    }

    data.loggedIn = true;
    data.currentUser = {
        name: user.name || "Staff",
        email: user.email,
        role: user.role || "Staff"
    };
    saveData();
    currentPage = "dashboard";
    renderApp();
    toast("Welcome back, " + (user.name || "Staff") + "!");
}

function showAuthRegister(event) {
    if (event) event.preventDefault();
    const formWrap = document.querySelector(".auth-form-wrap");
    if (!formWrap) return;

    formWrap.innerHTML = `
        <form class="auth-form" id="registerForm" onsubmit="handleAuthRegister(event)">
            <h2>Create Account</h2>
            <p>Register your bureau staff account.</p>
            <div class="form-group">
                <label for="authName">Full Name</label>
                <input class="form-control" id="authName" name="name" type="text" placeholder="Enter your full name" autocomplete="name" required>
            </div>
            <div class="form-group">
                <label for="authEmail">Email Address</label>
                <input class="form-control" id="authEmail" name="email" type="email" placeholder="Enter your email" autocomplete="email" required>
            </div>
            <div class="form-group">
                <label for="authPassword">Password</label>
                <input class="form-control" id="authPassword" name="password" type="password" placeholder="Create a password" minlength="6" autocomplete="new-password" required>
            </div>
            <button class="btn btn-primary" type="submit">Create Account</button>
            <p style="margin-top:18px;text-align:center">
                Already registered?
                <a href="#" onclick="renderLogin()" style="color:var(--primary);font-weight:800">Sign in</a>
            </p>
        </form>`;
}

function handleAuthRegister(event) {
    event.preventDefault();

    const name = document.getElementById("authName")?.value.trim() || "";
    const email = document.getElementById("authEmail")?.value.trim().toLowerCase() || "";
    const password = document.getElementById("authPassword")?.value || "";

    if (!name || !email || !password) {
        toast("Please fill in all fields.", "error");
        return;
    }

    if (password.length < 6) {
        toast("Password must contain at least 6 characters.", "error");
        return;
    }

    if ((data.users || []).some(account =>
        String(account.email || "").trim().toLowerCase() === email
    )) {
        toast("An account with this email already exists. Please sign in.", "error");
        return;
    }

    data.users.push({ name, email, password, role: "Staff" });
    data.loggedIn = false;
    data.currentUser = null;
    saveData();

    // Registration finishes first. The user must sign in separately.
    renderLogin("Account created successfully. Please sign in with your new email and password.");
    toast("Account created successfully. Please sign in.");
}

// DASHBOARD

function renderDashboard() {
    const active = data.clients.filter(c => c.status === "Active").length;
    const pending = data.inquiries.filter(i => i.status === "Pending").length;
    const matches = generateMatches();
    const successful = data.stories.length;

    return `
        <div class="page-heading">
            <div>
                <h1>Dashboard Overview</h1>
                <p>Monitor your bureau activity and meaningful connections.</p>
            </div>
            <button class="btn btn-primary" onclick="navigate('registration')">
                <i class="fa-solid fa-plus"></i> Register New Client
            </button>
        </div>

        <div class="stats-grid">
            ${statCard("Total Clients", data.clients.length, "fa-users", "", "Registered profiles")}
            ${statCard("Active Clients", active, "fa-user-check", "green", "Currently active")}
            ${statCard("Active Matches", matches.length, "fa-heart", "pink", "Suggested matches")}
            ${statCard("Inquiries", data.inquiries.length, "fa-envelope", "orange", pending + " awaiting response")}
        </div>

        <div class="dashboard-grid">
            <div class="panel">
                <div class="panel-header">
                    <div><h3>Recent Client Registrations</h3><p>Latest profiles added to the bureau</p></div>
                    <a href="#" onclick="navigate('clients')">View All</a>
                </div>
                ${renderClientTable(data.clients.slice().sort((a,b)=>b.id-a.id).slice(0,5))}
            </div>
            <div class="panel">
                <div class="panel-header">
                    <div><h3>Quick Actions</h3><p>Manage your bureau efficiently</p></div>
                </div>
                <div class="quick-actions">
                    ${quickAction("fa-user-plus","Register Client","Add a new profile","registration")}
                    ${quickAction("fa-heart","Find Matches","Explore compatibility","matches")}
                    ${quickAction("fa-envelope-open-text","Inquiries","Review interests","inquiries")}
                    ${quickAction("fa-chart-column","View Reports","Analyze performance","reports")}
                </div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="panel">
                <div class="panel-header">
                    <div><h3>Matchmaking Snapshot</h3><p>Top compatible suggestions</p></div>
                    <a href="#" onclick="navigate('matches')">View Matches</a>
                </div>
                ${matches.length ? renderMatchTable(matches.slice(0,5)) : emptyState("fa-heart","No matches yet","Register more clients to discover compatible profiles.")}
            </div>
            <div class="panel">
                <div class="panel-header">
                    <div><h3>Bureau Summary</h3><p>Current activity overview</p></div>
                </div>
                ${summaryRow("Total Success Stories", successful)}
                ${summaryRow("Pending Inquiries", pending)}
                ${summaryRow("Inactive Clients", data.clients.filter(c=>c.status==="Inactive").length)}
                ${summaryRow("Total Messages", data.messages.length)}
                ${summaryRow("Suggested Matches", matches.length)}
            </div>
        </div>
    `;
}

function statCard(label, value, icon, color, note) {
    return `
        <div class="stat-card">
            <div class="stat-top">
                <span class="stat-label">${label}</span>
                <div class="stat-icon ${color}"><i class="fa-solid ${icon}"></i></div>
            </div>
            <div class="stat-value">${value}</div>
            <div class="stat-note">${note}</div>
        </div>`;
}

function quickAction(icon, title, desc, page) {
    return `
        <button class="quick-action" onclick="navigate('${page}')">
            <i class="fa-solid ${icon}"></i>
            <strong>${title}</strong>
            <small>${desc}</small>
        </button>`;
}

function summaryRow(label, value) {
    return `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line);font-size:11px">
            <span style="color:var(--muted)">${label}</span>
            <strong>${value}</strong>
        </div>`;
}

function emptyState(icon, title, message) {
    return `
        <div class="empty-state">
            <i class="fa-solid ${icon}"></i>
            <h3>${title}</h3>
            <p>${message}</p>
        </div>`;
}

// CLIENT DIRECTORY

function renderClients() {
    const clients = data.clients.filter(c => {
        const query = directorySearch.toLowerCase();
        const matchesSearch = !query ||
            c.name.toLowerCase().includes(query) ||
            c.email.toLowerCase().includes(query) ||
            c.location.toLowerCase().includes(query) ||
            String(c.id).includes(query);
        const matchesStatus = directoryStatus === "All" || c.status === directoryStatus;
        const matchesGender = directoryGender === "All" || c.gender === directoryGender;
        return matchesSearch && matchesStatus && matchesGender;
    });

    return `
        <div class="page-heading">
            <div><h1>Client Directory</h1><p>Search, view and manage all registered client profiles.</p></div>
            <button class="btn btn-primary" onclick="navigate('registration')"><i class="fa-solid fa-plus"></i> Add Client</button>
        </div>
        <div class="panel">
            <div class="filter-bar">
                <div class="search-box">
                    <i class="fa-solid fa-search"></i>
                    <input class="form-control" placeholder="Search name, email, location or ID..." value="${escapeHTML(directorySearch)}" oninput="directorySearch=this.value;refreshClientTable()">
                </div>
                <select class="form-control filter-select" onchange="directoryStatus=this.value;refreshClientTable()">
                    ${["All","Active","Inactive","On Hold","Married"].map(s=>`<option ${directoryStatus===s?"selected":""}>${s}</option>`).join("")}
                </select>
                <select class="form-control filter-select" onchange="directoryGender=this.value;refreshClientTable()">
                    ${["All","Male","Female"].map(s=>`<option ${directoryGender===s?"selected":""}>${s}</option>`).join("")}
                </select>
            </div>
            <div id="clientTableArea">${renderClientTable(clients, true)}</div>
        </div>`;
}

function refreshClientTable() {
    const area = document.getElementById("clientTableArea");
    if (!area) return;
    const clients = data.clients.filter(c => {
        const q = directorySearch.toLowerCase();
        return (!q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.location.toLowerCase().includes(q) || String(c.id).includes(q)) &&
            (directoryStatus === "All" || c.status === directoryStatus) &&
            (directoryGender === "All" || c.gender === directoryGender);
    });
        area.innerHTML = renderClientTable(clients, true);
}

function renderClientTable(clients, showActions = false) {
    if (!clients.length) return emptyState("fa-users","No clients found","Try changing your search or filter.");
    return `
        <div class="table-wrapper">
            <table>
                <thead><tr>
                    <th>Client</th><th>Age / Gender</th><th>Education</th><th>Location</th><th>Status</th>
                    ${showActions ? "<th>Actions</th>" : ""}
                </tr></thead>
                <tbody>
                    ${clients.map(c=>`
                        <tr>
                            <td>
                                <div class="table-person">
                                    ${avatar(c)}
                                    <div><strong>${escapeHTML(c.name)}</strong><small>ID: MH${c.id}</small></div>
                                </div>
                            </td>
                            <td>${calculateAge(c.dob)} / ${escapeHTML(c.gender)}</td>
                            <td>${escapeHTML(c.education)}</td>
                            <td>${escapeHTML(c.location)}</td>
                            <td>${statusBadge(c.status)}</td>
                            ${showActions ? `<td><button class="btn btn-light btn-sm" onclick="viewProfile(${c.id})"><i class="fa-regular fa-eye"></i> View</button></td>` : ""}
                        </tr>`).join("")}
                </tbody>
            </table>
        </div>`;
}

// MULTI-STEP CLIENT REGISTRATION

function renderRegistration() {
    const stepNames = ["Personal", "Family", "Education & Career", "Preferences"];
    return `
        <div class="page-heading">
            <div><h1>Client Registration</h1><p>Create a complete matchmaking profile in four simple steps.</p></div>
            <button class="btn btn-outline" onclick="navigate('clients')"><i class="fa-solid fa-arrow-left"></i> Back to Directory</button>
        </div>
        <div class="panel">
            <div class="steps">
                ${stepNames.map((s,i)=>`
                    <div class="step ${registrationStep===i+1?"active":registrationStep>i+1?"completed":""}">
                        <span class="step-number">${registrationStep>i+1?'<i class="fa-solid fa-check"></i>':i+1}</span>
                        <span>${s}</span>
                    </div>`).join("")}
            </div>
            <form id="registrationForm" onsubmit="handleRegistration(event)">
                ${registrationStep===1 ? personalFields() : ""}
                ${registrationStep===2 ? familyFields() : ""}
                ${registrationStep===3 ? careerFields() : ""}
                ${registrationStep===4 ? preferenceFields() : ""}
                <div class="form-actions">
                    ${registrationStep>1?'<button type="button" class="btn btn-outline" onclick="previousRegistrationStep()">Previous</button>':""}
                    <button type="submit" class="btn btn-primary">
                        ${registrationStep===4?"Complete Registration":"Continue"}
                        <i class="fa-solid ${registrationStep===4?"fa-check":"fa-arrow-right"}"></i>
                    </button>
                </div>
            </form>
        </div>`;
}

function field(label, name, type = "text", required = false, placeholder = "", options = null, value = "") {
    const req = required ? "required" : "";
    const val = escapeHTML(value ?? "");
    let control = "";
    if (options) {
        control = `<select class="form-control" name="${name}" ${req}>
            <option value="">Select ${label}</option>
            ${options.map(o=>`<option value="${escapeHTML(o)}" ${val===o?"selected":""}>${escapeHTML(o)}</option>`).join("")}
        </select>`;
    } else if (type === "textarea") {
        control = `<textarea class="form-control" name="${name}" placeholder="${placeholder}" ${req}>${val}</textarea>`;
    } else {
        control = `<input class="form-control" name="${name}" type="${type}" value="${val}" placeholder="${placeholder}" ${req}>`;
    }
    return `<div class="form-group"><label>${label} ${required?'<span>*</span>':""}</label>${control}</div>`;
}

function personalFields() {
    const d = registrationDraft;
    return `
        <h3 class="section-title">Personal Information</h3>
        <div class="form-grid">
            ${field("Full Name","name","text",true,"Enter full name",null,d.name)}
            ${field("Gender","gender","select",true,"",["Male","Female","Other"],d.gender)}
            ${field("Date of Birth","dob","date",true,"",null,d.dob)}
            ${field("Marital Status","maritalStatus","select",true,"",["Never Married","Divorced","Widowed","Awaiting Divorce"],d.maritalStatus)}
            ${field("Religion","religion","select",true,"",["Hindu","Muslim","Christian","Sikh","Buddhist","Jain","Other"],d.religion)}
            ${field("Caste","caste","text",false,"Enter caste",null,d.caste)}
            ${field("Mother Tongue","motherTongue","select",true,"",["Tamil","English","Hindi","Telugu","Malayalam","Kannada","Bengali","Marathi","Other"],d.motherTongue)}
            ${field("Phone Number","phone","tel",true,"10-digit phone number",null,d.phone)}
            ${field("Email Address","email","email",true,"example@email.com",null,d.email)}
            ${field("Current Location","location","text",true,"City / State",null,d.location)}
            ${field("About the Client","about","textarea",false,"Write a short introduction...",null,d.about)}
        </div>`;
}

function familyFields() {
    const d = registrationDraft;
    return `
        <h3 class="section-title">Family Details</h3>
        <div class="form-grid">
            ${field("Family Type","familyType","select",true,"",["Nuclear","Joint","Extended"],d.familyType)}
            ${field("Family Values","familyValues","select",true,"",["Traditional","Moderate","Liberal"],d.familyValues)}
            ${field("Father's Occupation","fatherOccupation","text",true,"Enter occupation",null,d.fatherOccupation)}
            ${field("Mother's Occupation","motherOccupation","text",true,"Enter occupation",null,d.motherOccupation)}
            ${field("Number of Siblings","siblings","number",true,"Enter number",null,d.siblings)}
        </div>`;
}

function careerFields() {
    const d = registrationDraft;
    return `
        <h3 class="section-title">Education & Career</h3>
        <div class="form-grid">
            ${field("Education Level","education","select",true,"",["High School","Diploma","Bachelor's Degree","B.Tech","B.E.","B.Sc","B.Com","B.A.","BBA","MBA","M.Tech","M.Sc","M.E.","Ph.D","Other"],d.education)}
            ${field("Occupation","occupation","text",true,"Enter occupation",null,d.occupation)}
            ${field("Annual Income","income","select",true,"",["Not Applicable","Below 3 LPA","3-5 LPA","5-8 LPA","8-10 LPA","10-12 LPA","12-15 LPA","15-20 LPA","Above 20 LPA"],d.income)}
            ${field("Working Location","location","text",true,"City / State",null,d.workLocation || d.location)}
        </div>`;
}

function preferenceFields() {
    const d = registrationDraft;
    const religions = ["Any","Hindu","Muslim","Christian","Sikh","Buddhist","Jain","Other"];
    const educations = ["Any","High School","Diploma","Bachelor's Degree","B.Tech","B.E.","B.Sc","B.Com","BBA","MBA","M.Tech","M.Sc","Ph.D"];
    return `
        <h3 class="section-title">Partner Preferences</h3>
        <div class="form-grid">
            ${field("Preferred Minimum Age","ageMin","number",true,"Minimum age",null,d.ageMin || 18)}
            ${field("Preferred Maximum Age","ageMax","number",true,"Maximum age",null,d.ageMax || 40)}
            ${field("Preferred Religion","prefReligion","select",true,"",religions,d.prefReligion || "Any")}
            ${field("Preferred Caste","prefCaste","text",false,"Enter caste or Any",null,d.prefCaste || "Any")}
            ${field("Preferred Education","prefEducation","select",true,"",educations,d.prefEducation || "Any")}
            ${field("Preferred Occupation","prefOccupation","text",false,"Enter occupation or Any",null,d.prefOccupation || "Any")}
            ${field("Preferred Location","prefLocation","text",false,"City, State or Any",null,d.prefLocation || "Any")}
        </div>
        <div style="background:var(--primary-soft);padding:15px;border-radius:10px;margin-top:20px;font-size:11px;color:var(--muted);line-height:1.7">
            <i class="fa-solid fa-circle-info" style="color:var(--primary)"></i>
            These preferences will be used by the matchmaking engine to calculate compatibility scores.
        </div>`;
}

function handleRegistration(event) {
    event.preventDefault();
    const form = new FormData(event.target);
    Object.entries(Object.fromEntries(form.entries())).forEach(([key,value]) => {
        registrationDraft[key] = value.trim();
    });

    if (registrationStep === 1) {
        if (!/^\d{10}$/.test(registrationDraft.phone)) {
            toast("Enter a valid 10-digit phone number.", "error");
            return;
        }
        if (data.clients.some(c => c.email.toLowerCase() === registrationDraft.email.toLowerCase())) {
            toast("A client with this email already exists.", "error");
            return;
        }
        if (calculateAge(registrationDraft.dob) < 18) {
            toast("Client must be at least 18 years old.", "error");
            return;
        }
    }

    if (registrationStep === 3) {
        registrationDraft.workLocation = registrationDraft.location;
    }

    if (registrationStep === 4) {
        const min = Number(registrationDraft.ageMin);
        const max = Number(registrationDraft.ageMax);
        if (min < 18 || max > 100 || min > max) {
            toast("Please enter a valid partner age range.", "error");
            return;
        }

        const client = {
            ...registrationDraft,
            id: nextId(data.clients),
            status: "Active",
            image: "",
            createdAt: today()
        };

        delete client.workLocation;
        data.clients.push(client);
        notify("New client registered", client.name + " has been added to the directory.");
        saveData();

        registrationDraft = {};
        registrationStep = 1;
        navigate("clients");
        toast("Client registered successfully!");
        return;
    }

    registrationStep++;
    renderApp();
}

function previousRegistrationStep() {
    registrationStep = Math.max(1, registrationStep - 1);
    renderApp();
}

// CLIENT PROFILE DETAILS

function viewProfile(id) {
    selectedClientId = Number(id);
    navigate("profile");
}

function renderProfile() {
    const c = clientById(selectedClientId);
    if (!c) return emptyState("fa-user","Client not found","This profile is no longer available.");

    return `
        <div class="page-heading">
            <div><h1>Client Profile</h1><p>Complete personal and matchmaking information.</p></div>
            <button class="btn btn-outline" onclick="navigate('clients')"><i class="fa-solid fa-arrow-left"></i> Back</button>
        </div>
        <div class="panel">
            <div class="profile-header">
                <div class="profile-photo">
                    ${c.image ? `<img src="${c.image}" alt="${escapeHTML(c.name)}">` : `<i class="fa-solid fa-user"></i>`}
                </div>
                <div class="profile-info">
                    <h2>${escapeHTML(c.name)}</h2>
                    <p>Profile ID: MH${c.id} · ${calculateAge(c.dob)} years · ${escapeHTML(c.gender)}</p>
                    <p>${escapeHTML(c.education)} · ${escapeHTML(c.occupation)}</p>
                    <p>${escapeHTML(c.location)} · ${escapeHTML(c.religion)}</p>
                    <div style="margin-top:10px">${statusBadge(c.status)}</div>
                </div>
            </div>

            <div class="section-title">Personal Information</div>
            <div class="detail-grid">
                ${detail("Date of Birth",formatDate(c.dob))}
                ${detail("Marital Status",c.maritalStatus)}
                ${detail("Religion",c.religion)}
                ${detail("Caste",c.caste)}
                ${detail("Mother Tongue",c.motherTongue)}
                ${detail("Phone",c.phone)}
                ${detail("Email",c.email)}
                ${detail("Location",c.location)}
                ${detail("Registration Date",formatDate(c.createdAt))}
            </div>

            <div class="section-title">Family Details</div>
            <div class="detail-grid">
                ${detail("Family Type",c.familyType)}
                ${detail("Family Values",c.familyValues)}
                ${detail("Father's Occupation",c.fatherOccupation)}
                ${detail("Mother's Occupation",c.motherOccupation)}
                ${detail("Number of Siblings",c.siblings)}
                            </div>

            <div class="section-title">Education & Career</div>
            <div class="detail-grid">
                ${detail("Education",c.education)}
                ${detail("Occupation",c.occupation)}
                ${detail("Annual Income",c.income)}
            </div>

            <div class="section-title">Partner Preferences</div>
            <div class="detail-grid">
                ${detail("Preferred Age",`${c.ageMin} - ${c.ageMax}`)}
                ${detail("Religion",c.prefReligion)}
                ${detail("Caste",c.prefCaste)}
                ${detail("Education",c.prefEducation)}
                ${detail("Occupation",c.prefOccupation)}
                ${detail("Location",c.prefLocation)}
            </div>

            <div class="section-title">About</div>
            <p style="font-size:12px;line-height:1.8;color:var(--muted)">${escapeHTML(c.about || "No introduction provided.")}</p>

            <div class="form-actions">
                <button class="btn btn-outline" onclick="changeClientStatus(${c.id})"><i class="fa-solid fa-rotate"></i> Change Status</button>
                <button class="btn btn-primary" onclick="findMatchesFor(${c.id})"><i class="fa-solid fa-heart"></i> Find Matches</button>
            </div>
        </div>`;
}

function detail(label, value) {
    return `<div class="detail-item"><small>${escapeHTML(label)}</small><strong>${escapeHTML(value || "Not provided")}</strong></div>`;
}

function changeClientStatus(id) {
    const c = clientById(id);
    if (!c) return;
    const options = ["Active","Inactive","On Hold","Married"];
    const current = options.indexOf(c.status);
    c.status = options[(current + 1) % options.length];
    saveData();
    renderApp();
    toast("Client status updated to " + c.status + ".");
}

// MATCHMAKING

function findMatchesFor(id) {
    matchClientId = Number(id);
    navigate("matches");
}

function renderMatches() {
    const matches = generateMatches();
    const selected = clientById(matchClientId);
    const filtered = matches.filter(m => !matchClientId || m.clientId === matchClientId || m.matchedId === matchClientId);

    return `
        <div class="page-heading">
            <div><h1>Matchmaking Engine</h1><p>Discover compatible profiles through preference-based matching.</p></div>
            <button class="btn btn-primary" onclick="generateMatches();renderApp();toast('Match suggestions refreshed.')">
                <i class="fa-solid fa-rotate"></i> Generate Matches
            </button>
        </div>
        <div class="panel" style="margin-bottom:20px">
            <div class="filter-bar">
                <div class="search-box">
                    <i class="fa-solid fa-user"></i>
                    <select class="form-control" onchange="matchClientId=Number(this.value)||null;renderApp()">
                        <option value="">All Clients</option>
                        ${data.clients.filter(c=>c.status==="Active").map(c=>`<option value="${c.id}" ${matchClientId===c.id?"selected":""}>${escapeHTML(c.name)}</option>`).join("")}
                    </select>
                </div>
                <span class="status-badge status-active">${filtered.length} Suggestions</span>
            </div>
            <p style="font-size:10px;color:var(--muted);line-height:1.7">
                Compatibility is calculated using age range, religion, caste, education, occupation, location and mother tongue. These are demo suggestions based on profile preferences.
            </p>
        </div>
        ${selected ? `<div class="panel" style="margin-bottom:20px"><strong style="font-size:12px">Showing suggestions related to ${escapeHTML(selected.name)}</strong></div>` : ""}
        <div class="match-grid">
            ${filtered.map(m=>{
                const a=clientById(m.clientId), b=clientById(m.matchedId);
                const other = matchClientId ? (a?.id===matchClientId?b:a) : b;
                const first = matchClientId ? selected : a;
                if (!other || !first) return "";
                return `
                    <div class="match-card">
                        <div class="match-photo">${other.image?`<img src="${other.image}" alt="">`:`<i class="fa-solid fa-user"></i>`}</div>
                        <h3>${escapeHTML(other.name)}</h3>
                        <p>${calculateAge(other.dob)} years · ${escapeHTML(other.location)}</p>
                        <p>${escapeHTML(other.education)} · ${escapeHTML(other.occupation)}</p>
                        <div class="compatibility">${m.score}%</div>
                        <p style="font-weight:800;color:var(--primary)">Compatibility Score</p>
                        <div class="progress-track"><div class="progress-fill" style="width:${m.score}%"></div></div>
                        <p style="margin:12px 0">Suggested for ${escapeHTML(first.name)}</p>
                        <div style="display:flex;justify-content:center;gap:7px;flex-wrap:wrap">
                            <button class="btn btn-light btn-sm" onclick="viewProfile(${other.id})">View Profile</button>
                            <button class="btn btn-primary btn-sm" onclick="createInterest(${first.id},${other.id})">Express Interest</button>
                        </div>
                    </div>`;
            }).join("")}
        </div>
        ${filtered.length===0?emptyState("fa-heart","No compatible matches found","Register more active clients or adjust partner preferences."): ""}
    `;
}

function createInterest(clientId, matchedId) {
    const a = clientById(clientId), b = clientById(matchedId);
    if (!a || !b) return;
    const exists = data.inquiries.some(i=>i.clientId===clientId && i.from===b.name && i.status!=="Rejected");
    if (exists) {
        toast("An interest request already exists.", "warning");
        return;
    }
    data.inquiries.unshift({
        id: nextId(data.inquiries), clientId,
        from: b.name, subject: "Match Interest",
        message: `${b.name} has expressed interest in ${a.name}'s profile.`,
        status: "Pending", date: today()
    });
    notify("New interest received", `${b.name} expressed interest in ${a.name}.`);
    saveData();
    toast("Interest request sent successfully.");
}

// INQUIRIES

function renderInquiries() {
    return `
        <div class="page-heading">
            <div><h1>Inquiries & Interests</h1><p>Review and manage profile interests and client enquiries.</p></div>
            <span class="status-badge status-pending">${data.inquiries.filter(i=>i.status==="Pending").length} Pending</span>
        </div>
        <div class="panel">
            ${data.inquiries.length ? `
                <div class="table-wrapper">
                    <table>
                        <thead><tr><th>Inquiry</th><th>Client</th><th>Message</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                        <tbody>
                            ${data.inquiries.map(i=>`
                                <tr>
                                    <td><strong>${escapeHTML(i.subject)}</strong><small style="display:block;color:var(--muted);margin-top:4px">#${i.id}</small></td>
                                    <td>${escapeHTML(i.from)}</td>
                                    <td style="max-width:240px;line-height:1.6">${escapeHTML(i.message)}</td>
                                    <td>${formatDate(i.date)}</td>
                                    <td>${statusBadge(i.status)}</td>
                                    <td>
                                        ${i.status==="Pending"?`
                                            <button class="btn btn-success btn-sm" onclick="updateInquiry(${i.id},'Approved')"><i class="fa-solid fa-check"></i></button>
                                            <button class="btn btn-danger btn-sm" onclick="updateInquiry(${i.id},'Rejected')"><i class="fa-solid fa-xmark"></i></button>
                                        `:`<button class="btn btn-light btn-sm" onclick="updateInquiry(${i.id},'Pending')">Reopen</button>`}
                                    </td>
                                </tr>`).join("")}
                        </tbody>
                    </table>
                </div>` : emptyState("fa-envelope","No inquiries","New client interests will appear here.")}
        </div>`;
}

function updateInquiry(id, status) {
    const item = data.inquiries.find(i=>i.id===id);
    if (!item) return;
    item.status = status;
    notify("Inquiry updated", `${item.subject} has been ${status.toLowerCase()}.`);
    saveData();
    renderApp();
    toast("Inquiry status updated.");
}

// INTERNAL COMMUNICATION

function renderMessages() {
    return `
        <div class="page-heading">
            <div><h1>Communication Centre</h1><p>Internal messaging and bureau-client communication simulation.</p></div>
            <span class="status-badge status-active">Demo Messaging</span>
        </div>
        <div class="dashboard-grid">
            <div class="panel">
                <div class="panel-header"><div><h3>Message History</h3><p>Messages exchanged in the demo workspace</p></div></div>
                <div class="message-list">
                    ${data.messages.map(m=>`
                        <div class="message-item">
                            <div class="table-avatar">${escapeHTML(initials(m.sender))}</div>
                            <div style="flex:1">
                                <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                                    <strong>${escapeHTML(m.sender)} <span style="color:var(--muted);font-weight:400">· ${escapeHTML(m.role)}</span></strong>
                                    <small style="color:var(--muted)">${escapeHTML(m.date)}</small>
                                </div>
                                <p>${escapeHTML(m.message)}</p>
                            </div>
                        </div>`).join("")}
                </div>
                ${!data.messages.length?emptyState("fa-comments","No messages yet","Send your first message."): ""}
            </div>
            <div class="panel">
                <div class="panel-header"><div><h3>Compose Message</h3><p>Send a message to a registered client</p></div></div>
                <form onsubmit="sendMessage(event)">
                    <div class="form-group" style="margin-bottom:15px">
                        <label>Select Client</label>
                        <select class="form-control" name="clientId" required>
                            <option value="">Choose client</option>
                            ${data.clients.map(c=>`<option value="${c.id}">${escapeHTML(c.name)}</option>`).join("")}
                        </select>
                    </div>
                    <div class="form-group" style="margin-bottom:15px">
                        <label>Message</label>
                        <textarea class="form-control" name="message" placeholder="Write your message..." required></textarea>
                    </div>
                    <button class="btn btn-primary" type="submit"><i class="fa-solid fa-paper-plane"></i> Send Message</button>
                </form>
            </div>
        </div>
        <div class="panel" style="margin-top:20px;font-size:11px;color:var(--muted);line-height:1.7">
            <i class="fa-solid fa-circle-info" style="color:var(--primary)"></i>
            Messages are stored locally in the browser for demonstration. Real-time communication requires a backend messaging service.
        </div>`;
}

function sendMessage(event) {
    event.preventDefault();
    const form = new FormData(event.target);
    const client = clientById(form.get("clientId"));
    const message = String(form.get("message")).trim();
    if (!client || !message) return;

    data.messages.push({
        id: nextId(data.messages),
        sender: data.currentUser?.name || "Bureau Admin",
        role: "Staff",
        message: `To ${client.name}: ${message}`,
        date: new Date().toLocaleString("en-IN")
    });

    notify("Message sent", "A simulated message was sent to " + client.name + ".");
    saveData();
    renderApp();
    toast("Message added to communication history.");
}

// SUCCESS STORIES

function renderStories() {
    return `
        <div class="page-heading">
            <div><h1>Success Stories</h1><p>Celebrate the meaningful connections facilitated by our bureau.</p></div>
            <button class="btn btn-primary" onclick="openStoryForm()"><i class="fa-solid fa-plus"></i> Add Story</button>
        </div>
        <div class="story-grid">
            ${data.stories.map(s=>`
                <div class="story-card">
                    <div class="story-image">${s.image?`<img src="${s.image}" alt="${escapeHTML(s.couple)}">`:'<i class="fa-solid fa-heart"></i>'}</div>
                    <div class="story-body">
                        <h3>${escapeHTML(s.couple)}</h3>
                        <p><i class="fa-regular fa-calendar"></i> ${formatDate(s.date)} · ${escapeHTML(s.location)}</p>
                        <p>${escapeHTML(s.story)}</p>
                        <button class="btn btn-danger btn-sm" style="margin-top:13px" onclick="deleteStory(${s.id})"><i class="fa-solid fa-trash"></i> Remove</button>
                    </div>
                </div>`).join("")}
        </div>
                ${!data.stories.length?emptyState("fa-ring","No success stories yet","Add your first success story."): ""}
        <div class="modal-overlay" id="storyModal" style="display:none">
            <div class="modal">
                <div class="modal-header"><h3>Add Success Story</h3><button class="icon-button" onclick="closeStoryForm()"><i class="fa-solid fa-xmark"></i></button></div>
                <form onsubmit="saveStory(event)">
                    <div class="form-grid">
                        ${field("Couple Names","couple","text",true,"e.g. Aarav & Nisha")}
                        ${field("Wedding Date","date","date",true)}
                        ${field("Location","location","text",true,"City")}
                        ${field("Story Photo","image","file",false)}
                        <div class="form-group full-width">
                            <label>Success Story</label>
                            <textarea class="form-control" name="story" required placeholder="Share their story..."></textarea>
                        </div>
                    </div>
                    <div class="form-actions"><button type="button" class="btn btn-outline" onclick="closeStoryForm()">Cancel</button><button class="btn btn-primary">Save Story</button></div>
                </form>
            </div>
        </div>`;
}

function openStoryForm() {
    document.getElementById("storyModal").style.display = "grid";
}

function closeStoryForm() {
    document.getElementById("storyModal").style.display = "none";
}

function saveStory(event) {
    event.preventDefault();
    const form = event.target;
    const fd = new FormData(form);
    const file = fd.get("image");

    const story = {
        id: nextId(data.stories),
        couple: fd.get("couple").trim(),
        date: fd.get("date"),
        location: fd.get("location").trim(),
        story: fd.get("story").trim(),
        image: ""
    };

    const finish = () => {
        data.stories.unshift(story);
        saveData();
        renderApp();
        toast("Success story added.");
    };

    if (file && file.size) {
        if (file.size > 1024 * 1024) {
            toast("Please choose an image smaller than 1 MB.", "error");
            return;
        }
        const reader = new FileReader();
        reader.onload = () => { story.image = reader.result; finish(); };
        reader.readAsDataURL(file);
    } else finish();
}

function deleteStory(id) {
    data.stories = data.stories.filter(s=>s.id!==id);
    saveData();
    renderApp();
    toast("Success story removed.");
}

// PHOTO GALLERY

function renderGallery() {
    const images = data.gallery;
    return `
        <div class="page-heading">
            <div><h1>Photo Gallery</h1><p>Manage client profile photos in the local demo gallery.</p></div>
            <label class="btn btn-primary" for="galleryUpload"><i class="fa-solid fa-upload"></i> Upload Photos</label>
            <input id="galleryUpload" type="file" accept="image/*" multiple hidden onchange="uploadGallery(event)">
        </div>
        <div class="panel">
            <div class="story-grid">
                ${images.map(img=>`
                    <div class="story-card">
                        <div class="story-image"><img src="${img.url}" alt="${escapeHTML(img.name)}"></div>
                        <div class="story-body">
                            <strong style="font-size:11px">${escapeHTML(img.name)}</strong>
                            <button class="btn btn-danger btn-sm" style="margin-top:10px" onclick="deleteGalleryImage(${img.id})"><i class="fa-solid fa-trash"></i> Delete</button>
                        </div>
                    </div>`).join("")}
            </div>
            ${!images.length?emptyState("fa-images","Your gallery is empty","Upload a few profile images to build your gallery."): ""}
        </div>
        <div class="panel" style="margin-top:18px;font-size:11px;color:var(--muted);line-height:1.7">
            <i class="fa-solid fa-circle-info" style="color:var(--primary)"></i>
            Gallery images are stored in browser Local Storage for this frontend demonstration. Avoid uploading large or sensitive images.
        </div>`;
}

function uploadGallery(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const totalSize = files.reduce((sum,file)=>sum+file.size,0);
    if (totalSize > 2 * 1024 * 1024) {
        toast("Please select images with a combined size below 2 MB.", "error");
        event.target.value = "";
        return;
    }

    let completed = 0;
    files.forEach(file=>{
        if (!file.type.startsWith("image/")) {
            completed++;
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            data.gallery.push({id:nextId(data.gallery),name:file.name,url:reader.result});
            completed++;
            if (completed === files.length) {
                saveData();
                renderApp();
                toast("Gallery images uploaded.");
            }
        };
        reader.readAsDataURL(file);
    });
}

function deleteGalleryImage(id) {
    data.gallery = data.gallery.filter(i=>i.id!==id);
    saveData();
    renderApp();
    toast("Gallery image deleted.");
}

// REPORTS AND ANALYTICS

function renderReports() {
    const total = data.clients.length || 1;
    const males = data.clients.filter(c=>c.gender==="Male").length;
    const females = data.clients.filter(c=>c.gender==="Female").length;
    const active = data.clients.filter(c=>c.status==="Active").length;
    const married = data.clients.filter(c=>c.status==="Married").length;
    const religionCounts = countBy(data.clients,"religion");
    const educationCounts = countBy(data.clients,"education");

    return `
        <div class="page-heading">
            <div><h1>Reports & Analytics</h1><p>Analyze client demographics, matches and bureau performance.</p></div>
            <button class="btn btn-primary" onclick="exportCSV()"><i class="fa-solid fa-file-csv"></i> Export Client CSV</button>
        </div>
        <div class="stats-grid">
            ${statCard("Total Clients",data.clients.length,"fa-users","","All registrations")}
            ${statCard("Male Profiles",males,"fa-user","green","Registered male clients")}
            ${statCard("Female Profiles",females,"fa-user","pink","Registered female clients")}
            ${statCard("Successful Stories",data.stories.length,"fa-ring","orange","Featured stories")}
        </div>
        <div class="report-grid">
            <div class="panel">
                <div class="panel-header"><div><h3>Client Status Distribution</h3><p>Current profile status</p></div></div>
                ${["Active","Inactive","On Hold","Married"].map(s=>{
                    const count=data.clients.filter(c=>c.status===s).length;
                    return reportBar(s,count,total);
                }).join("")}
            </div>
            <div class="panel">
                <div class="panel-header"><div><h3>Religion Distribution</h3><p>Registered client demographics</p></div></div>
                ${Object.entries(religionCounts).map(([k,v])=>reportBar(k,v,total)).join("") || emptyState("fa-chart-pie","No data","Register clients to view analytics.")}
            </div>
            <div class="panel">
                <div class="panel-header"><div><h3>Education Distribution</h3><p>Client education background</p></div></div>
                ${Object.entries(educationCounts).map(([k,v])=>reportBar(k,v,total)).join("") || emptyState("fa-graduation-cap","No data","Register clients to view analytics.")}
            </div>
            <div class="panel">
                <div class="panel-header"><div><h3>Match & Inquiry Summary</h3><p>Matchmaking activity</p></div></div>
                ${summaryRow("Generated Match Suggestions",generateMatches().length)}
                ${summaryRow("Total Inquiries",data.inquiries.length)}
                ${summaryRow("Approved Inquiries",data.inquiries.filter(i=>i.status==="Approved").length)}
                ${summaryRow("Pending Inquiries",data.inquiries.filter(i=>i.status==="Pending").length)}
                ${summaryRow("Rejected Inquiries",data.inquiries.filter(i=>i.status==="Rejected").length)}
                ${summaryRow("Married Client Profiles",married)}
                ${summaryRow("Active Clients",active)}
            </div>
        </div>`;
}

function countBy(array, key) {
    return array.reduce((acc,item)=>{
        const value = item[key] || "Not specified";
        acc[value] = (acc[value] || 0) + 1;
        return acc;
    },{});
}

function reportBar(label, value, total) {
    const percentage = Math.round((value / Math.max(total,1)) * 100);
    return `
        <div class="report-row">
            <div class="report-row-header"><strong>${escapeHTML(label)}</strong><span>${value} (${percentage}%)</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${percentage}%"></div></div>
        </div>`;
}

// CSV EXPORT

function exportCSV() {
    if (!data.clients.length) {
        toast("There are no client records to export.", "warning");
        return;
    }

    const columns = [
        "id","name","gender","dob","maritalStatus","religion","caste",
        "motherTongue","familyType","familyValues","fatherOccupation",
        "motherOccupation","siblings","education","occupation","income",
        "location","ageMin","ageMax","prefReligion","prefCaste",
        "prefEducation","prefOccupation","prefLocation","phone","email","status"
    ];

    const rows = [columns.join(",")];
    data.clients.forEach(client=>{
        rows.push(columns.map(key=>{
            const value = String(client[key] ?? "").replace(/"/g,'""');
            return `"${value}"`;
        }).join(","));
    });

    downloadFile(rows.join("\n"),"matrimonyhub_clients.csv","text/csv;charset=utf-8;");
    toast("Client data exported successfully.");
}

function downloadFile(content, filename, type) {
    const blob = new Blob(["\uFEFF" + content],{type});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// NOTIFICATIONS

function showNotifications() {
    const list = data.notifications;
    list.forEach(n=>n.read=true);
    saveData();

    const content = list.length ? list.map(n=>`
        <div class="message-item">
            <div class="table-avatar"><i class="fa-regular fa-bell"></i></div>
            <div><strong>${escapeHTML(n.title)}</strong><p>${escapeHTML(n.message)}</p><small style="color:var(--muted)">${escapeHTML(n.date)}</small></div>
        </div>`).join("") : emptyState("fa-bell","No notifications","You're all caught up.");

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
        <div class="modal">
            <div class="modal-header"><h3>Notifications</h3><button class="icon-button" onclick="this.closest('.modal-overlay').remove()"><i class="fa-solid fa-xmark"></i></button></div>
            <div class="message-list">${content}</div>
            <div class="form-actions"><button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">Close</button></div>
        </div>`;
    document.body.appendChild(overlay);
    renderApp();
}

// STARTUP

document.addEventListener("DOMContentLoaded", () => {
    renderApp();
});
