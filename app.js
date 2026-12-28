const REPO_GUIDES = "https://github.com/ryansayai/ryan-ai-toolkit/blob/main/guides/";

const SKILLS_MAP = {
  all: {
    name: "全套 4 套自研 Skill",
    spec: "一次安装全部视频与封面管线",
    desc: "包含 koubo-broll（9 风格）、koubo-canvas（含完整模板）、koubo-pixel（像素大富翁）与 heijin-cover（黑金封面）。",
    cmd: "npx skills add ryansayai/ryan-skills",
    meta: "✓ 支持 Antigravity / Claude Code / Codex · 按项目隔离安装",
    prompt:
      "请从 GitHub 仓库 https://github.com/ryansayai/ryan-skills 安装里面的口播与封面 Skill，仅安装到当前项目的 .agents/skills 目录里，不要装到全局目录。",
    url: "https://github.com/ryansayai/ryan-skills",
  },
  "koubo-broll": {
    name: "koubo-broll",
    spec: "9 种口播动效 B-roll",
    desc: "暗色橙光 HUD、贴纸科普、线条动画、等轴 2.5D、液态玻璃、纸面一镜到底、界面风、阿杜风、Gilbert 风。",
    cmd: "npx skills add ryansayai/ryan-skills --skill koubo-broll",
    meta: "✓ 内置 Gilbert 风可运行代码模板 · 支持 9:16 & 16:9",
    prompt:
      "请从 https://github.com/ryansayai/ryan-skills 读取 koubo-broll 技能并仅安装到当前项目的 .agents/skills 目录，帮我用前 55 秒素材先出一段高清小样。",
    url: "https://github.com/ryansayai/ryan-skills/tree/main/skills/koubo-broll",
  },
  "koubo-canvas": {
    name: "koubo-canvas",
    spec: "横屏 1920×1080 无限画布",
    desc: "全屏口播与无限画布交替、章节大字、抠像圆窗与气泡卡片，内置 engine.js / components.js / render.py 模板。",
    cmd: "npx skills add ryansayai/ryan-skills --skill koubo-canvas",
    meta: "✓ 安装自动附带完整 templates 工程源码模板",
    prompt:
      "请从 https://github.com/ryansayai/ryan-skills 读取 koubo-canvas 技能及内置模板，仅安装到当前项目，帮我做横屏画布风口播包装。",
    url: "https://github.com/ryansayai/ryan-skills/tree/main/skills/koubo-canvas",
  },
  "koubo-pixel": {
    name: "koubo-pixel",
    spec: "竖屏 1080×1920 像素大富翁",
    desc: "像素棋盘一镜走格、地契章节卡、掷骰子推进、命运卡/道具卡/王炸、游戏 HUD 与 8-bit 踩点音效。",
    cmd: "npx skills add ryansayai/ryan-skills --skill koubo-pixel",
    meta: "✓ 严格锁定短视频竖屏安全区 · 8-bit 踩点音效",
    prompt:
      "请从 https://github.com/ryansayai/ryan-skills 读取 koubo-pixel 技能并仅安装到当前项目，按安全区规范制作像素大富翁口播动效。",
    url: "https://github.com/ryansayai/ryan-skills/tree/main/skills/koubo-pixel",
  },
  "heijin-cover": {
    name: "heijin-cover",
    spec: "9:16 & 3:4 黑金高点击封面",
    desc: "红点引子 + 双行引号大标题 + 金色发光核心词 + 两句关键词解释 + 金棕底图，代码直出高清无损 PNG。",
    cmd: "npx skills add ryansayai/ryan-skills --skill heijin-cover",
    meta: "✓ 一键批量产出抖音双比例高清封面 PNG",
    prompt:
      "请从 https://github.com/ryansayai/ryan-skills 读取 heijin-cover 技能并仅安装到当前项目，帮我生成 9:16 和 3:4 两版黑金风封面。",
    url: "https://github.com/ryansayai/ryan-skills/tree/main/skills/heijin-cover",
  },
};

const BENCH_DATA = {
  context: {
    rows: [
      { label: "Full History 长对话直跑", val: "97,341 tokens · 46/48", pct: 100, cls: "is-muted" },
      { label: "handoff.md 换新窗接力", val: "639 tokens · 47/48", pct: 6, cls: "" },
    ],
    note: "OpenRouter 实测：用 .md 交接换新窗，重复打包的历史上下文直接砍掉 99.3%，准确率反而略升。",
  },
  models: {
    rows: [
      { label: "Gemini 4 Neon（4 分钟动效全片）", val: "¥37.5 等效 · 77 分钟", pct: 58, cls: "is-cool" },
      { label: "Claude Opus 5.5（同题实测）", val: "¥55–65 · 5h额度吃55%", pct: 95, cls: "" },
    ],
    note: "实测日志口径：Neon 总吞吐 1,130 万 Token 中 95%+ 命中缓存，Google AI Pro 会员跑 4 条即回本。",
  },
  pro: {
    rows: [
      { label: "Google AI Pro 实际月费", val: "¥145 / 月 ($19.99)", pct: 21, cls: "is-muted" },
      { label: "8 项附赠隐藏资产单买市价", val: "¥702+ / 月（约 ¥8,424/年）", pct: 100, cls: "" },
    ],
    note: "不含主业反重力与对话：光 5T 家庭云盘、Flow Music 写歌与 Colab 200 点显卡任意一项即回本。",
  },
};

const CAT_LABEL = {
  agent: "AI编程与中控台",
  video: "视频与虚拟IP",
  tools: "效率神器与开源库",
  thinking: "提示词与个人系统",
};

