import type { LocaleData } from './types';

export const es: LocaleData = {
  langName: 'Español',
  seo: {
    title: 'BeardCue — Guía de Barba, Bigote y Peinado según Forma de Cara y Estética Masculina',
    description:
      'Descubre qué tipos de barba, bigote y corte de pelo favorecen según tu forma de rostro, cabello y densidad de vello. Esquema SVG, consejos de estética masculina y retos por WhatsApp.',
    keywords:
      'tipos de barba bigote y peinado segun forma de cara hombre consejos, mejor corte de pelo y barba hombre, guia estetica masculina barba cuello cejas, reto estilo whatsapp',
    howToName: 'Cómo elegir barba, bigote y peinado según tu forma de rostro',
    howToDescription:
      'Analiza las proporciones faciales, ajusta cabello y densidad de vello, revisa los cuidados vinculados y comparte por WhatsApp.',
    howToSteps: [
      {
        name: 'Identifica tu forma de rostro',
        text: 'Elige entre Ovalado, Redondo, Cuadrado, Alargado, Diamante o Corazón comparando frente, pómulos y mandíbula.',
      },
      {
        name: 'Indica tipo de cabello y densidad de vello',
        text: 'Combina cabello liso, ondulado, rizado o fino con barba completa, barba de tres días, bigote/perilla o afeitado apurado.',
      },
      {
        name: 'Consulta el esquema SVG y los cuidados vinculados',
        text: 'Revisa volumen superior, degradado lateral, línea de cuello dos dedos sobre la nuez, pómulos, cejas y rutina facial.',
      },
      {
        name: 'Comparte o reta por WhatsApp',
        text: 'Genera un enlace codificado (#c=) para pedir opinión a tu barbero o comparar estilos con amigos sin subir fotos.',
      },
    ],
    faqs: [
      {
        q: '¿Cómo sé qué barba y corte de pelo favorecen a mi tipo de cara?',
        a: 'La clave es compensar proporciones: el rostro redondo gana altura arriba y ángulos en la mandíbula; el alargado necesita controlar el volumen superior y dar anchura lateral; diamante y corazón se equilibran con mayor peso de barba en el mentón.',
      },
      {
        q: '¿Dónde debe ir exactamente la línea del cuello de la barba?',
        a: 'Coloca dos dedos por encima de la nuez y traza una curva suave en U hacia debajo de las orejas. Aféitate limpio por debajo de esa línea para definir la mandíbula.',
      },
      {
        q: '¿BeardCue sube fotos o utiliza APIs de IA de pago?',
        a: 'No. Funciona 100 % en tu navegador con lógica determinista, esquema SVG estático, guardado en localStorage y enlaces #c= sin servidor.',
      },
      {
        q: '¿Cómo funcionan los retos y comparativas por WhatsApp?',
        a: 'El botón Compartir por WhatsApp codifica tu perfil facial, selección y puntuación de armonía en el enlace #c= para que quien lo abra pueda comparar cara a cara.',
      },
    ],
  },
  nav: {
    studio: 'Estudio',
    grooming: 'Cuidados',
    saved: 'Guardados',
    guide: 'Guía Editorial',
    printCard: 'Imprimir Ficha',
  },
  hero: {
    kicker: 'Arquitectura Facial y Estilismo Masculino',
    title: 'Descubre qué barba, bigote y peinado favorecen a tu rostro',
    subtitle:
      'Selecciona tu forma de cara, tipo de cabello y densidad de vello para visualizar proporciones equilibradas en el esquema SVG, consultar cuidados vinculados y compartir o retar por WhatsApp.',
    clientSideBadge: '100 % local en navegador · Sin subida de fotos · Retos por enlace WhatsApp',
  },
  controls: {
    faceShapeLabel: 'Forma de rostro',
    hairTypeLabel: 'Tipo de cabello',
    densityLabel: 'Densidad de vello facial',
    focusLabel: 'Objetivo de estilo',
    resetDefaults: 'Restablecer',
    toggleGrid: 'Guías de proporción',
    gridOn: 'Guías activas',
    gridOff: 'Guías ocultas',
  },
  faceShapes: {
    oval: {
      label: 'Ovalado',
      trait: 'Longitud equilibrada y mandíbula suave',
      avoidTip: 'Evita combinar tupés muy altos con barbas largas en punta que alarguen en exceso el rostro.',
    },
    round: {
      label: 'Redondo',
      trait: 'Mejillas llenas y ancho similar al alto',
      avoidTip: 'Evita barbas anchas en los laterales o flequillos rectos planos que ensanchen la zona media.',
    },
    square: {
      label: 'Cuadrado',
      trait: 'Mandíbula marcada y frente amplia',
      avoidTip: 'Evita barbas muy cuadradas y voluminosas que oculten tu estructura ósea natural.',
    },
    oblong: {
      label: 'Alargado',
      trait: 'Eje vertical largo y sienes estrechas',
      avoidTip: 'Evita demasiado volumen arriba junto con perillas largas que estiren aún más el perfil.',
    },
    diamond: {
      label: 'Diamante',
      trait: 'Pómulos prominentes con frente y barbilla estrechas',
      avoidTip: 'Evita degradados muy altos sin barba en la mandíbula, pues exageran el ancho de pómulos.',
    },
    heart: {
      label: 'Corazón',
      trait: 'Frente ancha que se afina hacia el mentón',
      avoidTip: 'Evita mucho volumen arriba con mejillas totalmente afeitadas que empequeñezcan el mentón.',
    },
  },
  hairTypes: {
    straight: 'Liso',
    wavy: 'Ondulado',
    curly: 'Rizado',
    fine: 'Fino',
  },
  densities: {
    full_beard: 'Barba completa',
    stubble: 'Barba de 3 días',
    mustache_goatee: 'Bigote / Perilla',
    clean_shaven: 'Afeitado apurado',
  },
  focuses: {
    balanced_classic: 'Clásico equilibrado',
    sharpen_jawline: 'Definir mandíbula',
    add_height: 'Ganar altura',
    low_maintenance: 'Bajo mantenimiento',
  },
  metrics: {
    harmonyIndex: 'Índice de armonía',
    proportionBalance: 'Equilibrio facial',
    dailyRoutine: 'Rutina diaria',
    trimCadence: 'Repaso cada',
    minutesUnit: 'min',
    daysUnit: 'días',
    guardLabel: 'Peine',
    topPick: 'Encaje óptimo',
    selected: 'Activo',
    selectStyle: 'Aplicar',
  },
  svg: {
    title: 'Esquema de Proporciones y Zonas de Estilo',
    forehead: 'Frente',
    cheekbones: 'Pómulos',
    jawline: 'Mandíbula',
    neckline: 'Línea cuello (2 dedos)',
    cheekline: 'Línea de pómulos',
    topVolume: 'Volumen superior',
    sideTaper: 'Degradado lateral',
  },
  sections: {
    beardsTitle: 'Barbas recomendadas',
    mustachesTitle: 'Estilos de bigote',
    hairstylesTitle: 'Cortes de pelo recomendados',
    highlightsLabel: 'Qué resalta',
    balancesLabel: 'Qué equilibra',
    avoidLabel: 'Qué evitar',
    groomingTitle: 'Cuidados de estética masculina vinculados',
    groomingSubtitle: 'Líneas de cuello y pómulos, patillas, cejas naturales, cuidado de piel/barba y rutina.',
    necklineTitle: 'Línea del cuello',
    cheeklineTitle: 'Línea de pómulos',
    sideburnsTitle: 'Patillas y degradado',
    eyebrowsTitle: 'Cejas naturales',
    skinBeardTitle: 'Cuidado de piel y barba',
    avoidProfileTitle: 'Atención de proporción',
  },
  beards: {
    boxed_beard: {
      name: 'Barba corta perfilada (Boxed)',
      highlights: 'Definición nítida del mentón y ángulos mandibulares',
      balances: 'Aporta cuerpo a barbillas estrechas y enmarca los pómulos con orden',
      avoid: 'Dejar subir demasiado la línea de mejillas o descuidar el cuello más allá de dos dedos',
    },
    short_stubble: {
      name: 'Barba de tres días',
      highlights: 'Estructura ósea natural y sombra limpia en la mandíbula',
      balances: 'Suaviza contornos anchos o muy angulosos sin sumar volumen excesivo',
      avoid: 'Pasar más de 3 días sin perfilar el cuello, lo que difumina el contraste mandibular',
    },
    corporate_tapered: {
      name: 'Barba ejecutiva degradada',
      highlights: 'Densidad pulida en el mentón con transición limpia en sienes',
      balances: 'Concentra peso visual en el tercio inferior para rostros Corazón y Diamante',
      avoid: 'Mantener patillas muy gruesas a la altura de la oreja',
    },
    extended_goatee: {
      name: 'Perilla extendida',
      highlights: 'Proyección del mentón y mayor longitud visual vertical',
      balances: 'Estiliza mejillas redondeadas manteniendo limpia la línea inferior',
      avoid: 'Afinar demasiado la banda mandibular o dejar asimetrías en las comisuras',
    },
    anchor_beard: {
      name: 'Barba tipo ancla',
      highlights: 'Mentón definido y encuadre anguloso del bigote',
      balances: 'Atrae la atención vertical en rostros redondos o de pómulos amplios',
      avoid: 'Bordes irregulares sin perfilado de precisión frecuente',
    },
    clean_jawline: {
      name: 'Rostro despejado / Afeitado',
      highlights: 'Mandíbula totalmente visible y acabado impecable para cuello de camisa',
      balances: 'Da protagonismo al corte de pelo y a la textura cuidada de la piel',
      avoid: 'Afeitar en seco o sin bálsamo hidratante calmante en el cuello',
    },
  },
  mustaches: {
    classic_chevron: {
      name: 'Bigote Chevron clásico',
      highlights: 'Proporción sólida sobre el labio superior y aire clásico',
      balances: 'Corta visualmente el eje vertical en rostros alargados',
      avoid: 'Permitir que los pelos invadan el borde del labio superior',
    },
    sculpted_natural: {
      name: 'Bigote natural recortado',
      highlights: 'Contorno limpio integrado con barba o sombra de tres días',
      balances: 'Mantiene armonía versátil en rostros Cuadrados, Ovalados y Diamante',
      avoid: 'Recortar demasiado corto justo bajo el centro nasal',
    },
    short_beardstache: {
      name: 'Beardstache corto',
      highlights: 'Contraste intencionado entre bigote más denso y barba corta',
      balances: 'Eleva el foco visual hacia los ojos y pómulos',
      avoid: 'Usar el mismo número de peine en bigote y mejillas perdiendo el contraste',
    },
    subtle_handlebar: {
      name: 'Manillar sutil perfilado',
      highlights: 'Carácter expresivo con puntas suavemente guiadas',
      balances: 'Suma amplitud horizontal en tercios inferiores estrechos',
      avoid: 'Ceras rígidas exageradas que desentonan con estilos cotidianos',
    },
    clean_lip: {
      name: 'Labio superior despejado',
      highlights: 'Expresión minimalista limpia y cero mantenimiento labial',
      balances: 'Combina con degradados limpios y piel bien hidratada',
      avoid: 'Omitir hidratación calmante tras el apurado',
    },
  },
  hairstyles: {
    textured_crop_fade: {
      name: 'Crop texturizado con Mid Fade',
      highlights: 'Textura mate en la coronilla y limpieza en sienes',
      balances: 'Enmarca la frente con precisión en rostros Cuadrado, Ovalado y Diamante',
      avoid: 'Geles húmedos que apelmazan el cabello fino o rizado',
    },
    classic_side_part: {
      name: 'Raya lateral clásica degradada',
      highlights: 'Simetría diagonal elegante y caída natural',
      balances: 'Equilibra la verticalidad en rostros Alargados y suaviza frentes Corazón',
      avoid: 'Marcar la raya a cuchilla demasiado ancha',
    },
    volume_quiff_taper: {
      name: 'Tupé estructurado con Taper',
      highlights: 'Altura frontal estilizada con laterales recogidos',
      balances: 'Alarga visualmente rostros Redondos y Cuadrados',
      avoid: 'Dejar volumen excesivo por encima de las orejas',
    },
    brushed_crew_cut: {
      name: 'Crew Cut peinado hacia arriba',
      highlights: 'Perímetro atlético limpio con ligero impulso frontal',
      balances: 'Ideal en cabello fino y rostros Ovalados o Redondos de bajo mantenimiento',
      avoid: 'Dejar crecer los lados por encima de 9 mm sin repasar el taper',
    },
    medium_wavy_flow: {
      name: 'Media melena capeada con movimiento',
      highlights: 'Movimiento natural de ondas y volumen relajado en sienes',
      balances: 'Suaviza pómulos marcados en Diamante y reduce rigidez en Alargado',
      avoid: 'Prescindir de crema de peinado mate ligera frente al encrespamiento',
    },
    sharp_buzz_lineup: {
      name: 'Rapado definido con patilla Taper',
      highlights: 'Ángulos mandibulares, cejas y simetría facial',
      balances: 'Encaja a la perfección con barba de tres días en rostros Cuadrados y Ovalados',
      avoid: 'Descuidar el repaso de contornos cada 10 días',
    },
  },
  protocolRules: {
    neckline: {
      two_finger_sharp: 'Coloca dos dedos sobre la nuez, traza una U limpia hacia cada lóbulo y afeita por debajo.',
      natural_gradual: 'Fija la base dos dedos sobre la nuez y degrada suavemente el primer centímetro inferior.',
      clean_under_jaw: 'Aféitate primero a favor del vello, aclara con agua fresca y aplica bálsamo sin alcohol.',
    },
    cheekline: {
      crisp_diagonal: 'Traza una diagonal limpia desde la unión patilla-oreja hacia la comisura del bigote para marcar ángulo.',
      natural_high: 'Mantén la línea de mejilla algo más alta y natural para ganar amplitud media.',
      soft_blended: 'Retira solo pelos sueltos altos conservando una transición natural hacia la barba.',
      clean_cheek: 'Mantén las mejillas limpias con limpiador suave diario e hidratación mate con SPF.',
    },
    sideburns: {
      mid_taper_blend: 'Difumina la patilla a media oreja pasando de 3 mm hacia el degradado del corte.',
      high_skin_taper: 'Mantén las sienes apuradas (1.5–3 mm) para estilizar los pómulos y realzar la altura.',
      classic_temple_trim: 'Conserva algo más de volumen recortado a tijera en sienes para equilibrar longitud facial.',
    },
    eyebrows: {
      natural_center_clean: 'Despeja solo los pelos sueltos del entrecejo y la cola sin afinar la forma natural.',
      structured_arch_trim: 'Iguala pelos largos con peine de 5 mm y limpia el entrecejo para enmarcar la mirada.',
    },
    skinCare: {
      oil_balm_spf: 'Lava la barba 3 veces por semana con jabón suave, aplica 3-4 gotas de aceite en la piel base, fija con bálsamo y usa SPF 30+.',
      exfoliate_hydrate_spf: 'Exfolia suavemente 2 veces por semana bajo la barba corta para evitar pelos enquistados e hidrata con SPF ligero.',
      matte_gel_spf: 'Usa limpiador espumoso mañana y noche, calma tras el afeitado y protege con crema hidratante mate SPF 30+.',
    },
  },
  share: {
    cardTitle: 'Compartir o retar por WhatsApp',
    yourNamePlaceholder: 'Tu nombre (opcional)',
    shareWhatsApp: 'Compartir por WhatsApp',
    copyLink: 'Copiar enlace',
    copied: 'Enlace copiado',
    printSheet: 'Imprimir ficha',
    whatsAppTemplate:
      'Mira mi perfil de estilo en BeardCue (rostro {face} · {harmony}% de armonía): {beard}, {mustache} y {haircut}. Compara el tuyo aquí: {url}',
    challengeBannerTitle: 'Reto de estilo recibido',
    challengeFrom: 'De',
    challengeTheirScore: 'Su armonía',
    challengeYourScore: 'Tu armonía',
    compareSideBySide: 'Comparar lado a lado',
    hideComparison: 'Ocultar comparativa',
    respondWhatsApp: 'Responder reto por WhatsApp',
    respondTemplate:
      '¡Reto BeardCue aceptado! Mi perfil ({face}) logra {harmony}% frente a tu {theirScore}%. Compara resultados: {url}',
    dismissChallenge: 'Cerrar',
    saveChallengeRecord: 'Guardar en historial',
    profileColumn: 'Parámetro',
    challengerColumn: 'Ficha recibida',
    youColumn: 'Tu perfil actual',
  },
  saved: {
    title: 'Perfiles guardados, notas y copia JSON',
    subtitle: 'Todo se guarda localmente en tu navegador (localStorage). Exporta o importa en JSON.',
    profileLabelPlaceholder: 'Nombre del perfil (ej. Corte Verano)',
    notesPlaceholder: 'Notas para tu barbero (números de peine, línea de cuello, cera mate)...',
    saveCurrent: 'Guardar perfil actual',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    importSuccess: 'Copia JSON importada correctamente.',
    importError: 'El archivo JSON no tiene un formato válido.',
    emptySaved: 'Aún no hay perfiles guardados. Guarda tu configuración actual arriba.',
    loadProfile: 'Cargar',
    deleteProfile: 'Eliminar',
    challengeHistoryTitle: 'Historial de retos',
    emptyChallenges: 'Abre un enlace compartido (#c=) y guarda la comparativa aquí.',
  },
  affiliate: {
    title: 'Kit recomendado para tu rutina',
    subtitle: 'Herramientas esenciales adaptadas a tu perfil. Búsqueda directa en Amazon.es.',
    disclosure:
      'Aviso de afiliación: Como Afiliado de Amazon (tag: bastelar-21), BeardCue obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables en Amazon.es sin coste adicional para ti.',
    products: {
      precision_trimmer: {
        title: 'Recortadora de barba de precisión',
        benefit: 'Dial con pasos de 0.5 mm para definir línea de cuello, pómulos y barba corta.',
        cta: 'Ver en Amazon.es',
      },
      beard_oil_balm: {
        title: 'Aceite hidratante y bálsamo de barba',
        benefit: 'Suaviza el vello grueso, evita descamación y controla pelos sueltos.',
        cta: 'Ver en Amazon.es',
      },
      boar_brush_comb: {
        title: 'Cepillo de cerdas de jabalí y peine de madera',
        benefit: 'Reparte el aceite de forma uniforme y dirige el crecimiento de la barba.',
        cta: 'Ver en Amazon.es',
      },
      matte_hair_clay: {
        title: 'Cera o arcilla mate de peinado',
        benefit: 'Aporta volumen seco y textura natural sin brillo graso ni rigidez.',
        cta: 'Ver en Amazon.es',
      },
      facial_cleanser_spf: {
        title: 'Limpiador facial masculino e hidratante SPF',
        benefit: 'Mantiene el poro limpio y protege a diario la piel rasurada o con barba corta.',
        cta: 'Ver en Amazon.es',
      },
    },
  },
  ads: {
    label: 'Publicidad',
  },
  editorial: {
    title: 'Guía completa de rostro, barba, bigote, peinado y estética masculina',
    intro:
      'Elegir la barba, el bigote y el corte de pelo que más favorecen consiste en equilibrar visualmente anchura, altura y ángulos mandibulares, adaptando cada detalle a tu tipo de cabello y densidad de vello.',
    sections: [
      {
        heading: '1. Cómo identificar tu forma de cara y equilibrar proporciones',
        body: 'Observa frente al espejo cuatro medidas clave: ancho de frente, pómulos, mandíbula y longitud vertical. El rostro ovalado ya parte equilibrado; el redondo gana definición con tupés altos y líneas de pómulo en diagonal; el cuadrado luce mejor con barba corta de tres días que respete la mandíbula; el alargado necesita anchura lateral y altura moderada; diamante y corazón se armonizan con mayor densidad de barba en el mentón.',
      },
      {
        heading: '2. Adaptar corte y barba al tipo de cabello y densidad de vello',
        body: 'El cabello liso y fino gana presencia con cortes crop texturizados, crew cut y arcillas mate que elevan la raíz sin apelmazar. El cabello ondulado o rizado funciona muy bien con degradados medios y capas naturales. Si la mejilla tiene poca densidad, prioriza perilla extendida, ancla o beardstache en lugar de forzar una barba completa.',
      },
      {
        heading: '3. Cuidados vinculados: línea de cuello, cejas, piel y mantenimiento',
        body: 'Un buen corte pierde fuerza si la línea del cuello queda demasiado alta o baja. Aplica la regla de dos dedos sobre la nuez, funde las patillas con el degradado, limpia solo el entrecejo conservando cejas naturales y combina aceite de barba con limpiador e hidratante facial SPF.',
      },
      {
        heading: '4. Compartir o retar por WhatsApp sin subir fotografías',
        body: 'Cada perfil de BeardCue se codifica dentro del propio enlace (#c=). Compártelo por WhatsApp con tu barbero antes de la cita o reta a tus amigos para comparar índices de armonía cara a cara sin enviar fotos ni depender de servidores.',
      },
    ],
    faqTitle: 'Preguntas frecuentes',
    transparencyNotice:
      'Guía masculina 100 % en el navegador para barba, bigote, peinado y estética con enlaces compartibles por WhatsApp. No se suben fotos, los enlaces se codifican en la URL sin backend y todos los perfiles y notas se guardan localmente sin llamadas a APIs de IA.',
    footerCopy: 'BeardCue · Guía estática de estilismo masculino y proporciones faciales',
  },
};
