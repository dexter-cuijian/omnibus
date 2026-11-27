const macondoNetflix = 'https://www.netflix.com/title/81087583';
const macondoPress = 'https://about.netflix.com/en/news/one-hundred-years-of-solitude-concludes-this-august';
const macondoBook = 'https://cdn.penguin.co.uk/dam-assets/books/9780241968581/9780241968581-sample.pdf';
const macondoPhotos = 'https://www.noticiascaracol.com/entretenimiento/fotos-asi-se-ven-los-personajes-de-cien-anos-de-soledad-en-la-serie-de-netflix-pr30';
const macondoPublisher = 'https://www.penguinrandomhouse.com/books/196323/cien-anos-de-soledad-50-aniversario--one-hundred-years-of-solitude-by-gabriel-garcia-marquez/';
const macondoAdaptation = 'https://www.netflix.com/tudum/articles/one-hundred-years-of-solitude-release-date-news-cast-trailer';
const macondoHistory = 'https://babel.banrepcultural.org/digital/collection/r_rendon/id/429/';
const macondoGaboGuide = 'https://centrogabo.org/tags/guia-de-visionado-de-la-serie-cien-anos-de-soledad';
const macondoNovelChapter = chapter => 'https://people.duke.edu/~garci/garcitextos/bilingues/GARCIA-MARQUEZ-G/CIEN-ANOS-SOLEDAD/CAP' + chapter + '.HTM';

const macondoCharacters = [
  ['patriarch','何塞·阿尔卡蒂奥·布恩迪亚','José Arcadio Buendía',1,'马孔多创立者','与表亲乌尔苏拉成婚并建立马孔多。对炼金术和吉卜赛人带来的发明着迷。','精神失常后被拴在院中栗树下，最终在那里度过余生。','Marco González／Diego Vásquez'],
  ['ursula','乌尔苏拉·伊瓜兰','Úrsula Iguarán',1,'布恩迪亚家族的主母','与丈夫建立马孔多。经营家庭生计，在子孙反复陷入冲突时维持这个家。','晚年失明，依靠对房屋和家人的熟悉生活，在高龄时去世。','Susana Morales／Marleyda Soto'],
  ['melquiades','梅尔基亚德斯','Melquíades',1,'吉卜赛人、手稿作者','把磁铁、炼金术等带到马孔多，与创镇者成为朋友，留下羊皮卷。','去世后仍以幽灵形象出现在房间里。他留下的羊皮卷记录了家族的一生。','Moreno Borja'],
  ['jose-son','何塞·阿尔卡蒂奥','José Arcadio',2,'创镇者长子','与皮拉尔育有阿尔卡蒂奥。年轻时离开马孔多，回来后与丽贝卡结婚。','在家中中枪身亡，原著未揭明凶手。','Edgar Vittorino'],
  ['pilar','皮拉尔·特尔内拉','Pilar Ternera',2,'占卜者、两支血脉的母亲','她分别与兄弟何塞·阿尔卡蒂奥和奥雷里亚诺上校生下阿尔卡蒂奥与奥雷里亚诺·何塞。','年迈去世，按遗愿坐在藤椅中下葬。','Viña Machado'],
  ['rebeca','丽贝卡','Rebeca',2,'布恩迪亚家的养女','幼年被布恩迪亚家收养，有吃土的习惯。她和皮埃特罗订婚，引起养妹阿玛兰妲的嫉妒。她后来转而嫁给归来的何塞·阿尔卡蒂奥，两姐妹的嫌隙并未就此消散。','丈夫死后长期闭门生活，最终在与世隔绝中去世。','Laura Grueso'],
  ['colonel','奥雷里亚诺·布恩迪亚','Aureliano Buendía',2,'上校 · 创镇者次子','原是银匠，后来成为自由派军事领袖。他与蕾梅黛丝·莫斯科特结婚，与皮拉尔另有一子。','战争结束后回家反复制作小金鱼，最终在马孔多去世。','Claudio Cataño'],
  ['remedios-wife','蕾梅黛丝·莫斯科特','Remedios Moscote',2,'上校的妻子','地方行政官的女儿。她的婚姻将布恩迪亚家族和莫斯科特家族联系起来。','怀着一对双胞胎时突然去世，两个孩子都未能出生。'],
  ['amaranta','阿玛兰妲','Amaranta',2,'创镇者之女','爱上皮埃特罗后，她极力阻挠他与丽贝卡的婚事；皮埃特罗转而求婚时，她却拒绝了他，后来也拒绝了格里内尔多。','她终身未婚，临终前为自己织好寿衣。小说写她晚年仍然反复想起丽贝卡，姐妹间的旧怨始终没有消解。','Loren Sofía Paz'],
  ['pietro','皮埃特罗·克雷斯皮','Pietro Crespi',0,'意大利音乐家与商人','为布恩迪亚家安装自动钢琴，教两姐妹跳舞。与丽贝卡订婚，婚事告吹后渐渐亲近阿玛兰妲，并向她求婚。','阿玛兰妲拒绝求婚后，他自杀身亡。乌尔苏拉坚持为他举行葬礼。','Ruggero Pasquarelli'],
  ['gerineldo','格里内尔多·马尔克斯','Gerineldo Márquez',0,'自由派上校','奥雷里亚诺上校的好友与战友，跟随他参加内战。战事再紧，他也常去看阿玛兰妲；他的求婚最终被拒。','战后身患瘫痪，长期等待军人抚恤。小说写他的送葬队伍在大雨中经过布恩迪亚家的门前。','Edwin Zamorano（青年）／Enrique Poveda（成年）'],
  ['arcadio','阿尔卡蒂奥','Arcadio',3,'何塞·阿尔卡蒂奥与皮拉尔之子','由布恩迪亚家抚养。内战中暂管马孔多，并与圣索菲娅有三个孩子。','保守派夺回马孔多后，他被枪决。'],
  ['sofia','圣索菲娅·德拉彼达','Santa Sofía de la Piedad',3,'阿尔卡蒂奥的伴侣','生下美人儿蕾梅黛丝和双胞胎。多年亲手维持布恩迪亚家的日常生活。','年老后离开布恩迪亚家，从此没有再回来。'],
  ['aureliano-jose','奥雷里亚诺·何塞','Aureliano José',3,'上校与皮拉尔之子','由姑母阿玛兰妲照料，后来加入战争，又返回马孔多。','返回马孔多后，被保守派军官开枪打死。'],
  ['seventeen','十七个奥雷里亚诺','Los diecisiete Aurelianos',3,'上校在战争期间出生的儿子','上校与不同母亲生下的十七个儿子，名字都叫奥雷里亚诺。图中用一个节点合并呈现。','额头的灰十字成为辨认标记。他们先后遇害，最后幸存者多年后也被杀死。'],
  ['remedios-beauty','美人儿蕾梅黛丝','Remedios la Bella',4,'阿尔卡蒂奥之女','双胞胎的姐姐。她与上校妻子蕾梅黛丝·莫斯科特分属不同代际。','与家人收床单时升上天空，从此消失。'],
  ['jose-twin','何塞·阿尔卡蒂奥第二','José Arcadio Segundo',4,'双胞胎之一 · 香蕉工人组织者','他先与佩特拉交往，双胞胎兄弟一度利用长相相似也去见她。这段交往过后，他与佩特拉分开。后来，他参与组织香蕉工人并亲历镇上的屠杀。','幸存后躲入梅尔基亚德斯的房间，努力让后辈记住屠杀。与双胞胎兄弟同日去世。'],
  ['aureliano-twin','奥雷里亚诺第二','Aureliano Segundo',4,'双胞胎之一 · 费尔南达的丈夫','佩特拉起初把他认成何塞·阿尔卡蒂奥第二，他顺势隐瞒身份。后来两人成为长期伴侣，靠抽奖和畜牧发家；他与费尔南达结婚后仍与佩特拉相伴。','经历多年暴雨与家道衰败，后来病逝，与双胞胎兄弟同日去世。'],
  ['fernanda','费尔南达·德尔卡皮奥','Fernanda del Carpio',4,'奥雷里亚诺第二的妻子','把严格的宗教和家族规矩带进布恩迪亚家，是梅梅、何塞·阿尔卡蒂奥及阿玛兰妲·乌尔苏拉的母亲。','晚年孤居，丈夫去世后独自守着空荡的房子，最终在家中去世。'],
  ['petra','佩特拉·科特斯','Petra Cotes',4,'经营抽奖的商人 · 奥雷里亚诺第二的伴侣','她先与何塞·阿尔卡蒂奥第二交往，起初分不清长相相同的双胞胎。前一段关系很快结束；后来她与奥雷里亚诺第二长期相伴，靠抽奖与畜牧积累财富。','在家道衰败时仍照料奥雷里亚诺第二，原著没有刻画她的死亡。'],
  ['meme','蕾娜塔·蕾梅黛丝','Renata Remedios',5,'梅梅 · 费尔南达的长女','爱上香蕉公司的技工毛里西奥·巴比伦。两人的孩子是奥雷里亚诺·巴比伦。','被母亲送进修道院，其后长期保持沉默，最终客死异乡。'],
  ['mauricio','毛里西奥·巴比伦','Mauricio Babilonia',5,'香蕉公司技工、梅梅的恋人','与梅梅相恋。黄色蝴蝶反复伴随他的出现。','私会梅梅时中枪，瘫痪后过着孤独的生活，最终去世。'],
  ['jose-young','何塞·阿尔卡蒂奥','José Arcadio',5,'费尔南达之子 · 曾留学罗马','被家人送往罗马，希望他成为教士。他后来返回马孔多。与创镇者及其长子同名。','发现家中藏金后，被闯入家中的少年们溺死。'],
  ['amaranta-ursula','阿玛兰妲·乌尔苏拉','Amaranta Úrsula',5,'费尔南达的幼女 · 梅梅的妹妹','与丈夫加斯东从欧洲回到马孔多，想重整祖宅。后来与奥雷里亚诺·巴比伦相恋。','生下两人的孩子后，因产后出血去世。'],
  ['gaston','加斯东','Gastón',5,'阿玛兰妲·乌尔苏拉的丈夫','陪妻子从欧洲回到马孔多，尝试发展航空邮递。','回欧洲处理事务后，得知妻子的新恋情，从此没有返回马孔多。','Lucas Tavernier'],
  ['babilonia','奥雷里亚诺·巴比伦','Aureliano Babilonia',6,'梅梅之子 · 羊皮卷的解读者','在祖宅长大，与梅尔基亚德斯留下的手稿关系密切。与同名的上校相隔数代。','在最后时刻读懂羊皮卷，发现自己及整个家族早已写在其中。读到结尾时，马孔多被风暴摧毁。'],
  ['last','最后的奥雷里亚诺','Aureliano',7,'阿玛兰妲·乌尔苏拉与巴比伦之子','布恩迪亚家族最后一代，父亲与他使用相同的名字。','出生时带有猪尾巴。母亲死后无人照料，最终被蚂蚁拖走。']
].map(([id,cn,en,generation,reign,summary,outcome,actor]) => ({id,cn,en,generation,reign,summary,outcome,actor}));

