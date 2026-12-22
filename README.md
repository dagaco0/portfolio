# Portfolio

Source of <https://dagaco0.github.io/portfolio/>. Plain HTML, CSS and JavaScript with no build step: GitHub Pages publishes the `public_diplay` branch, so push there too: `git push origin timeline:public_diplay`. The live site is the `timeline` branch; `master` holds the version with separate lists.

| File | What it is |
|---|---|
| `index.html` / `es/index.html` | The page in English / Spanish. Change both. |
| `assets/style.css` | Colours, type and layout |
| `assets/portrait.jpg` / `daniel.jpg` | The photo on the page / on the CVs |
| `assets/logos/` | Technology logos and language flags, taken from the CV |
| `assets/theme.js` | The day/night switch. Night colours are at the top of `style.css` |
| `cv/` | The CV as PDF, and the HTML each PDF is printed from |

## Adding a project

Put pictures in `assets/`, then paste this at the `PROJECTS` comment in both pages (use `../assets/` in the Spanish one):

```html
<section id="projects">
  <div class="wrap">
    <h2>Projects</h2>
    <div class="projects">
      <div>
        <img src="assets/my-project.jpg" alt="What the picture shows" style="width:100%">
        <h3>Project name</h3>
        <p>The problem, what you did, and the result.</p>
      </div>
    </div>
  </div>
</section>
```

## Updating the CV

Edit `cv/cv-en.html` or `cv/cv-es.html`, open it in Chrome, and print to PDF (A4, background graphics on) over the existing file.

## Robotics version

The `robotics` branch holds an alternative version centred on robotics, with an interactive robot arm.
