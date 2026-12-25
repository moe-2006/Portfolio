import { projects } from "./projects.js";
import { setupMobileNavigation } from "./navigation.js";


/*
 * =========================================================
 * PROJECT RENDERING
 * =========================================================
 */

function createProject(project, index) {

    const projectElement = document.createElement("article");

    projectElement.className = "project reveal";

    const imageDimensions =
        project.imageDimensions?.homepage;

    const imageSizeAttributes =
        imageDimensions
            ? `width="${imageDimensions.width}" height="${imageDimensions.height}"`
            : "";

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
                loading="lazy"
                decoding="async"
                ${imageSizeAttributes}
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

    setupMobileNavigation();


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
 * THEME
 * =========================================================
 */

function setupTheme() {

    const toggle =
        document.getElementById("theme-toggle");

    const label =
        toggle?.querySelector(".theme-label");


    if (!toggle || !label) {
        return;
    }

    let shootingStarTimer;
    const activeShootingStars = [];


    function spawnShootingStar() {

        if (
            document.documentElement.dataset.theme !== "dark"
            || window.matchMedia("(prefers-reduced-motion: reduce)").matches
            || activeShootingStars.length >= 3
        ) {
            return;
        }


        const starsContainer =
            document.querySelector(".hero .stars");


        if (!starsContainer) {
            return;
        }


        const shootingStar =
            document.createElement("span");

        const topPercent =
            -12 + Math.random() * 40;

        const leftPercent =
            101 + Math.random() * 4;

        const topPixels =
            window.innerHeight * topPercent / 100;

        const leftPixels =
            window.innerWidth * leftPercent / 100;

        const travelDistance =
            Math.min(
                1000,
                (leftPixels - 8) / Math.SQRT1_2,
                (window.innerHeight - topPixels - 8) / Math.SQRT1_2
            );


        shootingStar.className = "shooting-star";
        shootingStar.setAttribute("aria-hidden", "true");
        shootingStar.style.setProperty(
            "--shooting-top",
            `${topPercent}%`
        );
        shootingStar.style.setProperty(
            "--shooting-left",
            `${leftPercent}%`
        );
        shootingStar.style.setProperty(
            "--shooting-distance",
            `${-travelDistance}px`
        );
        shootingStar.style.setProperty(
            "--shooting-duration",
            `${2.2 + Math.random() * 2.3}s`
        );

        activeShootingStars.push(shootingStar);

        shootingStar.addEventListener(
            "animationend",
            () => {
                shootingStar.remove();
                const activeIndex =
                    activeShootingStars.indexOf(shootingStar);

                if (activeIndex !== -1) {
                    activeShootingStars.splice(activeIndex, 1);
                }
            },
            { once: true }
        );


        starsContainer.appendChild(shootingStar);

    }


    function scheduleShootingStar(firstAfterThemeChange = false) {

        window.clearTimeout(shootingStarTimer);


        if (
            document.documentElement.dataset.theme !== "dark"
            || window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            activeShootingStars.forEach(
                shootingStar => shootingStar.remove()
            );
            activeShootingStars.length = 0;
            return;
        }


        const delay =
            firstAfterThemeChange
                ? 1000
                : 4000 + Math.floor(Math.random() * 4001);


        shootingStarTimer =
            window.setTimeout(() => {

                const burstRoll = Math.random();
                const burstSize =
                    burstRoll < 0.5
                        ? 1
                        : burstRoll < 0.9
                            ? 2
                            : 3;


                for (let index = 0; index < burstSize; index += 1) {
                    spawnShootingStar();
                }


                scheduleShootingStar();

            }, delay);

    }


    /*
     * Restore the visitor's previous choice.
     */
    const savedTheme =
        localStorage.getItem("portfolio-theme");


    if (savedTheme === "dark") {
        document.documentElement.dataset.theme = "dark";
    }


    function updateThemeButton() {

        const isDark =
            document.documentElement.dataset.theme === "dark";


        label.textContent =
            isDark ? "Day Mode" : "Night Mode";


        toggle.setAttribute(
            "aria-label",
            isDark
                ? "Switch to day mode"
                : "Switch to night mode"
        );
        toggle.setAttribute("aria-pressed", String(isDark));

        scheduleShootingStar(isDark);

    }


    toggle.addEventListener("click", () => {

        const isDark =
            document.documentElement.dataset.theme === "dark";


        if (isDark) {

            delete document.documentElement.dataset.theme;

            localStorage.setItem(
                "portfolio-theme",
                "light"
            );

        }
        else {

            document.documentElement.dataset.theme = "dark";

            localStorage.setItem(
                "portfolio-theme",
                "dark"
            );

        }


        updateThemeButton();

    });


    updateThemeButton();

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

    setupTheme();

}


document.addEventListener(
    "DOMContentLoaded",
    init
);