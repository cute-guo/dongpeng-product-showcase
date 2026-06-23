/* ============================================
   DONGPENG PRODUCT SHOWCASE · MOCK DATA
   瓷砖产品数据 · 效果图 · 文章 · 设计理念
   ============================================ */

const MOCK_PRODUCTS = [
  {
    id: 'p001',
    name: '云多拉灰',
    series: '大理石瓷砖 · MARBLE SERIES',
    category: 'marble',
    tag: '热销',
    cover: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
      'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800&q=80'
    ],
    description: '源自意大利卡拉拉矿区天然纹理，灰度层次丰富，大面积铺贴营造出静谧而高级的空间氛围。',
    specs: { 规格: '900×1800mm', 厚度: '10.5mm', 表面工艺: '柔光面', 吸水率: '≤0.5%', 耐磨度: 'PEI 4', 适用空间: '客厅 / 餐厅 / 玄关' },
    designConcept: '以天然石材的岁月肌理为蓝本，捕捉光影在石面上的微妙变化。每一片瓷砖拥有独一无二的纹理走向，让工业化产品保有自然的温度。'
  },
  {
    id: 'p002',
    name: '卡拉卡塔金',
    series: '大理石瓷砖 · MARBLE SERIES',
    category: 'marble',
    tag: '新品',
    cover: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80'
    ],
    description: '金色纹理嵌入雪白基底，奢华而不失内敛，为空间注入温暖的高级感。',
    specs: { 规格: '900×1800mm', 厚度: '10.5mm', 表面工艺: '亮光面', 吸水率: '≤0.3%', 耐磨度: 'PEI 4', 适用空间: '客厅 / 卫浴 / 商业空间' },
    designConcept: '将意大利顶级石材的奢华感与现代极简审美融合，金线如阳光穿透云层般自然流淌，赋予空间流动的奢雅气质。'
  },
  {
    id: 'p003',
    name: '水墨江南',
    series: '岩板系列 · SLAB SERIES',
    category: 'slab',
    tag: '旗舰',
    cover: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80'
    ],
    description: '东方水墨意境与现代岩板工艺的完美结合，大面积连纹铺贴呈现如画卷般的空间张力。',
    specs: { 规格: '1200×2400mm', 厚度: '6mm / 12mm', 表面工艺: '细哑面', 吸水率: '≤0.1%', 耐磨度: 'PEI 5', 适用空间: '背景墙 / 台面 / 商业空间' },
    designConcept: '汲取中国传统水墨画的留白哲学，以极致的连纹工艺实现"一石多面"的视觉效果，让每一面墙都成为独一无二的艺术品。'
  },
  {
    id: 'p004',
    name: '北美橡木',
    series: '木纹砖 · WOOD SERIES',
    category: 'wood',
    tag: '',
    cover: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
      'https://images.unsplash.com/photo-1558618049-28f9e6b1a8d8?w=800&q=80'
    ],
    description: '高度还原天然橡木肌理，兼具木地板的视觉温度与瓷砖的耐用特性，适用于地暖环境。',
    specs: { 规格: '200×1200mm', 厚度: '9mm', 表面工艺: '哑光模具面', 吸水率: '≤0.5%', 耐磨度: 'PEI 4', 适用空间: '卧室 / 书房 / 地暖空间' },
    designConcept: '在工业化生产中追求自然的"不完美"——每片木纹砖的节疤、年轮走向均经过精心设计，拒绝千篇一律的重复，保留木材的生命痕迹。'
  },
  {
    id: 'p005',
    name: '微水泥灰',
    series: '水泥砖 · CEMENT SERIES',
    category: 'cement',
    tag: '',
    cover: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=800&q=80'
    ],
    description: '微水泥质感无缝视觉效果，极简工业风首选。四种灰度可选，适配侘寂、极简、工业等多种风格。',
    specs: { 规格: '750×1500mm', 厚度: '9mm', 表面工艺: '超细哑面', 吸水率: '≤0.3%', 耐磨度: 'PEI 4', 适用空间: '全屋通铺 / 商业空间 / 展厅' },
    designConcept: '致敬建筑大师安藤忠雄的清水混凝土美学。回归材质本身的质朴力量，让空间的主角回归人与光线。'
  },
  {
    id: 'p006',
    name: '威尼斯洞石',
    series: '大理石瓷砖 · MARBLE SERIES',
    category: 'marble',
    tag: '',
    cover: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&q=80'
    ],
    description: '经典洞石纹理，表面独特气孔质感，赋予空间厚重而优雅的历史感。',
    specs: { 规格: '600×1200mm', 厚度: '10mm', 表面工艺: '柔光模具面', 吸水率: '≤0.5%', 耐磨度: 'PEI 3', 适用空间: '客厅 / 卫浴 / 文化空间' },
    designConcept: '洞石是古罗马建筑的语言。我们以现代瓷砖工艺复刻这种穿越千年的材质表情，让古典美学融入当代生活。'
  },
  {
    id: 'p007',
    name: '玄武岩板',
    series: '岩板系列 · SLAB SERIES',
    category: 'slab',
    tag: '新品',
    cover: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80'
    ],
    description: '取自玄武岩的深沉气质，极致大板规格，适用于高端商业空间及别墅大宅。',
    specs: { 规格: '1600×3200mm', 厚度: '12mm', 表面工艺: '自然面', 吸水率: '≤0.05%', 耐磨度: 'PEI 5', 适用空间: '外墙 / 幕墙 / 大型公装' },
    designConcept: '自然的原始力量被凝练为一片岩板。最深的黑色不是终点而是起点——它承载光线、反射空间，让建筑与大地对话。'
  },
  {
    id: 'p008',
    name: '摩洛哥花砖',
    series: '户外砖 · OUTDOOR SERIES',
    category: 'outdoor',
    tag: '',
    cover: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=80',
      'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&q=80'
    ],
    description: '异域风情花砖图案，防滑耐磨，适用于阳台、庭院、商业外摆区等户外场景。',
    specs: { 规格: '400×400mm', 厚度: '12mm', 表面工艺: '防滑哑光面', 吸水率: '≤3%', 耐磨度: 'PEI 4', 适用空间: '阳台 / 庭院 / 露台 / 泳池周边' },
    designConcept: '花砖是地中海文明的视觉符号。我们以现代防滑技术重塑传统图案，让户外空间也能承载文化的温度与美感。'
  },
  {
    id: 'p009',
    name: '北美胡桃木',
    series: '木纹砖 · WOOD SERIES',
    category: 'wood',
    tag: '',
    cover: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80'
    ],
    description: '深色胡桃木质感，沉稳大气的人字拼铺贴方案，适合新中式及轻复古风格空间。',
    specs: { 规格: '150×900mm', 厚度: '9mm', 表面工艺: '同步木纹模具面', 吸水率: '≤0.5%', 耐磨度: 'PEI 4', 适用空间: '书房 / 茶室 / 中式空间' },
    designConcept: '木纹砖的核心挑战在于"以瓷仿木"。同步木纹模具面技术让触感与视觉同步还原，行走其上，感受木质空间应有的温度。'
  },
  {
    id: 'p010',
    name: '莱姆石米黄',
    series: '户外砖 · OUTDOOR SERIES',
    category: 'outdoor',
    tag: '',
    cover: 'https://images.unsplash.com/photo-1600566753086-8f6f0d1db2c4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600566753086-8f6f0d1db2c4?w=800&q=80',
      'https://images.unsplash.com/photo-1615571022219-eb45cf7faa36?w=800&q=80'
    ],
    description: '暖调米黄莱姆石纹理，柔和的自然色调让户外空间与室内无缝衔接。',
    specs: { 规格: '600×1200mm', 厚度: '10mm', 表面工艺: '荔枝面', 吸水率: '≤3%', 耐磨度: 'PEI 4', 适用空间: '庭院 / 露台 / 花园步道' },
    designConcept: '莱姆石是地中海沿岸最古老的建筑石材之一。暖黄色调带来的亲和力，让户外不再是冰冷的边界，而是家的延伸。'
  }
];

