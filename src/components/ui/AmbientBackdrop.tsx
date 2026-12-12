import { motion } from 'motion/react'
import {
  Award,
  Binary,
  BookOpen,
  Bot,
  Boxes,
  Braces,
  BrainCircuit,
  Briefcase,
  CircuitBoard,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  FolderGit2,
  Gauge,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Mail,
  Network,
  Radar,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Webhook,
  Workflow,
  Zap,
} from 'lucide-react'

interface BackdropNode {
  id: string
  className: string
  duration: number
  delay: number
  yOffset: number
  rotate: number
  content: React.ReactNode
}

const backdropNodes: BackdropNode[] = [
  // Band 1: Hero (0% - 17%)
  {
    id: 'code-hero-l',
    className: 'top-[2%] left-[3%] lg:left-[4%] opacity-65 sm:opacity-100',
    duration: 14,
    delay: 0,
    yOffset: 8,
    rotate: -8,
    content: <Code2 size={22} strokeWidth={1.35} />,
  },
  {
    id: 'terminal-hero-r',
    className: 'top-[2.5%] right-[3%] lg:right-[4.5%] opacity-65 sm:opacity-100',
    duration: 16,
    delay: 0.4,
    yOffset: 10,
    rotate: 7,
    content: <Terminal size={21} strokeWidth={1.35} />,
  },
  {
    id: 'circuit-hero-l2',
    className: 'top-[5.5%] left-[7%] hidden xl:flex',
    duration: 17,
    delay: 0.9,
    yOffset: 9,
    rotate: 6,
    content: <CircuitBoard size={21} strokeWidth={1.3} />,
  },
  {
    id: 'bot-hero-r2',
    className: 'top-[6%] right-[7.5%] hidden xl:flex',
    duration: 15,
    delay: 0.5,
    yOffset: -8,
    rotate: -7,
    content: <Bot size={21} strokeWidth={1.3} />,
  },
  {
    id: 'workflow-hero-tl',
    className: 'top-[8.5%] left-[15%] hidden 2xl:flex',
    duration: 15,
    delay: 1.1,
    yOffset: -7,
    rotate: -5,
    content: <Workflow size={20} strokeWidth={1.3} />,
  },
  {
    id: 'sparkles-hero-tr',
    className: 'top-[9%] right-[15%] hidden 2xl:flex',
    duration: 15,
    delay: 0.8,
    yOffset: 8,
    rotate: 8,
    content: <Sparkles size={20} strokeWidth={1.3} />,
  },
  {
    id: 'rag-hero-l',
    className: 'top-[11.5%] left-[2.5%] lg:left-[3.5%] hidden md:flex',
    duration: 15,
    delay: 0.6,
    yOffset: 9,
    rotate: -3,
    content: (
      <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full border border-current">
        RAG · LLM
      </span>
    ),
  },
  {
    id: 'agentic-hero-r',
    className: 'top-[12.5%] right-[2.5%] lg:right-[3.5%] hidden md:flex',
    duration: 14,
    delay: 0.9,
    yOffset: -9,
    rotate: 4,
    content: (
      <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full border border-current">
        {'{ agentic }'}
      </span>
    ),
  },
  {
    id: 'binary-hero-l3',
    className: 'top-[15%] left-[8.5%] hidden xl:flex',
    duration: 18,
    delay: 1.3,
    yOffset: -7,
    rotate: 4,
    content: <Binary size={20} strokeWidth={1.3} />,
  },
  {
    id: 'radar-hero-r3',
    className: 'top-[15.5%] right-[8.5%] hidden xl:flex',
    duration: 19,
    delay: 0.7,
    yOffset: 8,
    rotate: -6,
    content: <Radar size={20} strokeWidth={1.3} />,
  },

  // Band 2: About & Technical Skills (18% - 37%)
  {
    id: 'brain-about-l',
    className: 'top-[19.5%] left-[3%] lg:left-[4.5%] hidden sm:flex',
    duration: 17,
    delay: 0.5,
    yOffset: 10,
    rotate: -6,
    content: <BrainCircuit size={23} strokeWidth={1.35} />,
  },
  {
    id: 'braces-about-r',
    className: 'top-[21%] right-[3%] lg:right-[4.5%] hidden sm:flex',
    duration: 16,
    delay: 1.3,
    yOffset: -10,
    rotate: 8,
    content: <Braces size={22} strokeWidth={1.35} />,
  },
  {
    id: 'json-about-l2',
    className: 'top-[24%] left-[7%] hidden xl:flex',
    duration: 15,
    delay: 0.9,
    yOffset: -7,
    rotate: 3,
    content: (
      <span className="font-mono text-[11px] tracking-widest px-2 py-0.5 rounded-md border border-current">
        JSON · API
      </span>
    ),
  },
  {
    id: 'shield-about-r2',
    className: 'top-[25%] right-[7.5%] hidden xl:flex',
    duration: 18,
    delay: 0.4,
    yOffset: 8,
    rotate: -5,
    content: <ShieldCheck size={20} strokeWidth={1.3} />,
  },
  {
    id: 'layers-skills-l',
    className: 'top-[28%] left-[2.5%] lg:left-[4%] hidden sm:flex',
    duration: 18,
    delay: 0.7,
    yOffset: -8,
    rotate: 5,
    content: <Layers size={22} strokeWidth={1.35} />,
  },
  {
    id: 'db-skills-r',
    className: 'top-[29.5%] right-[2.5%] lg:right-[4.5%] hidden sm:flex',
    duration: 15,
    delay: 1.6,
    yOffset: 9,
    rotate: -7,
    content: <Database size={21} strokeWidth={1.35} />,
  },
  {
    id: 'boxes-skills-l2',
    className: 'top-[32.5%] left-[8%] hidden xl:flex',
    duration: 16,
    delay: 1.2,
    yOffset: 8,
    rotate: 6,
    content: <Boxes size={20} strokeWidth={1.3} />,
  },
  {
    id: 'sql-skills-r2',
    className: 'top-[33.5%] right-[7.5%] hidden xl:flex',
    duration: 17,
    delay: 0.8,
    yOffset: -8,
    rotate: -4,
    content: <span className="font-mono text-xs font-semibold tracking-wider">SELECT *</span>,
  },
  {
    id: 'cpu-skills-l',
    className: 'top-[36%] left-[3.5%] lg:left-[5%] hidden lg:flex',
    duration: 19,
    delay: 1.1,
    yOffset: 8,
    rotate: -9,
    content: <Cpu size={22} strokeWidth={1.35} />,
  },
  {
    id: 'lambda-skills-r',
    className: 'top-[36.5%] right-[3.5%] lg:right-[5%] hidden lg:flex',
    duration: 18,
    delay: 0.4,
    yOffset: -9,
    rotate: 5,
    content: <span className="font-mono text-base font-semibold">λ(x)</span>,
  },

  // Band 3: Experience Timeline & Awards (40% - 60%)
  {
    id: 'briefcase-exp-l',
    className: 'top-[41%] left-[3%] lg:left-[4.5%] hidden sm:flex',
    duration: 16,
    delay: 0.3,
    yOffset: 10,
    rotate: -5,
    content: <Briefcase size={22} strokeWidth={1.35} />,
  },
  {
    id: 'server-exp-r',
    className: 'top-[42.5%] right-[7.5%] hidden xl:flex',
    duration: 17,
    delay: 0.7,
    yOffset: 8,
    rotate: -6,
    content: <Server size={20} strokeWidth={1.3} />,
  },
  {
    id: 'git-exp-r',
    className: 'top-[45.5%] right-[3%] lg:right-[4.5%] hidden sm:flex',
    duration: 17,
    delay: 1.4,
    yOffset: -10,
    rotate: 9,
    content: <GitBranch size={22} strokeWidth={1.35} />,
  },
  {
    id: 'webhook-exp-l2',
    className: 'top-[47.5%] left-[8%] hidden xl:flex',
    duration: 18,
    delay: 1.1,
    yOffset: -8,
    rotate: 7,
    content: <Webhook size={20} strokeWidth={1.3} />,
  },
  {
    id: 'cicd-exp-l',
    className: 'top-[50.5%] left-[2.5%] lg:left-[4%] hidden md:flex',
    duration: 15,
    delay: 0.8,
    yOffset: -8,
    rotate: -3,
    content: (
      <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full border border-current">
        CI / CD
      </span>
    ),
  },
  {
    id: 'gauge-awards-r2',
    className: 'top-[52%] right-[8%] hidden xl:flex',
    duration: 16,
    delay: 0.5,
    yOffset: 7,
    rotate: -4,
    content: <Gauge size={20} strokeWidth={1.3} />,
  },
  {
    id: 'trophy-awards-r',
    className: 'top-[54.5%] right-[3%] lg:right-[4.5%] hidden sm:flex',
    duration: 16,
    delay: 1.0,
    yOffset: 9,
    rotate: 6,
    content: <Trophy size={22} strokeWidth={1.35} />,
  },
  {
    id: 'award-awards-l',
    className: 'top-[58%] left-[3.5%] lg:left-[5%] hidden sm:flex',
    duration: 18,
    delay: 1.8,
    yOffset: -9,
    rotate: -7,
    content: <Award size={22} strokeWidth={1.35} />,
  },
  {
    id: 'zap-awards-r3',
    className: 'top-[60%] right-[7%] hidden xl:flex',
    duration: 15,
    delay: 1.3,
    yOffset: -7,
    rotate: 8,
    content: <Zap size={20} strokeWidth={1.3} />,
  },

  // Band 4: Featured Projects & Writing (63% - 84%)
  {
    id: 'folder-proj-r',
    className: 'top-[64%] right-[3%] lg:right-[4.5%] hidden sm:flex',
    duration: 17,
    delay: 0.6,
    yOffset: 10,
    rotate: -6,
    content: <FolderGit2 size={22} strokeWidth={1.35} />,
  },
  {
    id: 'cloud-proj-l2',
    className: 'top-[65.5%] left-[7.5%] hidden xl:flex',
    duration: 18,
    delay: 0.9,
    yOffset: 8,
    rotate: 5,
    content: <Cloud size={21} strokeWidth={1.3} />,
  },
  {
    id: 'filecode-proj-l',
    className: 'top-[68.5%] left-[3%] lg:left-[4.5%] hidden sm:flex',
    duration: 15,
    delay: 1.2,
    yOffset: -9,
    rotate: 7,
    content: <FileCode2 size={22} strokeWidth={1.35} />,
  },
  {
    id: 'hex-proj-r2',
    className: 'top-[70%] right-[8%] hidden xl:flex',
    duration: 16,
    delay: 1.5,
    yOffset: -8,
    rotate: -4,
    content: <span className="font-mono text-xs font-semibold">0x4F · AI</span>,
  },
  {
    id: 'api-proj-r',
    className: 'top-[73.5%] right-[2.5%] lg:right-[4%] hidden md:flex',
    duration: 16,
    delay: 0.5,
    yOffset: 8,
    rotate: 4,
    content: (
      <span className="font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full border border-current">
        FastAPI · TS
      </span>
    ),
  },
  {
    id: 'key-proj-l3',
    className: 'top-[75%] left-[7.5%] hidden xl:flex',
    duration: 17,
    delay: 0.4,
    yOffset: 7,
    rotate: -8,
    content: <KeyRound size={20} strokeWidth={1.3} />,
  },
  {
    id: 'book-writing-l',
    className: 'top-[78.5%] left-[3%] lg:left-[4.5%] hidden sm:flex',
    duration: 18,
    delay: 1.5,
    yOffset: 10,
    rotate: -5,
    content: <BookOpen size={22} strokeWidth={1.35} />,
  },
  {
    id: 'network-writing-r',
    className: 'top-[81.5%] right-[3.5%] lg:right-[5%] hidden sm:flex',
    duration: 17,
    delay: 0.9,
    yOffset: -10,
    rotate: 8,
    content: <Network size={22} strokeWidth={1.35} />,
  },
  {
    id: 'py-writing-l2',
    className: 'top-[83.5%] left-[8%] hidden xl:flex',
    duration: 15,
    delay: 0.7,
    yOffset: -7,
    rotate: 3,
    content: (
      <span className="font-mono text-[11px] tracking-widest px-2 py-0.5 rounded-full border border-current">
        Python · RAG
      </span>
    ),
  },

  // Band 5: Contact & Footer (86% - 97%)
  {
    id: 'mail-contact-l',
    className: 'top-[88%] left-[3%] lg:left-[4.5%] hidden sm:flex',
    duration: 15,
    delay: 0.4,
    yOffset: 8,
    rotate: -6,
    content: <Mail size={21} strokeWidth={1.35} />,
  },
  {
    id: 'globe-contact-r',
    className: 'top-[89.5%] right-[3%] lg:right-[4.5%] hidden sm:flex',
    duration: 18,
    delay: 1.1,
    yOffset: -8,
    rotate: 7,
    content: <Globe size={21} strokeWidth={1.35} />,
  },
  {
    id: 'eof-contact-r2',
    className: 'top-[93%] right-[7.5%] hidden xl:flex',
    duration: 16,
    delay: 0.6,
    yOffset: 7,
    rotate: -3,
    content: <span className="font-mono text-[11px] tracking-wider">{'<EOF />'}</span>,
  },
  {
    id: 'compass-footer-l',
    className: 'top-[94.5%] left-[4%] lg:left-[5.5%] hidden lg:flex',
    duration: 16,
    delay: 1.7,
    yOffset: 7,
    rotate: 5,
    content: <Compass size={20} strokeWidth={1.35} />,
  },
]

