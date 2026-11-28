import { projects } from "./projects.js";


/*
 * =========================================================
 * PROJECT RENDERING
 * =========================================================
 */

function createProject(project, index) {

    const projectElement = document.createElement("article");

    projectElement.className = "project reveal";


    /*
     * If an image exists, display it.
     *
     * Otherwise we show a clean placeholder so the layout
     * still works while you're building the portfolio.
     */
    const imageContent = project.image
        ? `
            <img
                src="${project.image}"
                alt="${project.title}"
                class="project-image"
            >
        `
        : `
            <div class="project-placeholder">
                Project screenshot coming soon
            </div>
        `;


    /*
     * Convert the technology array into individual tags.
     */
    const technologyTags = project.technologies
        .map(
            technology =>
                `<span>${technology}</span>`
        )
        .join("");


    projectElement.innerHTML = `

        <a
            href="project.html?id=${project.id}"
            class="project-image-wrapper"
            aria-label="View ${project.title}"
        >
            ${imageContent}
        </a>


        <div class="project-info">

            <p class="project-number">
                ${String(index + 1).padStart(2, "0")}
                /
                ${project.category}
                /
                ${project.year}
            </p>

            <h3>
                ${project.title}
            </h3>

            <p class="project-description">
                ${project.description}
            </p>

            <div class="project-technologies">
                ${technologyTags}
            </div>

            <a
                href="project.html?id=${project.id}"
                class="project-link"
            >
                View project →
            </a>

        </div>
    `;


    return projectElement;
}


function renderProjects() {

    const container =
        document.getElementById("projects-container");


    if (!container) {
        return;
    }


    projects
        .filter(project => project.featured)
        .forEach((project, index) => {

            const projectElement =
                createProject(project, index);

            container.appendChild(projectElement);

        });

}


/*
 * =========================================================
 * NAVIGATION
 * =========================================================
 */

function setupNavigation() {

    const header =
        document.querySelector(".site-header");


    if (!header) {
        return;
    }


    function updateHeader() {

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        }
        else {
            header.classList.remove("scrolled");
        }

    }


    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );


    updateHeader();

}


/*
 * =========================================================
 * SCROLL REVEALS
 * =========================================================
 */

function setupScrollReveals() {

    const elements =
        document.querySelectorAll(".reveal");


    /*
     * IntersectionObserver lets the browser efficiently
     * detect when an element enters the viewport.
     *
     * This is much better than checking every element
     * manually during every scroll event.
     */
    const observer =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        /*
                         * Once revealed, we no longer need
                         * to observe the element.
                         */
                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.15
            }

        );


    elements.forEach(element => {
        observer.observe(element);
    });

}


/*
 * =========================================================
 * FOOTER YEAR
 * =========================================================
 */

function setCurrentYear() {

    const yearElement =
        document.getElementById("current-year");


    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }

}


/*
 * =========================================================
 * INITIALIZATION
 * =========================================================
 */

function init() {

    /*
     * Render projects first because they need to exist
     * before we attach the reveal observer.
     */
    renderProjects();

    setupNavigation();

    setupScrollReveals();

    setCurrentYear();

}


document.addEventListener(
    "DOMContentLoaded",
    init
);