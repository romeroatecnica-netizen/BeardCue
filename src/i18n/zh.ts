import type { LocaleData } from './types';

export const zh: LocaleData = {
  langName: '中文',
  seo: {
    title: 'BeardCue — 男士脸型与胡须、八字胡及发型搭配指南',
    description:
      '根据脸型、发质和胡须密度匹配最合适的胡须、八字胡与男士发型。提供静态SVG比例示意图、日常护理建议和WhatsApp风格挑战分享。',
    keywords:
      '男士脸型胡须发型搭配指南, 不同脸型适合什么发型和胡子, 修剪胡须颈线规则, WhatsApp风格分享',
    howToName: '如何根据脸型匹配胡须、八字胡与发型',
    howToDescription: '识别面部比例、结合发质与胡须密度、查看联动护理建议并通过WhatsApp分享。',
    howToSteps: [
      {
        name: '确定脸型',
        text: '对比额头、颧骨与下颌宽度，在鹅蛋脸、圆脸、方脸、长脸、菱形脸和心形脸中选择。',
      },
      {
        name: '选择发质与胡须密度',
        text: '结合直发、波浪发、卷发或细软发质，以及浓密络腮胡、短胡茬、八字胡/山羊胡或净面。',
      },
      {
        name: '查看SVG比例图与护理规范',
        text: '检查顶部蓬松度、两侧渐变、喉结上方两指颈线、颧骨线、自然眉形及日常护肤。',
      },
      {
        name: '通过WhatsApp分享或发起挑战',
        text: '无需上传照片，直接生成#c=编码链接与朋友或理发师对比。',
      },
    ],
    faqs: [
      {
        q: '如何判断哪种胡须和发型最适合我的脸型？',
        a: '核心原则是视觉平衡：圆脸需要增加顶部高度与下颌线条；长脸需要控制头顶高度并保留两侧层次；菱形脸与心形脸适合在下巴增加胡须分量。',
      },
      {
        q: '胡须颈线应该修剪在什么位置？',
        a: '将两根手指放在喉结上方，向两侧耳垂下方画出柔和的U形弧线，下方区域剃净即可让下颌更立体。',
      },
      {
        q: 'BeardCue会上传照片或调用付费AI接口吗？',
        a: '不会。所有功能100%在浏览器本地确定性运行，采用静态SVG、localStorage与#c=链接编码。',
      },
      {
        q: 'WhatsApp风格挑战是如何运作的？',
        a: '点击分享后，您的脸型配置、所选造型和协调度评分会直接编码进#c=链接中，好友打开即可并排对比。',
      },
    ],
  },
  nav: {
    studio: '造型诊断',
    grooming: '护理规范',
    saved: '本地保存',
    guide: '搭配指南',
    printCard: '打印卡片',
  },
  hero: {
    kicker: '男士面部比例与理容美学',
    title: '根据脸型精准匹配胡须、八字胡与发型',
    subtitle:
      '选择您的脸型、发质与胡须密度，在静态SVG比例图中查看顶部蓬松度与下颌轮廓线，获取配套理容建议并分享至WhatsApp。',
    clientSideBadge: '100% 浏览器本地运行 · 无需上传照片 · URL编码WhatsApp分享',
  },
  controls: {
    faceShapeLabel: '脸型',
    hairTypeLabel: '发质',
    densityLabel: '胡须密度',
    focusLabel: '造型目标',
    resetDefaults: '重置',
    toggleGrid: '比例参考线',
    gridOn: '显示参考线',
    gridOff: '隐藏参考线',
  },
  faceShapes: {
    oval: {
      label: '鹅蛋脸',
      trait: '纵横比例协调，下颌线条柔和',
      avoidTip: '避免过高的飞机头搭配过长的尖下巴胡须，以免拉长脸部。',
    },
    round: {
      label: '圆脸',
      trait: '双颊饱满，长宽比例接近',
      avoidTip: '避免两侧蓬松的宽胡须或厚重齐刘海进一步拉宽中庭。',
    },
    square: {
      label: '方脸',
      trait: '下颌角硬朗，额头较宽',
      avoidTip: '避免过于厚重方正的大胡子遮盖原本优越的骨相。',
    },
    oblong: {
      label: '长脸',
      trait: '纵向较长，太阳穴到下颌偏窄',
      avoidTip: '避免高耸顶部造型叠加长款山羊胡。',
    },
    diamond: {
      label: '菱形脸',
      trait: '颧骨突出，额头与下巴较窄',
      avoidTip: '避免两侧剃得过光同时下巴无须，导致颧骨更显宽。',
    },
    heart: {
      label: '心形脸',
      trait: '额头较宽，向下巴逐渐收窄',
      avoidTip: '避免顶部过于蓬松且面颊完全剃光使下巴显得单薄。',
    },
  },
  hairTypes: {
    straight: '直发',
    wavy: '微卷波浪',
    curly: '自然卷',
    fine: '细软发质',
  },
  densities: {
    full_beard: '浓密全须',
    stubble: '短胡茬（3天）',
    mustache_goatee: '八字胡 / 山羊胡',
    clean_shaven: '净面剃须',
  },
  focuses: {
    balanced_classic: '经典平衡',
    sharpen_jawline: '强化下颌线',
    add_height: '增加顶部高度',
    low_maintenance: '低打理成本',
  },
  metrics: {
    harmonyIndex: '协调指数',
    proportionBalance: '比例平衡度',
    dailyRoutine: '每日打理',
    trimCadence: '修剪周期',
    minutesUnit: '分钟',
    daysUnit: '天',
    guardLabel: '限位梳',
    topPick: '最佳匹配',
    selected: '当前选用',
    selectStyle: '应用',
  },
  svg: {
    title: '面部比例与理容分区示意图',
    forehead: '额头',
    cheekbones: '颧骨',
    jawline: '下颌线',
    neckline: '两指颈线',
    cheekline: '面颊轮廓线',
    topVolume: '顶部蓬松区',
    sideTaper: '两侧渐变区',
  },
  sections: {
    beardsTitle: '推荐胡须造型',
    mustachesTitle: '八字胡设计',
    hairstylesTitle: '推荐男士发型',
    highlightsLabel: '突出优势',
    balancesLabel: '平衡比例',
    avoidLabel: '避免踩坑',
    groomingTitle: '配套男士理容规范',
    groomingSubtitle: '结合您的脸型与密度，精准设定颈线、面颊线、鬓角渐变、自然眉形及皮肤护理。',
    necklineTitle: '颈线位置',
    cheeklineTitle: '面颊线角度',
    sideburnsTitle: '鬓角与渐变',
    eyebrowsTitle: '自然眉形',
    skinBeardTitle: '皮肤与胡须护理',
    avoidProfileTitle: '比例注意事项',
  },
  beards: {
    boxed_beard: {
      name: '短款修型盒须',
      highlights: '清晰的轮廓与立体下颌折角',
      balances: '为偏窄下巴增加分量，利落框住颧骨',
      avoid: '面颊线留得过高或颈部未按两指线修净',
    },
    short_stubble: {
      name: '精修短胡茬',
      highlights: '自然骨相与硬朗下颌阴影',
      balances: '柔和宽大轮廓，不会增加多余臃肿感',
      avoid: '超过3天不修颈部杂毛导致轮廓模糊',
    },
    corporate_tapered: {
      name: '商务渐变短须',
      highlights: '下巴密度均匀，太阳穴过渡自然',
      balances: '为心形与菱形脸增强下半张脸视觉重心',
      avoid: '耳前鬓角留得过厚拉宽上部',
    },
    extended_goatee: {
      name: '延伸山羊胡',
      highlights: '突出下巴线条并拉长纵向比例',
      balances: '视觉收敛圆润脸颊，下缘干净利落',
      avoid: '下颌连线过细或左右不对称',
    },
    anchor_beard: {
      name: '锚形胡',
      highlights: '聚焦下巴尖与立体唇上胡形',
      balances: '为圆脸打造清晰的纵向焦点',
      avoid: '边缘杂乱且缺乏日常精细修整',
    },
    clean_jawline: {
      name: '净面清爽下颌',
      highlights: '完整展现骨骼轮廓与衬衫领口整洁感',
      balances: '让视觉重心落在发型层次与健康肤质上',
      avoid: '干剃且不使用舒缓保湿须后乳',
    },
  },
  mustaches: {
    classic_chevron: {
      name: '经典人字胡 (Chevron)',
      highlights: '厚实利落的上唇比例',
      balances: '用水平线条视觉缩短偏长脸型',
      avoid: '胡须不齐地盖住上唇边缘',
    },
    sculpted_natural: {
      name: '自然修剪八字胡',
      highlights: '自然过渡融入胡须或短胡茬',
      balances: '百搭方脸、鹅蛋脸与菱形脸',
      avoid: '人中正下方剪得过短',
    },
    short_beardstache: {
      name: '短胡茬配八字胡',
      highlights: '上唇偏浓与下颌短茬的层次对比',
      balances: '将视觉注意力上移至眼部与颧骨',
      avoid: '胡须与唇胡用同一长度失去对比',
    },
    subtle_handlebar: {
      name: '微翘绅士胡',
      highlights: '适度引导两侧弧度，富有辨识度',
      balances: '增加窄下颌的横向存在感',
      avoid: '日常使用过硬定型蜡显得刻意',
    },
    clean_lip: {
      name: '净面无唇须',
      highlights: '极简干净，零上唇打理负担',
      balances: '搭配利落渐变短发与清爽护肤',
      avoid: '忽略剃后舒缓保湿',
    },
  },
  hairstyles: {
    textured_crop_fade: {
      name: '纹理短碎盖 + 中渐变',
      highlights: '头顶哑光纹理与干净颞部线条',
      balances: '精准修饰方脸、鹅蛋脸与菱形脸额部比例',
      avoid: '使用湿亮发胶使细软或卷发打绺',
    },
    classic_side_part: {
      name: '经典侧分渐变',
      highlights: '优雅斜向对称与自然蓬松流向',
      balances: '缓解长脸纵向长度并柔化心形脸宽额',
      avoid: '剃刀划出过宽的人造分界线',
    },
    volume_quiff_taper: {
      name: '立体飞机头 + 渐薄侧边',
      highlights: '前额向上支撑与利落两侧',
      balances: '视觉拉长圆脸与方脸比例',
      avoid: '耳上方保留过多横向厚度',
    },
    brushed_crew_cut: {
      name: '上梳纹理寸头 (Crew Cut)',
      highlights: '运动感轮廓与前额微抬高度',
      balances: '极适合细软发质与低维护日常',
      avoid: '两侧超过9毫米不修剪',
    },
    medium_wavy_flow: {
      name: '中长层次微卷',
      highlights: '自然波浪动感与柔和鬓角量感',
      balances: '柔化菱形脸高颧骨并协调长脸比例',
      avoid: '不用轻质哑光造型乳导致毛躁',
    },
    sharp_buzz_lineup: {
      name: '利落寸头 + 颞部修边',
      highlights: '凸显下颌角、眉眼与面部对称性',
      balances: '与短胡茬在方脸和鹅蛋脸上绝配',
      avoid: '超过10天不修整边缘轮廓',
    },
  },
  protocolRules: {
    neckline: {
      two_finger_sharp: '喉结上方两指处向两侧耳垂画出清晰U形线，以下区域剃净。',
      natural_gradual: '基线定在喉结上两指，下方1厘米做自然渐薄过渡。',
      clean_under_jaw: '先顺着毛流剃须，温冷水交替冲洗后涂抹无酒精须后乳。',
    },
    cheekline: {
      crisp_diagonal: '从耳前鬓角连接处向嘴角上方拉出利落斜线，强化面部棱角。',
      natural_high: '面颊线略微保留自然高度，为偏窄中庭增加饱满感。',
      soft_blended: '仅修除面颊上方零散杂毛，保留自然过渡。',
      clean_cheek: '每日温和洁面并涂抹哑光SPF防晒保湿乳。',
    },
    sideburns: {
      mid_taper_blend: '在耳中位置用3毫米限位梳将鬓角无缝融入发型渐变。',
      high_skin_taper: '保持太阳穴两侧极短（1.5–3毫米），避免横显宽并突出顶部高度。',
      classic_temple_trim: '太阳穴处保留适度剪刀修剪厚度，平衡较长脸型。',
    },
    eyebrows: {
      natural_center_clean: '仅清理眉心杂毛与眉尾散毛，保留自然眉形厚度，切勿过度修细。',
      structured_arch_trim: '用5毫米梳修平过长眉毛，保持眉心干净以强化上半张脸轮廓。',
    },
    skinCare: {
      oil_balm_spf: '每周温和清洗胡须3次，将3–4滴胡须油按摩至根部皮肤，配合胡须膏定型并涂SPF 30+防晒。',
      exfoliate_hydrate_spf: '每周温和去角质2次预防毛发内生，每日使用清爽SPF保湿乳。',
      matte_gel_spf: '早晚温和洁面，剃后舒缓镇静，白天使用控油哑光SPF 30+防晒。',
    },
  },
  share: {
    cardTitle: '通过 WhatsApp 分享或发起对比挑战',
    yourNamePlaceholder: '您的名字（可选）',
    shareWhatsApp: '分享到 WhatsApp',
    copyLink: '复制链接',
    copied: '链接已复制',
    printSheet: '打印造型卡',
    whatsAppTemplate:
      '看看我的 BeardCue 男士造型方案（{face} · 协调度 {harmony}%）：{beard} + {mustache} + {haircut}。点击对比你的方案：{url}',
    challengeBannerTitle: '收到造型对比挑战',
    challengeFrom: '来自',
    challengeTheirScore: '对方协调度',
    challengeYourScore: '你的协调度',
    compareSideBySide: '并排对比',
    hideComparison: '收起对比',
    respondWhatsApp: '通过 WhatsApp 回应挑战',
    respondTemplate:
      '接受 BeardCue 挑战！我的{face}方案得分 {harmony}%（对比你的 {theirScore}%），查看对比：{url}',
    dismissChallenge: '关闭',
    saveChallengeRecord: '保存记录',
    profileColumn: '项目',
    challengerColumn: '对方卡片',
    youColumn: '你当前方案',
  },
  saved: {
    title: '本地保存方案、理发备注与 JSON 备份',
    subtitle: '所有数据保存在浏览器 localStorage 中，支持随时导出或导入 JSON。',
    profileLabelPlaceholder: '方案名称（如：夏季渐变）',
    notesPlaceholder: '理发师沟通备注（推子毫米数、颈线习惯、造型发泥）...',
    saveCurrent: '保存当前方案',
    exportJson: '导出 JSON',
    importJson: '导入 JSON',
    importSuccess: 'JSON 备份导入成功。',
    importError: 'JSON 文件格式无效。',
    emptySaved: '暂无保存方案。',
    loadProfile: '加载',
    deleteProfile: '删除',
    challengeHistoryTitle: '挑战对比历史',
    emptyChallenges: '打开分享链接（#c=）后可在此保存对比记录。',
  },
  affiliate: {
    title: '配套理容工具推荐',
    subtitle: '匹配您日常护理流程的核心工具，直达 Amazon.es 搜索。',
    disclosure:
      '联盟披露：作为 Amazon 联盟成员（标签：bastelar-21），BeardCue 通过 Amazon.es 合规链接产生的合格购买可获得推广佣金，不会增加您的任何费用。',
    products: {
      precision_trimmer: {
        title: '精密胡须修剪器',
        benefit: '0.5 毫米精准档位，轻松修饰颈线、面颊线与短胡茬。',
        cta: '前往 Amazon.es',
      },
      beard_oil_balm: {
        title: '保湿胡须油与定型膏',
        benefit: '软化粗糙胡须，滋润须底肌肤并抚平毛躁。',
        cta: '前往 Amazon.es',
      },
      boar_brush_comb: {
        title: '野猪鬃胡须刷与木梳',
        benefit: '均匀涂抹护理油并梳理胡须生长方向。',
        cta: '前往 Amazon.es',
      },
      matte_hair_clay: {
        title: '哑光定型发泥 / 发蜡',
        benefit: '打造干爽蓬松质感与自然支撑，不油腻不僵硬。',
        cta: '前往 Amazon.es',
      },
      facial_cleanser_spf: {
        title: '男士洁面乳与 SPF 防晒保湿乳',
        benefit: '深层清洁毛孔并每日保护剃须后或短茬肌肤。',
        cta: '前往 Amazon.es',
      },
    },
  },
  ads: {
    label: '广告',
  },
  editorial: {
    title: '男士脸型、胡须、八字胡与发型全攻略',
    intro:
      '选择合适的胡须、八字胡和发型，关键在于平衡面部宽度、纵向长度与下颌线条，而不是盲目跟风。',
    sections: [
      {
        heading: '1. 如何判断脸型并平衡比例',
        body: '照镜子对比额头、颧骨、下颌与总长度。鹅蛋脸比例均衡；圆脸适合顶部拉高与斜向面颊线；方脸适合利落短胡茬凸显骨相；长脸需要两侧宽度平衡；菱形与心形脸则适合在下巴增加胡须厚度。',
      },
      {
        heading: '2. 结合发质与胡须密度做调整',
        body: '直发与细软发质适合纹理短碎与哑光发泥；波浪和自然卷适合中渐变与自然层次。若两侧胡须稀疏，优先选择延伸山羊胡或胡茬八字胡组合。',
      },
      {
        heading: '3. 联动理容规范：颈线、眉形与日常护肤',
        body: '坚持喉结上方两指颈线原则，鬓角自然衔接渐变，只清理眉心杂毛保留自然眉形，并配合胡须油与日常SPF防晒保湿。',
      },
      {
        heading: '4. 无需上传照片即可通过 WhatsApp 分享对比',
        body: '每套方案都编码在 #c= URL 参数中，方便您在理发前发送给发型师或在 WhatsApp 与朋友对比。',
      },
    ],
    faqTitle: '常见问题解答',
    transparencyNotice:
      '100% 浏览器端运行的男士造型、胡须、八字胡、发型与理容指南，支持 WhatsApp 链接分享。不上传照片，链接直接编码于 URL 中无需后端，所有配置和笔记均在本地运行，不调用付费 AI 接口。',
    footerCopy: 'BeardCue · 静态男士理容与面部比例指南',
  },
};