const GUIDES_DATA = [
  { date: "2026-12-24", cat: "tools", title: "Meta Muse 零基础保姆教程：初始化提示词、实战模板与「叠号」指引", sub: "开号 5 条安全初始化词、注册 3 大报错秒解与 11 亿额度、早 8 点选题雷达/探店/绿幕模板、开源叠号与 Glimmer 1.5", file: "20261224_meta_muse_beginner_guide_prompts_and_diehao.md" },
  { date: "2026-12-23", cat: "tools", title: "豆包工作 /HTML 三轮实操 Prompt：暗黑物理重力看板模板", sub: "三轮递进把杂乱表格做成交互式重力看板（双视角磁吸切换 + 一键催办话术 + 30 秒自定义）与 2 套防翻车兜底词", file: "20261223_doubao_work_html_3_round_prompts.md" },
  { date: "2026-12-22", cat: "video", title: "2026 用 AI 做自媒体：5 步全链路工具地图与起步清单", sub: "L1–L5 创作者阶梯、5 步全链路工具总表、顶层 Agent/MCP/Skill、3 档起步路线与选新工具 3 问", file: "20261222_ai_content_creation_5_step_tool_map.md" },
  { date: "2026-12-20", cat: "agent", title: "GitHub 零基础通关手册：找宝藏、零代码魔改与 8 句 AI 实操口令", sub: "5 分钟自动挡配环境、挖宝三招、避开 ZIP 下载坑、零代码魔改闭环、私有 AI 知识库与 2 条保命红线", file: "20261220_github_zero_to_hero_handbook_and_8_prompts.md" },
  { date: "2026-12-20", cat: "thinking", title: "AI 个人数字档案 2.0：深度访谈 + Gitee 私有仓一键搭建包", sub: "深度访谈建档词 + 码云私有仓一键托管词 + 每月底 1 分钟自动迭代词，打造跨电脑/跨 AI 第二大脑", file: "20261220_personal_ai_profile_2_0_gitee_setup_pack.md" },
  { date: "2026-12-17", cat: "video", title: "0 基础做 AIGC 商业大片工作流：Gemini 4 Neon + MAGI-2 提示词全集", sub: "4 步大片出片法、FFmpeg 转 30fps 避坑命令、9 组锚定基准图词与 5 大商业案例逐镜头英文提示词", file: "20261217_aigc_commercial_film_workflow_neon_magi2_prompts.md" },
  { date: "2026-12-16", cat: "agent", title: "GPT-6.3 Astra + Codex 进阶指南：四大开工指令与工程模板", sub: "87.2 万上下文 config.toml、AGENTS.md 项目宪法、HANDOFF.md 外挂交接单与 Git Worktree 沙盒", file: "20261216_gpt63_astra_codex_advanced_guide_and_templates.md" },
  { date: "2026-12-15", cat: "agent", title: "Ryan Studio 全平台本地自媒体工作台：3 步部署与 3 条二开提示词", sub: "MIT 开源零月费创作工作台：四平台 30 秒热扫、内置 AI 助手透明上下文与 3 条万能二开词", file: "20261215_ryan_studio_setup_and_3_prompts.md" },
  { date: "2026-12-10", cat: "agent", title: "反重力自动优化防改乱 + 省 99% 额度 3 套提示词", sub: "/goal + Git 护栏、handoff.md 换窗砍 99% 上下文、高低模型锚点施工图", file: "20261210_antigravity_auto_optimize_and_save_99pct_quota.md" },
  { date: "2026-12-10", cat: "video", title: "Nano Banana 3 六大玩法仓库与 4K 视差官网指令", sub: "官方视差 Skill 安装命令、4K 视差提示词、Live2D 协议提醒与精灵图复刻词", file: "20261210_nano_banana_3_six_workflows_and_parallax_prompt.md" },
  { date: "2026-12-08", cat: "agent", title: "Orca 从 0 到 1 保姆手册（含命令、四工具分工与 11 组快捷键）", sub: "适配 1.4.297 新版：4 项保命设置、划词改稿、手机远程、定时 Bot 与工作树", file: "20261208_orca_zero_to_one_handbook_and_shortcuts.md" },
  { date: "2026-12-06", cat: "video", title: "Orca 编排本地 AI 视频工作室完整流程与提示词", sub: "Claude + Antigravity + Codex 黄金分工、IndexTTS 1.5 零基础一键部署", file: "20261206_orca_local_ai_video_studio_workflow_and_prompts.md" },
  { date: "2026-12-05", cat: "video", title: "EP01 不露脸虚拟 IP 全自动视频开源资料包", sub: "3 锚点人物定妆、4 组锁死一致性提示词、边界洪泛抠底 Python 脚本", file: "20261205_ep01_virtual_ip_automation_open_source_pack.md" },
  { date: "2026-12-03", cat: "tools", title: "Google AI Pro 8 项隐藏权益回本清单", sub: "$19.99/月 8 项附赠硬资产单买折算表、官方直达入口与防踩坑指南", file: "20261203_google_ai_pro_hidden_benefits_checklist.md" },
  { date: "2026-12-03", cat: "tools", title: "220 万星！16 个实测封神开源 AI Skill 全清单", sub: "4 大套装 16 个高星开源仓库准确英文名、星标与两步零门槛装法", file: "20261203_top_16_open_source_ai_skills_guide.md" },
  { date: "2026-11-29", cat: "agent", title: "反重力 0 基础实战提示词包（含 Neon vs Opus 核算表）", sub: "双模型四维实测日志账单、口播动效 4 步指令、Git 存档与 3 套定时模板", file: "20261129_antigravity_beginner_playbook_and_neon_vs_opus_cost.md" },
  { date: "2026-11-27", cat: "agent", title: "反重力满血开箱 6 步设置与 3 条黄金提示词包", sub: "4 个隐藏开关 + 全中文汉化监控、全局安全规则锁、旧工具无损搬家", file: "20261127_antigravity_6_step_setup_and_3_golden_prompts.md" },
  { date: "2026-11-22", cat: "thinking", title: "个人 AI 数字档案：10 分钟深度访谈提示词（基础版）", sub: "几十 KB 纯文本 Markdown 实现跨平台记忆迁移，让任何新 AI 三秒读懂你", file: "20261122_personal_ai_digital_profile_interview_prompt.md" },
  { date: "2026-11-17", cat: "thinking", title: "AI 反着用：小学秒变教授的 3 段黄金提问提示词", sub: "揪出回避卡点、批判性重定义问题、重大决策三步唱反调压力测试", file: "20261117_reverse_prompting_3_professor_level_prompts.md" },
  { date: "2026-11-16", cat: "thinking", title: "去 AI 味：5 条默认值改法与系统提示词", sub: "配色/骨架/质感/措辞/结构 5 条出厂默认值改法 + 通用去默认值提示词", file: "20261116_remove_ai_slop_5_defaults_and_system_prompt.md" },
  { date: "2026-10-23", cat: "video", title: "第一视角真实感 Vlog 三大法则与通用提示词模板", sub: "摆脱广告大片感的三大法则 + 中英双版日常 Vlog 通用复刻提示词", file: "20261023_pov_realistic_vlog_prompt_template.md" },
  { date: "2026-09-18", cat: "thinking", title: "Palantir 本体论与 FDE 中文实操手册", sub: "对象/属性/关系/动作/权限核心模型、三大案例与 FDE 最小闭环 4 步法", file: "20260918_palantir_ontology_fde_chinese_handbook.md" },
  { date: "2026-08-28", cat: "thinking", title: "人生基本功教练：4 大系统 12 项自测与提示词", sub: "认知/自我管理/人际/实践 12 项底层能力自测 + 一对一剥洋葱教练词", file: "20260828_life_fundamentals_coach_12_skills_and_prompt.md" },
  { date: "2026-08-03", cat: "thinking", title: "斯坦福人生设计课：AI 深度对话教练提示词", sub: "多轮深度对话系统，引导输出 8,000–12,000 字《个人人生设计蓝图》", file: "20260803_stanford_designing_your_life_ai_coach_prompt.md" },
];

const state = {
  day: 0,           // 0 = Night, 1 = Golden Hour (top-bar 轻切)
  gravity: 1.0,     // 1.0G 锚定 -> 0.0G 失重 -> -0.4G 反重力升空
  mouseField: "repel", // repel | attract
  soundOn: false,
  activeCmd: "gravity",
  seaMode: false,
  activeFilter: "all",
  searchQuery: "",
};

const pointer = { x: -9999, y: -9999, active: false };
window.addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.active = true;
}, { passive: true });
window.addEventListener("pointerleave", () => { pointer.active = false; });

/* ================= 1. WEB AUDIO SYNTHETIC PHYSICAL SFX ================= */
const SFX = (() => {
  let ctx = null;
  function ensure() {
    if (!state.soundOn) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur, type = "sine", gainPeak = 0.045, slideTo = null) {
    const c = ensure();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    tick: () => tone(920, 0.026, "triangle", 0.03, 480),
    type: () => tone(520 + Math.random() * 140, 0.02, "sine", 0.016, 300),
    ripple: () => tone(260, 0.24, "sine", 0.042, 560),
    flip: () => tone(340, 0.16, "triangle", 0.038, 720),
    gravity: (isZero) => tone(isZero ? 200 : 420, 0.34, "sine", 0.055, isZero ? 580 : 115),
    shock: () => tone(150, 0.38, "sawtooth", 0.04, 52),
  };
})();

const soundToggle = document.getElementById("sound-toggle");
const soundLabel = document.getElementById("sound-label");
soundToggle?.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  soundToggle.classList.toggle("is-on", state.soundOn);
  soundToggle.setAttribute("aria-pressed", state.soundOn ? "true" : "false");
  if (soundLabel) soundLabel.textContent = state.soundOn ? "SOUND ON" : "SOUND OFF";
  if (state.soundOn) SFX.ripple();
});

// 顶栏极简昼夜光氛一键轻切
const atmoToggle = document.getElementById("atmo-toggle");
const atmoLabel = document.getElementById("atmo-label");
atmoToggle?.addEventListener("click", () => {
  state.day = state.day > 0.5 ? 0 : 0.85;
  document.documentElement.style.setProperty("--day", state.day.toFixed(2));
  document.documentElement.dataset.atmosphere = state.day > 0.5 ? "golden" : "night";
  if (atmoLabel) atmoLabel.textContent = state.day > 0.5 ? "☀ GOLDEN" : "✦ NIGHT";
  SFX.ripple();
  triggerCanvasWave(window.innerWidth * 0.72, 32, state.day > 0.5);
});

