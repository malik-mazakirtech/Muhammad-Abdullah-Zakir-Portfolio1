# MAZ — Muhammad Abdullah Zakir

An editable React and Vite portfolio featuring my data analytics internship, remote data science projects, web work, Snake game and AutoDeployOps final-year project.

## Open in VS Code

To **view** the portfolio, extract the complete ZIP first and double-click **Open-Portfolio.html**. It opens the compiled site directly in your browser. Keep the dist folder beside it. Internet is needed only for external links.

To **edit** your portfolio, change project cards in src/work.js. Each entry has a summary for the main page, plus body and detail for Project notes. Opening composition, landscape, portrait frames and type animation are in src/cinematic.css. After editing, rebuild once to update the double-click copy.

For **GitHub Pages**, put the project files at the root of your repository and select Settings → Pages → Source → GitHub Actions. The included workflow builds and publishes pushes to main. You can also run it from Actions. Use the deployment URL shown by GitHub when sharing your portfolio.

Extract the ZIP and open the folder containing package.json. In the VS Code terminal, use Node.js 22.20 or later and run:

    npm ci
    npm run dev

## Production

Run `npm run build` to generate `dist/`. Use `npm run preview` to review the result. A compiled copy is included for static hosting. Upload the contents of dist to your static host, or configure your Git-connected host with build command `npm run build` and output directory `dist`. The Vite base is relative so project subpaths are supported.

## Editing

- Project chapters, summaries, charts and repository URLs live in `src/work.js`.
- Education, skills and profile URLs live in `src/base.js`.
- Intro, navigation, chapter layout and contact controls live in `src/main.jsx`.
- Typography, monochrome treatment, landscape and motion live in `src/screen.css`.
- Images, logos and certificate are under `public/media/`.

## Content notes for the owner

The four DecodeLabs projects link to their public repositories. The monthly revenue chart comes from project 4. The financial-risk and diabetes figures describe the provided datasets. The Audi chart comes from the notebook. Additional project-specific URLs can be set with the repo field in src/work.js. The AutoDeployOps timeline records January 2027 as the planned completion date.

## Suggested GitHub description

Cinematic React portfolio of Muhammad Abdullah Zakir, featuring data analytics, machine learning, web development and the AutoDeployOps DevOps learning platform.

## LinkedIn launch draft

I’ve brought my work together in a new portfolio. It follows my progress from cleaning e-commerce data and writing SQL reports during my DecodeLabs internship to exploring machine learning models and building AutoDeployOps, my final-year DevOps project.

One detail I wanted to get right was showing the work behind each project. The data science chapters include the class distributions I worked with and an actual plot from my Audi A3 notebook.

I’m based in Lahore and interested in early-career data analytics and software opportunities. I’d welcome feedback on the projects.

Portfolio link: [insert the published website URL]
