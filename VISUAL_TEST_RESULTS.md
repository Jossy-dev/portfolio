# Verification · 28 December 2026

## Completed

- Production build and all six Node tests passed. Each generated page has one H1, unique IDs, resolved internal links and assets. Canonicals, sitemap and structured data match on all four indexable pages. The error page is marked noindex. The two-page résumé passed qpdf validation.
- Inspected the portrait, brush print, product SVGs, JC mark and sharing artwork separately. Adjusted the portrait’s lower edge, reduced the voice ribbon amplitude and moved the sharing artwork away from the name.
- Parsed the compiled CSS at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. Expected navigation, hero and project column rules applied. These were rule checks only.
- In a temporary jsdom harness, exercised the built scripts on all five pages with mocked system preferences, observers and clipboard. Checked theme changes, Escape and menu focus, navigation dismissal, copy success and fallback, disclosures, portrait swap, both sliders and their effect on artwork, simulation steps, language switching and replays. Verified offline file references.
- axe-core in jsdom reported no violations in completed checks. There were 2–4 incomplete checks per page. Canvas and browser layout were unavailable. Contrast and target sizing were excluded from this scan. Separate calculations for the main text and background tokens and primary button yielded contrast ratios of 5.9 to 17.0.
- The public Callstrix, ViroVanta and JoStrix homepages loaded during research. GitHub, LinkedIn and Vertikal retain the supplied URLs. External availability of those three links could not be confirmed.
- Gzip estimates from Vite were 11.3 kB of homepage HTML, 6.26 kB of shared CSS and 2.55 kB of shared JavaScript, excluding media and fonts. No new dependencies. No separate lint or TypeScript scripts were configured.

## Pending browser review

The workspace rejected binding a local HTTP port. The browser allows HTTP and HTTPS only and could not open an offline file. Browser screenshots, touch operation, live keyboard order, both rendered themes, animations, PDF viewer and downloads, clipboard permissions, browser history restoration, browser console and performance metrics remain unverified.

With a running preview, inspect the home page, each case and 404 at the widths above. Check long headings, sticky navigation, portrait edges, simulator controls, reduced motion, zoom and focus visibility. Exercise Back after opening each case and confirm the project stays in view. No calls, contact submissions or production data changes were made.
