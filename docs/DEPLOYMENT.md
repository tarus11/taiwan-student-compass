# Deploying to GitHub Pages

The site is a static build in `dist/`. Deployment uses only free GitHub features: a public repository, GitHub-hosted Actions runners and GitHub Pages on the default `github.io` domain.

## One-time setup

1. Push the repository to GitHub (it must be **public** for free GitHub Pages on a personal account).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**. (Do not choose “Deploy from a branch”.)
4. Optional: **Settings → Actions → General → Workflow permissions** can stay on the default *Read repository contents*. The deploy workflow requests the extra `pages: write` and `id-token: write` permissions only for its deploy job.

## How a deployment runs

Every push to `main` (or a manual run from **Actions → Deploy to GitHub Pages → Run workflow**) runs `.github/workflows/deploy.yml`:

1. Check out the repository.
2. Set up Node from `.nvmrc` and restore the npm cache.
3. `npm ci` — reproducible install from `package-lock.json`.
4. `npm run lint`, `npm run typecheck`, `npm test` — the deploy stops if any check fails.
5. `npm run build` — produces `dist/`.
6. Upload `dist/` as the Pages artifact and deploy it.

Pull requests and pushes to other branches run `.github/workflows/ci.yml` (the same checks, no deployment). There are no scheduled workflows.

## Finding the URL

After the first successful run, the URL is shown:

- on the workflow run summary (the `deploy` job’s environment link), and
- in **Settings → Pages** (“Your site is live at …”).

It has the form `https://<username>.github.io/taiwan-student-compass/`. Pages are addressed with a hash, e.g. `…/taiwan-student-compass/#/live/food`.

## Why no extra configuration is needed

- `vite.config.ts` uses `base: './'`, so asset URLs are relative and work under the repository sub-path without hard-coding the username or repository name.
- The app uses `HashRouter`. GitHub Pages only ever serves `index.html`; the part after `#` is handled in the browser, so refreshing any page or opening a shared link never returns a 404.
- `public/.nojekyll` tells Pages not to run Jekyll on the build.

## Testing a Pages-like build locally

```bash
npm run build
npm run preview:subpath     # http://localhost:4173/taiwan-student-compass/
npm run test:e2e            # builds, serves under the sub-path and runs Playwright
```

## Troubleshooting

| Symptom | Fix |
|---|---|
| Deploy job fails with “Pages not enabled” / 404 from `deploy-pages` | Set **Settings → Pages → Source** to **GitHub Actions**, then re-run the workflow. |
| Workflow does not start | Check the branch is `main` and Actions are enabled (**Settings → Actions → General**). |
| Site loads without styles or images | Make sure `base: './'` is still set in `vite.config.ts` and files are referenced through `asset()`. |
| Old version still showing | Hard-refresh the browser; Pages can cache for a few minutes. |
| `npm ci` fails in CI | Commit an up-to-date `package-lock.json` (`npm install` locally, then commit). |
