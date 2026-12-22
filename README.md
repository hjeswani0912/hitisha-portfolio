<div align="center">

<a href="https://hitishajeswani.vercel.app"><img src="docs/opening.jpg" alt="A silver laptop floating in a dark plum room. The live portfolio is glowing on its screen." width="100%"></a>

# I love making things that feel something.

**The portfolio of Hitisha Jeswani**, a CSE student who builds, designs and writes, and feels all of it.

[![Live site](https://img.shields.io/badge/open_the_site-D81B5A?style=for-the-badge)](https://hitishajeswani.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-4B1D4F?style=for-the-badge)](https://www.linkedin.com/in/hitisha-jeswani)
[![Email](https://img.shields.io/badge/say_hi-FFC877?style=for-the-badge)](mailto:hitisha.2502051844@muj.manipal.edu)

![HTML](https://img.shields.io/badge/HTML-232138?style=flat-square&logo=html5&logoColor=FF5C93)
![CSS](https://img.shields.io/badge/CSS-232138?style=flat-square&logo=css3&logoColor=FF5C93)
![JavaScript](https://img.shields.io/badge/JavaScript-232138?style=flat-square&logo=javascript&logoColor=FFC877)
![Three.js](https://img.shields.io/badge/Three.js-232138?style=flat-square&logo=threedotjs&logoColor=F6EDE0)
![GSAP](https://img.shields.io/badge/GSAP-232138?style=flat-square&logo=greensock&logoColor=8FD9B6)
![Vercel](https://img.shields.io/badge/Vercel-232138?style=flat-square&logo=vercel&logoColor=F6EDE0)

</div>

```js
const hitisha = {
  builds: "apps + ML",
  writes: "poems",
  needs: "snacks first",
}

hitisha.ship()
```

## Walk in

You don't load this site, you enter it. A laptop rises out of the dark, its screen wakes with a thin pink line, and the camera moves in until the website *is* your browser.

<img src="docs/studio.jpg" alt="The 3D studio: giant lavender letters spelling Hitisha, a pink lamp, books, a laptop, pani puri, ice cream, juice and fruit on a desk" width="100%">

Inside is a tiny 3D studio. The lamp follows you, the ID card flips, the laptop opens the projects, the books open the bookshelf, and the pani puri has opinions.

### One desk, four worlds

Design, writing, tech, experience. Pick one and the whole room changes.

<img src="docs/worlds.jpg" alt="The same studio in four colour worlds: raspberry for design, aubergine for writing, blue for tech, ember for experience" width="100%">

## Look around

<table>
<tr>
<td width="50%" valign="top"><img src="docs/lab.jpg" alt="Editorial heading: where curiosity meets computation"><br><b>The lab</b><br>Case studies, research notes and every project, on paper instead of cards.</td>
<td width="50%" valign="top"><img src="docs/skills.jpg" alt="A keyboard whose keys are technical skills"><br><b>The keyboard</b><br>Every key is a tool I build with. Press one to see where I used it. The space bar is for snacks.</td>
</tr>
</table>

<img src="docs/wall.jpg" alt="A paper wall with a postcard, a pink letter, a hungry brain note and a menu" width="100%">

**Things I live by.** Four paper keepsakes on a sunlit wall. Pick one up and a handwritten line slides out.

## Some of what's on file

| Project | What it is |
| --- | --- |
| **Federated learning** | Ongoing research: training AI across devices without moving private data |
| **CYRA** | An AI hormonal health companion for PCOS awareness |
| **Pragati** | An AI business advisor for rural entrepreneurs. Cleared the SIH 2026 internal round |
| **CertaintyIQ** | Demand forecasting that gives honest ranges, not false certainty |
| **RoadSoS** | A mobile-first app for road emergencies |
| **CraveCraft** | Food ordering and nutrition on a Java backend, naturally |

## How the trick works

- **The opening is not a video.** The laptop is drawn in Three.js with a hole where its screen should be. The real page sits behind it, bent with a CSS matrix to match the screen on every frame, so nothing is swapped when you arrive.
- **The desk is all code.** Every object, from the lamp to the ice cream, is built from geometry. There are no 3D model files.
- **It stays polite.** The opening plays once per visit and can be skipped. Reduced motion is respected, the 3D pauses when it's off screen, and browsers without WebGL get an illustrated version.

## Run it

No build step, nothing to install.

```bash
git clone https://github.com/hjeswani0912/hitisha-portfolio.git
cd hitisha-portfolio
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

<details>
<summary><b>What lives where</b></summary>

| File | What it does |
| --- | --- |
| `content.js` | All the words: about, projects, skills, writing, experience, contact |
| `index.html` | Page structure |
| `styles.css`, `app.js` | Main styling and behaviour |
| `intro.js` | The laptop opening |
| `hero3d.js` | The 3D studio and its four worlds |
| `lab.css`, `lab.js` | The tech and research lab |
| `wall.css`, `wall.js` | The "things i live by" wall |
| `assets/posters/` | My posters |

</details>

---

<div align="center">

*a little food before a little brilliance, please.*

**— hitisha**

<sub>The words, poems and posters here are mine. Please ask before reusing them.</sub>

</div>