/* ================= 2. TOAST & COPY ================= */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

async function copyText(text, label) {
  let ok = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch { ok = false; }
  if (!ok) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand("copy");
      document.body.removeChild(ta);
    } catch { ok = false; }
  }
  SFX.tick();
  showToast(ok ? `已复制${label ? "：" + label : ""}` : `内容：${text}`);
}

/* ================= 3. FULLSCREEN 60FPS INTERACTIVE DOT MATRIX CANVAS ================= */
const canvasRipples = [];
function triggerCanvasWave(x, y, warm = false) {
  canvasRipples.push({ x, y, r: 10, maxR: Math.max(window.innerWidth, window.innerHeight) * 0.75, alpha: 0.9, warm });
  const layer = document.getElementById("global-ripple-layer");
  if (layer) {
    const ring = document.createElement("span");
    ring.className = "global-ripple" + (warm ? " is-warm" : "");
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    layer.appendChild(ring);
    setTimeout(() => ring.remove(), 1080);
  }
}

(function initDotCanvas() {
  const canvas = document.getElementById("dot-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const SPACING = 34;
  let w = 0, h = 0, dpr = 1;
  const starSeeds = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    starSeeds.length = 0;
    const cols = Math.ceil(w / SPACING);
    const rows = Math.ceil(h / SPACING);
    for (let i = 0; i < 34; i++) {
      starSeeds.push({
        gx: Math.floor((i * 37 + 5) % Math.max(1, cols)),
        gy: Math.floor((i * 23 + 3) % Math.max(1, rows)),
        phase: i * 0.7,
        warm: i % 5 === 0,
      });
    }
  }
  window.addEventListener("resize", resize);
  resize();

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const day = state.day;

    for (let i = canvasRipples.length - 1; i >= 0; i--) {
      const rp = canvasRipples[i];
      rp.r += 16;
      rp.alpha *= 0.945;
      if (rp.r > rp.maxR || rp.alpha < 0.02) canvasRipples.splice(i, 1);
    }

    const offsetY = -(window.scrollY * 0.16) % SPACING;
    for (let y = offsetY; y < h + SPACING; y += SPACING) {
      for (let x = SPACING * 0.5; x < w; x += SPACING) {
        let px = x, py = y, boost = 0;
        let warmMix = day * 0.65;

        if (pointer.active) {
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            const dir = state.mouseField === "attract" ? 1 : -0.8;
            const pull = (1 - dist / 150) * 6.5 * dir;
            px += (dx / (dist + 1)) * pull;
            py += (dy / (dist + 1)) * pull;
            boost = Math.max(boost, (1 - dist / 150) * 0.85);
          }
        }

        for (let i = 0; i < canvasRipples.length; i++) {
          const rp = canvasRipples[i];
          const d = Math.hypot(x - rp.x, y - rp.y);
          const band = Math.abs(d - rp.r);
          if (band < 46) {
            const k = (1 - band / 46) * rp.alpha;
            boost = Math.max(boost, k * 1.15);
            if (rp.warm) warmMix = Math.min(1, warmMix + k);
          }
        }

        const r = 1.05 + boost * 1.45;
        const alpha = Math.min(0.92, 0.14 + boost * 0.62);
        if (boost > 0.08) {
          const cr = Math.round(59 + (245 - 59) * warmMix);
          const cg = Math.round(130 + (158 - 130) * warmMix);
          const cb = Math.round(246 + (11 - 246) * warmMix);
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(180,196,225,${alpha.toFixed(3)})`;
        }
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const nightStrength = Math.max(0, 1 - day * 1.35);
    if (nightStrength > 0.05) {
      for (const s of starSeeds) {
        const sx = s.gx * SPACING + SPACING * 0.5;
        const sy = ((s.gy * SPACING + offsetY) % h + h) % h;
        const tw = 0.45 + 0.55 * Math.sin(t * 0.0024 + s.phase);
        const a = nightStrength * tw * 0.85;
        ctx.fillStyle = s.warm
          ? `rgba(251,191,36,${a.toFixed(3)})`
          : `rgba(147,197,253,${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8 + tw * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

/* ================= 4. LEFT SCROLL RAIL ================= */
const railFill = document.getElementById("rail-fill");
const railNum = document.getElementById("rail-num");
const railMode = document.getElementById("rail-mode");
function updateRail() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  const pct = Math.round(ratio * 100);
  if (railFill) railFill.style.height = `${Math.max(8, pct)}%`;
  if (railNum) railNum.textContent = String(pct).padStart(2, "0");
}
window.addEventListener("scroll", updateRail, { passive: true });
window.addEventListener("resize", updateRail);
updateRail();

/* ================= 5. PER-CHAR 2D ZERO-G PHYSICS ENGINE + 3 FONT DEMOS ================= */
const charBodies = [];
let guyFloatState = { x: 0, y: 0, rot: 0, vx: 0, vy: 0, vr: 0 };
let syncGuyAnchor = () => {};

(function initHeadlinePhysics() {
  const rowEn = document.getElementById("title-row-en");
  const rowCn = document.getElementById("title-row-cn");
  if (!rowEn || !rowCn) return;

  const EN_TEXT = "Ryan's Studio.";
  const CN_TEXT = "硅基补全计划";

  function buildChars(container, str, isEn) {
    container.innerHTML = "";
    let afterSpace = false;
    [...str].forEach((ch) => {
      const wrap = document.createElement("span");
      wrap.className = "g-char";
      if (ch === " ") {
        afterSpace = true;
        wrap.classList.add("is-space");
        wrap.innerHTML = "&nbsp;";
        container.appendChild(wrap);
        return;
      }
      if (isEn && afterSpace && ch !== ".") wrap.classList.add("is-outline");
      if (isEn && ch === ".") wrap.classList.add("is-accent");

      const ghost = document.createElement("span");
      ghost.className = "g-ghost";
      ghost.setAttribute("aria-hidden", "true");
      ghost.textContent = ch;

      const body = document.createElement("span");
      body.className = "g-body";
      body.textContent = ch;

      wrap.appendChild(ghost);
      wrap.appendChild(body);
      container.appendChild(wrap);

      const phys = {
        wrap,
        el: body,
        x: 0,
        y: 0,
        rot: 0,
        vx: 0,
        vy: 0,
        vr: 0,
        seed: (charBodies.length + 1) * 1.73,
        dragging: false,
        dragOffX: 0,
        dragOffY: 0,
      };
      charBodies.push(phys);

      // 失重时支持直接鼠标按住把任意字抓起来甩飞！
      body.addEventListener("pointerdown", (e) => {
        if (state.gravity >= 0.75) {
          // 正常重力下点一下单个字也能来个弹簧微弹
          phys.vy = -8;
          phys.vx = (Math.random() - 0.5) * 6;
          phys.vr = (Math.random() - 0.5) * 6;
          SFX.tick();
          return;
        }
        phys.dragging = true;
        body.setPointerCapture?.(e.pointerId);
        const r = wrap.getBoundingClientRect();
        phys.dragOffX = e.clientX - (r.left + r.width / 2 + phys.x);
        phys.dragOffY = e.clientY - (r.top + r.height / 2 + phys.y);
      });
      body.addEventListener("pointermove", (e) => {
        if (!phys.dragging) return;
        const r = wrap.getBoundingClientRect();
        const nx = e.clientX - (r.left + r.width / 2) - phys.dragOffX;
        const ny = e.clientY - (r.top + r.height / 2) - phys.dragOffY;
        phys.vx = (nx - phys.x) * 0.45;
        phys.vy = (ny - phys.y) * 0.45;
        phys.x = nx;
        phys.y = ny;
      });
      body.addEventListener("pointerup", () => { phys.dragging = false; });
      body.addEventListener("pointercancel", () => { phys.dragging = false; });
    });
  }

  buildChars(rowEn, EN_TEXT, true);
  buildChars(rowCn, CN_TEXT, false);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  function stepPhysics(t) {
    const g = state.gravity;
    const isZero = g < 0.75;

    for (const c of charBodies) {
      if (c.dragging) {
        c.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) rotate(${c.rot.toFixed(1)}deg)`;
        continue;
      }

      if (!isZero) {
        // Hooke 弹簧过冲砸落锁位回原位
        c.vx = (c.vx - c.x * 0.16) * 0.72;
        c.vy = (c.vy - c.y * 0.16) * 0.72;
        c.vr = (c.vr - c.rot * 0.16) * 0.72;
        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vr;
        if (Math.abs(c.x) < 0.08 && Math.abs(c.y) < 0.08 && Math.abs(c.rot) < 0.08 && Math.abs(c.vx) < 0.05) {
          c.x = 0; c.y = 0; c.rot = 0; c.vx = 0; c.vy = 0; c.vr = 0;
        }
      } else {
        // 真 2D 零重力 / 反重力上升模拟
        const driftX = Math.sin(t * 0.0011 + c.seed) * 0.055;
        const driftY = Math.cos(t * 0.0013 + c.seed * 1.4) * 0.05;
        const antiG = (g - 0.02) * 0.18; // g=0 悬停微飘，g=-0.4 柔和向上升空

        c.vx += driftX;
        c.vy += driftY + antiG;
        c.vr += Math.sin(t * 0.0009 + c.seed) * 0.035;

        // 鼠标斥力拨字 / 黑洞引力交互
        if (pointer.active) {
          const r = c.wrap.getBoundingClientRect();
          const cx = r.left + r.width / 2 + c.x;
          const cy = r.top + r.height / 2 + c.y;
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155 && dist > 1) {
            const strength = (1 - dist / 155) * 1.45;
            const sign = state.mouseField === "attract" ? -0.75 : 1;
            c.vx += (dx / dist) * strength * sign;
            c.vy += (dy / dist) * strength * sign;
            c.vr += ((dx > 0 ? 1 : -1) * strength * 0.9);
          }
        }

        c.vx *= 0.968;
        c.vy *= 0.968;
        c.vr *= 0.955;
        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vr;

        // 柔和物理边界回弹（防止文字飞出可见区）
        const minX = -95, maxX = 125, minY = -68, maxY = 58;
        if (c.x < minX) { c.x = minX; c.vx = Math.abs(c.vx) * 0.65; }
        if (c.x > maxX) { c.x = maxX; c.vx = -Math.abs(c.vx) * 0.65; }
        if (c.y < minY) { c.y = minY; c.vy = Math.abs(c.vy) * 0.65; }
        if (c.y > maxY) { c.y = maxY; c.vy = -Math.abs(c.vy) * 0.65; }
        if (c.rot > 26) { c.rot = 26; c.vr *= -0.5; }
        if (c.rot < -26) { c.rot = -26; c.vr *= -0.5; }
      }

      c.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) rotate(${c.rot.toFixed(1)}deg)`;
    }

    // Ryan 小人也同步参与失重漂浮！
    const guyEl = document.getElementById("guy");
    if (guyEl) {
      if (!isZero) {
        guyFloatState.vx = (guyFloatState.vx - guyFloatState.x * 0.16) * 0.72;
        guyFloatState.vy = (guyFloatState.vy - guyFloatState.y * 0.16) * 0.72;
        guyFloatState.vr = (guyFloatState.vr - guyFloatState.rot * 0.16) * 0.72;
        guyFloatState.x += guyFloatState.vx;
        guyFloatState.y += guyFloatState.vy;
        guyFloatState.rot += guyFloatState.vr;
      } else {
        const targetY = g < -0.1 ? -52 : -28;
        guyFloatState.vy += (targetY - guyFloatState.y) * 0.015 + Math.sin(t * 0.0018) * 0.08;
        guyFloatState.vx += Math.cos(t * 0.0013) * 0.06;
        guyFloatState.vr += (Math.sin(t * 0.0015) * 9 - guyFloatState.rot) * 0.025;
        guyFloatState.vx *= 0.94;
        guyFloatState.vy *= 0.94;
        guyFloatState.vr *= 0.92;
        guyFloatState.x = Math.max(-60, Math.min(70, guyFloatState.x + guyFloatState.vx));
        guyFloatState.y = Math.max(-72, Math.min(18, guyFloatState.y + guyFloatState.vy));
        guyFloatState.rot = Math.max(-16, Math.min(16, guyFloatState.rot + guyFloatState.vr));
      }
      guyEl.style.transform = `translate(calc(-50% + ${guyFloatState.x.toFixed(1)}px), ${guyFloatState.y.toFixed(1)}px) rotate(${guyFloatState.rot.toFixed(1)}deg)`;
    }

    requestAnimationFrame(stepPhysics);
  }
  requestAnimationFrame(stepPhysics);
})();

function kickHeadlineBurst(power = 1.0) {
  charBodies.forEach((c, idx) => {
    const angle = (idx / Math.max(1, charBodies.length)) * Math.PI * 2 + Math.random() * 0.8;
    c.vx += Math.cos(angle) * (4.5 + Math.random() * 4.5) * power;
    c.vy += (Math.sin(angle) * 3.5 - 3.2) * power;
    c.vr += (Math.random() - 0.5) * 9 * power;
  });
  guyFloatState.vy -= 5.2 * power;
  guyFloatState.vr += (Math.random() - 0.5) * 8 * power;
}

// 3 套失重字体风格 Demo 实时切换
document.querySelectorAll("[data-font-demo]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const demo = btn.dataset.fontDemo;
    document.documentElement.dataset.fontDemo = demo;
    document.querySelectorAll("[data-font-demo]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    SFX.flip();
    kickHeadlineBurst(0.55);
    requestAnimationFrame(() => requestAnimationFrame(syncGuyAnchor));
  });
});

/* ================= 6. UNIFIED GRAVITY CONTROLLER & COMMAND CONSOLE ================= */
document.querySelectorAll(".floatable").forEach((el, idx) => {
  const seed = Number(el.dataset.floatSeed || idx + 1);
  const fx = ((seed * 17) % 13) - 6;
  const fy = -9 - ((seed * 11) % 11);
  const fr = (((seed * 7) % 9) - 4) * 0.32;
  const dur = 3.8 + ((seed * 13) % 18) * 0.14;
  el.style.setProperty("--fx", `${fx}px`);
  el.style.setProperty("--fy", `${fy}px`);
  el.style.setProperty("--fr", `${fr.toFixed(2)}deg`);
  el.style.setProperty("--f-dur", `${dur.toFixed(2)}s`);
  el.style.setProperty("--f-delay", `${(idx * 0.19).toFixed(2)}s`);
});

const promptTyped = document.getElementById("prompt-typed");
const consoleSend = document.getElementById("console-send");
const sendRipple = document.getElementById("send-ripple");
const consoleReply = document.getElementById("console-reply");
const gravitySlider = document.getElementById("gravity-slider");
const chamberGBig = document.getElementById("chamber-g-big");
const chamberSub = document.getElementById("chamber-sub");
const heroGText = document.getElementById("hero-g-text");

let typingToken = 0;
async function typeCommand(text) {
  const token = ++typingToken;
  if (!promptTyped) return;
  promptTyped.textContent = "";
  for (let i = 0; i < text.length; i++) {
    if (token !== typingToken) return;
    promptTyped.textContent += text[i];
    if (i % 2 === 0) SFX.type();
    await new Promise((r) => setTimeout(r, 20 + Math.random() * 40));
  }
}

let chamberShockFn = () => {};

function setGravity(gVal, opts = {}) {
  const prevZero = state.gravity < 0.75;
  const clamped = Math.max(-0.4, Math.min(1.0, gVal));
  state.gravity = clamped;
  const isZero = clamped < 0.75;

  document.body.classList.toggle("is-zero-g", isZero);
  consoleSend?.classList.toggle("is-stop", isZero);

  if (gravitySlider && !opts.fromSlider) {
    gravitySlider.value = String(Math.round(clamped * 100));
  }

  const gStr = `${clamped > 0 ? "+" : ""}${clamped.toFixed(2)} G`;
  if (chamberGBig) chamberGBig.textContent = gStr;
  if (railMode) railMode.textContent = `${clamped.toFixed(1)}G`;

  let statusMsg = "EARTH LOCK · 拖动滑杆或点 Turn off gravity 进入失重";
  let heroMsg = `GRAVITY ${clamped.toFixed(1)}G · ANCHORED`;
  if (clamped < -0.1) {
    statusMsg = "ANTI-GRAVITY ASCEND · 全站字块与粒子反向升空";
    heroMsg = `GRAVITY ${clamped.toFixed(1)}G · ANTI-GRAVITY`;
  } else if (isZero) {
    statusMsg = "ZERO-G FLOATING · 用鼠标拨飞字块或按 ESC 弹簧归位";
    heroMsg = `GRAVITY ${clamped.toFixed(1)}G · ZERO-G FLOATING`;
  }
  if (chamberSub) chamberSub.textContent = statusMsg;
  if (heroGText) heroGText.textContent = heroMsg;

  document.querySelectorAll("[data-g-preset]").forEach((btn) => {
    const pv = parseFloat(btn.dataset.gPreset);
    btn.classList.toggle("is-active", Math.abs(pv - clamped) < 0.08);
  });

  if (consoleReply && !opts.silentReply) {
    consoleReply.textContent = isZero
      ? `${gStr} ACTIVE · 首页大字与小人已失重飘散（鼠标可直接拨飞或拖甩，点红方块/ESC 弹簧锁位）`
      : "1.00 G RESTORED · 所有字块与小人已带弹簧过冲严丝合缝回位";
  }

  // 进入失重瞬间释放轻柔爆散初速度，让所有字当场脱离幽灵残影！
  if (!prevZero && isZero) {
    kickHeadlineBurst(1.0);
    chamberShockFn(0.8);
    SFX.gravity(true);
    const rect = consoleSend?.getBoundingClientRect();
    triggerCanvasWave(rect ? rect.left + rect.width / 2 : window.innerWidth / 2, rect ? rect.top + rect.height / 2 : 300, true);
  } else if (prevZero && !isZero) {
    SFX.gravity(false);
    const rect = consoleSend?.getBoundingClientRect();
    triggerCanvasWave(rect ? rect.left + rect.width / 2 : window.innerWidth / 2, rect ? rect.top + rect.height / 2 : 300, false);
  }
}

function pingSend() {
  if (!sendRipple) return;
  sendRipple.classList.remove("is-ping");
  void sendRipple.offsetWidth;
  sendRipple.classList.add("is-ping");
}

function executeCommand(cmd) {
  pingSend();
  const rect = consoleSend?.getBoundingClientRect();
  const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const cy = rect ? rect.top + rect.height / 2 : 300;

  if (cmd === "gravity") {
    setGravity(state.gravity < 0.75 ? 1.0 : 0.0);
    return;
  }
  if (cmd === "antig") {
    setGravity(state.gravity < -0.1 ? 1.0 : -0.4);
    return;
  }
  if (state.gravity < 0.75) setGravity(1.0);

  if (cmd === "lenticular") {
    SFX.flip();
    triggerCanvasWave(cx, cy, true);
    if (consoleReply) consoleReply.textContent = "LENTICULAR · 正在扫过 Ryan 四媒介并翻转 180°";
    document.getElementById("lab")?.scrollIntoView({ behavior: "smooth", block: "center" });
    runLenticularShowcase();
    return;
  }

  if (cmd === "ship") {
    SFX.ripple();
    triggerCanvasWave(cx, cy, true);
    if (consoleReply) consoleReply.textContent = "SHIPPED · 已切至 3D 悬浮图海巡览全部 24 篇分类手册";
    setSeaMode(true);
    document.getElementById("archive")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

document.querySelectorAll(".cmd-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".cmd-chip").forEach((c) => c.classList.remove("is-selected"));
    chip.classList.add("is-selected");
    state.activeCmd = chip.dataset.cmd;
    typeCommand(chip.dataset.text || "");
    executeCommand(state.activeCmd);
  });
});

consoleSend?.addEventListener("click", () => {
  if (state.gravity < 0.75) setGravity(1.0);
  else executeCommand(state.activeCmd);
});

setTimeout(() => typeCommand("Turn off gravity."), 420);

/* ================= 7. SCENE 04: GRAVITY PHYSICS CHAMBER (60FPS PARTICLES) ================= */
(function initGravityChamber() {
  const wrap = document.getElementById("gravity-chamber");
  const canvas = document.getElementById("gravity-canvas");
  if (!wrap || !canvas) return;
  const ctx = canvas.getContext("2d");

  const TOKENS = ["硅", "基", "补", "全", "0G", "AI", "⚡", "ORCA", "PDF", "99%", "MIT", "RYAN", "FDE", "IP"];
  let w = 0, h = 0, dpr = 1;
  const balls = [];
  const localMouse = { x: -999, y: -999, active: false };

  function resize() {
    const r = wrap.getBoundingClientRect();
    if (!r.width || !r.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!balls.length) {
      TOKENS.forEach((lbl, i) => {
        const rad = lbl.length > 2 ? 21 : 17;
        balls.push({
          lbl,
          r: rad,
          x: 34 + ((i * 59) % Math.max(80, w - 68)),
          y: 36 + ((i * 37) % Math.max(60, h - 72)),
          vx: (Math.random() - 0.5) * 2.4,
          vy: (Math.random() - 0.5) * 1.8,
          warm: i % 3 === 0,
        });
      });
    }
  }

  chamberShockFn = (power = 1.0) => {
    const cx = w / 2, cy = h / 2;
    for (const b of balls) {
      const dx = b.x - cx + (Math.random() - 0.5) * 12;
      const dy = b.y - cy + (Math.random() - 0.5) * 12;
      const d = Math.hypot(dx, dy) || 1;
      b.vx += (dx / d) * 8.5 * power;
      b.vy += (dy / d) * 8.5 * power - 2.2 * power;
    }
  };

  wrap.addEventListener("pointermove", (e) => {
    const r = wrap.getBoundingClientRect();
    localMouse.x = e.clientX - r.left;
    localMouse.y = e.clientY - r.top;
    localMouse.active = true;
  });
  wrap.addEventListener("pointerleave", () => { localMouse.active = false; });
  wrap.addEventListener("pointerdown", () => { chamberShockFn(0.95); SFX.shock(); });
  window.addEventListener("resize", resize);
  resize();

  function tick() {
    if (!w || !h) { requestAnimationFrame(tick); return; }
    ctx.clearRect(0, 0, w, h);

    const gAcc = state.gravity * 0.34;
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      b.vy += gAcc;
      if (Math.abs(state.gravity) < 0.12) {
        b.vx += (Math.random() - 0.5) * 0.08;
        b.vy += (Math.random() - 0.5) * 0.08;
      }

      if (localMouse.active) {
        const dx = b.x - localMouse.x;
        const dy = b.y - localMouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const force = (1 - dist / 110) * 1.3;
          const sign = state.mouseField === "attract" ? -0.9 : 1.1;
          b.vx += (dx / dist) * force * sign;
          b.vy += (dy / dist) * force * sign;
        }
      }

      b.vx *= 0.985;
      b.vy *= 0.985;
      b.x += b.vx;
      b.y += b.vy;

      // 墙面反弹
      if (b.x < b.r + 4) { b.x = b.r + 4; b.vx = Math.abs(b.vx) * 0.78; }
      if (b.x > w - b.r - 4) { b.x = w - b.r - 4; b.vx = -Math.abs(b.vx) * 0.78; }
      if (b.y < b.r + 4) { b.y = b.r + 4; b.vy = Math.abs(b.vy) * 0.78; }
      if (b.y > h - b.r - 4) { b.y = h - b.r - 4; b.vy = -Math.abs(b.vy) * 0.72; }

      // 简单球体互碰
      for (let j = i + 1; j < balls.length; j++) {
        const o = balls[j];
        const dx = o.x - b.x;
        const dy = o.y - b.y;
        const d = Math.hypot(dx, dy);
        const minD = b.r + o.r + 2;
        if (d < minD && d > 0.01) {
          const nx = dx / d, ny = dy / d;
          const overlap = (minD - d) * 0.5;
          b.x -= nx * overlap; b.y -= ny * overlap;
          o.x += nx * overlap; o.y += ny * overlap;
          const dv = (o.vx - b.vx) * nx + (o.vy - b.vy) * ny;
          if (dv < 0) {
            const imp = dv * 0.8;
            b.vx += imp * nx; b.vy += imp * ny;
            o.vx -= imp * nx; o.vy -= imp * ny;
          }
        }
      }

      // 绘制微缩金属质感物理球
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = b.warm ? "rgba(245, 158, 11, 0.14)" : "rgba(59, 130, 246, 0.14)";
      ctx.fill();
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = b.warm ? "rgba(251, 191, 36, 0.55)" : "rgba(96, 165, 250, 0.52)";
      ctx.stroke();

      ctx.fillStyle = b.warm ? "#fde68a" : "#dbeafe";
      ctx.font = "600 10.5px 'IBM Plex Mono', 'Noto Sans SC', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(b.lbl, b.x, b.y + 0.5);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

let lastSliderTick = 100;
gravitySlider?.addEventListener("input", () => {
  const raw = Number(gravitySlider.value);
  if (Math.abs(raw - lastSliderTick) >= 10) {
    lastSliderTick = raw;
    SFX.tick();
  }
  setGravity(raw / 100, { fromSlider: true });
});

document.querySelectorAll("[data-g-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setGravity(parseFloat(btn.dataset.gPreset));
  });
});

document.querySelectorAll("[data-mouse-field]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.mouseField = btn.dataset.mouseField;
    document.querySelectorAll("[data-mouse-field]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    SFX.tick();
  });
});

