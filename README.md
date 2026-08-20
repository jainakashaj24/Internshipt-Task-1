# Personal Portfolio — Full-Stack (Next.js)

A full-stack personal portfolio website built to satisfy the assignment
requirements:

- **Frontend:** React (Next.js 14, App Router) + Tailwind CSS
- **Backend:** Next.js API routes (`/api/projects`, `/api/contact`) —
  these run as serverless functions on Vercel, so there's no separate
  Node/Express server to host.
- **Database:** MongoDB via Mongoose. If no database is configured, the
  app automatically falls back to built-in sample data so it still works
  out of the box.
- **Deployment:** Ready to deploy directly to Vercel.

## Project Structure

```
app/
  layout.js            Root layout
  page.js              Main page: hero, about, skills, projects, contact
  globals.css          Tailwind + global styles
  api/
    projects/route.js  GET (list/seed) + POST (create) projects
    contact/route.js   POST contact form submissions
lib/
  db.js                MongoDB connection helper (safe no-op if unset)
  seedData.js          Fallback / seed project data
models/
  Project.js           Mongoose schema for projects
  Message.js           Mongoose schema for contact messages
```

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Connect a real database (optional but recommended)

1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Copy your connection string
3. Create a `.env.local` file:
   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/portfolio
   ```
4. Restart the dev server. The `/api/projects` route will auto-seed the
   database with sample projects the first time it's called.

Without `MONGODB_URI` set, the site still works fully — it just serves
the sample projects from `lib/seedData.js` and logs contact form
submissions instead of storing them.

## Deploy to Vercel

**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel
```
Follow the prompts (accept defaults — Vercel auto-detects Next.js).

**Option B — Vercel Dashboard**
1. Push this project to a GitHub repository.
2. Go to https://vercel.com/new and import the repo.
3. Vercel auto-detects the Next.js framework — no config needed.
4. (Optional) In Project Settings → Environment Variables, add
   `MONGODB_URI` to enable persistent storage.
5. Click **Deploy**.

That's it — your live portfolio URL will be ready in about a minute.

## Customize

- Edit `app/page.js` to change your name, bio, skills, and hero text.
- Edit `lib/seedData.js` to change the default/sample projects.
- Colors and theme live in `tailwind.config.js` (`accent` and `dark`).
