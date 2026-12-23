export type LocaleText = { tr: string; en: string }

export type ExperienceRole = {
  title: LocaleText
  period: LocaleText
  desc?: LocaleText
  current?: boolean
}

export type ExperienceItem = {
  period: LocaleText
  title: LocaleText
  desc: LocaleText
  status: LocaleText
  org: LocaleText
  logo?: string
  progress?: number
  roles?: ExperienceRole[]
}

/** Kaynak: LinkedIn Deneyim + CV */
export const experienceItems: ExperienceItem[] = [
  {
    period: { tr: 'Aralık 2026 - Günümüz', en: 'Dec 2026 - Present' },
    title: { tr: 'Fırat MYH - Proje Komitesi Lideri', en: 'Fırat MYH - Project Committee Lead' },
    desc: {
      tr: 'T.C. Savunma Sanayii Başkanlığı (SSB) ve Savunma Sanayii Akademi çatısındaki Fırat Üniversitesi Milli Yetkinlik Hamlesi (MYH) Öğrenci Topluluğu’nda Proje Komitesi Lideri olarak öğrenci proje planlama, teknik koordinasyon ve ekip süreçlerini yönetiyorum (Elazığ · Hibrit).',
      en: 'Leading the Project Committee at the Fırat University Milli Yetkinlik Hamlesi (MYH) Student Community (under SSB / Savunma Sanayii Akademi), overseeing student project planning, technical coordination, and team collaboration (Elazığ · Hybrid).',
    },
    status: { tr: 'Devam Ediyor', en: 'Ongoing' },
    logo: '/logos/myh-firat.png',
    org: { tr: 'Fırat Üniversitesi MYH', en: 'Fırat University MYH' },
  },
  {
    period: { tr: 'Temmuz 2026 - Günümüz', en: 'Jul 2026 - Present' },
    title: { tr: 'Evatro Software - Full-Stack Intern', en: 'Evatro Software - Full-Stack Intern' },
    desc: {
      tr: 'Java JSF, RichFaces, SQL Server ve React ile kurumsal full-stack web ve veritabanı geliştirme süreçlerinde görev alıyorum (Hibrit).',
      en: 'Working on enterprise full-stack web and database development with Java JSF, RichFaces, SQL Server, and React (Hybrid).',
    },
    status: { tr: 'Devam Ediyor', en: 'Ongoing' },
    logo: '/logos/evatro.png',
    org: { tr: 'Evatro Software', en: 'Evatro Software' },
  },
  {
    period: { tr: 'Eylül 2025 - Aralık 2026', en: 'Sep 2025 - Dec 2026' },
    title: { tr: 'HSD Fırat - Core Team Member', en: 'HSD Firat - Core Team Member' },
    desc: {
      tr: 'Huawei Student Developers Fırat Core Team üyesi. Organizasyon, içerik ve sponsorluk tarafında aktif katkı.',
      en: 'Huawei Student Developers Firat Core Team member. Active contribution across events, content, and sponsorship.',
    },
    status: { tr: 'Tamamlandı', en: 'Completed' },
    logo: '/logos/hsd-firat.png',
    org: { tr: 'HSD Fırat Üniversitesi', en: 'HSD Firat University' },
    progress: 100,
    roles: [
      {
        title: { tr: 'Medium Yazarı', en: 'Medium Writer' },
        period: { tr: 'Eylül 2026 - Aralık 2026', en: 'Sep 2026 - Dec 2026' },
        desc: {
          tr: 'Huawei Student Developers Türkiye Medium yayınında teknik makaleler ve Sektör X AI canlı yayın moderatörlüğü.',
          en: 'Writing technical articles on Medium under Huawei Student Developers Türkiye and hosting Sektör X AI live sessions.',
        },
        current: false,
      },
      {
        title: { tr: 'Etkinlik & Sponsorluk Üyesi', en: 'Core Team Member - Event & Sponsorship' },
        period: { tr: 'Eylül 2025 - Eylül 2026', en: 'Sep 2025 - Sep 2026' },
        desc: {
          tr: 'Visionfest-II (400+ katılımcı) organizasyonu ve Malatya Teknoloji ve Yenilik Zirvesi sponsorluk komitesi (Elazığ · Hibrit).',
          en: 'Organized Visionfest-II (400+ attendees) and served on the sponsorship committee for the Malatya Technology & Innovation Summit (Elazığ · Hybrid).',
        },
      },
    ],
  },
  {
    period: { tr: 'Ağustos 2026 - Eylül 2026', en: 'Aug 2026 - Sep 2026' },
    title: { tr: 'AgeSA - Yazılım Mühendisliği Stajyeri', en: 'AgeSA - Software Engineering Intern' },
    desc: {
      tr: 'Dijital Projeler ve Yenilikçi Çözümler / Analitik Grup Müdürlüğü altında 4 haftalık yaz stajı. PusulSA: satış ekipleri için Agentic AI tabanlı çevrimdışı asistan — Ollama (14B), SSE token akışı, fon analizi, text-to-SQL self-healing (İstanbul · Ofiste).',
      en: '4-week summer internship under Digital Projects and Innovative Solutions / Analytical Group Directorate. PusulSA: offline Agentic AI assistant for sales teams — Ollama (14B), SSE token streaming, fund analysis, text-to-SQL self-healing (Istanbul · On-site).',
    },
    status: { tr: 'Tamamlandı', en: 'Completed' },
    logo: '/logos/agesa.png',
    org: { tr: 'AgeSA Hayat ve Emeklilik', en: 'AgeSA Hayat ve Emeklilik' },
    progress: 100,
  },
  {
    period: { tr: 'Haziran 2026 - Temmuz 2026', en: 'Jun 2026 - Jul 2026' },
    title: { tr: 'Microsoft - AI Engineer Intern', en: 'Microsoft - AI Engineer Intern' },
    desc: {
      tr: 'Microsoft AI Innovators Yaz Stajı. Verifiable Local RAG: Foundry Local SDK + Phi-4 ile cihaz üzerinde hibrit arama (BM25 + vektör + rerank), cümle düzeyinde kaynak doğrulama ve guardrail’ler (İstanbul · Uzaktan).',
      en: 'Microsoft AI Innovators Summer Internship. Verifiable Local RAG: on-device hybrid search (BM25 + vectors + rerank) with Foundry Local SDK + Phi-4, sentence-level source verification, and guardrails (Istanbul · Remote).',
    },
    status: { tr: 'Tamamlandı', en: 'Completed' },
    logo: '/logos/microsoft.svg',
    org: { tr: 'Microsoft', en: 'Microsoft' },
    progress: 100,
  },
  {
    period: { tr: 'Ocak 2026 - Temmuz 2026', en: 'Jan 2026 - Jul 2026' },
    title: { tr: 'DDYO - Mobil Geliştirici', en: 'DDYO - Mobile Developer' },
    desc: {
      tr: 'Fırat Üniversitesi Dijital Dönüşüm ve Yazılım Ofisi’nde yarı zamanlı Mobil Geliştirici; React Native ile kurumsal mobil uygulama geliştirme (Elazığ · Ofiste).',
      en: 'Part-time Mobile Developer at Firat University Digital Transformation and Software Office; institutional mobile apps with React Native (Elazig · On-site).',
    },
    status: { tr: 'Tamamlandı', en: 'Completed' },
    logo: '/logos/DDYO.png',
    org: { tr: 'Fırat Üniversitesi DDYO', en: 'Firat University DDYO' },
    progress: 100,
  },
  {
    period: { tr: 'Aralık 2025 - Mart 2026', en: 'Dec 2025 - Mar 2026' },
    title: { tr: 'DreaMind - Backend & AI Engineer', en: 'DreaMind - Backend & AI Engineer' },
    desc: {
      tr: '2KAI ekibinde FastAPI asenkron backend ve AI katmanı; Google Play IAP ve abonelik yönetim sistemleri. Ürün Google Play’de yayında.',
      en: 'Async FastAPI backend and AI layer with the 2KAI team; Google Play IAP and subscription systems. Product live on Google Play.',
    },
    status: { tr: 'Tamamlandı', en: 'Completed' },
    logo: '/logos/dreamind.png',
    org: { tr: '2KAI / DreaMind', en: '2KAI / DreaMind' },
    progress: 100,
  },
]
