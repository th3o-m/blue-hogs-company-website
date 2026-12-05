# Blue Hogs

Company profile and student finance website for Blue Hogs in Botswana. A responsive React frontend with a photographic landing page, a paginated company book, a student loan guide, a semester planner and direct contact links.

## Preview

Open `index.html` in a browser after extracting the project, or run `npm run dev` with Node.js 20 or newer. The local server uses http://127.0.0.1:4173. No dependency installation or environment variables are required.

## Build and deploy

Run `npm run build`. The production site is written to `dist/`. Run `npm run preview` to serve that output.

In Vercel, import the GitHub repository and use the repository root as the project directory. The checked-in `vercel.json` sets the build command to `npm run build` and the output directory to `dist`.

## Edit the site

- `src/decks.js` holds all book pages, email and telephone details.
- `src/app.js` contains the landing page, navigation, photo gallery and reader. Each book page has a shareable URL fragment. Use the left and right arrow keys to turn pages and Escape to close.
- `src/site.css` defines typography, spacing, colours, breakpoints and reduced motion support.
- `public/images/` contains three generated editorial illustrations. The people and campus scenes are illustrative. The supplied company artwork appears in the entrance animation. Its crowned hog emblem identifies the site in navigation, deck covers and the browser tab.
- `index.html` includes page metadata, the initial loading state and contact details for visitors using a browser without JavaScript.

## Dependencies and credits

React and React DOM 18.3.1 and HTM 3.1.1 are bundled in `vendor/` for offline use. HTM supplies tagged templates for React elements without a transpiler. Instrument Serif is self-hosted. The initial loading screen adapts [Loading UI's Ring](https://www.loading-ui.com/r/ring.json) to static HTML so it can display before React loads. Licence notices are included in `licenses/`.

The website links to the company's email and telephone channels for enquiries. Loan amounts, pricing and eligibility are handled by the company directly.