const macondoPeople = new Map(macondoCharacters.map(person => [person.id,person]));
const macondoBylines = {
  patriarch:'创建马孔多，痴迷炼金术',
  ursula:'共同建镇，撑起布恩迪亚家',
  melquiades:'带来新发明，留下羊皮卷',
  'jose-son':'离家远行，返乡娶了丽贝卡',
  pilar:'占卜为生，连接两支血脉',
  rebeca:'小时候爱吃土',
  colonel:'从银匠成为自由派上校',
  'remedios-wife':'嫁给上校，联结两大家族',
  amaranta:'戴黑色手带，拒绝两次求婚',
  pietro:'带来钢琴，教两姐妹跳舞',
  gerineldo:'上校挚友，向阿玛兰妲求婚',
  arcadio:'内战中接管马孔多',
  sofia:'养育双胞胎，多年照料祖宅',
  'aureliano-jose':'由姑母养大，后来参加内战',
  seventeen:'上校的十七个同名儿子',
  'remedios-beauty':'以美貌闻名，在收床单时升天',
  'jose-twin':'组织香蕉工人，见证镇压',
  'aureliano-twin':'靠畜牧发家，家业随暴雨衰落',
  fernanda:'以严苛礼法管理布恩迪亚家',
  petra:'与奥雷里亚诺第二经营畜牧',
  meme:'爱上香蕉公司技工毛里西奥',
  mauricio:'香蕉公司技工，常伴黄色蝴蝶',
  'jose-young':'少年赴罗马，后来返回祖宅',
  'amaranta-ursula':'从欧洲归来，一心重整祖宅',
  gaston:'比利时飞行员，计划开通航空邮递',
  babilonia:'在祖宅长大，解读羊皮卷',
  last:'长猪尾巴的孩子'
};
const macondoEdges = [
  ['patriarch','ursula','succession','夫妻 · 表亲'], ['patriarch','melquiades','contest','朋友'],
  ...['patriarch','ursula'].flatMap(parent => [
    [parent,'jose-son','kin','长子'],[parent,'colonel','kin','次子'],[parent,'amaranta','kin','女儿'],[parent,'rebeca','contest','养女']
  ]),
  ['jose-son','rebeca','succession','夫妻'],['jose-son','pilar','succession','曾相恋'],
  ['amaranta','rebeca','contest','姐妹积怨'],
  ['pietro','rebeca','succession','曾订婚'],
  ['pietro','amaranta','contest','求婚遭拒'],
  ['gerineldo','amaranta','contest','求婚遭拒'],
  ['gerineldo','colonel','contest','好友 · 战友'],
  ['colonel','remedios-wife','succession','夫妻'],['colonel','pilar','succession','曾相恋'],
  ['jose-son','arcadio','kin','父子'],['pilar','arcadio','kin','母子'],
  ['colonel','aureliano-jose','kin','父子'],['pilar','aureliano-jose','kin','母子'],
  ['colonel','seventeen','kin','父子'],['arcadio','sofia','succession','伴侣'],
  ...['arcadio','sofia'].flatMap(parent => [
    [parent,'remedios-beauty','kin','女儿'],[parent,'jose-twin','kin','儿子'],[parent,'aureliano-twin','kin','儿子']
  ]),
  ['jose-twin','aureliano-twin','kin','双胞胎兄弟'],
  ['jose-twin','petra','succession','短暂交往'],
  ['aureliano-twin','fernanda','succession','夫妻'],['aureliano-twin','petra','succession','长期伴侣'],
  ...['aureliano-twin','fernanda'].flatMap(parent => [
    [parent,'meme','kin','女儿'],[parent,'jose-young','kin','儿子'],[parent,'amaranta-ursula','kin','女儿']
  ]),
  ['meme','mauricio','succession','恋人'],['meme','babilonia','kin','母子'],['mauricio','babilonia','kin','父子'],
  ['amaranta-ursula','gaston','succession','夫妻'],
  ['amaranta-ursula','babilonia','succession','姨甥 · 恋人'],
  ['amaranta-ursula','last','kin','母子'],['babilonia','last','kin','父子']
].map(([from,to,kind,label]) => ({from,to,kind,label,directed:false}));

