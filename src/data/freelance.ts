import type { Locale } from '../types/project'

export const CONTACT_EMAIL = 'kesenmuhammedbesir@gmail.com'

/**
 * Freelance platform links & productized services configuration.
 * Once you create your Fiverr / Contra / Upwork profiles, paste the URLs below
 * and the platform badges will automatically appear in the Services & Contact sections.
 */
export const FREELANCE_LINKS = {
  fiverr: 'https://www.fiverr.com/mbesirkesen',
  contra: 'https://contra.com/mbesirkesen',
  upwork: '',
}

export interface ServicePackage {
  id: 'ai-rag' | 'web-frontend' | 'fullstack-mvp'
  badge: { tr: string; en: string }
  title: { tr: string; en: string }
  summary: { tr: string; en: string }
  startingPrice: string
  delivery: { tr: string; en: string }
  deliverables: { tr: string[]; en: string[] }
  featured?: boolean
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'ai-rag',
    badge: { tr: 'En Yüksek Talep', en: 'Most Requested' },
    title: { tr: 'Özel AI Ajan & RAG Asistanı', en: 'Custom AI Agents & RAG Systems' },
    summary: {
      tr: 'PDF, web sitesi veya SQL veritabanınızla konuşan, kaynak gösteren prodüksiyon AI asistanları.',
      en: 'Production AI assistants trained on your docs, website, or SQL database with zero fluff.',
    },
    startingPrice: '$240+',
    delivery: { tr: '3–7 gün', en: '3–7 days' },
    deliverables: {
      tr: [
        'LangGraph / FastAPI RAG hattı & ChromaDB hibrit arama',
        'Text-to-SQL sorgulama ve anlık (SSE) yanıt akışı',
        'OpenAI, Gemini veya tamamen yerel (Ollama / Phi-4) kurulum',
        'Web sohbet bileşeni veya temiz REST API teslimi',
      ],
      en: [
        'LangGraph / FastAPI RAG pipeline & hybrid vector search',
        'Self-healing Text-to-SQL & real-time SSE token streaming',
        'Cloud APIs (OpenAI / Gemini) or private local Ollama / Phi-4',
        'Embeddable web chat widget or clean Dockerized REST API',
      ],
    },
    featured: true,
  },
  {
    id: 'web-frontend',
    badge: { tr: 'Hızlı Teslimat', en: 'Fast Turnaround' },
    title: { tr: 'Modern Next.js & React Web Sitesi', en: 'Modern Next.js & React Websites' },
    summary: {
      tr: 'Startup landing page, kurumsal site veya Figma tasarımlarının yüksek hızda koda dökülmesi.',
      en: 'Conversion-focused SaaS landing pages, business sites, and pixel-accurate Figma-to-Code builds.',
    },
    startingPrice: '$95+',
    delivery: { tr: '2–5 gün', en: '2–5 days' },
    deliverables: {
      tr: [
        'Next.js, React, TypeScript & Tailwind CSS ile mobil öncelikli arayüz',
        'Akıcı animasyonlar (Motion / GSAP) ve yüksek Lighthouse performansı',
        'İsteğe bağlı İngilizce, Arapça (RTL) ve Türkçe çok dilli yapı',
        'Vercel / Netlify ücretsiz yayınlama ve tam kod mülkiyeti',
      ],
      en: [
        'Mobile-first UI built with Next.js, React, TypeScript & Tailwind',
        'Smooth motion, interactive forms/calculators & 95+ speed',
        'Optional bilingual & Arabic (RTL) / Turkish / English support',
        'Free Vercel or Netlify deployment & 100% code ownership',
      ],
    },
  },
  {
    id: 'fullstack-mvp',
    badge: { tr: 'Uçtan Uca Ürün', en: 'End-to-End Build' },
    title: { tr: 'Full-Stack SaaS & Mobil MVP', en: 'Full-Stack SaaS & Mobile MVPs' },
    summary: {
      tr: 'Fikrinizi kimlik doğrulama, veritabanı, admin paneli ve AI entegrasyonuyla canlı ürüne dönüştürün.',
      en: 'Ship a launch-ready web or React Native MVP with auth, database, admin dashboard, and AI.',
    },
    startingPrice: '$490+',
    delivery: { tr: '1–3 hafta', en: '1–3 weeks' },
    deliverables: {
      tr: [
        'Next.js / React Native arayüz + asenkron FastAPI / Node.js backend',
        'PostgreSQL (Neon), Supabase veya Prisma ORM veritabanı mimarisi',
        'Kullanıcı yönetimi, rol tabanlı panel ve ödeme/API entegrasyonları',
        'Dockerize edilmiş temiz repo ve kurulum dokümantasyonu',
      ],
      en: [
        'Next.js / React Native frontend + async FastAPI / Node backend',
        'PostgreSQL (Neon), Supabase & Prisma database architecture',
        'Authentication, admin dashboard & Stripe / third-party APIs',
        'Clean documented repository ready for cloud deployment',
      ],
    },
  },
]

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: { tr: 'Kapsam & Plan', en: 'Scope & Architecture' },
    desc: {
      tr: 'Proje hedefini, teknoloji yığınını, net fiyatı ve teslim tarihini işe başlamadan netleştiririz.',
      en: 'We align on exact deliverables, stack, fixed budget, and timeline before a single line of code is written.',
    },
  },
  {
    step: '02',
    title: { tr: '24–48 Saatte Önizleme', en: 'Live Staging Preview' },
    desc: {
      tr: 'İlk 24–48 saat içinde telefonunuzdan ve bilgisayarınızdan test edebileceğiniz canlı önizleme linki paylaşıyorum.',
      en: 'Within 24–48 hours you receive a live clickable URL to test the UI or AI responses on your own devices.',
    },
  },
  {
    step: '03',
    title: { tr: 'Hızlı Revizyon', en: 'Focused Iterations' },
    desc: {
      tr: 'Metin, tasarım detayları, prompt doğruluğu ve uç durumları geri bildiriminize göre hızla cilalıyoruz.',
      en: 'We refine copy, visuals, prompts, or API edge cases rapidly based on your feedback.',
    },
  },
  {
    step: '04',
    title: { tr: 'Temiz Teslim & Yayın', en: 'Clean Handoff & Deploy' },
    desc: {
      tr: 'Tüm kaynak kodları %100 size ait şekilde teslim alıyor; Vercel, Netlify veya Docker kurulumunda destek alıyorsunuz.',
      en: 'You get 100% source code ownership plus deployment support to Vercel, Netlify, or your own server.',
    },
  },
]

