export type LanguageCode =
  | 'EN'
  | 'ZH'
  | 'ES'
  | 'FR'
  | 'DE'
  | 'AR'
  | 'PT'
  | 'RU'
  | 'JA'
  | 'HI';

export const LANGUAGE_OPTIONS: {
  code: LanguageCode;
  nativeName: string;
  regionLabel: string;
}[] = [
  { code: 'EN', nativeName: 'English', regionLabel: 'Global' },
  { code: 'ZH', nativeName: '中文 (简体)', regionLabel: 'China / APAC' },
  { code: 'ES', nativeName: 'Español', regionLabel: 'LATAM / Spain' },
  { code: 'FR', nativeName: 'Français', regionLabel: 'EU / Africa' },
  { code: 'DE', nativeName: 'Deutsch', regionLabel: 'DACH / EU' },
  { code: 'AR', nativeName: 'العربية', regionLabel: 'GCC / MENA' },
  { code: 'PT', nativeName: 'Português', regionLabel: 'Brazil / EU' },
  { code: 'RU', nativeName: 'Русский', regionLabel: 'CIS / Eurasia' },
  { code: 'JA', nativeName: '日本語', regionLabel: 'Japan' },
  { code: 'HI', nativeName: 'हिन्दी', regionLabel: 'India' },
];

