/**
 * Central barrel export & filtering helpers for all portfolio data.
 * Components import from here so hiding/enabling items works uniformly.
 */
import articlesRaw from "./articles.js";
import educationRaw from "./education.js";
import experienceRaw from "./experience.js";
import { PROJECT_FILTERS, SECTIONS, WATCH_CONFIG } from "./portfolioConfig.js";
import profile from "./profile.js";
import projectsRaw from "./projects.js";
import publicationsRaw from "./publications.js";
import skillsRaw from "./skills.js";
import socialsRaw from "./socials.js";
import { isValidUrl } from "../utils/media.js";
import { buildCircularSections } from "../utils/watchMath.js";

const getEnabled = (list) => list.filter((item) => item.enabled !== false);

export const activeSections = buildCircularSections(getEnabled(SECTIONS));
export const watchConfig = WATCH_CONFIG;
export const projectFilters = PROJECT_FILTERS;

export { profile };
export const experienceList = getEnabled(experienceRaw);
export const educationList = getEnabled(educationRaw);
export const projectList = getEnabled(projectsRaw);
export const skillList = getEnabled(skillsRaw);
export const publicationList = getEnabled(publicationsRaw).filter((item) =>
    isValidUrl(item.url)
);
export const articleList = getEnabled(articlesRaw).filter((item) =>
    isValidUrl(item.url)
);
export const socialList = getEnabled(socialsRaw).filter((item) =>
    isValidUrl(item.url)
);
export const heroSocialList = socialList.filter((item) => item.showInHero);
