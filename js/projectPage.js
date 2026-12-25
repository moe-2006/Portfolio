import { projects } from "./projects.js";
import { setupMobileNavigation } from "./navigation.js";


/*
 * =========================================================
 * GET PROJECT FROM URL
 * =========================================================
 *
 * Example URL:
 *
 * project.html?id=syc
 *
 * URLSearchParams lets us retrieve "syc" from the
 * query string without manually parsing the URL.
 */

function getProjectFromURL() {

    const params =
        new URLSearchParams(window.location.search);

    const projectId =
        params.get("id");


    return projects.find(
        project => project.id === projectId
    );

}


/*
 * =========================================================
 * RENDER PROJECT
 * =========================================================
 */

function renderProject(project) {

    const container =
        document.getElementById("project-content");


    /*
     * SYC is currently our first full case study.
     *
     * Later, these sections can be moved into the project
     * data itself so every project can have its own content.
     */
    const isSYC =
        project.id === "syc";


    const liveButton =
        project.liveUrl
            ? `
                <a
                    href="${project.liveUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="button button-primary"
                >
                    Visit live site ↗
                </a>
            `
            : "";


    const heroImage =
        project.images?.homepage || project.image;

    const heroImageDimensions =
        project.imageDimensions?.homepage;


    const adminImage =
        project.images?.admin;

    const adminImageDimensions =
        project.imageDimensions?.admin;


    container.innerHTML = `

        <!-- =============================================
             HERO
        ============================================== -->

        <section class="project-hero">

            <div class="sky" aria-hidden="true">

                <div class="cloud cloud-1">
                    <div class="cloud-shape"></div>
                </div>

                <div class="cloud cloud-2">
                    <div class="cloud-shape"></div>
                </div>

                <div class="stars" aria-hidden="true">
                    <span class="star star-1"></span>
                    <span class="star star-2"></span>
                    <span class="star star-3"></span>
                    <span class="star star-4"></span>
                    <span class="star star-5"></span>
                    <span class="star star-6"></span>
                    <span class="star star-7"></span>
                    <span class="star star-8"></span>
                    <span class="star star-9"></span>
                    <span class="star star-10"></span>
                    <span class="star star-11"></span>
                    <span class="star star-12"></span>
                </div>

            </div>


            <div class="project-hero-inner">

                <a
                    href="index.html#projects"
                    class="project-back"
                >
                    ← Selected work
                </a>


                <p class="project-meta">
                    ${project.category}
                    /
                    ${project.year}
                </p>


                <h1 class="project-title">
                    ${project.title}
                </h1>


                <p class="project-subtitle">
                    ${project.description}
                </p>


                <div class="project-hero-actions">

                    ${liveButton}

                </div>

            </div>

        </section>


        ${
            heroImage
                ? `
                    <div class="project-hero-image reveal">

                        <img
                            src="${heroImage}"
                            alt="${project.title} public website"
                            decoding="async"
                            ${heroImageDimensions ? `width="${heroImageDimensions.width}" height="${heroImageDimensions.height}"` : ""}
                        >

                    </div>
                `
                : ""
        }


        <!-- =============================================
             OVERVIEW
        ============================================== -->

        <section class="case-section">

            <div class="case-section-header">

                <p class="case-number">
                    01 / Overview
                </p>


                <div class="case-content reveal">

                    <h2>
                        The challenge.
                    </h2>

                    <p>
                        Sudanese Youth for Change needed a public-facing
                        website to share its community work, events, news,
                        and endorsed fundraisers. Its team also needed to
                        keep that content current without editing the site's
                        code.
                    </p>

                </div>

            </div>

        </section>


        ${
            isSYC && adminImage
                ? `

                    <!-- =================================
                         CMS
                    ================================== -->

                    <section class="case-section">

                        <div class="case-section-header">

                            <p class="case-number">
                                02 / Behind the site
                            </p>


                            <div class="case-content reveal">

                                <h2>
                                    A custom CMS behind the public site.
                                </h2>

                                <p>
                                    I built an authenticated administration
                                    dashboard that allows authorized users
                                    to create and manage the content displayed
                                    throughout the public website.
                                </p>

                            </div>

                        </div>

                    </section>


                    <div class="admin-showcase reveal">

                        <div class="admin-image">

                            <img
                                src="${adminImage}"
                                alt="Sudanese Youth for Change admin dashboard"
                                loading="lazy"
                                decoding="async"
                                ${adminImageDimensions ? `width="${adminImageDimensions.width}" height="${adminImageDimensions.height}"` : ""}
                            >

                        </div>

                        <p class="image-caption">
                            Custom administration dashboard used to manage
                            public website content.
                        </p>

                    </div>


                    <!-- =================================
                         CMS FEATURES
                    ================================== -->

                    <section class="case-section">

                        <div class="case-section-header">

                            <p class="case-number">
                                03 / Content management
                            </p>


                            <div>

                                <div class="case-content reveal">

                                    <h2>
                                        Built for everyday use.
                                    </h2>

                                    <p>
                                        The dashboard provides a straightforward
                                        workflow for managing the site's primary
                                        content without exposing the underlying
                                        database or codebase.
                                    </p>

                                </div>


                                <div class="feature-grid reveal">

                                    <article class="feature">

                                        <span class="feature-number">
                                            01
                                        </span>

                                        <h3>Events</h3>

                                        <p>
                                            Create, edit, preview, publish,
                                            unpublish, and remove community
                                            events.
                                        </p>

                                    </article>


                                    <article class="feature">

                                        <span class="feature-number">
                                            02
                                        </span>

                                        <h3>News</h3>

                                        <p>
                                            Draft and publish articles with
                                            formatted content and image
                                            management.
                                        </p>

                                    </article>


                                    <article class="feature">

                                        <span class="feature-number">
                                            03
                                        </span>

                                        <h3>Endorsed Funds</h3>

                                        <p>
                                            Manage organizations and
                                            fundraising initiatives displayed
                                            on the public site.
                                        </p>

                                    </article>

                                </div>

                            </div>

                        </div>

                    </section>


                    <!-- =================================
                         ENGINEERING
                    ================================== -->

                    <section class="case-section">

                        <div class="case-section-header">

                            <p class="case-number">
                                04 / Engineering
                            </p>


                            <div>

                                <div class="case-content reveal">

                                    <h2>
                                        Simple on the surface.
                                        More underneath.
                                    </h2>

                                    <p>
                                        The public website and administration
                                        system share a Supabase backend for
                                        structured content, authentication,
                                        authorization, and image storage.
                                    </p>

                                </div>


                                <div class="technology-list reveal">

                                    <div class="technology-row">
                                        <span>JavaScript</span>
                                        <span>Frontend logic</span>
                                    </div>

                                    <div class="technology-row">
                                        <span>Supabase</span>
                                        <span>Backend services</span>
                                    </div>

                                    <div class="technology-row">
                                        <span>PostgreSQL</span>
                                        <span>Content storage</span>
                                    </div>

                                    <div class="technology-row">
                                        <span>Supabase Auth</span>
                                        <span>Administrator authentication</span>
                                    </div>

                                    <div class="technology-row">
                                        <span>Row Level Security</span>
                                        <span>Authorization</span>
                                    </div>

                                    <div class="technology-row">
                                        <span>Supabase Storage</span>
                                        <span>Image management</span>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </section>

                `
                : ""
        }


        <!-- =============================================
             CTA
        ============================================== -->

        <section class="project-cta">
            <div class="project-cta-inner">

                <p>
                    Explore the finished project
                </p>

                <h2>
                    See it in the real world.
                </h2>

                ${liveButton}

            </div>

        </section>

    `;


    /*
     * Update the browser tab title using the
     * selected project's name.
     */
    document.title =
        `${project.title} | Mohaned Abdalla`;


    setupScrollReveals();

}


/*
 * =========================================================
 * REVEAL ANIMATIONS
 * =========================================================
 */

function setupScrollReveals() {

    const elements =
        document.querySelectorAll(".reveal");


    const observer =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


    elements.forEach(element => {
        observer.observe(element);
    });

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
            document.querySelector(".project-hero .stars");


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
 * ERROR PAGE
 * =========================================================
 */

function renderError() {

    const container =
        document.getElementById("project-content");


    container.innerHTML = `

        <div class="project-error">

            <h1>
                Project not found.
            </h1>

            <a href="index.html#projects">
                ← Return to projects
            </a>

        </div>

    `;

}


/*
 * =========================================================
 * INITIALIZATION
 * =========================================================
 */

function init() {

    setupMobileNavigation();

    setupTheme();

    const project =
        getProjectFromURL();


    if (!project) {

        renderError();

        return;

    }


    renderProject(project);

}


document.addEventListener(
    "DOMContentLoaded",
    init
);