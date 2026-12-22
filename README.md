# Abhishek Chandgude — Portfolio (React + Vite + Tailwind)

Modern, dark, and fully responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and an **EmailJS** contact form.

## Features

- Single-page layout with smooth scrolling and a scroll-aware navbar (active section highlight)
- Hero with availability badge, résumé download and code-card visual
- About with quick facts and auto-calculated stats
- Experience timeline, featured project cards, grouped skills with tech logos
- Services, education and contact sections
- EmailJS contact form with captcha and a mailto fallback (config errors are never shown to visitors)
- Accessible (skip link, labelled inputs, reduced-motion support) and fully responsive
- All content lives in `src/data/site.js` — edit that file to update the site

## Project structure

```
src/
  components/
    contact/ContactForm.jsx
    Navbar.jsx
    Section.jsx
  data/
    site.js
  App.jsx
  main.jsx
  index.css
```

## Run locally

```bash
npm install
npm run dev
```

## Resume download

Put your resume PDF here:

- `public/resume.pdf`

The “Download Resume” button links to `/resume.pdf`.

## EmailJS setup (Contact Form)

1. Create an EmailJS account and create:
   - service id
   - template id
   - public key
2. Create a `.env` file (copy from `.env.example`) and fill values:

```bash
cp .env.example .env
```

3. Restart dev server:

```bash
npm run dev
```

### EmailJS template variables

In your EmailJS template, use:

- `from_name`
- `reply_to`
- `message`
- `to_email`

## Customize your links

Edit `src/data/site.js`:

- `socials` (LinkedIn/GitHub links)
- `github.username` (for GitHub stats)
- projects, experience, skills, etc.
