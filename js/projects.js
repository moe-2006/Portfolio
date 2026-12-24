/*
 * =========================================================
 * PROJECT DATA
 * =========================================================
 *
 * To add a new project:
 *
 * 1. Add its images to:
 *      assets/images/projects/project-name/
 *
 * 2. Add another object to this array.
 *
 * The homepage will automatically render it.
 */

export const projects = [

    {
    id: "syc",

    title: "SYC Website CMS",

    category: "Web Development",

    year: "2026",

    description:
        "A custom website and content management system built for Sudanese Youth for Change.",

    technologies: [
        "JavaScript",
        "Supabase",
        "PostgreSQL",
        "CSS"
    ],

    image: "assets/images/projects/syc/syc_homepage.avif",

    images: {
        homepage: "assets/images/projects/syc/syc_homepage.avif",
        admin: "assets/images/projects/syc/syc_admin_dashboard.avif"
    },

    imageDimensions: {
        homepage: { width: 1800, height: 1000 },
        admin: { width: 1800, height: 1001 }
    },

    liveUrl: "https://sycaz.org",

    featured: true
}

        

];