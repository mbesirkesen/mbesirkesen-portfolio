import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { useLocale } from '../../i18n/LocaleContext'
import { LinkedInIcon } from './SocialIcons'
import {
  CONTACT_EMAIL,
  buildGeneralGmailUrl,
  type ServicePackage,
} from '../../data/freelance'

interface QuoteModalProps {
  open: boolean
  pkg: ServicePackage | null
  onClose: () => void
}

function getDefaultSubject(pkg: ServicePackage | null, locale: 'tr' | 'en') {
  if (!pkg) {
    return locale === 'tr' ? 'Yeni Proje Teklif Talebi' : 'New Project Quote Request'
  }
  return locale === 'tr'
    ? `Proje Teklif Talebi: ${pkg.title.tr}`
    : `Project Quote Request: ${pkg.title.en}`
}

function getDefaultBody(pkg: ServicePackage | null, locale: 'tr' | 'en') {
  if (!pkg) {
    return locale === 'tr'
      ? 'Merhaba Muhammed,\n\nProjem için teklif ve plan almak istiyorum.\n\n• Proje özeti:\n• Hedef teslim tarihi:\n• Referans / doküman (varsa):\n'
      : "Hi Muhammed,\n\nI'd like to discuss a project and request a quote.\n\n• Project overview:\n• Target timeline:\n• Reference links / docs (optional):\n"
  }
  return locale === 'tr'
    ? `Merhaba Muhammed,\n\n"${pkg.title.tr}" (${pkg.startingPrice}) paketi için teklif ve plan almak istiyorum.\n\n• Proje özeti:\n• Hedef teslim tarihi:\n• Referans link / doküman (varsa):\n`
    : `Hi Muhammed,\n\nI'd like to request a scope & quote for "${pkg.title.en}" (${pkg.startingPrice}).\n\n• Project overview:\n• Target timeline:\n• Reference links / Figma / docs (optional):\n`
}

function QuoteModalBody({ pkg, onClose }: { pkg: ServicePackage | null; onClose: () => void }) {
  const { locale } = useLocale()
  const [subject, setSubject] = useState(() => getDefaultSubject(pkg, locale))
  const [body, setBody] = useState(() => getDefaultBody(pkg, locale))
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedAll, setCopiedAll] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const gmailUrl = buildGeneralGmailUrl(locale, subject, body)
  const linkedinUrl = 'https://www.linkedin.com/in/muhammed-besir-kesen'

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 1800)
  }

  const handleCopyTemplate = () => {
    navigator.clipboard?.writeText(`To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`)
    setCopiedAll(true)
    setTimeout(() => setCopiedAll(false), 1800)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={locale === 'tr' ? 'Hızlı E-posta Teklif Penceresi' : 'Quick Email Quote Composer'}
        className="w-full max-w-lg rounded-2xl border border-slate-300/80 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 shadow-2xl overflow-hidden"
      >
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
              {pkg
                ? `${pkg.title[locale]} · ${pkg.startingPrice}`
                : locale === 'tr'
                  ? 'Doğrudan E-posta'
                  : 'Direct Email'}
            </p>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              {locale === 'tr' ? 'Teklif & Proje Planı İste' : 'Request Scope & Quote'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            aria-label={locale === 'tr' ? 'Kapat' : 'Close'}
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5 text-sm">
            <div className="min-w-0">
              <span className="text-xs text-slate-500 dark:text-slate-400 mr-2">
                {locale === 'tr' ? 'Alıcı:' : 'To:'}
              </span>
              <span className="font-medium text-slate-800 dark:text-slate-100 break-all">
                {CONTACT_EMAIL}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-600 dark:hover:border-cyan-500 transition shrink-0 cursor-pointer"
            >
              {copiedEmail ? <Check size={13} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={13} />}
              {copiedEmail ? (locale === 'tr' ? 'Kopyalandı' : 'Copied') : locale === 'tr' ? 'Kopyala' : 'Copy'}
            </button>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              {locale === 'tr' ? 'Konu' : 'Subject'}
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600/35"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              {locale === 'tr' ? 'Kısa Proje Notu (İsteğe bağlı düzenleyebilirsin)' : 'Quick Brief (Optional — edit before sending)'}
            </label>
            <textarea
              rows={7}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white resize-y focus:outline-none focus:ring-2 focus:ring-teal-600/35"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-700 to-cyan-800 hover:from-teal-800 hover:to-cyan-900 dark:from-cyan-600 dark:to-teal-600 text-white text-sm font-medium shadow-md shadow-teal-900/15 transition"
            >
              {locale === 'tr' ? "Gmail'de Hazır Aç" : 'Open Draft in Gmail'}
              <ArrowUpRight size={15} />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-medium hover:border-teal-600 dark:hover:border-cyan-500 transition"
            >
              <LinkedInIcon size={15} />
              {locale === 'tr' ? "LinkedIn'den Yaz" : 'Message on LinkedIn'}
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {locale === 'tr' ? 'Genellikle 24 saat içinde dönüş yapıyorum.' : 'Typical response time: under 24 hours.'}
            </span>
            <button
              type="button"
              onClick={handleCopyTemplate}
              className="inline-flex items-center gap-1 font-medium text-teal-700 dark:text-cyan-400 hover:underline shrink-0 cursor-pointer"
            >
              {copiedAll ? <Check size={13} /> : <Copy size={13} />}
              {copiedAll
                ? locale === 'tr'
                  ? 'Taslak Kopyalandı'
                  : 'Draft Copied'
                : locale === 'tr'
                  ? 'Taslağı Kopyala'
                  : 'Copy Draft'}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function QuoteModal({ open, pkg, onClose }: QuoteModalProps) {
  const { locale } = useLocale()
  return (
    <AnimatePresence>
      {open && (
        <QuoteModalBody key={`${pkg?.id ?? 'general'}-${locale}`} pkg={pkg} onClose={onClose} />
      )}
    </AnimatePresence>
  )
}
