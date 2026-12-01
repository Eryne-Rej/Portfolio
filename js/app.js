const homeScreen = document.querySelector(".home-screen");
const screens = [...document.querySelectorAll(".screen")];
const navItems = [...document.querySelectorAll("[data-go]")];
const cursor = document.querySelector(".cursor-dot");
const preview = document.querySelector(".next-preview");
const entry = document.querySelector(".portfolio-entry");
const projectRail = document.querySelector(".projects-rail");
const projects = [...document.querySelectorAll(".project-card")];

let wheelLocked = false;
let activeProject = 0;

function setPage(page) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.page === page);
  });

  document.body.classList.toggle("home-active", page === "home");

  if (page === "projects") {
    requestAnimationFrame(() => setActiveProject(activeProject));
  }
}

function setActiveProject(index) {
  activeProject = Math.max(0, Math.min(projects.length - 1, index));
  projects.forEach((project, projectIndex) => {
    project.classList.toggle("is-active", projectIndex === activeProject);
  });
}

document.addEventListener("mousemove", (event) => {
  const x = event.clientX;
  const y = event.clientY;

  cursor.style.left = `${x}px`;
  cursor.style.top = `${y}px`;

  const xPercent = `${(x / window.innerWidth) * 100}%`;
  const yPercent = `${(y / window.innerHeight) * 100}%`;

  screens.forEach((screen) => {
    screen.style.setProperty("--mouse-x", xPercent);
    screen.style.setProperty("--mouse-y", yPercent);
  });

  if (document.body.classList.contains("home-active")) {
    preview.classList.toggle("visible", x > window.innerWidth - 110);
  }
});

document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  if (document.body.classList.contains("home-active")) {
    setPage("about");
  }
});

entry.addEventListener("click", () => setPage("about"));
entry.addEventListener("mouseenter", () => {
  preview.classList.add("visible");
});

navItems.forEach((item) => {
  item.addEventListener("click", () => setPage(item.dataset.go));
});

projectRail?.addEventListener("wheel", (event) => {
  event.preventDefault();
  if (wheelLocked) return;

  const direction = event.deltaY > 0 ? 1 : -1;
  const nextIndex = activeProject + direction;
  if (nextIndex < 0 || nextIndex >= projects.length) return;

  wheelLocked = true;
  setActiveProject(nextIndex);
  projects[nextIndex].scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    wheelLocked = false;
  }, 650);
}, { passive: false });

projects.forEach((project, index) => {
  project.addEventListener("click", () => {
    setActiveProject(index);
    project.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

setPage("home");
