document.addEventListener("DOMContentLoaded", () => {
  const data = getProfileData(), r = data.resume, $ = id => document.getElementById(id);
  initPage(data);
  $("resumeContact").innerHTML =
  `<a href="${gmailLink(data.personal.email)}" target="_blank" rel="noopener">${escapeHTML(data.personal.email)}</a> | ${escapeHTML(data.personal.phone)} | ${escapeHTML(data.profile.location)}`;

  const box = (title, inner) => `<section class="r-box"><h2>${title}</h2>${inner}</section>`;
  const list = items => `<ul>${items.map(i => `<li>${escapeHTML(i)}</li>`).join("")}</ul>`;
  const education = `<div class="table-wrap"><table><tr><th>Course</th><th>Institution</th><th>Year</th><th>Score</th></tr>${
    data.education.map(e => `<tr><td>${escapeHTML(e.level)}</td><td>${escapeHTML(e.institution)}</td><td>${escapeHTML(e.year)}</td><td>${escapeHTML(e.score)}</td></tr>`).join("")}</table></div>`;
  const projects = r.projects.map(p =>
    `<article class="project-box"><h3>${escapeHTML(p.name)}</h3><p class="tech">${escapeHTML(p.tech)}</p><p>${escapeHTML(p.description)}</p><a class="no-print" href="${escapeHTML(p.link)}" target="_blank" rel="noopener">More about this project ↗</a></article>`).join("");

  const skills = `<div class="skill-grid">${r.skills.map(g =>
    `<article class="project-box"><h3>${escapeHTML(g.group)}</h3><ul class="chips">${g.items.map(i => `<li>${escapeHTML(i)}</li>`).join("")}</ul></article>`).join("")}</div>`;
  const contacts = `<ul class="chips">${r.contacts.map(c =>
    `<li><a href="${escapeHTML(c.url)}" target="_blank" rel="noopener">${escapeHTML(c.label)} ↗</a></li>`).join("")}</ul>`;

  const certs = `<div class="cert-grid">${r.certifications.map(c => `
  <article class="project-box cert">
    <h3>${escapeHTML(c.name)}</h3>
    <p class="tech">${escapeHTML(c.issuer)} · ${escapeHTML(c.year)}</p>
    ${c.image ? `<a class="button button-outline view-cert no-print" href="${escapeHTML(c.image)}" target="_blank" rel="noopener">View certificate ↗</a>` : ""}
  </article>`).join("")}</div>`;
  const achievements = `<div class="skill-grid">${r.achievements.map(a => `
  <article class="project-box">
    <h3>${escapeHTML(a.title)}</h3>
    <p class="tech">${escapeHTML(a.detail)} · ${escapeHTML(a.year)}</p>
  </article>`).join("")}</div>`;

  const dateText = r.declarationDate ||
  new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const declaration = `<p>${escapeHTML(r.declaration)}</p>
  <div class="declaration-sign">
    <div>
      <p>Date: ${escapeHTML(dateText)}</p>
      <p>Place: ${escapeHTML(r.place)}</p>
    </div>
    <div class="signer">
      <strong>Name: ${escapeHTML(r.declarerName)}</strong>
    </div>
  </div>`;
  
  $("resumeBoxes").innerHTML =
  box("Career objective", `<p>${escapeHTML(r.objective)}</p>`) +
  box("Education", education) +
  box("Technical skills", skills) +
  box("Projects", projects) +
  box("Certifications", certs) +
  box("Achievements", achievements) +
  box("Declaration", declaration);

  $("printResume").addEventListener("click", () => window.print());
});
