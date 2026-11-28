import type { LocaleData } from './types';

export const ja: LocaleData = {
  langName: '日本語',
  seo: {
    title: 'BeardCue — 顔型別ヒゲ・口ひげ・髪型＆メンズグルーミングガイド',
    description:
      '顔型・髪質・ヒゲの濃さに合わせた最適なヒゲ、口ひげ、ヘアスタイルを提案。静的SVGプロポーション図、連動ケア方法、WhatsAppスタイルシェアに対応。',
    keywords:
      '顔型 ヒゲ 髪型 メンズ グルーミング, 似合う髪型とヒゲ 診断, ネックライン 整え方, WhatsApp スタイル比較',
    howToName: '顔型に合うヒゲ・口ひげ・髪型の選び方',
    howToDescription:
      '顔のバランスを確認し、髪質とヒゲの濃さを選んで、ケア手順とWhatsApp共有リンクを作成します。',
    howToSteps: [
      {
        name: '顔型を選ぶ',
        text: '額・頬骨・顎の幅と縦の長さから、卵型・丸顔・ベース型・面長・ひし形・逆三角形を選択します。',
      },
      {
        name: '髪質とヒゲの濃さを設定する',
        text: '直毛・くせ毛・カーリー・細毛と、フルビアード・無精ヒゲ風・口ひげ/顎ヒゲ・クリーンシェーブを組み合わせます。',
      },
      {
        name: 'SVGバランス図とケア手順を確認する',
        text: 'トップの高さ、サイドのフェード、喉仏から指2本上のネックライン、眉毛、スキンケアを確認します。',
      },
      {
        name: 'WhatsAppでシェア・比較する',
        text: '写真をアップロードせずに#c=リンクで友人や理容師と調和スコアを比較できます。',
      },
    ],
    faqs: [
      {
        q: '自分の顔型に似合うヒゲと髪型はどう見つけますか？',
        a: '視覚的なバランスが基本です。丸顔はトップの高さとシャープな頬ラインを、面長はサイドのバランスと控えめなトップを、ひし形・逆三角形は顎周りのヒゲでボリュームを補います。',
      },
      {
        q: 'ヒゲのネックラインはどこに引くべきですか？',
        a: '喉仏の指2本上に基準を置き、両耳の下へ緩やかなU字カーブを描いて、それより下を清潔に剃ります。',
      },
      {
        q: 'BeardCueは写真を送信したり有料AI APIを使いますか？',
        a: 'いいえ。静的SVG図、localStorage、URLハッシュ（#c=）のみでブラウザ内で100%完結します。',
      },
      {
        q: 'WhatsAppスタイルチャレンジとは何ですか？',
        a: '選んだスタイルと調和スコアが#c=リンクに埋め込まれるため、リンクを開いた相手と並べて比較できます。',
      },
    ],
  },
  nav: {
    studio: '診断スタジオ',
    grooming: 'ケアルール',
    saved: '保存・JSON',
    guide: 'ガイド',
    printCard: '印刷',
  },
  hero: {
    kicker: 'メンズ顔型バランス＆グルーミング設計',
    title: '顔型に合うヒゲ・口ひげ・ヘアスタイルを最適化する',
    subtitle:
      '顔型、髪質、ヒゲの濃さを選ぶだけで、静的SVG図によるゾーン設計、連動した身だしなみ手順、WhatsApp共有リンクを即座に生成します。',
    clientSideBadge: '100% ブラウザ完結 · 写真送信なし · URLエンコードWhatsApp共有',
  },
  controls: {
    faceShapeLabel: '顔型',
    hairTypeLabel: '髪質',
    densityLabel: 'ヒゲの濃さ',
    focusLabel: 'スタイルの方向性',
    resetDefaults: 'リセット',
    toggleGrid: 'バランス補助線',
    gridOn: '補助線オン',
    gridOff: '補助線オフ',
  },
  faceShapes: {
    oval: {
      label: '卵型',
      trait: '縦横の均衡が取れた柔らかな輪郭',
      avoidTip: '極端に高いポンパドールと長い顎ヒゲの組み合わせは避けましょう。',
    },
    round: {
      label: '丸顔',
      trait: '頬に丸みがあり縦幅と横幅が近い',
      avoidTip: '頬横に広がる厚いヒゲや重めの水平バングは避けましょう。',
    },
    square: {
      label: 'ベース型（角型）',
      trait: '張ったエラとしっかりした額幅',
      avoidTip: '骨格を隠すほど四角く厚いヒゲは避けましょう。',
    },
    oblong: {
      label: '面長',
      trait: '縦比率が長くこめかみから顎が細め',
      avoidTip: '高いトップと長い顎ヒゲの併用は縦長を強調します。',
    },
    diamond: {
      label: 'ひし形',
      trait: '頬骨が高く額と顎がシャープ',
      avoidTip: '顎周りが無毛のままサイドを極端に刈り上げるのは避けましょう。',
    },
    heart: {
      label: '逆三角形',
      trait: '広い額から細めの顎へすっきり続く輪郭',
      avoidTip: '頬を完全に剃った状態でトップだけボリュームを出すのは避けましょう。',
    },
  },
  hairTypes: {
    straight: '直毛',
    wavy: 'くせ毛・ウェーブ',
    curly: '強めのカール',
    fine: '細毛・軟毛',
  },
  densities: {
    full_beard: 'フルビアード',
    stubble: '無精ヒゲ風（短め）',
    mustache_goatee: '口ひげ・顎ヒゲ',
    clean_shaven: 'クリーンシェーブ',
  },
  focuses: {
    balanced_classic: '王道バランス',
    sharpen_jawline: '輪郭シャープ化',
    add_height: '縦の高さ強調',
    low_maintenance: '手入れ簡単',
  },
  metrics: {
    harmonyIndex: '調和インデックス',
    proportionBalance: '輪郭バランス',
    dailyRoutine: '毎日の手入れ',
    trimCadence: '整え目安',
    minutesUnit: '分',
    daysUnit: '日毎',
    guardLabel: 'アタッチメント',
    topPick: '最適マッチ',
    selected: '適用中',
    selectStyle: '選択',
  },
  svg: {
    title: '顔型バランス＆グルーミングゾーン図',
    forehead: '額ライン',
    cheekbones: '頬骨ライン',
    jawline: '顎ライン',
    neckline: 'ネックライン（指2本）',
    cheekline: '頬ライン',
    topVolume: 'トップボリューム',
    sideTaper: 'サイドテーパー',
  },
  sections: {
    beardsTitle: 'おすすめのヒゲスタイル',
    mustachesTitle: '口ひげデザイン',
    hairstylesTitle: 'おすすめのヘアスタイル',
    highlightsLabel: '引き立つ点',
    balancesLabel: '補整効果',
    avoidLabel: '注意点',
    groomingTitle: '連動メンズグルーミング手順',
    groomingSubtitle: 'ネックライン・頬ライン・もみあげ・自然な眉・肌とヒゲのケアをプロフィールに合わせて最適化。',
    necklineTitle: 'ネックライン',
    cheeklineTitle: '頬ラインの角度',
    sideburnsTitle: 'もみあげとフェード',
    eyebrowsTitle: '自然な眉毛',
    skinBeardTitle: '肌・ヒゲのケア',
    avoidProfileTitle: '輪郭バランスの注意',
  },
  beards: {
    boxed_beard: {
      name: 'ショートボックスドビアード',
      highlights: '整った顎先とシャープなフェイスライン',
      balances: '細い顎に厚みを持たせ、頬骨をすっきり引き締めます',
      avoid: '頬ラインを高く残しすぎることや首元の剃り残し',
    },
    short_stubble: {
      name: 'デザイナースタブル',
      highlights: '骨格を活かす精悍なシャドウ感',
      balances: '重さを出さずに広い輪郭や角張りを和らげます',
      avoid: '3日以上首元を放置して輪郭がぼやけること',
    },
    corporate_tapered: {
      name: 'テーパードビジネスビアード',
      highlights: '清潔感のある顎密度ともみあげの自然なグラデーション',
      balances: '逆三角形・ひし形の下半顔に安定感を加えます',
      avoid: '耳前の濃いもみあげを残すこと',
    },
    extended_goatee: {
      name: 'エクステンデッドゴーティー',
      highlights: '顎の前方立体感と縦のライン',
      balances: '丸みを帯びた頬をすっきり見せます',
      avoid: '下顎ラインを細くしすぎたり左右非対称にすること',
    },
    anchor_beard: {
      name: 'アンカービアード',
      highlights: 'シャープな顎先と立体的な口ひげフレーム',
      balances: '丸顔に縦の視線誘導を作ります',
      avoid: '毎日の細部トリムを省いて輪郭が崩れること',
    },
    clean_jawline: {
      name: 'クリーンシェーブ',
      highlights: 'クリアな骨格とシャツ襟元の圧倒的な清潔感',
      balances: '髪型のシルエットと整った肌質を主役にします',
      avoid: '保湿バームなしのドライシェービング',
    },
  },
  mustaches: {
    classic_chevron: {
      name: 'クラシックシェブロン',
      highlights: '上唇の力強いバランスと男らしい存在感',
      balances: '面長の縦長印象を横ラインで心地よく分断します',
      avoid: '毛先が上唇の縁に不揃いに垂れること',
    },
    sculpted_natural: {
      name: 'ナチュラルショートトリム',
      highlights: 'ヒゲやスタブルと自然に馴染む清潔な輪郭',
      balances: '角型・卵型・ひし形まで幅広く調和します',
      avoid: '鼻下中央を短く刈り込みすぎること',
    },
    short_beardstache: {
      name: 'ショートビアードスタッシュ',
      highlights: '濃いめの口ひげと短い顎ヒゲの洗練コントラスト',
      balances: '視線を上顔面の目元・頬骨へ引き上げます',
      avoid: '口ひげと頬を同じミリ数で揃えてしまうこと',
    },
    subtle_handlebar: {
      name: '控えめハンドルバー',
      highlights: '両端を軽く整えた個性ある表情',
      balances: '細い下顎に横幅のアクセントを加えます',
      avoid: '普段使いで硬いワックスを塗りすぎること',
    },
    clean_lip: {
      name: 'クリーンアッパーリップ',
      highlights: 'ミニマルで爽やかな口元と手入れの手軽さ',
      balances: 'フレッシュなフェードとクリアな肌ケアに最適です',
      avoid: 'シェービング後の保湿を省くこと',
    },
  },
  hairstyles: {
    textured_crop_fade: {
      name: 'テクスチャードクロップ＋ミッドフェード',
      highlights: 'マットな束感とクリーンなこめかみ',
      balances: '角型・卵型・ひし形の額周りをシャープに整えます',
      avoid: '細毛やくせ毛を束ねすぎるウェットジェル',
    },
    classic_side_part: {
      name: 'クラシックサイドパートテーパー',
      highlights: '端正な斜めラインと自然な毛流れ',
      balances: '面長の縦感や逆三角形の広い額を和らげます',
      avoid: '剃刀で分け目を太く入れすぎること',
    },
    volume_quiff_taper: {
      name: 'ストラクチャードクイフ＆テーパー',
      highlights: 'フロントの立ち上がりとタイトなサイド',
      balances: '丸顔や角型を縦にすっきり見せます',
      avoid: '耳上の横幅を厚く残すこと',
    },
    brushed_crew_cut: {
      name: 'アップバングクルーカット',
      highlights: 'スポーティな輪郭と程よい前髪リフト',
      balances: '細毛や時短ケア重視の卵型・丸顔に最適です',
      avoid: 'サイドを9mm以上に伸ばしっぱなしにすること',
    },
    medium_wavy_flow: {
      name: 'ミディアムレイヤーフロー',
      highlights: '自然なウェーブの動きと柔らかなサイド質感',
      balances: 'ひし形の頬骨や面長の硬さを和らげます',
      avoid: '広がりを抑える軽いマットクリームを使わないこと',
    },
    sharp_buzz_lineup: {
      name: 'シャープバズ＆テンプルテーパー',
      highlights: '顎のライン、眉、左右対称の精悍さ',
      balances: 'スタブルとの組み合わせで角型・卵型が際立ちます',
      avoid: '10日以上もみあげ・襟足のメンテナンスを空けること',
    },
  },
  protocolRules: {
    neckline: {
      two_finger_sharp: '喉仏の指2本上から両耳下へ綺麗なU字ラインを引き、下側を剃り上げます。',
      natural_gradual: '喉仏の指2本上を基準にし、下の1cmを自然にグラデーションさせます。',
      clean_under_jaw: '毛流れに沿って剃った後、冷たい水で引き締めアルコールフリーバームで保湿します。',
    },
    cheekline: {
      crisp_diagonal: '耳前のもみあげ起点から口ひげ角へ直線的な斜めラインを作り輪郭を引き締めます。',
      natural_high: '頬ラインをやや高めに自然に残し、細い中顔面に厚みをプラスします。',
      soft_blended: '頬上部の浮いた毛のみ処理し、自然なグラデーションを保ちます。',
      clean_cheek: '毎日の洗顔とマット仕上げのSPF保湿で頬の清潔感を維持します。',
    },
    sideburns: {
      mid_taper_blend: '耳の中央ラインで3mmからヘアカットのフェードへ滑らかに繋ぎます。',
      high_skin_taper: 'こめかみ周りをタイト（1.5〜3mm）に保ち、縦の高さを強調します。',
      classic_temple_trim: '長めの輪郭を調和させるため、ハサミでこめかみに適度な厚みを残します。',
    },
    eyebrows: {
      natural_center_clean: '眉間のムダ毛のみ整え、本来の太さと自然なアーチを残します。',
      structured_arch_trim: '5mmコームで長い毛を揃え、眉間を清潔に抜いて目元を引き締めます。',
    },
    skinCare: {
      oil_balm_spf: '週3回優しく洗い、ビアードオイル3〜4滴を地肌に馴染ませ、バームで整えてSPF30+で保護します。',
      exfoliate_hydrate_spf: '埋没毛対策に週2回優しく角質ケアし、毎日軽いSPF保湿乳液を使用します。',
      matte_gel_spf: '朝晩の優しい洗顔、剃毛後の鎮静ケア、日中のマットSPF30+保湿を徹底します。',
    },
  },
  share: {
    cardTitle: 'WhatsAppでシェア・スタイルチャレンジ',
    yourNamePlaceholder: 'お名前（任意）',
    shareWhatsApp: 'WhatsAppで送る',
    copyLink: 'リンクをコピー',
    copied: 'コピーしました',
    printSheet: 'スタイルシート印刷',
    whatsAppTemplate:
      'BeardCueの診断結果（{face} · 調和度 {harmony}%）：{beard} × {mustache} × {haircut}。あなたの結果と比較：{url}',
    challengeBannerTitle: '受信したスタイルチャレンジ',
    challengeFrom: '送信者',
    challengeTheirScore: '相手の調和度',
    challengeYourScore: 'あなたの調和度',
    compareSideBySide: '並べて比較',
    hideComparison: '比較を閉じる',
    respondWhatsApp: 'WhatsAppで返信する',
    respondTemplate:
      'BeardCueチャレンジ受諾！私の{face}スタイルは{harmony}%（相手：{theirScore}%）でした。比較はこちら：{url}',
    dismissChallenge: '閉じる',
    saveChallengeRecord: '履歴に保存',
    profileColumn: '項目',
    challengerColumn: '受信カード',
    youColumn: '現在の設定',
  },
  saved: {
    title: '保存済みプロフィール・メモ＆JSONバックアップ',
    subtitle: 'ブラウザのlocalStorageに保存されます。JSON形式で書き出し・読み込みが可能です。',
    profileLabelPlaceholder: 'プロフィール名（例：夏用テーパー）',
    notesPlaceholder: '理容師へのメモ（ミリ数、ネックライン、ワックスの種類）...',
    saveCurrent: '現在の設定を保存',
    exportJson: 'JSON書き出し',
    importJson: 'JSON読み込み',
    importSuccess: 'JSONバックアップを読み込みました。',
    importError: 'JSONファイルの形式が正しくありません。',
    emptySaved: '保存されたプロフィールはまだありません。',
    loadProfile: '読み込む',
    deleteProfile: '削除',
    challengeHistoryTitle: 'チャレンジ履歴',
    emptyChallenges: '共有リンク（#c=）を開くと比較結果をここに保存できます。',
  },
  affiliate: {
    title: 'おすすめグルーミングツール',
    subtitle: 'あなたのケア手順に合う基本アイテム。Amazon.esで直接検索できます。',
    disclosure:
      'アフィリエイト表記：Amazonアソシエイト（タグ：bastelar-21）として、BeardCueはAmazon.esの適格販売により追加費用なしで収入を得ています。',
    products: {
      precision_trimmer: {
        title: '精密ヒゲトリマー',
        benefit: '0.5mm単位の調整でネックラインや頬ラインを正確に維持。',
        cta: 'Amazon.esで見る',
      },
      beard_oil_balm: {
        title: '保湿ビアードオイル＆バーム',
        benefit: '硬いヒゲを柔らかくし、地肌の乾燥と広がりを防ぎます。',
        cta: 'Amazon.esで見る',
      },
      boar_brush_comb: {
        title: '猪毛ブラシ＆ウッドコーム',
        benefit: 'オイルを均一に行き渡らせ、毛流れを下向きに整えます。',
        cta: 'Amazon.esで見る',
      },
      matte_hair_clay: {
        title: 'マットヘアクレイ / ワックス',
        benefit: 'ベタつきやテカリを抑えて自然な立ち上がりと束感を演出。',
        cta: 'Amazon.esで見る',
      },
      facial_cleanser_spf: {
        title: 'メンズ洗顔料＆SPF保湿クリーム',
        benefit: '毛穴を清潔に保ち、剃毛後や短ヒゲの肌を毎日守ります。',
        cta: 'Amazon.esで見る',
      },
    },
  },
  ads: {
    label: '広告',
  },
  editorial: {
    title: '顔型別・ヒゲ・口ひげ・髪型＆メンズグルーミング完全ガイド',
    intro:
      '似合うヒゲと髪型の選択は、流行だけでなく顔の横幅・縦の長さ・顎の角度のバランス調整によって決まります。',
    sections: [
      {
        heading: '1. 顔型の見分け方とプロポーション補整',
        body: '額・頬骨・顎・縦長の4点を鏡で確認します。卵型は万能、丸顔はトップの高さと斜め頬ライン、角型は輪郭を活かす短スタブル、面長はサイドの柔らかさ、ひし形・逆三角形は顎周りのヒゲ密度が鍵になります。',
      },
      {
        heading: '2. 髪質とヒゲの濃さに合わせた微調整',
        body: '直毛・細毛にはテクスチャークロップとマットクレイが効果的です。くせ毛やカールはミディアムレイヤーやテーパーと好相性。頬が薄めの場合はゴーティーやビアードスタッシュが映えます。',
      },
      {
        heading: '3. 連動グルーミング：ネックライン・眉・スキンケア',
        body: '喉仏の指2本上のネックラインを守り、もみあげをフェードへ自然に繋ぎ、眉間だけ清潔にして毎日のオイル＆SPFケアを習慣化しましょう。',
      },
      {
        heading: '4. 写真を送らずWhatsAppで共有・比較する',
        body: 'BeardCueの診断結果はすべて#c=リンクにエンコードされるため、理容室での相談や友人との比較をプライバシーを守りながら行えます。',
      },
    ],
    faqTitle: 'よくある質問',
    transparencyNotice:
      'WhatsApp共有リンク付きの100%クライアントサイド型メンズスタイル＆グルーミングガイドです。写真のアップロードは行われず、リンクはバックエンドなしでURLにエンコードされ、保存データもAI API呼び出しなしでブラウザ内に完結します。',
    footerCopy: 'BeardCue · 静的メンズグルーミング＆顔型バランスガイド',
  },
};
