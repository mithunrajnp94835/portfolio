document.addEventListener("DOMContentLoaded", () => {
  const data = getProfileData(), d = data.personal, $ = id => document.getElementById(id);
  initPage(data);

  const rows = [
    ["Name", escapeHTML(data.profile.name)],
    ["Date of birth", escapeHTML(d.dateOfBirth)],
    ["Gender", escapeHTML(d.gender)],
    ["Nationality", escapeHTML(d.nationality)],
    ["Languages known", escapeHTML(data.about.languages.join(", "))],
    ["Address", escapeHTML(d.address)],
    ["Email", `<a href="${gmailLink(d.email)}" target="_blank" rel="noopener" title="Open in Gmail">${escapeHTML(d.email)}</a>`],
    ["Phone number", `<button type="button" class="copy-phone" data-phone="${escapeHTML(d.phone)}" title="Click to copy">${escapeHTML(d.phone)}<span class="copy-hint">⧉ Copy</span></button>`],
    ["Hobbies", escapeHTML(data.about.hobbies.join(", "))]
  ];
  $("personalDetails").innerHTML = rows.map(([label, html]) =>
    `<div class="detail"><small>${label}</small><strong>${html}</strong></div>`).join("");

  /* Click the phone number to copy it */
  $("personalDetails").addEventListener("click", event => {
    const button = event.target.closest(".copy-phone");
    if (!button) return;
    copyText(button.dataset.phone).then(() => {
      const hint = button.querySelector(".copy-hint");
      hint.textContent = "✓ Copied";
      setTimeout(() => { hint.textContent = "⧉ Copy"; }, 1800);
    });
  });

  $("educationTable").innerHTML = `<table><tr><th>Course</th><th>Institution</th><th>Year</th><th>Score</th></tr>${
    data.education.map(e => `<tr><td>${escapeHTML(e.level)}</td><td>${escapeHTML(e.institution)}</td><td>${escapeHTML(e.year)}</td><td>${escapeHTML(e.score)}</td></tr>`).join("")}</table>`;
});