const MOCK_RENDERINGS = [
  { id: 'r001', title: '云多拉灰 · 客厅空间', room: 'living', src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80', product: '云多拉灰' },
  { id: 'r002', title: '卡拉卡塔金 · 主卧卫浴', room: 'bathroom', src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&q=80', product: '卡拉卡塔金' },
  { id: 'r003', title: '微水泥灰 · 开放式厨房', room: 'kitchen', src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', product: '微水泥灰' },
  { id: 'r004', title: '水墨江南 · 酒店大堂', room: 'commercial', src: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80', product: '水墨江南' },
  { id: 'r005', title: '北美橡木 · 卧室空间', room: 'living', src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80', product: '北美橡木' },
  { id: 'r006', title: '威尼斯洞石 · 浴室墙面', room: 'bathroom', src: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=600&q=80', product: '威尼斯洞石' },
  { id: 'r007', title: '玄武岩板 · 建筑外立面', room: 'commercial', src: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800&q=80', product: '玄武岩板' },
  { id: 'r008', title: '北美胡桃木 · 新中式茶室', room: 'living', src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80', product: '北美胡桃木' },
  { id: 'r009', title: '摩洛哥花砖 · 露台花园', room: 'living', src: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&q=80', product: '摩洛哥花砖' },
  { id: 'r010', title: '微水泥灰 · 极简展厅', room: 'commercial', src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80', product: '微水泥灰' },
  { id: 'r011', title: '莱姆石米黄 · 庭院步道', room: 'living', src: 'https://images.unsplash.com/photo-1600566753086-8f6f0d1db2c4?w=800&q=80', product: '莱姆石米黄' },
  { id: 'r012', title: '水磨石 · 卫浴空间', room: 'bathroom', src: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80', product: '云多拉灰' },
];

const MOCK_ARTICLES = [
  {
    id: 'a001',
    title: '2026 瓷砖设计趋势：自然主义回归与可持续美学',
    category: '设计趋势',
    date: '2026-05-20',
    cover: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80',
    excerpt: '从米兰设计周到上海建博会，今年全球瓷砖设计的核心关键词指向"自然主义"——不是简单的仿石材仿木纹，而是从材质本源出发的可持续思考。',
    content: `<p>2026年的全球瓷砖设计正在经历一场深刻的"回归"。从米兰设计周到上海建博会，核心关键词不约而同地指向了<strong>自然主义与可持续美学</strong>。</p>
<p>但这里的"自然主义"不再是简单的仿石材、仿木纹的表面处理。设计师们开始追问：一块瓷砖与地球的关系是什么？它的生产过程中消耗了多少能源？铺贴完成后能否被回收？</p>
<p>在这一趋势下，我们看到三个明确方向：</p>
<p><strong>一、低碳工艺成为核心竞争力。</strong>头部品牌纷纷推出采用再生材料及低温烧制工艺的产品线，碳排放较传统工艺降低35%以上。</p>
<p><strong>二、大规格与薄型化并行。</strong>岩板从1200×2400mm向1600×3200mm演进，同时厚度从12mm向6mm甚至3mm突破。更大、更薄意味着更少的物流碳足迹和更灵活的应用场景。</p>
<p><strong>三、表面肌理的深度迭代。</strong>数码模具、同步对纹等技术的成熟，让瓷砖表面从"像什么"进化到"触感即真实"。消费者用手触摸瓷砖时，不再能轻易分辨它与天然石材或木材的区别。</p>
<p>对于家居设计师而言，2026年的选材逻辑正在从"这个瓷砖好不好看"转向"这个材料与空间的关系是什么"——这正是一种更深层的设计自觉。</p>`
  },
  {
    id: 'a002',
    title: '南京东鹏×圣都整装：市场占有率从33%到74%的实战方法',
    category: '实战案例',
    date: '2026-04-15',
    cover: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    excerpt: '深度复盘东鹏瓷砖与圣都整装的渠道合作案例，详解如何通过产品分级、设计师赋能与数据驱动实现占有率翻倍。',
    content: `<p>这是一个关于渠道深耕的实战复盘。</p>
<p>在南京市场，东鹏瓷砖与圣都整装的合作初始占有率仅为33%。经过为期8个月的系统化运营，这一数字提升至74%。以下是我们提炼的四个核心动作：</p>
<p><strong>一、产品分级策略。</strong>将瓷砖产品按客群精准分为"引流款—利润款—形象款"三级。引流款锚定整装套餐标配，以极致性价比打开入口；利润款针对升级需求，提供差异化纹理与规格；形象款则承担品牌势能，展示工艺天花板。</p>
<p><strong>二、设计师赋能体系。</strong>不是简单的产品培训，而是建立"方案共研"机制。东鹏产品经理与圣都设计师每月联合开发3-5套空间方案，将瓷砖从"被选的材料"转变为"方案的核心元素"。</p>
<p><strong>三、数据驱动的选品迭代。</strong>基于BI系统，按周追踪每个SKU的转化率、客诉率和设计师引用率，每月淘汰末位20%的产品线，引入经过区域验证的新品。</p>
<p><strong>四、终端话术标准化。</strong>针对装企设计师在推荐瓷砖时的常见异议（如"这个花色客户接受度低""价格超出预算"等），编制了26条标准化应对话术，并以情景模拟方式培训落地。</p>
<p>四管齐下的结果：占有率翻倍的同时，客单价提升了18%，退货率下降了42%。</p>`
  },
  {
    id: 'a003',
    title: '装企设计师引流方法论：苏州市场的线上运营策略拆解',
    category: '运营策略',
    date: '2026-06-01',
    cover: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&q=80',
    excerpt: '苏州作为长三角整装市场的标杆城市，其装企设计师线上运营模式值得深度拆解。从内容运作、活动设计到日常触达，一套完整的方法论。',
    content: `<p>苏州整装市场近年高速发展，装企设计师的线上运营模式已形成一套可复用的方法论。</p>
<p><strong>内容运作：从"发产品"到"发方案"。</strong>做得好的设计师小红书账号，极少直接发瓷砖单品照片。他们发布的是一套完整的空间解决方案，瓷砖只是其中的色彩与材质锚点。配文结构通常为："这个户型/这个痛点 → 我们的方案 → 最终效果"，每条笔记都在构建专业信任。</p>
<p><strong>活动设计：阶梯式社交裂变。</strong>苏州市场的典型玩法是：老客推荐奖励（一级）→ 老客+设计师联合方案征集（二级）→ 线上方案投票+线下沙龙（三级），形成一个从私域到公域的传播飞轮。</p>
<p><strong>日常触达：设计师社群的分层运营。</strong>将设计师按活跃度和产出能力分为A/B/C三层。A层设计师每月1次深度方案共创，B层每周案例分享，C层每日产品知识卡片。每层触达频率和内容深度完全不同。</p>
<p>这套方法的本质，是把设计师从"渠道"变为"内容共创方"，让品牌传播从B2C变为B2D2C（Brand → Designer → Consumer）。</p>`
  },
  {
    id: 'a004',
    title: '瓷砖终端异议破解手册：设计师最常遇到的6类客户疑虑',
    category: '终端实战',
    date: '2026-03-08',
    cover: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800&q=80',
    excerpt: '从全国2000+装企门店收集的高频客户异议中，提炼出6大核心类型及标准化解方案，让每一次推荐都更有说服力。',
    content: `<p>基于全国2000+装企门店的调研数据，我们提炼出终端设计师在推荐瓷砖时最常遇到的6类客户异议，并提供了标准化的破解思路。</p>
<p><strong>① "这个花色太花哨/太素了"</strong>——本质不是花色问题，是客户对"这个花色放在我家什么效果"缺乏想象力。破解：立即展示相似户型的效果图。</p>
<p><strong>② "瓷砖不耐脏/不好打理"</strong>——核心是教育成本。破解：现场做防污测试+讲述表面工艺原理。</p>
<p><strong>③ "这个价格太贵了"</strong>——需要价值重置而非降价。破解：将单价拆解为"每平米每日成本"（按使用年限折算）。</p>
<p><strong>④ "某某品牌更便宜"</strong>——避免贬低竞品。破解：做"显性的差异化对比"——展示本品的独特工艺点，而不提及竞品名称。</p>
<p><strong>⑤ "铺贴会不会很麻烦"</strong>——隐藏的是施工焦虑。破解：提供标准化的施工指引+师傅推荐+验收清单三件套。</p>
<p><strong>⑥ "不知道和家具怎么搭"</strong>——本质是色彩搭配能力不足。破解：建立"瓷砖×风格×家具色系"的三维匹配矩阵。</p>
<p>核心原则：所有的异议都不是"拒绝"，而是"信息缺口"。设计师的角色是补全这个缺口。</p>`
  }
];

const MOCK_PHILOSOPHY = {
  hero: {
    title: '匠心传承 · 材料即态度',
    quote: '每一片瓷砖的诞生，都是一次关于时间、工艺与人居空间的深度对话。我们坚持从自然中汲取灵感，以科技还原温度，让冰冷的材料成为有温度的生活载体。'
  },
  pillars: [
    { icon: 'fa-solid fa-leaf', title: '自然为师', desc: '从全球珍稀石材、木材中汲取纹理灵感，以数码扫描技术实现纳米级还原，让自然之美突破资源的边界进入千家万户。' },
    { icon: 'fa-solid fa-microchip', title: '科技为器', desc: '1250°C高温烧制、3D喷墨打印、数码模具——每项工艺背后是数万次实验的积累。我们相信，真正的匠心需要用科技来落地。' },
    { icon: 'fa-solid fa-house-chimney', title: '人居为本', desc: '不止于好看。防滑系数、耐磨等级、环保标准——每一项参数都以人的安全与舒适为终极标准。瓷砖是家的基底，不容妥协。' }
  ],
  timeline: [
    { year: '1996', title: '品牌创立', desc: '东鹏前身在佛山石湾成立，以"以此为生，精于此道"为立身之本。' },
    { year: '2004', title: '推出第一代大理石瓷砖', desc: '率先将天然大理石纹理以瓷砖工艺复刻，开启"仿石时代"。' },
    { year: '2012', title: '岩板技术突破', desc: '自主研发万吨级压机，实现大规格岩板量产，切入高端公装与家居定制领域。' },
    { year: '2018', title: '绿色制造升级', desc: '引入循环经济理念，建成行业首批绿色工厂，碳排放较行业均值降低40%。' },
    { year: '2023', title: '大国品牌认证', desc: '获评"大国品牌"，品牌势能全面升级，整装渠道战略进入深水区。' },
    { year: '2026', title: '深耕整装 · 迈向全球', desc: '以"深耕者"精神持续赋能装企伙伴，将中国瓷砖的工艺美学带向世界舞台。' }
  ]
};
