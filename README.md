# Rutwek Hirwe's portfolio

Built with Next.js, Tailwind CSS and Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run resume   # rebuilds public/Rutwek_Hirwe_Resume.pdf from resume/resume.html
```

## Where the content lives

- `app/constants.js`: every link (resume, email, WhatsApp, Instagram, LinkedIn, GitHub, companies, projects)
- `app/data/projects.js`: projects, their status badges and timelines
- `app/data/profile.js`: experience, skills, education and the problems I solve
- `resume/resume.html`: the downloadable resume

## Branches

- `main`: the live site. Static pages only, with no database, login or API.
- `stage`: `main` plus work that isn't ready: login, admin, blog and the MongoDB backend. Copy `.env.example` to `.env` to run it.
