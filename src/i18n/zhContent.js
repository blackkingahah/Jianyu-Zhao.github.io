export const zhNavLabels = {
  about: "关于我",
  news: "最新动态",
  publications: "学术论文",
  projects: "科研项目",
  experience: "科研经历",
  education: "教育背景",
  awards: "荣誉获奖",
  "daily-papers": "前沿动态",
};

export const zhIntro = {
  ariaLabel: "赵健宇学术交互展示页",
  themeGroupLabel: "外观主题",
  themes: {
    system: "系统",
    light: "浅色",
    dark: "深色",
  },
  researchLine: ["空间智能", "可控视频生成", "GUI Agent 递归自我进化 (RSI)"],
  credentialsAriaLabel: "学术与科研亮点",
  credentials: {
    sigs: {
      title: "清华大学 SIGS",
      badge: "2026.10–2027.01",
      sub: "科研实习生 · 视频生成与 GUI RSI",
      logoAlt: "清华大学校徽",
    },
    pku: {
      title: "北京大学",
      badge: "2026.04–2026.08",
      sub: "前实习生 · 具身与空间智能",
      logoAlt: "北京大学校徽",
    },
    hebut: {
      title: "河北工业大学",
      badge: "211 工程",
      sub: "综测 1/136 · 绩点 2/136 (3.96)",
      logoAlt: "河北工业大学校徽",
    },
  },
  emailCopied: "已复制邮箱",
  copyEmailTitle: (val) => `复制邮箱：${val}`,
  wechatLabel: (val) => `微信：${val}`,
  wechatCopied: "已复制微信号",
  copyWechatTitle: (val) => `复制微信号：${val}`,
  cvLabel: "个人简历",
  enterLabel: "浏览学术主页",
  enterAria: "滚动至学术主页正文",
  pauseLabel: "暂停背景动画",
  resumeLabel: "恢复背景动画",
};

export const zhAbout = {
  paragraphs: [
    [
      { text: "你好，我是" },
      { text: "赵健宇（Jianyu Zhao）", strong: true },
      { text: "，现为" },
      { text: "河北工业大学（国家“211工程”）", strong: true },
      { text: "电子信息工程专业本科生，" },
      { text: "综合排名 1 / 136、绩点排名 2 / 136（专业前 1.5%，GPA 3.96/4.0）", strong: true },
      { text: "。我的研究兴趣聚焦于" },
      { text: "可控视频生成、GUI Agent 递归自我进化（RSI）、具身智能与空间智能以及计算机视觉", strong: true },
      { text: "。" },
    ],
    [
      { text: "2026 年 10 月至 2027 年 1 月（2026.10 – 2027.01），我在" },
      { text: "清华大学深圳国际研究生院（Tsinghua SIGS）", strong: true },
      { text: "担任科研实习生，从事可控视频生成与 GUI Agent RSI 研究。此前（2026.04 – 2026.08），我于" },
      { text: "北京大学计算机学院（PKU）", strong: true },
      { text: "完成科研实习，研究面向稀疏图像的相机可控流式 3D 世界模型与跨视角物体一致性。计算机视觉方面，我以独立第一作者完成论文 GeoHaze（几何条件谱传播的结构保持图像去雾），已被 " },
      { text: "ICLR 2027 接收为 Poster", strong: true },
      { text: "；并以共同第一作者（导师共一第一、本人共一第二）完成一步生成先验视觉复原匿名论文，投稿 " },
      { text: "CVPR 2027", strong: true },
      { text: "（CVPR 论文题目与技术细节在双盲评审期间隐去）。此外，我曾获第十五届“挑战杯”河北省特等奖及 2025 年全国大学生数学建模竞赛国家二等奖。" },
    ],
  ],
  quote: {
    text: "有志者，事竟成，破釜沉舟，百二秦关终属楚；苦心人，天不负，卧薪尝胆，三千越甲可吞吴。",
    author: "蒲松龄 · 有志者事竟成",
  },
};

