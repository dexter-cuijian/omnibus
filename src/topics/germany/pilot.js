import { mountHistoryPilot } from '../../shared/history-pilot.js';
import { periods, events, people, documents } from './history.js';

const federalArchive = 'https://www.bundesarchiv.de/themen-entdecken/online-entdecken';
const west = '西德';
const east = '东德';
const berlin = '柏林';

mountHistoryPilot({
  name: '德国', title: '边界两侧',
  period: '843 至今',
  description: '从诸侯如何选举皇帝，到共和国如何扩大选举权。战后沿西德、东德和柏林的三条线索，读懂边境开放与国家统一相隔近一年的原因。',
  sectionArt: {
    timeline: {
      image: 'assets/wall.webp', alt: '人们隔着柏林墙的缺口交谈',
      credit: 'Sharon Emerson · 柏林墙 · 1989 年 11 月 26 日 · CC BY-SA 3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Berlin_fallofwall_emerson.jpg',
      license: 'https://creativecommons.org/licenses/by-sa/3.0/',
      position: 'center 49%'
    },
    people: {
      image: 'assets/adenauer.webp', alt: '1951 年拍摄的康拉德·阿登纳肖像',
      credit: 'Bundesarchiv, B 145 Bild-P000670 / CC BY-SA 3.0 DE',
      source: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_B_145_Bild-P000670,_Konrad_Adenauer.jpg',
      license: 'https://creativecommons.org/licenses/by-sa/3.0/de/',
      position: 'center 22%'
    },
    documents: {
      image: 'assets/basic-law.webp', alt: '《德意志联邦共和国基本法》印本',
      credit: 'Almanaque Lusofonista · 《德国基本法》袖珍本 · 2018 年摄 · 公有领域',
      source: 'https://commons.wikimedia.org/wiki/File:Grundgesetz_f%C3%BCr_die_Bundesrepublik_Deutschland_(the_German_constitution).JPG',
      position: 'center 23%'
    },
  },
  image: 'assets/checkpoint.webp', imageHeight: 853, alt: '1989 年柏林查理检查站附近的街景',
  credit: 'Frits Wiarda · 查理检查站 · 1989 年 11 月 18 日 · CC BY-SA 3.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:891119b_berlin_checkpoint_charlie_grenzuebergang.jpg',
  imageLicense: 'https://creativecommons.org/licenses/by-sa/3.0/',
  filters: ['制度','文献',west,east,berlin],
  changeTitle: '理解这一变化',
  periods, people, documents,
  highlights: ['imperial-constitution', 'weimar-election', 'leipzig-1989'],
  related: {
    verdun: ['法国 · 西法兰克的形成','../france/timeline/#verdun'],
    reformation: ['接着读 · 《奥格斯堡宗教和约》','timeline/#augsburg'],
    augsburg: ['接着读 · 威斯特伐利亚和约','timeline/#westphalia'],
    'frankfurt-constitution': ['对照 · 1871 年帝国宪法','timeline/#imperial-constitution'],
    'kaiserreich-1871': ['法国 · 第二帝国终结','../france/timeline/#third-republic'],
    'imperial-constitution': ['对照 · 魏玛时期的全国选举','timeline/#weimar-election'],
    'weimar-election': ['接着读 · 1919 年魏玛宪法','timeline/#weimar-constitution'],
    'weimar-constitution': ['接着读 · 1933 年紧急法令','timeline/#reichstag-fire-decree'],
    'nazi-appointment': ['接着读 · 1933 年紧急法令','timeline/#reichstag-fire-decree'],
    'reichstag-fire-decree': ['接着读 · 《授权法》','timeline/#enabling-act'],
    'enabling-act': ['接着读 · 纳粹种族立法','timeline/#nuremberg-laws'],
    'nuremberg-laws': ['接着读 · 1938 年十一月反犹大暴行','timeline/#pogrom'],
    'occupied-berlin': ['接着读 · 柏林封锁与空运','timeline/#airlift'],
    airlift: ['接着读 · 柏林封锁解除','timeline/#blockade-end'],
    'basic-law': ['对照 · 民主德国成立','timeline/#gdr'],
    ecsc: ['法国 · 舒曼提出煤钢共同管理','../france/timeline/#schuman'],
    'paris-agreements': ['对照 · 四国保留权利在 1991 年终止','timeline/#two-plus-four-in-force'],
    'elysee-treaty': ['法国 · 戴高乐与法德合作','../france/timeline/#elysee-treaty'],
    wall: ['接着读 · 彼得·费希特的经历','timeline/#peter-fechter'],
    'berlin-transit': ['接着读 · 两德签署《基础条约》','timeline/#basic-treaty'],
    'new-forum': ['接着读 · 莱比锡星期一示威','timeline/#leipzig-1989'],
    'leipzig-1989': ['接着读 · 柏林边境开放','timeline/#border-opens'],
    'border-opens': ['接着读 · 东德自由选举','timeline/#gdr-election'],
    'gdr-election': ['接着读 · 东德最后一届政府组建','timeline/#gdr-government-1990'],
    'gdr-government-1990': ['接着读 · 货币联盟条约签署','timeline/#currency-treaty-1990'],
    'currency-treaty-1990': ['接着读 · 货币联盟生效','timeline/#currency-union-1990'],
    'currency-union-1990': ['接着读 · 东德人民议院表决','timeline/#gdr-accession-vote'],
    'gdr-accession-vote': ['接着读 · 两德签署《统一条约》','timeline/#unification-treaty'],
    'unification-treaty': ['接着读 · 「二加四条约」的对外安排','timeline/#two-plus-four'],
    'two-plus-four': ['接着读 · 德国正式统一','timeline/#unity'],
    unity: ['接着读 · 「二加四条约」生效','timeline/#two-plus-four-in-force'],
    'two-plus-four-in-force': ['接着读 · 议会和政府迁址决定','timeline/#berlin-seat'],
    euro: ['法国 · 从法郎到欧元','../france/timeline/#euro']
  },
  events: [
    ...events,
    {
      id:'occupied-berlin', date:'1945-09-01', title:'占领下的柏林', tags:[berlin], place:'柏林',
      summary:'9 月 1 日的地图记录了柏林的占领分区。柏林被苏联占领区环绕，城市本身由四国分区占领。',
      states:[['西部占领区','美、英、法三国占领','三国各自管理德国境内的占领区。'],['苏联占领区','苏联占领','柏林被苏联占领区环绕，城市另有分区。'],[berlin,'城市由四国分区占领','美、英、法、苏各管理一个分区。']],
      sources:[['GHDI · 德国历史研究所','1945 年 9 月 1 日柏林地图','https://germanhistorydocs.org/en/occupation-and-the-emergence-of-two-states-1945-1961/berlin-september-1-1945']]
    },
    {
      id:'airlift', date:'1948-06-24', title:'柏林封锁与空运', tags:[berlin], place:'柏林',
      summary:'苏联封锁了通往西方盟军控制的柏林西部地区的铁路、公路和水路。西方盟国随后改用空运补给。封锁解除与空运结束需要分别记录。',
      states:[['西部占领区','供应起点','西方盟军组织补给。'],['苏联占领区','陆路受阻','苏联方封锁铁路、公路和水路。'],[berlin,'依靠空运补给','西部地区的供应改走空中走廊。']],
      sources:[['柏林参议院','占领、分裂与封锁','https://www.berlin.de/rbmskzl/politik/senat/buergermeistergalerie/artikel.4559.php'],['美国国务院历史办公室','柏林空运','https://history.state.gov/milestones/1945-1952/berlin-airlift']]
    },
    {
      id:'basic-law', date:'1949-05-23', title:'联邦德国《基本法》公布', tags:['制度','文献',west,berlin], place:'波恩',
      summary:'议会委员会于 1949 年 5 月 23 日签署并公布《基本法》，确立了德意志联邦共和国的宪制基础。《基本法》把基本权利放在开篇，第三条写入男女平等。',
      states:[[west,'德意志联邦共和国','《基本法》规定人的尊严不可侵犯。伊丽莎白·塞尔贝特推动将男女平等写入条文。'],['苏联占领区','仍在占领阶段','德意志民主共和国于同年十月成立。'],[berlin,'四国占领安排','柏林地位继续受四国占领安排约束。']],
      sources:[['德国联邦法律门户','《基本法》现行文本，第 1 至 3 条规定基本权利','https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html'],['GHDI · 德国历史研究所','基本法签署档案','https://germanhistorydocs.org/en/occupation-and-the-emergence-of-two-states-1945-1961/signing-of-the-basic-law-grundgesetz-in-the-pedagogical-academy-in-bonn-may-23-1949.pdf'],['德国历史之家','塞尔贝特与《基本法》第 3 条','https://www.hdg.de/presse/pressemitteilung-2024-02-21-frauensache-wie-die-gleichberechtigung-ins-grundgesetz-kam']]
    },
    {
      id:'gdr', date:'1949-10-07', title:'德意志民主共和国成立', tags:[east], place:'柏林',
      summary:'德国人民委员会转为临时人民议院，两德并存的格局由此形成。',
      states:[[west,'德意志联邦共和国','以波恩为政府所在地。'],[east,'德意志民主共和国','临时人民议院开始运作。'],[berlin,'分区仍然存在','城市分区与国家边界需分别呈现。']],
      sources:[['GHDI · 德国历史研究所','民主德国成立档案','https://germanhistorydocs.org/en/occupation-and-the-emergence-of-two-states-1945-1961/the-founding-of-the-german-democratic-republic-october-7-1949.pdf']]
    },
    {
      id:'wall', date:'1961-08-13', title:'柏林开始封锁边界', tags:[east,berlin], place:'柏林',
      summary:'东德当局切断东西柏林之间的多处通道，并开始设置障碍。后来形成的柏林墙是在这些措施之后逐步建设的。',
      states:[[west,'联邦德国','西柏林仍有单独的地位。'],[east,'民主德国当局','组织封闭柏林边界。'],[berlin,'跨区通行受限','界线逐步变成实体隔离设施。']],
      sources:[['德国联邦档案馆','柏林墙建设档案',federalArchive+'/dokumente-zur-zeitgeschichte/bau-der-berliner-mauer/']]
    },
    {
      id:'border-opens', date:'1989-11-09', title:'柏林边境开放', tags:[east,berlin], place:'柏林',
      summary:'京特·沙博夫斯基在记者会上宣布新的旅行规定，民众随即聚集到柏林各口岸。博恩霍尔默街口岸率先放行，查理检查站附近的口岸在午夜打开大门。',
      states:[[west,'波恩收到边境开放消息','联邦议院当晚一度中断会议。'],[east,'和平革命继续','新通行安排开启边境，两德在此后仍并存近一年。'],[berlin,'口岸陆续开放','博恩霍尔默街开放在先，腓特烈街和齐默街一带的口岸随后开放。']],
      sources:[['德国联邦政府','1989 年 11 月 9 日纪事','https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/die-mauer-ist-offen--403858'],['柏林墙基金会','查理检查站附近边境口岸的开放档案','https://www.stiftung-berliner-mauer.de/de/checkpoint-charlie/besuch/programm/goodbye-checkpoint-charlie-0']]
    },
    {
      id:'two-plus-four', date:'1990-09-12', title:'签署「二加四条约」', tags:['文献',west,east,berlin], place:'莫斯科',
      summary:'联邦德国、民主德国与美、英、法、苏签订条约，约定统一德国的疆域、边界及主权安排。两德于 10 月 3 日统一，条约在次年 3 月 15 日生效。',
      states:[[west,'联邦德国','作为德国一方的两个签署国之一参与谈判。'],[east,'民主德国','与联邦德国共同参与对外安排，国内统一事项另由《统一条约》处理。'],[berlin,'四国权利将终止','条约第 7 条规定，四国对柏林和德国整体的权利与责任终止。']],
      sources:[['德国外交部','条约原件、公报与批准状态','https://www.auswaertiges-amt.de/de/aussenpolitik/regelbasierte-internationale-ordnung/voelkerrecht-internationales-recht/240218-240218'],['德国联邦档案馆','1990 年 9 月的统一进程',federalArchive+'/storys/der-weg-zur-deutschen-einheit/september-1990/']]
    },
    {
      id:'unity', date:'1990-10-03', title:'德国正式统一', tags:['制度','文献',west,east,berlin], place:'德国',
      summary:'按《统一条约》，民主德国于 10 月 3 日加入联邦德国。五个州成为联邦德国的州，柏林各区组成统一的柏林州。四国从统一当日起暂停行使对柏林和德国整体的权利与责任。',
      states:[[west,'联邦宪制延续','《基本法》的适用范围扩大。'],[east,'五个州加入联邦德国','民主德国作为独立国家终结。'],[berlin,'统一的柏林州','东西柏林各区组成一个州。']],
      sources:[['德国联邦法律门户','《统一条约》第 1 至 3 条','https://www.gesetze-im-internet.de/einigvtr/BJNR208890990.html'],['德国外交部','四国暂停行使权利与责任的联合声明','https://www.auswaertiges-amt.de/resource/blob/243468/4bffed30ebad7b53000579f5aa3dccc6/statusliste-de-data.pdf']]
    }
  ]
});
