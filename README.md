# Pramithi — Engineering Portfolio

A personal engineering journal built with Next.js, TypeScript, Tailwind CSS and Framer Motion. Configured for static export and GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to GitHub Pages

1. Create a **public** repository named `prami25r.github.io` under the `prami25r` account.
2. Push this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. The workflow at `.github/workflows/deploy.yml` builds Next.js and deploys the `out/` directory.
6. After the first successful workflow, visit https://prami25r.github.io.

## Important implementation notes

- `output: "export"` creates a static site in `out/`, suitable for GitHub Pages.
- Do not add server-only Next.js features (route handlers, server actions, runtime API routes) without changing the hosting architecture.
- The public GitHub links are static for now. A future build-time GitHub data step can keep selected repositories and contributions current without exposing tokens in browser code.
- Add a resume at `public/resume.pdf` and link it from the UI when ready.
- Add a contact email only after confirming the address.
- Update the Foodhub case studies with approved, non-confidential implementation details and verified outcomes before treating them as final interview narratives.

## Content accuracy

The portfolio intentionally distinguishes described professional experience from conceptual systems notes and candidate repositories. It does not invent performance metrics, business impact, private architecture, or ownership claims.
