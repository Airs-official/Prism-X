
/* =====================================
   PRISM X — Project Creation System
   ===================================== */

const PrismProjects = (() => {
    const STORAGE_KEY = "prismX_projects";

    const templates = [
        {
            id: "empty",
            name: "Empty Project",
            description: "Start with a clean workspace.",
            icon: "◇"
        },
        {
            id: "2d",
            name: "2D Experience",
            description: "Create a two-dimensional project.",
            icon: "▦"
        },
        {
            id: "3d",
            name: "3D Experience",
            description: "Build a three-dimensional world.",
            icon: "◈"
        },
        {
            id: "ui",
            name: "UI Application",
            description: "Design an interactive interface.",
            icon: "▣"
        }
    ];

    function getProjects() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveProjects(projects) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }

    function createProject(name, template) {
        const cleanName = name.trim();

        if (!cleanName) {
            throw new Error("Please enter a project name.");
        }

        if (!templates.some(item => item.id === template)) {
            throw new Error("Please select a valid template.");
        }

        const projects = getProjects();

        const project = {
            id: crypto.randomUUID(),
            name: cleanName,
            template,
            createdAt: new Date().toISOString(),
            version: "0.1.0"
        };

        projects.push(project);
        saveProjects(projects);

        return project;
    }

    function deleteProject(id) {
        const projects = getProjects()
            .filter(project => project.id !== id);

        saveProjects(projects);
    }

    function getTemplates() {
        return [...templates];
    }

    return {
        getProjects,
        createProject,
        deleteProject,
        getTemplates
    };
})();

window.PrismProjects = PrismProjects;
