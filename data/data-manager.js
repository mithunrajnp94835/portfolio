/* All portfolio content lives in this one file.
   The website itself has no editing feature: change the details below, save, and refresh. */
const PROFILE = {
  profile: {
    name: "Mithun Raj N P",
    roles: ["CSE Student", "Java Developer", "Web Developer", "Tech Enthusiast"],
    intro: "I enjoy learning how technology works and building practical projects that solve real problems.",
    photo: "assets/images/mithun.png",          // put your picture in the images folder with this name
    avatar: "👨🏻‍💻",                    // shown if the photo is missing
    location: "Bengaluru, India"
  },
  about: {
    summary: "I am a Computer Science Engineering student at Bangalore Institute of Technology. I enjoy building web apps with HTML, CSS and JavaScript, and I learn best by turning everyday problems into simple, useful projects. I am looking for an internship where I can grow as a software developer.",
    hobbies: ["Learning new technologies", "Playing games(Chess,BGMI)","Coading","Drawing"],
    strengths: ["Problem solving", "Consistency", "Curiosity"],
    languages: ["English", "Kannada","Hindi"]
  },
  personal: {
    dateOfBirth: "12/03/2006",
    gender: "Male",
    nationality: "Indian",
    address: "V V Puram, Bengaluru",
    email: "mithunrajnp@gmail.com",
    phone: "+91 9483527120"
  },
  education: [
    { level: "B.E. Computer Science (current)", institution: "Bangalore Institute of Technology (VTU)", year: "2028", score: "CGPA: 7.89" },
    { level: "12th / PUC", institution: "VCVR-Davanagere", year: "2024", score: "88.7% (state)" },
    { level: "10th / SSLC", institution: "JNV-Chitradurga", year: "2022", score: "91.6% (cbsc)" }
  ],
  resume: 
  {
    objective: "Computer Science Engineering student at BIT with hands-on experience building web applications using HTML, CSS and JavaScript. Seeking a software development internship to apply my skills, learn from industry practice and contribute to real projects.",
    skills: [
  { group: "Languages", items: ["C", "Python", "Java"] },
  { group: "Front end", items: ["HTML", "CSS", "JavaScript", "jQuery"] },
  { group: "Database", items: ["SQL (Oracle)", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Antigravity"] },
  { group: "Core subjects", items: ["Data Structures", "Algorithms", "DBMS", "Operating Systems"] }
],
    projects: [
      { name: "Attendance tracker", tech: "HTML, CSS, JavaScript", description: "Installable web app with a day-wise timetable and attendance statistics.", link: "../projects/projects.html?p=0" },
      { name: "Library management system", tech: "Oracle SQL", description: "DBMS lab project to manage library records.", link: "../projects/projects.html?p=1" },
      { name: "MediScan", current: true, tech: "[Languages used]", description: "Mini project to summarise lab reports and flag possible problems.", link: "../projects/projects.html?p=2" },
      { name: "Banking System", tech: "[Languages used]", description: "Banking system simulation in java.", link: "../projects/projects.html?p=3" }
    ],
    certifications: [
  { name: "Getting Start with Artificial Intelligence", issuer: "IBM", year: "2026", image: "../assets/certificates/ibm-ai-2026.png" },
  { name: "Python for Data Science", issuer: "Infosys", year: "2026", image: "../assets/certificates/infosys-py-ds-2026.png" },
  { name: "National Financial Litrecy Quiz", issuer: "NISM & SEBI", year: "2026", image: "../assets/certificates/nflq-2026.png" }
],
    achievements: [
  { title: "Achievement name", detail: "Event or organisation", year: "2026" },
  { title: "Second achievement", detail: "Event or organisation", year: "2025" }
],
    contacts: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/mithun-raj-np-9284b1336/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3Bujx1%2FFekSTSfh6rddeiK8A%3D%3D" },
      { label: "GitHub", url: "https://github.com/mithunrajnp94835" },
    ],
    declaration: "I hereby declare that the information furnished above is true and correct to the best of my knowledge and belief.",
    place: "Bengaluru",
    declarationDate: "",                // empty = today's date is shown
    declarerName: "Mithun Raj N P"
  }
};

function getProfileData() { return PROFILE; }


function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* Runs on every page: name in header and footer, year, and the light/dark toggle. */
function initPage(data) {
  const $ = id => document.getElementById(id);
  $("brandName").textContent = data.profile.name;
  $("footerName").textContent = data.profile.name;
  $("year").textContent = new Date().getFullYear();
  try { if (localStorage.getItem("portfolioTheme") === "light") document.body.classList.add("light-theme"); } catch (e) {}
  $("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    try { localStorage.setItem("portfolioTheme", document.body.classList.contains("light-theme") ? "light" : "dark"); } catch (e) {}
  });
}
/* Opens a Gmail compose window addressed to this email */
function gmailLink(email) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
}

/* Copies text to the clipboard (works on https, localhost and a fallback for plain files) */
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  return new Promise(resolve => {
    const box = document.createElement("textarea");
    box.value = text;
    document.body.appendChild(box);
    box.select();
    document.execCommand("copy");
    box.remove();
    resolve();
  });
}