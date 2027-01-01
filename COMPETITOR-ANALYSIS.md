# Competitor analysis — abdullahtarar.com vs abdullahtarar.dev

Competitor studied: https://abdullahtarar.com/ (a different Abdullah Tarar — Cloud Infrastructure & DevOps Engineer, Rawalpindi, at Carbonteq). Techniques below were extracted from his live HTML, robots.txt, and sitemap on 1 January 2027.

## Techniques he uses to rank

1. **Exact-match title pattern** — "Abdullah Tarar — Cloud Infrastructure & DevOps Engineer" on every page; case-study titles append "— Abdullah Tarar".
2. **Keyword-dense meta description** repeated identically in description, og:description, and twitter:description — name, role, city, specialisms, employer in one sentence.
3. **Full head metadata set** — author, creator, keywords (8 terms), robots index/follow, googlebot max-image-preview:large, canonical, og:type=profile, og:locale, twitter summary_large_image.
4. **Single-page anchor structure** — #home, #services, #case-studies, #skills, #experience, #recommendations, #projects, #blogs, #contact. One URL captures every search intent for his name.
5. **Numbered case-study index** — six deep pages (/case-studies/...) linked from the homepage, each with its own title, description, canonical, and og:image. This is what actually ranks for long-tail queries.
6. **Proof sections for E-E-A-T** — verified credentials (AWS, CKA badges linked to Credly), dated work history 2023–2026, named testimonials linked to LinkedIn recommendations, external blog links (Medium).
7. **AI-crawler robots.txt** — explicit Allow for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, CCBot, Bytespider, cohere-ai, Meta-ExternalAgent, plus Host and Sitemap lines.
8. **Clean sitemap.xml** — homepage priority 1.0 monthly, case studies 0.8 yearly, with lastmod timestamps.
9. **Server-rendered content (Next.js)** — full text present in initial HTML, so crawlers without JavaScript still index everything.

## Gaps in his site that abdullahtarar.dev beats

| Area | abdullahtarar.com | abdullahtarar.dev (yours) |
|---|---|---|
| Structured data | No JSON-LD schema found | Person + Organization + WebSite + WebPage + ProfilePage + FAQPage + ItemList + BreadcrumbList graph |
| FAQ / AEO | No FAQ section | 6-question FAQ in visible HTML and identical FAQPage schema — built for AI answer engines |
| AI crawler file | robots.txt only | robots.txt + llms.txt with full plain-text profile |
| Name variants | Single name only | alternateName schema + on-page "also known as" for Muhammad Abdullah Tarar, Abdullah Mazhar Tarar, Muhammad Abdullah Mazhar Tarar |
| Case pages | 6 pages, no breadcrumbs in schema | 3 case pages with SoftwareApplication + BreadcrumbList schema |
| SameAs identity graph | LinkedIn/GitHub only | 10 sameAs profiles (LinkedIn x2, Instagram, Behance, Product Hunt, About.me, GitHub, agency pages) |
| Performance | Next.js JS chunks | Plain HTML/CSS/JS, no build — instant load on GitHub Pages |

## Design difference (Unslop skill applied)

His site is a dark DevOps terminal aesthetic. Yours uses the opposite, product-true direction: a commerce ledger — warm paper, ink serif headlines (Fraunces), ruled hairlines, one deep-green accent, mono for figures. Quiet chrome throughout; the one rich moment is a real product preview built in code (Netzwerk A1 flashcard card). No gradients, glows, emoji icons, or template filler.

## Honest note

Ranking for the bare name "Abdullah Tarar" depends on both sites plus LinkedIn, GitHub, and other profiles with the same name. This site wins on structured data, FAQ/AEO coverage, name-variant identity, and AI-crawler access. To strengthen it further: add a consistent "Abdullah Tarar" link from famstagency.com, your LinkedIn, and GitHub profile bio pointing to https://abdullahtarar.dev/ — backlinks with the exact name are the strongest signal for a personal-name domain.

## Update — Carbonteq (your competitor's employer) and full project crawl, 1 Jan 2027

