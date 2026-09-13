# Gourav Sutradhar — Portfolio

Portfolio site for a cinematographer, editor, motion designer and art director.
React (Create React App + CRACO) with Tailwind CSS.

## Structure

```
vercel.json              Deployment settings (build inside frontend/, SPA routing)
frontend/                The website
  public/
    images/              Hero and portrait photos
    thumbs/              Poster frames for library videos and graphics
  src/
    content/
      site.js            Profile, bio, stats, disciplines, toolkit, education, clients
      experience.js      Work history (companies, roles, dates, responsibilities)
      library.js         Library: company showcases, videos, graphics, scripts
      posters.json       Which Drive items have a local poster in public/thumbs
    components/          Header, footer, hero, cursor, library cards, viewer
    pages/               Home, Library, Experience, About, Not found
backend/                 Unused API starter from the original template (not deployed)
```

Most updates only touch the three files in `frontend/src/content/`.
Instructions for adding library items are at the top of `library.js`.

## Run locally

```bash
cd frontend
npm ci
npm start
```

## Deploy on Vercel

Import the GitHub repository and deploy — no settings to change.
`vercel.json` tells Vercel to install and build inside `frontend/`, publish
`frontend/build`, and route every page address to the app so links like
`/library` and `/experience` work on refresh.
