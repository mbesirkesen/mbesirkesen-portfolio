import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Copy, Mail, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons'
import ContactForm from '../forms/ContactForm'
import { useLocale } from '../../i18n/LocaleContext'
import { FREELANCE_LINKS } from '../../data/freelance'

const EMAIL = 'kesenmuhammedbesir@gmail.com'

export default function ContactSection() {
  const { locale } = useLocale()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="contact" className="py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05, margin: '160px' }}
        transition={{ duration: 0.35 }}
        className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start"
      >
        <div className="space-y-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-700/25 dark:border-emerald-700/70 bg-teal-700/10 dark:bg-emerald-950/50 px-3 py-1 text-xs font-medium text-teal-900 dark:text-emerald-200 mb-3">
              <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {locale === 'tr'
                ? 'Freelance projelere ve yeni fırsatlara açık'
                : 'Available for freelance projects & roles'}
            </span>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              {locale === 'tr' ? 'İletişim' : 'Contact'}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {locale === 'tr'
                ? 'Özel AI/RAG projeleri, Next.js web siteleri, SaaS MVP geliştirme veya kariyer görüşmeleri için ulaşabilirsiniz. Genellikle 24 saat içinde dönüş yapıyorum.'
                : 'Reach out for custom AI/RAG builds, Next.js websites, SaaS MVPs, or engineering roles. Typical response time is under 24 hours.'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/85 dark:bg-slate-900/70 backdrop-blur-sm p-5 space-y-4">
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="p-2.5 rounded-xl bg-teal-700/10 dark:bg-cyan-950/60 text-teal-700 dark:text-cyan-400 shrink-0">
                  <Mail size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {locale === 'tr' ? 'Doğrudan E-posta' : 'Direct Email'}
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm font-medium text-slate-800 dark:text-slate-100 hover:text-teal-700 dark:hover:text-cyan-400 truncate block"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300/80 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/60 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition shrink-0"
              >
                {copied ? <Check size={14} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={14} />}
                {copied ? (locale === 'tr' ? 'Kopyalandı' : 'Copied') : locale === 'tr' ? 'Kopyala' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-slate-200/75 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                <MapPin size={18} />
              </span>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {locale === 'tr' ? 'Konum' : 'Location'}
                </p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  Elazığ / İstanbul, Türkiye
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap gap-2">
              <a
                href="https://linkedin.com/in/muhammed-besir-kesen"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-teal-700 dark:hover:text-cyan-400 transition"
              >
                <LinkedInIcon size={14} /> LinkedIn
              </a>
              <a
                href="https://github.com/mbesirkesen"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-teal-700 dark:hover:text-cyan-400 transition"
              >
                <GitHubIcon size={14} /> GitHub
              </a>
              {FREELANCE_LINKS.fiverr && (
                <a
                  href={FREELANCE_LINKS.fiverr}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700/12 dark:bg-cyan-950/60 text-xs font-semibold text-teal-800 dark:text-cyan-300 hover:opacity-85 transition"
                >
                  Fiverr ↗
                </a>
              )}
              {FREELANCE_LINKS.contra && (
                <a
                  href={FREELANCE_LINKS.contra}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700/12 dark:bg-cyan-950/60 text-xs font-semibold text-teal-800 dark:text-cyan-300 hover:opacity-85 transition"
                >
                  Contra ↗
                </a>
              )}
              {FREELANCE_LINKS.upwork && (
                <a
                  href={FREELANCE_LINKS.upwork}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700/12 dark:bg-cyan-950/60 text-xs font-semibold text-teal-800 dark:text-cyan-300 hover:opacity-85 transition"
                >
                  Upwork ↗
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/85 dark:bg-slate-900/70 backdrop-blur-sm p-6">
          <ContactForm />
        </div>
      </motion.div>
    </section>
  )
}
