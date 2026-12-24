# Manoj Sajjan: Portfolio

React + Vite. No backend, no paid services.

## Run locally
    npm install
    npm run dev

## Update
- Text, projects, skills, links: `src/content.js`
- About, education, credentials: `src/App.jsx`
- Photos: `public/img/`
- Resume: replace `public/Manoj_Sajjan_Resume.pdf` (and `public/img/resume.webp` preview)

## Deploy on Vercel
1. Create a GitHub repo (e.g. `portfolio`), then in this folder:
       git init && git add . && git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/MANOJ200598/portfolio.git
       git push -u origin main
2. On vercel.com, sign in with GitHub, choose Add New > Project, import the repo.
3. Framework preset: Vite. Build command `npm run build`, output `dist`. Click Deploy.

Every later push to `main` redeploys. Vercel's free Hobby plan is for personal,
non-commercial use.
