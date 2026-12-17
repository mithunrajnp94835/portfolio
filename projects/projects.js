


// DISPLAY PROJECT DETAILS
document.addEventListener("DOMContentLoaded", () => {

    const data = getProfileData();
    initPage(data);

    const params = new URLSearchParams(window.location.search);
    const index = Number(params.get("p") || 0);

    const project = PROJECT_DETAILS[index];
    const container = document.getElementById("projectPage");

    if (!project || !container) {
        if (container) container.innerHTML = "<h2>Project not found</h2>";
        return;
    }

    const esc = value => escapeHTML(value || "");

    const section = (title, content) => `
        <section class="r-box">
            <h2>${title}</h2>
            ${content}
        </section>
    `;

    const bullets = items => `
        <ul>${items.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
    `;

    const validLink = url => /^https?:\/\//i.test(url);

let html = `
    <header class="project-header">
        <h1>${esc(project.name)}</h1>
    </header>

    ${section("Project Summary", `
        <p>${esc(project.summary)}</p>
    `)}
`;

    // 1. SCREENSHOTS
    if (project.screenshots.length) {
        html += section("Screenshots", `
            <div class="shots">
                ${project.screenshots.map(src =>
                    `<img src="${esc(src)}" alt="Project screenshot" loading="lazy">`
                ).join("")}
            </div>
        `);
    }

    // 2. LINKS
    let links = "";

    if (validLink(project.links.demo)) {
        links += `<a href="${esc(project.links.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>`;
    }

    if (validLink(project.links.github)) {
        links += `<a href="${esc(project.links.github)}" target="_blank" rel="noopener">GitHub Source ↗</a>`;
    }

    if (links || project.links.login) {
        html += section("Project Links", `
            <div class="link-row">${links}</div>
            ${project.links.login ? `<p>Demo Login: ${esc(project.links.login)}</p>` : ""}
        `);
    }

    // 3. PROBLEM
    html += section("The Problem", `<p>${esc(project.problem)}</p>`);

    // 4. FEATURES
    html += section("My Solution and Key Features", bullets(project.features));

    // 5. TOOLS
    html += section("Languages and Tools Used", bullets(project.tools));

    // 6. TYPE
    html += section("Project Type", `
        <p>${esc(project.type)}</p>
        <p>${esc(project.role)}</p>
    `);

    // 7. PURPOSE
    html += section("Purpose", `<p>${esc(project.purpose)}</p>`);

    // 8. HOW IT WAS BUILT
    html += section("How It Was Built", `<p>${esc(project.built)}</p>`);

    // 9. CHALLENGES AND LEARNING
    html += section("Challenges and Learning", bullets(project.learning));

    // 10. STATUS
    html += section("Status and Next Steps", `
        <p>${esc(project.status)}</p>
        ${bullets(project.nextSteps)}
    `);

    // 11. LIMITATIONS
    html += section("Limitations", bullets(
    Array.isArray(project.limitations)
        ? project.limitations
        : [project.limitations]
));

    // 12. RESULT
    html += section("Result", `<p>${esc(project.result)}</p>`);

    container.innerHTML = html;

});
