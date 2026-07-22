---
name: GitHub Pages deploy method
description: How the portfolio is deployed to mintai09.github.io and why Actions isn't used
---

The Replit GitHub connector token has `repo` scope but NOT `workflow` scope, so any push (git or Contents API) that adds `.github/workflows/*` is rejected (PUSH_REJECTED / 404).

**How to deploy:** build portfolio statically (`BASE_PATH=/ PORT=5000 pnpm --filter @workspace/portfolio run build`, add `.nojekyll`), then upload `dist/public` files via the Git Data API (blobs → tree → commit → force-update `refs/heads/gh-pages`), and trigger `POST /repos/{o}/{r}/pages/builds`. Pages source is set to `gh-pages` branch, root. Source code is pushed to `main` of `mintai09/mintai09.github.io`.

**Why:** GitHub Actions auto-deploy was impossible without workflow scope; gh-pages branch deploy works with repo scope alone. Re-run this process whenever the portfolio changes and the user wants the live site updated.
