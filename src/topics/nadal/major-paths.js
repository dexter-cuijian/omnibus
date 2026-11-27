window.nadalData.majorPaths = {
  "2009-ao": {
    source: ["澳网官方签表", "https://ausopen.com/sites/default/files/2017-11/2009_DrawReport_MS.pdf"],
    matches: [
      ["克里斯托夫·罗库斯", "Christophe Rochus", "6–0 6–2 6–2"],
      ["罗科·卡拉努西奇", "Roko Karanusic", "6–2 6–3 6–2"],
      ["托米·哈斯", "Tommy Haas", "6–4 6–2 6–2"],
      ["费尔南多·冈萨雷斯", "Fernando Gonzalez", "6–3 6–2 6–4"],
      ["吉勒·西蒙", "Gilles Simon", "6–2 7–5 7–5"],
      ["费尔南多·沃达斯科", "Fernando Verdasco", "6–7(4) 6–4 7–6(2) 6–7(1) 6–4", "ao-sf-2009"],
      ["罗杰·费德勒", "Roger Federer", "7–5 3–6 7–6(3) 3–6 6–2", "ao-2009"],
    ].map(([name,nameEn,score,recap]) => ({name,nameEn,score,recap,walkover:!score}))
  },
  "2022-ao": {
    source: ["澳网官方签表", "https://ausopen.com/sites/default/files/2026-11/draw_ms_2022-01-31_0114.pdf"],
    matches: [
      ["马科斯·吉隆", "Marcos Giron", "6–1 6–4 6–2"],
      ["扬尼克·汉夫曼", "Yannick Hanfmann", "6–2 6–3 6–4"],
      ["卡伦·卡恰诺夫", "Karen Khachanov", "6–3 6–2 3–6 6–1"],
      ["阿德里安·曼纳里诺", "Adrian Mannarino", "7–6(14) 6–2 6–2"],
      ["丹尼斯·沙波瓦洛夫", "Denis Shapovalov", "6–3 6–4 4–6 3–6 6–3"],
      ["马泰奥·贝雷蒂尼", "Matteo Berrettini", "6–3 6–2 3–6 6–3"],
      ["丹尼尔·梅德韦杰夫", "Daniil Medvedev", "2–6 6–7(5) 6–4 6–4 7–5", "ao-2022"],
    ].map(([name,nameEn,score,recap]) => ({name,nameEn,score,recap,walkover:!score}))
  },
  "2008-wi": {
    source: ["温网官方签表", "https://assets.wimbledon.com/archive/draws/pdfs/draws/2008_MS_A4.pdf"],
    matches: [
      ["安德烈亚斯·贝克", "Andreas Beck", "6–4 6–4 7–6(0)"],
      ["厄内斯茨·古尔比斯", "Ernests Gulbis", "5–7 6–2 7–6(2) 6–3"],
      ["尼古拉斯·基弗", "Nicolas Kiefer", "7–6(3) 6–2 6–3"],
      ["米哈伊尔·尤日尼", "Mikhail Youzhny", "6–3 6–3 6–1"],
      ["安迪·穆雷", "Andy Murray", "6–3 6–2 6–4"],
      ["赖纳·舒特勒", "Rainer Schuettler", "6–1 7–6(3) 6–4"],
      ["罗杰·费德勒", "Roger Federer", "6–4 6–4 6–7(5) 6–7(8) 9–7", "wimbledon-2008"],
    ].map(([name,nameEn,score,recap]) => ({name,nameEn,score,recap,walkover:!score}))
  },
  "2010-wi": {
    source: ["温网官方签表", "https://assets.wimbledon.com/archive/draws/pdfs/draws/2010_MS_A4.pdf"],
    matches: [
      ["锦织圭", "Kei Nishikori", "6–2 6–4 6–4"],
      ["罗宾·哈塞", "Robin Haase", "5–7 6–2 3–6 6–0 6–3"],
      ["菲利普·佩茨施纳尔", "Philipp Petzschner", "6–4 4–6 6–7(5) 6–2 6–3"],
      ["保罗-亨利·马蒂厄", "Paul Henri Mathieu", "6–4 6–2 6–2"],
      ["罗宾·索德林", "Robin Soderling", "3–6 6–3 7–6(4) 6–1"],
      ["安迪·穆雷", "Andy Murray", "6–4 7–6(6) 6–4"],
      ["托马什·伯蒂奇", "Tomas Berdych", "6–3 7–5 6–4", "wimbledon-2010"],
    ].map(([name,nameEn,score,recap]) => ({name,nameEn,score,recap,walkover:!score}))
  },
  "2010-us": {
    source: ["国际网联 · 美网签表", "https://www.itftennis.com/en/tournament/us-open/usa/2010/m-sl-usa-01a-2010/draws-and-results/"],
    matches: [
      ["泰穆拉兹·加巴什维利", "Teymuraz Gabashvili", "7–6(4) 7–6(4) 6–3"],
      ["丹尼斯·伊斯托明", "Denis Istomin", "6–2 7–6(5) 7–5"],
      ["吉勒·西蒙", "Gilles Simon", "6–4 6–4 6–2"],
      ["费利西亚诺·洛佩斯", "Feliciano Lopez", "6–3 6–4 6–4"],
      ["费尔南多·沃达斯科", "Fernando Verdasco", "7–5 6–3 6–4"],
      ["米哈伊尔·尤日尼", "Mikhail Youzhny", "6–2 6–3 6–4"],
      ["诺瓦克·德约科维奇", "Novak Djokovic", "6–4 5–7 6–4 6–2", "us-open-2010"],
    ].map(([name,nameEn,score,recap]) => ({name,nameEn,score,recap,walkover:!score}))
  },
  "2013-us": {
    source: ["国际网联 · 美网签表", "https://www.itftennis.com/en/tournament/us-open/usa/2013/m-sl-usa-01a-2013/draws-and-results/"],
    matches: [
      ["瑞恩·哈里森", "Ryan Harrison", "6–4 6–2 6–2"],
      ["罗热里奥·杜特拉·席尔瓦", "Rogerio Dutra Silva", "6–2 6–1 6–0"],
      ["伊万·多迪格", "Ivan Dodig", "6–4 6–3 6–3"],
      ["菲利普·科尔施赖伯", "Philipp Kohlschreiber", "6–7(4) 6–4 6–3 6–1"],
      ["托米·罗布雷多", "Tommy Robredo", "6–0 6–2 6–2"],
      ["理查德·加斯奎特", "Richard Gasquet", "6–4 7–6(1) 6–2"],
      ["诺瓦克·德约科维奇", "Novak Djokovic", "6–2 3–6 6–4 6–1", "us-open-2013"],
    ].map(([name,nameEn,score,recap]) => ({name,nameEn,score,recap,walkover:!score}))
  },
  "2017-us": {
    source: ["国际网联 · 美网签表", "https://www.itftennis.com/en/tournament/us-open/usa/2017/m-sl-usa-01a-2017/draws-and-results/"],
    matches: [
      ["杜尚·拉约维奇", "Dusan Lajovic", "7–6(6) 6–2 6–2"],
      ["丹尼尔太郎", "Taro Daniel", "4–6 6–3 6–2 6–2"],
      ["莱昂纳多·梅耶尔", "Leonardo Mayer", "6–7(3) 6–3 6–1 6–4"],
      ["亚历山德尔·多尔戈波洛夫", "Alexandr Dolgopolov", "6–2 6–4 6–1"],
      ["安德烈·卢布廖夫", "Andrey Rublev", "6–1 6–2 6–2"],
      ["胡安·马丁·德尔波特罗", "Juan Martin Del Potro", "4–6 6–0 6–3 6–2"],
      ["凯文·安德森", "Kevin Anderson", "6–3 6–3 6–4", "us-open-2017"],
    ].map(([name,nameEn,score,recap]) => ({name,nameEn,score,recap,walkover:!score}))
  },
  "2019-us": {
    source: ["国际网联 · 美网签表", "https://www.itftennis.com/en/tournament/us-open/usa/2019/m-sl-usa-01a-2019/draws-and-results/"],
    matches: [
      ["约翰·米尔曼", "John Millman", "6–3 6–2 6–2"],
      ["塔纳西·科基纳基斯", "Thanasi Kokkinakis", ""],
      ["郑泫", "Hyeon Chung", "6–3 6–4 6–2"],
      ["马林·西里奇", "Marin Cilic", "6–3 3–6 6–1 6–2"],
      ["迭戈·施瓦茨曼", "Diego Schwartzman", "6–4 7–5 6–2"],
      ["马泰奥·贝雷蒂尼", "Matteo Berrettini", "7–6(6) 6–4 6–1"],
      ["丹尼尔·梅德韦杰夫", "Daniil Medvedev", "7–5 6–3 5–7 4–6 6–4", "us-open-2019"],
    ].map(([name,nameEn,score,recap]) => ({name,nameEn,score,recap,walkover:!score}))
  },
};
