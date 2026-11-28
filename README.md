# Omnibus · 万象志

[Live site](https://dexter-cuijian.github.io/omnibus/) · [简体中文](README.zh-CN.md) · [Contributing](CONTRIBUTING.md) · [Credits and licenses](THIRD_PARTY_NOTICES.md)

Omnibus is a self-hostable collection of interactive features on history, literature, screen adaptations, and sport.

- **Crown Chronicle** follows British monarchs and major events through a timeline, historical maps, a royal family tree, side-by-side comparisons, and a 3D gallery.
- **One Hundred Years of Solitude** follows the Buendía family through a family tree, character profiles, a plot timeline, and relationship guides filtered by episode.
- **Rafael Nadal** traces his tennis career through classic matches, head-to-head records, a trophy gallery, and archival photographs.
- **After Royal Rule**, **On Both Sides of the Border**, **The Crown and Two Shores**, and **From City-States to Republic** cover France, Germany, Spain, and Italy with period indexes, event timelines, people, documents, and source notes.

## Run locally

You need Git and Python 3. The site uses plain HTML, CSS, and JavaScript with bundled libraries and datasets.

```sh
git clone https://github.com/dexter-cuijian/omnibus.git
cd omnibus
python3 -m http.server 8867 --bind 127.0.0.1
```

Open the [local site](http://127.0.0.1:8867/). The map and gallery load assets over HTTP. The gallery requires WebGL 2. The homepage language is stored in your browser. The Macondo events page offers a filter by episode.

## Self-hosting and checks

Serve the repository root with a static web server. Directory routes and relative asset paths support deployment under a subdirectory. For GitHub Pages, deploy from the root of the default branch.

Run `python3 scripts/check.py` from the root with Python 3.9 or newer and Node.js 22 or newer. GitHub Actions runs the same checks on pushes and pull requests.

## Project layout

- `src/site/` contains the homepage, topic catalogue, shared application shell, and site localization.
- `src/shared/` contains the reusable topic header, footer, layout, and family tree with PNG export.
- `src/topics/` contains each topic's code, datasets, and translations.
- `index.html` and each topic's directory indexes define the site's pages. The public Nadal dataset stays at `nadal/data.json`.
- `assets/` and `nadal/assets/` hold site media and map data. `vendor/` holds bundled libraries and their licenses.

## License

The original code and project documentation are licensed under [MIT](LICENSE). Images, map datasets, and bundled libraries retain their respective licenses. See the [third-party notices](THIRD_PARTY_NOTICES.md).

See [Adding a topic](docs/adding-topics.md) for directory routes, the shared header and the homepage catalogue.

See the [topic research roadmap](docs/topic-research-roadmap.md) and the research for [France and Germany](docs/france-germany-topics-plan.md), [Spain](docs/spain-topic-research.md), and [Italy](docs/italy-topic-research.md).
