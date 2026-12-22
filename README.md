# A Little Flower Academy website

Next.js site exported as plain static files.

    npm install
    npm run dev      # http://localhost:3000, uses the backend on http://localhost:5000
    npm run build    # writes the finished site to out/

Upload the contents of `out/` to any static host, or point the host at this repo with
build command `npm run build` and output folder `out`.

- Backend address: `.env.development` and `.env.production`
- School details, menu, messages, facilities, timetable and syllabus lists: `src/lib/site.ts`
- New timetable PDF: add it to `public/timetables/`, then set its `file` in `src/lib/site.ts`
- New syllabus PDF: add it to `public/syllabus/`, then set its `file` in `src/lib/site.ts`

The backend only answers sites listed in its `CORS_ORIGIN` setting, so add the site's address there.
