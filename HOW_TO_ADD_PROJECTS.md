# How to Add Projects & Screenshots

1. Drop your PNG, JPG, or WebP screenshots into `public/projects/<project-slug>/` (files in `public/` are served from `/` in `angular.json`).
2. Open `src/app/data/projects.data.ts`.
3. Add a new object to `FLAGSHIP_PROJECTS` (full case study card) or `STANDARD_PROJECTS` (compact card), or update an existing project's `screenshots[]` array with `/projects/<project-slug>/<filename>`.
4. Optionally add `liveUrl` and `liveLabel` on any flagship project to show a Live Demo button.
5. Run `npm run build` to verify there are no TypeScript or asset errors before deploying.
