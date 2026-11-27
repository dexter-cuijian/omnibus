// Columns are Australian Open, Roland-Garros, Wimbledon and US Open.
window.nadalData.majorHistory = {
  seasons: [
    [2024,"- 1R - -"], [2023,"2R - - -"], [2022,"W W SF-WO 4R"],
    [2021,"QF SF - -"], [2020,"QF W X -"], [2019,"F W SF W-WO"],
    [2018,"QF W SF SF"], [2017,"F W 4R W"], [2016,"1R 3R-WO - 4R"],
    [2015,"QF QF 2R 3R"], [2014,"F W 4R -"], [2013,"- W 1R W"],
    [2012,"F W 2R -"], [2011,"QF W F F"], [2010,"QF W W W"],
    [2009,"W 4R - SF"], [2008,"SF W W SF"], [2007,"QF W F 4R"],
    [2006,"- W F QF"], [2005,"4R W 2R 3R"], [2004,"3R - - 2R"],
    [2003,"- - 3R 2R"]
  ].map(([year,results]) => ({year,results:results.split(" ")})),
  tournaments: [
    {code:"ao",name:"澳网",wins:77,losses:16,source:"https://ausopen.com/articles/news/retiring-rafas-slice-ao-history-stands-tall"},
    {code:"pa",name:"法网",wins:112,losses:4,source:"https://www.rolandgarros.com/en-us/article/rafael-nadal-numbers-figures-14-roland-garros-records-clay-victories"},
    {code:"wi",name:"温网",wins:58,losses:12,source:"https://assets.wimbledon.com/archive/draws/pdfs/players/c4bc02f2-3251-4c21-a8af-dbace516cd74_MS.pdf"},
    {code:"us",name:"美网",wins:67,losses:12,source:"https://www.usopen.org/en_US/news/articles/2024-10-10/best_photos_of_rafael_nadal_through_the_years_at_the_us_open.html"}
  ],
  source:"https://www.atptour.com/-/media/files/media-guide/2026/2026-atp-media-guide-full.pdf"
};