document.getElementById("shockwave-btn")?.addEventListener("click", (e) => {
  SFX.shock();
  kickHeadlineBurst(1.35);
  chamberShockFn(1.4);
  triggerCanvasWave(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, true);
});

setGravity(1.0, { silentReply: true });

/* ================= 8. SCENE 05: 3D LENTICULAR 4-MEDIA CARD + 180° FLIP ================= */
const lentiStage = document.getElementById("lenticular-stage");
const lentiCard = document.getElementById("lenticular-card");
const lentiRidges = document.getElementById("lenti-ridges");
const lentiSheen = document.getElementById("lenti-sheen");
const lentiReadout = document.getElementById("lenti-angle-readout");
const flipBtn = document.getElementById("flip-180-btn");
const lentiLayers = [...document.querySelectorAll(".lenti-layer")];
const lentiDots = [...document.querySelectorAll(".lenti-dot")];

let lentiAngle = -24;
let lentiFlipped = false;
let lentiMediaIdx = 0;
let ridgeFadeTimer = null;

function applyLenticular(angleDeg, showRidges = true) {
  lentiAngle = Math.max(-28, Math.min(28, angleDeg));
  const norm = (lentiAngle + 28) / 56;
  const idx = Math.min(3, Math.max(0, Math.floor(norm * 4)));
  if (idx !== lentiMediaIdx) { lentiMediaIdx = idx; SFX.tick(); }

  lentiLayers.forEach((layer, i) => layer.classList.toggle("is-visible", i === idx));
  lentiDots.forEach((dot, i) => dot.classList.toggle("is-active", i === idx));

  const baseY = lentiFlipped ? 180 : 0;
  const tiltX = lentiFlipped ? 0 : Math.sin(norm * Math.PI) * 5 - 2.5;
  if (lentiCard) {
    lentiCard.style.transform = `rotateY(${(baseY + (lentiFlipped ? 0 : lentiAngle)).toFixed(1)}deg) rotateX(${tiltX.toFixed(1)}deg)`;
  }
  if (lentiSheen) lentiSheen.style.setProperty("--sheen-x", `${(norm * 100).toFixed(1)}%`);
  if (lentiRidges && showRidges && !lentiFlipped) {
    lentiRidges.style.setProperty("--ridge-op", "0.52");
    clearTimeout(ridgeFadeTimer);
    ridgeFadeTimer = setTimeout(() => lentiRidges.style.setProperty("--ridge-op", "0"), 140);
  }
  if (lentiReadout) {
    lentiReadout.textContent = lentiFlipped
      ? "BACK 180° · WECHAT CARD"
      : `TILT ${lentiAngle >= 0 ? "+" : ""}${Math.round(lentiAngle)}° · MEDIA 0${idx + 1}`;
  }
}

