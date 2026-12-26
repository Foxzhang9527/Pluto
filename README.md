# Pluto · Online Library

A zero-dependency static library page. Search, categories, tag filters, bookmarks and new
entries all happen in the browser; push it to GitHub and GitHub Pages gives you a public URL
for free.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell |
| `styles.css` | Styles |
| `app.js` | Search, filter, bookmark, add-entry and export logic |
| `data.js` | The entries everyone sees — edit this file |
| `.nojekyll` | Makes GitHub Pages publish files as-is |

Entries added with "Add entry" in the browser are stored only in that browser's
localStorage and never reach the repository. Use "Export data" to get JSON, merge it into the
`window.LIBRARY_DATA` array in `data.js`, and push — then everyone sees it.

## Local preview

```bash
cd path/to/library
python -m http.server 8000
```

Open `http://localhost:8000`. Double-clicking `index.html` also works, but some browsers
restrict local scripts, so the command above is recommended.

## Editing data

Open `data.js` and append an object:

```js
{
  id: "unique-id",
  title: "Entry title",
  url: "https://example.com/",
  category: "Tutorials",
  description: "One line about it",
  tags: ["docs", "reference"],
  createdAt: "2026-12-03"
}
```

Fields:

- `id`: unique identifier, must not collide with existing entries.
- `title`, `url`: required. `url` must be http/https.
- `category`: category name; filter buttons are generated from these automatically.
- `tags`: array of tags; tag filters are generated automatically.
- `createdAt`: `YYYY-MM-DD`, used for sorting.

Delete an object to remove an entry. Save and refresh the page to see changes.

## Deploy to GitHub Pages

1. Create a repository at <https://github.com/new>. Any name works, e.g. `my-library`.
   Visibility must be Public (Pages on free accounts only supports public repositories).
   Do **not** initialise it with a README, .gitignore or license — keep it empty.
2. From this directory:

```bash
git init
git add .
git commit -m "init online library"
git branch -M main
git remote add origin https://github.com/<your-name>/my-library.git
git push -u origin main
```

3. In the repository open `Settings` → `Pages` → `Build and deployment`, set Source to
   `Deploy from a branch`, Branch to `main` and `/ (root)`, then Save.
4. Wait one or two minutes and open `https://<your-name>.github.io/my-library/`.

For a personal site the repository must be named `<your-name>.github.io`; the URL is then
`https://<your-name>.github.io/`. Each account can have one personal site, while project sites
are one per repository with no limit.

After later edits:

```bash
git add .
git commit -m "update library"
git push
```

Pages redeploys automatically.

## Cost

GitHub Free is $0: unlimited public and private repositories and unlimited collaborators.
GitHub Pages is free on public repositories. Limits are 1 GB per site, a soft 100 GB/month
bandwidth cap and a soft 10 builds/hour cap — a personal library never gets close.

Optional: a custom domain costs the domain price (usually a few dollars a year); hosting
itself stays free. Pages on private repositories, extra Actions minutes and advanced team
permissions need a paid plan.

## Technical notes

Fully static: no backend, no database, no third-party CDN. Works offline and runs directly on
GitHub Pages. Bookmarks and in-browser entries use localStorage; nothing is uploaded anywhere.
