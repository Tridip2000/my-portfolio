# Tridip Maharana · Portfolio

Animated portfolio built with **Next.js 14**, **TypeScript** and **Framer Motion**, exported as a static site.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # capacity and regression checks (needs Node 22.6+)
npm run build    # static site in /out
```

## Edit your details

All text lives in one file: `data/content.ts`. Fill in the items marked `TODO`:

- `profile.role`: your exact job title
- `profile.linkedin`, `profile.resume`: leave empty to hide a button
- `projects.studies`: the case studies. Only state what you can explain in an interview

Your photo is `public/tridip.jpg`. Replace the file to change it.

## Publish on GitHub

```bash
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin https://github.com/Tridip2000/my-portfolio.git
git push -u origin main --force
```

Then in the repository go to **Settings → Pages → Source: GitHub Actions**.
Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.

The base path is set automatically from the repository name. A repository named
`Tridip2000.github.io` is served at the root, any other name at `/<repo-name>`.

You can also deploy the same project to Vercel with no changes.
