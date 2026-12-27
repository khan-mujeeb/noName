/**
 * Portfolio projects.
 * - Add a new object to append a project.
 * - Leave `github`, `liveUrl`, or `youtube` as "" if unavailable; UI hides them automatically.
 * - Set `enabled: false` to temporarily hide a project.
 */
const projects = [
    {
        id: "qr-code-scanner",
        enabled: true,
        name: "QR Code Scanner",
        type: "android",
        description:
            "The Google code scanner API provides a complete solution for scanning codes without requiring your app to request camera permission while preserving user privacy. This is accomplished by delegating the task of scanning the code to Google Play services and returning only the scan results to your app.",
        skills: ["Kotlin", "MVVM", "Room DB", "Retrofit", "Coroutines"],
        github: "https://github.com/khan-mujeeb/QR-Code-scanner",
        liveUrl: "https://play.google.com/store/apps/details?id=com.khandev.qrcodescanner",
        liveLabel: "Play Store",
        youtube: "https://www.youtube.com/embed/ibWKqhRQQXA?feature=share",
    },
    {
        id: "crypto-go",
        enabled: true,
        name: "Crypto Go",
        type: "android",
        description:
            "Android application that provides real-time cryptocurrency data using REST APIs. Features include coin search, favorites, pagination for efficient loading, and reduced network usage through optimized data fetching.",
        skills: ["Kotlin", "MVVM", "Retrofit", "Room DB", "Coroutines", "Android Dev"],
        github: "",
        liveUrl: "",
        youtube: "https://www.youtube.com/embed/NXhjTHmQio4?si=V3KsGe7sP8cNHFZ9",
    },
    {
        id: "direct-message",
        enabled: true,
        name: "Direct Message",
        type: "android",
        description:
            "DM is an android-based chat application to connect people around the globe. Features include phone number authentication, permission prompts, real-time chat, real-time notifications, and user active status.",
        skills: ["Kotlin", "MVVM", "Firebase", "Retrofit", "Android Dev", "Background Services"],
        github: "https://github.com/khan-mujeeb/Direct-Message",
        liveUrl: "",
        youtube: "https://www.youtube.com/embed/kXpIPNapFGI?si=uJ46SBcHnUiY1Auc",
    },
    {
        id: "know-your-planet",
        enabled: true,
        name: "Know Your Planet",
        type: "android",
        description:
            "Simple Android application that provides information about the planets in our solar system. It uses the NASA API to fetch the data and display it in a user-friendly manner.",
        skills: ["Kotlin", "MVVM", "Android Dev"],
        github: "https://github.com/khan-mujeeb/Know-Your-Planet",
        liveUrl: "",
        youtube: "https://www.youtube.com/embed/RdhXoIS63BI?si=CSHxgth4MEiXrplz",
    },
    {
        id: "link-wallet",
        enabled: true,
        name: "Link Wallet",
        type: "web",
        description:
            "A browser extension for storing important links such as coding profiles, GitHub, LinkedIn, blogs, and portfolios so they are easy to access during job applications.",
        skills: ["JavaScript", "HTML", "React.js", "Local Storage", "Tailwind CSS", "Chrome Extension"],
        github: "https://github.com/khan-mujeeb/Link-Wallet",
        liveUrl: "https://microsoftedge.microsoft.com/addons/detail/link-wallet/mgcnlecebdnjljkkalpelnhipjnkjfij",
        liveLabel: "Edge Store",
        youtube: "https://www.youtube.com/embed/ceXIlnw5CDU?si=-lyH3lvpTNijEyqt",
    },
    {
        id: "muvii-deakho",
        enabled: true,
        name: "Muvii Deakho",
        type: "web",
        description:
            "Muvii Deakho is a film database powered by the TMDB API. Users can explore recently released movies and TV series, access their details and ratings, discover popular and top-rated films, and receive recommendations for similar movies.",
        skills: ["JavaScript", "React.js", "React Router", "Tailwind CSS", "Redux", "Axios"],
        github: "https://github.com/khan-mujeeb/Muvii-Deakho",
        liveUrl: "https://muvii-deakho-q9qu.vercel.app/",
        liveLabel: "Live Demo",
        youtube: "https://www.youtube.com/embed/Qkn52t2I1S4?si=6lFu6FLSPbAVaJE7",
    },
    {
        id: "palette-pro",
        enabled: true,
        name: "Palette Pro",
        type: "web",
        description:
            "Palette Pro helps users dynamically generate color palettes from images or explore prebuilt palettes for design inspiration.",
        skills: ["JavaScript", "React.js", "React Router", "Tailwind CSS", "Redux", "Color Thief", "Firebase"],
        github: "https://github.com/khan-mujeeb/Color-Palette",
        liveUrl: "https://color-palette-ashy.vercel.app/",
        liveLabel: "Live Demo",
        youtube: "https://www.youtube.com/embed/4W-0oCrlJiU?si=9_dzBQPQ4KSXAzog",
    },
    {
        id: "ai-image-generator",
        enabled: true,
        name: "Ai Image Generator",
        type: "web",
        description:
            "Turn words into AI-generated art and drawings from a text prompt. Enter a prompt to explore generated visuals directly in the web app.",
        skills: ["React.js", "JavaScript", "HTML", "CSS", "Eden AI"],
        github: "https://github.com/khan-mujeeb/AI-Image-Generator",
        liveUrl: "",
        youtube: "https://www.youtube.com/embed/a6vwh2yKT3I?si=l2W9fjwUpKasIEJq",
    },
];

export default projects;
