/* ========= 灵魂城市档案 V3.0 · 8 维计算、个性化生成与城市配对引擎 ========= */
(function () {
  const DIMS = ["social", "emotion", "order", "explore", "bond", "aesthetic", "autonomy", "pace"];

  const DIM_META = {
    social:    { name: "社交能量", low: "独处自洽", high: "人群热忱", color: "#fb923c" },
    emotion:   { name: "情绪敏感度", low: "冷静抽离", high: "细腻共情", color: "#f472b6" },
    order:     { name: "秩序掌控", low: "随性流动", high: "清晰笃定", color: "#60a5fa" },
    explore:   { name: "探索欲", low: "安稳深耕", high: "向往未知", color: "#38bdf8" },
    bond:      { name: "情感连接", low: "留白边界", high: "深层归属", color: "#f59e0b" },
    aesthetic: { name: "审美想象", low: "务实直接", high: "诗意敏锐", color: "#a78bfa" },
    autonomy:  { name: "精神独立", low: "柔和共振", high: "自我主导", color: "#34d399" },
    pace:      { name: "生活节奏", low: "舒缓留白", high: "高能向前", color: "#818cf8" }
  };

  /* 精确解析计算 25 题在 8 个维度上的理论均值与标准差，保证标准化后 8 维完全均衡无偏 */
  function computeAnalyticalStats(questions) {
    const mean = {};
    const std = {};
    DIMS.forEach(d => {
      let m = 0;
      let v = 0;
      questions.forEach(q => {
        const vals = q.o.map(o => (o.w && o.w[d]) || 0);
        const qm = vals.reduce((a, b) => a + b, 0) / vals.length;
        const qv = vals.reduce((a, b) => a + (b - qm) * (b - qm), 0) / vals.length;
        m += qm;
        v += qv;
      });
      mean[d] = m;
      std[d] = Math.sqrt(v) || 1;
    });
    return { mean, std };
  }

  /* 从答案数组计算 8 维 0-100 标准化得分（确定性：相同答案必出相同结果） */
  function computeDimensionProfile(answers, questions) {
    const raw = {};
    DIMS.forEach(d => { raw[d] = 0; });

    questions.forEach((q, idx) => {
      const chosenId = answers[idx];
      if (!chosenId) return;
      const opt = q.o.find(o => o.id === chosenId);
      if (!opt || !opt.w) return;
      DIMS.forEach(d => {
        raw[d] += (opt.w[d] || 0);
      });
    });

    const { mean, std } = computeAnalyticalStats(questions);
    const scores = {};
    DIMS.forEach(d => {
      const z = (raw[d] - mean[d]) / std[d];
      const pct = Math.round(50 + z * 18);
      scores[d] = Math.max(6, Math.min(94, pct));
    });
    return { raw, scores };
  }

  /* 12 座城市多维匹配（中心化余弦相似度 + 欧氏距离融合，保证每座城市均衡可达且区分度高） */
  function rankCities(userScores, cities) {
    const list = Object.values(cities).map(city => {
      let sqDiff = 0;
      let dot = 0;
      let normU = 0;
      let normC = 0;
      DIMS.forEach(d => {
        const u = userScores[d] - 50;
        const c = city.vector[d] - 50;
        const diff = u - c;
        sqDiff += diff * diff;
        dot += u * c;
        normU += u * u;
        normC += c * c;
      });
      const rmse = Math.sqrt(sqDiff / DIMS.length);
      const distSim = Math.max(0, 100 - rmse * 1.4);
      const cosSim = (normU > 0 && normC > 0)
        ? ((dot / (Math.sqrt(normU) * Math.sqrt(normC))) + 1) * 50
        : 50;
      const affinity = cosSim * 0.65 + distSim * 0.35;
      return { id: city.id, affinity, rmse, city };
    });

    list.sort((a, b) => {
      if (Math.abs(b.affinity - a.affinity) > 0.0001) return b.affinity - a.affinity;
      return a.id.localeCompare(b.id);
    });
    return list;
  }

  /* 基于真实主次亲和度计算双城占比（保证真实比例且加和 100%） */
  function computeDualShare(primaryAff, hiddenAff) {
    const p = Math.max(10, primaryAff);
    const h = Math.max(10, hiddenAff);
    // 用 softmax-like 温控拉开自然梯度，仍严格由真实匹配度决定
    const gap = Math.max(0, p - h);
    const pShare = Math.min(78, Math.max(52, Math.round(52 + gap * 1.35)));
    return { primaryShare: pShare, hiddenShare: 100 - pShare };
  }

  /* 提炼用户最突出的 2 个高维和 1 个反差维，用于个性化文案组装 */
  function extractSignatureTraits(scores) {
    const ordered = DIMS.map(d => ({ d, v: scores[d], dev: scores[d] - 50 }))
      .sort((a, b) => Math.abs(b.dev) - Math.abs(a.dev));
    const topHigh = DIMS.map(d => ({ d, v: scores[d] })).sort((a, b) => b.v - a.v);
    const topLow = DIMS.map(d => ({ d, v: scores[d] })).sort((a, b) => a.v - b.v);
    return { ordered, topHigh, topLow };
  }

  /* 个性化「一句话说透你」：结合主城市 + 隐藏城市特征 + 得分反差 */
  function buildPersonalizedOneLiner(primary, hidden, scores) {
    if (primary.contrastLines && primary.contrastLines[hidden.id]) {
      return primary.contrastLines[hidden.id];
    }
    if (scores.order >= 62 && scores.pace <= 44) {
      return `你向往${primary.name}式的从容呼吸，却在心底给自己画好了不容偏离的底线。`;
    }
    if (scores.explore >= 62 && scores.bond >= 60) {
      return `你总想买一张通往远方的车票，可真正让你安心的，是知道有人在灯下等你回来。`;
    }
    if (scores.autonomy >= 65 && scores.emotion >= 60) {
      return `你习惯把所有情绪调成静音自己消化，却会对一句真正听懂你的话记住很久。`;
    }
    if (scores.social <= 42 && scores.aesthetic >= 62) {
      return `你在人群里话不算多，但脑海里早就为每个路过的黄昏配好了背景音乐。`;
    }
    if (scores.pace >= 62 && scores.emotion >= 58) {
      return `你跑得比大多数人都快，只是偶尔在红灯停下来那十秒，也会突然想找个地方歇口气。`;
    }
    return primary.tagline;
  }

  /* 个性化「你的隐藏人格」：主城市 + 隐藏城市 + 真实维度反差组合，避免同城千篇一律 */
  function buildHiddenAnalysis(primary, hidden, dualShare, scores) {
    const pName = primary.name;
    const hName = hidden.name;
    const pShare = dualShare.primaryShare;
    const hShare = dualShare.hiddenShare;

    const intro = `在你的作答里，主底色指向【${pName}】（占比 ${pShare}%），但潜藏在第二层的【${hName}】（占比 ${hShare}%）同样清晰。`;

    // 根据主次差异自动拼接有真实反差感的中间段
    const diffs = DIMS.map(d => ({ d, delta: hidden.vector[d] - primary.vector[d] }))
      .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
    const mainContrast = diffs[0].d;

    const contrastMap = {
      order: hidden.vector.order > primary.vector.order
        ? `表面上你像${pName}一样从容随性，其实你对生活有着一套不轻易外露的秩序。你可以安心浪费一个下午，却很难允许人生彻底失控；很多个无人打扰的深夜，你早就悄悄把退路和下一步都排演过一遍。`
        : `别人总觉得你像${pName}那样井井有条、滴水不漏，只有你自己知道，你心里藏着一块想随时逃离日程表的自留地。你并不是真的热爱紧绷，只是习惯先把事情扛稳，才放心让自己松一口气。`,
      pace: hidden.vector.pace > primary.vector.pace
        ? `你喜欢${pName}式的缓慢与质感，可骨子里并不甘心永远停在原地。那 ${hShare}% 的${hName}一直在提醒你：既要有心情欣赏今天的落日，也要有能力稳稳握住明天的选择权。`
        : `你平时像${pName}一样节奏明快、执行力在线，但真正让你感到幸福的，往往不是赶完所有待办，而是像${hName}那样，偶尔允许自己什么都不证明，纯粹虚度半天光阴。`,
      social: hidden.vector.social > primary.vector.social
        ? `你习惯像${pName}一样把边界守得很干净，看似不太需要热闹；可一旦遇到真正同频的人，你体内的${hName}就会亮起来——你并不是讨厌人群，只是不愿把热情耗在寒暄上。`
        : `你在熟人面前带着${pName}式的热络与好相处，很少让人觉得有距离；但散场之后，你需要一段彻底属于${hName}的静音时间，关掉所有消息提示，把被人群借走的电量一点点收回来。`,
      explore: hidden.vector.explore > primary.vector.explore
        ? `你珍惜${pName}给你的安稳与质感，但心里始终留着一扇面向未知的窗。每当生活变得过于重复，那 ${hShare}% 的${hName}就会蠢蠢欲动，推着你去换一条路走、看一片新海。`
        : `你身上有${pName}那种敢出发、不设限的冲劲，可走到某个疲惫的节点，你也会格外向往${hName}那样固定的小店、熟悉的路灯和不必再重新介绍自己的踏实。`,
      bond: hidden.vector.bond > primary.vector.bond
        ? `你表现得像${pName}一样清醒独立，很少把依赖挂在嘴边；可那 ${hShare}% 的${hName}暴露了你柔软的另一面——你依然期待有一个人，能看穿你的逞强，不必等你开口就递来一杯热茶。`
        : `你像${pName}一样重情重义、在乎身边人的感受，但内心深处仍保留着${hName}式的清醒边界：你可以为喜欢的人让步，却始终需要一块只属于自己的精神领地。`,
      emotion: hidden.vector.emotion > primary.vector.emotion
        ? `外人看你带着${pName}的克制与体面，以为你很少被小事左右；其实${hName}赋予了你极细的感受力，一句语气里的停顿、一场黄昏的变色，都能在你心里停留很久。`
        : `你像${pName}一样共情力强、感知细腻，但关键时刻，那 ${hShare}% 的${hName}会迅速拉你抽离出来——你可以感性一阵子，却不会任由情绪替你做决定。`,
      aesthetic: hidden.vector.aesthetic > primary.vector.aesthetic
        ? `你做事讲究${pName}般的实在与落地，但在无人察觉的角落里，你藏着${hName}式的讲究与浪漫：一只顺手的杯子、一首刚好的歌，就能把你从平庸的一天里捞出来。`
        : `你拥有${pName}的细腻审美与想象力，同时又带着${hName}的务实底色——你既看得见远方的光，也懂得先把眼前的一餐一饭过好。`,
      autonomy: hidden.vector.autonomy > primary.vector.autonomy
        ? `你平时像${pName}一样温和好说话，似乎很容易顺着大家的意思走；可一旦触及核心选择，那 ${hShare}% 的${hName}会立刻上线，你比任何人想象中都更有主见。`
        : `你习惯像${pName}一样自己拿主意、扛下所有事，但心里偶尔也希望像${hName}那样，在一个足够可靠的人面前，暂时把方向盘交给对方一会儿。`
    };

    const closing = scores.autonomy >= 58
      ? `这两种气质并不冲突，正是它们让你既能稳住自己的节奏，又不会活成单一的样本。`
      : `正是这种一明一暗的拉扯，让你在不同阶段总能长出新的层次。`;

    return {
      headline: `${pShare}% 的${pName}，${hShare}% 的${hName}`,
      contrastQuote: hidden.hiddenQuote || primary.hiddenQuote,
      paragraphs: [intro, contrastMap[mainContrast] || contrastMap.order, closing]
    };
  }

  /* 个性化疲惫补充句（结合最高压力维度） */
  function buildPersonalizedFatigue(primary, scores) {
    const extras = [];
    if (scores.order >= 64) {
      extras.push("当事情反复临时变动、计划一再被打乱时，你的耐心会消耗得特别快。");
    } else if (scores.explore >= 64) {
      extras.push("连续几周都在重复同样的路线与话题时，你会明显感到一种说不清的窒息感。");
    }
    if (scores.emotion >= 64 && scores.social <= 48) {
      extras.push("哪怕只是参加一场不算累的聚会，只要全程都在顾及气氛，回家后也会想彻底失联一整晚。");
    } else if (scores.bond >= 64) {
      extras.push("当你认真付出回应，却只换来轻飘飘的敷衍时，那股失落会比忙碌本身更耗人。");
    } else if (scores.autonomy >= 66) {
      extras.push("被别人替你做决定，或者被迫解释自己的生活方式时，你会本能地想把门关上。");
    }
    return primary.fatigue + (extras.length ? " " + extras[0] : "");
  }

  /* 生成 3 种风格专属分享文案（严格不含兑换码或可绕过付费的链接） */
  function buildShareCaptions(primary, hidden, dualShare, nickname) {
    const who = nickname ? `${nickname}的` : "我的";
    const pName = primary.name;
    const hName = hidden.name;
    const hShare = dualShare.hiddenShare;
    const pColor = primary.palette[0].name;
    const oneLiner = primary.shortWhisper || primary.tagline;

    return {
      poetic: {
        label: "浪漫文艺版",
        text: `测出${who}灵魂城市是【${pName} · ${primary.archetype}】，心里还藏着 ${hShare}% 的【${hName}】。“${oneLiner}” 如果你的灵魂也是一座城，会在哪里？`
      },
      playful: {
        label: "轻松有趣版",
        text: `测出来我是【${pName}】（含 ${hShare}% ${hName} 成分），合理得离谱——${primary.playfulLine} 你觉得我像这座城吗？`
      },
      minimal: {
        label: "简短高级版",
        text: `灵魂坐标：${pName} (${primary.en}) · ${primary.archetype}｜底色：${pColor}｜隐藏成分：${hShare}% ${hName}。`
      }
    };
  }

  /* 12 × 12 城市趣味配对引擎（无需采集朋友隐私，纯本地维度运算） */
  function generateCityPairing(cityA, cityB) {
    if (!cityA || !cityB) return null;
    if (cityA.id === cityB.id) {
      return {
        title: `${cityA.name} × ${cityB.name}`,
        badge: "镜像同频 · 双倍共振",
        resonance: `你们共享同一种呼吸频率——对生活的讲究、对边界的分寸，甚至连突然想安静一会儿的时机都惊人地一致。`,
        contrast: `唯一的“小麻烦”是你们都太懂彼此的克制，偶尔谁也不肯先打破沉默，反倒把想说的话都留在了心里。`,
        activities: [
          `挑一个不赶行程的周末，去彼此收藏已久的小店坐一下午`,
          `不用刻意找话题，各自戴着耳机散步也能觉得很安心`,
          `交换一份“最近拯救过我的歌单或电影清单”`
        ],
        quote: `“遇见你，就像在异乡街头突然听见一句熟悉的口音。”`
      };
    }

    // 找出最接近的维度（同频之处）与差异最大的维度（有趣反差）
    const pairs = DIMS.map(d => ({
      d,
      avg: (cityA.vector[d] + cityB.vector[d]) / 2,
      diff: Math.abs(cityA.vector[d] - cityB.vector[d]),
      aVal: cityA.vector[d],
      bVal: cityB.vector[d]
    }));
    const closest = pairs.slice().sort((x, y) => x.diff - y.diff)[0];
    const farthest = pairs.slice().sort((x, y) => y.diff - x.diff)[0];

    const resTexts = {
      aesthetic: `你们都对美和细节有着敏锐雷达，路过一束光、一家小店，常常不用开口就同时举起手机。`,
      bond: `你们都很看重关系里的真诚，比起表面的热闹，更珍惜那种“有事一定在”的踏实感。`,
      autonomy: `你们都懂得给彼此留白，在一起很舒服，分开各自忙碌时也不会产生多余的内耗。`,
      explore: `你们骨子里都藏着对世界的好奇心，只要一方提议“去看看”，另一方多半已经开始查路线。`,
      order: `你们在做事节奏与分寸感上很合拍，约好的事很少落空，一起规划旅行几乎不会吵架。`,
      emotion: `你们都能精准接住对方的情绪微澜，很多不用说透的心事，一个眼神就能听懂七八分。`,
      pace: `你们对时间流速的偏好相近，不会一个急着赶路、另一个还在原地发呆，同行格外省心。`,
      social: `你们在社交电量上步调一致，不管是扎进人群还是提前撤退，总能默契地站在同一边。`
    };

    const conTexts = {
      pace: `${cityA.vector.pace > cityB.vector.pace ? cityA.name : cityB.name}像装了加速器，总想把日子过得饱满高效；${cityA.vector.pace > cityB.vector.pace ? cityB.name : cityA.name}却提醒对方慢下来看看云。一个带着往前走，一个负责稳住心跳。`,
      order: `一个习惯把攻略和退路都安排妥当，另一个却偏爱临场发挥和意外惊喜——正好一个负责托底，一个负责制造故事。`,
      social: `一个在人群里自带聚光灯、轻松破冰，另一个习惯在旁边安静观察；同框时既不冷场，也不浮躁。`,
      explore: `一个擅长把熟悉的小日子过出质感，另一个总能带来远方的新鲜空气，让彼此的世界都不至于变窄。`,
      emotion: `一个敏感细腻、总能发现被忽略的温柔，另一个冷静清醒、关键时刻能把人从内耗里拉出来。`,
      autonomy: `一个更看重彼此黏在一起的温度，另一个需要偶尔退回自己的角落——学会尊重这种节奏差，反而会让关系更长久。`,
      bond: `一个表达在意直接而热烈，另一个把深情藏在克制的细节里，读懂彼此的“语言系统”后格外动人。`,
      aesthetic: `一个沉迷氛围与浪漫，一个讲究实在与落地，一个负责造梦，一个负责把梦变成能住进去的日常。`
    };

    const badge = farthest.diff >= 35
      ? "反差互补 · 互相照亮"
      : (closest.diff <= 14 ? "灵魂同频 · 默契搭档" : "微妙共振 · 越处越上头");

    const activities = [
      `来一场“一半听${cityA.name}安排、一半由${cityB.name}即兴”的双城主题周末`,
      `在黄昏时分找一家有视野的小馆，聊聊各自最想重来或最期待的旅行`,
      `互拍一组对方眼中的“城市胶片”，看看你们镜头里的彼此有多不一样`
    ];

    const quote = farthest.diff >= 35
      ? `“${cityA.name}遇见${cityB.name}，像一场精心设计的意外——你补全了我没走过的那半程风景。”`
      : `“${cityA.name}与${cityB.name}并肩走着，连沉默都像同一首配乐里的休止符。”`;

    return {
      title: `${cityA.name} × ${cityB.name}`,
      badge,
      resonance: resTexts[closest.d],
      contrast: conTexts[farthest.d],
      activities,
      quote
    };
  }

  /* 主入口：根据完整答案生成全部个性化报告数据 */
  function evaluateResult(answers, nickname) {
    const questions = window.SOUL_QUESTIONS;
    const cities = window.SOUL_CITIES;
    const { raw, scores } = computeDimensionProfile(answers, questions);
    const ranked = rankCities(scores, cities);

    const primaryEntry = ranked[0];
    const hiddenEntry = ranked[1];
    const primary = primaryEntry.city;
    const hidden = hiddenEntry.city;

    const dualShare = computeDualShare(primaryEntry.affinity, hiddenEntry.affinity);
    const traits = extractSignatureTraits(scores);
    const oneLiner = buildPersonalizedOneLiner(primary, hidden, scores);
    const hiddenAnalysis = buildHiddenAnalysis(primary, hidden, dualShare, scores);
    const fatigueText = buildPersonalizedFatigue(primary, scores);
    const shareCaptions = buildShareCaptions(primary, hidden, dualShare, nickname);

    const resonantCity = cities[primary.resonantId] || ranked[2].city;
    const complementCity = cities[primary.complementId] || ranked[ranked.length - 1].city;

    return {
      nickname: (nickname || "").trim(),
      scores,
      raw,
      ranked: ranked.slice(0, 5),
      primary,
      hidden,
      dualShare,
      traits,
      oneLiner,
      hiddenAnalysis,
      fatigueText,
      resonantCity,
      complementCity,
      shareCaptions,
      dimMeta: DIM_META,
      dims: DIMS
    };
  }

  window.SOUL_ENGINE = {
    DIMS,
    DIM_META,
    computeDimensionProfile,
    rankCities,
    evaluateResult,
    generateCityPairing,
    buildShareCaptions
  };
})();