const macondoFamilies = [
  [['patriarch','ursula'],{'rebeca':'养女','jose-son':'长子','colonel':'次子','amaranta':'独女'},'夫妻 · 表亲'],
  [['jose-son','pilar'],{'arcadio':'儿子'},'曾相恋'],
  [['colonel','pilar'],{'aureliano-jose':'儿子'},'曾相恋'],
  [['arcadio','sofia'],{'remedios-beauty':'长女','jose-twin':'儿子 · 双胞胎','aureliano-twin':'儿子 · 双胞胎'},'伴侣'],
  [['aureliano-twin','fernanda'],{'meme':'长女','jose-young':'独子','amaranta-ursula':'幼女'},'夫妻'],
  [['meme','mauricio'],{'babilonia':'儿子'},'恋人'],
  [['amaranta-ursula','babilonia'],{'last':'儿子'},'姨甥 · 恋人']
].map(([parents,childRoles,label]) => ({parents,children:Object.keys(childRoles),childRoles,label}));

const macondoEvents = [
  ['founding','创建马孔多',1,'创镇夫妇离开故乡，和同行者一起在河边建立马孔多。',['patriarch','ursula']],
  ['inventions','梅尔基亚德斯带来新发明',2,'梅尔基亚德斯把新奇事物带到镇上。创镇者着迷于炼金术，乌尔苏拉靠做糖果支撑家计。',['patriarch','melquiades','ursula']],
  ['insomnia','失眠与遗忘',3,'失眠症使村民逐渐遗忘事物的名字。梅尔基亚德斯回到马孔多，帮助镇民恢复记忆。',['rebeca','melquiades','patriarch']],
  ['pianola','皮埃特罗来到布恩迪亚家',3,'皮埃特罗来安装自动钢琴，也教丽贝卡和阿玛兰妲跳舞。两人都被他吸引。',['pietro','rebeca','amaranta']],
  ['sisters','书信引发姐妹失和',4,'皮埃特罗给丽贝卡写情书。阿玛兰妲眼看两人日渐亲密，由嫉妒转为怨恨，发誓要阻止婚事。',['amaranta','rebeca','pietro'],'https://drupal7.centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-episodio-4-la-peste-del-amor'],
  ['wedding-grief','小蕾梅黛丝的婚礼与丧事',5,'蕾梅黛丝·莫斯科特和奥雷里亚诺结婚，给一家人带来短暂的平静。她怀着一对双胞胎突然去世，两个孩子都未能出生。',['remedios-wife','colonel','amaranta','rebeca'],'https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-episodio-5-bodas-terribles-lutos-tristes'],
  ['rebeca-wedding','丽贝卡解除婚约',6,'返乡的何塞·阿尔卡蒂奥吸引了丽贝卡。她解除与皮埃特罗的婚约，选择嫁给何塞；剧集用阿玛兰妲烧掉婚纱的场景表现姐妹之间的积怨。',['rebeca','jose-son','pietro','amaranta'],'https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-episodio-6-el-estallido-de-la-guerra'],
  ['war','内战蔓延到马孔多',6,'争议选举和保守派的压迫使马孔多走向反抗。奥雷里亚诺投身自由派，开始了他的军事生涯。',['colonel','gerineldo','ursula']],
  ['pietro-rejection','皮埃特罗向阿玛兰妲求婚',7,'婚约解除后，皮埃特罗转而追求阿玛兰妲。她拒绝求婚，皮埃特罗随后自尽。剧集保留了这条情节，也省略了乌尔苏拉为葬礼与神父争论的段落。',['pietro','amaranta','ursula'],'https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-episodio-7-la-dictadura-de-un-liberal'],
  ['capture','奥雷里亚诺被俘',8,'阿尔卡蒂奥被处决数月后，奥雷里亚诺也被保守派俘获。格里内尔多跟随他走到被捕之时。',['colonel','gerineldo','arcadio'],'https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-episodio-8-un-corazon-endurecido-por-la-guerra'],
  ['arcadio-execution', '阿尔卡蒂奥被处决',null,'保守派夺回马孔多。阿尔卡蒂奥在简短的军事审判后被处决。读这段可把暂掌镇务的阿尔卡蒂奥与在外作战的奥雷里亚诺上校分开。',['arcadio', 'colonel', 'sofia'],macondoNovelChapter('06'),'小说 · 第 6 章'],
  ['colonel-rescue', '何塞救下被俘的弟弟',null,'在小说中，上校面临行刑时，哥哥何塞·阿尔卡蒂奥持枪现身。兄弟由此重聚，何塞仍没有走上弟弟的军事道路。',['colonel', 'jose-son'],macondoNovelChapter('07'),'小说 · 第 7 章'],
  ['jose-son-death', '从街上流回祖宅的血迹',null,'枪响后，血迹从何塞·阿尔卡蒂奥家穿过街道，一路流到祖宅。乌尔苏拉循迹而去，发现儿子已经身亡。小说没有揭明开枪的人。',['jose-son', 'rebeca', 'ursula'],macondoNovelChapter('07'),'小说 · 第 7 章'],
  ['gerineldo-courtship','格里内尔多的长期求婚',null,'战事再紧，格里内尔多也常到家里看阿玛兰妲。这份陪伴持续多年，阿玛兰妲最终仍拒绝结婚。',['gerineldo','amaranta','colonel'],macondoNovelChapter('09'),'小说 · 第九章'],
  ['gerineldo-sentence','格里内尔多反对停战条件',null,'格里内尔多认为让自由派放弃原来主张的条件等同背叛。他因此被判死刑。乌尔苏拉出面质问儿子，奥雷里亚诺最后撤销了处决。',['gerineldo','colonel','ursula'],macondoNovelChapter('09'),'小说 · 第九章'],
  ['armistice','停战与战后生活',9,'停战为战争划下阶段性的句号，仍在马孔多的家人开始面对战后生活。',['colonel','gerineldo','ursula']],
  ['petra-twins','佩特拉误认双胞胎',9,'佩特拉先与何塞·阿尔卡蒂奥第二交往。奥雷里亚诺第二被她认成双胞胎兄弟时顺势隐瞒身份，一度与何塞先后去见她。何塞这段交往结束后，奥雷里亚诺第二与她长期相伴。',['petra','jose-twin','aureliano-twin'],macondoNovelChapter('10')],
  ['carnival','狂欢节与费尔南达',10,'狂欢节上，来自外地的费尔南达出现在马孔多，节庆随后变成一场暴力冲突。与此同时，奥雷里亚诺第二与佩特拉的家畜越来越多。',['fernanda','aureliano-twin','petra','colonel'],'https://centrogabo.org/index.php/gabo/contemos-gabo/cien-anos-de-soledad-temporada-2-episodio-2-el-carnaval-sangriento'],
  ['fernanda-arrival','费尔南达来到布恩迪亚家',11,'费尔南达与奥雷里亚诺第二结婚。他仍与佩特拉相伴。剧集安排乌尔苏拉劝费尔南达留下；小说里由奥雷里亚诺第二出面劝说。',['fernanda','aureliano-twin','petra','ursula'],'https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-temporada-2-episodio-3-la-mujer-de-las-palmas-funebres'],
  ['rail','铁路进入马孔多',12,'铁路改变马孔多与外界的联系，也为香蕉公司的到来铺平道路。剧集凸显何塞·阿尔卡蒂奥第二推进铁路的角色，小说把引入铁路归于奥雷里亚诺·特里斯特。',['jose-twin'],'https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-temporada-2-episodio-3-la-mujer-de-las-palmas-funebres'],
  ['butterflies','梅梅与黄色蝴蝶',13,'梅梅与香蕉公司的技工毛里西奥相恋。黄色蝴蝶反复出现在他的身边。两人的交往引来费尔南达的干预。',['meme','mauricio','fernanda']],
  ['meme-convent', '梅梅被送走，巴比伦来到祖宅',null,'费尔南达把梅梅送进她年轻时生活过的修道院。后来，一位修女提着篮子来到布恩迪亚家，把梅梅的孩子交到费尔南达手上。',['meme', 'fernanda', 'babilonia'],macondoNovelChapter('15'),'小说 · 第 15 章'],
  ['banana','香蕉工人事件',14,'工人和公司之间的冲突升级。何塞·阿尔卡蒂奥第二见证了镇上最关键的转折。',['jose-twin'],'https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-temporada-2-episodio-6-la-masacre-de-macondo'],
  ['sisters-memory','阿玛兰妲晚年的旧怨',null,'小说写她独处时总会想起丽贝卡，还试图把那些充满怨恨的回忆讲给美人儿蕾梅黛丝。皮埃特罗的故事早已结束，这段姐妹关系却一直困住她。重读婚事冲突时，也可对照小说中她一度打算毒害丽贝卡、最终没有下手的段落。',['amaranta','rebeca','pietro','remedios-beauty'],macondoNovelChapter('11'),'小说 · 姐妹旧怨'],
  ['rain','多年暴雨',15,'漫长的暴雨使镇上的繁荣退去，布恩迪亚家也逐渐衰落。',['ursula','aureliano-twin','fernanda','petra']],
  ['return','阿玛兰妲·乌尔苏拉重返祖宅',16,'阿玛兰妲·乌尔苏拉与加斯东从欧洲回来，想修整祖宅。此时的马孔多已失去铁路与香蕉公司到来时的繁荣。',['amaranta-ursula','gaston','babilonia']],
  ['parchments','解读羊皮卷',16,'奥雷里亚诺·巴比伦开始读懂梅尔基亚德斯留下的文字。最终命运可在人物档案里展开。',['babilonia','amaranta-ursula','melquiades']]
].map(([id,title,episode,note,people,source,novel]) => ({id,title,episode,note,people,source,novel}));

