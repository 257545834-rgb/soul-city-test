/* ========= 灵魂城市档案 V3.0 · 五大章节与 25 道多维交叉题库 =========
 * 维度说明（8 维）：
 *   social    社交能量（外向群体充电 vs 独处自洽）
 *   emotion   情绪敏感度（细腻共情/易感 vs 冷静抽离）
 *   order     秩序与掌控需求（规划清晰/自律 vs 随性松弛）
 *   explore   探索与新鲜感需求（冒险未知/变化 vs 熟悉安稳）
 *   bond      情感连接需求（亲密归属/被惦记 vs 边界独立）
 *   aesthetic 审美与想象力（诗意细节/艺术感 vs 实用直接）
 *   autonomy  独立性（自我主导/不迎合 vs 柔和配合）
 *   pace      生活节奏偏好（高效热烈/高密度 vs 舒缓留白/慢节奏）
 *
 * 题型分布：
 *   真实生活情境 10 题 (40%) | 潜意识与直觉 5 题 (20%) | 情感与关系 5 题 (20%)
 *   想象力与平行世界 3 题 (12%) | 情绪冲击终极选择 2 题 (8%)
 */
window.SOUL_CHAPTERS = [
  {
    id: 1,
    num: "CHAPTER 01",
    title: "你眼中的世界",
    sub: "从那些不经意的画面与瞬间开始，凭第一直觉作答。",
    orb1: "#4f46e5",
    orb2: "#0ea5e9",
    orb3: "#9333ea"
  },
  {
    id: 2,
    num: "CHAPTER 02",
    title: "你与生活的距离",
    sub: "关于节奏、失控、安全感，以及你如何安放疲惫。",
    orb1: "#0284c7",
    orb2: "#3b82f6",
    orb3: "#14b8a6"
  },
  {
    id: 3,
    num: "CHAPTER 03",
    title: "藏在人群里的你",
    sub: "在热闹与独处之间，你究竟在靠近什么，又在守住什么。",
    orb1: "#db2777",
    orb2: "#f59e0b",
    orb3: "#6366f1"
  },
  {
    id: 4,
    num: "CHAPTER 04",
    title: "你向往的另一种人生",
    sub: "暂时放下现实的限制，去看看另一个平行世界的自己。",
    orb1: "#0d9488",
    orb2: "#38bdf8",
    orb3: "#8b5cf6"
  },
  {
    id: 5,
    num: "CHAPTER 05",
    title: "你没有说出口的愿望",
    sub: "最后五题，留给那个很少向别人敞开的自己。",
    orb1: "#6366f1",
    orb2: "#ec4899",
    orb3: "#f97316"
  }
];

