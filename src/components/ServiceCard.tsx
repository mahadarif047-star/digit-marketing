import { ArrowUpRight, Share2, Search, PenTool, Mail, Code2, Target } from 'lucide-react'
import type { Service } from '../types'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const icons = { share: Share2, search: Search, pen: PenTool, mail: Mail, code: Code2, target: Target }

export default function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = icons[service.icon as keyof typeof icons]
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .07 }}
      className="group relative overflow-hidden rounded-3xl border border-white/[.08] bg-panel/70 p-7 transition duration-300 hover:-translate-y-2 hover:border-lime/30">
      <div className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${service.accent} blur-2xl transition group-hover:scale-150`} />
      <div className="relative">
        <div className="flex items-start justify-between"><span className="text-xs font-bold tracking-[.2em] text-muted">{service.number}</span><span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[.04] text-lime"><Icon size={22} /></span></div>
        <h3 className="mt-9 font-display text-xl font-bold">{service.title}</h3>
        <p className="mt-3 min-h-[84px] text-sm leading-7 text-muted">{service.description}</p>
        <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-lime">Explore service <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></Link>
      </div>
    </motion.article>
  )
}