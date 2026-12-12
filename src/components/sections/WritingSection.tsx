import { motion } from 'motion/react'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { useLocale } from '../../i18n/LocaleContext'
import TiltCard from '../ui/TiltCard'

const writings = [
  {
    href: 'https://medium.com/huawei-student-developers-turkiye/hackathon-geceleri-36-saatte-kod-yazmaktan-daha-zor-olan-seyler-fb6e976eaa3e',
    tags: ['Hackathon', 'Architecture', 'Product'],
    readTime: { tr: '4 dk okuma', en: '4 min read' },
    title: {
      tr: 'Hackathon Geceleri: 36 Saatte Kod Yazmaktan Daha Zor Olan Şeyler',
      en: 'Hackathon Nights: Things Harder Than Writing Code in 36 Hours',
    },
    desc: {
      tr: '36 saatlik hackathon maratonlarında hızla karar alma, mimariyi ayakta tutma ve çalışan bir ürün çıkarma üzerine deneyimler.',
      en: 'Lessons from 36-hour hackathon marathons on fast decision-making, keeping architecture clean, and shipping a working product.',
    },
  },
  {
    href: 'https://medium.com/huawei-student-developers-turkiye/yazmad%C4%B1%C4%9F%C4%B1n-kodun-hatas%C4%B1n%C4%B1-ay%C4%B1klamak-debugging-yapay-zek%C3%A2-%C3%A7a%C4%9F%C4%B1n%C4%B1n-en-zor-zanaat%C4%B1-c9d68bbb29c1',
    tags: ['Debugging', 'AI Era', 'Engineering'],
    readTime: { tr: '3 dk okuma', en: '3 min read' },
    title: {
      tr: 'Yazmadığın Kodun Hatasını Ayıklamak',
      en: 'Debugging Code You Didn’t Write',
    },
    desc: {
      tr: 'Debugging: yapay zekâ çağının en zor zanaatı — başkasının veya modelin ürettiği kodda hata ayıklama.',
      en: 'Debugging: the hardest craft of the AI era — tracing bugs in code you (or a model) didn’t write.',
    },
  },
  {
    href: 'https://medium.com/huawei-student-developers-turkiye/lokal-llm-ve-rag-mimarisi-verilerinizi-clouda-g%C3%B6ndermeden-kendi-yapay-zek%C3%A2-asistan%C4%B1n%C4%B1z%C4%B1-kurun-4ddaec2892e9',
    tags: ['Local LLM', 'RAG', 'Privacy'],
    readTime: { tr: '4 dk okuma', en: '4 min read' },
    title: {
      tr: 'Lokal LLM ve RAG Mimarisi',
      en: 'Local LLM and RAG Architecture',
    },
    desc: {
      tr: 'Verilerinizi cloud’a göndermeden kendi yapay zekâ asistanınızı kurun — yerel LLM ve RAG üzerine teknik rehber.',
      en: 'Build your own AI assistant without sending data to the cloud — a technical guide to local LLMs and RAG.',
    },
  },
]

export default function WritingSection() {
  const { locale } = useLocale()

  return (
    <section id="writing" className="py-14 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {locale === 'tr' ? 'Yazılarım' : 'Writing'}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {locale === 'tr'
              ? 'Huawei Student Developers Türkiye Medium’da yayınlanan teknik yazılarım.'
              : 'Technical articles published on Huawei Student Developers Türkiye Medium.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {writings.map((item, idx) => (
            <TiltCard key={item.href} maxTilt={4} className="rounded-2xl h-full">
              <motion.a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: '160px' }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group flex flex-col h-full rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/90 dark:bg-slate-900/70 p-6 hover:shadow-xl hover:border-teal-500/70 dark:hover:border-cyan-700/80 transition"
              >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 dark:text-cyan-400">
                  <BookOpen size={14} /> Medium · {item.readTime[locale]}
                </span>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-teal-700 dark:group-hover:text-cyan-400 transition-colors" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-cyan-400 transition-colors">
                {item.title[locale]}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                {item.desc[locale]}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-sm font-medium text-teal-700 dark:text-cyan-400 shrink-0">
                  {locale === 'tr' ? 'Oku →' : 'Read →'}
                </span>
              </div>
              </motion.a>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
