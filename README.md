# zakariahaider14.github.io

Personal research website of **Mohammad Zakaria Haider**, a Ph.D. researcher at Florida International University working on verifiable agentic AI for cyber-physical system security.

Live at **https://zakariahaider14.github.io**

The site is plain HTML, CSS, and JS. It has no build step and is served directly by GitHub Pages.

## Updating content

| What | Where |
|---|---|
| Publications | `assets/js/main.js`, in the `PUBLICATIONS` array (add `authors`, `links: {pdf, code, doi}`) |
| Bio, projects, news, experience | `index.html` |
| Photo | replace `assets/img/profile.jpg` (square, ≥ 600×600) |
| CV | put the PDF at `cv/CV_Mohammad_Zakaria_Haider.pdf` |
| Colors / fonts | the top of `assets/css/style.css` (`:root`) |

Preview locally: `python3 -m http.server 8000`, then open http://localhost:8000
