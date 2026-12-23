import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, Cpu, Layers, Mail, Sparkles } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons'
import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import { projects } from '../../data/projects'
import type { Category } from '../../types/project'
import NeuralSphereCanvas from '../ui/NeuralSphereCanvas'
import TiltCard from '../ui/TiltCard'

function countByCategory(cat: Category) {
  return projects.filter((p) => p.category === cat || p.categories?.includes(cat)).length
}

export default function Hero() {
  const { locale } = useLocale()

  const expertiseTracks: Array<{
    category: Category
    icon: React.ReactNode
    title: { tr: string; en: string }
    stack: string
    accent: string
  }> = [
    {
      category: 'ai',
      icon: <BrainCircuit size={16} className="text-cyan-600 dark:text-cyan-400" />,
      title: { tr: 'AI & Backend', en: 'AI & Backend' },
      stack: 'RAG, LangGraph, FastAPI, Local LLMs',
      accent: 'group-hover:border-cyan-400/70 dark:group-hover:border-cyan-500/60',
    },
    {
      category: 'fullstack',
      icon: <Layers size={16} className="text-emerald-600 dark:text-emerald-400" />,
      title: { tr: 'Full-Stack & Mobil', en: 'Full-Stack & Mobile' },
      stack: 'React Native, Next.js, TypeScript, Prisma',
      accent: 'group-hover:border-emerald-400/70 dark:group-hover:border-emerald-500/60',
    },
    {
      category: 'iot',
      icon: <Cpu size={16} className="text-sky-600 dark:text-sky-400" />,
      title: { tr: 'IoT & Gömülü Sistemler', en: 'IoT & Embedded' },
      stack: 'ESP-NOW, MQTT, Embedded C++, Arduino',
      accent: 'group-hover:border-sky-400/70 dark:group-hover:border-sky-500/60',
    },
  ]

  return (
    <section
      id="hero"
      className="relative min-h-[76vh] md:min-h-[82vh] flex items-center px-4 pt-6 pb-12 md:pb-16 overflow-hidden"
    >
      <NeuralSphereCanvas />
      <motion.div
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-teal-700/10 dark:bg-teal-500/15 blur-3xl pointer-events-none"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'mirror' }}
      />
      <motion.div
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-slate-500/10 dark:bg-cyan-500/15 blur-3xl pointer-events-none"
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, repeatType: 'mirror' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid md:grid-cols-[auto_1fr] lg:grid-cols-[0.78fr_1.32fr_0.95fr] gap-6 md:gap-8 lg:gap-9 items-center">
        <motion.figure
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="order-1 mx-auto md:mx-0"
        >
          <TiltCard maxTilt={7} className="w-fit rounded-[1.75rem]">
            <div className="relative w-fit p-1.5 rounded-[1.75rem] bg-gradient-to-br from-teal-700/80 via-emerald-700/60 to-cyan-800/75 dark:from-cyan-400/70 dark:via-emerald-400/55 dark:to-sky-500/70 shadow-2xl shadow-slate-900/15">
              <div className="relative w-48 h-60 sm:w-52 sm:h-68 md:w-52 md:h-68 lg:w-56 lg:h-72 rounded-3xl overflow-hidden bg-slate-900">
                <img src="/profil.jpg" alt="Muhammed Beşir Kesen" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3 left-2.5 right-2.5 sm:left-3 sm:right-3 rounded-xl border border-white/25 bg-slate-950/55 backdrop-blur-md px-2.5 py-1.5 text-[10px] sm:text-[11px] text-white flex items-center justify-between">
                  <span className="font-medium truncate">Microsoft · AgeSA Intern</span>
                  <Sparkles size={12} className="text-cyan-300 shrink-0" />
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.figure>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="order-2 lg:order-2 space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-700/25 dark:border-emerald-700/70 bg-teal-700/10 dark:bg-emerald-950/50 px-3 py-1 text-xs font-medium text-teal-900 dark:text-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
              </span>
              {locale === 'tr' ? 'Freelance Projelere Açık · Evatro Stajyer' : 'Available for Freelance · Evatro Intern'}
            </span>
            <span className="inline-flex rounded-full border border-slate-300/80 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/50 px-3 py-1 text-xs text-slate-600 dark:text-slate-300">
              {locale === 'tr' ? 'Fırat Üni. Yazılım Müh. (2027)' : 'Software Eng. @ Fırat Univ. (2027)'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl xl:text-[2.7rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
            Muhammed Beşir{' '}
            <span className="bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-cyan-400 dark:to-emerald-400 bg-clip-text text-transparent">
              Kesen
            </span>
          </h1>

          <p className="text-base md:text-[17px] text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
            {locale === 'tr'
              ? 'Prodüksiyon seviyesinde Agentic AI, RAG sistemleri ve modern full-stack web/mobil ürünler geliştiren yazılım mühendisi — Microsoft & AgeSA stajları, Evatro deneyimi, Parkçeyiz canlı ürünü ve hackathon birincilikleriyle.'
              : 'AI & Full-Stack Software Engineer building production Agentic AI, RAG pipelines, and modern web & mobile products — backed by Microsoft & AgeSA internships, Evatro full-stack work, Parkçeyiz in production, and hackathon wins.'}
          </p>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-700 to-cyan-800 hover:from-teal-800 hover:to-cyan-900 dark:from-cyan-600 dark:to-teal-600 dark:hover:from-cyan-500 dark:hover:to-teal-500 text-white font-medium shadow-lg shadow-teal-900/15 transition text-sm"
            >
              {locale === 'tr' ? 'Projeleri Keşfet' : 'Explore Projects'} <ArrowRight size={16} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300/90 dark:border-slate-600 bg-slate-50/85 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800 transition text-sm font-medium"
            >
              {locale === 'tr' ? 'Hizmetler & Teklif Al' : 'Services & Hire Me'} <Mail size={16} />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href="https://linkedin.com/in/muhammed-besir-kesen"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300/80 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/40 text-slate-700 dark:text-slate-100 text-xs font-medium hover:border-teal-600 dark:hover:border-cyan-500 transition"
            >
              <LinkedInIcon size={14} /> LinkedIn
            </a>
            <a
              href="https://github.com/mbesirkesen"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300/80 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/40 text-slate-700 dark:text-slate-100 text-xs font-medium hover:border-teal-600 dark:hover:border-cyan-500 transition"
            >
              <GitHubIcon size={14} /> GitHub
            </a>
            <a
              href="https://medium.com/@kesenmuhammedbesir"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300/80 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/40 text-slate-700 dark:text-slate-100 text-xs font-medium hover:border-teal-600 dark:hover:border-cyan-500 transition"
            >
              <BookOpen size={14} /> Medium
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="order-3 md:col-span-2 lg:col-span-1"
        >
          <TiltCard
            maxTilt={6}
            className="rounded-2xl border border-slate-300/75 dark:border-slate-700/80 bg-slate-50/85 dark:bg-slate-900/75 p-5 backdrop-blur-md shadow-xl shadow-slate-900/5 space-y-4"
          >
            <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {locale === 'tr' ? 'Uzmanlık Alanları' : 'Core Expertise'}
            </p>
            <span className="text-[11px] text-teal-700 dark:text-cyan-300 font-medium">
              {locale === 'tr' ? 'Filtrele →' : 'Filter →'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-2.5">
            {expertiseTracks.map((track) => {
              const count = countByCategory(track.category)
              return (
                <Link
                  key={track.category}
                  to={`/projects?category=${track.category}`}
                  className={`group block p-3 rounded-xl border border-slate-200/90 dark:border-slate-700/70 bg-slate-100/75 dark:bg-slate-800/60 transition hover:-translate-y-0.5 hover:shadow-md ${track.accent}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100 min-w-0">
                      {track.icon}
                      <span className="truncate">{track.title[locale]}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 group-hover:text-teal-700 dark:group-hover:text-cyan-300 whitespace-nowrap shrink-0">
                      {count} {locale === 'tr' ? 'proje' : count === 1 ? 'project' : 'projects'}
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{track.stack}</p>
                </Link>
              )
            })}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-center">
            <div className="rounded-lg bg-slate-200/55 dark:bg-slate-800/60 py-2 px-1">
              <p className="text-base font-bold text-slate-900 dark:text-white">4x</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {locale === 'tr' ? '1.lik' : '1st Place'}
              </p>
            </div>
            <div className="rounded-lg bg-slate-200/55 dark:bg-slate-800/60 py-2 px-1">
              <p className="text-base font-bold text-slate-900 dark:text-white">2</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {locale === 'tr' ? 'Canlı Ürün' : 'Live Apps'}
              </p>
            </div>
            <div className="rounded-lg bg-slate-200/55 dark:bg-slate-800/60 py-2 px-1">
              <p className="text-base font-bold text-slate-900 dark:text-white">{projects.length}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {locale === 'tr' ? 'Proje' : 'Projects'}
              </p>
            </div>
          </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}