const macondoEventContext = {
  "insomnia": ["他们怎样抵抗遗忘", "奥雷里亚诺写下物品的名字，父亲先把办法用于家里，随后推广到镇上。给物品贴标签是保住日常生活的尝试，却只能在大家还记得如何读字、如何使用它们时起作用。", "03"],
  "capture": ["区分两条战争线", "第三代的阿尔卡蒂奥曾暂管马孔多，在镇子失守后被处决。被俘的奥雷里亚诺是他的叔父，也就是早年当银匠的上校。两人的命运在小说第六、七章分别交代。", "07"],
  "petra-twins": ["怎样区分双胞胎", "小说把兄弟的相似写成一连串误认。两人长大后的生活逐渐分开。何塞关注斗鸡，后来卷入香蕉工人的抗争。奥雷里亚诺第二则与佩特拉相伴，靠畜牧和抽奖维持生计。", "10"],
  "banana": ["从事件读到历史背景", "何塞曾在香蕉公司任职，后来转而支持工人。小说让他成为镇压的见证者；哥伦比亚现实中的谢纳加事件可在「作品背景」对照阅读。", "15"],
};

function macondoEpisodeLabel(episode) {
  if (episode === 16) return '第二部 · 终章';
  return `${episode <= 8 ? '第一部' : '第二部'} · 第 ${episode <= 8 ? episode : episode-8} 集`;
}

const macondoGenerations = [
  ['建镇与立家','何塞·阿尔卡蒂奥·布恩迪亚迷恋发明和实验，乌尔苏拉撑起日常生计。梅尔基亚德斯带来的新事物，使这座新村与外界相连。',['patriarch','ursula','melquiades']],
  ['同一家族走向不同道路','长子何塞·阿尔卡蒂奥出走又归来，次子奥雷里亚诺从银匠变为上校。皮埃特罗与丽贝卡订婚，使阿玛兰妲对养姐积怨日深。格里内尔多则在战事中与上校并肩，也在战火之外追求阿玛兰妲。',['jose-son','colonel','rebeca','amaranta','pietro','gerineldo']],
  ['皮拉尔连接的两支血脉','阿尔卡蒂奥的父亲是长子何塞·阿尔卡蒂奥；奥雷里亚诺·何塞的父亲是上校。两人同母异父，都被卷入内战。',['pilar','arcadio','aureliano-jose']],
  ['双胞胎与马孔多的繁荣','两兄弟容貌相同，佩特拉最初把他们认作同一人。她与何塞·阿尔卡蒂奥第二短暂交往，之后和奥雷里亚诺第二长期相伴；何塞后来走入香蕉工人的抗争。',['jose-twin','aureliano-twin','petra','fernanda']],
  ['祖宅里的三姐弟','费尔南达的孩子里，梅梅的恋情把家族与香蕉公司联系起来；何塞·阿尔卡蒂奥被送往罗马，阿玛兰妲·乌尔苏拉后来从欧洲归来。',['meme','jose-young','amaranta-ursula']],
  ['在手稿中寻找来处','奥雷里亚诺·巴比伦是梅梅的孩子，在祖宅长大。辨认他时，可以看「巴比伦」这一姓氏和他对羊皮卷的兴趣。',['babilonia','melquiades']],
  ['家族的最终一代','最后一代的身份与命运涉及小说结尾，可在人物档案中展开。',['last']]
];

const macondoLocalPortraits = new Map([
  ['pietro',{
    src:'assets/macondo-local/macondo-pietro.webp',source:'https://www.ecartelera.com/noticias/entrevista-ruggero-cien-anos-de-soledad-vuelvo-a-actuar-79194/',
    credit:'Netflix 剧照 · eCartelera 刊载'
  }],
  ['gerineldo',{
    src:'assets/macondo-local/macondo-gerineldo.webp',source:'https://es.martincid.com/television/one-hundred-years-of-solitude/',
    alt:'青年格里内尔多的饰演者埃德温·萨莫拉诺',credit:'演员照片 · Edwin Zamorano · Martin Cid Magazine 刊载'
  }],
  ['gaston',{
    src:'assets/macondo-local/macondo-gaston.webp',source:'https://www.filmmakers.eu/en/actors/lucas-tavernier',
    alt:'加斯东的饰演者卢卡斯·塔韦尼耶',credit:'演员照片 · Lucas Tavernier · Gregory B. Waldis 摄'
  }],
  ['seventeen',{
    src:'assets/macondo-local/macondo-seventeen.webp',source:'https://about.netflix.com/en/news/one-hundred-years-of-solitude-contributed-525-billion-cop-to-colombia-economy',
    alt:'奥雷里亚诺上校和十七个儿子在教堂前的合影',credit:'Netflix 剧照 · 上校与十七个儿子',scene:true
  }],
  ['last',{
    src:'assets/macondo-local/macondo-last.webp',source:'https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-temporada-2-episodio-final-el-ultimo-de-la-estirpe',
    alt:'布恩迪亚家族在祖宅的终章剧照',credit:'终章场景 · Netflix 供图 · Centro Gabo 刊载',scene:true
  }],
  ...['colonel','ursula','patriarch','melquiades','rebeca'].map(id => [id,{
    src:`assets/macondo-local/macondo-${id}.webp`,
    source:'https://www.vogue.mx/articulo/reparto-de-cien-anos-de-soledad-netflix',
    credit:'Netflix 剧照 · Vogue México 刊载'
  }]),
  ...['arcadio','aureliano-jose','aureliano-twin','fernanda','jose-son','jose-twin','mauricio','petra','remedios-beauty','remedios-wife','sofia'].map(id => [id,{
    src:`assets/macondo-local/macondo-${id}.webp`,
    source:'https://thedirect.com/article/100-years-of-solitude-family-tree-buendia-relatives-seasons-1-2-netflix-series-pictures',
    credit:'Netflix 剧照 · The Direct 刊载'
  }]),
  ...['babilonia','jose-young','amaranta-ursula'].map(id => [id,{
    src:`assets/macondo-local/macondo-${id}.webp`,
    source:'https://cambiocolombia.com/cultura/articulo/2026/9/cuando-los-buendia-pierden-su-segunda-oportunidad',
    credit:'Netflix 剧照 · Cambio 刊载'
  }]),
  ['meme',{
    src:'assets/macondo-local/macondo-meme.webp',
    source:'https://www.elfinanciero.com.mx/entretenimiento/2026/08/05/quien-es-quien-en-la-temporada-2-de-cien-anos-de-soledad-serie-de-netflix/',
    credit:'Netflix 剧照 · El Financiero 刊载'
  }],
  ...['amaranta','pilar'].map(id => [id,{
    src:`assets/macondo-local/macondo-${id}.webp`,source:macondoPhotos,credit:'Netflix 剧照 · Noticias Caracol 刊载'
  }])
]);

