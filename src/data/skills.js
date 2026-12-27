/**
 * Skill categories derived strictly from existing repository data.
 * Set `enabled: false` to hide a category without deleting it.
 */
const skills = [
    {
        id: "programming",
        enabled: true,
        title: "Programming",
        items: ["Java", "Kotlin", "JavaScript", "C++", "SQL"],
    },
    {
        id: "android",
        enabled: true,
        title: "Android Development",
        items: [
            "Android",
            "Android Studio",
            "MVVM",
            "Room DB",
            "Retrofit",
            "Coroutines",
            "Firebase",
            "Background Services",
        ],
    },
    {
        id: "web",
        enabled: true,
        title: "Web Development",
        items: [
            "React.js",
            "Redux",
            "React Router",
            "Tailwind CSS",
            "HTML",
            "CSS",
            "Axios",
            "Local Storage",
            "Chrome Extension",
        ],
    },
    {
        id: "automation",
        enabled: true,
        title: "Automation & Testing",
        items: [
            "Selenium",
            "Java Selenium",
            "Module-Level Testing",
            "Regression Automation",
            "Postman",
        ],
    },
    {
        id: "systems",
        enabled: true,
        title: "Systems & Tools",
        items: ["Git", "VS Code", "GDB", "Log Tracing", "Runtime Diagnostics"],
    },
];

export default skills;
