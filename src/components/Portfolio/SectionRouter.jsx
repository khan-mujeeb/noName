import AboutPanel from "./panels/AboutPanel.jsx";
import ContactPanel from "./panels/ContactPanel.jsx";
import ExperiencePanel from "./panels/ExperiencePanel.jsx";
import HomePanel from "./panels/HomePanel.jsx";
import ProjectsPanel from "./panels/ProjectsPanel.jsx";
import SkillsPanel from "./panels/SkillsPanel.jsx";

/**
 * Registry mapping section IDs (from src/data/portfolioConfig.js) to their panel component.
 * Add a new section by registering its component here and adding its entry in portfolioConfig.js.
 */
const PANEL_MAP = {
    home: HomePanel,
    about: AboutPanel,
    experience: ExperiencePanel,
    projects: ProjectsPanel,
    skills: SkillsPanel,
    contact: ContactPanel,
};

const SectionRouter = ({ activeSection, onNavigate }) => {
    const ActivePanel = PANEL_MAP[activeSection] || HomePanel;
    return <ActivePanel key={activeSection} onNavigate={onNavigate} />;
};

export default SectionRouter;
