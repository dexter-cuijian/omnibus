import { mountHistoryPilot } from '../../shared/history-pilot.js';
import { periods, events, people, documents } from './history.js';

const assembly = 'https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise';
const elysee = 'https://www.elysee.fr/la-presidence';
const regime = '政体';
const law = '文献';

mountHistoryPilot({
  name: '法国', title: '王权之后',
  period: '843 至今',
  description: '从西法兰克到第五共和国，追踪王位如何传承、议会怎样取得权力，以及殖民地和长期被排除在选举之外的人如何争取权利。',
  sectionArt: {
    timeline: {
      image: 'assets/oath.webp', alt: '雅克-路易·大卫笔下齐聚网球场的国民议会议员',
      credit: '雅克-路易·大卫 · 网球场宣誓 · 公有领域',
      source: 'https://commons.wikimedia.org/wiki/File:Serment_du_Jeu_de_Paume_-_Jacques-Louis_David.jpg',
      position: 'center 42%'
    },
    people: {
      image: 'assets/napoleon.webp', alt: '拿破仑身穿军装，站在杜伊勒里宫的书房里',
      credit: '雅克-路易·大卫 · 拿破仑在杜伊勒里宫的书房 · 公有领域',
      source: 'https://www.nga.gov/artworks/46114-emperor-napoleon-his-study-tuileries',
      position: 'center 13%'
    },
    documents: {
      image: 'assets/rights.webp', alt: '让-雅克-弗朗索瓦·勒巴比耶绘制的《人权和公民权宣言》',
      credit: '让-雅克-弗朗索瓦·勒巴比耶 · 《人权和公民权宣言》 · CC0',
      source: 'https://commons.wikimedia.org/wiki/File:Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg',
      license: 'https://creativecommons.org/publicdomain/zero/1.0/',
      position: 'center 32%'
    },
  },
  image: 'assets/bastille.webp', imageHeight: 1002, alt: '让-皮埃尔·乌埃尔描绘的巴士底狱攻占场景',
  credit: '让-皮埃尔·乌埃尔 · 巴士底狱攻占图 · 公有领域',
  imageSource: 'https://commons.wikimedia.org/wiki/File:Prise_de_la_Bastille.jpg',
  filters: [regime,law,'海外','迫害与抵抗'],
  changeTitle: '这一刻，权力怎么变了',
  periods, people, documents,
  highlights: ['troyes', 'abolition-1848', 'presidential-reform-1962'],
  related: {
    verdun: ['德国 · 东法兰克的起点','../germany/timeline/#verdun'],
    eudes: ['继续阅读 · 查理三世与罗洛的安排','timeline/#rollo'],
    rollo: ['继续阅读 · 于格·卡佩成为国王','timeline/#capet'],
    troyes: ['王冠纪年 · 亨利五世与《特鲁瓦条约》','../chronicle/timeline/#/exhibit/event/troyes'],
    'bourbon-succession': ['继续阅读 · 《南特敕令》','timeline/#nantes'],
    nantes: ['继续阅读 · 《南特敕令》如何被撤销','timeline/#fontainebleau'],
    'estates-general': ['继续阅读 · 网球场宣誓','timeline/#tennis-court'],
    'tennis-court': ['继续阅读 · 攻占巴士底狱','timeline/#bastille'],
    bastille: ['继续阅读 · 《人权和公民权宣言》','timeline/#rights-of-man'],
    'rights-of-man': ['对读 · 《女权和女公民权宣言》','timeline/#rights-of-woman'],
    'rights-of-woman': ['继续阅读 · 1944 年女性获得投票与参选资格','timeline/#women-vote-1944'],
    constitution: ['继续阅读 · 1792 年国王被停职','timeline/#king-suspended'],
    'king-suspended': ['继续阅读 · 国民公会废除王权','timeline/#republic'],
    republic: ['继续阅读 · 共和元年宪法','timeline/#constitution-1793'],
    'constitution-1793': ['对读 · 共和三年宪法','timeline/#directory'],
    directory: ['继续阅读 · 雾月政变','timeline/#brumaire'],
    brumaire: ['继续阅读 · 共和八年宪法','timeline/#consulate'],
    consulate: ['继续阅读 · 第一帝国建立','timeline/#empire'],
    abolition: ['继续阅读 · 1802 年殖民地奴隶制法令','timeline/#slavery-1802'],
    'slavery-1802': ['继续阅读 · 海地宣布独立','timeline/#haiti-independence'],
    'haiti-independence': ['继续阅读 · 1848 年法国殖民地废奴法令','timeline/#abolition-1848'],
    'abolition-1848': ['回看 · 1794 年第一次废奴','timeline/#abolition'],
    empire: ['继续阅读 · 路易十八颁布《1814 年宪章》','timeline/#charter-1814'],
    'charter-1814': ['继续阅读 · 拿破仑第二次退位','timeline/#abdication'],
    abdication: ['继续阅读 · 路易十八返回巴黎','timeline/#restoration-1815'],
    'suffrage-1848': ['继续阅读 · 第二共和国宪法','timeline/#second-republic'],
    'second-republic': ['继续阅读 · 路易-拿破仑建立第二帝国','timeline/#second-empire'],
    'third-republic': ['德国 · 德意志帝国建立','../germany/timeline/#kaiserreich-1871'],
    wallon: ['回看 · 第三共和国宣告成立','timeline/#third-republic'],
    'free-france': ['同年法国本土 · 议会授予贝当政府制宪全权','timeline/#vichy'],
    vichy: ['继续阅读 · 巴黎冬季自行车馆大搜捕','timeline/#vel-dhiv'],
    'vel-dhiv': ['继续阅读 · 1944 年恢复本土共和法统','timeline/#liberation'],
    'women-vote-1944': ['继续阅读 · 1945 年首次投票','timeline/#women-vote-1945'],
    liberation: ['继续阅读 · 第四共和国宪法','timeline/#fourth-republic'],
    schuman: ['德国 · 从宣言到欧洲煤钢共同体','../germany/timeline/#ecsc'],
    'investiture-1958': ['继续阅读 · 第五共和国宪法颁布','timeline/#fifth-republic'],
    'fifth-republic': ['继续阅读 · 1962 年总统直选公投','timeline/#presidential-reform-1962'],
    algeria: ['继续阅读 · 阿尔及利亚自决公投与独立','timeline/#algeria-independence'],
    'elysee-treaty': ['德国 · 联邦德国与法德合作','../germany/timeline/#elysee-treaty'],
    'veil-law': ['继续阅读 · 2024 年宪法修正','timeline/#constitutional-amendment-2024'],
    maastricht: ['继续阅读 · 欧元现金投入使用','timeline/#euro'],
    euro: ['德国 · 从德国马克到欧元','../germany/timeline/#euro'],
    'constitutional-amendment-2024': ['回看 · 1975 年《韦伊法》','timeline/#veil-law']
  },
  events: [
    ...events,
    {
      id:'tennis-court', date:'1789-06-20', title:'网球场宣誓', tags:[regime], place:'凡尔赛',
      summary:'国民议会代表在网球场宣誓，在法国制定宪法之前不会解散。议会由此把制定宪法确立为共同目标。',
      states:[['此前','国民议会成立','部分三级会议代表于 6 月 17 日宣告成立国民议会。'],['此后','共同制宪承诺','代表誓言在宪法制定前不解散。']],
      sources:[['法国国民议会','网球场宣誓','https://www2.assemblee-nationale.fr/14/evenements/2016/33emes-journees-europeennes-du-patrimoine/les-actes-fondateurs-de-la-democratie/le-serment-du-jeu-de-paume']]
    },
    {
      id:'bastille', date:'1789-07-14', title:'攻占巴士底狱', tags:[regime], place:'巴黎',
      summary:'巴黎民众攻占巴士底狱。这一行动发生在国民议会已成立、制宪进程刚展开的时候。',
      states:[['此前','制宪进程启动','议会在凡尔赛展开制宪工作。'],['此后','巴黎民众介入','城市中的集体行动改变革命的进程。']],
      sources:[['法国国民议会','国民制宪议会',assembly+'/assemblee-nationale-constituante']]
    },
    {
      id:'constitution', date:'1791-09-03', title:'第一部成文宪法', tags:[regime,law], place:'巴黎',
      summary:'宪法建立君主立宪体制，规定立法机构与国王的权限。9 月 3 日是文本日期，国王随后接受宪法。',
      states:[['此前','制宪议会','议会重组旧制度并起草宪法。'],['此后','君主立宪','国王的权力受到成文宪法约束。']],
      sources:[['法国总统府','1791 年宪法文本',elysee+'/la-constitution-du-3-septembre-1791'],['法国国民议会','第一部成文宪法的形成',assembly+'/la-premiere-constitution-ecrite-francaise']]
    },
    {
      id:'republic', date:'1792-09-21', title:'国民公会废除王权', tags:[regime,law], place:'巴黎',
      summary:'国民公会在开会首日废除王权。次日起的文书纪年与废除王权的表决日期可以分别记录。',
      states:[['此前','君主立宪','国王已于八月被停职。'],['此后','共和国','国民公会终结君主制度。']],
      sources:[['法国国民议会','国民公会及王权终结',assembly+'/la-convention-nationale-et-la-fin-de-la-royaute']]
    },
    {
      id:'abolition', date:'1794-02-04', title:'国民公会通过废奴法令', tags:[law,'海外'], place:'巴黎 · 法国殖民地',
      summary:'国民公会通过废除殖民地奴隶制的法令。圣多明各的法国代表此前已在当地宣布解放。其他殖民地的执行各有经过，例如当时被英国控制的马提尼克未实施法令。',
      states:[['圣多明各','殖民地先行宣布解放','奴隶起义与当地政治形势推动代表在 1793 年宣布解放。'],['巴黎','国民公会将废奴扩展到殖民地','1794 年法令还规定，殖民地居民享有法国公民权利。']],
      sources:[['法国国民议会','1794 年第一次废奴','https://www2.assemblee-nationale.fr/14/evenements/2016/abolition-de-l-esclavage-1794-et-1848/1794-la-premiere-abolition']]
    },
    {
      id:'consulate', date:'1799-12-13', title:'共和八年宪法', tags:[regime,law], place:'巴黎',
      summary:'雾月政变以后，共和八年宪法确立执政府。政变和成文宪法是先后发生的两个节点。',
      states:[['此前','督政府','督政府因雾月政变结束。'],['此后','执政府','拿破仑·波拿巴出任第一执政。']],
      sources:[['法国总统府','共和八年宪法文本',elysee+'/la-constitution-du-22-frimaire-an-viii-13-decembre-1799']]
    },
    {
      id:'empire', date:'1804-05-18', title:'建立法兰西第一帝国', tags:[regime,law], place:'巴黎',
      summary:'元老院决议将政府交给一位皇帝，并规定皇位世袭。这是制度变动的节点，十二月的加冕另有日期。',
      states:[['此前','执政府','拿破仑担任第一执政。'],['此后','第一帝国','拿破仑成为法国人的皇帝。']],
      sources:[['法国参议院','帝国时代的参议院','https://www.senat.fr/connaitre-le-senat/lhistoire-du-senat/dossiers-dhistoire/sous-le-senat-de-lempire/sous-le-senat-de-lempire.html']]
    },
    {
      id:'abdication', date:'1815-06-22', title:'拿破仑第二次退位', tags:[regime], place:'巴黎',
      summary:'滑铁卢战败后，拿破仑在巴黎第二次退位。随后法国迎来第二次波旁复辟，退位和复辟在时间线上各有位置。',
      states:[['此前','百日王朝','拿破仑从厄尔巴岛返回后重新掌权。'],['此后','政权过渡','退位后的过渡通向第二次波旁复辟。']],
      sources:[['拿破仑基金会','1815 年百日王朝时间线','https://www.napoleon.org/histoire-des-2-empires/chronologies/fevrier-juillet-pendant-les-cent-jours/']]
    }
  ]
});