export const SERVICE_FAQS = [
  {
    q: {
      tr: 'Mevcut web siteme veya veritabanıma AI asistanı entegre edebilir misin?',
      en: 'Can you integrate an AI chatbot into my existing website or database?',
    },
    a: {
      tr: 'Evet. Next.js, WordPress, Shopify veya özel HTML sitelere gömülebilen hafif sohbet arayüzü ve FastAPI + RAG / Text-to-SQL arka ucu kuruyorum.',
      en: 'Yes. I build lightweight embeddable chat widgets backed by FastAPI + RAG / Text-to-SQL that integrate cleanly into Next.js, WordPress, Shopify, or custom web apps.',
    },
  },
  {
    q: {
      tr: 'Ödeme süreci ve iş güvenliği nasıl ilerliyor?',
      en: 'How are payments and project milestones handled safely?',
    },
    a: {
      tr: 'İsterseniz Fiverr / Contra / Upwork gibi güvenli ödeme havuzu (escrow) bulunan platformlar üzerinden, isterseniz doğrudan aşamalı (milestone) ödeme ile çalışabiliriz.',
      en: 'We can work through secure platform escrow (Fiverr, Contra, Upwork) or structured milestone-based direct invoicing.',
    },
  },
  {
    q: {
      tr: 'İngilizce, Arapça (RTL) ve Türkçe çok dilli site veya AI bot yapıyor musun?',
      en: 'Do you build multilingual & Arabic (RTL) websites or AI assistants?',
    },
    a: {
      tr: 'Evet. Türkçe, Arapça ve İngilizce dillerinde hem RTL uyumlu web arayüzleri hem de çok dilli RAG / AI asistanları geliştiriyorum.',
      en: 'Yes. I work across English, Arabic, and Turkish — building clean RTL-ready web interfaces and multilingual RAG / AI assistants.',
    },
  },
  {
    q: {
      tr: 'Proje bitince kodların mülkiyeti bende mi oluyor?',
      en: 'Do I own 100% of the source code after delivery?',
    },
    a: {
      tr: 'Kesinlikle. Tüm kaynak kodlar, dokümantasyon ve kurulum dosyaları herhangi bir bağımlılık olmadan tamamen size teslim edilir.',
      en: 'Absolutely. You receive clean, documented source code with full commercial rights and zero vendor lock-in.',
    },
  },
]

function buildEmailContent(pkg: ServicePackage, locale: Locale) {
  const subject =
    locale === 'tr'
      ? `Proje Teklif Talebi: ${pkg.title.tr}`
      : `Project Quote Request: ${pkg.title.en}`

  const body =
    locale === 'tr'
      ? [
          'Merhaba Muhammed,',
          '',
          `"${pkg.title.tr}" (${pkg.startingPrice}) paketi için teklif ve plan almak istiyorum.`,
          '',
          '• Proje özeti:',
          '• Hedef teslim tarihi:',
          '• Referans link / doküman (varsa):',
          '',
          'İyi çalışmalar,',
        ].join('\n')
      : [
          'Hi Muhammed,',
          '',
          `I'd like to request a scope & quote for "${pkg.title.en}" (${pkg.startingPrice}).`,
          '',
          '• Brief project overview:',
          '• Target timeline:',
          '• Reference links / Figma / docs (optional):',
          '',
          'Best regards,',
        ].join('\n')

  return { subject, body }
}

export function buildServiceMailto(pkg: ServicePackage, locale: Locale) {
  const { subject, body } = buildEmailContent(pkg, locale)
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function buildServiceGmailUrl(pkg: ServicePackage, locale: Locale) {
  const { subject, body } = buildEmailContent(pkg, locale)
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function buildGeneralMailto(locale: Locale, customSubject?: string, customBody?: string) {
  const subject =
    customSubject || (locale === 'tr' ? 'Yeni Proje Görüşmesi' : 'New Project Inquiry')
  const body =
    customBody ||
    (locale === 'tr'
      ? 'Merhaba Muhammed,\n\nProjem hakkında görüşmek istiyorum:\n'
      : 'Hi Muhammed,\n\nI would like to discuss a project:\n')
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function buildGeneralGmailUrl(locale: Locale, customSubject?: string, customBody?: string) {
  const subject =
    customSubject || (locale === 'tr' ? 'Yeni Proje Görüşmesi' : 'New Project Inquiry')
  const body =
    customBody ||
    (locale === 'tr'
      ? 'Merhaba Muhammed,\n\nProjem hakkında görüşmek istiyorum:\n'
      : 'Hi Muhammed,\n\nI would like to discuss a project:\n')
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function requestServiceInquiry(subjectId: ServicePackage['id']) {
  window.dispatchEvent(new CustomEvent('select-contact-subject', { detail: subjectId }))
  const el = document.getElementById('contact')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
