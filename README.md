# Mayur Hiware — Portfolio

A static website (HTML, CSS, vanilla JS, GSAP + ScrollTrigger). No build step and no dependencies.

## Run locally
    npm start            # serves on http://localhost:3000  (uses npx serve)
    # or, without Node:
    python3 -m http.server 3000

## Build / deploy
There is no build. Deploy the folder as-is (e.g. `firebase deploy --only hosting` with `public` set to `.`).

## Structure
- `index.html` — home page; `js/main.js` drives the animations
- `work/*.html` — case-study pages; `js/case-study.js` drives their animations
- `css/theme.css` — gradient hero, texture, square social sidebar (loaded after the base styles)
- `css/achievements-stack.css` — simple grid layout for achievement cards (no overlapping)
- `css/`, `js/gsap.min.js`, `js/ScrollTrigger.min.js`, `fonts/`, `images/`
- `tools/create_case_studies.js` — regenerates case study pages

## Recent Updates

### Achievement Section Redesign
- **Simple Grid Layout**: Changed from overlapping/stacking cards to a clean 3-column grid
- **Non-Overlapping Cards**: All achievement cards are now displayed equally with no z-index stacking
- **Achievement Proof Gallery**: Added a new section at the bottom with 6 image cards showcasing:
  - Project screenshots (TRACE, Issue Alliance, HRMitra, GenMail, Praman)
  - Academic achievements
- **Responsive Design**: 
  - Mobile: 1 column
  - Tablet: 2 columns
  - Desktop: 3 columns
- **Smooth Animations**: Simple fade-in on scroll with hover lift effects

### How to Add More Achievement Proof Images
1. Add your images to the `images/` folder
2. Edit the `index.html` file in the achievements section
3. Copy one of the existing `.achievement-proof-card` divs
4. Update the image src, title, and description
5. The grid will automatically adjust to accommodate new items

## Notes
- No environment variables or secrets are needed.
- The "Visit site" links point to external live sites that are not part of this project.

## Design notes
- Hero: gradient with overlay. Edit it in `css/theme.css` (`.hero-gradient`).
- Social sidebar: square stacked icons on the left (screen width 1200px and up). Edit the links in the `<nav class="social-sidebar">` block in `index.html`.
- The header and sidebar are white over the hero and switch colour automatically on cream, dark and green sections (`js/main.js`: `initHeroTheme`, plus `data-dock-night` sections).
- Achievements: Simple grid layout with equal prominence for all cards. No stacking/overlapping effects.
