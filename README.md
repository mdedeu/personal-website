# marcosdedeu.com.ar

Personal website and version-controlled CV for Marcos Diego Dedeu (Forward Deployed AI Engineer | Backend Software Engineer).

## Stack

- **Static Site:** Astro + TypeScript + minimal CSS custom properties (light/dark), 0 KB JS framework bundle
- **Machine-Readable Endpoints:** `/llms.txt`, `/cv.json`, `/cv.pdf`, `/sitemap.xml`
- **CV Source:** `cv/cv.html` compiled to `public/cv.pdf` via headless Chrome (`scripts/build-cv.sh`)

## Commands

```bash
npm install
npm run check   # Astro + TypeScript checks
npm run build   # Static build to dist/
npm run build:cv
```
