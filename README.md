# Rocket.Chat Docs – Docusaurus trial

Unofficial trial of the public Rocket.Chat documentation rendered with [Docusaurus](https://docusaurus.io/).
The official documentation is at https://docs.rocket.chat.

- Content: only the articles listed as published on docs.rocket.chat (493 pages), converted from a Document360 export.
- The site is marked `noindex` so it doesn't compete with the official docs in search.
- Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Local development

```bash
npm ci
npm run start
```
