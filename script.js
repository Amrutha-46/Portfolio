// ===== Your data: edit here to update the site =====

const heroIntro =
  "I'm a 2nd year B.Tech Computer Science student building my skills in full stack development. " +
  "I enjoy solving problems with code and I'm working toward becoming an AI Engineer. " +
  "Right now I'm focused on DSA, Python, and building real projects that solve everyday problems.";

const aboutParagraphs = [
  "I'm currently pursuing B.Tech in Computer Science and Engineering. My goal is to become a full stack developer first, building complete web applications from the interface to the database.",
  "After that, I plan to move into AI engineering, applying machine learning and Python to real-world problems. I learn by building, and my projects reflect that approach."
];

const projects = [
  {
    title: "Rock Paper Scissors",
    description:
      "A browser-based Rock Paper Scissors game built with plain HTML, CSS, and JavaScript. You play against the computer, track scores on a scoreboard, and reset whenever you like.",
    tags: ["HTML", "CSS", "Javascript"],
    image: "images/Game.png",
    github: "https://github.com/Amrutha-46/Rock-Paper-Scissors.git",
    demo: " https://amrutha-46.github.io/Rock-Paper-Scissors/"
  }
];

const skills = [
  {
    category: "Languages",
    items: ["Python", "C", "Java Basics"]
  },
  {
    category: "Web Development",
    items: ["HTML", "CSS", "JavaScript"]
  },
  {
    category: "Core Concepts",
    items: ["Data Structures & Algorithms", "DBMS"]
  },
  {
    category: "Currently Learning",
    items: ["React", "Node.js", "Express", "PostgreSQL"]
  }
];

const hackathons = [
  {
    title: "Smart India Hackathon (SIH) 2026",
    meta: "Participant",
    description: "Selected by the college to present our idea through a PowerPoint presentation."
  }
];

const education = [
  {
    title: "B.Tech in Computer Science and Engineering",
    meta: "2nd Year · [Your College Name]",
    description: "Focused on data structures, algorithms, databases, and full stack development."
  }
];

// ===== Rendering functions =====

function renderHero() {
  document.getElementById("heroIntro").textContent = heroIntro;
}

function renderAbout() {
  const container = document.getElementById("aboutText");
  container.innerHTML = aboutParagraphs.map(p => `<p>${p}</p>`).join("");
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = projects.map(project => `
    <article class="project-card reveal">
      <div class="project-img">
        ${project.image
          ? `<img src="${project.image}" alt="${project.alt || project.title}" loading="lazy" />`
          : `${project.title} screenshot`}
      </div>
      <div class="project-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
        </div>
        <div class="project-links">
          <a href="${project.github}" target="_blank" rel="noopener">GitHub →</a>
          ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener">Live Demo →</a>` : ""}
        </div>
      </div>
    </article>
  `).join("");
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = skills.map(group => `
    <div class="skill-card reveal">
      <h3>${group.category}</h3>
      <div class="skill-list">
        ${group.items.map(item => `<span>${item}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function renderTimeline(containerId, items) {
  const container = document.getElementById(containerId);
  container.innerHTML = items.map(item => `
    <div class="timeline-item reveal">
      <h3>${item.title}</h3>
      <div class="meta">${item.meta}</div>
      <p>${item.description}</p>
    </div>
  `).join("");
}

// ===== Interactivity =====

function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");

  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
  });

  // Close menu when a link is clicked
  links.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => links.classList.remove("open"));
  });
}

function setupScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function setYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

// ===== Init =====

document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderAbout();
  renderProjects();
  renderSkills();
  renderTimeline("hackathonList", hackathons);
  renderTimeline("educationList", education);
  setupMobileMenu();
  setupScrollReveal();
  setYear();
});