const macondoLocalImages = location.protocol === 'file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
const macondoIllustrationCredit = '小说人物插画 · AI 生成';

function macondoPortrait(id) {
  const illustration = {src:`assets/macondo-portraits/${id}.webp`,credit:macondoIllustrationCredit};
  const local = macondoLocalImages && macondoLocalPortraits.get(id);
  return local ? {...local,fallback:illustration.src} : illustration;
}

function macondoImage(person, photo, decorative) {
  const alt = decorative ? '' : photo.alt || person.cn + (photo.fallback ? ' · 哥伦比亚版剧照' : ' · 小说人物插画');
  return `<img src="${photo.src}"${photo.scene ? ' class="macondo-scene"' : ''} alt="${alt}" loading="lazy"
    data-macondo-avatar="${person.id}"${photo.fallback ? ` data-portrait-fallback="${photo.fallback}"` : ''}>`;
}

document.addEventListener('error',event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.dataset.macondoAvatar) return;
  const fallback = image.dataset.portraitFallback;
  if (!fallback) {
    image.hidden = true;
    return;
  }
  delete image.dataset.portraitFallback;
  image.classList.remove('macondo-scene');
  if (image.alt) image.alt = macondoPeople.get(image.dataset.macondoAvatar).cn + ' · 小说人物插画';
  const caption = image.closest('figure')?.querySelector('figcaption');
  if (caption) caption.textContent = macondoIllustrationCredit;
  image.src = fallback;
},true);

function macondoHref(id) {
  return `#/macondo${id ? '/' + id : ''}`;
}

function macondoGraphic(person) {
  return `<span class="macondo-monogram" aria-hidden="true">${person.cn.slice(0,1)}</span>${macondoImage(person,macondoPortrait(person.id),true)}`;
}

function macondoTreeData() {
  const rivalry = ['gerineldo','amaranta','pietro','rebeca'];
  const rows = [
    ['melquiades','patriarch','ursula'],
    [...rivalry,'jose-son','pilar','colonel','remedios-wife'],
    ['arcadio','sofia','aureliano-jose','seventeen'],
    ['remedios-beauty','jose-twin','petra','aureliano-twin','fernanda'],
    ['mauricio','meme','jose-young','amaranta-ursula','gaston'],
    ['babilonia'],
    ['last']
  ];
  const width = 1750;
  const height = 1390;
  const positions = new Map(rows.flatMap((row,y) => row.map((id,x) =>
    [id,{x:width/2+(x-(row.length-1)/2)*(y === 1 ? 186 : 228),y:112+y*190}])));
  const edges = macondoEdges.filter(({from,to,kind,label}) => !macondoFamilies.some(({parents,childRoles}) =>
    parents.includes(from) && ((kind === 'succession' && parents.includes(to)) ||
      (Object.hasOwn(childRoles,to) && (kind === 'kin' || childRoles[to] === label)))));
  const bands = rows.map((_,i) => ({title:`第 ${i+1} 代`,y:19+i*190}));
  return {width,height,positions,edges,families:macondoFamilies,people:macondoCharacters,bands,focusGroup:rivalry,simpleView:true,
    link:macondoHref,graphic:macondoGraphic,meta:person => macondoBylines[person.id],legend:['血缘','婚姻与伴侣','收养及其他'],title:'布恩迪亚家族家谱画布'};
}

function macondoPersonLinks(ids) {
  return `<div class="macondo-event-people">${ids.map(id => `<a href="${macondoHref(id)}">${macondoPeople.get(id).cn} ↗</a>`).join('')}</div>`;
}

const macondoNameGroups = [
  ['奥雷里亚诺','用上校、放牧的双胞胎和解读羊皮卷的后辈区分三条主线。',['colonel','aureliano-jose','seventeen','aureliano-twin','babilonia','last']],
  ['何塞·阿尔卡蒂奥','对照创镇者、出走的长子、双胞胎中的何塞，以及赴罗马的后辈。',['patriarch','jose-son','jose-twin','jose-young']],
  ['蕾梅黛丝','上校的妻子、双胞胎的姐姐和昵称为梅梅的姑娘分属三代。',['remedios-wife','remedios-beauty','meme']],
  ['阿玛兰妲','创镇夫妇的女儿和从欧洲回来的阿玛兰妲·乌尔苏拉相隔三代。',['amaranta','amaranta-ursula']]
];

function macondoNameCards(ids) {
  return ids.map(id => {
    const person = macondoPeople.get(id);
    const family = macondoFamilies.find(entry => entry.children.includes(id));
    const parents = family?.parents ?? macondoEdges.filter(edge => edge.to === id && ['父子','母子'].includes(edge.label)).map(edge => edge.from);
    const parentNames = parents.map(parent => macondoPeople.get(parent).cn).join('、');
    const clues = macondoCharacterKeys[id].slice(0,2);
    return `<li><article>
      <header><span class="macondo-name-portrait">${macondoGraphic(person)}</span>
        <div><small>第 ${person.generation} 代</small><h3>${person.cn}</h3><p>${person.reign}</p></div>
      </header>
      <p class="macondo-name-summary">${person.summary}</p>
      ${parentNames ? `<p><strong>${parents.length === 2 ? '父母' : macondoMothers.has(parents[0]) ? '母亲' : '父亲'}</strong> · ${parentNames}</p>` : ''}
      <ul class="macondo-clue-tags" aria-label="人物线索">${clues.map(([label]) => `<li>${label}</li>`).join('')}</ul>
      <div class="macondo-name-links"><a href="${macondoProfileHref(id)}">读人物档案 ↗</a><a href="${macondoHref(id)}">在家谱中查看 ↗</a></div>
    </article></li>`;
  }).join('');
}

function macondoNameSections(index) {
  const groups = index === '' ? macondoNameGroups : [macondoNameGroups[Number(index)]];
  return groups.map(([name,description,ids]) => `
    <section class="macondo-name-group" aria-label="${name}">
      <h2>${name}</h2><p>${description}</p>
      <ul class="macondo-name-grid">${macondoNameCards(ids)}</ul>
    </section>`).join('');
}

function macondoProfileHref(id) {
  return '#/macondo/person/' + id;
}

function macondoPortraitFigure(person) {
  const photo = macondoPortrait(person.id);
  return `<figure class="macondo-still">${macondoImage(person,photo,false)}
    <figcaption>${photo.source ? sourceNote(photo.credit,photo.source) : photo.credit}</figcaption></figure>`;
}