Also studied: https://www.carbonteq.com/ — the competitor's current employer (Senior Cloud & Infrastructure Engineer, 2026). Useful patterns borrowed, honestly adapted:

1. **Outcome-first case studies.** Carbonteq leads each project with a measurable result (70% faster, $4M saved, 28,000 investors). Your case pages now use the same Overview → Challenge → Approach → Outcomes structure, using only your real published numbers (1,600+ words, 25 exercises, 13 experiments, 5 products) — no invented metrics.
2. **"Start with the right problem" process.** Their three principles (right problem, build fast verify harder, improve on real signal) were adapted into your How I Work section in your own business-first wording.
3. **Proof through links, not claims.** Carbonteq links every testimonial to Clutch. You have no testimonial page, so your proof is direct links: every product and experiment now links to its live demo and its Famst Agency detail page.
4. **No pitch, honest conversation.** Your contact section now carries Famst Agency's own first-message checklist (project, timeline/budget, platforms, preferred channel) and the 48-business-hour response promise.

Full project crawl added to the portfolio in this revision:

- Products (5 in production): Netzwerk A1, FIDAA, Todolist, Main Akeli Thi (2025, Publishing), Purana Dushman (2026, Publishing) — both books authored by Mohsin Kamil, web editions designed and developed by Abdullah Tarar.
- Experiments (13) with category, complexity, publish date where published, and live demo links: CV Maker Pro, Urdu Book Viewer, Cloth Studio, Universal Narrative Flowchart Creator, Supabase Backup Visualizer, German Akkusativ Practice, CloudWalk Shoe Demos, InstaReel Downloader, Pretext Typeflow Arena, Love Lock, WhatsApp Chat Viewer, E-book Feedback Collector, Partner Complain.
- New identity facts: About.me titles Web Developer, Software Engineer, Project Manager (added as schema occupations); personalwebsites.org bio; team profile member-since 2026.
- Behance blocked automated access (CAPTCHA) — the profile URL is still linked from the contact section and schema sameAs.

## Update — third crawl round via the user's own browser, 1 Jan 2027

Visited in the user's browser (My Browser): Behance profile, LinkedIn (sign-up wall — not logged in), Product Hunt (Cloudflare check — blocked). Also re-read the linktree page, the Netzwerk A1 blog post, the team page, the competitor's k8s-to-cloud-run-cost case study, Carbonteq's /services page, and Carbonteq's Halcyon case study.

New facts folded into abdullahtarar.dev:

- **Behance (extracted in the user's browser):** headline “Web Developer | AI & Automation | Founder”, Famst Agency team, member since 1 January 2027, two published projects — “FIDAA Voice Answer Sheets | QR & Real-Time Learning” and “Netzwerk A1 German Vocabulary Trainer”. The headline was added to the Person schema description and llms.txt, and an “AI & Automation Developer” occupation was added.
- **Netzwerk A1 blog post (famstagency.com):** origin story (built for his own German class, dedicated to teacher Sir Awais Alam, batch A1-455), umlaut-forgiving typing (ä = a, ß = ss), the Hardcore “Practice Mistakes” repeat loop, 20-question quiz rounds, and 8-pair matching — all added to the Netzwerk A1 case page.
- **Linktree page inventory:** the full six-area project-experience list (web & e-commerce, AI & chatbots, business tools, automation, Android WebView apps, utilities) is now a visible “Project experience” section on the homepage and in llms.txt.
- **Competitor case-study pattern confirmed:** category tag → outcome headline → one-sentence quantified summary → Technologies → Overview → Challenge → Approach → Outcomes → next-work links → no-pitch CTA ($400 → $220/month, 45% cut). Your case pages already use this structure.
- **Carbonteq patterns borrowed honestly:** a stat row under each case title (using only real published numbers — 1,600+ entries, 12 chapters, 8 modes, 4 chapters, 7 modules, 3 platforms), capability cards paired with proof, and the engagement checklist already in the contact section. No invented metrics or testimonials were added.

Still blocked: LinkedIn headline/about (sign-up wall in the user's browser) and Product Hunt bio (Cloudflare verification). Both URLs remain in the schema sameAs graph and contact links.
