import { motion } from 'motion/react'
import { BookOpen, GraduationCap, Languages } from 'lucide-react'
import { useLocale } from '../../i18n/LocaleContext'
import TiltCard from '../ui/TiltCard'

export default function About() {
  const { locale } = useLocale()

  const highlights = [
    {
      value: '4x 1st',
      label: { tr: 'Hackathon Birinciliği', en: 'Hackathon Wins' },
    },
    {
      value: '2 Live',
      label: { tr: 'Parkçeyiz & DreaMind', en: 'Parkçeyiz & DreaMind' },
    },
    {
      value: '3 Internships',
      label: { tr: 'Microsoft · AgeSA · Evatro', en: 'Microsoft · AgeSA · Evatro' },
    },
    {
      value: '20+ Students',
      label: { tr: 'Akademik Mentörlük', en: 'Academic Mentorship' },
    },
  ]

  const bottomCards = [
    {
      key: 'edu',
      icon: <GraduationCap size={14} className="text-teal-700 dark:text-cyan-400" />,
      title: locale === 'tr' ? 'Eğitim' : 'Education',
      body: (
        <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
          {locale === 'tr'
            ? 'Fırat Üni. Yazılım Müh. · Akademik mentörlük (20 öğrenci)'
            : 'Firat Univ. Software Eng. · Academic mentorship (20 students)'}
        </p>
      ),
    },
    {
      key: 'lang',
      icon: <Languages size={14} className="text-teal-700 dark:text-cyan-400" />,
      title: locale === 'tr' ? 'Diller' : 'Languages',
      body: (
        <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
          {locale === 'tr'
            ? 'Türkçe (anadil) · Arapça · İngilizce (Çok dilli & RTL uyumlu)'
            : 'Turkish · Arabic · English (Multilingual & RTL-ready)'}
        </p>
      ),
    },
    {
      key: 'medium',
      icon: <BookOpen size={14} className="text-teal-700 dark:text-cyan-400" />,
      title: 'Medium',
      body: (
        <a
          href="#writing"
          className="mt-1.5 inline-flex text-sm text-teal-700 dark:text-cyan-400 font-medium hover:underline"
        >
          {locale === 'tr' ? 'Yazılarıma göz at →' : 'See my writing →'}
        </a>
      ),
    },
  ]

  return (
    <section id="about" className="py-8 md:py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05, margin: '160px' }}
        transition={{ duration: 0.35 }}
        className="max-w-6xl mx-auto rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/85 dark:bg-slate-900/70 backdrop-blur-sm p-6 md:p-7 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {locale === 'tr' ? 'Hakkımda' : 'About'}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {highlights.map((h, idx) => (
            <motion.div
              key={h.value}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05, margin: '160px' }}
              transition={{ duration: 0.28, delay: idx * 0.05 }}
              className="h-full"
            >
              <TiltCard maxTilt={4} className="rounded-xl h-full">
                <div className="h-full rounded-xl border border-slate-200/90 dark:border-slate-700/70 bg-gradient-to-br from-slate-100/90 to-teal-700/[0.06] dark:from-slate-800/70 dark:to-cyan-950/30 p-3.5 hover:border-teal-500/60 dark:hover:border-cyan-700/70 transition">
                  <p className="text-lg font-bold text-teal-800 dark:text-cyan-300">{h.value}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{h.label[locale]}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            {locale === 'tr'
              ? 'Fırat Üniversitesi Yazılım Mühendisliği 4. sınıf öğrencisiyim (2027 mezuniyet). Agentic AI, RAG mimarileri, fintech ve uçtan uca prodüksiyon projeleri geliştiriyorum; Fırat Üniversitesi Milli Yetkinlik Hamlesi (MYH) Proje Komitesi Lideriyim (önceki dönem HSD Fırat Core Team).'
              : 'I am a 4th-year Software Engineering student at Firat University (class of 2027). I build Agentic AI, RAG architectures, fintech, and end-to-end production projects, and I lead the Project Committee at the Fırat University Milli Yetkinlik Hamlesi (MYH) Student Community (formerly HSD Firat Core Team).'}
          </p>
          <p>
            {locale === 'tr'
              ? 'Evatro’da kurumsal full-stack stajım devam ediyor. AgeSA’da PusulSA, Microsoft’ta Verifiable Local RAG, DDYO’da React Native kurumsal mobil uygulamalar ve DreaMind’de Backend & AI ile Google Play yayını deneyimledim. Parkçeyiz’i canlıya aldım; REVIXA’da kurucu ortak olarak CSAT SaaS geliştiriyorum.'
              : 'My enterprise full-stack internship at Evatro is ongoing. I worked on PusulSA at AgeSA, Verifiable Local RAG at Microsoft, React Native institutional apps at DDYO, and Backend & AI for DreaMind on Google Play. I shipped Parkçeyiz live and co-founded REVIXA, a CSAT SaaS.'}
          </p>
          <p>
            {locale === 'tr'
              ? 'Hackathon birincilikleri, Türkiye–Tunus gençlik değişiminde ülkemizi temsil ve 20 öğrenciye akademik mentörlük yürüttüm. Medium’da yerel LLM, RAG ve yazılım geliştirme pratikleri üzerine yazıyorum.'
              : 'Hackathon first places, representing Türkiye in the Türkiye–Tunisia youth exchange, and academic mentorship for 20 students. I write on Medium about local LLMs, RAG, and software engineering practices.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 pt-1">
          {bottomCards.map((card, idx) => (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05, margin: '160px' }}
              transition={{ duration: 0.28, delay: idx * 0.05 }}
              className="h-full"
            >
              <TiltCard maxTilt={4} className="rounded-xl h-full">
                <div className="h-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-slate-100/75 dark:bg-slate-900/55 p-3.5 hover:border-teal-500/60 dark:hover:border-cyan-700/70 transition">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {card.icon}
                    {card.title}
                  </p>
                  {card.body}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