function macondoRelativeLinks(person, href) {
  return macondoEdges.filter(edge => edge.from === person.id || edge.to === person.id).map(edge => {
    const relative = macondoPeople.get(edge.from === person.id ? edge.to : edge.from);
    return `<li><a href="${href(relative.id)}">${relative.cn} ↗</a><span>${relative.generation ? '第 ' + relative.generation + ' 代' : '同时代人物'} · ${macondoRelativeRole(edge,person.id)}</span></li>`;
  }).join('');
}

function macondoProfilePage(person) {
  if (!person) return `<section class="shell relation-page macondo-page"><h1 tabindex="-1">未找到人物</h1><a class="back" href="#/macondo">← 返回人物家谱</a></section>`;
  const events = macondoEvents.filter(event => event.people.includes(person.id));
  const clues = macondoCharacterKeys[person.id];
  return `<article class="shell relation-page macondo-page macondo-biography" aria-labelledby="macondo-biography-title">
    <a class="back" href="${macondoHref(person.id)}">← 返回家谱中的人物</a>
    <header class="macondo-biography-header">
      <div><p class="relation-profile-role">${person.generation ? '第 ' + person.generation + ' 代' : '同时代人物'} · ${person.reign}</p>
        <h1 id="macondo-biography-title" tabindex="-1">${person.cn}</h1><p class="guide-english">${person.en}</p>
        <p class="macondo-biography-summary">${person.summary}</p>
        ${person.actor ? `<p class="macondo-cast">剧集演员 ${person.actor}</p>` : ''}
      </div>
      ${macondoPortraitFigure(person)}
    </header>
    <div class="macondo-biography-columns">
      <div>
        <section class="macondo-clues" aria-labelledby="macondo-clues-title">
          <h2 id="macondo-clues-title">人物线索</h2>
          <dl>${clues.map(([label,note,,spoiler]) => `<div><dt>${label}</dt><dd><p>${note}</p>
            ${spoiler ? `<details class="relation-text macondo-clue-spoiler"><summary>展开这段情节 · 含剧透</summary><p>${spoiler}</p></details>` : ''}
          </dd></div>`).join('')}</dl>
        </section>
        <h2>人物经历</h2>
        <ol class="macondo-portrait-story">${macondoBiographies[person.id].map(([title,detail]) =>
          `<li><h3>${title}</h3><p>${detail}</p></li>`).join('')}</ol>
        <details class="relation-text macondo-outcome"><summary>小说人物结局 · 含剧透</summary><p>${person.outcome}</p></details>
      </div>
      <aside>
        <h2>相关人物</h2>
        <ul class="relation-profile-links">${macondoRelativeLinks(person,macondoProfileHref)}</ul>
        ${events.length ? `<h2>相关大事</h2><ul class="macondo-biography-events">${events.map(event =>
          `<li><a href="#/macondo/event/${event.id}">${event.title} ↗</a></li>`).join('')}</ul>` : ''}
      </aside>
    </div>
    <div class="relation-credit">${sourceNote('小说 · 出版方版本说明',macondoPublisher)}
      ${sourceNote('Centro Gabo · 小说与剧集分集对照',macondoGaboGuide)}
      ${[...new Set(clues.map(clue => clue[2]).filter(Boolean))].map(chapter => sourceNote('小说原文 · 第 ' + Number(chapter) + ' 章',macondoNovelChapter(chapter))).join('')}
      ${[...new Set(events.map(event => event.source).filter(Boolean))].map(url => sourceNote('相关段落 · ' + events.find(event => event.source === url).title,url)).join('')}
    </div>
  </article>`;
}

const macondoModules = [
  ['tree','人物家谱','浏览七代人物，查看亲属和人物档案。'],
  ['names','同名速查','对照历代同名人物的身份和关系。'],
  ['events','马孔多大事','按已看集数浏览剧情和关键转折。'],
  ['generations','七代导读','按世代阅读布恩迪亚家族的故事。'],
  ['background','作品背景','对照小说、剧集与哥伦比亚的历史背景。']
];

function macondoEpisodePicker() {
  return `<label>看到第几集 <select data-macondo-episode aria-describedby="macondo-episode-note">
    <option value="">全部剧情</option>${Array.from({length:16},(_,i)=>`<option value="${i+1}">${macondoEpisodeLabel(i+1)}</option>`).join('')}
  </select></label>`;
}

