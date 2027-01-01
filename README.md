# abdullahtarar.dev — Abdullah Tarar portfolio

Personal portfolio website for **Abdullah Tarar** (also known as Muhammad Abdullah Tarar · Abdullah Mazhar Tarar · Muhammad Abdullah Mazhar Tarar), Founder & Developer of Famst Agency, Pakistan.

Built with plain HTML, CSS, and JavaScript — the languages GitHub Pages supports natively. No build step, no framework, no server code.

## Deploy on GitHub Pages (10 minutes)

1. Create a GitHub repository, e.g. `abdullahtarar` (or any name).
2. Upload everything in this folder to the repository root, including `CNAME`, `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, and `llms.txt`.
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. In **Settings → Pages → Custom domain**, enter `abdullahtarar.dev`. GitHub adds the `CNAME` file automatically if needed — this package already includes it.
5. At your domain registrar (where you bought `abdullahtarar.dev`), add these DNS records:

   | Type | Host | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `YOUR-USERNAME.github.io` |

   Replace `YOUR-USERNAME` with your GitHub username.
6. Back on GitHub Pages settings, tick **Enforce HTTPS** once the certificate is issued (usually a few minutes).
7. Verify: open `https://abdullahtarar.dev/` — it should load over HTTPS with the padlock.

## After launch — get indexed faster

1. Google Search Console: add the domain property, submit `https://abdullahtarar.dev/sitemap.xml`.
2. Bing Webmaster Tools: import the site, submit the same sitemap.
3. Keep the name variants consistent everywhere: **Abdullah Tarar**, also known as **Muhammad Abdullah Tarar**, **Abdullah Mazhar Tarar**, **Muhammad Abdullah Mazhar Tarar**.

## Structure

- `index.html` — homepage: hero, background, services, selected work, 13 experiments, process, FAQ, contact
- `work/netzwerk-a1/`, `work/fidaa/`, `work/todolist/` — case-study pages (the pages search engines rank)
- `assets/css/style.css`, `assets/js/main.js` — styling and small progressive enhancements
- `robots.txt` — allows Google, Bing, GPTBot, ClaudeBot, PerplexityBot, and other AI crawlers
- `sitemap.xml` — all public URLs for search engines
- `llms.txt` — plain-text summary for AI crawlers and answer engines
- `404.html` — custom not-found page (GitHub Pages serves it automatically)
- `CNAME` — custom domain `abdullahtarar.dev`

## Editing

All text is in the HTML files. To change a phone number, email, or link, search for it — each appears in the contact section and in the structured data (JSON-LD) in the `<head>`. Keep the FAQ answers and the JSON-LD answers identical so search engines and AI answer engines read the same facts.