window.SOUL_QUESTIONS = [
  /* ===== 第一章：你眼中的世界 (Q1-Q5) ===== */
  {
    id: 1,
    c: 1,
    type: "real",
    q: "独自入住一家陌生城市的酒店，推开窗，你最希望看见什么？",
    o: [
      { id: "1a", t: "对面居民楼里，几扇亮着暖黄灯光的窗户。", w: { bond: 3, emotion: 2, pace: -2, social: 1 } },
      { id: "1b", t: "一条刚下过雨、倒映着路灯的石板街道。", w: { aesthetic: 3, emotion: 2, pace: -2, social: -2 } },
      { id: "1c", t: "远处雾气里慢慢淡去的海岸线或山脊。", w: { explore: 3, autonomy: 2, pace: -2, order: -2 } },
      { id: "1d", t: "高楼林立、车流如织，依然没有入睡的街区。", w: { pace: 3, order: 2, explore: 2, social: 1 } }
    ]
  },
  {
    id: 2,
    c: 1,
    type: "intuition",
    q: "如果把你最近一年的生活剪成一部电影，它的开头更像哪一幕？",
    o: [
      { id: "2a", t: "清晨地铁门合上，耳机里的鼓点刚好切进副歌。", w: { order: 3, pace: 3, autonomy: 2, emotion: -1 } },
      { id: "2b", t: "傍晚便利店门口，风吹过手里的热饮和塑料袋。", w: { bond: 2, pace: -2, social: 2, emotion: 1 } },
      { id: "2c", t: "午后旧窗帘被风轻轻掀起，尘埃在光柱里打转。", w: { aesthetic: 3, emotion: 3, pace: -3, social: -2 } },
      { id: "2d", t: "一脚油门驶上高架桥，收音机切到一首没听过的歌。", w: { explore: 3, autonomy: 2, pace: 1, order: -2 } }
    ]
  },
  {
    id: 3,
    c: 1,
    type: "real",
    q: "买一件会陪你很久的日常物件，哪个瞬间会让你立刻决定付款？",
    o: [
      { id: "3a", t: "它的比例、走线和材质都克制得挑不出毛病。", w: { order: 3, aesthetic: 2, autonomy: 1, emotion: -1 } },
      { id: "3b", t: "它带着一点旧感或手作痕迹，像已经有了故事。", w: { aesthetic: 3, emotion: 2, pace: -2, explore: -1 } },
      { id: "3c", t: "用起来太顺手，脑子里立刻浮现带它出门的画面。", w: { explore: 2, social: 1, pace: 1, order: 1 } },
      { id: "3d", t: "它能让人一眼就开心，摆在桌上整个房间都亮了。", w: { social: 3, bond: 2, emotion: 1, pace: -1 } }
    ]
  },
  {
    id: 4,
    c: 1,
    type: "real",
    q: "在一个完全没人认识你的街头闲逛，你最容易在哪儿停下脚步？",
    o: [
      { id: "4a", t: "橱窗陈列极简、光线干净的买手店或美术馆。", w: { aesthetic: 3, order: 2, pace: 1, social: -1 } },
      { id: "4b", t: "门口排着本地人、香气直往鼻子里钻的小吃摊。", w: { social: 3, bond: 2, pace: -1, explore: 1 } },
      { id: "4c", t: "摆着黑胶、旧明信片和绝版画册的巷子小店。", w: { aesthetic: 3, emotion: 2, social: -2, pace: -2 } },
      { id: "4d", t: "天桥拐角，视野突然打开、能望见整片落日的地方。", w: { explore: 3, autonomy: 2, aesthetic: 2, pace: -1 } }
    ]
  },
  {
    id: 5,
    c: 1,
    type: "intuition",
    q: "以下四种声音里，哪一种最容易让你瞬间安静下来？",
    o: [
      { id: "5a", t: "远处轮渡的汽笛声，混着风吹过海面的白噪音。", w: { explore: 2, pace: -3, autonomy: 2, aesthetic: 1 } },
      { id: "5b", t: "厨房里砂锅咕嘟冒泡，夹杂着客厅隐约的聊天声。", w: { bond: 3, social: 2, pace: -2, emotion: 1 } },
      { id: "5c", t: "深夜敲击键盘的节奏声，世界安静得只剩自己。", w: { order: 3, autonomy: 3, social: -2, pace: 2 } },
      { id: "5d", t: "雨点打在老木窗和屋檐上，疏疏密密没有尽头。", w: { emotion: 3, aesthetic: 2, social: -2, pace: -2 } }
    ]
  },

  /* ===== 第二章：你与生活的距离 (Q6-Q10) ===== */
  {
    id: 6,
    c: 2,
    type: "real",
    q: "原本安排得明明白白的周末突然被一件事打乱，你的第一反应是？",
    o: [
      { id: "6a", t: "先深呼吸，五分钟内把剩余时间重新排成备选方案。", w: { order: 4, pace: 2, autonomy: 1, emotion: -1 } },
      { id: "6b", t: "有点烦，干脆彻底摆烂，去吃顿好的把坏心情抵消。", w: { pace: -3, bond: 1, order: -3, social: 1 } },
      { id: "6c", t: "反倒冒出一点新鲜感，顺着意外去看看会发生什么。", w: { explore: 4, order: -2, pace: 1, autonomy: 1 } },
      { id: "6d", t: "嘴上说没关系，心里其实闷了一整晚才慢慢消化。", w: { emotion: 3, order: 1, social: -2, bond: 1 } }
    ]
  },
  {
    id: 7,
    c: 2,
    type: "real",
    q: "连续忙完一阵高压工作后，哪种“放假”真的能让你满血复活？",
    o: [
      { id: "7a", t: "订一张说走就走的机票，去有风有海的地方晒太阳。", w: { explore: 3, pace: -2, social: 1, autonomy: 2 } },
      { id: "7b", t: "关掉通知睡到自然醒，在家里把积攒的片单慢慢看完。", w: { social: -3, pace: -2, autonomy: 2, aesthetic: 1 } },
      { id: "7c", t: "约上最熟的朋友吃顿大餐、逛到深夜，彻底热闹一场。", w: { social: 4, bond: 3, pace: 1, emotion: 1 } },
      { id: "7d", t: "把房间彻底整理一遍，列好下阶段计划才觉得踏实。", w: { order: 4, autonomy: 2, pace: 2, emotion: -1 } }
    ]
  },
  {
    id: 8,
    c: 2,
    type: "intuition",
    q: "哪种状态会让你比“太忙”更感到焦虑？",
    o: [
      { id: "8a", t: "日子一眼望到头，三年后的自己和今天毫无区别。", w: { explore: 4, pace: 2, autonomy: 2, order: -1 } },
      { id: "8b", t: "事情失去掌控感，不知道下一步该往哪里用力。", w: { order: 4, pace: 2, autonomy: 1, explore: -1 } },
      { id: "8c", t: "身边人来人往，却找不到一个能说真话的人。", w: { bond: 4, emotion: 3, social: 1, autonomy: -1 } },
      { id: "8d", t: "一直在赶路和应付别人，连好好看次日落的心情都没了。", w: { aesthetic: 3, pace: -3, emotion: 2, autonomy: 1 } }
    ]
  },
  {
    id: 9,
    c: 2,
    type: "real",
    q: "深夜失眠翻来覆去时，脑海里最常冒出来的念头是？",
    o: [
      { id: "9a", t: "复盘白天没做好的细节，顺便算算接下来的目标。", w: { order: 3, pace: 2, emotion: 1, autonomy: 1 } },
      { id: "9b", t: "“要不哪天干脆换座城市，去没人认识的地方重启？”", w: { explore: 3, autonomy: 3, order: -2, social: -1 } },
      { id: "9c", t: "想起某个没来得及说清的瞬间，或者一段遥远的画面。", w: { emotion: 4, aesthetic: 2, bond: 2, pace: -1 } },
      { id: "9d", t: "“别想了，明天早上到底吃豆浆油条还是牛肉面？”", w: { pace: -3, social: 2, emotion: -2, order: -1 } }
    ]
  },
  {
    id: 10,
    c: 2,
    type: "real",
    q: "面对一个诱人但风险不小的机会，你通常会怎么迈出第一步？",
    o: [
      { id: "10a", t: "先把最坏结果和退路算清楚，能兜底就果断上。", w: { order: 3, autonomy: 2, pace: 2, explore: 1 } },
      { id: "10b", t: "只要心里隐隐发热，就先跳进去再边走边学。", w: { explore: 4, pace: 3, order: -2, social: 1 } },
      { id: "10c", t: "找两个信任的人聊聊，听完他们的看法再做决定。", w: { bond: 3, social: 2, emotion: 1, autonomy: -2 } },
      { id: "10d", t: "反复问自己：这件事是别人觉得好，还是我真的想要？", w: { autonomy: 3, aesthetic: 2, emotion: 2, pace: -2 } }
    ]
  },

  /* ===== 第三章：藏在人群里的你 (Q11-Q15) ===== */
  {
    id: 11,
    c: 3,
    type: "relation",
    q: "当一个人真正了解你之后，最可能惊讶于哪一点？",
    o: [
      { id: "11a", t: "原来你表面云淡风轻，内心其实比谁都敏感。", w: { emotion: 4, aesthetic: 2, social: -1, bond: 1 } },
      { id: "11b", t: "原来你看着随和，对人生却有着很强的野心和标准。", w: { order: 3, pace: 3, autonomy: 2, emotion: -1 } },
      { id: "11c", t: "原来你那么独立，骨子里其实也很怕被丢下。", w: { bond: 4, emotion: 3, autonomy: 1, social: 0 } },
      { id: "11d", t: "原来你并没有看起来那么需要热闹和陪伴。", w: { autonomy: 4, social: -3, explore: 1, bond: -2 } }
    ]
  },
  {
    id: 12,
    c: 3,
    type: "relation",
    q: "在聚会或团建里，你通常处于哪种最舒服的位置？",
    o: [
      { id: "12a", t: "自然而然接住冷场，让桌上的每个人都聊得开心。", w: { social: 4, bond: 2, emotion: 1, pace: 1 } },
      { id: "12b", t: "挑一个聊得来的人坐角落，把一件事聊透。", w: { bond: 2, social: -2, emotion: 2, aesthetic: 1 } },
      { id: "12c", t: "微笑听大家说，心里像开了观察模式在看人间剧场。", w: { autonomy: 3, emotion: 1, social: -2, aesthetic: 2 } },
      { id: "12d", t: "玩到兴头很投入，但电量一到点就准时撤退。", w: { autonomy: 2, order: 2, social: 1, pace: 1 } }
    ]
  },
  {
    id: 13,
    c: 3,
    type: "relation",
    q: "你表达“我真的很在意你”时，最常见的方式是什么？",
    o: [
      { id: "13a", t: "记住对方随口提过的小事，在某个普通日子兑现。", w: { emotion: 3, bond: 3, aesthetic: 2, pace: -1 } },
      { id: "13b", t: "帮对方把麻烦事直接理顺解决，给足实在的支撑。", w: { order: 3, bond: 2, pace: 2, emotion: -1 } },
      { id: "13c", t: "把对方拉进自己的快乐里，分享好吃好玩和所有奇思妙想。", w: { social: 3, explore: 2, bond: 2, pace: 1 } },
      { id: "13d", t: "卸下防备，愿意把最安静、最脆弱的时刻留给对方。", w: { autonomy: 2, bond: 3, emotion: 3, social: -2 } }
    ]
  },
  {
    id: 14,
    c: 3,
    type: "relation",
    q: "一段关系里，哪种小细节最容易让你悄悄退后一步？",
    o: [
      { id: "14a", t: "对方总是敷衍打断，对情绪和审美毫无察觉。", w: { aesthetic: 3, emotion: 3, bond: 1, social: -1 } },
      { id: "14b", t: "没有边界感，什么事都要替你安排或逼你立刻表态。", w: { autonomy: 4, explore: 2, bond: -1, order: -1 } },
      { id: "14c", t: "答应的事反复落空，凡事没有章法也不愿负责。", w: { order: 4, pace: 1, autonomy: 1, emotion: -1 } },
      { id: "14d", t: "冷暴力或刻意疏离，让你觉得自己不被需要。", w: { bond: 4, emotion: 2, social: 2, autonomy: -1 } }
    ]
  },
  {
    id: 15,
    c: 3,
    type: "relation",
    q: "如果一段关系最理想的样子是一幅画面，你更偏爱哪一种？",
    o: [
      { id: "15a", t: "各忙各的事，但一抬头就能接住彼此的眼神。", w: { autonomy: 3, bond: 2, order: 1, pace: -1 } },
      { id: "15b", t: "一起去没去过的国家迷路，把所有狼狈变成笑谈。", w: { explore: 4, social: 2, bond: 2, pace: 1 } },
      { id: "15c", t: "晚饭后散步买菜、看剧斗嘴，把平凡日子过得热乎。", w: { bond: 3, pace: -3, social: 2, order: -1 } },
      { id: "15d", t: "彼此旗鼓相当，在各自领域闪闪发光又互相托底。", w: { order: 3, pace: 3, autonomy: 2, explore: 1 } }
    ]
  },

  /* ===== 第四章：你向往的另一种人生 (Q16-Q20) ===== */
  {
    id: 16,
    c: 4,
    type: "real",
    q: "突然获得一笔足够生活一年的间隔年资金，你会怎么用？",
    o: [
      { id: "16a", t: "在海边或山脚租间带院子的房子，晒太阳、做饭、发呆。", w: { pace: -4, explore: 2, autonomy: 2, order: -2 } },
      { id: "16b", t: "去一座国际大都市进修，把一直想做的个人项目落地。", w: { pace: 4, order: 3, autonomy: 2, explore: 2 } },
      { id: "16c", t: "沿着海岸线和铁路慢慢走，拍照片、写笔记、遇见陌生人。", w: { explore: 4, aesthetic: 3, pace: -1, social: 1 } },
      { id: "16d", t: "在有老街和四季的城里住下来，学门手艺，过规律小日子。", w: { aesthetic: 3, pace: -3, emotion: 2, order: 1 } }
    ]
  },
  {
    id: 17,
    c: 4,
    type: "parallel",
    q: "如果今晚有一班列车可以带你去任何地方，你希望它开往哪里？",
    o: [
      { id: "17a", t: "一个灯火亮着、有人等我推门回家的熟悉地方。", w: { bond: 4, pace: -2, emotion: 2, explore: -2 } },
      { id: "17b", t: "一个没人知道我过去、可以彻底重新开始的地方。", w: { explore: 4, autonomy: 3, social: -1, order: -1 } },
      { id: "17c", t: "一个我曾经遗憾错过、想再认真过一遍的夏天。", w: { emotion: 4, aesthetic: 3, pace: -2, bond: 1 } },
      { id: "17d", t: "一个更大更亮的舞台，离我真正想成为的人更近一步。", w: { pace: 3, order: 3, explore: 2, autonomy: 2 } }
    ]
  },
  {
    id: 18,
    c: 4,
    type: "parallel",
    q: "平行世界里你开了家只属于自己的小店，它会是什么模样？",
    o: [
      { id: "18a", t: "藏在老巷里的独立书店兼胶片馆，雨天打八折。", w: { aesthetic: 4, social: -2, emotion: 2, pace: -2 } },
      { id: "18b", t: "凌晨还亮着灯的深夜酒馆，专收城市里不肯睡的灵魂。", w: { social: 3, explore: 2, emotion: 2, pace: 2 } },
      { id: "18c", t: "面向大海的早午餐咖啡馆，阳光和咸风可以免费续杯。", w: { pace: -3, social: 2, explore: 2, aesthetic: 2 } },
      { id: "18d", t: "设计感极强、每天只接待预约客人的精品买手工作室。", w: { order: 3, aesthetic: 3, autonomy: 3, pace: 1 } }
    ]
  },
  {
    id: 19,
    c: 4,
    type: "parallel",
    q: "如果允许你借走一种“超能力”度过今年，你会挑哪一个？",
    o: [
      { id: "19a", t: "随时暂停时间一小时，独自把落日和思绪都看完。", w: { aesthetic: 3, pace: -3, autonomy: 2, emotion: 2 } },
      { id: "19b", t: "一眼看穿复杂局势，把人生每个关键选择都走准。", w: { order: 4, pace: 3, autonomy: 2, emotion: -2 } },
      { id: "19c", t: "任意门，下班五分钟就能站在另一半球的街头吹风。", w: { explore: 4, pace: 1, autonomy: 2, order: -2 } },
      { id: "19d", t: "让身边在意的人永远健康、松弛，不必为生活发愁。", w: { bond: 4, social: 2, emotion: 2, pace: -1 } }
    ]
  },
  {
    id: 20,
    c: 4,
    type: "real",
    q: "关于“理想的一天”，哪种结尾会让你睡觉前觉得“今天真值”？",
    o: [
      { id: "20a", t: "攻克了一件很有挑战的事，顺手奖励自己一场深夜兜风。", w: { pace: 3, order: 3, explore: 1, autonomy: 2 } },
      { id: "20b", t: "和朋友从黄昏聊到路灯全亮，笑得脸颊发酸。", w: { social: 4, bond: 3, pace: -1, emotion: 1 } },
      { id: "20c", t: "拍到一张很满意的照片，读完半本书，什么也没耽误。", w: { aesthetic: 3, pace: -2, autonomy: 2, order: 1 } },
      { id: "20d", t: "走了一条从没走过的路，在海风或晚风里听完整张专辑。", w: { explore: 3, autonomy: 3, pace: -2, aesthetic: 2 } }
    ]
  },

  /* ===== 第五章：你没有说出口的愿望 (Q21-Q25) ===== */
  {
    id: 21,
    c: 5,
    type: "intuition",
    q: "如果可以永久保留一种感觉，你会把哪一种装进时间胶囊？",
    o: [
      { id: "21a", t: "被人坚定选择、不必反复试探的安心。", w: { bond: 4, emotion: 3, pace: -1, autonomy: -1 } },
      { id: "21b", t: "行李箱合上、登机口亮起时那股即将出发的期待。", w: { explore: 4, pace: 2, autonomy: 2, order: -1 } },
      { id: "21c", t: "咬牙完成一件难事后，世界终于向你敞开的笃定。", w: { order: 4, pace: 3, autonomy: 2, emotion: -1 } },
      { id: "21d", t: "不用向任何人解释自己，彻底自在呼吸的轻盈。", w: { autonomy: 4, pace: -3, social: -2, aesthetic: 1 } }
    ]
  },
  {
    id: 22,
    c: 5,
    type: "real",
    q: "你手机相册里，哪一类照片其实攒得最多却很少发出去？",
    o: [
      { id: "22a", t: "不同城市的天空、落日、树影和没人注意的街角。", w: { aesthetic: 4, emotion: 2, social: -2, pace: -2 } },
      { id: "22b", t: "热气腾腾的夜宵、聚餐合照和让人笑出声的瞬间。", w: { social: 4, bond: 3, pace: -1, emotion: 1 } },
      { id: "22c", t: "凌晨下班的空街道、屏幕截图和阶段性成果记录。", w: { order: 3, pace: 3, autonomy: 2, emotion: 1 } },
      { id: "22d", t: "车窗外掠过的山海、公路和某个临时起意的远方。", w: { explore: 4, autonomy: 2, aesthetic: 2, pace: -1 } }
    ]
  },
  {
    id: 23,
    c: 5,
    type: "intuition",
    q: "如果一生只能带走一样“看不见的底牌”，你会选择什么？",
    o: [
      { id: "23a", t: "无论跌到哪里，都能迅速站起来重新掌控局面的清醒。", w: { order: 3, autonomy: 3, pace: 2, emotion: -1 } },
      { id: "23b", t: "永远对美、细微光影和生活细节保持心动的感知力。", w: { aesthetic: 4, emotion: 3, pace: -2, order: -1 } },
      { id: "23c", t: "走遍世界依然敢爱敢恨、不怕重头再来的热忱。", w: { explore: 3, social: 2, pace: 2, bond: 1 } },
      { id: "23d", t: "哪怕一个人待在世界尽头，也能把自己照顾得很好的松弛。", w: { autonomy: 3, pace: -3, social: -2, explore: 1 } }
    ]
  },
  {
    id: 24,
    c: 5,
    type: "ultimate",
    q: "假如收到一封来自十年后的自己的信，你最想先看哪一句？",
    o: [
      { id: "24a", t: "“你最后没有将就，真的活成了自己喜欢的样子。”", w: { autonomy: 4, aesthetic: 2, explore: 2, order: 1 } },
      { id: "24b", t: "“那些你舍不得放手的人，现在依然在你身边。”", w: { bond: 4, emotion: 3, social: 2, pace: -1 } },
      { id: "24c", t: "“你终于拥有了不被任何人牵制的自由和旷野。”", w: { explore: 4, autonomy: 3, pace: -2, order: -2 } },
      { id: "24d", t: "“当年咬牙坚持的那件事，后来真的开出了花。”", w: { order: 4, pace: 3, autonomy: 2, emotion: 1 } }
    ]
  },
  {
    id: 25,
    c: 5,
    type: "ultimate",
    q: "最后一题：如果此刻可以给自己留一句不需要解释的话，你会写下？",
    o: [
      { id: "25a", t: "“慢一点也没关系，我本来就不是为了赶路而来的。”", w: { pace: -4, aesthetic: 2, emotion: 2, order: -2 } },
      { id: "25b", t: "“世界这么大，我绝不把人生困在一种标准答案里。”", w: { explore: 4, autonomy: 3, pace: 1, order: -1 } },
      { id: "25c", t: "“我会把自己照顾好，然后去见所有想见的风景和人。”", w: { bond: 3, social: 2, order: 2, pace: 1 } },
      { id: "25d", t: "“不必向谁证明，我心里有自己的秩序和方向。”", w: { order: 3, autonomy: 4, pace: 2, social: -2 } }
    ]
  }
];
