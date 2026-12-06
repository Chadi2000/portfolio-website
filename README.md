# Chadi Monla — Portfolio

Personal portfolio built with HTML, CSS, and JavaScript. No build step or package installation is required.

## Local preview

Serve this folder with any static web server, for example `python -m http.server 8080`, then open `http://localhost:8080`.

## Existing deployment

- Repository: https://github.com/Chadi2000/portfolio-website
- Existing website: https://main--chadi-portfolio.netlify.app/
- Netlify publish directory: repository root (`.`), configured in `netlify.toml`.
- When continuous deployment is enabled for this repository and the `main` branch in the existing Netlify project, pushing to `main` publishes updates there.

Keep using the existing Netlify project. A new project, domain, or hosting service is not required.

## Updating content

Edit `index.html` for profile, employment, projects, education, skills, and contact details. Replace `assets/Chadi Monla CV.docx` when updating the downloadable CV.

`style.css` defines the layout, colors, and animations; `mediaqueries.css` handles responsive and reduced-motion styles. Theme choice is saved locally in the visitor's browser, with dark mode as the initial theme. The site works without JavaScript; the navigation stays visible and the content remains readable.