export const zhNewsItems = [
  {
    date: "2026.12",
    segments: [
      { text: "独立第一作者论文 " },
      { text: "GeoHaze: Geometry-Conditioned Spectral Propagation for Structure-Preserving Image Dehazing", strong: true },
      { text: " 被 " },
      { text: "ICLR 2027 接收为 Poster", strong: true },
      { text: "。" },
    ],
  },
  {
    date: "2026.11",
    segments: [
      { text: "以" },
      { text: "共同第一作者（导师共一第一、本人共一第二）", strong: true },
      { text: "向 " },
      { text: "CVPR 2027", strong: true },
      { text: " 投稿一步生成先验视觉复原论文（双盲匿名评审中）。" },
    ],
  },
  {
    date: "2026.10",
    segments: [
      { text: "加入" },
      { text: "清华大学深圳国际研究生院（清华大学）", strong: true },
      { text: "担任科研实习生，开展可控视频生成与 GUI Agent RSI 方向研究。" },
    ],
  },
  {
    date: "2026.09",
    segments: [
      { text: "以" },
      { text: "独立第一作者", strong: true },
      { text: "向 " },
      { text: "ICLR 2027", strong: true },
      { text: " 投稿图像去雾论文 GeoHaze。" },
    ],
  },
  {
    date: "2026.08",
    segments: [
      { text: "完成在" },
      { text: "北京大学计算机学院", strong: true },
      { text: "的科研实习，研究面向稀疏视角的流式 3D 世界生成与跨视角物体一致性。" },
    ],
  },
  {
    date: "2026.07",
    segments: [
      { text: "荣获第十五届“挑战杯”河北省大学生创业计划竞赛" },
      { text: "河北省特等奖", strong: true },
      { text: "。" },
    ],
  },
  {
    date: "2026.04",
    segments: [
      { text: "加入" },
      { text: "北京大学计算机学院", strong: true },
      { text: "担任科研实习生，从事具身智能与空间智能方向研究。" },
    ],
  },
  {
    date: "2025.11",
    segments: [
      { text: "作为队长荣获 2025 年高教社杯全国大学生数学建模竞赛" },
      { text: "国家二等奖", strong: true },
      { text: "，并在河北工业大学取得" },
      { text: "综合排名 1 / 136、绩点排名 2 / 136（GPA 3.96/4.0）", strong: true },
      { text: "。" },
    ],
  },
];

export const zhPublicationsById = {
  "iclr2027-restoration": {
    title: "GeoHaze: Geometry-Conditioned Spectral Propagation for Structure-Preserving Image Dehazing",
    abstract: "浓雾会抹去自然与遥感图像中的纹理并使结构恢复变得困难，而将单目深度直接融合进 RGB 特征又容易把几何误差带入复原结果。GeoHaze 是一种几何条件谱传播去雾网络：利用单目深度引导 RGB 特征的阻尼波传播，使场景结构沿几何传播，并通过高低频解耦分别恢复场景结构与纹理细节。该设计提升了结构一致性，并显著降低了模型对含噪、模糊或偏移深度的敏感性。论文已被 ICLR 2027 接收为 Poster。",
    authors: [
      { text: "赵健宇（Jianyu Zhao）", strong: true },
      { text: " 等" },
    ],
    authorTag: {
      label: "独立第一作者 · 已录用（Poster）",
      type: "rank",
    },
    venue: "ICLR 2027 · Poster",
    tags: ["计算机视觉", "图像去雾", "几何条件传播", "结构保持"],
    citation: "J. Zhao et al., “GeoHaze: Geometry-Conditioned Spectral Propagation for Structure-Preserving Image Dehazing,” in Proc. International Conference on Learning Representations (ICLR), 2027 (Poster).",
  },
  "cvpr2027-onestep-restoration": {
    title: "面向真实场景视觉复原的空间自适应一步生成先验（双盲匿名）",
    abstract: "真实世界的环境退化在图像之间以及同一场景的不同空间区域均存在显著差异，而基于预训练潜空间生成先验的现有一步复原流程通常仅暴露单一全局条件标量。本文提出一种解耦条件机制，在预训练主干外部将图像级退化强度调度与局部空间调制相分离，在保持原有单步推理接口不变的同时，有效提升真实场景感知质量与下游识别表现。该论文目前处于 CVPR 2027 双盲评审阶段（共同第一作者：导师共一第一、赵健宇共一第二）。评审期间按规范隐去具体题目、方法命名、架构组件、合作者名单及定量指标表。",
    authors: [
      { text: "导师*, " },
      { text: "赵健宇（Jianyu Zhao）*", strong: true },
      { text: " 等（*共同第一作者；双盲评审期间隐去其余作者）" },
    ],
    authorTag: {
      label: "共同第一作者（导师第一 · 本人第二）",
      type: "rank",
    },
    venue: "CVPR 2027 · 在投",
    tags: ["计算机视觉", "生成先验", "一步复原", "双盲评审"],
    citation: "Advisor*, J. Zhao* et al. (*Equal contribution), “Spatially Adaptive One-Step Generative Prior for Real-World Visual Restoration (Title Anonymized),” Manuscript under review at CVPR 2027, 2026.",
  },
};

