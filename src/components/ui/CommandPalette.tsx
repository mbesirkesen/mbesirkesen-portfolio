import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  FolderGit2,
  Home,
  Languages,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { projects } from '../../data/projects'
import { useLocale } from '../../i18n/LocaleContext'

type CommandItem = {
  id: string
  group: 'nav' | 'project' | 'action' | 'social'
  title: string
  subtitle?: string
  keywords: string
  icon: React.ReactNode
  run: () => void
}

export default function CommandPalette() {
  const { locale, toggleLocale } = useLocale()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const openModal = () => {
    setQuery('')
    setActiveIndex(0)
    setOpen(true)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => {
          if (!prev) {
            setQuery('')
            setActiveIndex(0)
          }
          return !prev
        })
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    const onCustomOpen = () => openModal()

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-command-palette', onCustomOpen)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-command-palette', onCustomOpen)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 40)
    return () => clearTimeout(t)
  }, [open])

  const items = useMemo<CommandItem[]>(() => {
    const go = (path: string) => {
      setOpen(false)
      navigate(path)
    }

    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'nav',
        title: locale === 'tr' ? 'Ana Sayfa' : 'Home',
        subtitle: '/',
        keywords: 'home ana sayfa hero',
        icon: <Home size={16} />,
        run: () => go('/'),
      },
      {
        id: 'nav-projects',
        group: 'nav',
        title: locale === 'tr' ? 'Tüm Projeler' : 'All Projects',
        subtitle: '/projects',
        keywords: 'projects projeler portfolio',
        icon: <FolderGit2 size={16} />,
        run: () => go('/projects'),
      },
      {
        id: 'nav-services',
        group: 'nav',
        title: locale === 'tr' ? 'Hizmetler & Paketler' : 'Services & Packages',
        subtitle: '/services',
        keywords: 'services hizmetler freelance pricing quote hire ai rag mvp website',
        icon: <Sparkles size={16} />,
        run: () => go('/services'),
      },
      {
        id: 'nav-projects-ai',
        group: 'nav',
        title: locale === 'tr' ? 'AI & RAG Projeleri' : 'AI & RAG Projects',
        subtitle: '/projects?category=ai',
        keywords: 'ai rag llm gemma langgraph chatbot',
        icon: <Sparkles size={16} />,
        run: () => go('/projects?category=ai'),
      },
      {
        id: 'nav-experience',
        group: 'nav',
        title: locale === 'tr' ? 'Deneyim Zaman Çizelgesi' : 'Experience Timeline',
        subtitle: '/experience',
        keywords: 'experience deneyim myh milli yetkinlik microsoft agesa evatro ddyo hsd',
        icon: <Briefcase size={16} />,
        run: () => go('/experience'),
      },
      {
        id: 'nav-awards',
        group: 'nav',
        title: locale === 'tr' ? 'Ödüller ve Sertifikalar' : 'Awards & Certificates',
        subtitle: '/awards',
        keywords: 'awards oduller hackathon teknofest certificates',
        icon: <Award size={16} />,
        run: () => go('/awards'),
      },
    ]

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      group: 'project',
      title: p.title[locale],
      subtitle: p.tech.slice(0, 4).join(' · '),
      keywords: `${p.title.tr} ${p.title.en} ${p.subtitle[locale]} ${p.tech.join(' ')}`,
      icon: <FolderGit2 size={16} className="text-cyan-500" />,
      run: () => go(`/projects/${p.slug}`),
    }))

    const isDark = document.documentElement.classList.contains('dark')
    const actionItems: CommandItem[] = [
      {
        id: 'action-copy-email',
        group: 'action',
        title: locale === 'tr' ? 'E-postayı Kopyala' : 'Copy Email Address',
        subtitle: 'kesenmuhammedbesir@gmail.com',
        keywords: 'email mail contact iletisim kopyala copy',
        icon: copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />,
        run: () => {
          navigator.clipboard?.writeText('kesenmuhammedbesir@gmail.com')
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
        },
      },
      {
        id: 'action-theme',
        group: 'action',
        title: locale === 'tr' ? 'Tema Değiştir (Açık / Koyu)' : 'Toggle Theme (Light / Dark)',
        subtitle: isDark
          ? locale === 'tr'
            ? 'Açık temaya geç'
            : 'Switch to light'
          : locale === 'tr'
            ? 'Koyu temaya geç'
            : 'Switch to dark',
        keywords: 'theme dark light tema koyu acik',
        icon: isDark ? <Sun size={16} /> : <Moon size={16} />,
        run: () => {
          const next = !document.documentElement.classList.contains('dark')
          document.documentElement.classList.toggle('dark', next)
          setOpen(false)
        },
      },
      {
        id: 'action-locale',
        group: 'action',
        title: locale === 'tr' ? 'Dili İngilizce Yap (EN)' : 'Switch Language to Turkish (TR)',
        subtitle: locale.toUpperCase(),
        keywords: 'language dil tr en turkish english',
        icon: <Languages size={16} />,
        run: () => {
          toggleLocale()
          setOpen(false)
        },
      },
    ]

    const socialItems: CommandItem[] = [
      {
        id: 'social-linkedin',
        group: 'social',
        title: 'LinkedIn',
        subtitle: 'linkedin.com/in/muhammed-besir-kesen',
        keywords: 'linkedin social profile',
        icon: <ArrowUpRight size={16} />,
        run: () => {
          window.open('https://linkedin.com/in/muhammed-besir-kesen', '_blank', 'noreferrer')
          setOpen(false)
        },
      },
      {
        id: 'social-github',
        group: 'social',
        title: 'GitHub',
        subtitle: 'github.com/mbesirkesen',
        keywords: 'github code repo',
        icon: <ArrowUpRight size={16} />,
        run: () => {
          window.open('https://github.com/mbesirkesen', '_blank', 'noreferrer')
          setOpen(false)
        },
      },
      {
        id: 'social-medium',
        group: 'social',
        title: 'Medium',
        subtitle: 'medium.com/@kesenmuhammedbesir',
        keywords: 'medium blog writing articles',
        icon: <ArrowUpRight size={16} />,
        run: () => {
          window.open('https://medium.com/@kesenmuhammedbesir', '_blank', 'noreferrer')
          setOpen(false)
        },
      },
    ]

    return [...navItems, ...projectItems, ...actionItems, ...socialItems]
  }, [locale, navigate, toggleLocale, copied])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false) ||
        item.keywords.toLowerCase().includes(q),
    )
  }, [items, query])

  const handleKeyNavigation = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault()
      filtered[activeIndex].run()
    }
  }

  const groupLabels: Record<CommandItem['group'], string> = {
    nav: locale === 'tr' ? 'Sayfalar' : 'Navigation',
    project: locale === 'tr' ? 'Projeler' : 'Projects',
    action: locale === 'tr' ? 'Hızlı İşlemler' : 'Quick Actions',
    social: locale === 'tr' ? 'Bağlantılar' : 'Links',
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyNavigation}
            role="dialog"
            aria-modal="true"
            aria-label={locale === 'tr' ? 'Hızlı gezinme menüsü' : 'Command palette'}
            className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <Search size={18} className="text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                placeholder={
                  locale === 'tr'
                    ? 'Proje, sayfa, teknoloji veya işlem ara...'
                    : 'Search projects, pages, stack, or actions...'
                }
                className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  {locale === 'tr' ? 'Eşleşen sonuç bulunamadı.' : 'No matching results.'}
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const prevGroup = idx > 0 ? filtered[idx - 1].group : null
                  const showHeader = item.group !== prevGroup
                  const active = idx === activeIndex
                  return (
                    <div key={item.id}>
                      {showHeader && (
                        <p className="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {groupLabels[item.group]}
                        </p>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition ${
                          active
                            ? 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-900 dark:text-cyan-100'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="shrink-0 text-slate-500 dark:text-slate-400">{item.icon}</span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{item.title}</p>
                            {item.subtitle && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.subtitle}</p>
                            )}
                          </div>
                        </div>
                        <span className="text-[11px] text-slate-400 shrink-0">↵</span>
                      </button>
                    </div>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400">
              <span>{locale === 'tr' ? 'Gezinmek için ↑↓ · Seçmek için Enter' : '↑↓ to navigate · Enter to select'}</span>
              <span>ESC</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
