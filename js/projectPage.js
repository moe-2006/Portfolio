import { projects } from "./projects.js";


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


    const adminImage =
        project.images?.admin;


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
                        More than a public website.
                    </h2>

                    <p>
                        Sudanese Youth for Change needed a public-facing
                        website for its community work, events, news,
                        and endorsed fundraising initiatives — while
                        also making that content manageable without
                        requiring organization leadership to edit
                        the site's source code.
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

            <div class="cloud cloud-contact" aria-hidden="true">
                <div class="cloud-shape"></div>
            </div>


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