# 🚀 Personal Portfolio Website

A modern, responsive, and interactive personal portfolio website built with **HTML, CSS, and JavaScript**.  
This website is designed to introduce personal information, education background, technical skills, selected projects, achievements, and contact information in a clean and professional way.

## 📋 Project Description

This project is a static personal portfolio website for **Nguyen Pham Chi Bao**, a Data Science student who is interested in Data Analytics, Data Engineering, Machine Learning, Artificial Intelligence, and Web Development.

The website helps present personal branding, academic information, project experience, skills, certificates, and contact channels. It also includes interactive features such as dark mode, typing animation, particles background, smooth scrolling, project filtering, and scroll animations.

## 🏗️ Project Structure

```text
PORTFOLIO/
├── .github/workflows/static.yml   # GitHub Pages deployment
├── images/                        # Profile + project cover images
│   └── icons/                     # Tech logos for the skills grid (Devicon / Simple Icons SVGs)
├── index.html                     # Page layout (hero, focus, projects, process, skills, journey, contact)
├── projects.js                    # Project data: case-study content, metrics, gallery, repo name
├── script.js                      # Rendering, filters, case-study modal, live README loader
├── styles.css                     # Design tokens, dark/light themes, responsive layout
└── README.md
```

## ✨ Key Features

- Positioning for **Data Analyst · Analytics Engineer · ML** roles in **Supply Chain & Fintech**
- Hero "control tower" mini-dashboard with animated KPIs and a stock-style metrics ticker
- Data-driven project cards (edit `projects.js` only) with filters by domain and role
- **In-page case studies**: clicking a project opens a panel with
  - *Case study*: problem, approach, key insights, impact, stack
  - *Gallery*: dashboard screenshots loaded from the GitHub repo, with lightbox
  - *README*: the repo's README fetched live from GitHub and rendered (marked + DOMPurify)
- Deep links to any project: `index.html#project/logistics`
- Dark / light theme (saved), scroll progress, reveal animations, reduced-motion support
- AJAX contact form via Formspree

## ➕ Adding a project

1. Put a cover image in `images/`.
2. Copy an object in `PROJECTS` inside `projects.js` and fill in `title`, `repo`, `domains`, `roles`, `metrics`, `problem`, `approach`, `insights`, `impact`, `gallery`.
3. Gallery paths are relative to the project's GitHub repo (e.g. `images/01_Overview.png`).

## 📝 Notes

- This is a static website, so it does not require a backend server.
- The contact form uses Formspree to receive messages.
- The selected theme is saved in local storage.
- No build step: plain HTML/CSS/JS, external libs only from CDNs (Font Awesome, marked, DOMPurify).
- The project can be deployed easily using GitHub Pages.
- All main interactions are handled in `script.js`.
- All visual styling is managed in `styles.css`.

## 👤 Author

**Nguyen Pham Chi Bao**

- Email: [nguyenphamchibao757@gmail.com](mailto:nguyenphamchibao757@gmail.com)
- GitHub: [https://github.com/ChiBao-v](https://github.com/ChiBao-v)
- LinkedIn: [Nguyen Pham Chi Bao](https://www.linkedin.com/in/ch%C3%AD-b%E1%BA%A3o-394bb535a/)

## 📄 License

This project is created for personal portfolio and learning purposes.

## © Copyright

© 2026 Nguyen Pham Chi Bao. All rights reserved.