export default function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
      {/* Top architectural corner circuit traces */}
      <svg
        className="absolute top-12 left-0 w-36 h-36 sm:w-56 sm:h-56 lg:w-72 lg:h-72 text-teal-900/[0.08] dark:text-cyan-300/[0.09]"
        viewBox="0 0 280 280"
        fill="none"
      >
        <path d="M0 72 H76 L112 108 H196" stroke="currentColor" strokeWidth="1.2" />
        <path d="M0 144 H48 L88 184 H156" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="196" cy="108" r="3.5" fill="currentColor" />
        <circle cx="156" cy="184" r="3" fill="currentColor" />
        <circle cx="76" cy="72" r="2.5" fill="currentColor" />
      </svg>

      <svg
        className="absolute top-12 right-0 w-36 h-36 sm:w-56 sm:h-56 lg:w-72 lg:h-72 text-slate-700/[0.08] dark:text-emerald-300/[0.09]"
        viewBox="0 0 280 280"
        fill="none"
      >
        <path d="M280 84 H202 L166 120 H88" stroke="currentColor" strokeWidth="1.2" />
        <path d="M280 156 H226 L186 196 H124" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="88" cy="120" r="3.5" fill="currentColor" />
        <circle cx="124" cy="196" r="3" fill="currentColor" />
        <circle cx="202" cy="84" r="2.5" fill="currentColor" />
      </svg>

      {/* Mid-page subtle circuit trace accents */}
      <svg
        className="hidden md:block absolute top-[27%] right-0 w-44 h-44 text-teal-900/[0.06] dark:text-cyan-300/[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M200 68 H142 L106 104 H52" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="52" cy="104" r="3" fill="currentColor" />
      </svg>

      <svg
        className="hidden md:block absolute top-[48%] left-0 w-48 h-48 text-teal-900/[0.06] dark:text-cyan-300/[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M0 60 H54 L88 94 H140" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="140" cy="94" r="3" fill="currentColor" />
      </svg>

      <svg
        className="hidden md:block absolute top-[72%] right-0 w-48 h-48 text-slate-700/[0.06] dark:text-emerald-300/[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M200 80 H136 L102 114 H48" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="48" cy="114" r="3" fill="currentColor" />
      </svg>

      <svg
        className="hidden md:block absolute top-[89%] left-0 w-44 h-44 text-slate-700/[0.06] dark:text-emerald-300/[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M0 90 H64 L96 122 H144" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 5" />
        <circle cx="144" cy="122" r="3" fill="currentColor" />
      </svg>

      {/* Subtle faint concentric arcs in Hero upper margin */}
      <div className="absolute -top-28 sm:-top-36 lg:-top-44 left-1/2 -translate-x-1/2 w-[340px] h-[340px] sm:w-[580px] sm:h-[580px] lg:w-[820px] lg:h-[820px] rounded-full border border-teal-800/[0.06] dark:border-cyan-400/[0.06]" />
      <div className="absolute -top-20 sm:-top-24 lg:-top-28 left-1/2 -translate-x-1/2 w-[240px] h-[240px] sm:w-[420px] sm:h-[420px] lg:w-[580px] lg:h-[580px] rounded-full border border-dashed border-slate-700/[0.06] dark:border-emerald-400/[0.06]" />

      {/* Section-specific floating low-contrast engineering icons across full scroll height */}
      {backdropNodes.map((node) => (
        <motion.div
          key={node.id}
          initial={{ opacity: 0.78, y: 0, rotate: node.rotate }}
          animate={{
            y: [0, node.yOffset, 0],
            rotate: [node.rotate, node.rotate + 4, node.rotate],
          }}
          transition={{
            duration: node.duration,
            delay: node.delay,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          }}
          className={`absolute flex items-center justify-center text-teal-900/[0.13] dark:text-cyan-200/[0.14] ${node.className}`}
        >
          {node.content}
        </motion.div>
      ))}
    </div>
  )
}
