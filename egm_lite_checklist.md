# Homepage 3D implementation

User authorized implementation of the room → laptop → portfolio experience.
Baseline: 67ddc5a864c8d3f17140681c90ad8d9b7987ebdf. Working tree initially clean.

- [x] Add Three.js and GSAP dependencies and lockfile.
- [x] Create a procedural student room, animated avatar, laptop screen, and scroll camera in src/features/home/roomScene.js.
- [x] Create RoomIntro.jsx and home.css with loading, skip, reduced-motion, mobile and WebGL fallbacks and cleanup.
- [x] Fix Pages.jsx flex sizing so tabs scroll without overflowing the profile.
- [x] Update Main.jsx to precede the homepage shell with the intro; replace Home.jsx with AI / agentic AI / full stack profile.
- [x] Verify build, targeted lint, browser behavior where available, and document limitations.

No external models or paid assets required. Character will be a stylized procedural avatar, not a custom rig matching the reference render.
Performance target requires empirical browser/device measurement; no universal FPS guarantee.

## Verification

- Targeted ESLint passed for all changed JavaScript/JSX files.
- Production build passed; scene is a separate lazy-loaded chunk.
- Browser verified room rendering, scroll camera movement, live profile handoff, and skip-to-profile focus.
- 390px mobile viewport verified with no document horizontal overflow.
- Browser showed no application errors.
- Reduced-motion and unavailable-WebGL fallback implemented; those environments were not emulated in browser QA.
- FPS on physical devices is not measured. The procedural avatar intentionally has basic typing/breathing motion rather than a custom skeletal rig.

## Detailed room upgrade

User authorized implementing the researched cinematic room direction. Existing homepage implementation above is the starting state; snapshots of the three scene files are in /tmp/portfolio-room-baseline. Preserve unrelated changes.

- [x] Replace the geometric student with an attributed, locally served skinned character, posed at the desk.
- [x] Add locally served material maps, rounded furniture, detailed room dressing, and warm/cool shadowed lighting.
- [x] Reframe the opening camera inside the room and keep the laptop transition, keyboard skip, and reduced-motion behavior.
- [x] Verify scroll stages, navigation cleanup, narrow layout, targeted lint, and production build.

No Blender installation is available. Use imported assets and authored geometry; do not claim an offline baked scene or exact match to the generated reference.

### Upgrade validation

- Targeted ESLint passed for all homepage and shared layout files.
- `node scripts/check-room-assets.mjs` passed against the actual shipped GLB and eight WebP maps, including seated wrist/foot bounds and animation transforms.
- Production build passed. The lazy scene chunk is approximately 219 KB gzipped; local room assets total approximately 3.4 MB. Vite reports a large-chunk advisory.
- Browser checked at 1440×900 and 390×844: imported character, material orientation, camera movement, reverse scrolling, profile handoff, skip focus, and project navigation. Leaving home removes the canvas. No application errors observed.
- Physical-device frame rate and forced reduced-motion/WebGL-loss scenarios were not measured in this upgrade. Existing fallback logic is retained.
- Character and material sources and licenses are recorded in public/room/CREDITS.md.

## Illustrated anime intro

User requested a 2D illustration/anime direction inspired by https://d-a-d.gr/en/.
The reference was inspected in the browser; original artwork is generated for this project.

- [x] Add original ink landscape and transparent developer character as local WebP assets with provenance.
- [x] Implement InkIntro.jsx and ink-intro.css with layered GSAP scroll animation, subtle ambient motion, pointer parallax, skip navigation, and a reduced-motion static view.
- [x] Switch Main.jsx homepage introduction to the illustrated version, retaining existing portfolio routes.
- [x] Verify build, targeted lint, desktop/mobile layout, illustrated story, profile handoff and navigation cleanup.

The avatar is fictional and does not claim to depict the portfolio owner. The older room implementation is preserved but is not imported by the active homepage.

Illustrated intro validation: targeted lint and production build passed. Browser verified at 1440×900 and 390×844; checked the two compositions, mobile overflow, reverse scroll reset, skip focus and project navigation. No browser errors or warnings observed. The active intro has no WebGL canvas. Reduced-motion static treatment is implemented but not emulated in this browser session.

## Whole-site ink and paper theme

User authorized extending the illustrated theme across the entire website. Starting source is preserved in /tmp/portfolio-paper-baseline; retain unrelated existing work.

- [x] Replace the IDE shell with accessible paper-themed header, navigation, page headings and footer.
- [x] Apply shared paper tokens, typography, imagery, responsive layouts and restrained route transitions.
- [x] Restyle Home, About, Projects, Articles, GitHub, Contact, Settings and Error pages.
- [x] Keep theme choices within the illustrated palette and persist the selected paper tone.
- [x] Provide themed empty/error states for remote feeds and accurate contact submission feedback.
- [x] Verify all routes, phone navigation, palette selection, contact validation, lint and production build.

Do not send a real contact message while testing. External feeds may be unavailable; retain themed fallbacks and recovery links.


Whole-site validation: strict targeted ESLint, production build and whitespace diff check passed. Browser checked all seven routes and the 404 page, desktop and 390px phone layouts, mobile navigation, saved palette persistence, empty contact form validation, live journal/GitHub retrieval, and intro-to-profile handoff. No email was sent. Feed failures and reduced-motion settings were not force-emulated. Vite retains its large-chunk advisory; physical-device frame rate was not measured.
