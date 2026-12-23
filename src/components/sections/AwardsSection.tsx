import { motion } from 'motion/react'
import { useLocale } from '../../i18n/LocaleContext'
import { Link } from 'react-router-dom'
import { awards } from '../../data/awards'
import TiltCard from '../ui/TiltCard'

export default function AwardsSection() {
  const { locale } = useLocale()
  const preview = awards
    .filter((a) => a.rank === 'gold' || a.rank === 'silver' || a.rank === 'bronze' || a.rank === 'finalist')
    .slice(0, 3)

  const rankBadge = (rank: string) => {
    if (rank === 'gold') return locale === 'tr' ? '🏆 1.lik' : '🏆 1st Place'
    if (rank === 'silver') return locale === 'tr' ? '🥈 2.lik' : '🥈 2nd Place'
    if (rank === 'bronze') return locale === 'tr' ? '🥉 3.lük' : '🥉 3rd Place'
    return '🎖️ Finalist'
  }

  return (
    <section id="awards" className="py-14 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {locale === 'tr' ? 'Başarılar ve Ödüller' : 'Awards & Achievements'}
          </h2>
          <Link to="/awards" className="inline-flex text-sm text-teal-700 dark:text-cyan-400 font-medium hover:underline">
            {locale === 'tr' ? 'Tüm ödülleri aç' : 'Open full awards page'} →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {preview.map((item, idx) => (
            <TiltCard key={item.title.en} maxTilt={4} className="rounded-2xl h-full">
              <motion.article
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: '160px' }}
                transition={{ duration: 0.28, delay: idx * 0.05 }}
                className="flex flex-col h-full rounded-2xl border border-amber-300/70 dark:border-amber-700/50 p-5 bg-amber-50/55 dark:bg-amber-950/20 hover:shadow-lg transition"
              >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-50/90 dark:bg-slate-900/70 border border-amber-300/70 dark:border-amber-700/60 text-amber-900 dark:text-amber-200">
                  {rankBadge(item.rank)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{item.year}</span>
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{item.title[locale]}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 flex-1">{item.detail[locale]}</p>
              {item.link && !item.link.startsWith('http') && (
                <Link
                  to={`${item.link}?celebrate=1`}
                  className="mt-4 inline-flex text-sm font-medium text-teal-700 dark:text-cyan-400 hover:underline"
                >
                  {locale === 'tr' ? 'İlgili projeyi aç' : 'Open related project'} →
                </Link>
              )}
              </motion.article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
