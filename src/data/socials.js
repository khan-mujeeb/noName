/**
 * Social profiles & stores.
 * - Set `showInHero: true` to display directly in the Home panel.
 * - Set `enabled: false` to hide a profile temporarily.
 */
const socials = [
    {
        id: "github",
        enabled: true,
        showInHero: true,
        label: "GitHub",
        value: "github.com/khan-mujeeb",
        url: "https://github.com/khan-mujeeb",
    },
    {
        id: "linkedin",
        enabled: true,
        showInHero: true,
        label: "LinkedIn",
        value: "in/mujeeb-ur-rahman-khan",
        url: "https://www.linkedin.com/in/mujeeb-ur-rahman-khan/",
    },
    {
        id: "medium",
        enabled: true,
        showInHero: false,
        label: "Medium",
        value: "@mujeebkhan1831",
        url: "https://medium.com/@mujeebkhan1831",
    },
    {
        id: "leetcode",
        enabled: true,
        showInHero: false,
        label: "LeetCode",
        value: "mujeebkhan1831",
        url: "https://leetcode.com/mujeebkhan1831/",
    },
    {
        id: "google-play",
        enabled: true,
        showInHero: false,
        label: "Google Play",
        value: "Khan.dev",
        url: "https://play.google.com/store/apps/dev?id=6242034884087069041",
    },
    {
        id: "edge-addons",
        enabled: true,
        showInHero: false,
        label: "Edge Add-ons",
        value: "Khan.dev",
        url: "https://microsoftedge.microsoft.com/addons/search?hl=en-US&developer=Khan.dev",
    },
    {
        id: "twitter",
        enabled: true,
        showInHero: false,
        label: "X / Twitter",
        value: "@mujeebk51620752",
        url: "https://twitter.com/mujeebk51620752",
    },
    {
        id: "youtube",
        enabled: true,
        showInHero: false,
        label: "YouTube",
        value: "@mujeebkhan4919",
        url: "https://www.youtube.com/@mujeebkhan4919/shorts",
    },
    // Original repo URL had a duplicated prefix — verify and enable if desired:
    // {
    //     id: "geeksforgeeks",
    //     enabled: false,
    //     showInHero: false,
    //     label: "GeeksforGeeks",
    //     value: "mujeebkhan1831",
    //     url: "https://auth.geeksforgeeks.org/user/mujeebkhan1831/",
    // },
];

export default socials;
