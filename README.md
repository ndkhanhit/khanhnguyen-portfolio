# Khánh Nguyễn — Software Engineer Portfolio

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

## Overview

Personal portfolio website live at **https://duykhanh.cv/** highlighting 7+ years of Full-Stack engineering at Endava Vietnam, AI workflow automation, CV-S3 2026 (Springer) publications, live project demos, certifications, and press features. Designed with an interactive, framework-free architecture featuring custom Canvas animations, responsive layouts, and bilingual Vietnamese–English support.

## Key Highlights

- **Interactive Canvas & Motion System:** Pointer-reactive parallax, hero canvas (`js/road-intro.js`), spatial visuals (`js/after-space.js`), and full `prefers-reduced-motion` support.
- **Bilingual Experience (VI / EN):** Centralized content, chapter structure, and project showcase data managed cleanly in `js/data.js`.
- **Featured Engineering Work:** Highlights **AI-BMT / ChronicCare AI** (Edge AI & Hybrid GraphRAG), **MEGA CROP-COOP** (AgriTech cooperative platform), **TikTok Live Interaction AI** (real-time WebSocket/RPC), and **AI Automation Platform**.
- **Media & Dossier Integration:** Curated press features, CV/certificates (`docs/`), and engineering profile overview (`general.md`).
- **Zero-Build Static Architecture:** Optimized with Intersection Observer for smooth rendering across desktop, tablet, and mobile viewports.

## Tech Stack

- **Core Web:** HTML5, CSS3, Vanilla JavaScript (modular architecture in `js/`)
- **Graphics & Performance:** HTML5 Canvas API, Intersection Observer API
- **Hosting:** Static deployment on GitHub Pages

## Running Locally & Deployment

### Run Locally

No dependencies or build step required. Open `index.html` directly or serve locally with any static HTTP server:

```bash
git clone https://github.com/ndkhanhit/khanhnguyen-portfolio.git
cd khanhnguyen-portfolio
python -m http.server 3000
```

Then visit `http://localhost:3000`.

### Deploy with GitHub Pages

1. Open repository **Settings -> Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose the `main` branch and `/ (root)` folder, then save.

---

Khánh Nguyễn | Portfolio: https://duykhanh.cv/ | LinkedIn: https://www.linkedin.com/in/khanhnguyen-it/ | GitHub: https://github.com/ndkhanhit | Zalo/Phone: 0857 484 886
