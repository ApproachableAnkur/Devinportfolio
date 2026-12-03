# Ankur Gupta — QA Automation Engineer Portfolio

A modern, responsive personal portfolio built with **React + Vite**, plain **HTML** and **CSS**.
Dark navy theme, smooth scroll-reveal animations, and a contact form ready for Google Sheets integration.

## Features

- Sections: Home, About, Technical Skills, Experience timeline, Projects, Contact, Footer
- Fully responsive (desktop, tablet, mobile) with a slide-in mobile menu
- Hero photo (swap via one setting; an illustrated avatar is also included)
- Contact form with client-side validation and a spam honeypot
- Optional Google Sheets storage via Google Apps Script (no secrets in the frontend)
- SEO meta tags, Open Graph tags and SVG favicon
- Netlify-ready (`netlify.toml` included)

## Tech Stack

React 18 · Vite 5 · CSS (one file per component) · react-icons

## Getting Started

Prerequisites: **Node.js 18+** (Node 20 recommended — see `.nvmrc`).

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build into ./dist
npm run preview   # preview the production build locally
```

## Project Structure

```
├── public/
│   ├── profile.jpg                # Hero photo
│   ├── avatar.svg                 # Illustrated avatar (alternative to the photo)
│   ├── favicon.svg
│   └── Ankur_Gupta_Resume.pdf     # Resume served by "Download Resume"
├── src/
│   ├── components/                # Reusable UI components + their CSS files
│   ├── data/portfolio.js          # ALL editable content lives here
│   ├── hooks/                     # useReveal, useActiveSection
│   ├── services/contactService.js # Contact form submission (Google Apps Script)
│   ├── utils/validation.js        # Contact form validation rules
│   ├── styles/global.css          # Theme variables, buttons, cards, animations
│   ├── App.jsx
│   └── main.jsx
├── google-apps-script/Code.gs     # Sample Apps Script for Google Sheets
├── index.html                     # SEO title, description, favicon
├── netlify.toml
└── vite.config.js
```

## Customising Content

Edit **`src/data/portfolio.js`** — no component changes needed. Values in `[square brackets]` are placeholders.

| What | Where in `portfolio.js` |
| --- | --- |
| Name, designation, intro, location | `profile` |
| GitHub, LinkedIn, Email | `socialLinks` |
| About summary & highlights | `about` |
| Skills | `skillCategories` |
| Job titles, dates, projects, responsibilities | `experience` |
| Education, certifications, languages | `education`, `certifications`, `languages` |
| Project descriptions & GitHub links | `projects` |

### Change the hero photo

1. Add a square image (at least 400×400) to `public/`, e.g. `public/profile.jpg`.
2. Set `profile.avatar` in `src/data/portfolio.js` to its path. Use `'/avatar.svg'` for the illustrated avatar.

### Update the resume

Replace `public/Ankur_Gupta_Resume.pdf` with the new version using the same file name
(or change `profile.resumeUrl` / `profile.resumeFileName`).

The PDF is generated from `resume/resume.html`. Edit that file, then regenerate the PDF:

```bash
cd resume
google-chrome --headless --no-pdf-header-footer --print-to-pdf=../public/Ankur_Gupta_Resume.pdf resume.html
```

Keep the experience section in sync with `src/data/portfolio.js`.

## Contact Form & Google Sheets (optional)

Without configuration the form runs in **demo mode**: it validates input and shows a success message, but sends nothing.

To store submissions in Google Sheets:

1. Create a Google Sheet with headers: `Timestamp | Full Name | Email | Phone | Message`.
2. Open **Extensions → Apps Script**, paste `google-apps-script/Code.gs`, and save.
3. **Deploy → New deployment → Web app** (Execute as: *Me*, Who has access: *Anyone*). Copy the Web App URL.
4. Copy `.env.example` to `.env` and set:
   ```
   VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
   ```
5. On Netlify, add the same variable under **Site configuration → Environment variables**, then redeploy.

> The Web App URL is a public endpoint, not a secret. Never put API keys or private credentials in
> frontend code — every `VITE_*` variable is bundled into public JavaScript. `.env` is git-ignored.

## Deploying to Netlify

### Option A — Git integration (recommended)

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import an existing project → GitHub**, then pick this repo.
3. Build settings (auto-detected from `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy**. Every push to the default branch redeploys automatically.

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option C — Drag and drop

Run `npm run build` and drag the `dist` folder onto https://app.netlify.com/drop.

## License

Personal portfolio — all rights reserved © Ankur Gupta.
