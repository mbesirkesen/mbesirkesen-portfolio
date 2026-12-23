import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check, Clock, Mail, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import {
  FREELANCE_LINKS,
  SERVICE_PACKAGES,
  buildServiceGmailUrl,
  requestServiceInquiry,
  type ServicePackage,
} from '../../data/freelance'
import TiltCard from '../ui/TiltCard'
import QuoteModal from '../ui/QuoteModal'

interface ServicesSectionProps {
  standalone?: boolean
}

export default function ServicesSection({ standalone = false }: ServicesSectionProps) {
  const { locale } = useLocale()
  const [selectedPkg, setSelectedPkg] = useState<ServicePackage | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const activePlatforms = [
    { name: 'Fiverr', url: FREELANCE_LINKS.fiverr },
    { name: 'Contra', url: FREELANCE_LINKS.contra },
    { name: 'Upwork', url: FREELANCE_LINKS.upwork },
  ].filter((p) => Boolean(p.url))

  const openQuoteModal = (pkg: ServicePackage) => {
    setSelectedPkg(pkg)
    setModalOpen(true)
  }

  return (
    <section id="services" className={standalone ? 'pt-10 pb-12 px-4' : 'py-12 md:py-16 px-4'}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05, margin: '160px' }}
        transition={{ duration: 0.35 }}
        className="max-w-6xl mx-auto space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/25 dark:border-cyan-700/60 bg-teal-700/10 dark:bg-cyan-950/50 px-3 py-1 text-xs font-medium text-teal-900 dark:text-cyan-200">
              <Sparkles size={12} />
              {locale === 'tr' ? 'Freelance & Danışmanlık Hizmetleri' : 'Freelance Services & Packages'}
            </span>
            {standalone ? (
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {locale === 'tr' ? 'Hizmetler & Paketler' : 'Services & Packages'}
              </h1>
            ) : (
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {locale === 'tr' ? 'Sizin İçin Neler Geliştirebilirim?' : 'How We Can Work Together'}
              </h2>
            )}
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {locale === 'tr'
                ? 'Net kapsam, şeffaf başlangıç bütçeleri ve 24–48 saat içinde canlı önizleme linkiyle hızlı teslimat.'
                : 'Clear scope, transparent starting budgets, and live staging previews within 24–48 hours.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/85 dark:bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200">
              <ShieldCheck size={15} className="text-teal-700 dark:text-emerald-400 shrink-0" />
              <span>
                {locale === 'tr'
                  ? 'Escrow uyumlu · 24 saat içinde dönüş'
                  : 'Escrow-friendly · Replies within 24h'}
              </span>
            </div>
            {!standalone && (
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-700/30 dark:border-cyan-700/60 bg-teal-700/10 dark:bg-cyan-950/40 px-3.5 py-2 text-xs font-semibold text-teal-800 dark:text-cyan-200 hover:bg-teal-700/15 transition"
              >
                {locale === 'tr' ? 'Süreç & SSS' : 'Process & FAQ'}
                <ArrowRight size={13} />
              </Link>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {SERVICE_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05, margin: '160px' }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="h-full"
            >
              <TiltCard maxTilt={4} className="rounded-2xl h-full">
                <div
                  className={`h-full rounded-2xl border p-6 backdrop-blur-sm flex flex-col justify-between transition ${
                    pkg.featured
                      ? 'border-teal-600/60 dark:border-cyan-500/60 bg-gradient-to-b from-teal-700/[0.08] via-slate-50/90 to-slate-50/90 dark:from-cyan-950/45 dark:via-slate-900/80 dark:to-slate-900/80 shadow-xl shadow-teal-900/10'
                      : 'border-slate-300/75 dark:border-slate-700/80 bg-slate-50/85 dark:bg-slate-900/70 hover:border-teal-500/50 dark:hover:border-cyan-700/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          pkg.featured
                            ? 'bg-teal-700 text-white dark:bg-cyan-500/20 dark:text-cyan-200 dark:border dark:border-cyan-400/40'
                            : 'bg-slate-200/75 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {pkg.badge[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Clock size={12} />
                        {pkg.delivery[locale]}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{pkg.title[locale]}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pkg.summary[locale]}
                    </p>

                    <div className="mt-4 pb-4 border-b border-slate-200/90 dark:border-slate-800 flex items-baseline gap-2">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {locale === 'tr' ? 'Başlangıç' : 'Starting at'}
                      </span>
                      <span className="text-2xl font-extrabold text-teal-800 dark:text-cyan-300">
                        {pkg.startingPrice}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                      {pkg.deliverables[locale].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check size={15} className="text-teal-700 dark:text-cyan-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => openQuoteModal(pkg)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                        pkg.featured
                          ? 'bg-gradient-to-r from-teal-700 to-cyan-800 hover:from-teal-800 hover:to-cyan-900 dark:from-cyan-600 dark:to-teal-600 dark:hover:from-cyan-500 dark:hover:to-teal-500 text-white shadow-md shadow-teal-900/15'
                          : 'border border-slate-300 dark:border-slate-600 bg-white/80 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 hover:border-teal-600 dark:hover:border-cyan-500'
                      }`}
                    >
                      <Mail size={15} />
                      {locale === 'tr' ? 'Teklif & Plan İste' : 'Request Quote via Email'}
                    </button>

                    <div className="flex items-center justify-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <a
                        href={buildServiceGmailUrl(pkg, locale)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-teal-700 dark:hover:text-cyan-300 transition font-medium"
                      >
                        {locale === 'tr' ? "Gmail'de Aç" : 'Open in Gmail'}
                        <ArrowUpRight size={12} />
                      </a>
                      {!standalone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <button
                            type="button"
                            onClick={() => requestServiceInquiry(pkg.id)}
                            className="hover:text-teal-700 dark:hover:text-cyan-300 transition font-medium cursor-pointer"
                          >
                            {locale === 'tr' ? 'İletişim Formu' : 'Contact Form'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {activePlatforms.length > 0 && (
          <div className="rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/65 p-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-700 dark:text-slate-200">
              {locale === 'tr'
                ? 'Güvenli ödeme havuzu (escrow) ile doğrudan sipariş oluşturmak isterseniz:'
                : 'Prefer ordering through a protected marketplace escrow?'}
            </p>
            <div className="flex flex-wrap gap-2">
              {activePlatforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-700 text-white dark:bg-cyan-600 hover:opacity-90 text-xs font-semibold transition"
                >
                  {platform.name} ↗
                </a>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      <QuoteModal open={modalOpen} pkg={selectedPkg} onClose={() => setModalOpen(false)} />
    </section>
  )
}
