import { motion } from 'motion/react'
import { useLocale } from '../../i18n/LocaleContext'
import { Link } from 'react-router-dom'
import { experienceItems } from '../../data/experience'

export default function ExperienceTimeline() {
  const { locale } = useLocale()
  const preview = experienceItems.slice(0, 4)

  return (
    <section id="experience" className="py-14 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {locale === 'tr' ? 'Deneyim Zaman Çizelgesi' : 'Experience Timeline'}
          </h2>
          <Link to="/experience" className="inline-flex text-sm text-teal-700 dark:text-cyan-400 font-medium hover:underline">
            {locale === 'tr' ? 'Tüm deneyimleri aç' : 'Open full experience page'} →
          </Link>
        </div>

        <div className="relative pl-5 md:pl-7 space-y-4">
          <div className="absolute left-2.5 md:left-3 top-2 bottom-2 w-px bg-slate-300 dark:bg-slate-700" />
          {preview.map((item, idx) => (
            <motion.article
              key={item.title.en}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05, margin: '160px' }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              className="relative rounded-2xl border border-slate-300/75 dark:border-slate-700/80 p-5 bg-slate-50/85 dark:bg-slate-900/70 hover:border-teal-500/70 dark:hover:border-cyan-700/80 hover:shadow-md transition"
            >
              <span className="absolute -left-[1.05rem] md:-left-[1.4rem] top-6 w-3 h-3 rounded-full bg-teal-600 dark:bg-cyan-500 ring-4 ring-teal-700/15 dark:ring-cyan-950" />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center shrink-0">
                    {item.logo ? (
                      <img src={item.logo} alt={item.org[locale]} className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="text-xs font-bold text-teal-700 dark:text-cyan-400">{item.org.en.slice(0, 2).toUpperCase()}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-teal-700 dark:text-cyan-400">{item.period[locale]}</p>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{item.title[locale]}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-800 border border-slate-300/70 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                    {item.org[locale]}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      item.status.en === 'Ongoing'
                        ? 'bg-teal-700/12 text-teal-800 dark:bg-cyan-900/40 dark:text-cyan-300'
                        : 'bg-emerald-700/12 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                    }`}
                  >
                    {item.status[locale]}
                  </span>
                </div>
              </div>

              {item.roles?.length ? (
                <div className="mt-3.5 relative pl-3.5 space-y-3">
                  <div className="absolute left-1 top-1.5 bottom-1.5 w-px bg-slate-200 dark:bg-slate-700" />
                  {item.roles.map((role) => (
                    <div key={role.title.en} className="relative">
                      <span
                        className={`absolute -left-[0.7rem] top-1.5 w-1.5 h-1.5 rounded-full ${
                          role.current ? 'bg-cyan-500' : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                      />
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{role.title[locale]}</p>
                        {role.current && (
                          <span className="inline-flex rounded-full px-1.5 py-0.5 text-[10px] font-medium bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300">
                            {locale === 'tr' ? 'Güncel' : 'Current'}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-cyan-600 dark:text-cyan-400">{role.period[locale]}</p>
                      {role.desc && (
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{role.desc[locale]}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">{item.desc[locale]}</p>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
