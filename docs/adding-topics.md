# Adding a topic

Use directory URLs such as `/chronicle/map/`, `/macondo/stories/`, or `/nadal/paris/`. The topic root is its overview. Keep the source code under `src/topics/<topic>/` and the public HTML at `<topic>/index.html` and `<topic>/<section>/index.html`. Serve the repository root with a static server. Relative asset paths let the same pages work under a GitHub Pages repository prefix.

## Standalone topic

1. Add an entry to [the topic catalogue](../src/site/topic-catalog.js) with an ID, directory path, title, unique title element ID, summary, topic icon, cover image, alternative text and attribution. List the section directory paths and labels in `navigation`. Use an empty section path for the overview.
2. Use [the Nadal overview](../nadal/index.html) and [the Roland-Garros page](../nadal/paris/index.html) as examples for the directory markup. The section page sets `<base href="../">` so its relative assets and links resolve from the topic root. Link to directories and use fragments for state within a page, such as `nadal/paris/#path/2022`.
3. Load the catalogue and the shared files in [`src/shared/`](../src/shared/). Set `data-topic-header` to the catalogue ID on `<header class="mast topic-header">`. The shared header wraps the topic icon and title in a single link to its cover. The adjacent Omnibus link goes to the first cover. Use `<footer class="topic-footer" data-topic-footer></footer>` for the shared footer.
4. Put redistributable topic media under `<topic>/assets/` and record their sources and licenses. Keep local preview media out of Git. The homepage, menu, and other-topic links will pick up the new catalogue entry. Set `mobileImage` for a lighter mobile cover and run `node scripts/sync-topic-shells.cjs` to update the homepage image preload.

## Shared application shell

For a topic integrated into the shared application, add its routes to [the site shell](../src/site/app.js) and load its code from the root `index.html`. Set `defaultHash` in the catalogue record and give each public section slug an array of view identifiers in `sections`. The first identifier in each array is the default view for that section.

Run `node scripts/sync-topic-shells.cjs` to generate the directory indexes for integrated topics. Edit the root `index.html` when changing their common markup.

## Checks

Run `python3 scripts/check.py`. It verifies source syntax, catalogue routes and cover assets, generated HTML, and local asset references. Open the new topic from the homepage and load each section directly under the same base path used by your static host.
