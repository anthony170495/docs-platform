# AGrowth Docs

Documentation site for the AGrowth platform, built with [Docusaurus](https://docusaurus.io/).

## Where things are

| What | Where |
|---|---|
| Pages (Markdown) | `docs/` |
| Screenshots | `static/img/screenshots/` |
| Left sidebar order | `sidebars.js` |
| Site name, logo link, domain | `docusaurus.config.js` |
| Brand colours | `src/css/custom.css` |

To edit a page, open its `.md` file in `docs/`, change the text and save.
To add a screenshot, put the image in `static/img/screenshots/` and write `![Description](/img/screenshots/your-file.jpg)` in the page.

## Publish online (no coding, recommended)

1. Create a free account on [GitHub](https://github.com) and create a new repository (e.g. `agrowth-docs`).
2. Upload all files in this folder to the repository (on GitHub: **Add file > Upload files**, drag the folder contents in, **Commit changes**). Do not upload `node_modules` or `build` if you have them.
3. Create a free account on [Vercel](https://vercel.com) and sign in with GitHub.
4. Click **Add New > Project**, choose the `agrowth-docs` repository and click **Deploy**. Vercel detects Docusaurus automatically.
5. After about a minute you get a live link. To use your own domain (e.g. `docs.agrowth.com`), open the project's **Settings > Domains** in Vercel.
6. Set `url` in `docusaurus.config.js` to your final domain.

Every time you edit a file on GitHub, Vercel rebuilds the site automatically.

## Run on your computer (optional)

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm start        # preview at http://localhost:3000
npm run build    # build the static site into the build/ folder
```