export interface UIStrings {
  nav: {
    home: string;
    products: string;
    story: string;
    quality: string;
    export: string;
    contact: string;
    leaderDesk: string;
    getQuote: string;
    quoteShort: string;
    searchPlaceholder: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    headline: string;
    subheadline: string;
    pillar1: string;
    pillar2: string;
    pillar3: string;
    exploreCta: string;
    watchStoryCta: string;
    scrollPrompt: string;
    hint: string;
    resetView: string;
    backToUniverse: string;
  };
  sideNav: {
    globalExport: string;
    b2bIngredients: string;
    retailProducts: string;
    cleanNatural: string;
    qualityAssurance: string;
  };
  sections: {
    universeTitle: string;
    universeSubtitle: string;
    calculatorTitle: string;
    complianceTitle: string;
    bulkCtaTitle: string;
    requestQuote: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  EN: {
    nav: {
      home: 'Home',
      products: 'Village Shop',
      story: 'Our Story',
      quality: 'Certifications',
      export: 'Export',
      contact: 'Contact',
      leaderDesk: 'Leader Desk',
      getQuote: 'Get a Quote',
      quoteShort: 'Quote',
      searchPlaceholder: 'Search ingredients, variants, HS codes...',
    },
    hero: {
      eyebrow: 'A Universe of',
      titleLine1: 'Natural',
      titleLine2: 'Foods',
      headline: 'A Universe of Natural Foods',
      subheadline: 'Authentic Indian Ingredients for Global Markets',
      pillar1: 'Naturally Sourced',
      pillar2: 'Quality Assured',
      pillar3: 'Export Ready',
      exploreCta: 'Explore Our Universe',
      watchStoryCta: 'Watch Our Story',
      scrollPrompt: 'Scroll to Explore Products & Trade Desk',
      hint: 'Drag to rotate · Click any planet to open product specs',
      resetView: 'Reset',
      backToUniverse: 'Back to Universe',
    },
    sideNav: {
      globalExport: 'Global Export',
      b2bIngredients: 'B2B Ingredients',
      retailProducts: 'Retail Products',
      cleanNatural: 'Clean & Natural',
      qualityAssurance: 'Quality Assured',
    },
    sections: {
      universeTitle: 'Our Product Universe',
      universeSubtitle:
        'Wholesome Indian Natural Foods for Global Kitchens & Manufacturers',
      calculatorTitle: 'Export Container & Logistics Estimator',
      complianceTitle: 'Mandatory Indian & Global Export Compliance',
      bulkCtaTitle: 'Looking for Bulk Supply or Private Label?',
      requestQuote: 'Request a Quote',
    },
  },
  ZH: {
    nav: {
      home: '首页',
      products: '乡村集市展馆',
      story: '品牌故事',
      quality: '出口认证',
      export: '全球出口',
      contact: '联系我们',
      leaderDesk: '管理后台',
      getQuote: '获取报价',
      quoteShort: '报价',
      searchPlaceholder: '搜索原料、规格或 HS 编码...',
    },
    hero: {
      eyebrow: '探索印度天然食品宇宙',
      titleLine1: '天然',
      titleLine2: '食品',
      headline: '印度天然食品宇宙',
      subheadline: '源自印度产地的正宗天然食材 · 直供全球市场',
      pillar1: '天然原产地',
      pillar2: '实验室质检',
      pillar3: '合规出口',
      exploreCta: '探索食品宇宙',
      watchStoryCta: '了解品牌故事',
      scrollPrompt: '向下滚动浏览产品、HS 编码与物流估算',
      hint: '拖动旋转 3D 宇宙 · 点击行星查看详细规格',
      resetView: '重置视角',
      backToUniverse: '返回宇宙',
    },
    sideNav: {
      globalExport: '全球出口',
      b2bIngredients: 'B2B 原料',
      retailProducts: '零售包装',
      cleanNatural: '纯净天然',
      qualityAssurance: '品质保证',
    },
    sections: {
      universeTitle: '我们的产品宇宙',
      universeSubtitle: '面向全球食品工厂与零售渠道的优质印度天然食材',
      calculatorTitle: '集装箱装载与海运物流估算器',
      complianceTitle: '印度及国际强制性食品出口合规',
      bulkCtaTitle: '需要散装大货供应或 OEM 贴牌定制？',
      requestQuote: '申请商业报价',
    },
  },
  ES: {
    nav: {
      home: 'Inicio',
      products: 'Tienda Rural',
      story: 'Historia',
      quality: 'Certificaciones',
      export: 'Exportación',
      contact: 'Contacto',
      leaderDesk: 'Mesa Líder',
      getQuote: 'Cotizar',
      quoteShort: 'Cotizar',
      searchPlaceholder: 'Buscar ingredientes, variantes, códigos HS...',
    },
    hero: {
      eyebrow: 'Un Universo de',
      titleLine1: 'Alimentos',
      titleLine2: 'Naturales',
      headline: 'Un Universo de Alimentos Naturales',
      subheadline: 'Ingredientes Indios Auténticos para Mercados Globales',
      pillar1: 'Origen Natural',
      pillar2: 'Calidad Lab',
      pillar3: 'Listo Exportar',
      exploreCta: 'Explorar Universo',
      watchStoryCta: 'Nuestra Historia',
      scrollPrompt: 'Desliza para ver productos y calculadora',
      hint: 'Arrastra para rotar · Haz clic en un planeta',
      resetView: 'Reiniciar',
      backToUniverse: 'Volver al Universo',
    },
    sideNav: {
      globalExport: 'Exportación Global',
      b2bIngredients: 'Ingredientes B2B',
      retailProducts: 'Gama Retail',
      cleanNatural: 'Puro y Natural',
      qualityAssurance: 'Calidad Segura',
    },
    sections: {
      universeTitle: 'Nuestro Universo de Productos',
      universeSubtitle: 'Alimentos naturales de la India para cocinas e industrias globales',
      calculatorTitle: 'Calculadora de Contenedores y Logística',
      complianceTitle: 'Cumplimiento y Certificaciones de Exportación',
      bulkCtaTitle: '¿Busca Suministro a Granel o Marca Privada?',
      requestQuote: 'Solicitar Cotización',
    },
  },
  FR: {
    nav: {
      home: 'Accueil',
      products: 'Boutique Village',
      story: 'Histoire',
      quality: 'Certifications',
      export: 'Export',
      contact: 'Contact',
      leaderDesk: 'Bureau Leader',
      getQuote: 'Devis',
      quoteShort: 'Devis',
      searchPlaceholder: 'Rechercher ingrédients, codes HS...',
    },
    hero: {
      eyebrow: 'Un Univers d’',
      titleLine1: 'Aliments',
      titleLine2: 'Naturels',
      headline: 'Un Univers d’Aliments Naturels',
      subheadline: 'Ingrédients Indiens Authentiques pour les Marchés Mondiaux',
      pillar1: 'Origine Pure',
      pillar2: 'Qualité Testée',
      pillar3: 'Prêt Export',
      exploreCta: 'Explorer l’Univers',
      watchStoryCta: 'Notre Histoire',
      scrollPrompt: 'Défiler pour voir les produits et le calculateur',
      hint: 'Glisser pour pivoter · Cliquer sur une planète',
      resetView: 'Réinitialiser',
      backToUniverse: 'Retour',
    },
    sideNav: {
      globalExport: 'Export Mondial',
      b2bIngredients: 'Ingrédients B2B',
      retailProducts: 'Gamme Détail',
      cleanNatural: 'Pur & Naturel',
      qualityAssurance: 'Qualité Assurée',
    },
    sections: {
      universeTitle: 'Notre Univers Produits',
      universeSubtitle: 'Ingrédients naturels indiens pour industries et distribution mondiale',
      calculatorTitle: 'Estimateur Logistique & Conteneurs',
      complianceTitle: 'Conformité Export Indienne & Internationale',
      bulkCtaTitle: 'Besoin de Vrac Industriel ou Marque Privée ?',
      requestQuote: 'Demander un Devis',
    },
  },
  DE: {
    nav: {
      home: 'Startseite',
      products: 'Dorf-Basar',
      story: 'Über Uns',
      quality: 'Zertifikate',
      export: 'Export',
      contact: 'Kontakt',
      leaderDesk: 'Leader Desk',
      getQuote: 'Angebot',
      quoteShort: 'Angebot',
      searchPlaceholder: 'Zutaten, Varianten, HS-Codes suchen...',
    },
    hero: {
      eyebrow: 'Ein Universum aus',
      titleLine1: 'Natur-',
      titleLine2: 'Kost',
      headline: 'Ein Universum natürlicher Lebensmittel',
      subheadline: 'Authentische indische Zutaten für globale Märkte',
      pillar1: 'Naturrein',
      pillar2: 'Laborgeprüft',
      pillar3: 'Exportbereit',
      exploreCta: 'Universum entdecken',
      watchStoryCta: 'Unsere Geschichte',
      scrollPrompt: 'Nach unten scrollen für Produkte & Rechner',
      hint: 'Ziehen zum Drehen · Planeten anklicken',
      resetView: 'Reset',
      backToUniverse: 'Zurück',
    },
    sideNav: {
      globalExport: 'Globaler Export',
      b2bIngredients: 'B2B-Zutaten',
      retailProducts: 'Einzelhandel',
      cleanNatural: 'Rein & Natürlich',
      qualityAssurance: 'Qualitätssicherung',
    },
    sections: {
      universeTitle: 'Unser Produkt-Universum',
      universeSubtitle: 'Indische Naturzutaten für globale Küchen und Lebensmittelwerke',
      calculatorTitle: 'Container- & Logistikrechner',
      complianceTitle: 'Indische & Internationale Export-Zertifizierungen',
      bulkCtaTitle: 'Großmengen oder Private Label gesucht?',
      requestQuote: 'Angebot anfordern',
    },
  },
  AR: {
    nav: {
      home: 'الرئيسية',
      products: 'متجر القرية',
      story: 'قصتنا',
      quality: 'الشهادات',
      export: 'التصدير',
      contact: 'اتصل بنا',
      leaderDesk: 'مكتب القيادة',
      getQuote: 'طلب سعر',
      quoteShort: 'سعر',
      searchPlaceholder: 'ابحث عن المكونات أو رمز HS...',
    },
    hero: {
      eyebrow: 'كونٌ من',
      titleLine1: 'الأغذية',
      titleLine2: 'الطبيعية',
      headline: 'كونٌ من الأغذية الطبيعية',
      subheadline: 'مكونات هندية أصيلة للأسواق العالمية',
      pillar1: 'مصدر طبيعي',
      pillar2: 'جودة مضمونة',
      pillar3: 'جاهز للتصدير',
      exploreCta: 'استكشف الكون',
      watchStoryCta: 'شاهد قصتنا',
      scrollPrompt: 'مرر للأسفل لاستكشاف المنتجات والحاسبة',
      hint: 'اسحب للتدوير · انقر على أي كوكب',
      resetView: 'إعادة ضبط',
      backToUniverse: 'رجوع',
    },
    sideNav: {
      globalExport: 'تصدير عالمي',
      b2bIngredients: 'مكونات الجملة',
      retailProducts: 'التجزئة',
      cleanNatural: 'نقي وطبيعي',
      qualityAssurance: 'ضمان الجودة',
    },
    sections: {
      universeTitle: 'كون منتجاتنا الطبيعية',
      universeSubtitle: 'أغذية هندية طبيعية للمصانع والمطابخ العالمية',
      calculatorTitle: 'حاسبة الحاويات والشحن التصديري',
      complianceTitle: 'الشهادات الدولية ومعايير التصدير المعتمدة',
      bulkCtaTitle: 'هل تبحث عن توريد بالجملة أو علامة خاصة؟',
      requestQuote: 'اطلب عرض سعر',
    },
  },
  PT: {
    nav: {
      home: 'Início',
      products: 'Bazar Rural',
      story: 'História',
      quality: 'Certificados',
      export: 'Exportação',
      contact: 'Contato',
      leaderDesk: 'Painel Líder',
      getQuote: 'Orçamento',
      quoteShort: 'Cotar',
      searchPlaceholder: 'Buscar ingredientes, variantes, códigos HS...',
    },
    hero: {
      eyebrow: 'Um Universo de',
      titleLine1: 'Alimentos',
      titleLine2: 'Naturais',
      headline: 'Um Universo de Alimentos Naturais',
      subheadline: 'Ingredientes Indianos Autênticos para Mercados Globais',
      pillar1: 'Origem Pura',
      pillar2: 'Qualidade Lab',
      pillar3: 'Pronto Export',
      exploreCta: 'Explorar Universo',
      watchStoryCta: 'Nossa História',
      scrollPrompt: 'Role para ver produtos e calculadora',
      hint: 'Arraste para girar · Clique em um planeta',
      resetView: 'Reiniciar',
      backToUniverse: 'Voltar',
    },
    sideNav: {
      globalExport: 'Exportação Global',
      b2bIngredients: 'Ingredientes B2B',
      retailProducts: 'Varejo Premium',
      cleanNatural: 'Limpo & Natural',
      qualityAssurance: 'Qualidade',
    },
    sections: {
      universeTitle: 'Nosso Universo de Produtos',
      universeSubtitle: 'Alimentos naturais da Índia para indústrias e varejo mundial',
      calculatorTitle: 'Calculadora de Contêiner e Logística',
      complianceTitle: 'Certificações e Requisitos de Exportação',
      bulkCtaTitle: 'Procurando Fornecimento em Granel ou Marca Própria?',
      requestQuote: 'Solicitar Orçamento',
    },
  },
  RU: {
    nav: {
      home: 'Главная',
      products: 'Лавка-Витрина',
      story: 'История',
      quality: 'Сертификаты',
      export: 'Экспорт',
      contact: 'Контакты',
      leaderDesk: 'Кабинет',
      getQuote: 'Запрос цены',
      quoteShort: 'Цена',
      searchPlaceholder: 'Поиск ингредиентов, кодов ТН ВЭД / HS...',
    },
    hero: {
      eyebrow: 'Вселенная',
      titleLine1: 'Натуральных',
      titleLine2: 'Продуктов',
      headline: 'Вселенная натуральных продуктов',
      subheadline: 'Аутентичные индийские ингредиенты для мировых рынков',
      pillar1: 'Чистый состав',
      pillar2: 'Лаб-контроль',
      pillar3: 'Готов экспорт',
      exploreCta: 'Открыть вселенную',
      watchStoryCta: 'Наша история',
      scrollPrompt: 'Прокрутите вниз к каталогу и калькулятору',
      hint: 'Вращайте сцену · Нажмите на планету',
      resetView: 'Сброс',
      backToUniverse: 'Назад',
    },
    sideNav: {
      globalExport: 'Мировой экспорт',
      b2bIngredients: 'B2B Сырьё',
      retailProducts: 'Розница',
      cleanNatural: 'Натуральность',
      qualityAssurance: 'Качество',
    },
    sections: {
      universeTitle: 'Наша вселенная продуктов',
      universeSubtitle: 'Натуральное сырьё из Индии для пищевых производств и ритейла',
      calculatorTitle: 'Калькулятор контейнеров и логистики',
      complianceTitle: 'Международные сертификаты и экспортный комплаенс',
      bulkCtaTitle: 'Нужны оптовые поставки или Private Label?',
      requestQuote: 'Запросить расчёт',
    },
  },
  JA: {
    nav: {
      home: 'ホーム',
      products: 'ビレッジショップ',
      story: '物語',
      quality: '認証基準',
      export: '輸出体制',
      contact: '連絡先',
      leaderDesk: '管理デスク',
      getQuote: 'お見積り',
      quoteShort: '見積',
      searchPlaceholder: '原材料、バリエーション、HSコードを検索...',
    },
    hero: {
      eyebrow: '自然食品の',
      titleLine1: 'ナチュラル',
      titleLine2: 'フーズ',
      headline: '自然食品の小宇宙',
      subheadline: 'インド産天然原材料を世界市場へ直接供給',
      pillar1: '天然由来',
      pillar2: '品質保証',
      pillar3: '輸出対応',
      exploreCta: 'ユニバースを探索',
      watchStoryCta: 'ブランド物語',
      scrollPrompt: '下にスクロールして製品一覧と計算機を見る',
      hint: 'ドラッグで回転 · 惑星をクリックして仕様を見る',
      resetView: 'リセット',
      backToUniverse: '戻る',
    },
    sideNav: {
      globalExport: 'グローバル輸出',
      b2bIngredients: 'B2B原材料',
      retailProducts: 'リテール製品',
      cleanNatural: 'クリーン＆天然',
      qualityAssurance: '品質保証',
    },
    sections: {
      universeTitle: '製品ユニバース',
      universeSubtitle: '世界の食品メーカー・小売向け厳選インド産自然食品',
      calculatorTitle: '輸出コンテナ・物流計算機',
      complianceTitle: 'インド・国際食品輸出認証要件',
      bulkCtaTitle: 'バルク供給・OEMプライベートブランドをお探しですか？',
      requestQuote: 'お見積り依頼',
    },
  },
  HI: {
    nav: {
      home: 'होम',
      products: 'ग्रामीण बाज़ार',
      story: 'हमारी कहानी',
      quality: 'प्रमाणपत्र',
      export: 'निर्यात',
      contact: 'संपर्क',
      leaderDesk: 'लीडर डेस्क',
      getQuote: 'कोटेशन लें',
      quoteShort: 'कोटेशन',
      searchPlaceholder: 'उत्पाद, वैरिएंट या HS कोड खोजें...',
    },
    hero: {
      eyebrow: 'प्रकृति का ब्रह्मांड',
      titleLine1: 'प्राकृतिक',
      titleLine2: 'आहार',
      headline: 'प्राकृतिक खाद्य ब्रह्मांड',
      subheadline: 'भारतीय खेतों से वैश्विक बाज़ारों तक शुद्ध सामग्री',
      pillar1: 'शुद्ध स्रोत',
      pillar2: 'लैब प्रमाणित',
      pillar3: 'निर्यात तैयार',
      exploreCta: 'ब्रह्मांड देखें',
      watchStoryCta: 'हमारी कहानी',
      scrollPrompt: 'उत्पाद, HS कोड और लॉजिस्टिक्स कैलकुलेटर देखें',
      hint: 'घुमाने के लिए खींचें · किसी भी ग्रह पर क्लिक करें',
      resetView: 'रीसेट',
      backToUniverse: 'वापस',
    },
    sideNav: {
      globalExport: 'वैश्विक निर्यात',
      b2bIngredients: 'B2B सामग्री',
      retailProducts: 'रिटेल पैक',
      cleanNatural: 'शुद्ध और प्राकृतिक',
      qualityAssurance: 'गुणवत्ता जांच',
    },
    sections: {
      universeTitle: 'हमारा उत्पाद ब्रह्मांड',
      universeSubtitle: 'वैश्विक उद्योगों और रसोई के लिए प्रमाणित भारतीय प्राकृतिक उत्पाद',
      calculatorTitle: 'एक्सपोर्ट कंटेनर और लॉजिस्टिक्स कैलकुलेटर',
      complianceTitle: 'भारतीय एवं अंतर्राष्ट्रीय निर्यात प्रमाणपत्र',
      bulkCtaTitle: 'बल्क सप्लाई या प्राइवेट लेबल के लिए संपर्क करें',
      requestQuote: 'कोटेशन भेजें',
    },
  },
};
