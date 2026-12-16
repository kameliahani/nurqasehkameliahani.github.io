const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("nurqaseh-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  if (themeToggle) themeToggle.textContent = "☀";
}

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀" : "☾";
  localStorage.setItem("nurqaseh-theme", isDark ? "dark" : "light");
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const photos = document.querySelectorAll(".profile-photo");
if (photos.length > 1) {
  let currentPhoto = 0;
  window.setInterval(() => {
    photos[currentPhoto].classList.remove("active");
    currentPhoto = (currentPhoto + 1) % photos.length;
    photos[currentPhoto].classList.add("active");
  }, 4000);
}

const courseTab = document.getElementById("courseTab");
const personalTab = document.getElementById("personalTab");
const courseView = document.getElementById("courseView");
const personalView = document.getElementById("personalView");

function showPortfolio(view) {
  const showPersonal = view === "personal";
  courseView.hidden = showPersonal;
  personalView.hidden = !showPersonal;
  courseTab.classList.toggle("active", !showPersonal);
  personalTab.classList.toggle("active", showPersonal);
  courseTab.setAttribute("aria-selected", String(!showPersonal));
  personalTab.setAttribute("aria-selected", String(showPersonal));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

courseTab?.addEventListener("click", () => showPortfolio("course"));
personalTab?.addEventListener("click", () => showPortfolio("personal"));
