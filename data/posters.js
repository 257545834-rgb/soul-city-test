/* ========= 灵魂城市档案 V3.0 · 4 款不同用途 1080×1920 高清海报合成引擎 =========
 * 0: archive   城市人格档案（杂志封面式档案）
 * 1: palette   灵魂色彩卡（高级色票与情绪关键词）
 * 2: hidden    隐藏人格海报（主次双城真实占比反差）
 * 3: postcard  城市来信明信片（温润纸质信件纪念版）
 */
(function () {
  const W = 1080;
  const H = 1920;
  const FONT_SANS = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif';
  const FONT_SERIF = '"Songti SC", "STSong", "Noto Serif SC", Georgia, serif';

  const POSTER_META = [
    { id: "archive",   label: "城市人格档案", sub: "杂志封面 · 完整档案" },
    { id: "palette",   label: "灵魂色彩卡",   sub: "专属色票 · 情绪色值" },
    { id: "hidden",    label: "隐藏人格海报", sub: "双城反差 · 真实占比" },
    { id: "postcard",  label: "城市来信明信片", sub: "纸质信笺 · 旅行纪念" }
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

  function drawCoverImage(ctx, img, x, y, w, h, zoom = 1) {
    if (!img || !img.naturalWidth) return;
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

  function drawSubtleFrame(ctx, color = "rgba(255,255,255,0.22)") {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    rr(ctx, 36, 36, W - 72, H - 72, 28);
    ctx.stroke();
    ctx.restore();
  }

  /* ===== 海报 1：城市人格档案 ===== */
  function drawArchivePoster(ctx, payload, img) {
    const { primary, hidden, dualShare, oneLiner, nickname } = payload;
    const t = primary.theme;
    const rgb = t.vignetteRgb;

    ctx.fillStyle = t.bodyBg;
    ctx.fillRect(0, 0, W, H);
    drawCoverImage(ctx, img, 0, 0, W, H, 1.03);

    // 电影感上下压暗，中景通透
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, `rgba(${rgb}, 0.78)`);
    grad.addColorStop(0.24, `rgba(${rgb}, 0.16)`);
    grad.addColorStop(0.50, `rgba(${rgb}, 0.08)`);
    grad.addColorStop(0.72, `rgba(${rgb}, 0.76)`);
    grad.addColorStop(1, `rgba(${rgb}, 0.96)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    drawSubtleFrame(ctx, "rgba(255,255,255,0.20)");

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

    // 城市大标题 + 英文 + 人格原型
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 124px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText(primary.name, 78, 262);

    ctx.fillStyle = t.accent;
    ctx.font = `600 30px ${FONT_SANS}`;
    drawTrackedText(ctx, `${primary.en}  /  ${primary.archetype}`, 82, 318, 3);

    // 性格标签胶囊（最多 4 个一行清爽排布）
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
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.textAlign = "center";
      ctx.fillText(label, tx + tw / 2, ty + 31);
      ctx.restore();
      tx += tw + 14;
    });

    // 下半区：灵魂色票条
    const palY = 1140;
    ctx.save();
    rr(ctx, 76, palY, W - 152, 210, 26);
    ctx.fillStyle = `rgba(${rgb}, 0.72)`;
    ctx.fill();
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.62)";
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, "SOUL PALETTE · 灵魂色票", 110, palY + 48, 2);

    // 4 色分段色条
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

    // 4 色名称 + HEX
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
    ctx.fillStyle = `rgba(${rgb}, 0.78)`;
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

  /* ===== 海报 2：灵魂色彩卡（高级香水 / 艺术色票风） ===== */
  function drawPalettePoster(ctx, payload, img) {
    const { primary, nickname } = payload;
    const t = primary.theme;
    const rgb = t.vignetteRgb;

    // 沉静画廊底色
    ctx.fillStyle = t.bodyBg;
    ctx.fillRect(0, 0, W, H);

    // 顶部摄影横幅窗口
    const heroX = 64, heroY = 64, heroW = W - 128, heroH = 660;
    ctx.save();
    rr(ctx, heroX, heroY, heroW, heroH, 28);
    ctx.clip();
    drawCoverImage(ctx, img, heroX, heroY, heroW, heroH, 1.05);
    const g = ctx.createLinearGradient(0, heroY, 0, heroY + heroH);
    g.addColorStop(0, `rgba(${rgb}, 0.18)`);
    g.addColorStop(0.65, `rgba(${rgb}, 0.35)`);
    g.addColorStop(1, `rgba(${rgb}, 0.88)`);
    ctx.fillStyle = g;
    ctx.fillRect(heroX, heroY, heroW, heroH);
    ctx.restore();

    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 2;
    rr(ctx, heroX, heroY, heroW, heroH, 28);
    ctx.stroke();

    // 摄影窗口内标题
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, `SOUL COLOR SPECIMEN · ${primary.no}`, 106, 128, 4);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 84px ${FONT_SANS}`;
    ctx.fillText(`${primary.name}色谱`, 104, 624);

    ctx.fillStyle = t.accent;
    ctx.font = `500 26px ${FONT_SANS}`;
    drawTrackedText(ctx, `${primary.en}  ·  ${primary.archetype}`, 108, 676, 3);

    // 下方 4 块大色票卡（纵向精致排列）
    let cardY = 768;
    const cardH = 226;
    const cardGap = 24;
    primary.palette.forEach(p => {
      ctx.save();
      rr(ctx, 64, cardY, W - 128, cardH, 24);
      ctx.fillStyle = "rgba(255,255,255,0.045)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 左侧纯色色块
      rr(ctx, 88, cardY + 24, 178, cardH - 48, 18);
      ctx.fillStyle = p.hex;
      ctx.fill();

      // 右侧文字信息
      ctx.fillStyle = "rgba(255,255,255,0.52)";
      ctx.font = `500 22px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText(p.role, 300, cardY + 66);

      ctx.fillStyle = "#ffffff";
      ctx.font = `700 42px ${FONT_SANS}`;
      ctx.fillText(p.name, 300, cardY + 122);

      ctx.fillStyle = "rgba(255,255,255,0.58)";
      ctx.font = `500 24px monospace`;
      ctx.textAlign = "right";
      ctx.fillText(p.hex, W - 102, cardY + 118);

      ctx.fillStyle = "rgba(255,255,255,0.78)";
      ctx.font = `400 26px ${FONT_SANS}`;
      drawWrapped(ctx, p.meaning, 300, cardY + 170, W - 404, 36, 2, "left");
      ctx.restore();

      cardY += cardH + cardGap;
    });

    // 底部标识
    ctx.fillStyle = "rgba(255,255,255,0.48)";
    ctx.font = `400 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText(nickname ? `${nickname} 的专属灵魂色票` : "SOUL ATLAS · 灵魂色彩档案", 68, 1842);

    ctx.textAlign = "right";
    ctx.fillText(primary.tags.slice(0, 3).map(x => `#${x}`).join("  "), W - 68, 1842);
  }

  /* ===== 海报 4：隐藏人格海报（双城反差 · 真实占比） ===== */
  function drawHiddenPoster(ctx, payload, img) {
    const { primary, hidden, dualShare, hiddenAnalysis, nickname } = payload;
    const t1 = primary.theme;
    const t2 = hidden.theme;

    ctx.fillStyle = t1.bodyBg;
    ctx.fillRect(0, 0, W, H);
    drawCoverImage(ctx, img, 0, 0, W, H, 1.04);

    // 双城对角氛围渐变叠加
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, `rgba(${t1.vignetteRgb}, 0.84)`);
    g.addColorStop(0.52, `rgba(${t1.vignetteRgb}, 0.68)`);
    g.addColorStop(1, `rgba(${t2.vignetteRgb}, 0.94)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // 双色光晕点缀
    const rad1 = ctx.createRadialGradient(220, 420, 20, 220, 420, 480);
    rad1.addColorStop(0, t1.accentSoft);
    rad1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad1;
    ctx.fillRect(0, 0, W, H);

    const rad2 = ctx.createRadialGradient(W - 200, H - 480, 20, W - 200, H - 480, 500);
    rad2.addColorStop(0, t2.accentSoft);
    rad2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad2;
    ctx.fillRect(0, 0, W, H);

    drawSubtleFrame(ctx, "rgba(255,255,255,0.18)");

    // 顶部标
    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.font = `500 24px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, "DUALITY ARCHIVE · 隐藏人格反差", 86, 126, 4);

    if (nickname) {
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.font = `500 24px ${FONT_SANS}`;
      ctx.textAlign = "right";
      ctx.fillText(`FOR ${nickname.slice(0, 10)}`, W - 86, 126);
    }

    // 主城超大百分比排版
    ctx.fillStyle = t1.accent;
    ctx.font = `700 168px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText(`${dualShare.primaryShare}%`, 84, 430);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 84px ${FONT_SANS}`;
    ctx.fillText(primary.name, 88, 536);

    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.font = `400 28px ${FONT_SANS}`;
    ctx.fillText(`${primary.en}  ·  ${primary.archetype}`, 90, 590);

    // 真实双城比例分割条
    const splitY = 678;
    const splitW = W - 176;
    const pW = Math.round(splitW * (dualShare.primaryShare / 100));
    ctx.save();
    rr(ctx, 88, splitY, splitW, 20, 10);
    ctx.clip();
    ctx.fillStyle = t1.accent;
    ctx.fillRect(88, splitY, pW, 20);
    ctx.fillStyle = t2.accent;
    ctx.fillRect(88 + pW + 6, splitY, splitW - pW - 6, 20);
    ctx.restore();

    // 隐藏城右对齐排版（形成视觉反差张力）
    ctx.fillStyle = t2.accent;
    ctx.font = `700 144px ${FONT_SANS}`;
    ctx.textAlign = "right";
    ctx.fillText(`${dualShare.hiddenShare}%`, W - 84, 902);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 76px ${FONT_SANS}`;
    ctx.fillText(hidden.name, W - 88, 1002);

    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.font = `400 28px ${FONT_SANS}`;
    ctx.fillText(`隐藏底色  ·  ${hidden.archetype}`, W - 90, 1054);

    // 反差核心金句卡
    const boxY = 1170;
    ctx.save();
    rr(ctx, 84, boxY, W - 168, 440, 30);
    ctx.fillStyle = "rgba(10, 14, 22, 0.54)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = t1.accent;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, "INNER CONTRAST · 你的双面性", 128, boxY + 68, 3);

    ctx.fillStyle = "#ffffff";
    ctx.font = `600 40px ${FONT_SERIF}`;
    drawWrapped(ctx, `“${hiddenAnalysis.contrastQuote}”`, 128, boxY + 144, W - 256, 64, 3, "left");

    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = `400 26px ${FONT_SANS}`;
    drawWrapped(ctx, hiddenAnalysis.paragraphs[1], 128, boxY + 314, W - 256, 40, 2, "left");
    ctx.restore();

    // 底标
    ctx.fillStyle = "rgba(255,255,255,0.52)";
    ctx.font = `400 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.fillText("SOUL ATLAS · 灵魂城市双面档案", 88, 1812);
    ctx.textAlign = "right";
    ctx.fillText("BASED ON 25 CHOICES · FOR SELF-DISCOVERY", W - 88, 1812);
  }

  /* ===== 海报 5：城市来信明信片（温润纸质信笺纪念版） ===== */
  function drawPostcardPoster(ctx, payload, img) {
    const { primary, nickname } = payload;
    const t = primary.theme;

    // 暗色亚麻背景
    ctx.fillStyle = t.bodyBg;
    ctx.fillRect(0, 0, W, H);

    // 柔和氛围底光
    const bgGlow = ctx.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, 920);
    bgGlow.addColorStop(0, t.accentSoft);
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

    // 纸面细内框
    ctx.strokeStyle = "rgba(35, 32, 28, 0.12)";
    ctx.lineWidth = 2;
    rr(ctx, px + 20, py + 20, pw - 40, ph - 40, 14);
    ctx.stroke();

    // 顶部城市摄影邮片窗
    const imgX = px + 44, imgY = py + 48, imgW = pw - 88, imgH = 560;
    ctx.save();
    rr(ctx, imgX, imgY, imgW, imgH, 12);
    ctx.clip();
    drawCoverImage(ctx, img, imgX, imgY, imgW, imgH, 1.03);
    ctx.restore();

    // 复古圆形邮戳（右上角轻叠）
    const sx = imgX + imgW - 86, sy = imgY + imgH - 22;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.14);
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(245, 240, 230, 0.90)";
    ctx.fill();
    ctx.strokeStyle = "rgba(130, 68, 52, 0.72)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 62, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "rgba(130, 68, 52, 0.86)";
    ctx.font = `700 20px ${FONT_SANS}`;
    ctx.textAlign = "center";
    ctx.fillText(primary.en.slice(0, 9), 0, -6);
    ctx.font = `500 16px monospace`;
    ctx.fillText(`POST · ${primary.no}`, 0, 20);
    ctx.restore();

    // 信件标题
    const textX = px + 56;
    const textW = pw - 112;
    ctx.fillStyle = "rgba(35, 32, 28, 0.48)";
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, `A LETTER FROM ${primary.en}`, textX, imgY + imgH + 78, 3);

    const heading = nickname ? `写给 ${nickname.slice(0, 10)} 的${primary.name}来信` : `来自${primary.name}的一封信`;
    ctx.fillStyle = "#1f1c18";
    ctx.font = `700 48px ${FONT_SERIF}`;
    ctx.fillText(heading, textX, imgY + imgH + 148);

    // 细横线
    ctx.strokeStyle = "rgba(35, 32, 28, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(textX, imgY + imgH + 178);
    ctx.lineTo(textX + textW, imgY + imgH + 178);
    ctx.stroke();

    // 信件正文（替换称呼为昵称或原型）
    let bodyText = primary.letter;
    if (nickname) {
      bodyText = bodyText.replace(/^亲爱的[^：:]+[：:]/, `亲爱的 ${nickname.slice(0, 10)}：`);
    }
    // 去掉末尾署名，单独右对齐渲染
    const mainBody = bodyText.replace(/\n+——[^\n]+$/, "").trim();

    ctx.fillStyle = "#332e28";
    ctx.font = `400 30px ${FONT_SERIF}`;
    drawWrapped(ctx, mainBody, textX, imgY + imgH + 240, textW, 52, 13, "left");

    // 右下角署名
    ctx.fillStyle = "#1f1c18";
    ctx.font = `600 34px ${FONT_SERIF}`;
    ctx.textAlign = "right";
    ctx.fillText(`—— ${primary.name}`, px + pw - 56, py + ph - 120);

    // 底部纪念水印
    ctx.fillStyle = "rgba(35, 32, 28, 0.38)";
    ctx.font = `500 20px ${FONT_SANS}`;
    ctx.textAlign = "left";
    drawTrackedText(ctx, "SOUL ATLAS · CITY POSTCARD", textX, py + ph - 62, 3);

    // 底部 4 色小色点
    primary.palette.forEach((p, i) => {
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
    const gallery = payload.primary.gallery;
    const imgSrc = gallery[posterIndex % gallery.length] || payload.primary.heroImg;
    let img = null;
    try {
      img = await loadImageFn(imgSrc);
    } catch (_) {
      img = null;
    }

    switch (posterIndex) {
      case 0: drawArchivePoster(ctx, payload, img); break;
      case 1: drawPalettePoster(ctx, payload, img); break;
      case 2: drawHiddenPoster(ctx, payload, img); break;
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
