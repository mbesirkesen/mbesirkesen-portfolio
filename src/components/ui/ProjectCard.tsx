import { motion } from 'motion/react'
import { ExternalLink, Smartphone } from 'lucide-react'
import { GitHubIcon } from './SocialIcons'
import { Link } from 'react-router-dom'
import type { Locale, Project } from '../../types/project'
import TiltCard from './TiltCard'

interface ProjectCardProps {
  project: Project
  locale: Locale
  index: number
  animateOnMount?: boolean
}

export default function ProjectCard({ project, locale, index, animateOnMount = false }: ProjectCardProps) {
  const demoHref = project.demoUrl ?? project.links.demo
  const sourceHref = project.sourceUrl ?? project.links.source
  const storeHref = project.links.store

  const motionProps = animateOnMount
    ? {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.28, delay: index * 0.04 },
      }
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.05, margin: '160px' },
        transition: { duration: 0.3, delay: index * 0.05 },
      }

  return (
    <TiltCard maxTilt={5} className="rounded-2xl h-full">
      <motion.article
        {...motionProps}
        className="group flex flex-col h-full rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/90 dark:bg-slate-900/75 overflow-hidden hover:shadow-xl hover:border-teal-500/70 dark:hover:border-cyan-700/80 transition duration-200"
      >
      <Link to={`/projects/${project.slug}`} className="relative block h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={project.image}
          alt={project.title[locale]}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-950/65 text-white backdrop-blur-sm">
            {project.year}
          </span>
          {project.featured && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-400/90 text-slate-950 backdrop-blur-sm">
              {locale === 'tr' ? 'Öne Çıkan' : 'Featured'}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-5 space-y-3">
        <div className="space-y-1">
          <Link to={`/projects/${project.slug}`} className="block">
            <h3 className="font-semibold text-lg text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-cyan-400 transition-colors">
              {project.title[locale]}
            </h3>
          </Link>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{project.subtitle[locale]}</p>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 flex-1">
          {project.description[locale]}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.slice(0, 3).map((item) => (
            <span
              key={item}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
            >
              {item}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[11px] px-1.5 py-0.5 text-slate-400 dark:text-slate-500">
              +{project.tech.length - 3}
            </span>
          )}
        </div>

        <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center text-sm font-medium text-teal-700 dark:text-cyan-400 hover:text-teal-800 dark:hover:text-cyan-300"
          >
            {locale === 'tr' ? 'Detayı İncele' : 'See Details'} →
          </Link>

          <div className="flex items-center gap-1.5">
            {demoHref && (
              <a
                href={demoHref}
                target="_blank"
                rel="noreferrer"
                title={locale === 'tr' ? 'Canlı Demo' : 'Live Demo'}
                aria-label={`${project.title[locale]} Live Demo`}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition"
              >
                <ExternalLink size={14} />
              </a>
            )}
            {storeHref && (
              <a
                href={storeHref}
                target="_blank"
                rel="noreferrer"
                title="Google Play"
                aria-label={`${project.title[locale]} Google Play`}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition"
              >
                <Smartphone size={14} />
              </a>
            )}
            {sourceHref && (
              <a
                href={sourceHref}
                target="_blank"
                rel="noreferrer"
                title="GitHub"
                aria-label={`${project.title[locale]} Source Code`}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition"
              >
                <GitHubIcon size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
      </motion.article>
    </TiltCard>
  )
}
