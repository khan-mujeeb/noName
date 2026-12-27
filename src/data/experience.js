/**
 * Employment history. Set `enabled: false` to hide an entry without deleting it.
 */
const experience = [
    {
        id: "tcs-vil-crm",
        enabled: true,
        title: "Software Engineer",
        organization: "Tata Consultancy Services - VIL CRM Project",
        location: "Mumbai, India",
        date: "Current",
        summary:
            "Working with dual responsibility across frontend development and Java Selenium-based test automation for CRM workflows.",
        highlights: [
            "Building and enhancing frontend features for enterprise CRM use cases.",
            "Developing Selenium automation with Java to improve regression coverage and release confidence.",
            "Collaborating across development and testing workflows to deliver stable customer-facing CRM modules.",
        ],
        technologies: ["Frontend Development", "Java", "Selenium"],
    },
    {
        id: "tcs-nse",
        enabled: true,
        title: "Software Engineer",
        organization: "Tata Consultancy Services - NSE Trading Systems",
        location: "Mumbai, India",
        date: "Jan 2025 - Present",
        summary:
            "Contributed to the engineering team at National Stock Exchange, building and maintaining scalable backend services for critical financial platforms.",
        highlights: [
            "Enhanced backend modules with focus on performance optimization and low-latency processing.",
            "Built automation scripts for deployments, monitoring, and operational workflows to reduce manual effort.",
            "Performed module-level testing, debugging, and performance analysis using GDB, log tracing, and runtime diagnostics.",
            "Collaborated with QA and infrastructure teams on production troubleshooting, documentation, and knowledge transfer.",
        ],
        technologies: ["Backend Systems", "GDB", "Automation"],
    },
];

export default experience;