export const zhPublicationPreviewsById = {
  "iclr2027-restoration": {
    name: "GeoHaze",
    category: "计算机视觉 · ICLR 2027 · POSTER",
    takeaway: "以单目深度引导 RGB 特征的阻尼波传播，并通过高低频解耦分别恢复场景结构与纹理细节。",
    intro: "在浓雾条件下，深度信息可提供关键的非局部布局线索，但将存在误差的深度直接融合进外观特征会把几何误差带入复原结果。本篇独立第一作者论文提出 GeoHaze——面向自然与遥感图像、结构保持的几何条件谱传播去雾网络，已被 ICLR 2027 接收为 Poster。",
    headline: "方法概览",
    figureCaption: "图 1 · 纯 RGB 复原、直接深度融合与几何引导传播的效果对比。",
    steps: [
      {
        title: "深度条件的波传播",
        text: "利用单目深度引导 RGB 特征的阻尼波传播，并自适应调节波速与阻尼，使结构沿场景几何传播而不是被直接融合。",
      },
      {
        title: "高低频解耦",
        text: "几何门控的频率解耦分别重建场景结构与纹理细节，在保持连贯布局的同时恢复细腻纹理。",
      },
      {
        title: "对深度扰动的鲁棒性",
        text: "在自然图像与遥感基准上验证，并在深度输入的高斯噪声、模糊与边缘偏移三类受控扰动下测试鲁棒性。",
      },
    ],
    method: "以独立第一作者主导全部科研流程，涵盖问题定义、网络设计、多卡集群训练、对比与消融实验及论文撰写。该论文已被 ICLR 2027 接收为 Poster。",
    labels: {
      idea: "研究方向",
      method: "方法简介",
      abstract: "论文摘要",
    },
  },
  "cvpr2027-onestep-restoration": {
    name: "匿名在投论文 · CVPR 2027",
    category: "计算机视觉 · 共同第一作者（导师第一，本人第二）· 双盲在投",
    takeaway: "在预训练生成先验外部解耦全局退化强度与局部空间自适应性，实现单步真实场景视觉复原。",
    intro: "预训练潜空间生成模型为单步图像复原提供了强大的视觉先验，但其标量条件接口难以同时刻画跨图像的整体退化程度与单图内的空间非均匀退化。本篇共同第一作者论文（导师共一第一、赵健宇共一第二，CVPR 2027 在投）在不改动预训练主干接口的前提下，将单图强度调度与外部空间潜变量调制分离。双盲评审期间隐去具体命名、公式与定量指标表。",
    headline: "首页效果图与定性对比（双盲匿名）",
    figureCaption: "图 1 · 首页效果概览：归一化指标雷达图、全局与空间调制对比，以及夜间、林区和交通真实场景的定性对比（CVPR 2027 双盲评审期间已作匿名处理）。",
    steps: [
      {
        title: "单图自适应强度调度",
        text: "结合视觉与几何线索自动估计场景退化强度，以输入自适应的条件等级查询预训练生成主干。",
      },
      {
        title: "外部空间残差调制",
        text: "在空间维度重新分配单步预测的潜空间残差，无需修改预训练标量时间接口，也无需多步采样。",
      },
      {
        title: "真实场景泛化与下游增益",
        text: "在真实基准上展现出稳定的感知质量、跨域泛化及下游目标识别提升；录用后公开完整细节。",
      },
    ],
    method: "以共同第一作者（导师第一、赵健宇第二）深度参与方法建模、轻量化条件模块设计、参数高效生成先验适配、跨域评测与消融分析，目前处于 CVPR 2027 双盲评审阶段。",
    labels: {
      idea: "研究方向",
      method: "双盲摘要",
      abstract: "论文摘要",
    },
  },
};

