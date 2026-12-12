
/* =========================================
   PRISM X — BY AIRS
   Application Controller
   Version 0.1.0
========================================= */

"use strict";

// ELEMENTS
const sidebar = document.getElementById("sidebar");
const mobileMenu = document.getElementById("mobileMenu");
const mainContent = document.getElementById("mainContent");

let projects = JSON.parse(
    localStorage.getItem("prismX_projects") || "[]"
);

let currentPage = "home";

// SAVE PROJECTS
function saveProjects() {
    localStorage.setItem(
        "prismX_projects",
        JSON.stringify(projects)
    );
}

// MOBILE MENU
mobileMenu?.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

// NAVIGATION
document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        const page = button.dataset.page;
        navigate(page);

        sidebar.classList.remove("open");
    });
});

function navigate(page) {
    currentPage = page;

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    const titles = {
        home: "Overview",
        projects: "Projects",
        editor: "Editor",
        assets: "Assets"
    };

    document.querySelector(".breadcrumb").innerHTML =
        `Workspace <span>/</span> ${titles[page] || "Overview"}`;

    renderPage(page);
}

// PAGE RENDERER
function renderPage(page) {

    if (page === "home") {
        renderHome();
    }

    else if (page === "projects") {
        renderProjects();
    }

    else if (page === "editor") {
        renderEditor();
    }

    else if (page === "assets") {
        renderAssets();
    }
}

// HOME PAGE
function renderHome() {
    mainContent.innerHTML = `
        <section class="welcome">
            <div class="welcome-text">
                <span class="eyebrow">
                    AIR CREATIVE ENVIRONMENT
                </span>

                <h1>
                    Create something<br>
                    <span>extraordinary.</span>
                </h1>

                <p>
                    Your creative environment for
                    building, designing and creating with AIR.
                </p>

                <button class="primary-button"
                        onclick="createProject()">
                    ＋ Create Project
                </button>
            </div>

            <div class="hero-symbol">
                <div class="prism-orbit"></div>
                <div class="prism">✧</div>
                <div class="prism-glow"></div>
            </div>
        </section>

        <section class="section">
            <div class="section-heading">
                <div>
                    <h2>Start creating</h2>
                    <p>Choose your next destination.</p>
                </div>
            </div>

            <div class="action-grid">
                <button class="action-card create-card"
                        onclick="createProject()">
                    <div class="card-icon">＋</div>
                    <h3>New Project</h3>
                    <p>Start a fresh AIR project.</p>
                    <span class="card-arrow">↗</span>
                </button>

                <button class="action-card"
                        onclick="openProject()">
                    <div class="card-icon">▱</div>
                    <h3>Open Project</h3>
                    <p>Continue working on your files.</p>
                    <span class="card-arrow">↗</span>
                </button>

                <button class="action-card"
                        onclick="navigate('editor')">
                    <div class="card-icon">⌘</div>
                    <h3>Open Editor</h3>
                    <p>Enter the PRISM X workspace.</p>
                    <span class="card-arrow">↗</span>
                </button>
            </div>
        </section>

        <section class="section recent-section">
            <div class="section-heading">
                <div>
                    <h2>Recent projects</h2>
                    <p>Your latest workspace activity.</p>
                </div>

                <button class="text-button"
                        onclick="navigate('projects')">
                    View all →
                </button>
            </div>

            ${projectListHTML()}
        </section>

        <footer>
            PRISM X <span>•</span> AIR CREATIVE STUDIO
            <span class="version">VERSION 0.1.0</span>
        </footer>
    `;
}

// PROJECT LIST
function projectListHTML() {

    if (projects.length === 0) {
        return `
            <div class="empty-projects">
                <div class="empty-icon">◇</div>
                <h3>No projects yet</h3>
                <p>
                    Create your first project to begin.
                </p>
            </div>
        `;
    }

    return `
        <div class="action-grid">
            ${projects.map(project => `
                <button class="action-card"
                        onclick="selectProject('${project.id}')">
                    <div class="card-icon">◇</div>
                    <h3>${escapeHTML(project.name)}</h3>
                    <p>AIR Project</p>
                    <span class="card-arrow">↗</span>
                </button>
            `).join("")}
        </div>
    `;
}

// PROJECTS PAGE
function renderProjects() {
    mainContent.innerHTML = `
        <section class="section">
            <div class="section-heading">
                <div>
                    <h2>Your projects</h2>
                    <p>Manage your AIR creations.</p>
                </div>

                <button class="primary-button"
                        onclick="createProject()">
                    ＋ New Project
                </button>
            </div>

            ${projectListHTML()}
        </section>
    `;
}

// CREATE PROJECT
function createProject() {

    const name = prompt("Enter your project name:");

    if (!name || !name.trim()) return;

    const project = {
        id: Date.now().toString(),
        name: name.trim(),
        created: new Date().toISOString()
    };

    projects.unshift(project);

    saveProjects();

    alert(`Project "${project.name}" created!`);

    navigate("projects");
}

// OPEN PROJECT
function openProject() {

    if (projects.length === 0) {
        alert("You don't have any projects yet.");
        return;
    }

    navigate("projects");
}

// SELECT PROJECT
function selectProject(id) {

    const project = projects.find(p => p.id === id);

    if (!project) return;

    alert(`Selected project: ${project.name}`);

    navigate("editor");
}

// EDITOR PLACEHOLDER
function renderEditor() {
    mainContent.innerHTML = `
        <section class="section">
            <div class="section-heading">
                <div>
                    <h2>PRISM X Editor</h2>
                    <p>Your creative workspace.</p>
                </div>
            </div>

            <div class="empty-projects">
                <div class="empty-icon">◇</div>
                <h3>Editor foundation</h3>
                <p>
                    The visual designer and AIR code editor
                    will be developed in the next milestone.
                </p>
            </div>
        </section>
    `;
}

// ASSETS PLACEHOLDER
function renderAssets() {
    mainContent.innerHTML = `
        <section class="section">
            <div class="section-heading">
                <div>
                    <h2>Asset Library</h2>
                    <p>Your creative resources.</p>
                </div>
            </div>

            <div class="empty-projects">
                <div class="empty-icon">▧</div>
                <h3>No assets yet</h3>
                <p>Your assets will appear here.</p>
            </div>
        </section>
    `;
}

// SETTINGS
document.getElementById("settingsButton")
    ?.addEventListener("click", () => {
        alert("PRISM X Settings will be added soon.");
    });

// ESCAPE HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// INITIALIZE
renderHome();

console.log("PRISM X initialized.");
