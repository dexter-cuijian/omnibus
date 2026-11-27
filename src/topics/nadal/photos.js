window.nadalData.photos = [
  ["paris-2006","2006-06-11","法网","纳达尔捧起火枪手杯","击败费德勒后，纳达尔捧起个人第二座法网男单奖杯。","Sylvain Weber","by-sa/2.0","Rafael Nadal at the 2006 French Open.jpg","2006-pa"],
  ["paris-2006-closeup","2006-06-11","法网","颁奖后的火枪手杯特写","拿下个人第二座法网男单冠军后，纳达尔抱着火枪手杯。","Sylvain Weber","by-sa/2.0","Nadal autographié.jpg","2006-pa"],
  ["madrid-2017","2017-05-14","巡回赛","马德里颁奖仪式","纳达尔在决赛击败多米尼克·蒂姆，拿下第五座马德里单打冠军。画面摄于赛后颁奖仪式。","Diario de Madrid","by/4.0","Entrega de premios del Mutua Madrid Open 2017 01.jpg","2017-md"],
  ["toronto-2008","2008","巡回赛","纳达尔与罗杰斯杯","2008 年，纳达尔在多伦多夺得加拿大公开赛男单冠军。画面中他手捧罗杰斯杯。","ataelw","by/2.0","Rafael Nadal holding the 2008 Rogers Cup trophy2.jpg","2008-ca08"],
  ["tokyo-2010-win","2010-10-10","巡回赛","东京赛场上的欢呼","2010 年日本公开赛决赛日，纳达尔在有明网球场举起双臂。他在该届决赛击败加埃尔·孟菲尔斯。","Christopher Johnson","by-sa/2.0","Rafael Nadal brazos en alto - 9919 2 Japan Open Tennis Tokio 2010.jpg","2010-tk"],
  ["rio-2016","2016-08-12","奥运会","并肩走向金牌领奖台","纳达尔和马克·洛佩斯在里约奥运会赢得男双金牌。画面中两人正走向领奖台。","Rwjabour","by-sa/4.0","Premiação Ouro duplas masculinas - Rio 2016.jpg",null],
  ["paris-2006-final","2006-06-11","法网","法网决赛的接发球","2006 年法网决赛，纳达尔准备接费德勒的发球。他最终用四盘拿下个人第二座火枪手杯。","Sylvain Weber","by-sa/2.0","Rafael Nadal and Roger Federer at the 2006 French Open.jpg","2006-pa"],
  ["wimbledon-2008-final","2008-07-06","温网","费德勒发球争取第三盘","2008 年温网决赛第三盘，费德勒迎来发球胜盘局。纳达尔最终以 9 比 7 拿下第五盘，首夺温网冠军。","David Underdown","by-sa/3.0","Wimbledon Men's final 2008, Federer serves for 3rd set.jpg","2008-wi"],
  ["wimbledon-2008-royal","2008-07-06","温网","夺冠后走向皇家包厢","击败费德勒后，纳达尔走过转播席屋顶，接受西班牙阿斯图里亚斯亲王和王妃祝贺。","David Underdown","by-sa/3.0","Nadal-Royal Box.jpg","2008-wi"],
  ["us-open-2010-trophy","2010-09-13","美网","美网决赛后的颁奖现场","2010 年美网男单决赛后，亚瑟·阿什球场举行颁奖。纳达尔击败德约科维奇，夺得个人首座美网男单冠军。","JC","by-sa/2.0","US Open final trophy presentation (4989776851).jpg","2010-us"],
  ["tokyo-2010-trophy","2010-10-10","巡回赛","捧起东京公开赛冠军奖杯","纳达尔在日本公开赛男单决赛击败孟菲尔斯。画面摄于赛后，他手捧冠军奖杯。","Christopher Johnson","by-sa/2.0","Rafael Nadal con la copa - 0010 Japan Open Tennis Tokio 2010.jpg","2010-tk"],
  ["madrid-2017-podium","2017-05-14","巡回赛","马德里市长为纳达尔颁奖","马德里市长曼努埃拉·卡梅纳把冠军奖杯交给纳达尔，决赛对手蒂姆站在一旁。","Diario de Madrid","by/4.0","Entrega de premios del Mutua Madrid Open 2017 02.jpg","2017-md"]
].map(([id,date,group,title,caption,credit,license,file,titleId]) => ({
  id,date,group,title,caption,credit,titleId,
  image:"assets/champions/" + id + ".jpg",
  thumbnail:"assets/thumbnails/" + id + ".webp",
  source:"https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file.replaceAll(" ","_")),
  licenseName:"CC " + license.replace("/"," ").toUpperCase(),
  licenseUrl:"https://creativecommons.org/licenses/" + license + "/"
}));

const localPhotoPreview = location.protocol === "file:" || ["localhost","127.0.0.1","[::1]"].includes(location.hostname);
if (localPhotoPreview && document.getElementById("photo-wall")) {
  const officialPhotos = [
    ["paris-2014-trophy","2014-06-09","铁塔下的第九座法网奖杯","纳达尔在决赛击败德约科维奇，随后带着火枪手杯在埃菲尔铁塔前留影。","Christophe Saidi / FFT","gallery-12-years-of-rafa-nadal-rg-wins?photo=3","2014-pa"],
    ["paris-2019-trophy","2019-06-09","第十二冠后的拇指","决赛击败多米尼克·蒂姆后，纳达尔捧着火枪手杯，向看台竖起拇指。","Corinne Dubreuil / FFT","gallery-12-years-of-rafa-nadal-rg-wins","2019-pa"],
    ["paris-2022-trophy","2022-06-05","更衣室里的第十四冠","击败卡斯珀·鲁德后，纳达尔和第十四座法网单打奖杯在更衣室里合影。","Nicolas Gouhier / FFT","champions-of-roland-garros-2022","2022-pa"]
  ].map(([id,date,title,caption,credit,source,titleId]) => ({
    id,date,group:"法网",title,caption,credit,titleId,
    image:"assets/local-preview/" + id + ".jpg",
    source:"https://www.rolandgarros.com/en-us/photo-gallery/" + source,
    publisher:"法网官方",rights:"© FFT · 本地预览"
  }));

  window.nadalData.photosReady = Promise.all(officialPhotos.map(async photo => {
    const image = new Image();
    image.src = photo.image;
    try {
      await image.decode();
      return photo;
    } catch {
      return null;
    }
  })).then(photos => {
    window.nadalData.photos.splice(2,0,...photos.filter(Boolean));
  });
}

// Only link images documented as the selected match or its trophy ceremony.
window.nadalData.matchPhotos = {
  "rg-2006":window.nadalData.photos.find(photo => photo.id === "paris-2006-final"),
  "wimbledon-2008":window.nadalData.photos.find(photo => photo.id === "wimbledon-2008-final"),
  "us-open-2010":window.nadalData.photos.find(photo => photo.id === "us-open-2010-trophy"),
  "ao-2017":{
    image:"assets/page-art/ao-2017-final.webp",
    title:"2017 年澳网男单决赛，费德勒对纳达尔",
    caption:"罗德·拉沃尔球场内的决赛现场，摄于 2017 年 1 月 29 日。",
    source:"https://commons.wikimedia.org/wiki/File:Australian_Open_2017_Final_-_Roger_Federer_vs_Rafa_Nadel_%2832604614845%29.jpg",
    credit:"Phil Whitehouse",
    licenseName:"CC BY 2.0",
    licenseUrl:"https://creativecommons.org/licenses/by/2.0/"
  }
};