export const zhProjects = [
  {
    title: "面向跨视角一致性的流式相机可控 3D 世界模型",
    meta: "具身智能 · 北京大学",
    text: "基于 Wan2.1（演示采用 1.3B 模型）/ Wan2.2 结合对比学习构建流式空间世界模型：利用相机位姿与深度将稀疏 2D 视角反投影为 3D 点云，联合实现新视角渲染、生成式遮挡补全与实例分割，在 RealEstate5k 等真实场景数据集上支持无界相机轨迹漫游与跨视角物体一致性锁定。",
    note: "北京大学计算机学院科研实习项目（2026.04 – 2026.08）。同步 81 帧轨迹对比视频由 Wan2.1-1.3B 生成：左侧为稀疏 3D 点云渲染输入，右侧为流式世界模型补全输出。",
    demos: [
      {
        badge: "输入 · 3D 反投影",
        label: "稀疏 3D 点云渲染",
        caption: "将稀疏 2D 视角沿新相机轨迹反投影为 3D 点云（黑色区域代表未观测到的遮挡空洞）。",
      },
      {
        badge: "输出 · WAN2.1-1.3B",
        label: "流式世界模型补全（Wan2.1-1.3B）",
        caption: "基于 Wan2.1-1.3B 的相机可控流式生成无缝补全遮挡区域，同时保持跨视角物体一致性。",
      },
    ],
    keyframes: [
      {
        label: "t = 0.5s · 入户与沙发",
        caption: "从稀疏双开门点云观测中完整补全左侧被遮挡家具与墙面装饰画。",
      },
      {
        label: "t = 2.5s · 室内环扫视角",
        caption: "在大角度相机旋转过程中稳定保持床体几何、门框结构与地面布局一致。",
      },
      {
        label: "t = 4.3s · 窗边与床体",
        caption: "有效消除前景严重点云空洞与去遮挡伪影，同时锁定完整房间结构。",
      },
    ],
  },
  {
    title: "基于混合信号分解与 SSA-CNN-BiLSTM-Attention 的风电功率预测系统",
    meta: "竞赛项目 · 河北工业大学",
    text: "2025 年中国大学生计算机设计大赛河北赛区二等奖参赛项目。针对风电功率序列强非平稳性与噪声干扰问题，采用 CEEMDAN 初次模态分解、基于样本熵的 K-means 频段聚类与高频分量 VMD 二次分解，并结合麻雀搜索算法（SSA）优化 CNN-BiLSTM-Attention 时空预测网络（内蒙古风电场实测数据上 R² 达 98.61%，RMSE 较基线降低 71.68%）。",
    note: "2025 年中国大学生计算机设计大赛（河北赛区二等奖）参赛项目：负责竞赛建模、方案实现与结果展示；相关团队技术参考论文见下方 DOI 链接。",
  },
];

