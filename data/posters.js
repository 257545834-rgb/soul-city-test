/* ========= 灵魂城市档案 V3.1 · 4 款主题配色高定 1080×1920 海报引擎 =========
 * 0: archive   城市人格档案（电影摄影 + 主题色光影建筑底图双层保障）
 * 1: palette   灵魂色彩卡（纯视觉高定色票艺术海报，流光色场 + 4 色标本）
 * 2: hidden    隐藏人格海报（双城主题色交融艺术海报，双圆交集 + 真实占比反差）
 * 3: postcard  城市来信明信片（温润纸质信笺 + 主题配色邮票风景画窗）
 */
(function () {
  const W = 1080;
  const H = 1920;
  const FONT_SANS = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif';
  const FONT_SERIF = '"Songti SC", "STSong", "Noto Serif SC", Georgia, serif';

  const POSTER_META = [
    { id: "archive",  label: "城市人格档案", sub: "杂志封面 · 完整档案" },
    { id: "palette",  label: "灵魂色彩卡",   sub: "高定色票 · 情绪色值" },
    { id: "hidden",   label: "隐藏人格海报", sub: "双城反差 · 真实占比" },
    { id: "postcard", label: "城市来信明信片", sub: "纸质信笺 · 旅行纪念" }
  ];

  function rr(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "#ffffff").replace("#", "");
    const full = clean.length === 3
      ? clean.split("").map(c => c + c).join("")
      : clean.padEnd(6, "0").slice(0, 6);
    const n = parseInt(full, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function drawCoverImage(ctx, img, x, y, w, h, zoom = 1) {
    if (!img || !img.naturalWidth) return false;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(w / iw, h / ih) * zoom;
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = x + (w - dw) / 2;
    const dy = y + (h - dh) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
    return true;
  }

  /* 主题配色电影级艺术风景底图（确保任何时候无缺图空白，且配色严格贴合城市主题） */
  function drawThematicArtBackdrop(ctx, city, x, y, w, h) {
    const pal = city.palette;
    const c0 = pal[0].hex;
    const c1 = pal[1].hex;
    const c2 = pal[2].hex;
    const c3 = pal[3] ? pal[3].hex : city.theme.bodyBg;

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    // 1. 主题深邃暮色渐变基底
    const base = ctx.createLinearGradient(x, y, x + w * 0.35, y + h);
    base.addColorStop(0, c3);
    base.addColorStop(0.45, city.theme.bodyBg);
    base.addColorStop(1, "#07090e");
    ctx.fillStyle = base;
    ctx.fillRect(x, y, w, h);

    // 2. 多重主题色流光柔晕
    const glows = [
      { gx: x + w * 0.72, gy: y + h * 0.24, r: w * 0.72, color: hexToRgba(c0, 0.46) },
      { gx: x + w * 0.24, gy: y + h * 0.48, r: w * 0.65, color: hexToRgba(c1, 0.36) },
      { gx: x + w * 0.56, gy: y + h * 0.78, r: w * 0.58, color: hexToRgba(c2, 0.24) }
    ];
    glows.forEach(g => {
      const rg = ctx.createRadialGradient(g.gx, g.gy, 10, g.gx, g.gy, g.r);
      rg.addColorStop(0, g.color);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(x, y, w, h);
    });

    // 3. 建筑感极简圆月 / 落日与地平线剪影
    const sunX = x + w * 0.66;
    const sunY = y + h * 0.34;
    const sunR = Math.min(w, h) * 0.17;
    const sunGrad = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
    sunGrad.addColorStop(0, hexToRgba(c2, 0.78));
    sunGrad.addColorStop(0.55, hexToRgba(c0, 0.45));
    sunGrad.addColorStop(1, hexToRgba(c1, 0.08));
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fillStyle = sunGrad;
    ctx.fill();

    // 细金/主题色轨道弧线
    ctx.strokeStyle = hexToRgba(c2, 0.22);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 1.48, 0, Math.PI * 2);
    ctx.stroke();

    // 远景山影/海岸波浪叠层
    const horY = y + h * 0.56;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, horY + h * 0.04);
    ctx.bezierCurveTo(x + w * 0.26, horY - h * 0.07, x + w * 0.52, horY + h * 0.06, x + w, horY - h * 0.04);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(c3, 0.52);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, horY + h * 0.11);
    ctx.bezierCurveTo(x + w * 0.35, horY + h * 0.02, x + w * 0.72, horY + h * 0.14, x + w, horY + h * 0.05);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fillStyle = "rgba(8, 11, 16, 0.55)";
    ctx.fill();

    ctx.restore();
  }

  function wrapLines(ctx, text, maxW, maxLines) {
    const paragraphs = String(text || "").split("\n");
    const lines = [];
    for (let p = 0; p < paragraphs.length; p++) {
      const para = paragraphs[p];
      if (!para) {
        if (lines.length && lines.length < maxLines) lines.push("");
        continue;
      }
      let cur = "";
      for (const ch of Array.from(para)) {
        const test = cur + ch;
        if (ctx.measureText(test).width > maxW && cur) {
          lines.push(cur);
          cur = ch;
          if (lines.length >= maxLines) return lines;
        } else {
          cur = test;
        }
      }
      if (cur && lines.length < maxLines) lines.push(cur);
      if (lines.length >= maxLines) return lines;
    }
    return lines;
  }

  function drawWrapped(ctx, text, x, y, maxW, lineH, maxLines, align = "left") {
    const lines = wrapLines(ctx, text, maxW, maxLines);
    ctx.textAlign = align;
    lines.forEach((line, i) => {
      if (line) ctx.fillText(line, x, y + i * lineH);
    });
    return lines.length;
  }

  function drawTrackedText(ctx, text, x, y, tracking) {
    let cx = x;
    for (const ch of Array.from(text)) {
      ctx.fillText(ch, cx, y);
      cx += ctx.measureText(ch).width + tracking;
    }
    return cx - x;
  }

  function drawSubtleFrame(ctx, color = "rgba(255,255,255,0.20)") {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    rr(ctx, 36, 36, W - 72, H - 72, 28);
    ctx.stroke();
    ctx.restore();
  }

  /* ===== 海报 1：城市人格档案（摄影 + 主题光影底图双保障） ===== */
  function drawArchivePoster(ctx, payload, img) {
    const { primary, hidden, dualShare, oneLiner, nickname } = payload;
    const t = primary.theme;
    const rgb = t.vignetteRgb;

    // 先铺主题艺术底图，再叠真实摄影，绝无黑屏缺图
    drawThematicArtBackdrop(ctx, primary, 0, 0, W, H);
    drawCoverImage(ctx, img, 0, 0, W, H, 1.03);

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, `rgba(${rgb}, 0.78)`);
    grad.addColorStop(0.24, `rgba(${rgb}, 0.16)`);
    grad.addColorStop(0.50, `rgba(${rgb}, 0.08)`);
    grad.addColorStop(0.72, `rgba(${rgb}, 0.76)`);
    grad.addColorStop(1, `rgba(${rgb}, 0.96)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    drawSubtleFrame(ctx, hexToRgba(t.accent, 0.34));

    // 顶部栏
    ctx.fillStyle = "rgba(255,255,255,0.74)";
    ctx.font = `500 24px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, `SOUL ATLAS · ${primary.no}`, 82, 118, 4);

    const badgeText = nickname ? `FOR ${nickname.slice(0, 8)}` : `原型 · ${primary.archetype}`;
    ctx.font = `600 24px ${FONT_SANS}`;
    const bw = Math.min(360, ctx.measureText(badgeText).width + 52);
    ctx.save();
    rr(ctx, W - 82 - bw, 84, bw, 52, 26);
    ctx.fillStyle = t.accentSoft;
    ctx.fill();
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.fillText(badgeText, W - 82 - bw / 2, 118);
    ctx.restore();

    // 城市大标题
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 124px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText(primary.name, 78, 262);

    ctx.fillStyle = t.accent;
    ctx.font = `600 30px ${FONT_SANS}`;
    drawTrackedText(ctx, `${primary.en}  /  ${primary.archetype}`, 82, 318, 3);

    // 性格标签胶囊
    let tx = 82;
    const ty = 358;
    ctx.font = `500 24px ${FONT_SANS}`;
    primary.tags.slice(0, 4).forEach(tag => {
      const label = `# ${tag}`;
      const tw = ctx.measureText(label).width + 38;
      if (tx + tw > W - 82) return;
      ctx.save();
      rr(ctx, tx, ty, tw, 46, 23);
      ctx.fillStyle = "rgba(10, 14, 22, 0.45)";
      ctx.fill();
      ctx.strokeStyle = hexToRgba(t.accent, 0.36);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.textAlign = "center";
      ctx.fillText(label, tx + tw / 2, ty + 31);
      ctx.restore();
      tx += tw + 14;
    });

    // 灵魂色票条
    const palY = 1140;
    ctx.save();
    rr(ctx, 76, palY, W - 152, 210, 26);
    ctx.fillStyle = `rgba(${rgb}, 0.74)`;
    ctx.fill();
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.62)";
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, "SOUL PALETTE · 灵魂色票", 110, palY + 48, 2);

    const barX = 110, barY = palY + 72, barW = W - 220, barH = 34;
    const ratios = [0.40, 0.26, 0.20, 0.14];
    ctx.save();
    rr(ctx, barX, barY, barW, barH, 17);
    ctx.clip();
    let sx = barX;
    primary.palette.forEach((p, i) => {
      const segW = barW * (ratios[i] || 0.25);
      ctx.fillStyle = p.hex;
      ctx.fillRect(sx, barY, segW + 2, barH);
      sx += segW;
    });
    ctx.restore();

    const colW = (W - 220) / 4;
    primary.palette.forEach((p, i) => {
      const cx = 110 + i * colW;
      ctx.beginPath();
      ctx.arc(cx + 10, palY + 146, 9, 0, Math.PI * 2);
      ctx.fillStyle = p.hex;
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.font = `600 22px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText(p.name, cx + 28, palY + 153);
      ctx.fillStyle = "rgba(255,255,255,0.52)";
      ctx.font = `500 18px monospace`;
      ctx.fillText(p.hex, cx + 28, palY + 181);
    });
    ctx.restore();

    // 一句话说透你
    const qY = 1384;
    ctx.save();
    rr(ctx, 76, qY, W - 152, 200, 26);
    ctx.fillStyle = `rgba(${rgb}, 0.80)`;
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 2;
    ctx.stroke();

    rr(ctx, 108, qY + 42, 7, 116, 4);
    ctx.fillStyle = t.accent;
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = `500 34px ${FONT_SANS}`;
    drawWrapped(ctx, `“${oneLiner}”`, 140, qY + 84, W - 260, 52, 3, "left");
    ctx.restore();

    // 隐藏成分条
    const hY = 1618;
    ctx.save();
    rr(ctx, 76, hY, W - 152, 84, 20);
    ctx.fillStyle = t.accentSoft;
    ctx.fill();
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#f1f5f9";
    ctx.font = `500 26px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText(`隐藏成分：${dualShare.primaryShare}% ${primary.name}  ×  ${dualShare.hiddenShare}% ${hidden.name}（${hidden.archetype}）`, 110, hY + 51);
    ctx.restore();

    // 底部低调标识
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(82, 1762);
    ctx.lineTo(W - 82, 1762);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText("SOUL ATLAS · 灵魂城市档案", 82, 1814);

    ctx.fillStyle = "rgba(255,255,255,0.44)";
    ctx.font = `400 20px ${FONT_SANS}`;
    ctx.textAlign = "right";
    ctx.fillText("PERSONAL ARCHIVE EDITION", W - 82, 1814);
  }

  /* ===== 海报 2：灵魂色彩卡（纯视觉高定色票艺术海报，流光色场 + 4 色标本，无需依赖外图） ===== */
  function drawPalettePoster(ctx, payload) {
    const { primary, nickname } = payload;
    const t = primary.theme;
    const pal = primary.palette;

    // 1. 城市专属主题深底 + 流光氛围色晕
    ctx.fillStyle = t.bodyBg;
    ctx.fillRect(0, 0, W, H);

    const topGlow = ctx.createRadialGradient(W * 0.78, 280, 30, W * 0.78, 280, 680);
    topGlow.addColorStop(0, hexToRgba(pal[0].hex, 0.34));
    topGlow.addColorStop(0.55, hexToRgba(pal[1].hex, 0.14));
    topGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, W, H);

    const botGlow = ctx.createRadialGradient(W * 0.2, H - 260, 20, W * 0.2, H - 260, 540);
    botGlow.addColorStop(0, hexToRgba(pal[2].hex, 0.20));
    botGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = botGlow;
    ctx.fillRect(0, 0, W, H);

    drawSubtleFrame(ctx, hexToRgba(t.accent, 0.28));

    // 2. 顶部高定流光色场艺术画框（由该城市 4 种灵魂色构建）
    const artX = 68, artY = 72, artW = W - 136, artH = 620;
    ctx.save();
    rr(ctx, artX, artY, artW, artH, 28);
    ctx.clip();

    drawThematicArtBackdrop(ctx, primary, artX, artY, artW, artH);

    // 叠加高定渐变色带与柔和几何弧线
    const mesh = ctx.createLinearGradient(artX, artY, artX + artW, artY + artH);
    mesh.addColorStop(0, hexToRgba(pal[0].hex, 0.56));
    mesh.addColorStop(0.42, hexToRgba(pal[1].hex, 0.34));
    mesh.addColorStop(0.78, hexToRgba(pal[2].hex, 0.24));
    mesh.addColorStop(1, hexToRgba(pal[3] ? pal[3].hex : t.bodyBg, 0.84));
    ctx.fillStyle = mesh;
    ctx.fillRect(artX, artY, artW, artH);

    // 精致垂直渐变光柱（模拟艺术画廊色票标本）
    const stripW = artW / 4;
    pal.forEach((p, idx) => {
      const sg = ctx.createLinearGradient(0, artY, 0, artY + artH);
      sg.addColorStop(0, hexToRgba(p.hex, 0.28));
      sg.addColorStop(0.55, hexToRgba(p.hex, 0.08));
      sg.addColorStop(1, "rgba(0,0,0,0.42)");
      ctx.fillStyle = sg;
      ctx.fillRect(artX + idx * stripW, artY, stripW, artH);
      if (idx > 0) {
        ctx.strokeStyle = "rgba(255,255,255,0.10)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(artX + idx * stripW, artY);
        ctx.lineTo(artX + idx * stripW, artY + artH);
        ctx.stroke();
      }
    });

    // 右上角主色圆润色珠标本
    ctx.beginPath();
    ctx.arc(artX + artW - 124, artY + 132, 68, 0, Math.PI * 2);
    ctx.fillStyle = pal[0].hex;
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.42)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(artX + artW - 180, artY + 166, 38, 0, Math.PI * 2);
    ctx.fillStyle = pal[1].hex;
    ctx.fill();

    // 画框内排版
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, `SOUL COLOR SPECIMEN · ${primary.no}`, artX + 44, artY + 64, 4);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 92px ${FONT_SERIF}`;
    ctx.fillText(`${primary.name}色谱`, artX + 42, artY + 480);

    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.font = `500 28px ${FONT_SANS}`;
    drawTrackedText(ctx, `${primary.en}  ·  ${primary.archetype}`, artX + 44, artY + 542, 3);

    ctx.fillStyle = "rgba(255,255,255,0.62)";
    ctx.font = `400 22px ${FONT_SANS}`;
    ctx.fillText(primary.shortWhisper, artX + 44, artY + 586);
    ctx.restore();

    ctx.strokeStyle = hexToRgba(t.accent, 0.34);
    ctx.lineWidth = 2;
    rr(ctx, artX, artY, artW, artH, 28);
    ctx.stroke();

    // 3. 下方 4 块高定色票卡（严格呼应主题色系）
    let cardY = 736;
    const cardH = 232;
    const cardGap = 24;
    pal.forEach(p => {
      ctx.save();
      rr(ctx, 68, cardY, W - 136, cardH, 24);
      ctx.fillStyle = hexToRgba(p.hex, 0.09);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(p.hex, 0.32);
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 左侧纯色色块 + 柔和光泽
      rr(ctx, 92, cardY + 24, 184, cardH - 48, 18);
      ctx.fillStyle = p.hex;
      ctx.fill();
      const gloss = ctx.createLinearGradient(92, cardY + 24, 276, cardY + cardH - 24);
      gloss.addColorStop(0, "rgba(255,255,255,0.22)");
      gloss.addColorStop(0.5, "rgba(255,255,255,0)");
      gloss.addColorStop(1, "rgba(0,0,0,0.16)");
      ctx.fillStyle = gloss;
      ctx.fill();

      // 右侧文字信息
      ctx.fillStyle = hexToRgba(t.accent, 0.92);
      ctx.font = `600 22px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText(p.role, 308, cardY + 66);

      ctx.fillStyle = "#ffffff";
      ctx.font = `700 44px ${FONT_SANS}`;
      ctx.fillText(p.name, 308, cardY + 124);

      ctx.fillStyle = "rgba(255,255,255,0.62)";
      ctx.font = `500 24px monospace`;
      ctx.textAlign = "right";
      ctx.fillText(p.hex, W - 104, cardY + 120);

      ctx.fillStyle = "rgba(255,255,255,0.82)";
      ctx.font = `400 26px ${FONT_SANS}`;
      drawWrapped(ctx, p.meaning, 308, cardY + 174, W - 416, 36, 2, "left");
      ctx.restore();

      cardY += cardH + cardGap;
    });

    // 4. 底部标识
    ctx.fillStyle = "rgba(255,255,255,0.52)";
    ctx.font = `400 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText(nickname ? `${nickname} 的专属灵魂色票` : "SOUL ATLAS · 灵魂色彩档案", 74, 1828);

    ctx.textAlign = "right";
    ctx.fillText(primary.tags.slice(0, 3).map(x => `#${x}`).join("  "), W - 74, 1828);
  }

  /* ===== 海报 3：隐藏人格海报（双城主题色交融艺术海报，双圆交集 + 真实占比反差） ===== */
  function drawHiddenPoster(ctx, payload) {
    const { primary, hidden, dualShare, hiddenAnalysis, nickname } = payload;
    const t1 = primary.theme;
    const t2 = hidden.theme;
    const c1 = primary.palette[0].hex;
    const c2 = hidden.palette[0].hex;

    // 1. 双城主题色对角渐变背景
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, t1.bodyBg);
    bg.addColorStop(0.5, "#0d111a");
    bg.addColorStop(1, t2.bodyBg);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 主城左上柔光 + 隐藏城右下柔光
    const g1 = ctx.createRadialGradient(220, 420, 30, 220, 420, 620);
    g1.addColorStop(0, hexToRgba(c1, 0.44));
    g1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W - 200, 960, 30, W - 200, 960, 620);
    g2.addColorStop(0, hexToRgba(c2, 0.44));
    g2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // 2. 艺术感双城交集星环（象征两座灵魂城市的交叠反差）
    ctx.save();
    ctx.beginPath();
    ctx.arc(360, 580, 290, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(c1, 0.34);
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(W - 340, 760, 250, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(c2, 0.34);
    ctx.lineWidth = 2;
    ctx.stroke();

    // 装饰斜向坐标细线
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(86, 1100);
    ctx.lineTo(W - 86, 220);
    ctx.stroke();
    ctx.restore();

    drawSubtleFrame(ctx, "rgba(255,255,255,0.18)");

    // 顶部标
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = `500 24px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, "DUALITY ARCHIVE · 隐藏人格反差", 86, 126, 4);

    if (nickname) {
      ctx.fillStyle = "rgba(255,255,255,0.68)";
      ctx.font = `500 24px ${FONT_SANS}`;
      ctx.textAlign = "right";
      ctx.fillText(`FOR ${nickname.slice(0, 10)}`, W - 86, 126);
    }

    // 主城超大百分比排版
    ctx.fillStyle = t1.accent;
    ctx.font = `700 172px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText(`${dualShare.primaryShare}%`, 84, 424);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 86px ${FONT_SERIF}`;
    ctx.fillText(primary.name, 88, 532);

    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = `400 28px ${FONT_SANS}`;
    ctx.fillText(`${primary.en}  ·  ${primary.archetype}`, 90, 588);

    // 真实双城比例分割条
    const splitY = 674;
    const splitW = W - 176;
    const pW = Math.round(splitW * (dualShare.primaryShare / 100));
    ctx.save();
    rr(ctx, 88, splitY, splitW, 22, 11);
    ctx.clip();
    ctx.fillStyle = c1;
    ctx.fillRect(88, splitY, pW, 22);
    ctx.fillStyle = c2;
    ctx.fillRect(88 + pW + 6, splitY, splitW - pW - 6, 22);
    ctx.restore();

    // 隐藏城右对齐排版
    ctx.fillStyle = t2.accent;
    ctx.font = `700 148px ${FONT_SANS}`;
    ctx.textAlign = "right";
    ctx.fillText(`${dualShare.hiddenShare}%`, W - 84, 902);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 78px ${FONT_SERIF}`;
    ctx.fillText(hidden.name, W - 88, 1004);

    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = `400 28px ${FONT_SANS}`;
    ctx.fillText(`隐藏底色  ·  ${hidden.archetype}`, W - 90, 1058);

    // 反差核心金句卡
    const boxY = 1166;
    ctx.save();
    rr(ctx, 84, boxY, W - 168, 456, 30);
    ctx.fillStyle = "rgba(10, 14, 22, 0.56)";
    ctx.fill();
    ctx.strokeStyle = hexToRgba(t1.accent, 0.34);
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = t1.accent;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, "INNER CONTRAST · 你的双面性", 128, boxY + 68, 3);

    ctx.fillStyle = "#ffffff";
    ctx.font = `600 40px ${FONT_SERIF}`;
    drawWrapped(ctx, `“${hiddenAnalysis.contrastQuote}”`, 128, boxY + 144, W - 256, 62, 3, "left");

    ctx.fillStyle = "rgba(255,255,255,0.76)";
    ctx.font = `400 26px ${FONT_SANS}`;
    drawWrapped(ctx, hiddenAnalysis.paragraphs[1], 128, boxY + 324, W - 256, 42, 3, "left");
    ctx.restore();

    // 底标
    ctx.fillStyle = "rgba(255,255,255,0.52)";
    ctx.font = `400 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText("SOUL ATLAS · 灵魂城市双面档案", 88, 1814);
    ctx.textAlign = "right";
    ctx.fillText("BASED ON 25 CHOICES · FOR SELF-DISCOVERY", W - 88, 1814);
  }

  /* ===== 海报 4：城市来信明信片（温润纸质信笺 + 主题配色风景画窗双保障） ===== */
  function drawPostcardPoster(ctx, payload, img) {
    const { primary, nickname } = payload;
    const t = primary.theme;
    const pal = primary.palette;

    // 暗色主题底 + 柔光
    ctx.fillStyle = t.bodyBg;
    ctx.fillRect(0, 0, W, H);

    const bgGlow = ctx.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, 920);
    bgGlow.addColorStop(0, hexToRgba(pal[0].hex, 0.28));
    bgGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, W, H);

    // 温润米白信纸卡片
    const px = 68, py = 84, pw = W - 136, ph = H - 168;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.48)";
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 20;
    rr(ctx, px, py, pw, ph, 22);
    ctx.fillStyle = "#f5f0e6";
    ctx.fill();
    ctx.restore();

    // 纸面主题色细内框
    ctx.strokeStyle = hexToRgba(pal[0].hex, 0.32);
    ctx.lineWidth = 2;
    rr(ctx, px + 20, py + 20, pw - 40, ph - 40, 14);
    ctx.stroke();

    // 顶部城市风景邮片窗（先铺主题配色艺术风景，再叠真实摄影，绝无空白）
    const imgX = px + 44, imgY = py + 48, imgW = pw - 88, imgH = 560;
    ctx.save();
    rr(ctx, imgX, imgY, imgW, imgH, 12);
    ctx.clip();
    drawThematicArtBackdrop(ctx, primary, imgX, imgY, imgW, imgH);
    drawCoverImage(ctx, img, imgX, imgY, imgW, imgH, 1.03);
    // 轻微胶片暗角提升邮片质感
    const vig = ctx.createLinearGradient(0, imgY, 0, imgY + imgH);
    vig.addColorStop(0, "rgba(0,0,0,0.08)");
    vig.addColorStop(1, "rgba(0,0,0,0.34)");
    ctx.fillStyle = vig;
    ctx.fillRect(imgX, imgY, imgW, imgH);
    ctx.restore();

    // 复古圆形主题色邮戳
    const sx = imgX + imgW - 86, sy = imgY + imgH - 22;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.14);
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(245, 240, 230, 0.92)";
    ctx.fill();
    ctx.strokeStyle = hexToRgba(pal[0].hex, 0.85);
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 62, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = pal[0].hex;
    ctx.font = `700 20px ${FONT_SANS}`;
    ctx.textAlign = "center";
    ctx.fillText(primary.en.slice(0, 9), 0, -6);
    ctx.font = `500 16px monospace`;
    ctx.fillText(`POST · ${primary.no}`, 0, 20);
    ctx.restore();

    // 信件标题
    const textX = px + 56;
    const textW = pw - 112;
    ctx.fillStyle = hexToRgba(pal[0].hex, 0.88);
    ctx.font = `600 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, `A LETTER FROM ${primary.en}`, textX, imgY + imgH + 78, 3);

    const heading = nickname ? `写给 ${nickname.slice(0, 10)} 的${primary.name}来信` : `来自${primary.name}的一封信`;
    ctx.fillStyle = "#1f1c18";
    ctx.font = `700 48px ${FONT_SERIF}`;
    ctx.fillText(heading, textX, imgY + imgH + 148);

    ctx.strokeStyle = "rgba(35, 32, 28, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(textX, imgY + imgH + 178);
    ctx.lineTo(textX + textW, imgY + imgH + 178);
    ctx.stroke();

    let bodyText = primary.letter;
    if (nickname) {
      bodyText = bodyText.replace(/^亲爱的[^：:]+[：:]/, `亲爱的 ${nickname.slice(0, 10)}：`);
    }
    const mainBody = bodyText.replace(/\n+——[^\n]+$/, "").trim();

    ctx.fillStyle = "#332e28";
    ctx.font = `400 30px ${FONT_SERIF}`;
    drawWrapped(ctx, mainBody, textX, imgY + imgH + 240, textW, 52, 13, "left");

    // 右下角署名
    ctx.fillStyle = "#1f1c18";
    ctx.font = `600 34px ${FONT_SERIF}`;
    ctx.textAlign = "right";
    ctx.fillText(`—— ${primary.name}`, px + pw - 56, py + ph - 120);

    // 底部纪念水印 + 4 色色点
    ctx.fillStyle = "rgba(35, 32, 28, 0.38)";
    ctx.font = `500 20px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, "SOUL ATLAS · CITY POSTCARD", textX, py + ph - 62, 3);

    pal.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(px + pw - 56 - (3 - i) * 32, py + ph - 70, 9, 0, Math.PI * 2);
      ctx.fillStyle = p.hex;
      ctx.fill();
    });
  }

  async function renderPoster(posterIndex, payload, loadImageFn) {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // 海报 1 (灵魂色彩卡) 与 海报 2 (隐藏人格海报) 为纯主题艺术设计，无需依赖外部图片
    let img = null;
    if (posterIndex === 0 || posterIndex === 3) {
      const gallery = payload.primary.gallery;
      const imgSrc = posterIndex === 0
        ? (payload.primary.heroImg || gallery[0])
        : (gallery[gallery.length - 1] || payload.primary.heroImg);
      try {
        img = await loadImageFn(imgSrc);
      } catch (_) {
        img = null;
      }
    }

    switch (posterIndex) {
      case 0: drawArchivePoster(ctx, payload, img); break;
      case 1: drawPalettePoster(ctx, payload); break;
      case 2: drawHiddenPoster(ctx, payload); break;
      case 3: drawPostcardPoster(ctx, payload, img); break;
      default: drawArchivePoster(ctx, payload, img); break;
    }

    return canvas.toDataURL("image/png");
  }

  window.SOUL_POSTERS = {
    WIDTH: W,
    HEIGHT: H,
    META: POSTER_META,
    renderPoster
  };
})();
