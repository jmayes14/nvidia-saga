# Project Rules

- This is a separate project. Don't mix it into my-first-project or other repos.
- Static site with no build step, served by GitHub Pages from `docs/` on `main`. One page per layer. Facts and sources go in `docs/assets/data.js`, the shared nav in `assets/layout.js`, the theme in `assets/site.css`.
- Theme: NVIDIA-style black and green, styled as a case file. Never use NVIDIA's logo or wordmark. Keep the not-affiliated footer.
- Every fact needs a source and a tag: Official / Alleged / Guilty plea / News / Sayari / Entity List.
- Charges are always "alleged". Never imply guilt without a plea or conviction.
- Don't publish Sayari risk scores, private individuals' names that aren't in reporting, ID numbers, or "possibly same as" links as facts.
- Use Sayari entity relationships, not shipment-name filters, which return unrelated records.
- Keep the research log in `research/` up to date when facts change.
- Never commit secrets or environment files.
