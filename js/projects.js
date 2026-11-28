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
        "A custom website and content management system built for the Sudanese Youth Center.",

    technologies: [
        "JavaScript",
        "Supabase",
        "PostgreSQL",
        "CSS"
    ],

    image: "assets/images/projects/syc/syc_homepage.png",

    images: {
        homepage: "assets/images/projects/syc/syc_homepage.png",
        admin: "assets/images/projects/syc/syc_admin_dashboard.png"
    },

    liveUrl: "https://sycaz.org",

    featured: true
},

    {
        id: "project-two",

        title: "Project Two",

        category: "Software",

        year: "2026",

        description:
            "Replace this project with another piece of work you want to showcase.",

        technologies: [
            "Python",
            "C",
            "Linux"
        ],

        image: null,

        featured: true
    },


    {
        id: "project-three",

        title: "Project Three",

        category: "Computer Science",

        year: "2026",

        description:
            "Another project can go here. The layout automatically alternates as projects are added.",

        technologies: [
            "JavaScript",
            "HTML",
            "CSS"
        ],

        image: null,

        featured: true
    }

];