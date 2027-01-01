# SEO, GEO and AEO review — abdullahtarar.dev

Reviewed directly from the source code on 1 January 2027. All six public pages were checked: homepage, Netzwerk A1, FIDAA, Todolist, Main Akeli Thi, Purana Dushman.

## SEO — search engine optimization

Present and verified in every page: a unique title and meta description per page, self-referencing canonical URLs on https://abdullahtarar.dev, robots directives (index, follow, max-image-preview:large, max-snippet:-1), Open Graph profile/article metadata with a 1200×630 share image, Twitter summary_large_image cards, one H1 per page with a logical H2 structure, descriptive internal links (31 internal, 43 external on the homepage), a sitemap.xml with all 6 URLs, and a custom 404.html that GitHub Pages serves with a real not-found status. All content is in the initial HTML, so crawlers index it without running JavaScript — the same advantage your competitor gets from server rendering, without the framework cost.

Fixed in this review: the homepage title was 74 characters and the description 180 — both trimmed into the ranges search panels reward (now 50 and 123 characters). A skip-to-content link, theme-color, and section scroll margins were added to every page for accessibility, which search quality systems also reward.

## GEO — generative engine optimization (AI visibility)

Present: robots.txt explicitly allows 18 AI and search crawlers — GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Meta-ExternalAgent, CCBot, Bytespider, cohere-ai, Bingbot, DuckDuckBot, YandexBot, Baiduspider — plus Host and Sitemap lines. An llms.txt file (about 6 KB) gives AI crawlers a clean plain-text profile: every name variant, role, location, services, all 5 products and all 13 experiments with live demo URLs. The Person schema carries alternateName (Muhammad Abdullah Tarar, Abdullah Mazhar Tarar, Muhammad Abdullah Mazhar Tarar), hasOccupation (Web Developer, Software Engineer, Project Manager), knowsAbout, knowsLanguage (en, ur), address, and a 10-link sameAs identity graph connecting LinkedIn, GitHub, Instagram, Behance, Product Hunt, About.me and your Famst Agency pages into one entity. This is the part your competitor lacks: abdullahtarar.com has no structured data and no llms.txt.

## AEO — answer engine optimization

Present: a six-question FAQ written as direct, quotable answers (“Who is Abdullah Tarar?”, “What is Abdullah Tarar also known as?”, “What does Abdullah Tarar do?”, “Where is Abdullah Tarar based?”, “How can I contact Abdullah Tarar?”, “What has Abdullah Tarar built?”). The visible FAQ text and the FAQPage JSON-LD answers are identical, so AI answer engines can extract them without reconciliation. The same entity facts repeat consistently across the hero definition paragraph, the contact table, the schema graph (Person, Organization, WebSite, WebPage, ProfilePage, BreadcrumbList, ItemList) and llms.txt — consistency is what makes an answer engine confident enough to cite you. Case pages use SoftwareApplication and Book schema with BreadcrumbList, matching your competitor's case-study depth while adding the schema he omits.

## Mobile screens (separate phone layouts, ≤640px and ≤380px)

Phones no longer get a shrunk desktop. At phone width the hero stacks with full-width 48px action buttons, the navigation becomes a full-width menu panel with large tap rows, the experiments table becomes individual cards with 44px demo links, contact rows stack label-over-value, case-page spec tables stack, and type sizes step down at 360–380px. Six verified phone screenshots (390×844 and 360×740) are in the mobile-screens folder: home hero, open menu, experiments, work, a case page, and contact.

## Remaining honest gaps

No testimonials page exists yet, so there is no review schema — correct to omit rather than invent. Behance blocked automated reading (CAPTCHA), so only its URL is linked. To rank ahead of abdullahtarar.com for the bare name, add exact-name backlinks to https://abdullahtarar.dev/ from famstagency.com, LinkedIn and GitHub, and submit the sitemap in Google Search Console and Bing Webmaster Tools after launch.
