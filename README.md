# Deadpool — The Merc with a Mouth

A single-page fan-made informational website about Marvel's Deadpool (Wade Wilson), covering his origin, powers, comic history, movies, allies, enemies, and trivia.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive red/black comic-inspired styling
- `.nojekyll` — tells GitHub Pages to serve files as-is
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow

No build step, frameworks, or external dependencies are required. All artwork is inline SVG, so the site works offline.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this folder to the `main` branch of a GitHub repository.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions** (the included workflow handles deployment), or choose **Deploy from a branch → main / (root)** for direct serving.
4. Your site will be available at `https://<username>.github.io/<repo-name>/`.

> **Note:** Free GitHub accounts require the repository to be **public** for GitHub Pages. Private-repository Pages hosting requires GitHub Pro, Team, or Enterprise.

## Google Analytics (GA4)

To enable analytics, add the GA4 snippet inside `<head>` in `index.html`, replacing `G-XXXXXXXXXX` with your **Measurement ID** (Admin → Data streams → Web stream → Measurement ID):

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Analytics will only record once the site is served over `http(s)` (local `file://` hits are not tracked reliably).

## Disclaimer

Unofficial fan page for informational/demo purposes. Deadpool and all related characters are property of Marvel Entertainment / Disney. Not affiliated with or endorsed by Marvel.
