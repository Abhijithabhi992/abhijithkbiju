# Abhijith K Biju — Portfolio

A lightweight, responsive portfolio built with plain HTML, CSS, and JavaScript. It is ready to publish as a GitHub Pages site without a build step.

## Before publishing

The portfolio is populated from Abhijith's resume. The three AI/LLM projects are Proposal Generator, Temple LLM, and Solar Lead Assistant. Review dates, contact details, public project wording, and the resume copy in `assets/` before publishing. Replace the GitHub project links or add them to the project cards once available.

The site uses `assets/abhijith-portrait.webp`, a smaller copy of `assets/abhijith-portrait.png`, which is a locally processed transparent-background cutout of the provided photo. `assets/Abhijith-K-Biju-CV.pdf` is the downloadable resume.

## Project pop-ups

Each project card opens a pop-up defined in the `PROJECTS` list in `projects.js`. Its home screen is a concept drawn in HTML with sample data. Each has a shareable link, such as `#project-solar`. After editing a CSS or JS file, raise its `?v=` number in `index.html` so visitors get the new version.

## Preview locally

From the portfolio folder, run `python -m http.server 8000` and open `http://localhost:8000/`. If port 8000 is already in use, start it with `python -m http.server 8001` and open `http://localhost:8001/`.

## Publish with GitHub Pages

1. Create a GitHub repository for the portfolio and add these files to its root.
2. Push the files to the repository's default branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select the default branch and `/(root)`, then save.
5. GitHub Pages will provide the published URL in the Pages settings.

The Neural Leap mini-platformer is a dependency-free 960×540 canvas game. Its `initNeuralLeap(root)` initializer mounts into a game-console element; the canvas scales responsively while preserving its 16:9 aspect ratio. It includes fixed-step physics, coyote time, buffered double-jumps, solid platforms that can only be entered from above, unpredictable moving and crumbling platforms (some randomly dart away on landing), an automatic restart after a hit, warning-and-relocation pits, telegraphed predators that feint, hop, and chain charges, an endless generated level where shards add time (`CONFIG.endless`), touch controls, pause/mute buttons, and WebAudio effects. The animation pauses when the canvas leaves the viewport or the tab is hidden. To reuse it elsewhere, include the game markup (the IDs in `index.html`), `styles.css`, and `neural-leap.js`, then call `window.initNeuralLeap(container)`. In React, call the initializer in `useEffect` and return `game.destroy()` from the cleanup. Physics, timings, level layout, and colors are grouped in `CONFIG` at the top of `neural-leap.js`. No package installation or build command is required. Google Fonts are optional; the page falls back to system fonts if they are unavailable.
