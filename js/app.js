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

  homeScreen.classList.remove("is-transitioning");
  document.body.classList.toggle("home-active", page === "home");
  document.body.classList.remove("drop-transitioning");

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

homeScreen.addEventListener("click", (event) => {
  if (!document.body.classList.contains("home-active") || homeScreen.classList.contains("is-transitioning")) return;

  homeScreen.style.setProperty("--drop-x", `${event.clientX}px`);
  homeScreen.style.setProperty("--drop-y", `${event.clientY}px`);
  homeScreen.classList.add("is-transitioning");
  document.body.classList.add("drop-transitioning");

  const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 850;
  window.setTimeout(() => setPage("about"), duration);
});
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