function toggleLenticularFlip(forceState = null) {
  lentiFlipped = forceState !== null ? forceState : !lentiFlipped;
  lentiCard?.classList.add("is-flipping");
  SFX.flip();
  applyLenticular(lentiAngle, false);
  if (flipBtn) flipBtn.textContent = lentiFlipped ? "↻ 翻回正面四媒介光栅" : "↻ 翻转 180° 看背面名片";
  setTimeout(() => lentiCard?.classList.remove("is-flipping"), 740);
}

lentiStage?.addEventListener("pointermove", (e) => {
  if (lentiFlipped) return;
  const rect = lentiStage.getBoundingClientRect();
  applyLenticular(-28 + ((e.clientX - rect.left) / rect.width) * 56, true);
});
lentiStage?.addEventListener("dblclick", () => toggleLenticularFlip());
flipBtn?.addEventListener("click", () => toggleLenticularFlip());
lentiDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    if (lentiFlipped) toggleLenticularFlip(false);
    applyLenticular(Number(dot.dataset.angle || 0), true);
  });
});

async function runLenticularShowcase() {
  if (lentiFlipped) toggleLenticularFlip(false);
  for (const a of [-24, -8, 8, 24]) {
    applyLenticular(a, true);
    await new Promise((r) => setTimeout(r, 380));
  }
  toggleLenticularFlip(true);
}
applyLenticular(-24, false);

