# Vijay M - AI/ML & Full-Stack Developer Portfolio

A modern, responsive, production-ready developer portfolio built for **Vijay M**, showcasing AI/ML engineering experience, end-to-end predictive modeling projects, full-stack web platforms, and academic/leadership credentials.

![Portfolio Preview](https://img.shields.io/badge/Status-Production%20Ready-emerald)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)

---

## 🌟 Highlights & Features

- **Personalized for Vijay M**: Contains verified details from your resume and LinkedIn (`https://www.linkedin.com/in/vijaym1003/`, `https://github.com/heyvji/`).
- **Interactive Dark/Light Mode**: Sleek modern cyber-emerald theme with instant persistence in `localStorage`.
- **Dynamic Hero & Terminal**: Animated developer badge, code syntax snippet, active status, and one-click contact channels.
- **Categorized Skills Matrix**: Interactive category filtering across AI/ML, Full-Stack, Programming Languages, Cloud/Databases, and Tools with visual proficiency indicators.
- **Experience Timeline**: Detailed career breakdown for **Medha Tech Solutions** and **Unified Mentor**.
- **Featured Projects Showcase**: Detailed cards for **Student Dropout Predicting App** (8 ML models, 85% accuracy) and **QuickCrew Platform** (React, Vite, Node/Express, MongoDB) with GitHub repository links.
- **Education & Summits**: Academic degrees (MCA @ CMR University, B.Sc. @ HPPC) and community leadership (Oracle APEX workshop, 20+ tech summits).
- **Direct Contact Hub**: Functional message dispatch with client-side verification, one-click email/phone copying, and direct links.
- **Zero-Backend Ready**: Deploys statically to any CDN/hosting provider without requiring a backend server.

---

## 🚀 Quick Start (Local Development)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` to preview the live application with instant Hot Module Replacement (HMR).

### 3. Build for Production
```bash
npm run build
```
This generates an optimized, minified bundle in the `dist/` directory.

### 4. Preview the Production Build Locally
```bash
npm run preview
```

---

## 🌐 1-Click Deployment Options

### Option 1: GitHub Pages (Automated with GitHub Actions)
This project includes a pre-configured GitHub Actions workflow in `.github/workflows/deploy.yml`:
1. Push this project to a new repository on your GitHub account (`https://github.com/heyvji/portfolio`):
   ```bash
   git init
   git add .
   git commit -m "feat: initial release of Vijay M portfolio"
   git branch -M main
   git remote add origin https://github.com/heyvji/portfolio.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. GitHub will automatically run the workflow and deploy your portfolio to `https://heyvji.github.io/portfolio/`.

### Option 2: Vercel (Fastest Zero-Config Deploy)
- Install the Vercel CLI or import via [vercel.com](https://vercel.com/):
  ```bash
  npx vercel
  ```
- Or link your GitHub repository on Vercel's dashboard. Vercel will automatically detect `vercel.json` and deploy.

### Option 3: Netlify (Drag & Drop or Git)
- **Drag & Drop**: Run `npm run build` and drag the generated `dist/` folder into [Netlify Drop](https://app.netlify.com/drop).
- **Git Push**: Connect your GitHub repository on [Netlify](https://www.netlify.com/). Netlify will automatically detect `netlify.toml`.

---

## 🛠️ Customizing Your Profile Data

All content (experience, projects, skills, education, bio, contact info) is centrally organized in a single configuration file:
👉 **[`src/data/profileData.js`](file:///c:/Users/Thippesh/Documents/Vijay/Projects/Build%20with%20AI/src/data/profileData.js)**

To update any text, links, or projects in the future, simply edit `profileData.js` and the entire portfolio updates dynamically!
