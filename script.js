const projectNotes = {
  recycling: {
    eyebrow: "PROJECT 01 · C++ PROGRAMMING",
    title: "Smart Recycling Reward System",
    text: "A menu-driven programming project proposed for Universiti Teknologi Malaysia. The concept records recycled items by material type and weight, calculates reward points using conversion rates, applies bulk-submission bonuses and represents the value of accumulated points. Its aim is to encourage recycling habits and support a cleaner campus environment."
  },
  portfolio: {
    eyebrow: "PROJECT 02 · FRONT-END DEVELOPMENT",
    title: "Personal Portfolio Website",
    text: "This website presents my profile, education, achievements, skills and selected projects. It is designed with HTML, CSS and JavaScript, with responsive layouts and a theme switcher."
  },
  assignments: {
    eyebrow: "PROJECT 03 · COURSEWORK",
    title: "Academic Assignments",
    text: "This section represents coursework and exercises completed during my studies. Individual assignment titles, descriptions, screenshots and document links can be added here when they are ready to be shared."
  }
};

const dialog = document.getElementById("projectDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogText = document.getElementById("dialogText");
const dialogEyebrow = document.getElementById("dialogEyebrow");
const closeButton = document.getElementById("dialogClose");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const note = projectNotes[button.dataset.project];
    if (!note || !dialog) return;
    dialogEyebrow.textContent = note.eyebrow;
    dialogTitle.textContent = note.title;
    dialogText.textContent = note.text;
    dialog.showModal();
  });
});

closeButton?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("nurqaseh-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀";
}
themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeToggle.textContent = dark ? "☀" : "☾";
  localStorage.setItem("nurqaseh-theme", dark ? "dark" : "light");
});

document.getElementById("year").textContent = new Date().getFullYear();
document.addEventListener("DOMContentLoaded", () => {
    const photos = document.querySelectorAll(".profile-photo");

    if (photos.length < 2) return;

    let currentPhoto = 0;

    setInterval(() => {
        photos[currentPhoto].classList.remove("active");

        currentPhoto = (currentPhoto + 1) % photos.length;

        photos[currentPhoto].classList.add("active");
    }, 4000);
});
