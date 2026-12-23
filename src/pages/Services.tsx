import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import ServicesSection from '../components/sections/ServicesSection'
import TiltCard from '../components/ui/TiltCard'
import QuoteModal from '../components/ui/QuoteModal'
import { useLocale } from '../i18n/LocaleContext'
import { usePageMeta } from '../hooks/usePageMeta'
import {
  CONTACT_EMAIL,
  SERVICE_FAQS,
  WORKFLOW_STEPS,
  buildGeneralGmailUrl,
} from '../data/freelance'

export default function Services() {
  const { locale } = useLocale()
  const [copied, setCopied] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)

  usePageMeta({
    title:
      locale === 'tr'
        ? 'Hizmetler & Paketler | Muhammed Beşir Kesen'
        : 'Services & Packages | Muhammed Beşir Kesen',
    description:
      locale === 'tr'
        ? 'Özel AI Ajan & RAG sistemleri, modern Next.js web siteleri ve full-stack SaaS MVP geliştirme paketleri.'
        : 'Custom AI Agents & RAG systems, modern Next.js websites, and full-stack SaaS MVP development packages.',
  })

  const handleCopy = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="pb-16">
      <ServicesSection standalone />

      {/* 4-Step Delivery Workflow */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
              {locale === 'tr' ? 'Çalışma Süreci' : 'Simple Process'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {locale === 'tr' ? 'Fikirden Canlı Ürüne 4 Adım' : 'From Idea to Production in 4 Steps'}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: '120px' }}
                transition={{ duration: 0.28, delay: idx * 0.05 }}
                className="h-full"
              >
                <TiltCard maxTilt={4} className="rounded-2xl h-full">
                  <div className="h-full rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/85 dark:bg-slate-900/70 backdrop-blur-sm p-5 space-y-2">
                    <span className="font-mono text-xs font-bold text-teal-700 dark:text-cyan-400">
                      {item.step}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title[locale]}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.desc[locale]}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
              {locale === 'tr' ? 'Sık Sorulan Sorular' : 'FAQ'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {locale === 'tr' ? 'Başlamadan Önce Merak Edilenler' : 'Common Client Questions'}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {SERVICE_FAQS.map((faq, idx) => (
              <details
                key={faq.q.en}
                open={idx === 0}
                className="group rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/85 dark:bg-slate-900/70 backdrop-blur-sm p-5"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                  <span>{faq.q[locale]}</span>
                  <span className="text-teal-700 dark:text-cyan-400 text-lg leading-none shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {faq.a[locale]}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Email CTA */}
      <section className="pt-8 px-4">
        <div className="max-w-6xl mx-auto rounded-2xl border border-teal-700/30 dark:border-cyan-700/50 bg-gradient-to-r from-teal-700/10 via-slate-50/90 to-cyan-700/10 dark:from-cyan-950/50 dark:via-slate-900/85 dark:to-teal-950/50 backdrop-blur-sm p-7 md:p-9 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {locale === 'tr'
              ? 'Projeniz için hızlı bir plan ve teklif ister misiniz?'
              : 'Ready to scope your website or AI system?'}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
            {locale === 'tr'
              ? 'Kısa bir e-posta göndermeniz yeterli — genellikle 24 saat içinde net bir teknik plan ve fiyat aralığıyla dönüş yapıyorum.'
              : 'Send a quick email with your goal — I typically reply within 24 hours with a clear technical plan and estimate.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-700 to-cyan-800 hover:from-teal-800 hover:to-cyan-900 dark:from-cyan-600 dark:to-teal-600 text-white text-sm font-medium shadow-lg shadow-teal-900/15 transition cursor-pointer"
            >
              <Mail size={16} />
              {locale === 'tr' ? 'E-posta Gönder' : 'Send Email'}
            </button>
            <a
              href={buildGeneralGmailUrl(locale)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white/80 dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 text-sm font-medium hover:border-teal-600 dark:hover:border-cyan-500 transition"
            >
              {locale === 'tr' ? "Gmail'de Aç" : 'Open in Gmail'}
              <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white/80 dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 text-sm font-medium hover:border-teal-600 dark:hover:border-cyan-500 transition cursor-pointer"
            >
              {copied ? <Check size={15} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={15} />}
              {copied
                ? locale === 'tr'
                  ? 'E-posta Kopyalandı'
                  : 'Email Copied'
                : CONTACT_EMAIL}
            </button>
          </div>
        </div>
      </section>

      <QuoteModal open={quoteOpen} pkg={null} onClose={() => setQuoteOpen(false)} />
    </div>
  )
}
