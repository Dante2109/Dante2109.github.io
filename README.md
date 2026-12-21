# Akshay Verma — Portfolio Website

![Portfolio hero](./portfolio-hero.png)

**Live site:** https://dante2109.github.io

## About the project

This repository contains the source code of my personal portfolio website, [dante2109.github.io](https://dante2109.github.io). It presents my work as a full stack software engineer: the production platforms I built at Ipsator Analytics (HeliYatra, eCatering, Lakshadweep Tourism and Karnataka Tourism), my skills, my professional journey and ways to get in touch.

The goal was a fast, visually polished single-page site with smooth motion, a 3D animated background and a dark/light theme, exported as static files and hosted for free on GitHub Pages.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router, static export), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Motion (Framer Motion), Lenis smooth scrolling |
| 3D background | Three.js, React Three Fiber, drei |
| GitHub activity | react-github-calendar |
| Icons | lucide-react |
| Deployment | `gh-pages` package, GitHub Pages |

## Key features

- **Animated hero** with large kinetic typography over a 3D Three.js background.
- **Selected projects** section covering HeliYatra, eCatering Admin, Lakshadweep Tourism and Karnataka Tourism.
- **About and experience** section with career journey, philosophy and headline stats.
- **Skills** overview: React, Next.js, TypeScript, TanStack Query, GraphQL, Node.js, MongoDB and Express.
- **GitHub activity calendar** showing recent contributions.
- **Contact section** with a message form and links to email, GitHub and LinkedIn.
- **Dark and light themes**, remembered in `localStorage`.
- **Loading animation** and **smooth scrolling** with Lenis.
- **Responsive layout** for desktop and mobile.

## Setup and installation

**Prerequisites:** Node.js 18 or newer and npm.

1. Clone the repository and switch to the source branch:
   ```bash
   git clone https://github.com/Dante2109/Dante2109.github.io.git
   cd Dante2109.github.io
   git checkout main
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000 in your browser.

### Build and deploy

```bash
npm run build    # static export into dist/
npm run deploy   # builds and publishes dist/ to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch, which holds the built site. The `main` branch holds the Next.js source code.

## Project structure

```
app/
├── layout.tsx          Page metadata and global styles
├── page.tsx            Single-page layout: loader, navbar, hero, about, projects, GitHub activity, contact
└── globals.css
components/
├── Loader.tsx          Intro loading animation
├── Navbar.tsx          Navigation and theme toggle
├── Hero.tsx            Animated hero section
├── Experience.tsx      Three.js background
├── About.tsx           About, journey and stats
├── Projects.tsx        Selected projects
├── GithubActivity.tsx  GitHub contribution calendar
├── Contact.tsx         Contact form and links
└── SmoothScroll.tsx    Lenis smooth scrolling
next.config.js          Static export configuration
```

## Branches

| Branch | Contents |
|---|---|
| `main` | Next.js source code (this README) |
| `gh-pages` | Built static site served by GitHub Pages |
| `master` | Older Create React App version of the portfolio |

## Contact

Akshay Verma · [Portfolio](https://dante2109.github.io) · [LinkedIn](https://www.linkedin.com/in/akshayverma21) · [GitHub](https://github.com/Dante2109) · akshayverma4299@gmail.com
