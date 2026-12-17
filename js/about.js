document.addEventListener("DOMContentLoaded", () => {
  const data = getProfileData(), $ = id => document.getElementById(id);
  initPage(data);

$("contactsList").innerHTML =
  `<li><a href="${gmailLink(data.personal.email)}" target="_blank" rel="noopener" title="Open in Gmail">✉ ${escapeHTML(data.personal.email)}</a></li>` +
  data.resume.contacts.map(c =>
    `<li><a href="${escapeHTML(c.url)}" target="_blank" rel="noopener">${escapeHTML(c.label)} ↗</a></li>`).join("");
  $("aboutSummary").textContent = data.about.summary;

  const tags = (id, items, symbol) => $(id).innerHTML = items.map(v =>
    `<article class="tag-card"><span class="tag-symbol">${symbol}</span><span class="tag-text">${escapeHTML(v)}</span></article>`).join("");
  const stack = (id, items) => $(id).innerHTML = items.map(v =>
    `<div class="stack-item"><span class="stack-bullet"></span><span class="tag-text">${escapeHTML(v)}</span></div>`).join("");
  tags("hobbiesList", data.about.hobbies, "♡");
  stack("strengthsList", data.about.strengths);
  stack("languagesList", data.about.languages);
});

