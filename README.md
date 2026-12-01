# studywithai-web

Public marketing site for studywithai.co: Home, Pricing, About, Contact, Blog (Next.js 16, Tailwind, shadcn/ui).
The app itself lives in `studywithai-frontend`.

```bash
cp -n .env.example .env.local   # all three origins are required; the build fails without them
npm ci
npm run dev                     # http://localhost:3001 (the backend allows this origin for CORS)
```

Checks (same as CI): `npm run lint` · `npx tsc --noEmit` · `npm test` · `npm run build` · `npx playwright test`

Blog posts are Markdown files in `content/blog/` with `title`, `description` and `date` front matter.
