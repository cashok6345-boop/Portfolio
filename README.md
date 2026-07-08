# Ashok Chippe — Portfolio (React + Vite)

A one-page portfolio site, rebuilt from the original static HTML version into React components.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

This outputs a static `dist/` folder you can deploy to Netlify, Vercel, GitHub Pages, or any static host.

## Project structure

```
src/
  assets/
    profile.jpg          — your photo, used in the nav and hero
  data/
    portfolioData.js      — all real content: projects, skills, experience, education, contact info
  components/
    Nav.jsx
    Hero.jsx
    Journey.jsx            — the "data journey" station map
    Work.jsx                — flagship project + other projects
    Skills.jsx
    Background.jsx          — experience & education
    Contact.jsx
    Footer.jsx
  App.jsx                    — composes all the sections
  main.jsx                    — React entry point
  index.css                    — all styling (colors, layout, animations)
index.html                      — Vite's HTML entry point, loads Google Fonts
```

## Things to customize before you deploy

- **GitHub links** — `reportLink` / `githubLink` fields in `src/data/portfolioData.js` are still `'#'` placeholders for all three projects.
- **Certification** — the placeholder entry in `Background.jsx` / `portfolioData.js`; remove it or fill it in.
- **Photo** — swap `src/assets/profile.jpg` for an updated photo any time; the filename can stay the same.

Everything else (name, email, LinkedIn, work history, education, skills) is already filled in from your resume.
