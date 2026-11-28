import { mountHistoryPilot } from '../../shared/history-pilot.js';
import { periods, filters, events, people, documents, guidedPaths, related } from './history.js';

mountHistoryPilot({
  name: '西班牙', title: '王冠与两岸', period: '8 世纪至今',
  description: '从科尔多瓦和格拉纳达读到卡斯蒂利亚与阿拉贡的联合。循着大西洋两岸的条约、诉讼和宪法，追踪王权、帝国与地方自治的变化。',
  image: 'assets/alhambra.webp', imageWidth: 1024, imageHeight: 765, alt: '格拉纳达阿尔罕布拉宫与远处的内华达山脉',
  credit: 'Photoglob Company · 格拉纳达阿尔罕布拉宫 · 美国国会图书馆',
  imageSource: 'https://www.loc.gov/pictures/item/2017660753/',
  sectionArt: {
    timeline: {
      image: 'assets/third-of-may.webp', alt: '戈雅画作中，马德里居民在灯下遭到枪决',
      credit: '弗朗西斯科·戈雅 · 《1808 年 5 月 3 日》 · 公有领域',
      source: 'https://commons.wikimedia.org/wiki/File:El_Tres_de_Mayo,_by_Francisco_de_Goya,_from_Prado_in_Google_Earth.jpg',
      position: 'center 52%'
    },
    people: {
      image: 'assets/charles-v.webp', alt: '提香绘制的骑马像，画中的卡洛斯一世身穿铠甲',
      credit: '提香 · 《米尔贝格战役中的查理五世》 · 公有领域',
      source: 'https://commons.wikimedia.org/wiki/File:Carlos_V_en_la_Batalla_de_M%C3%BChlberg_-_crop.jpg',
      position: 'center 29%'
    },
    documents: {
      image: 'assets/cadiz-constitution.webp', alt: '1812 年《加的斯宪法》印本封面',
      credit: '1812 年《加的斯宪法》 · 公有领域',
      source: 'https://commons.wikimedia.org/wiki/File:Portada_de_la_constituci%C3%B3n_de_c%C3%A1diz-1812.jpg',
      position: 'center 31%'
    }
  },
  highlights: ['crowns-1479', 'huexotzinco', 'constitution-1978'],
  changeTitle: '文件与当时的处境',
  periods, filters, events, people, documents, guidedPaths, related
});
