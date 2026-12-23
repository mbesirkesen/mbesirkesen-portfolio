import { motion } from 'motion/react'
import { useLocale } from '../i18n/LocaleContext'
import { Link } from 'react-router-dom'
import { awards } from '../data/awards'
import { usePageMeta } from '../hooks/usePageMeta'
import TiltCard from '../components/ui/TiltCard'

export default function Awards() {
  const { locale } = useLocale()
  usePageMeta({
    title: locale === 'tr' ? 'Ödüller | Muhammed Beşir Kesen' : 'Awards | Muhammed Beşir Kesen',
    description:
      locale === 'tr'
        ? 'Hackathon birincilikleri, sertifikalar ve uluslararası program başarıları.'
        : 'Hackathon wins, certificates, and international program achievements.',
  })
  const firstPlaces = awards.filter((a) => a.rank === 'gold').length
  const podiumOthers = awards.filter((a) => a.rank === 'silver' || a.rank === 'bronze').length
  const finalists = awards.filter((a) => a.rank === 'finalist').length
  const certs = awards.filter((a) => a.rank === 'cert').length

  const rankStyles: Record<string, string> = {
    gold: 'border-amber-300/80 dark:border-amber-600/70 bg-amber-50/60 dark:bg-amber-950/20',
    silver: 'border-slate-300/85 dark:border-slate-500/70 bg-slate-100/80 dark:bg-slate-800/45',
    bronze: 'border-orange-300/80 dark:border-orange-700/60 bg-orange-50/55 dark:bg-orange-950/20',
    finalist: 'border-slate-300/85 dark:border-slate-600/70 bg-slate-50/85 dark:bg-slate-900/40',
    cert: 'border-teal-700/20 dark:border-cyan-700/60 bg-slate-50/85 dark:bg-cyan-950/20',
  }

  const rankLabel = (rank: string) => {
    if (rank === 'gold') return locale === 'tr' ? 'Birincilik' : '1st Place'
    if (rank === 'silver') return locale === 'tr' ? 'İkincilik' : '2nd Place'
    if (rank === 'bronze') return locale === 'tr' ? 'Üçüncülük' : '3rd Place'
    if (rank === 'cert') return locale === 'tr' ? 'Sertifika' : 'Certificate'
    return locale === 'tr' ? 'Finalist' : 'Finalist'
  }

  const rankIcon = (rank: string) => {
    if (rank === 'gold') return '🏆'
    if (rank === 'silver') return '🥈'
    if (rank === 'bronze') return '🥉'
    if (rank === 'cert') return '📜'
    return '🎖️'
  }

  const summaryCards = [
    {
      label: locale === 'tr' ? '1.lik' : '1st Places',
      value: firstPlaces,
      style: 'border-amber-300/70 dark:border-amber-700/60 bg-amber-50/60 dark:bg-amber-950/20',
    },
    {
      label: locale === 'tr' ? '2.lik & 3.lük' : '2nd & 3rd Places',
      value: podiumOthers,
      style: 'border-slate-300/80 dark:border-slate-600 bg-slate-100/85 dark:bg-slate-800/45',
    },
    {
      label: locale === 'tr' ? 'Sertifika' : 'Certificates',
      value: certs,
      style: 'border-teal-700/25 dark:border-cyan-700/60 bg-slate-50/85 dark:bg-cyan-950/20',
    },
    {
      label: locale === 'tr' ? 'Final / Finalist' : 'Final / Finalist',
      value: finalists,
      style: 'border-slate-300/75 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-900/40',
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 space-y-7">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        {locale === 'tr' ? 'Ödüller ve Başarılar' : 'Awards & Achievements'}
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {summaryCards.map((card, idx) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
          >
            <TiltCard maxTilt={4} className="rounded-xl h-full">
              <div className={`h-full rounded-xl border p-4 ${card.style}`}>
                <p className="text-xs text-slate-500 dark:text-slate-400">{card.label}</p>
                <p className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">{card.value}</p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {awards.map((item, idx) => (
          <TiltCard key={item.title.en} maxTilt={4} className="rounded-2xl h-full">
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.035, 0.35) }}
              className={`flex flex-col h-full rounded-2xl border p-5 ${rankStyles[item.rank]} hover:shadow-lg transition`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-50/90 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                  {rankIcon(item.rank)} {rankLabel(item.rank)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{item.year}</span>
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{item.title[locale]}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 flex-1">{item.detail[locale]}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.badges.map((badge) => (
                  <span
                    key={badge}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              {item.link ? (
                item.link.startsWith('http') ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex mt-4 text-sm text-teal-700 dark:text-cyan-400 font-medium hover:underline"
                  >
                    {item.link.includes('linkedin.com')
                      ? locale === 'tr'
                        ? 'LinkedIn paylaşımını aç'
                        : 'View LinkedIn post'
                      : locale === 'tr'
                        ? 'Belgeyi göster'
                        : 'Show credential'}{' '}
                    →
                  </a>
                ) : (
                  <Link
                    to={`${item.link}?celebrate=1`}
                    className="inline-flex mt-4 text-sm text-teal-700 dark:text-cyan-400 font-medium hover:underline"
                  >
                    {locale === 'tr' ? 'İlgili projeyi aç' : 'Open related project'} →
                  </Link>
                )
              ) : (
                <span className="inline-flex mt-4 text-sm text-slate-400 dark:text-slate-500">
                  {item.rank === 'cert'
                    ? locale === 'tr'
                      ? 'Sertifika / lisans'
                      : 'License / certificate'
                    : locale === 'tr'
                      ? 'Harici etkinlik başarısı'
                      : 'External event achievement'}
                </span>
              )}
            </motion.article>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
