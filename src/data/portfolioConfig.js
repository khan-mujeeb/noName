/**
 * Single control file for portfolio sections and watch dial settings.
 * - Reorder items to change navigation order everywhere.
 * - Set `enabled: false` to hide a section without deleting it.
 * - Watch ring angles auto-distribute evenly around 360°.
 */

export const SECTIONS = [
    { id: "home", label: "Home", watchLabel: "HOME", align: "center", enabled: true },
    { id: "about", label: "About", watchLabel: "ABOUT", align: "top", enabled: true },
    { id: "experience", label: "Experience", watchLabel: "EXP", align: "top", enabled: true },
    { id: "projects", label: "Projects", watchLabel: "WORK", align: "top", enabled: true },
    { id: "skills", label: "Skills", watchLabel: "SKILLS", align: "center", enabled: true },
    { id: "contact", label: "Social", watchLabel: "SOCIAL", align: "center", enabled: true },
];

export const WATCH_CONFIG = {
    dialTitle: "MK-2027",
    dialSubtitle: "AUTOMATIC",
    dialBottomLine1: "DIVER'S 100M",
    dialBottomLine2: "24 JEWELS · IST",
    bezelRotationFactor: 0.2, // 0 keeps the diver bezel stationary
    dayDateZone: "Asia/Kolkata",
};

export const PROJECT_FILTERS = [
    { id: "all", label: "All" },
    { id: "android", label: "Android" },
    { id: "web", label: "Web" },
];
