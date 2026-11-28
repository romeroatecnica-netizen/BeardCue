import type { LocaleData } from './types';

export const pt: LocaleData = {
  langName: 'Português',
  seo: {
    title: 'BeardCue — Guia de Barba, Bigode e Corte de Cabelo por Formato de Rosto',
    description:
      'Descubra qual barba, bigode e corte de cabelo combinam com o seu formato de rosto, tipo de cabelo e densidade. Esquema SVG, cuidados masculinos e desafio no WhatsApp.',
    keywords:
      'barba bigode corte cabelo formato rosto homem dicas, melhor barba e cabelo para cada rosto, guia cuidados masculinos barba pescoco sobrancelha, desafio estilo whatsapp',
    howToName: 'Como combinar barba, bigode e corte com o formato do rosto',
    howToDescription:
      'Analise as proporções faciais, ajuste cabelo e densidade, siga os cuidados vinculados e partilhe pelo WhatsApp.',
    howToSteps: [
      {
        name: 'Identifique o formato do rosto',
        text: 'Escolha Oval, Redondo, Quadrado, Longo, Diamante ou Coração comparando testa, maçãs do rosto e maxilar.',
      },
      {
        name: 'Defina tipo de cabelo e densidade da barba',
        text: 'Combine cabelo liso, ondulado, cacheado ou fino com barba cheia, barba por fazer, bigode/cavanhaque ou rosto liso.',
      },
      {
        name: 'Consulte o esquema SVG e as regras de cuidado',
        text: 'Veja volume superior, degradê lateral, linha do pescoço dois dedos acima do pomo de Adão, sobrancelhas e hidratação.',
      },
      {
        name: 'Partilhe ou desafie no WhatsApp',
        text: 'Gere um link #c= codificado para pedir opinião ao barbeiro ou comparar estilos sem enviar fotos.',
      },
    ],
    faqs: [
      {
        q: 'Como saber qual barba e corte favorecem o meu rosto?',
        a: 'O segredo é o equilíbrio visual: rostos redondos ganham altura no topo e ângulos no maxilar; rostos longos precisam de controle no topo; formatos Diamante e Coração equilibram-se com mais volume no queixo.',
      },
      {
        q: 'Onde deve ficar a linha do pescoço da barba?',
        a: 'Coloque dois dedos acima do pomo de Adão e trace uma curva suave em U em direção às orelhas, barbeando abaixo dessa linha.',
      },
      {
        q: 'O BeardCue envia fotos ou usa APIs de IA pagas?',
        a: 'Não. Funciona 100 % no navegador com esquema SVG estático, localStorage e links #c= sem servidor.',
      },
      {
        q: 'Como funcionam os desafios no WhatsApp?',
        a: 'O botão Partilhar no WhatsApp codifica o seu perfil e índice de harmonia diretamente no link #c= para comparação lado a lado.',
      },
    ],
  },
  nav: {
    studio: 'Estúdio',
    grooming: 'Cuidados',
    saved: 'Guardados',
    guide: 'Guia Facial',
    printCard: 'Imprimir',
  },
  hero: {
    kicker: 'Proporção Facial e Estilismo Masculino',
    title: 'Combine barba, bigode e corte de cabelo com o formato do seu rosto',
    subtitle:
      'Escolha o formato do rosto, textura do cabelo e densidade da barba para visualizar proporções equilibradas no esquema SVG, consultar cuidados diários e partilhar no WhatsApp.',
    clientSideBadge: '100 % local no navegador · Sem envio de fotos · Links WhatsApp na URL',
  },
  controls: {
    faceShapeLabel: 'Formato do rosto',
    hairTypeLabel: 'Tipo de cabelo',
    densityLabel: 'Densidade da barba',
    focusLabel: 'Objetivo de estilo',
    resetDefaults: 'Repor',
    toggleGrid: 'Guias de proporção',
    gridOn: 'Guias ativas',
    gridOff: 'Guias ocultas',
  },
  faceShapes: {
    oval: {
      label: 'Oval',
      trait: 'Comprimento equilibrado e maxilar suave',
      avoidTip: 'Evite combinar topetes muito altos com barbas compridas no queixo.',
    },
    round: {
      label: 'Redondo',
      trait: 'Bochechas cheias e largura próxima à altura',
      avoidTip: 'Evite barbas volumosas nas laterais ou franjas retas que alarguem o rosto.',
    },
    square: {
      label: 'Quadrado',
      trait: 'Maxilar angular marcado e testa larga',
      avoidTip: 'Evite barbas muito largas que escondam a estrutura óssea natural.',
    },
    oblong: {
      label: 'Longo',
      trait: 'Eixo vertical alongado e têmporas estreitas',
      avoidTip: 'Evite muito volume no topo somado a cavanhaques compridos.',
    },
    diamond: {
      label: 'Diamante',
      trait: 'Maçãs do rosto salientes com testa e queixo estreitos',
      avoidTip: 'Evite degradês muito altos com queixo liso que acentuam as maçãs do rosto.',
    },
    heart: {
      label: 'Coração',
      trait: 'Testa mais larga afunilando até o queixo',
      avoidTip: 'Evite volume exagerado no topo sem densidade de barba no maxilar.',
    },
  },
  hairTypes: {
    straight: 'Liso',
    wavy: 'Ondulado',
    curly: 'Cacheado',
    fine: 'Fino',
  },
  densities: {
    full_beard: 'Barba cheia',
    stubble: 'Barba por fazer',
    mustache_goatee: 'Bigode / Cavanhaque',
    clean_shaven: 'Rosto liso',
  },
  focuses: {
    balanced_classic: 'Clássico equilibrado',
    sharpen_jawline: 'Definir maxilar',
    add_height: 'Ganhar altura',
    low_maintenance: 'Praticidade diária',
  },
  metrics: {
    harmonyIndex: 'Índice de harmonia',
    proportionBalance: 'Equilíbrio facial',
    dailyRoutine: 'Rotina diária',
    trimCadence: 'Aparar a cada',
    minutesUnit: 'min',
    daysUnit: 'dias',
    guardLabel: 'Pente',
    topPick: 'Melhor encaixe',
    selected: 'Ativo',
    selectStyle: 'Aplicar',
  },
  svg: {
    title: 'Esquema de Proporções e Zonas de Estilo',
    forehead: 'Testa',
    cheekbones: 'Maçãs do rosto',
    jawline: 'Maxilar',
    neckline: 'Linha pescoço (2 dedos)',
    cheekline: 'Linha das bochechas',
    topVolume: 'Volume superior',
    sideTaper: 'Degradê lateral',
  },
  sections: {
    beardsTitle: 'Barbas recomendadas',
    mustachesTitle: 'Estilos de bigode',
    hairstylesTitle: 'Cortes de cabelo recomendados',
    highlightsLabel: 'Destaca',
    balancesLabel: 'Equilibra',
    avoidLabel: 'Evitar',
    groomingTitle: 'Cuidados masculinos vinculados',
    groomingSubtitle: 'Linha do pescoço e bochechas, costeletas, sobrancelhas naturais, pele/barba e manutenção.',
    necklineTitle: 'Linha do pescoço',
    cheeklineTitle: 'Linha das bochechas',
    sideburnsTitle: 'Costeletas e degradê',
    eyebrowsTitle: 'Sobrancelhas naturais',
    skinBeardTitle: 'Cuidado de pele e barba',
    avoidProfileTitle: 'Atenção de proporção',
  },
  beards: {
    boxed_beard: {
      name: 'Barba curta estruturada (Boxed)',
      highlights: 'Definição nítida do queixo e ângulos do maxilar',
      balances: 'Dá volume a queixos estreitos e emoldura o rosto com precisão',
      avoid: 'Deixar pelos altos nas bochechas ou abaixo da linha de dois dedos no pescoço',
    },
    short_stubble: {
      name: 'Barba por fazer (3 dias)',
      highlights: 'Estrutura óssea natural e sombra firme no maxilar',
      balances: 'Suaviza contornos largos ou quadrados sem criar volume extra',
      avoid: 'Passar de 3 dias sem limpar o pescoço',
    },
    corporate_tapered: {
      name: 'Barba executiva em degradê',
      highlights: 'Densidade alinhada no queixo e transição suave nas têmporas',
      balances: 'Concentra peso no terço inferior em rostos Coração e Diamante',
      avoid: 'Manter costeletas grossas na altura das orelhas',
    },
    extended_goatee: {
      name: 'Cavanhaque estendido',
      highlights: 'Projeção do queixo e alongamento vertical',
      balances: 'Afina visualmente bochechas redondas mantendo a base limpa',
      avoid: 'Afinar demais a faixa inferior ou deixar assimetrias',
    },
    anchor_beard: {
      name: 'Barba âncora',
      highlights: 'Queixo definido e moldura angular do bigode',
      balances: 'Cria eixo vertical em rostos redondos',
      avoid: 'Contornos irregulares sem aparo de precisão',
    },
    clean_jawline: {
      name: 'Rosto liso / Barbeado',
      highlights: 'Maxilar limpo e acabamento impecável no colarinho',
      balances: 'Valoriza o corte de cabelo e a textura saudável da pele',
      avoid: 'Barbear a seco sem bálsamo hidratante calmante',
    },
  },
  mustaches: {
    classic_chevron: {
      name: 'Bigode Chevron clássico',
      highlights: 'Presença marcante acima do lábio superior',
      balances: 'Quebra a verticalidade em rostos longos',
      avoid: 'Deixar fios passarem da linha do lábio superior',
    },
    sculpted_natural: {
      name: 'Bigode natural aparado',
      highlights: 'Contorno limpo integrado à barba ou sombra curta',
      balances: 'Versátil para perfis Quadrado, Oval e Diamante',
      avoid: 'Aparar curto demais no centro abaixo do nariz',
    },
    short_beardstache: {
      name: 'Beardstache curto',
      highlights: 'Contraste entre bigode mais cheio e barba curta',
      balances: 'Direciona o olhar para olhos e maçãs do rosto',
      avoid: 'Usar o mesmo pente em tudo, perdendo o contraste',
    },
    subtle_handlebar: {
      name: 'Guidão sutil alinhado',
      highlights: 'Estilo expressivo com pontas discretamente guiadas',
      balances: 'Soma largura horizontal em terços inferiores estreitos',
      avoid: 'Ceras rígidas exageradas no dia a dia',
    },
    clean_lip: {
      name: 'Lábio superior limpo',
      highlights: 'Visual minimalista sem manutenção labial',
      balances: 'Combina com degradês modernos e pele bem cuidada',
      avoid: 'Esquecer a hidratação pós-barba',
    },
  },
  hairstyles: {
    textured_crop_fade: {
      name: 'Crop texturizado com Mid Fade',
      highlights: 'Textura mate no topo e têmporas limpas',
      balances: 'Emoldura bem rostos Quadrados, Ovais e Diamante',
      avoid: 'Géis molhados que pesam em fios finos ou cacheados',
    },
    classic_side_part: {
      name: 'Risco lateral clássico com Taper',
      highlights: 'Simetria diagonal elegante e caimento natural',
      balances: 'Modera a altura em rostos Longos e suaviza testas Coração',
      avoid: 'Risco raspado largo demais na navalha',
    },
    volume_quiff_taper: {
      name: 'Quiff estruturado com Taper',
      highlights: 'Altura frontal definida com laterais baixas',
      balances: 'Alonga visualmente rostos Redondos e Quadrados',
      avoid: 'Volume lateral excessivo acima das orelhas',
    },
    brushed_crew_cut: {
      name: 'Crew Cut elevado na frente',
      highlights: 'Contorno atlético limpo e leve volume frontal',
      balances: 'Ótimo para cabelo fino e manutenção rápida',
      avoid: 'Deixar laterais acima de 9 mm sem retoque',
    },
    medium_wavy_flow: {
      name: 'Médio repicado com movimento',
      highlights: 'Ondas naturais e volume leve nas têmporas',
      balances: 'Suaviza maçãs salientes (Diamante) e rostos longos',
      avoid: 'Dispensar creme mate leve contra o frizz',
    },
    sharp_buzz_lineup: {
      name: 'Buzz cut alinhado com Taper',
      highlights: 'Ângulos do maxilar, sobrancelhas e simetria facial',
      balances: 'Excelente com barba por fazer em rostos Quadrados e Ovais',
      avoid: 'Ficar mais de 10 dias sem acertar os contornos',
    },
  },
  protocolRules: {
    neckline: {
      two_finger_sharp: 'Coloque dois dedos acima do pomo de Adão, trace um U limpo até as orelhas e barbeie abaixo.',
      natural_gradual: 'Defina a base dois dedos acima do pomo de Adão e faça um degradê suave no primeiro centímetro.',
      clean_under_jaw: 'Barbeie no sentido do pelo primeiro e finalize com água fria e bálsamo sem álcool.',
    },
    cheekline: {
      crisp_diagonal: 'Trace uma diagonal limpa da junção costeleta-orelha até o canto do bigode.',
      natural_high: 'Mantenha a linha da bochecha levemente mais alta e natural para dar preenchimento médio.',
      soft_blended: 'Remova apenas pelos soltos acima mantendo transição natural.',
      clean_cheek: 'Lave as bochechas diariamente com sabonete suave e aplique hidratante mate com SPF.',
    },
    sideburns: {
      mid_taper_blend: 'Conecte a costeleta na metade da orelha passando de 3 mm para o degradê do corte.',
      high_skin_taper: 'Mantenha têmporas bem curtas (1,5–3 mm) para valorizar a altura.',
      classic_temple_trim: 'Deixe leve volume na tesoura nas têmporas para equilibrar o comprimento.',
    },
    eyebrows: {
      natural_center_clean: 'Limpe apenas fios soltos entre as sobrancelhas preservando o desenho natural.',
      structured_arch_trim: 'Apare fios longos com pente de 5 mm e mantenha o centro limpo.',
    },
    skinCare: {
      oil_balm_spf: 'Lave a barba 3×/semana, aplique 3–4 gotas de óleo na pele base, modele com bálsamo e use SPF 30+.',
      exfoliate_hydrate_spf: 'Esfolie suavemente 2×/semana sob a barba curta e hidrate diariamente com filtro solar leve.',
      matte_gel_spf: 'Limpeza suave manhã e noite, pós-barba calmante e hidratante mate SPF 30+.',
    },
  },
  share: {
    cardTitle: 'Partilhar ou desafiar no WhatsApp',
    yourNamePlaceholder: 'Seu nome (opcional)',
    shareWhatsApp: 'Partilhar no WhatsApp',
    copyLink: 'Copiar link',
    copied: 'Link copiado',
    printSheet: 'Imprimir ficha',
    whatsAppTemplate:
      'Veja o meu perfil no BeardCue (rosto {face} · {harmony}% de harmonia): {beard}, {mustache} e {haircut}. Compare o seu: {url}',
    challengeBannerTitle: 'Desafio de estilo recebido',
    challengeFrom: 'De',
    challengeTheirScore: 'Harmonia recebida',
    challengeYourScore: 'Sua harmonia',
    compareSideBySide: 'Comparar lado a lado',
    hideComparison: 'Ocultar comparação',
    respondWhatsApp: 'Responder no WhatsApp',
    respondTemplate:
      'Desafio BeardCue aceite! O meu perfil ({face}) atingiu {harmony}% contra {theirScore}%. Compare: {url}',
    dismissChallenge: 'Fechar',
    saveChallengeRecord: 'Guardar histórico',
    profileColumn: 'Critério',
    challengerColumn: 'Ficha recebida',
    youColumn: 'Seu perfil atual',
  },
  saved: {
    title: 'Perfis guardados, notas e backup JSON',
    subtitle: 'Guardado localmente no navegador (localStorage). Exporte ou importe JSON quando quiser.',
    profileLabelPlaceholder: 'Nome do perfil (ex. Taper Verão)',
    notesPlaceholder: 'Notas para o barbeiro (pentes, linha do pescoço, cera mate)...',
    saveCurrent: 'Guardar perfil atual',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    importSuccess: 'Backup JSON importado com sucesso.',
    importError: 'Formato de ficheiro JSON inválido.',
    emptySaved: 'Nenhum perfil guardado ainda.',
    loadProfile: 'Carregar',
    deleteProfile: 'Eliminar',
    challengeHistoryTitle: 'Histórico de desafios',
    emptyChallenges: 'Abra um link partilhado (#c=) para guardar comparações aqui.',
  },
  affiliate: {
    title: 'Kit essencial recomendado',
    subtitle: 'Ferramentas alinhadas à sua rotina. Pesquisa direta na Amazon.es.',
    disclosure:
      'Aviso de afiliado: Como Afiliado da Amazon (tag: bastelar-21), o BeardCue recebe comissões por compras qualificadas através de links na Amazon.es sem custo extra para si.',
    products: {
      precision_trimmer: {
        title: 'Aparador de barba de precisão',
        benefit: 'Ajuste de 0,5 mm para linha do pescoço, bochechas e barba curta.',
        cta: 'Ver na Amazon.es',
      },
      beard_oil_balm: {
        title: 'Óleo hidratante e bálsamo para barba',
        benefit: 'Amacia fios grossos, hidrata a pele e alinha pelos rebeldes.',
        cta: 'Ver na Amazon.es',
      },
      boar_brush_comb: {
        title: 'Escova cerdas de javali e pente de madeira',
        benefit: 'Distribui o óleo uniformemente e orienta o crescimento.',
        cta: 'Ver na Amazon.es',
      },
      matte_hair_clay: {
        title: 'Cera ou argila mate modeladora',
        benefit: 'Dá volume seco e textura natural sem brilho oleoso.',
        cta: 'Ver na Amazon.es',
      },
      facial_cleanser_spf: {
        title: 'Gel de limpeza facial e hidratante SPF',
        benefit: 'Limpa os poros e protege diariamente a pele barbeada ou com barba curta.',
        cta: 'Ver na Amazon.es',
      },
    },
  },
  ads: {
    label: 'Publicidade',
  },
  editorial: {
    title: 'Guia completo de formato de rosto, barba, bigode e corte masculino',
    intro:
      'Combinar barba, bigode e corte de cabelo depende do equilíbrio visual entre largura, comprimento vertical e definição do maxilar.',
    sections: [
      {
        heading: '1. Como identificar o formato do rosto e equilibrar proporções',
        body: 'Observe testa, maçãs do rosto, maxilar e altura total. O rosto oval aceita quase tudo; o redondo pede altura no topo e linhas diagonais; o quadrado destaca-se com barba curta; o longo precisa de equilíbrio lateral; diamante e coração ganham harmonia com mais barba no queixo.',
      },
      {
        heading: '2. Adaptar corte e barba à textura do cabelo e densidade',
        body: 'Cabelos lisos e finos respondem bem a crops texturizados e argila mate. Ondulados e cacheados ficam ótimos com degradês médios e fluxo natural. Se houver falhas nas bochechas, prefira cavanhaque estendido ou beardstache.',
      },
      {
        heading: '3. Cuidados vinculados: pescoço, sobrancelhas e pele',
        body: 'Use a regra dos dois dedos acima do pomo de Adão, conecte as costeletas ao degradê, limpe apenas o centro das sobrancelhas e aplique óleo de barba e hidratante com SPF.',
      },
      {
        heading: '4. Partilhar no WhatsApp sem enviar fotos',
        body: 'Cada perfil fica codificado diretamente no link (#c=), permitindo comparar estilos com amigos ou mostrar ao barbeiro com total privacidade.',
      },
    ],
    faqTitle: 'Perguntas frequentes',
    transparencyNotice:
      'Guia masculino 100 % no navegador para barba, bigode, corte de cabelo e cuidados com links partilháveis no WhatsApp. Nenhuma foto é enviada, os links são codificados na URL sem backend e os perfis ficam guardados localmente sem chamadas a APIs de IA.',
    footerCopy: 'BeardCue · Guia estático de estilo masculino e proporções faciais',
  },
};
