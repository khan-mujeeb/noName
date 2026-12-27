# Mujeeb Khan — Developer Portfolio

Minimal, single-page React portfolio centered on an automatic diver watch inspired by Japanese mechanical divers, with a single global Light/Dark theme that synchronizes the interface and the watch's photoluminescent green lume.

## Running Locally

```bash
yarn install
yarn dev       # start development server
yarn build     # production build
yarn preview   # preview production build
```

## Project Structure

```text
src/
├── main.jsx                         # Entry point & service worker registration
├── App.jsx                          # Non-scrollable layout shell & rotation controller
├── index.css                        # Light/dark theme tokens & watch lume CSS variables
├── assets/                          # Resume PDF, MK monogram logo & media assets
├── hooks/
│   └── useTheme.js                  # Global theme state (controls UI + watch lume)
├── utils/
│   ├── media.js                     # Safe URL & YouTube helpers
│   ├── time.js                      # Timezone-safe clock & Day-Date formatter
│   └── watchMath.js                 # Dynamic circular ring angle & snap math
├── data/                            # Edit portfolio content here only
│   ├── portfolioConfig.js           # Sections (order/enable/labels) & watch dial text
│   ├── profile.js                   # Name, role, email, phone, bio & focus areas
│   ├── experience.js                # Employment history
│   ├── education.js                 # Academic records
│   ├── projects.js                  # Project cards & links
│   ├── skills.js                    # Technical skill groups
│   ├── publications.js              # Published apps & research papers
│   ├── articles.js                  # Medium articles
│   ├── socials.js                   # Social profiles & store links
│   └── index.js                     # Central barrel export & enabled/URL filtering
└── components/
    ├── Layout/Header.jsx            # Sticky top bar, nav links, resume & theme toggle
    ├── Watch/                       # Modular SVG diver watch (case, dial, hands, bracelet)
    └── Portfolio/
        ├── SectionRouter.jsx        # Maps section IDs to panel components
        └── panels/                  # Home, About, Experience, Projects, Skills, Contact
```

## How to Manage Content Easily

Everything in `src/data/` supports **`enabled: false`** so you can hide any item temporarily without deleting it.

- **Add or edit a project:** Append/edit an object in `src/data/projects.js`. Leave `github`, `liveUrl`, or `youtube` as `""` if unavailable — buttons and video previews hide automatically.
- **Add or edit a job / degree:** Edit `src/data/experience.js` or `src/data/education.js`.
- **Add or hide a social link:** Edit `src/data/socials.js`. Set `showInHero: true` to show it on the Home panel as well.
- **Add a Medium article or publication:** Edit `src/data/articles.js` or `src/data/publications.js`.
- **Reorder, rename, or hide sections:** Edit `SECTIONS` in `src/data/portfolioConfig.js`. The Header, Watch ring labels, circular angle spacing (`360 / count`), keyboard navigation, and footer counter all update automatically.
- **Change watch dial text or bezel rotation:** Edit `WATCH_CONFIG` in `src/data/portfolioConfig.js`.
- **Update resume or logo:** Replace `src/assets/resume.pdf` or `src/assets/img/mk_logo.png` using the same filename.
- **Change theme or lume colors:** Edit the CSS variables in `src/index.css`.
