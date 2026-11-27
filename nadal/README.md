# King of Clay — Rafael Nadal

An interactive Omnibus topic. Start the static server from the repository root and open `/nadal/`. Scores, written recaps and distributed imagery are served locally. Video cards use official external players and playback pages.

## Data coverage

- Career timeline with 30 selected matches and eight career milestones, organized into five phases. Each match has set scores and sources. Scores put Nadal first. Parentheses show the losing player's tiebreak points.
- A separate Classic Matches page featuring ten matches. It includes Nadal’s titles and defeats, with set scores and links to official match reports.
- Roland-Garros room with all 14 winning editions and links to their trophy records.
- Clay room with career totals and direct filters for Barcelona, Monte-Carlo, Rome and clay-court Madrid titles. Nadal's 2005 indoor hard-court Madrid title is in the hard-court collection.
- Expandable head-to-head archives with 40 played tour-level singles matches against Federer and 60 against Djokovic. Match filters cover surface, season and result. Each score puts Nadal first. The 2019 Indian Wells walkover sits outside the totals.
- A career records page with singles, Grand Slam and Masters 1000 title counts, world ranking milestones, clay and Olympic records, and the annual title chart linked to the trophy gallery.
- Trophy gallery with all 92 tour-level singles championships, including the 2008 Beijing Olympic singles gold. The separate honours section includes 11 doubles championships and the Davis Cup record. The four Grand Slams use distinct transparent illustrations of their men’s singles trophies. Other tournaments use a symbolic cup and the Olympic singles gold uses a symbolic medal.
- The championship photo wall contains twelve archival photographs. Select a group or open the full-frame viewer to see captions, credits and licenses.
- Every gallery item includes its season, tournament, surface and a source. Selected finals also link to a verified score and match narrative. Career Challenger, Futures and exhibition results are outside this edition.

## Primary sources

- [ATP Nadal biography and clay records](https://www.atptour.com/en/players/rafael-/n409/bio)
- [ATP 2004–2019 titles, 2020 media guide, printed page 104](https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-l-to-q.pdf)
- [ATP titles and finals, including 2020–2022](https://www.atptour.com/es/players/rafael-nadal/n409/titles-and-finals)
- [ATP 2024 media guide, 92 singles titles and surface breakdown](https://www.atptour.com/-/media/files/media-guide/2024/2024-atp-media-guide-player-bios-birthdays.pdf)
- [Roland-Garros career records](https://www.rolandgarros.com/en-us/article/rafael-nadal-numbers-figures-14-roland-garros-records-clay-victories/)
- [ATP Nadal–Federer match list](https://www.atptour.com/en/news/federer-nadal), [ATP Nadal–Djokovic match list](https://www.atptour.com/en/news/rivalries-nadal-djokovic) and [ATP rivalry overview](https://www.atptour.com/en/news/rafael-nadal-retirement-greatest-rivalries)
- [Davis Cup champions](https://www.daviscup.com/en/previous-champions) and [ITF individual Davis Cup tally](https://www.itftennis.com/en/news-and-media/articles/end-of-an-era-nadal-to-retire-at-this-year-s-davis-cup-final-8/)

Use `data.json` for reuse. In the [topic source directory](../src/topics/nadal/), `data.js`, `titles.js`, `trophy-art.js`, `photos.js`, `portraits.js` and `rivalries.js` make match and title data available to the topic without an API. The classics and Roland-Garros pages load `match-stories.js` and `paris-paths.js` for editorial recaps, official video references and all 98 rounds of the 14 title runs.

## Image credit

[Roland Garros 2014 – Rafael Nadal](https://commons.wikimedia.org/wiki/File:Roland_Garros_2014_-_Rafael_Nadal_(15182865994).jpg) by Fred Romero, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Resized, cropped and colour-graded for this design.


### Page backgrounds

The topic uses a different archival photo on each page. Five images are shared with the championship gallery and carry the same attribution. The three background-only files are resized for the web and cropped in the layout.

| Page | Photograph | License |
| --- | --- | --- |
| Roland-Garros | [Nadal against Basilashvili at the 2017 French Open by François GOGLINS](https://commons.wikimedia.org/wiki/File:Paris-FR-75-open_de_tennis-2-6--17-Roland_Garros-Rafael_Nadal-11.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Clay | [Nadal at the 2007 Monte-Carlo Masters by Lijian Zhang](https://commons.wikimedia.org/wiki/File:Nadal_1_Monte_Carlo_2007.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| Rivalries | [Big Three montage by Meganenohito, from photographs by si.robi and Christian Mesiano](https://commons.wikimedia.org/wiki/File:Big_Three_(tennis).jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |

The local Rivalries preview can use the [2022 Laver Cup group photograph](https://lavercup.com/photos/2022/09/24/hello-goodbye-gallery) in place of the published montage. The local file is excluded from Git.

### Trophy illustrations

- [Coupe des Mousquetaires](https://commons.wikimedia.org/wiki/File:Coupe_des_Mousquetaires_(French_Open_-_Gentlemen%27s_single).svg) by Leovilok, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- [Norman Brookes Challenge Cup](https://commons.wikimedia.org/wiki/File:Norman_Brookes_Challenge_Cup_(Australian_Open_-_Gentlemen%27s_single).svg) by Leovilok, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- [Wimbledon men's singles trophy](https://commons.wikimedia.org/wiki/File:Wimbledon_Trophy_(Wimbledon_-_Gentlemen%27s_single).svg) and [US Open men's singles trophy](https://commons.wikimedia.org/wiki/File:US_Open_Trophy_(US_Open_-_Gentlemen%27s_single).svg) by Flappiefh, both [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

The photographs distributed with the championship gallery are available under their individual Creative Commons licenses. Each viewer caption displays the photographer, source and license. The offline files have been resized and the wall uses a cropped viewport. The viewer shows the full stored frame.

Local previews may also show Roland-Garros / FFT photographs from 2014, 2019, and 2022. The files in `assets/local-preview/` are excluded from Git and require separate permission for redistribution. The public homepage uses the licensed 2006 photograph.

The scoreboard and rivalry portraits use archival photographs. Expand the portrait credits beneath a match or rivalry to find the creator and license. Portraits are resized for local display and framed as circles in the interface.

The head-to-head data also links the compiled [Federer](https://en.wikipedia.org/wiki/Federer%E2%80%93Nadal_rivalry#List_of_all_matches) and [Djokovic](https://en.wikipedia.org/wiki/Djokovic%E2%80%93Nadal_rivalry#List_of_all_matches) results tables used for match-by-match transcription. Totals and the selected featured scores were cross-checked against the ATP references and existing sourced match records.

In the JSON, each `rivalArchive` match row contains year, tournament, surface, round, Nadal-win boolean and set score. A row can also include the retirement flag and a featured-match identifier. Rows are stored in chronological order.

The header uses the white [Raging Bull mark](https://rafaelnadal.com/wp-content/uploads/2017/03/logo-rafa-nadal-white.png) from [Rafael Nadal’s website](https://rafaelnadal.com/). See [Nike’s description of the signature mark](https://about.nike.com/en/newsroom/releases/nike-celebrates-rafael-nadal). The mark retains its original attribution and rights.