function macondoPage(section, tree) {
  const treeBody = heading => `
    <header class="relation-header">
      <${heading} id="macondo-tree-title" tabindex="-1">人物家谱</${heading}>
      <p>父母之间的圆点连接共同子女。点击人物查看资料，再点一次收起。</p>
      <div class="relation-selectors">
        <label>查找人物 <select data-macondo-select aria-label="选择百年孤独人物"><option value="">未选中人物</option>${Array.from({length:7},(_,i) =>
          `<optgroup label="第 ${i+1} 代">${macondoCharacters.filter(person => person.generation === i+1).map(person =>
            `<option value="${person.id}">${person.cn} · ${person.reign}</option>`).join('')}</optgroup>`).join('')}
            <optgroup label="同时代人物">${macondoCharacters.filter(person => !person.generation).map(person =>
              `<option value="${person.id}">${person.cn} · ${person.reign}</option>`).join('')}</optgroup></select></label>
      </div>
    </header>
    <div class="relation-workspace">
      ${familyTree(tree)}
      ${familyInspector()}
    </div>
  `;
  const views = {
    overview: () => `
      <div class="topic-overview macondo-overview">
        ${topicOverviewHero('macondo','哥伦比亚作家加夫列尔·加西亚·马尔克斯的长篇小说，1967 年首次出版。故事从一对表亲在河边建立马孔多写起，沿布恩迪亚家族七代人的生活，经历内战、铁路通车和香蕉公司的兴衰。','#/macondo/section/tree','打开人物家谱')}
        ${topicOverviewModules(macondoModules.map(([id,title,summary]) => [`#/macondo/section/${id}`,title,summary]))}
      </div>
    `,
    tree: () => treeBody('h1'),
    names: () => `
    <section class="macondo-reader" aria-labelledby="macondo-names-title">
      <div class="macondo-section-controls">
        <h1 id="macondo-names-title" tabindex="-1">同名人物速查</h1>
        <label>按名字 <select data-macondo-name><option value="">全部名字</option>${macondoNameGroups.map(([name],i) => `<option value="${i}">${name}</option>`).join('')}</select></label>
      </div>
      <div data-macondo-name-grid>${macondoNameSections('')}</div>
    </section>
    `,
    events: () => `
    <section class="macondo-events" aria-labelledby="macondo-events-title">
      <div class="macondo-section-controls">
        <h1 id="macondo-events-title" tabindex="-1">马孔多大事</h1>
        ${macondoEpisodePicker()}
      </div>
      <p id="macondo-episode-note">默认显示全部剧情。可按已看集数筛选事件和下方的人物线索。</p>
      <div class="macondo-event-carousel">
        <button class="macondo-event-arrow" type="button" data-macondo-scroll="-1" aria-label="向前翻事件" aria-controls="macondo-event-track">←</button>
        <ol id="macondo-event-track">${macondoEvents.map(({id,title,episode,novel}) => `<li><button type="button" data-macondo-event="${id}">
          <span>${novel || macondoEpisodeLabel(episode)}</span><strong>${title}</strong></button></li>`).join('')}</ol>
        <button class="macondo-event-arrow" type="button" data-macondo-scroll="1" aria-label="向后翻事件" aria-controls="macondo-event-track">→</button>
      </div>
      <div data-macondo-event-detail aria-live="polite"></div>
      <section class="macondo-episode-index" aria-labelledby="macondo-episode-index-title">
        <h2 id="macondo-episode-index-title">分阶段查找事件</h2>
        <div data-macondo-index></div>
      </section>
    </section>
    ${macondoStoriesPanel()}
    `,
    generations: () => `
    <section class="macondo-reader" aria-labelledby="macondo-generations-title">
      <h1 id="macondo-generations-title" tabindex="-1">七代导读</h1>
      <ol class="macondo-generations">${macondoGenerations.map(([title,note,ids],index) => `<li>
        <span>第 ${index+1} 代</span><div><h3>${title}</h3><p>${note}</p>${macondoPersonLinks(ids)}</div>
      </li>`).join('')}</ol>
    </section>
    `,
    background: () => `
    <section class="macondo-reader" aria-labelledby="macondo-background-title">
      <h1 id="macondo-background-title" tabindex="-1">作品背景</h1>
      <div class="macondo-background">
        <article><h3>马孔多与阿拉卡塔卡</h3><p>马孔多是虚构小镇，马尔克斯在哥伦比亚阿拉卡塔卡的童年为作品提供了素材。他曾提到，书中讲述离奇事物的方式与外祖母讲故事的口吻有关。失眠、遗忘和黄色蝴蝶，就这样与家庭、战争和生计写在一起。</p>
          ${sourceNote('出版方 · 马尔克斯传记导读','https://www.penguinrandomhouse.com/books/108374/gabriel-garcia-marquez-by-gerald-martin/9780307472281/readers-guide/')}</article>
        <article><h3>小说与哥伦比亚剧集</h3><p>Netflix 改编剧分两部，共 16 集。剧组在哥伦比亚搭建马孔多布景。站内家谱和人物结局以小说为依据，配图注明剧照、演员照或场景，事件栏注明剧集集数或小说中的阶段。</p>
          ${sourceNote('Netflix Tudum · 改编与分集',macondoAdaptation)}</article>
        <article><h3>1928 年谢纳加：档案与小说</h3><p>哥伦比亚共和国银行的地区经济研究把罢工放在香蕉出口、铁路和港口劳动的背景中。小说把镇压写进虚构的马孔多，让幸存的何塞·阿尔卡蒂奥第二面对集体遗忘。小说中的伤亡数字属于叙事，历史统计应注明出处和口径。</p>
          ${sourceNote('共和国银行 · 谢纳加经济研究','https://babel.banrepcultural.org/digital/api/collection/p17054coll18/id/107/download')}
          ${sourceNote('哥伦比亚共和国银行 · 1928 年历史档案',macondoHistory)}
          <a href="#/macondo/event/banana">查看小说与剧集的相关大事 ↗</a></article>
        <article><h3>从打字稿到修订版</h3><p>哈里·兰塞姆中心保存两份带少量相同修订的打字稿，一份为复写件，一份为影印件。馆藏还包括作者修订过的 1987 年版，以及 2007 年纪念版的部分校样。对照这些材料时，可以用档案号和版本标识同一段文字。</p>
          ${sourceNote('哈里·兰塞姆中心 · 马尔克斯档案目录','https://research.hrc.utexas.edu/fasearch/pdf/01083.pdf')}
          ${sourceNote('哈里·兰塞姆中心 · 手稿馆藏条目','https://hrc.contentdm.oclc.org/digital/collection/p15878coll80/id/903/')}</article>
        <article><h3>1967 年首版</h3><p>小说由南美出版社在布宜诺斯艾利斯出版。引用小说情节时，可以注明读的是西语原版、修订纪念版还是某一种译本。章节编号比跨版本沿用的页码更便于定位。</p>
          ${sourceNote('加博中心 · 首版出版记录','https://centrogabo.org/cronologia/cien-anos-de-soledad?nid=209+')}</article>
        <article><h3>作者怎样讲述「孤独」</h3><p>马尔克斯在 1982 年诺贝尔演讲《拉丁美洲的孤独》中，从大洲的历史与外界如何理解它谈起。回读小说时，可以把这种历史视角与布恩迪亚家族的孤独并读，留意家族记忆如何在七代人之间传递或中断。</p>
          ${sourceNote('诺贝尔奖 · 1982 年演讲','https://www.nobelprize.org/prizes/literature/1982/marquez/lecture/')}</article>
        <article><h3>马孔多怎样搬上银幕</h3><p>改编团队与马尔克斯家人确定用西班牙语在哥伦比亚制作。剧组在托利马省阿尔瓦拉多搭建实景。对照小说与剧集时，可以留意书中跨越数年的叙述，在剧中如何通过场景和人物动作呈现。</p>
          ${sourceNote('Netflix · 编剧访谈与改编原则','https://about.netflix.com/en/news/one-hundred-years-of-solitude-flip')}
          ${sourceNote('Netflix · 托利马布景制作记录','https://about.netflix.com/en/news/one-hundred-years-of-solitude-contributed-525-billion-cop-to-colombia-economy')}</article>
      </div>
    </section>
    <div class="relation-credit">家谱依据小说，章回参考哥伦比亚剧集。
      ${sourceNote('出版方 · 首版 50 周年纪念版',macondoPublisher)}
      ${sourceNote('出版方家谱',macondoBook)}
      ${sourceNote('Netflix 剧集',macondoNetflix)}
      ${sourceNote('第二部与终章',macondoPress)}
      ${sourceNote('Centro Gabo · 第二部第 5 集与小说对照','https://centrogabo.org/gabo/contemos-gabo/cien-anos-de-soledad-temporada-2-episodio-5-el-origen-de-las-mariposas-amarillas')}
    </div>
    `,
  };
  const render = Object.hasOwn(views,section) ? views[section] : views.overview;
  return `<section class="shell relation-page macondo-page" aria-label="百年孤独">
    ${render()}
  </section>`;
}

const macondoMothers = new Set(['ursula','pilar','sofia','fernanda','meme','amaranta-ursula']);
const macondoSectionIds = {
  intro:'macondo-title', tree:'macondo-tree-title', names:'macondo-names-title',
  events:'macondo-events-title', generations:'macondo-generations-title', background:'macondo-background-title'
};
function macondoRelativeRole(edge, id) {
  if (edge.to !== id) return edge.label;
  if (edge.label === '养女') return edge.from === 'ursula' ? '养母' : '养父';
  if (edge.label === '姨甥 · 恋人') return '姨母 · 恋人';
  if (edge.kind === 'kin' && edge.label !== '双胞胎兄弟') {
    return macondoMothers.has(edge.from) ? '母亲' : '父亲';
  }
  return edge.label;
}

function mountMacondo(panel, tree, signal) {
  const select = panel.querySelector('[data-macondo-select]');
  const drawer = select && mountFamilyInspector(panel,select,signal);
  const inspector = drawer?.content;
  const hasStories = Boolean(panel.querySelector('[data-story-reader]'));
  const eventDetail = panel.querySelector('[data-macondo-event-detail]');
  const eventIndex = panel.querySelector('[data-macondo-index]');
  const eventPicker = panel.querySelector('[data-macondo-episode]');
  const eventTrack = panel.querySelector('#macondo-event-track');
  const [previousEvents,nextEvents] = panel.querySelectorAll('[data-macondo-scroll]');
  const namePicker = panel.querySelector('[data-macondo-name]');
  const nameGrid = panel.querySelector('[data-macondo-name-grid]');
  const eventButtons = [...panel.querySelectorAll('[data-macondo-event]')];
  let current;
  let picked;
  let currentEvent;
  const camera = tree && mountFamilyTree(panel,signal,id => {
    picked = id;
    const target = current?.id === id ? undefined : id;
    goToTopicRoute(macondoHref(target));
  },tree);
  camera?.center('patriarch',{top:0});
  const refreshStories = hasStories ? mountMacondoStories(panel,signal,eventVisible) : null;

  function updateEventArrows() {
    previousEvents.disabled = eventTrack.scrollLeft <= 1;
    nextEvents.disabled = eventTrack.scrollLeft >= eventTrack.scrollWidth-eventTrack.clientWidth-1;
  }

  if (eventTrack) {
    for (const button of [previousEvents,nextEvents]) {
      button.addEventListener('click',() => {
        const cardWidth = eventTrack.querySelector('li:not([hidden])').getBoundingClientRect().width+5;
        const step = Math.max(1,Math.floor(eventTrack.clientWidth/cardWidth)-1)*cardWidth;
        eventTrack.scrollBy({left:Number(button.dataset.macondoScroll)*step,
          behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      },{signal});
    }
    eventTrack.addEventListener('scroll',updateEventArrows,{signal,passive:true});
    const eventResize = new ResizeObserver(updateEventArrows);
    eventResize.observe(eventTrack);
    signal.addEventListener('abort',() => eventResize.disconnect(),{once:true});
  }

  function showEvent(id) {
    const event = macondoEvents.find(item => item.id === id);
    if (!event || !eventVisible(event)) return;
    currentEvent = event;
    eventButtons.forEach(button => {
      const selected = button.dataset.macondoEvent === id;
      button.setAttribute('aria-pressed',String(selected));
      if (selected) {
        const left = button.getBoundingClientRect().left-eventTrack.getBoundingClientRect().left;
        if (left < 0 || left+button.offsetWidth > eventTrack.clientWidth) eventTrack.scrollLeft += left-2;
      }
    });
    eventIndex.querySelectorAll('[data-index-event]').forEach(button => {
      button.setAttribute('aria-pressed',String(button.dataset.indexEvent === id));
    });
    const context = macondoEventContext[id];
    eventDetail.innerHTML = `<h3>${event.title}</h3><p>${event.note}</p>
      ${macondoPersonLinks(event.people)}
      ${context ? `<div class="macondo-event-context"><h4>${context[0]}</h4><p>${context[1]}</p>
        ${sourceNote('小说原文 · 第 ' + Number(context[2]) + ' 章',macondoNovelChapter(context[2]))}${id === 'banana' ? '<a href="#/macondo/section/background">阅读作品背景 ↗</a>' : ''}</div>` : ''}
      ${event.source ? sourceNote('小说或剧集出处',event.source) : ''}
      ${event.id === 'petra-twins' ? sourceNote('Centro Gabo · 剧集第二部第 1 集','https://centrogabo.org/index.php/gabo/contemos-gabo/cien-anos-de-soledad-temporada-2-episodio-1-la-deshumanizacion-de-la-guerra') : ''}
      ${event.id === 'sisters-memory' ? sourceNote('小说 · 第五章婚事冲突',macondoNovelChapter('05')) : ''}`;
  }

  function eventVisible(event) {
    const progress = eventPicker?.value;
    return !progress || (event.episode !== null && event.episode <= Number(progress));
  }

  function personEvents() {
    const holder = inspector?.querySelector('.macondo-person-events');
    if (!holder || !current) return;
    const events = macondoEvents.filter(event => eventVisible(event) && event.people.includes(current.id));
    holder.hidden = !events.length;
    holder.querySelector('.macondo-event-people').innerHTML = events.map(event =>
      `<a href="#/macondo/event/${event.id}">${event.title} ↗</a>`).join('');
  }

  function filterEvents() {
    const available = macondoEvents.filter(eventVisible);
    const visibleIds = new Set(available.map(event => event.id));
    eventButtons.forEach(button => { button.parentElement.hidden = !visibleIds.has(button.dataset.macondoEvent); });
    const latest = available.find(event => event.episode === Number(eventPicker.value));
    eventIndex.innerHTML = [
      ['建镇与家族生活',available.filter(event => event.episode && event.episode <= 4)],
      ['婚姻、内战与停战',available.filter(event => event.episode >= 5 && event.episode <= 9)],
      ['狂欢、铁路与香蕉公司',available.filter(event => event.episode >= 10 && event.episode <= 14)],
      ['暴雨与家族终章',available.filter(event => event.episode >= 15)],
      ['小说补充',available.filter(event => event.episode === null)]
    ].filter(([,events]) => events.length).map(([title,events]) =>
      `<section><h3>${title}</h3><div>${events.map(event => `<button type="button" data-index-event="${event.id}">
        <small>${event.novel || macondoEpisodeLabel(event.episode)}</small><span>${event.title}</span>
      </button>`).join('')}</div></section>`
    ).join('');
    showEvent((latest || (visibleIds.has(currentEvent?.id) ? currentEvent : available[0])).id);
    updateEventArrows();
  }

  eventIndex?.addEventListener('click',event => {
    const button = event.target.closest('[data-index-event]');
    if (button) jumpEvent(button.dataset.indexEvent);
  },{signal});

  function jumpSection(section) {
    if (!Object.hasOwn(macondoSectionIds,section)) return;
    const heading = panel.querySelector('#'+macondoSectionIds[section]);
    heading?.focus({preventScroll:true});
    heading?.scrollIntoView({block:'start'});
  }

  function jumpEvent(id) {
    const event = macondoEvents.find(item => item.id === id);
    if (!event) return jumpSection('events');
    if (!eventVisible(event)) {
      eventPicker.value = event.episode === null ? '' : String(event.episode);
      filterEvents();
    }
    showEvent(event.id);
    jumpSection('events');
  }

  function update(id) {
    const person = macondoPeople.get(id);
    if (current === person) {
      picked = undefined;
      return;
    }
    const fromCanvas = picked === person?.id;
    camera.setRuler(person?.id,Boolean(person && !fromCanvas));
    picked = undefined;
    current = person;
    select.value = person?.id || '';
    drawer.setOpen(Boolean(person));
    if (!person) return;
    inspector.innerHTML = `<aside class="relation-profile" aria-labelledby="macondo-person-title">
      <p class="relation-profile-role">${person.generation ? '第 ' + person.generation + ' 代' : '同时代人物'} · ${person.reign}</p>
      <h2 id="macondo-person-title" tabindex="-1">${person.cn}</h2>
      <p class="guide-english">${person.en}</p>
      ${person.actor ? `<p class="macondo-cast">剧集演员 ${person.actor}</p>` : ''}
      ${macondoPortraitFigure(person)}
      <p class="relation-profile-summary">${person.summary}</p>
      <ul class="macondo-clue-tags" aria-label="人物线索">${macondoCharacterKeys[person.id].map(([label]) => `<li>${label}</li>`).join('')}</ul>
      <a class="macondo-profile-link" href="${macondoProfileHref(person.id)}">查看完整经历 →</a>
      <ul class="relation-profile-links">${macondoRelativeLinks(person,macondoHref)}</ul>
      <section class="macondo-person-events"><h3>相关大事</h3><div class="macondo-event-people"></div></section>
      <details class="relation-text macondo-outcome"><summary>小说人物结局 · 含剧透</summary><p>${person.outcome}</p></details>
    </aside>`;
    personEvents();
    if (fromCanvas && inspector.getBoundingClientRect().top > innerHeight - 70) {
      drawer.reveal();
    }
  }

  select?.addEventListener('change', () => {
    goToTopicRoute(macondoHref(select.value));
  },{signal});
  eventButtons.forEach(button => button.addEventListener('click',() => showEvent(button.dataset.macondoEvent),{signal}));
  eventPicker?.addEventListener('change',() => {
    filterEvents();
    refreshStories?.();
  },{signal});
  namePicker?.addEventListener('change',() => {
    nameGrid.innerHTML = macondoNameSections(namePicker.value);
  },{signal});
  if (eventPicker) {
    eventPicker.value = '';
    filterEvents();
    refreshStories?.();
  }
  return {update,jumpSection,jumpEvent};
}