export const zhExperiences = [
  {
    organization: "清华大学深圳国际研究生院（清华大学）",
    period: "2026.10 — 2027.01",
    location: "中国 · 深圳",
    role: "科研实习生 · 可控视频生成与 GUI Agent RSI",
    details: [
      {
        label: "可控视频生成：",
        text: "研究细粒度可控视频生成模型，聚焦时空一致性保持与多条件引导视频合成。",
      },
      {
        label: "GUI Agent RSI：",
        text: "探索 GUI Agent 递归自我进化（Recursive Self-Improvement），提升交互环境中的自主感知、动作规划与迭代自我演化能力。",
      },
    ],
  },
  {
    organization: "北京大学计算机学院",
    period: "2026.04 — 2026.08",
    location: "中国 · 北京",
    role: "科研实习生 · 具身智能与空间智能",
    details: [
      {
        label: "研究课题：",
        text: "稀疏图像下的空间智能跨视角物体一致性——解决真实机器人稀疏场景生成中的跨视角物体漂移与实例分割不一致问题。",
      },
      {
        label: "技术方案：",
        text: "基于 Wan2.1/2.2 世界模型主干结合对比学习实现流式相机可控生成；借助相机位姿与深度将 2D 视角反投影为 3D 点云，联合完成渲染、世界模型补全与实例分割。",
      },
      {
        label: "研究成果：",
        text: "在 RealEstate5k 等基准上实现稀疏图像驱动的无界相机轨迹探索与稳定物体锁定，性能媲美全帧世界模型。",
      },
    ],
  },
  {
    organization: "河北工业大学（国家“211工程”）",
    period: "2024.09 — 至今",
    location: "中国 · 天津",
    role: "本科生科研 · 电子信息工程专业",
    details: [
      {
        label: "计算机视觉：",
        text: "以独立第一作者完成论文 GeoHaze（几何条件谱传播的结构保持图像去雾，ICLR 2027 Poster），并以共同第一作者（导师第一、本人第二）完成一步生成先验视觉复原论文（CVPR 2027 双盲在投）；CVPR 论文题目与技术细节按双盲规范匿名。",
      },
      {
        label: "学科竞赛与荣誉：",
        text: "荣获第十五届“挑战杯”河北省特等奖、2025 年全国大学生数学建模竞赛国家二等奖（队长）及中国大学生计算机设计大赛河北赛区二等奖。",
      },
      {
        label: "学业与工程：",
        text: "综合排名 1/136、绩点排名 2/136（专业前 1.5%，GPA 3.96/4.0，已修 132 学分）；具备多卡集群训练、STM32 单片机系统开发以及 Origin / Visio 学术制图经验。",
      },
    ],
  },
];

export const zhEducation = [
  {
    institution: "河北工业大学（国家“211工程”）",
    degree: "电子信息工程 · 工学学士",
    field: "电子信息工程学院 · 综合排名 1/136 · 绩点排名 2/136（专业前 1.5%，GPA 3.96/4.0）· 已修 132 学分",
    period: "2024.09 — 2028.07（预计）",
    location: "中国 · 天津",
    description: "代表课程：线性代数（100）、大学物理 IA（100）、高等数学 IB（99）& IA（98）、高级语言程序设计 C++（98）、数字电子技术（98）、电子线路（96）、复变函数与积分变换（96）、MATLAB 仿真（96）、信号与线性系统（93）、微机原理（93）、电磁场与电磁波（92）、单片机系统设计（优秀）、7 门数学建模课程（全部优秀）。英语水平：CET-6 435（2026 年 6 月：听力 150、阅读 158、写作与翻译 127）。",
  },
];

