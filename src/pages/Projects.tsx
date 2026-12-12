import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { projects as allProjects } from '../data/projects'
import { applyFilters } from '../utils/projectHelpers'
import type { Category, SortField, SortOrder } from '../types/project'
import { useLocale } from '../i18n/LocaleContext'
import { usePageMeta } from '../hooks/usePageMeta'
import ProjectCard from '../components/ui/ProjectCard'

const categories: Array<Category | 'all'> = ['all', 'mobile', 'backend', 'iot', 'ai', 'fullstack']

const categoryLabels: Record<Category | 'all', { tr: string; en: string }> = {
  all: { tr: 'Tümü', en: 'All' },
  mobile: { tr: 'Mobil', en: 'Mobile' },
  backend: { tr: 'Backend', en: 'Backend' },
  iot: { tr: 'IoT', en: 'IoT' },
  ai: { tr: 'YZ / AI', en: 'AI' },
  fullstack: { tr: 'Full-Stack', en: 'Full-Stack' },
}

function parseCategoryParam(raw: string | null): Category | 'all' {
  if (raw && categories.includes(raw as Category | 'all')) {
    return raw as Category | 'all'
  }
  return 'all'
}

export default function Projects() {
  const { locale } = useLocale()
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category | 'all'>(() =>
    parseCategoryParam(searchParams.get('category')),
  )
  const [sortField, setSortField] = useState<SortField>('year')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

  useEffect(() => {
    setCategory(parseCategoryParam(searchParams.get('category')))
  }, [searchParams])

  const handleCategoryChange = (next: Category | 'all') => {
    setCategory(next)
    const params = new URLSearchParams(searchParams)
    if (next === 'all') {
      params.delete('category')
    } else {
      params.set('category', next)
    }
    setSearchParams(params, { replace: true })
  }

  usePageMeta({
    title: locale === 'tr' ? 'Projeler | Muhammed Beşir Kesen' : 'Projects | Muhammed Beşir Kesen',
    description:
      locale === 'tr'
        ? 'Parkçeyiz, Verifiable Local RAG, CineBot, ProvaMüşteri, DreaMind, Kuruşla ve diğer AI / full-stack projeler.'
        : 'Parkçeyiz, Verifiable Local RAG, CineBot, ProvaMüşteri, DreaMind, Kuruşla, and other AI / full-stack projects.',
  })

  const filtered = useMemo(
    () => applyFilters(allProjects, search, category, sortField, sortOrder, locale),
    [search, category, sortField, sortOrder, locale],
  )

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-3xl font-bold">{locale === 'tr' ? 'Tüm Projeler' : 'All Projects'}</h1>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {filtered.length} {locale === 'tr' ? 'proje listeleniyor' : 'projects shown'}
        </span>
      </div>

      <div className="space-y-4 p-4 rounded-2xl border border-slate-300/75 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-900/75 backdrop-blur-sm">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={locale === 'tr' ? 'Proje veya teknoloji ara...' : 'Search projects or tech...'}
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600/35"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => handleCategoryChange(c)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
                  category === c
                    ? 'bg-teal-700 dark:bg-cyan-600 text-white shadow-sm'
                    : 'bg-slate-200/75 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300/70 dark:hover:bg-slate-700/80'
                }`}
              >
                {categoryLabels[c][locale]}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <select
              value={sortField}
              onChange={(e) => setSortField(e.target.value as SortField)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-sm bg-white dark:bg-slate-800"
            >
              <option value="year">{locale === 'tr' ? 'Yıl' : 'Year'}</option>
              <option value="title">{locale === 'tr' ? 'Başlık' : 'Title'}</option>
            </select>
            <button
              type="button"
              onClick={() => setSortOrder((s) => (s === 'asc' ? 'desc' : 'asc'))}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {sortOrder === 'asc'
                ? locale === 'tr'
                  ? '↑ Artan'
                  : '↑ Asc'
                : locale === 'tr'
                  ? '↓ Azalan'
                  : '↓ Desc'}
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 p-10 text-center space-y-2">
          <p className="text-slate-600 dark:text-slate-300">
            {locale === 'tr' ? 'Bu filtreyle eşleşen proje bulunamadı.' : 'No projects matched this filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('')
              handleCategoryChange('all')
            }}
            className="text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            {locale === 'tr' ? 'Filtreleri sıfırla' : 'Reset filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} locale={locale} index={i} animateOnMount />
          ))}
        </div>
      )}
    </section>
  )
}
