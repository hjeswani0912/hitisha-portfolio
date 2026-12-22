# hitisha.vercel.app

Hitisha Jeswani's portfolio. It's plain HTML, CSS and JS, with no build step and nothing to install.

- `content.js`: **all the words**: about, posters, writing, tech, lab, skills, experience, contact
- `index.html`: page structure
- `styles.css`, `app.js`: main styling and behaviour
- `intro.js`: the laptop opening (plays once per visit)
- `hero3d.js`: the 3D studio on the first screen
- `lab.css`, `lab.js`: the Tech & Research lab
- `wall.css`, `wall.js`: the "things i live by" wall
- `assets/posters/`: poster images

Three.js, GSAP and Matter.js load from cdnjs.

## Deploy
1. Create a public GitHub repo named `hitisha` and push these files to the `main` branch.
2. On vercel.com: Add New → Project → import the `hitisha` repo → Framework preset **Other**, leave the build command empty → Deploy.
3. Project → Settings → Domains: set `hitisha.vercel.app` (fallback: `hitishajeswani.vercel.app`).
