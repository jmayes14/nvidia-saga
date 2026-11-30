# The NVIDIA Saga

How restricted NVIDIA AI chips reach China, built up in layers:

1. What NVIDIA does: design, manufacture, servers, sale, cloud
2. The export rules and how they've changed since 2022
3. Smuggling routes for each case (interactive schematic)
4. The court cases: U.S., Taiwan and Singapore
5. The Megaspeed company network, traced in Sayari (interactive)
6. Patterns that repeat across cases
7. What's still unknown

**Live site:** https://jmayes14.github.io/nvidia-saga/

## Research method
- **Tavily:** web search to find sources. Official pages (DOJ, Federal Register, NVIDIA) are read in full before use.
- **Sayari:** company ownership, registration dates and trade links, using entity relationships, not shipment-name filters.
- Every fact carries a source tag (Official, Alleged, Guilty plea, News, Sayari, Entity List).
- The research log is in [`research/findings-2026-11-30.md`](research/findings-2026-11-30.md).

## Ground rules
- Charges are allegations. Everyone charged is presumed innocent.
- No Sayari risk scores, no private individuals' names unless they appear in reporting, and no personal details beyond official statements.

## Structure
Static files with no build step, served by GitHub Pages from `docs/` on `main`.
- `docs/index.html` is the overview and layer stack. Each layer has its own page: `what-nvidia-does`, `rules`, `routes`, `cases`, `network`, `patterns`, `unknowns`, `sources`.
- `docs/assets/data.js` holds every fact and source (cases, routes, network nodes).
- `docs/assets/layout.js` builds the shared header, layer menu, previous/next buttons and footer.
- `docs/assets/site.css` holds the theme.

Snapshot date: November 30, 2026. Not affiliated with NVIDIA, Sayari or any company named.