/* ================= 9. 3D DIVE-IN & TOUCH-POINT CARD RIPPLE ================= */
const diveCards = [...document.querySelectorAll(".dive-in")];
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  diveCards.forEach((c) => io.observe(c));
} else {
  diveCards.forEach((c) => c.classList.add("is-in"));
}

function spawnCardRipple(evt, tone = "cool") {
  const card = evt.currentTarget?.closest(".motion-card");
  const host = card?.querySelector(".card-ripple-host");
  if (!host) return;
  const rect = host.getBoundingClientRect();
  const x = evt.clientX ? evt.clientX - rect.left : rect.width / 2;
  const y = evt.clientY ? evt.clientY - rect.top : rect.height / 2;
  const el = document.createElement("span");
  el.className = "card-ripple" + (tone === "warm" ? " is-warm" : "");
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  host.appendChild(el);
  SFX.ripple();
  setTimeout(() => el.remove(), 760);
}

/* ================= 10. CARD INTERACTIVE DEMOS (02 / 03 / 04 / 05 / 06) ================= */
const cardCmd = document.getElementById("card-skill-cmd");
const cardMeta = document.getElementById("card-skill-meta");
document.querySelectorAll("[data-card-skill]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const data = SKILLS_MAP[btn.dataset.cardSkill];
    if (!data) return;
    document.querySelectorAll("[data-card-skill]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    if (cardCmd) cardCmd.textContent = data.cmd;
    if (cardMeta) cardMeta.textContent = data.meta;
    spawnCardRipple(e, btn.dataset.rippleTone || "warm");
  });
});
document.getElementById("card-skill-copy")?.addEventListener("click", () => {
  copyText(cardCmd?.textContent?.trim() || "", "Skill 安装命令");
});

