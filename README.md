# Jianyu Zhao — Academic Homepage

Personal academic homepage for **Jianyu Zhao (赵健宇)**, built with React, Vite, and JSON-driven configuration on top of the [anleeno-academic](https://github.com/Anleeno/anleeno-academic) template.

## Local Development

```bash
npm install
npm run dev
```

Verification commands:

```bash
npm run validate:config
npm run lint
npm test
npm run build
```

## Updating Content

All personal information, publications, previews, research experience, education, awards, projects, and theme colors can be edited directly in [`config/`](config/README.md):

- `config/hero.json` — Profile photo, title, CV PDF, and social links (GitHub, Google Scholar, Email, etc.)
- `config/about.json` — Biography and quote
- `config/news.json` — Latest news timeline
- `config/publications.json` & `config/publication-previews.json` — Papers and interactive preview modals
- `config/experience.json` — Research internships and affiliations
- `config/education.json` & `config/awards.json` — Education background and honors
- `config/projects.json` — Selected projects
- `config/paper-recommendations.json` — Live Related Papers and Daily Papers keywords

## Deployment to GitHub Pages

1. Create a public GitHub repository named `<your-github-username>.github.io`.
2. Push this project to the `main` branch.
3. In repository **Settings → Pages**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy-pages.yml` automatically runs lint, tests, config validation, and Vite build, then publishes to `https://<your-github-username>.github.io`.

> If deploying to a project repo (`<username>.github.io/<repo-name>/`) instead of a root user site, update `base` in `vite.config.js` to `'/<repo-name>/'`.

## License & Acknowledgements

Template code is licensed under the [MIT License](LICENSE). Built from [Anleeno/anleeno-academic](https://github.com/Anleeno/anleeno-academic) (derived from [LucyLing24/longling](https://github.com/LucyLing24/longling)). All personal content, portrait photo, CV, and custom figures belong to Jianyu Zhao.