export const zhAwards = [
  {
    title: "2025 年高教社杯全国大学生数学建模竞赛国家二等奖",
    organization: "中国工业与应用数学学会（本科组国家级二等奖）",
    year: "2025.11",
    description: "担任队长（第一顺位参赛队员：赵健宇），获本科组全国二等奖。",
  },
  {
    title: "第十五届“挑战杯”河北省大学生创业计划竞赛特等奖",
    organization: "共青团河北省委、河北省教育厅等（省级特等奖）",
    year: "2026.07",
    description: "参赛项目：《探微智检——电触头材料微观可靠性多模态评估专家》。",
  },
  {
    title: "中国大学生计算机设计大赛河北赛区二等奖",
    organization: "中国大学生计算机设计大赛组委会",
    year: "2025",
    description: "参赛项目聚焦基于 CEEMDAN–VMD 双重分解与 SSA-CNN-BiLSTM-Attention 的超短期风电功率预测。",
  },
  {
    title: "河北工业大学一等奖学金",
    organization: "河北工业大学",
    year: "2026",
    description: "综合排名 1 / 136、绩点排名 2 / 136（专业前 1.5%，GPA 3.96 / 4.0）。",
  },
  {
    title: "河北工业大学校级三好学生",
    organization: "河北工业大学",
    year: "2026",
  },
  {
    title: "河北工业大学一等奖学金",
    organization: "河北工业大学",
    year: "2025",
    description: "综合排名 1 / 136、绩点排名 2 / 136（专业前 1.5%，GPA 3.96 / 4.0）。",
  },
  {
    title: "河北工业大学校级三好学生",
    organization: "河北工业大学",
    year: "2025",
  },
];

export const zhHero = {
  name: "赵健宇",
  title: "本科生 · 河北工业大学（211 工程）",
  descriptions: [
    "河北工业大学 (211) · 综测 1/136 · 绩点 2/136",
    "清华大学 SIGS（2026.10–2027.01）",
    "北京大学前科研实习生（2026.04–2026.08）",
    "视频生成、空间智能与 GUI RSI",
  ],
  primaryLinks: {
    "Curriculum Vitae": "个人简历 (CV)",
    GitHub: "GitHub",
  },
  contacts: {
    Email: "邮箱",
    WeChat: "微信",
  },
  socialLabels: {
    Email: "邮箱",
    GitHub: "GitHub",
  },
  copied: "已复制",
  copyPrefix: "复制",
  lastUpdated: "最后更新：",
  directContactAria: "直接联系方式",
};

export const zhUi = {
  langSwitcherAria: "语言切换",
  headerSwitchLight: "切换浅色模式",
  headerSwitchDark: "切换深色模式",
  headerOpenMenu: "展开导航菜单",
  headerCloseMenu: "关闭导航菜单",
  newsTitle: "最新动态",
  newsExpandAll: (n) => `展开全部 (${n})`,
  newsCollapse: "收起",
  newsFooterExpand: (n) => `框内滚动或展开全部 ${n} 条动态`,
  newsFooterCollapse: "收起为紧凑滚动框",
  publicationsTitle: "学术论文",
  pubPaper: "论文",
  pubPreview: "预览",
  pubCite: "引用",
  pubCopied: "已复制",
  pubCitedBy: (n) => `引用 ${n}`,
  pubPreviewAria: (title) => `预览论文：${title}`,
  previewPrev: "上一篇",
  previewNext: "下一篇",
  previewClose: "关闭论文预览",
  previewUnderReview: "在投中",
  previewFullText: "阅读全文",
  previewFit: "适应窗口",
  previewEnlarge: "放大图像",
  previewBottomReview: "双盲评审中 · 录用后公开 PDF",
  previewContinue: "继续阅读完整论文",
  previewNoAbstract: "暂未提供摘要。",
  projectsTitle: "代表性项目",
  projPause: "暂停",
  projPlay: "播放",
  projSync: "同步重播",
  projSyncTitle: "将左右视频重置至起点同步播放",
  projFullView: "全屏对比",
  projLoading: "视频加载中…",
  projControlsAria: "同步演示视频控制",
  projModalEyebrow: "北京大学 · 同步 81 帧相机轨迹演示",
  projKeyframeHeader: (model) => `轨迹关键帧对比（3D 点云 → ${model}）`,
  projKeyframeHint: "点击任意对比组查看高清原图",
  projKeyframeEyebrow: (label) => `关键帧对比 · ${label}`,
  projInputTag: "输入",
  projOutputTag: "输出",
  projModalInputBadge: "输入 · 3D 点云",
  projModalInputTitle: "稀疏 3D 点云渲染",
  projModalInputCaption: "沿相机轨迹反投影得到的稀疏 2D 视角，黑色区域表示未观测到的遮挡空洞。",
  projModalClose: "关闭预览",
  projZoomDiagram: "查看流程图",
  projFlowchartEyebrow: "方法架构流程图 · 团队技术资料参考",
  projFlowchartCaption: "CEEMDAN 初次分解 → 样本熵 K-means 聚类 → 高频 VMD 二次分解 → SSA 优化 CNN-BiLSTM-Attention 预测网络（参考：Wu et al., International Journal of Green Energy, 2025）。",
  experienceTitle: "科研经历",
  educationTitle: "教育背景",
  awardsTitle: "荣誉奖项与证书",
  certButton: "查看证书",
  awardPaperButton: "相关论文 (DOI)",
  awardCiteButton: "引用",
  awardCopiedButton: "已复制",
  awardCitationPrefix: "参考论文：",
  certGalleryAria: "获奖与荣誉证书展示",
  certPrev: "上一张证书",
  certNext: "下一张证书",
  certClose: "关闭证书预览",
  footerCopyright: (year) => `© ${year} 赵健宇 (Jianyu Zhao).`,
  backToTop: "返回顶部",
};

