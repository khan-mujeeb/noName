/**
 * Published store releases and research papers (flat array, replacing nested carosal.js).
 */
const publications = [
    {
        id: "pub-qr-scanner",
        enabled: true,
        name: "QR CODE SCANNER",
        type: "Android App",
        status: "Published",
        desc: "Allows users to scan QR codes using their phone's camera and provides a fast and secure scanning experience.",
        url: "https://play.google.com/store/apps/dev?id=6242034884087069041",
    },
    {
        id: "pub-link-wallet",
        enabled: true,
        name: "Link Wallet",
        type: "Browser Extension",
        status: "Published",
        desc: "A browser extension for keeping important coding, portfolio, GitHub, LinkedIn, and blog links organized during job applications.",
        url: "https://microsoftedge.microsoft.com/addons/search?hl=en-US&developer=Khan.dev",
    },
    {
        id: "paper-code-saga",
        enabled: true,
        name: "Code Saga",
        type: "Research Paper",
        status: "Academic",
        desc: "Research paper exploring the design, implementation, and evaluation of Code-SAGA, a gamified platform that helps students learn coding fundamentals through interactive games.",
        url: "https://drive.google.com/file/d/1ms9WlTULWQjlFHZCdgs7RgUzku5JrIX5/view",
    },
    {
        id: "paper-qr-scanner",
        enabled: true,
        name: "QR CODE SCANNER",
        type: "Research Paper",
        status: "Academic",
        desc: "A user-friendly and secure Android application developed with Kotlin, Room DB, Coroutines, and the Google Code Scanner API.",
        url: "https://drive.google.com/file/d/1ApSIK63zO6thEy4mVIjgY9LGg7QAp7nl/view",
    },
];

export default publications;
