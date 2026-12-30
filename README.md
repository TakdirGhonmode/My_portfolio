# Takdir Ghonmode — Portfolio

Personal developer portfolio built with **React**, **TypeScript**, **Vite**, **Framer Motion**, and **Lucide React**.

## Run locally
```bash
npm install
npm run dev
```
Open the URL printed in the terminal (default: `http://localhost:5173`).

## Build for production
```bash
npm run build
npm run preview
```

## Updating personal assets & links
Edit `src/data/portfolio.ts` to update:
- **Resume PDF**: Place your file at `public/resume.pdf` and set `profile.resumeUrl = '/resume.pdf'`
- **Certificates**: Place PDFs/images in `public/certificates/` and add entries to `certificates`
- **Project repository links**: Add `repoUrl` on each item in `featuredProjects` or `additionalProjects`
- **Project screenshots**: Place images in `public/assets/` and reference them under `screenshots`
