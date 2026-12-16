// Shared behaviour for the SCST1133 coursework and personal portfolio.

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  const courseTab = document.getElementById("courseTab");
  const personalTab = document.getElementById("personalTab");
  const courseView = document.getElementById("courseView");
  const personalView = document.getElementById("personalView");
  const mainNav = document.querySelector(".main-nav");

  // Theme toggle
  try {
    const savedTheme = localStorage.getItem("nurqaseh-theme");
    if (savedTheme === "dark") document.body.classList.add("dark");
    if (themeToggle) {
      themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
      themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const dark = document.body.classList.contains("dark");
        themeToggle.textContent = dark ? "☀" : "☾";
        localStorage.setItem("nurqaseh-theme", dark ? "dark" : "light");
      });
    }
  } catch (error) {
    themeToggle?.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
    });
  }

  // Current year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Photo slideshow: each portfolio view has its own slideshow.
  document.querySelectorAll(".profile-slideshow").forEach((slideshow) => {
    const photos = slideshow.querySelectorAll(".profile-photo");
    if (photos.length < 2) return;
    let active = 0;
    window.setInterval(() => {
      photos[active].classList.remove("active");
      active = (active + 1) % photos.length;
      photos[active].classList.add("active");
    }, 4000);
  });

  // Switch between the two portfolios.
  function showPortfolio(view, updateHash = false) {
    if (!courseView || !personalView || !courseTab || !personalTab) return;
    const personal = view === "personal";
    courseView.hidden = personal;
    personalView.hidden = !personal;
    courseTab.classList.toggle("active", !personal);
    personalTab.classList.toggle("active", personal);
    courseTab.setAttribute("aria-selected", String(!personal));
    personalTab.setAttribute("aria-selected", String(personal));
    if (mainNav) mainNav.hidden = personal;
    if (updateHash) history.replaceState(null, "", personal ? "#personal" : "#course");
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  courseTab?.addEventListener("click", () => showPortfolio("course", true));
  personalTab?.addEventListener("click", () => showPortfolio("personal", true));
  if (location.hash === "#personal" || location.hash.startsWith("#personal-")) {
    showPortfolio("personal");
    const requestedSection = location.hash.startsWith("#personal-")
      ? document.getElementById(location.hash.slice("#personal-".length))
      : null;
    if (requestedSection) requestAnimationFrame(() => requestedSection.scrollIntoView({ behavior: "auto", block: "start" }));
  } else showPortfolio("course");

  // Project detail pop-ups in the personal portfolio.
  const projectDialog = document.getElementById("projectDialog");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogText = document.getElementById("dialogText");
  const dialogEyebrow = document.getElementById("dialogEyebrow");
  const dialogClose = document.getElementById("dialogClose");
  const projectDetails = {
    recycling: {
      eyebrow: "UNIVERSITY PROJECT · C++",
      title: "Smart Recycling Reward System",
      text: "A menu-driven C++ project concept that records recyclable materials by type and weight, calculates reward points using conversion rates, applies bulk submission bonuses and helps encourage recycling participation."
    },
    portfolio: {
      eyebrow: "FRONT-END DEVELOPMENT",
      title: "Personal Portfolio Website",
      text: "A personal website created to introduce my background, education, achievements and selected work using HTML, CSS and JavaScript."
    },
    assignments: {
      eyebrow: "ACADEMIC WORK",
      title: "Academic Assignments",
      text: "A collection of coursework and exercises that document my learning in programming, computing fundamentals and problem-solving."
    }
  };


  const achievementDetails = {
    ytm: { eyebrow: "SCHOLARSHIP · 5 NOVEMBER 2026", title: "YTM Future Leader Scholarship", text: "Recognised as a YTM Future Leader Scholar in the IT & Digital area. This milestone represents an opportunity to continue developing academically and professionally." },
    cgpa: { eyebrow: "ACADEMIC MILESTONE", title: "Matriculation CGPA · 3.84", text: "Achieved a CGPA of 3.84 at Kolej Matrikulasi Selangor during the 2025–2026 academic session." },
    spm: { eyebrow: "ACADEMIC MILESTONE", title: "SPM · 6A 3B", text: "Completed secondary education at MRSM Bentong with 6As and 3Bs in the Sijil Pelajaran Malaysia examination." },
    leadership: { eyebrow: "LEADERSHIP & SERVICE", title: "Student Representative Leadership", text: "Developed communication, teamwork and organisational experience through student representative roles at MRSM Bentong and Kolej Matrikulasi Selangor." },
    language: { eyebrow: "LANGUAGE PROFICIENCY", title: "MUET 4.0 · CEFR C1", text: "A language proficiency milestone reflecting English communication skills developed throughout my academic journey." }
  };

  document.querySelectorAll("[data-achievement]").forEach((button) => {
    button.addEventListener("click", () => {
      const detail = achievementDetails[button.dataset.achievement];
      if (!detail || !projectDialog) return;
      if (dialogEyebrow) dialogEyebrow.textContent = detail.eyebrow;
      if (dialogTitle) dialogTitle.textContent = detail.title;
      if (dialogText) dialogText.textContent = detail.text;
      if (typeof projectDialog.showModal === "function") projectDialog.showModal();
      else projectDialog.setAttribute("open", "");
    });
  });

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const detail = projectDetails[button.dataset.project];
      if (!detail || !projectDialog) return;
      if (dialogEyebrow) dialogEyebrow.textContent = detail.eyebrow;
      if (dialogTitle) dialogTitle.textContent = detail.title;
      if (dialogText) dialogText.textContent = detail.text;
      if (typeof projectDialog.showModal === "function") projectDialog.showModal();
      else projectDialog.setAttribute("open", "");
    });
  });

  dialogClose?.addEventListener("click", () => {
    if (projectDialog?.open) projectDialog.close();
    else projectDialog?.removeAttribute("open");
  });
  projectDialog?.addEventListener("click", (event) => {
    if (event.target === projectDialog && projectDialog.open) projectDialog.close();
  });

  // Links within the personal portfolio should switch view before scrolling.
  personalView?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href").slice(1);
      if (!targetId || targetId === "personal") return;
      const target = personalView.querySelector('[id="' + CSS.escape(targetId) + '"]');
      if (target) {
        event.preventDefault();
        if (personalView.hidden) showPortfolio("personal");
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
  
  // Personal portfolio section dock: smooth navigation and active-section state.
  const dockLinks = [...document.querySelectorAll("#personalView [data-section-link]")];
  const dockTargets = dockLinks
    .map((link) => document.getElementById(link.dataset.sectionLink))
    .filter(Boolean);
  dockLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.getElementById(link.dataset.sectionLink);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "#personal-" + link.dataset.sectionLink);
    });
  });
  if ("IntersectionObserver" in window && dockTargets.length) {
    const dockObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      dockLinks.forEach((link) => {
        const active = link.dataset.sectionLink === visible.target.id;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    dockTargets.forEach((target) => dockObserver.observe(target));
  }

});
