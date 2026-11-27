# Adding a topic

Use `/<topic>/<section>/` for navigation, for example `/chronicle/map/`, `/macondo/stories/`, or `/nadal/paris/`. The topic root is its overview. Serve the repository as static files. Use relative URLs so the same pages work at a domain root or under a GitHub Pages repository prefix.

1. Add a record to `topic-catalog.js` with a unique ID, directory path, homepage title, summary, image, alternative text and attribution. The homepage renders the cover and its carousel controls from that record.
2. Use `topic-layout.css` for content width and responsive gutters. Add a `navigation` list to the catalogue record for a standalone topic, then use `<header class="mast topic-header" data-topic-header="your-topic"></header>` with `topic-header.js`. The shared header supplies the home link, section labels and current page state.
3. Give standalone pages directory indexes, following `nadal/paris/index.html`. Refer to pages via their directory URLs. Use a fragment for view state inside a page, for example `nadal/paris/#path/2022`. Load `topic-footer.js` and add `<footer class="topic-footer" data-topic-footer></footer>` for the shared links to other topics, project links and back-to-top button.
4. For a topic rendered by the shared Omnibus shell, set `defaultHash` and register the public section slugs with their view identifiers under `sections` in its catalogue record. The first identifier in each section is its default view. Implement the view in the shared app and run `node scripts/sync-topic-shells.cjs`. Edit the root `index.html` to change the shared shell.

Run `python3 scripts/check.py` after changing the shell or page structure.
