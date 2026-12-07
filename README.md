# Bēku — Café, Bakery & Bookstore (JP Nagar, Bengaluru)

A static, responsive editorial website for **Bēku** (`542, 9th Cross Road, 3rd Phase, JP Nagar, Bengaluru`), engineered with Vite, React, TypeScript, Tailwind CSS v4, and Motion—ready for **GitHub Pages** deployment without any backend or environment variables.

## Architecture & GitHub Pages Compatibility
- **Relative Base Path (`base: './'`)**: Configured in `vite.config.ts` so every JavaScript, CSS, and image asset resolves cleanly under both custom domains and repository subpaths (`https://<username>.github.io/<repo-name>/`).
- **Bundled Visual Assets**: All photographs are imported via ES modules in `src/data/bekuData.ts`, allowing Vite to optimize and emit them into `dist/assets/` with relative URLs.
- **Zero Server or Env Dependencies**: Pure static client bundle with hash-based section navigation (`#about`, `#cafe`, `#menu`, `#bookstore`, `#community`, `#gallery`, `#visit`), an inline SVG data-URI favicon (no `/favicon.ico` 404s), and a `public/404.html` fallback.

## Updating Menu Items & Content
All menu items, bookstore shelves, community event formats, and contact details live in one file:

- `src/data/bekuData.ts`

Edit the `MENU_ITEMS` array to add, update, or remove dishes and beverages. Category filters (`coffee`, `bakery`, `kitchen`) update automatically.

## Local Development

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npm run lint
npm run build
npm run preview
```

## Deploying to GitHub Pages

A complete workflow is already included at `.github/workflows/deploy.yml`.

1. Create a GitHub repository and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Bēku website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait ~1 minute for the **Deploy Bēku Website to GitHub Pages** workflow to finish; your site will be live at `https://<your-username>.github.io/<your-repo>/`.

### Alternative: Manual `gh-pages` Branch Deployment
```bash
npm install
npm run build
npx gh-pages -d dist
```
Then set **Settings → Pages → Source** to **Deploy from a branch** (`gh-pages` / `(root)`).