let orcaTimers = [];
function replayOrca(e) {
  if (e) spawnCardRipple(e, "cool");
  orcaTimers.forEach(clearTimeout);
  orcaTimers = [];
  const steps = [...document.querySelectorAll("#orca-steps .orca-step")];
  steps.forEach((el) => {
    el.classList.remove("is-done", "is-running");
    el.classList.add("is-wait");
    el.querySelector(".st-state").textContent = "···";
  });
  steps.forEach((el, idx) => {
    orcaTimers.push(setTimeout(() => {
      el.classList.remove("is-wait");
      el.classList.add("is-running");
      el.querySelector(".st-state").textContent = "↻";
      SFX.tick();
    }, idx * 720));
    orcaTimers.push(setTimeout(() => {
      el.classList.remove("is-running");
      el.classList.add("is-done");
      el.querySelector(".st-state").textContent = "✓";
    }, idx * 720 + 540));
  });
}
document.getElementById("replay-orca-btn")?.addEventListener("click", replayOrca);

const walkSprite = document.getElementById("walk-sprite");
document.querySelectorAll("[data-walk]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const mode = btn.dataset.walk;
    document.querySelectorAll("[data-walk]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    walkSprite?.classList.remove("is-fast", "is-paused");
    if (mode === "fast") walkSprite?.classList.add("is-fast");
    if (mode === "pause") walkSprite?.classList.add("is-paused");
    spawnCardRipple(e, btn.dataset.rippleTone || "cool");
  });
});

const benchBody = document.getElementById("bench-body");
function renderBench(key) {
  const item = BENCH_DATA[key];
  if (!item || !benchBody) return;
  benchBody.innerHTML =
    item.rows
      .map(
        (r) => `
      <div class="bench-stat-row">
        <div class="bench-stat-head">
          <span>${r.label}</span>
          <strong>${r.val}</strong>
        </div>
        <div class="bench-bar-bg">
          <div class="bench-bar-fill ${r.cls}" style="width:${r.pct}%"></div>
        </div>
      </div>`
      )
      .join("") + `<div class="bench-note">${item.note}</div>`;
}
document.querySelectorAll("[data-bench]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    document.querySelectorAll("[data-bench]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderBench(btn.dataset.bench);
    spawnCardRipple(e, btn.dataset.rippleTone || "warm");
  });
});
renderBench("context");

const resizerFrame = document.getElementById("resizer-frame");
const dragEdge = document.getElementById("drag-edge");
const viewportReadout = document.getElementById("viewport-readout");
if (resizerFrame && dragEdge) {
  let draggingEdge = false, lastBucket = 10;
  function setFramePct(pct, playTick = false) {
    let clamped = Math.max(48, Math.min(100, pct));
    if (Math.abs(clamped - 52) < 2.2) clamped = 52;
    if (Math.abs(clamped - 74) < 2.2) clamped = 74;
    if (Math.abs(clamped - 100) < 2.2) clamped = 100;
    resizerFrame.style.width = `${clamped.toFixed(1)}%`;
    dragEdge.setAttribute("aria-valuenow", String(Math.round(clamped)));
    if (viewportReadout) {
      const label = clamped <= 56 ? "MOBILE 390" : clamped <= 80 ? "TABLET 768" : "DESKTOP";
      viewportReadout.textContent = `${label} · ${Math.round(clamped)}%`;
    }
    if (playTick) {
      const b = Math.round(clamped / 5);
      if (b !== lastBucket) { lastBucket = b; SFX.tick(); }
    }
  }
  dragEdge.addEventListener("pointerdown", (e) => {
    draggingEdge = true;
    dragEdge.classList.add("is-dragging");
    dragEdge.setPointerCapture?.(e.pointerId);
  });
  dragEdge.addEventListener("pointermove", (e) => {
    if (!draggingEdge) return;
    const trackRect = resizerFrame.parentElement.getBoundingClientRect();
    setFramePct(((e.clientX - trackRect.left) / (trackRect.width - 16)) * 100, true);
  });
  dragEdge.addEventListener("pointerup", () => { draggingEdge = false; dragEdge.classList.remove("is-dragging"); });
}

/* ================= 11. SCENE 08: 4 SKILLS STRIP & 16 GUIDES 3D SEA ↔ GRID ================= */
const skillsBar = document.getElementById("skills-bar");
if (skillsBar) {
  skillsBar.innerHTML = ["koubo-broll", "koubo-canvas", "koubo-pixel", "heijin-cover"]
    .map((key) => {
      const s = SKILLS_MAP[key];
      return `
      <article class="skill-mini-card">
        <div>
          <h4>${s.name}</h4>
          <span>${s.spec}</span>
        </div>
        <p>${s.desc}</p>
        <div class="skill-mini-actions">
          <button class="mini-copy-btn" type="button" data-copy-raw="${s.cmd.replace(/"/g, "&quot;")}" data-copy-lbl="${s.name} 命令">复制命令</button>
          <button class="mini-copy-btn" type="button" data-copy-raw="${s.prompt.replace(/"/g, "&quot;")}" data-copy-lbl="${s.name} 安装话术">复制话术</button>
          <a class="mini-copy-btn" href="${s.url}" target="_blank" rel="noopener noreferrer">源码 ↗</a>
        </div>
      </article>`;
    })
    .join("");
}

const guidesStage = document.getElementById("guides-stage");
const guidesGrid = document.getElementById("guides-grid");
const modeGridBtn = document.getElementById("mode-grid-btn");
const modeSeaBtn = document.getElementById("mode-sea-btn");

function setSeaMode(on) {
  state.seaMode = on;
  guidesStage?.classList.toggle("is-sea", on);
  modeSeaBtn?.classList.toggle("is-active", on);
  modeGridBtn?.classList.toggle("is-active", !on);
  if (!on && guidesGrid) guidesGrid.style.transform = "";
  SFX.flip();
}
modeGridBtn?.addEventListener("click", () => setSeaMode(false));
modeSeaBtn?.addEventListener("click", () => setSeaMode(true));

guidesStage?.addEventListener("pointermove", (e) => {
  if (!state.seaMode || !guidesGrid) return;
  const r = guidesStage.getBoundingClientRect();
  const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
  const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
  guidesGrid.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
});
guidesStage?.addEventListener("pointerleave", () => { if (guidesGrid) guidesGrid.style.transform = ""; });

function renderGuides() {
  if (!guidesGrid) return;
  const q = state.searchQuery.trim().toLowerCase();
  const list = GUIDES_DATA.filter((g) => {
    const matchCat = state.activeFilter === "all" || g.cat === state.activeFilter;
    const matchQ = !q || g.title.toLowerCase().includes(q) || g.sub.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!list.length) {
    guidesGrid.innerHTML = `<div class="guides-empty">没有匹配「${q}」的手册，换个关键词试试</div>`;
    return;
  }

  guidesGrid.innerHTML = list
    .map((g, i) => {
      const sx = (((i * 19) % 15) - 7).toFixed(0);
      const sy = (((i * 11) % 13) - 6).toFixed(0);
      const sz = (((i * 23) % 34) - 10).toFixed(0);
      const srx = ((((i * 7) % 9) - 4) * 1.1).toFixed(1);
      const sry = ((((i * 13) % 9) - 4) * 1.2).toFixed(1);
      return `
      <a class="guide-tile" href="${REPO_GUIDES}${g.file}" target="_blank" rel="noopener noreferrer"
         style="--sx:${sx}px;--sy:${sy}px;--sz:${sz}px;--srx:${srx}deg;--sry:${sry}deg">
        <div class="guide-tile-top">
          <span class="guide-tile-meta"><span>${g.date}</span><em class="guide-cat-tag">${CAT_LABEL[g.cat] || g.cat}</em></span>
          <span>↗</span>
        </div>
        <strong>${g.title}</strong>
        <p>${g.sub}</p>
      </a>`;
    })
    .join("");
}

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.activeFilter = btn.dataset.filter;
    SFX.tick();
    renderGuides();
  });
});
document.getElementById("guide-search")?.addEventListener("input", (e) => {
  state.searchQuery = e.target.value || "";
  renderGuides();
});
renderGuides();

