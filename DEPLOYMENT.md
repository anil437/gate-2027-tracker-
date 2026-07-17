# Vercel deployment checklist

This project is a Vite + React app. The deployment flow is:

1. Install dependencies locally.
2. Build the app to confirm it works.
3. Create a new GitHub repository.
4. Push the project to GitHub.
5. Import the repository in Vercel.

## Terminal checklist

```bash
npm install
npm run build

git init
git branch -M main
git add .
git commit -m "Initial commit"
```

Create the GitHub repository first, then connect it:

```bash
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

## Vercel setup

1. Open https://vercel.com and sign in with GitHub.
2. Click Add New Project.
3. Import the GitHub repository you just created.
4. Use these values:
   - Framework Preset: Vite
   - Build Command: npm run build
   - Output Directory: dist
5. Click Deploy.

## What happens after that

- Every push to the main branch triggers a new Vercel deployment.
- Saving files locally does not publish automatically; you must commit and push to GitHub.
- For local development preview, run:

```bash
npm run dev
```

## Vercel config

The repository includes a Vercel config file at vercel.json for SPA-friendly routing.