export function getLocalizedHero(hero, lang) {
  if (lang !== "zh") return hero;
  return {
    ...hero,
    name: zhHero.name,
    title: zhHero.title,
    descriptions: hero.descriptions.map((item, idx) => ({
      ...item,
      text: zhHero.descriptions[idx] || item.text,
    })),
    primaryLinks: hero.primaryLinks.map((link) => ({
      ...link,
      label: zhHero.primaryLinks[link.label] || link.label,
    })),
    contacts: (hero.contacts || []).map((contact) => ({
      ...contact,
      label: zhHero.contacts[contact.label] || contact.label,
    })),
    socialLinks: hero.socialLinks.map((item) => ({
      ...item,
      label: zhHero.socialLabels[item.label] || item.label,
    })),
  };
}

export function getLocalizedPublications(publications, lang) {
  if (lang !== "zh") return publications;
  return publications.map((paper) => {
    const zh = zhPublicationsById[paper.id];
    if (!zh) return paper;
    return { ...paper, ...zh };
  });
}

export function getLocalizedPublicationPreview(id, baseStory, lang) {
  if (lang !== "zh") return baseStory;
  const zh = zhPublicationPreviewsById[id];
  if (!zh) return baseStory;
  return {
    ...baseStory,
    ...zh,
    labels: {
      ...(baseStory?.labels || {}),
      ...(zh.labels || {}),
    },
  };
}

export function getLocalizedProjects(projects, lang) {
  if (lang !== "zh") return projects;
  return projects.map((project, idx) => {
    const zh = zhProjects[idx];
    if (!zh) return project;
    return {
      ...project,
      title: zh.title || project.title,
      meta: zh.meta || project.meta,
      text: zh.text || project.text,
      note: zh.note || project.note,
      demos: (project.demos || []).map((demo, dIdx) => ({
        ...demo,
        ...(zh.demos?.[dIdx] || {}),
      })),
      keyframes: (project.keyframes || []).map((kf, kIdx) => ({
        ...kf,
        ...(zh.keyframes?.[kIdx] || {}),
      })),
    };
  });
}

export function getLocalizedExperiences(experiences, lang) {
  if (lang !== "zh") return experiences;
  return experiences.map((exp, idx) => {
    const zh = zhExperiences[idx];
    if (!zh) return exp;
    return { ...exp, ...zh };
  });
}

export function getLocalizedEducation(education, lang) {
  if (lang !== "zh") return education;
  return {
    ...education,
    items: (education.items || []).map((item, idx) => ({
      ...item,
      ...(zhEducation[idx] || {}),
    })),
  };
}

export function getLocalizedAwards(awards, lang) {
  if (lang !== "zh") return awards;
  return {
    ...awards,
    items: (awards.items || []).map((item, idx) => ({
      ...item,
      ...(zhAwards[idx] || {}),
    })),
  };
}
