import { mountHistoryPilot } from '../../shared/history-pilot.js';
import { periods, filters, events, people, documents, guidedPaths, related } from './history.js';

mountHistoryPilot({
  name: '意大利', title: '从城邦到共和国', period: '约 1000–2002',
  description: '从威尼斯、佛罗伦萨与巴勒莫各有政权的时代，读到统一建国、法西斯独裁与抵抗，再看选民如何决定共和国的诞生。',
  image: 'assets/venice.webp', imageWidth: 1560, imageHeight: 953, alt: '卡纳莱托画中的威尼斯大运河，远处是里亚托桥',
  credit: '卡纳莱托 · 《威尼斯大运河，南望里亚托桥》 · 大都会艺术博物馆',
  imageSource: 'https://www.metmuseum.org/art/collection/search/438100',
  sectionArt: {
    timeline: {
      image: 'assets/teano.webp', alt: '后世画作中，加里波第与维托里奥·埃马努埃莱二世在泰阿诺会面',
      credit: '皮耶特罗·阿尔迪 · 泰阿诺会面 · 后世描绘 · 公有领域',
      source: 'https://commons.wikimedia.org/wiki/File:REALISM_MURAL_19TH.jpg',
      position: 'center 48%'
    },
    people: {
      image: 'assets/risorgimento.webp', alt: '1900 年刊载的加里波第、维托里奥·埃马努埃莱二世与加富尔合图',
      credit: '《La Mujer》· 1900 年 9 月 20 日 · 无已知版权限制',
      source: 'https://commons.wikimedia.org/wiki/File:Garibaldi,_Victor_Emmanuel_II,_Cavour.jpg',
      position: 'center 42%'
    },
    documents: {
      image: 'assets/signing.webp', alt: '恩里科·德尼科拉在众人见证下签署意大利共和国宪法',
      credit: '恩里科·德尼科拉签署共和国宪法 · 1947 年 · 公有领域',
      source: 'https://commons.wikimedia.org/wiki/File:President_Enrico_De_Nicola_sign_the_Italian_Constitution_1947.jpg',
      position: 'center 47%'
    }
  },
  highlights: ['peace-lodi', 'kingdom-of-italy', 'republic-referendum'],
  overviewComparison: {
    title: '对照统一进程',
    snapshots: [
      ['1847', 'vienna-settlement', '1847 年的地图记录了统一前的半岛。都灵、佛罗伦萨、罗马与那不勒斯是各自的政治中心，伦巴第和威尼西亚仍由奥地利统治。'],
      ['1861', 'kingdom-of-italy'],
      ['1866', 'venetia-1866'], ['1870–1871', 'rome-capital']
    ]
  },
  changeTitle: '制度如何改变',
  periods, filters, events, people, documents, guidedPaths, related
});
