import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Project } from '../types'

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .07 }} className="group">
      <div className="relative aspect-[1.25] overflow-hidden rounded-3xl border border-white/10 bg-panel">
        <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent opacity-70" />
        <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-ink/60 px-3 py-1.5 text-xs font-semibold backdrop-blur">{project.category}</span>
        <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-lime text-ink transition group-hover:rotate-45"><ArrowUpRight size={18} /></span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4"><div><h3 className="font-display text-xl font-bold">{project.title}</h3><p className="mt-2 max-w-md text-sm leading-6 text-muted">{project.description}</p></div><span className="whitespace-nowrap rounded-full border border-lime/20 bg-lime/10 px-3 py-1.5 text-xs font-bold text-lime">{project.result}</span></div>
    </motion.article>
  )
}