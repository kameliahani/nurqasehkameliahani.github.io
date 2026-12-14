
// ============================
// 1. PAGE NAVIGATION
// ============================

const pages = document.querySelectorAll(".page");

const navigationButtons = document.querySelectorAll(
    "[data-page]"
);

const windowTitle = document.getElementById("window-title");

const pageTitles = {
    home: "Welcome.exe — My Digital Space ♡",
    about: "About_Me.exe — Personal Profile",
    education: "Academic_Bio.md — My Education",
    projects: "Projects.folder — My Work",
    contact: "Contact.msg — Let's Connect"
};


function openPage(pageName) {

    // Hide every page
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageName);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    // Update all navigation buttons
    navigationButtons.forEach(button => {

        const isActive = button.dataset.page === pageName;

        button.classList.toggle("active", isActive);

    });

    // Update window title
    windowTitle.textContent = pageTitles[pageName];

    // Close project details when leaving projects
    if (pageName !== "projects") {
        closeProjectDetails();
    }

    // Update browser URL without reloading
    history.pushState(
        { page: pageName },
        "",
        "#" + pageName
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Make every navigation button clickable
navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        openPage(button.dataset.page);

    });

});


// Support browser back and forward buttons
window.addEventListener("popstate", () => {

    const pageName = location.hash.substring(1) || "home";

    openPage(
        document.getElementById(pageName)
            ? pageName
            : "home"
    );

});


// Open the correct page if a visitor opens a URL with a hash
const initialPage = location.hash.substring(1);

openPage(
    document.getElementById(initialPage)
        ? initialPage
        : "home"
);


// ============================
// 2. LIVE CLOCK
// ============================

function updateClock() {

    const clock = document.getElementById("clock");

    const now = new Date();

    clock.textContent = now.toLocaleTimeString(
        "en-MY",
        {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        }
    );

}

updateClock();

setInterval(updateClock, 1000);


// ============================
// 3. NIGHT MODE
// ============================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");

    themeToggle.textContent = darkMode
        ? "☀ Day Blue"
        : "☾ Night Blue";

});


// ============================
// 4. PROJECT DETAILS
// ============================

const projectInformation = {

    recycling: {
        title: "Smart Recycling Reward System",
        description:
            "This project proposes a menu-driven C++ program " +
            "that records recyclable materials by type and weight, " +
            "calculates reward points and encourages sustainable " +
            "recycling habits."
    },

    website: {
        title: "Personal Website Development",
        description:
            "This project involves designing and developing " +
            "an interactive personal portfolio using HTML, CSS " +
            "and JavaScript. It demonstrates web development " +
            "and user interface design skills."
    },

    assignments: {
        title: "Academic Assignments",
        description:
            "This section presents selected university coursework, " +
            "presentations, research activities and group projects. " +
            "Each activity contributes to my academic and personal " +
            "development."
    }

};


const projectButtons = document.querySelectorAll(
    "[data-project]"
);

const detailBox = document.getElementById("project-detail");

const detailTitle = document.getElementById("detail-title");

const detailDescription = document.getElementById(
    "detail-description"
);


projectButtons.forEach(button => {

    button.addEventListener("click", () => {

        const projectName = button.dataset.project;

        const project = projectInformation[projectName];

        if (!project) return;

        detailTitle.textContent = project.title;

        detailDescription.textContent = project.description;

        detailBox.hidden = false;

        detailBox.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

});


// Close project details
function closeProjectDetails() {

    detailBox.hidden = true;

}

document.getElementById("close-project").addEventListener(
    "click",
    closeProjectDetails
);

const initialPage = location.hash.substring(1);

openPage(
    document.getElementById(initialPage)
        ? initialPage
        : "home"
);
