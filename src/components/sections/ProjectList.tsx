import { Link } from 'react-router-dom'
import { projects } from '../../data/projects'
import { useLocale } from '../../i18n/LocaleContext'
import ProjectCard from '../ui/ProjectCard'

export default function ProjectList() {
  const { locale } = useLocale()
  const featured = projects.filter((p) => p.featured).slice(0, 6)
  return (
    <section id="projects" className="py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              {locale === 'tr' ? 'Öne Çıkan Projeler' : 'Featured Projects'}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              {locale === 'tr'
                ? 'Seçilmiş ürün, AI ve IoT çalışmaları — tüm liste için projeler sayfasına geç.'
                : 'Selected product, AI, and IoT work — open the projects page for the full list.'}
            </p>
          </div>
          <Link to="/projects" className="text-teal-700 dark:text-cyan-400 hover:text-teal-800 font-medium text-sm hover:underline">
            {locale === 'tr' ? 'Tüm projeleri görüntüle' : 'View all projects'} →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, idx) => (
            <ProjectCard key={project.id} project={project} locale={locale} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
