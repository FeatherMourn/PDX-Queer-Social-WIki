# Rose Guardian Guide

Community guide for PDX Queer Social (18+).

1. Run `npm ci`.
2. Run `npm run docs:build`. Output is in `docs/.vitepress/dist`.
3. Run `npm run docs:preview` and open the displayed URL under `/PDX-Queer-Social-WIki/`.

In the GitHub repository, go to **Settings → Pages → Source → GitHub Actions**. The workflow builds and deploys on pushes to `main` and can also be run from the Actions tab.

Set `ROSE_GUIDE_GITHUB_REPOSITORY` to `owner/repository` and optionally set `ROSE_GUIDE_EDIT_BRANCH` to enable edit links when the host does not supply `GITHUB_REPOSITORY`.