/* ================= 12. GLOBAL COPY & WECHAT MODAL ================= */
document.addEventListener("click", (e) => {
  const rawBtn = e.target.closest("[data-copy-raw]");
  if (rawBtn) { copyText(rawBtn.dataset.copyRaw, rawBtn.dataset.copyLbl); return; }
  const cpBtn = e.target.closest("[data-copy]");
  if (cpBtn) copyText(cpBtn.dataset.copy, cpBtn.dataset.copy);
});

const wxModal = document.getElementById("wx-modal");
function openWxModal(focusKey = "") {
  if (!wxModal) return;
  wxModal.hidden = false;
  document.querySelectorAll("[data-modal-offer]").forEach((el) => {
    el.classList.toggle("is-focus", !!focusKey && el.dataset.modalOffer === focusKey);
  });
  SFX.ripple();
}
function closeWxModal() { if (wxModal) wxModal.hidden = true; }
document.getElementById("open-wx-top")?.addEventListener("click", () => openWxModal());
document.getElementById("open-wx-row")?.addEventListener("click", () => openWxModal());
document.querySelectorAll("[data-open-wx]").forEach((btn) => {
  btn.addEventListener("click", () => openWxModal(btn.dataset.openWx || ""));
});
document.getElementById("close-wx-modal")?.addEventListener("click", closeWxModal);
wxModal?.addEventListener("click", (e) => { if (e.target === wxModal) closeWxModal(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeWxModal();
    if (state.gravity < 0.75) setGravity(1.0);
  }
});

/* ================= 13. REBUILT 16-FRAME FOOT-LOCKED SMOOTH RYAN SPRITE ================= */
(function initSmoothRyan() {
  const stage = document.getElementById("hero-stage");
  const guy = document.getElementById("guy");
  const spr = document.getElementById("spr");
  const rowCn = document.getElementById("title-row-cn");
  const hit = document.getElementById("guy-hit");
  if (!stage || !guy || !spr || !rowCn) return;

  const COLS = 4, ROWS = 4;
  // 16 帧精准索引（全部鞋底对齐红线 + 躯干居中蓝线，彻底告别高抬膝和频繁乱切）
  const F = {
    push: 0,
    walk: [1, 2, 3, 4, 5, 6],
    idle: 7,
    think: [7, 8, 9, 10],
    glasses: [7, 11, 12, 13, 14, 15],
  };

  let pushX = 520, strollX = 760, x = pushX, mode = "push";
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setFrame(idx) {
    const col = idx % COLS;
    const row = Math.floor(idx / COLS);
    spr.style.backgroundPosition = `${(col / (COLS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`;
  }

  function putX(px) {
    x = px;
    guy.style.setProperty("--gx", `${px.toFixed(1)}px`);
  }

  function measure() {
    const sr = stage.getBoundingClientRect();
    const cr = rowCn.getBoundingClientRect();
    // 根据中文行高自适应小人身高（保持 380:420 原比例，绝不拉伸，头顶不压上方英文行）
    const gh = Math.max(98, Math.min(148, Math.round(cr.height * 1.82)));
    const gw = Math.round(gh * (380 / 420));
    guy.style.setProperty("--gw", `${gw}px`);
    guy.style.setProperty("--gh", `${gh}px`);

    // 脚底精准踩在中文行底线略下 6px 处（考虑精灵格底边距 22/420）
    const footPad = gh * (22 / 420);
    const gy = (cr.bottom - sr.top) - (gh - footPad) + 6;
    guy.style.setProperty("--gy", `${gy.toFixed(1)}px`);

    // 推字帧手掌精准轻贴中文末字右侧
    const cnRight = cr.right - sr.left;
    pushX = Math.min(sr.width - gw * 0.45, cnRight + gw * 0.34);
    strollX = Math.max(pushX + 28, Math.min(sr.width - gw * 0.52, pushX + 185));
  }

  syncGuyAnchor = function () {
    stage.classList.remove("pushing");
    measure();
    if (mode === "push") putX(pushX);
    else putX(Math.min(x, strollX));
    stage.classList.toggle("pushing", mode === "push" && state.gravity >= 0.75);
  };

  setFrame(F.push);
  syncGuyAnchor();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncGuyAnchor);
  window.addEventListener("resize", syncGuyAnchor);
  if (still) return;

  hit?.addEventListener("click", () => {
    guy.classList.remove("hop");
    void guy.offsetWidth;
    guy.classList.add("hop");
    SFX.tick();
    const gr = guy.getBoundingClientRect();
    triggerCanvasWave(gr.left + gr.width / 2, gr.top + gr.height / 2, true);
    setTimeout(() => guy.classList.remove("hop"), 560);
  });

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const faceRight = (r) => guy.classList.toggle("right", !!r);

  async function waitWhileZeroG() {
    if (state.gravity >= 0.75) return;
    stage.classList.remove("pushing");
    faceRight(false);
    setFrame(15); // 失重时稳稳保持戴墨镜酷炫悬浮态！
    while (state.gravity < 0.75) {
      await sleep(160);
    }
    setFrame(F.idle);
    await sleep(380);
  }

  async function playSeq(frames, fps, holdMs = 0) {
    for (let i = 0; i < frames.length; i++) {
      if (state.gravity < 0.75) { await waitWhileZeroG(); return false; }
      setFrame(frames[i]);
      await sleep(1000 / fps);
    }
    const end = performance.now() + holdMs;
    while (performance.now() < end) {
      if (state.gravity < 0.75) { await waitWhileZeroG(); return false; }
      await sleep(120);
    }
    return true;
  }

  function walkTo(targetX) {
    return new Promise((resolve) => {
      if (Math.abs(targetX - x) < 8) { resolve(true); return; }
      const goingRight = targetX > x;
      faceRight(goingRight);
      const speedPx = 104; // 严格匹配 6 帧步幅的真实行走速度（防滑步！）
      const walkFps = 7.2;
      let last = 0, t0 = 0;

      function step(now) {
        if (state.gravity < 0.75) {
          resolve(false);
          return;
        }
        if (!t0) t0 = now;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
        last = now;
        const fIdx = Math.floor(((now - t0) / 1000) * walkFps) % F.walk.length;
        setFrame(F.walk[fIdx]);

        const move = speedPx * dt;
        if (Math.abs(targetX - x) <= move) {
          putX(targetX);
          setFrame(F.idle);
          resolve(true);
          return;
        }
        putX(x + (goingRight ? move : -move));
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // 克制丝滑的三幕舒缓循环（以插兜站立帧为自然中转，彻底告别频繁乱切！）
  (async function smoothLoop() {
    for (;;) {
      await waitWhileZeroG();
      measure();
      mode = "push";
      faceRight(false);
      putX(pushX);
      setFrame(F.push);
      stage.classList.toggle("pushing", state.gravity >= 0.75);
      // 安静稳稳推字 6.5 秒，不吵眼
      if (!(await playSeq([F.push], 2, 6200))) continue;

      stage.classList.remove("pushing");
      mode = "stroll";
      setFrame(F.idle);
      await sleep(420);

      // 丝滑 6 帧自然散步到右侧空位（若屏幕窄则原地酷站）
      if (strollX - pushX > 36) {
        if (!(await walkTo(strollX))) continue;
      }
      faceRight(false);
      if (!(await playSeq([F.idle], 2, 520))) continue;

      // 顺滑接：托腮思考（带 3 颗橙色思考点）
      if (!(await playSeq(F.think, 5.5, 3400))) continue;
      if (!(await playSeq([9, 8, F.idle], 6, 480))) continue;

      // 顺滑接：单手戴上墨镜耍帅 4.2 秒
      if (!(await playSeq(F.glasses, 6, 4200))) continue;
      if (!(await playSeq([14, 13, 12, 11, F.idle], 7, 520))) continue;

      // 丝滑散步回大字旁
      if (strollX - pushX > 36) {
        if (!(await walkTo(pushX))) continue;
      }
      faceRight(false);
      await sleep(360);
    }
  })();
})();
