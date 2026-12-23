import { useEffect, useState } from 'react'
import { Moon, Search, Sun } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import { openCommandPalette } from '../../utils/commandPalette'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState<boolean>(() => document.documentElement.classList.contains('dark'))
  const { locale, toggleLocale } = useLocale()

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'))
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])
  const navLinks = [
    { to: '/', label: locale === 'tr' ? 'Ana Sayfa' : 'Home' },
    { to: '/projects', label: locale === 'tr' ? 'Projeler' : 'Projects' },
    { to: '/services', label: locale === 'tr' ? 'Hizmetler' : 'Services' },
    { to: '/experience', label: locale === 'tr' ? 'Deneyim' : 'Experience' },
    { to: '/awards', label: locale === 'tr' ? 'Ödüller' : 'Awards' },
  ]

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-100/80 dark:bg-slate-950/75 border-b border-slate-300/60 dark:border-slate-800/80">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
          Muhammed <span className="text-teal-700 dark:text-cyan-400">Beşir Kesen</span>
        </Link>

        <div className="hidden md:flex items-center gap-1.5 lg:gap-2.5">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-2.5 lg:px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  isActive
                    ? 'bg-teal-700/12 text-teal-800 dark:bg-cyan-900/50 dark:text-cyan-200'
                    : 'text-slate-700 dark:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={openCommandPalette}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 lg:py-1.5 rounded-lg border border-slate-300/80 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 text-xs text-slate-600 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition shrink-0"
            aria-label={locale === 'tr' ? 'Hızlı arama' : 'Quick search'}
          >
            <Search size={14} />
            <kbd className="hidden lg:inline font-mono text-[10px] px-1 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              Ctrl K
            </kbd>
          </button>
          <button
            type="button"
            onClick={toggleLocale}
            className="px-2.5 py-2 rounded-lg border border-slate-300/80 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 text-xs font-medium text-slate-700 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition"
          >
            {locale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-slate-300/80 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition"
            aria-label={locale === 'tr' ? 'Tema değiştir' : 'Toggle theme'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        <div className="md:hidden flex items-center gap-1.5">
          <button
            type="button"
            onClick={openCommandPalette}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-100"
            aria-label={locale === 'tr' ? 'Hızlı arama' : 'Quick search'}
          >
            <Search size={16} />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="p-2"
            aria-label={locale === 'tr' ? 'Menü' : 'Menu'}
            aria-expanded={menuOpen}
          >
            <span className="block w-6 h-0.5 bg-slate-600 dark:bg-slate-300 mb-1" />
            <span className="block w-6 h-0.5 bg-slate-600 dark:bg-slate-300 mb-1" />
            <span className="block w-6 h-0.5 bg-slate-600 dark:bg-slate-300" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 pb-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-slate-800 dark:text-slate-100"
            >
              {link.label}
            </NavLink>
          ))}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                openCommandPalette()
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm"
            >
              <Search size={15} />
              {locale === 'tr' ? 'Ara' : 'Search'}
            </button>
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm"
            >
              {locale === 'tr' ? 'Dil' : 'Lang'}: {locale.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {locale === 'tr' ? 'Tema' : 'Theme'}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

