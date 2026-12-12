import { motion } from 'motion/react'
import { BrainCircuit, Cpu, Database, Layout } from 'lucide-react'
import { useLocale } from '../../i18n/LocaleContext'
import { skillGroups } from '../../data/skills'
import TiltCard from '../ui/TiltCard'

const groupIcons = [
  <BrainCircuit key="ai" size={18} className="text-teal-700 dark:text-cyan-400" />,
  <Layout key="fe" size={18} className="text-emerald-700 dark:text-emerald-400" />,
  <Database key="db" size={18} className="text-sky-700 dark:text-sky-400" />,
  <Cpu key="iot" size={18} className="text-amber-700 dark:text-amber-400" />,
]

export default function Skills() {
  const { locale } = useLocale()
  return (
    <section className="py-14 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {locale === 'tr' ? 'Teknik Yetenekler' : 'Technical Skills'}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillGroups.map((group, idx) => (
            <TiltCard key={group.title.en} maxTilt={4} className="rounded-2xl h-full">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: '160px' }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="h-full rounded-2xl border border-slate-300/75 dark:border-slate-700/80 p-5 bg-slate-50/85 dark:bg-slate-900/70 hover:border-teal-500/70 dark:hover:border-cyan-700/80 hover:shadow-md transition"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="p-2 rounded-lg bg-slate-200/75 dark:bg-slate-800">{groupIcons[idx] ?? groupIcons[0]}</span>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{group.title[locale]}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item, itemIdx) => (
                    <span
                      key={item}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        itemIdx < 3
                          ? 'bg-teal-700/10 dark:bg-cyan-950/60 text-teal-900 dark:text-cyan-200 border border-teal-700/20 dark:border-cyan-800/60'
                          : 'bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
