document.addEventListener("DOMContentLoaded", () => {

    // LOAD PORTFOLIO DATA
    const data = getProfileData();
    const p = data.profile;

    const $ = id => document.getElementById(id);

    const setText = (id, text) => {
        const el = $(id);
        if (el) el.textContent = text ?? "";
    };

    const setHTML = (id, html) => {
        const el = $(id);
        if (el) el.innerHTML = html;
    };

    initPage(data);


    // GREETING BY TIME OF DAY
    const hour = new Date().getHours();

    setText(
        "greeting",
        hour >= 5 && hour < 12
            ? "Good morning"
            : hour >= 12 && hour < 17
                ? "Good afternoon"
                : "Good evening"
    );


    // PERSONAL INFORMATION
    setHTML(
        "displayName",
        `Hi, I am ${escapeHTML(p.name)}<span class="accent-dot">.</span>`
    );

    setText("displayIntro", p.intro);
    setText("displayLocation", p.location);


    // PROFILE PICTURE AND AVATAR
    // PROFILE PICTURE AND AVATAR
const img = $("profileImage");
const avatar = $("avatarPlaceholder");

const PHOTO_KEY = "portfolioPhoto";

if (img && avatar) {

    // Show avatar as the initial fallback
    img.hidden = true;
    avatar.hidden = false;
    avatar.textContent = p.avatar || "👨🏻‍💻";

    const showPhoto = (src) => {

        if (!src) {
            img.hidden = true;
            avatar.hidden = false;
            return;
        }

        img.onload = () => {
            img.hidden = false;
            avatar.hidden = true;
        };

        img.onerror = () => {
            img.hidden = true;
            avatar.hidden = false;
            console.warn("Profile image could not be loaded:", src);
        };

        img.src = src;
    };

    let savedPhoto = "";

    try {
        savedPhoto = localStorage.getItem(PHOTO_KEY) || "";
    } catch (e) {}

    showPhoto(savedPhoto || p.photo);

    // Reset to original photo
    const reset = $("photoReset");

    if (reset) {
        reset.addEventListener("click", () => {
            localStorage.removeItem(PHOTO_KEY);
            showPhoto(p.photo);
        });
    }
}


    // ROTATING ROLES
    let roleIndex = 0;

    function showRole() {

        const el = $("displayRole");

        if (!el) return;

        const roles = Array.isArray(p.roles) ? p.roles : [];

        if (!roles.length) {
            el.textContent = "";
            return;
        }

        el.textContent = roles[roleIndex % roles.length];

        el.classList.remove("role-fade");

        void el.offsetWidth;

        el.classList.add("role-fade");
    }

    showRole();

    if (Array.isArray(p.roles) && p.roles.length > 1) {

        setInterval(() => {
            roleIndex++;
            showRole();
        }, 2600);
    }


    // CURRENT EDUCATION
    const edu = data.education?.[0];

    if (edu) {

        setHTML(
            "homeEducation",
            `<strong>${escapeHTML(edu.level)}</strong>
             <p>${escapeHTML(edu.institution)}</p>
             <p>${escapeHTML(edu.year)} · ${escapeHTML(edu.score)}</p>`
        );
    }


    // CURRENT PROJECT
    const projects = data.resume?.projects || [];

    const proj = projects.find(x => x.current) || projects[0];

    if (proj) {

        setHTML(
            "homeProject",
            `<strong>${escapeHTML(proj.name)}</strong>
             <p>${escapeHTML(proj.description)}</p>`
        );

        const link = $("homeProjectLink");

if (link) {
    const projectIndex = projects.indexOf(proj);
    link.href = `projects/projects.html?p=${projectIndex}`;
}
    }

});