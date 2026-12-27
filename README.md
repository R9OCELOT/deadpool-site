# Deadpool — The Merc with a Mouth

A single-page fan-made informational website about Marvel's Deadpool (Wade Wilson), covering his origin, powers, comic history, movies, allies, enemies, and trivia.

## Files

- `index.html` — page structure and content (origin, biography/psyche, powers & limits, arsenal, variants, comics & reading guide, films & other media, allies & enemies, trivia, quotes)
- `styles.css` — responsive red/black comic-inspired styling
- `script.js` — floating nav hide/show, reading progress bar, active nav highlighting, scroll-reveal & hero parallax, variant search & filters, reading-guide filters, quote rotator, random fact highlight, mobile menu
- `favicon.svg` — Deadpool mask icon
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

## Analytics / Google Tag Manager

This site includes the **Google Tag Manager** container `GTM-W2FQ9CVM` (head snippet + noscript iframe). To collect Google Analytics data, configure a **Google Analytics 4 (GA4) tag** inside that GTM container with your Measurement ID (`G-...`, found in GA4 → Admin → Data streams → Web stream), then **Publish** the container.

Alternatively, you can bypass GTM and add the standard `gtag.js` snippet directly inside `<head>` in `index.html`, replacing `G-XXXXXXXXXX` with your Measurement ID:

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

Analytics only records when the site is served over `http(s)` (local `file://` hits aren't tracked reliably). You can verify GTM firing with the **Tag Assistant** Chrome extension or GTM's Preview mode.

## Disclaimer

Unofficial fan page for informational/demo purposes. Deadpool and all related characters are property of Marvel Entertainment / Disney. Not affiliated with or endorsed by Marvel.
