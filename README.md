# CIT 240 Personal Portfolio — Arian Jaen Delaroso

A responsive personal portfolio built with the vanilla web stack: HTML5, CSS3, and JavaScript.

## Project structure
```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── profile-placeholder.svg
    ├── project1-preview.svg
    ├── project2-preview.svg
    └── project3-preview.svg
```

## Features
- Semantic HTML5 sections and navigation
- Responsive CSS Grid/Flexbox layouts and media queries
- JavaScript mobile navigation, smooth scrolling, theme toggle, and project filter
- Three project cards with preview images, descriptions, technology tags, GitHub source links, and live demo links
- Contact section and copyright footer

## Before submitting
1. Replace the profile placeholder with your own profile image (keep the filename or update the image path in `index.html`).
2. Replace the three project preview images with screenshots of your actual projects.
3. Edit all project titles, descriptions, technology tags, GitHub source URLs, and live demo URLs.
4. Replace the sample email, GitHub, and LinkedIn details with your own.
5. Remove any skill tags you have not studied or used.
6. Test all links and check the site on a phone and a computer.

The supplied SVG previews are design placeholders, not screenshots of completed projects. Use screenshots of your real projects for the final submission.

## Run locally
Open `index.html` in a web browser. No framework or build tools are required.

## Publish using GitHub Pages
1. Create a public repository on GitHub. For a user site, name it `your-username.github.io`. For a project site, a name such as `portfolio` is suitable.
2. Upload all files and the `assets` folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to build, then open the live URL shown in Pages settings.

## Git commands (if using Git on a computer)
```bash
git init
git add .
git commit -m "feat: initial portfolio build"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```
