import { useMemo, useState } from 'react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import CTA from '../components/CTA'
import { projects } from '../data/siteData'

const filters = ['All', 'Social Media', 'Brand Campaign', 'Web Design', 'Content Marketing']

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const visibleProjects = useMemo(() => active === 'All' ? projects : projects.filter(project => project.category === active), [active])
  return <>
    <section className="page-grid py-24 sm:py-32"><Container><p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-lime">A selection of our work</p><h1 className="max-w-4xl font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">Ideas made <span className="text-gradient">visible.</span></h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted">Explore a selection of creative concepts and sample projects across social, content, campaigns and digital experiences.</p></Container></section>
    <section className="py-20"><Container><SectionHeading eyebrow="Selected projects" title="Work with a purpose." description="Every project starts with a goal and a clear idea of who we're trying to reach." /><div className="mb-10 flex flex-wrap gap-2">{filters.map(filter => <button key={filter} onClick={() => setActive(filter)} className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${active === filter ? 'border-lime bg-lime text-ink' : 'border-white/10 bg-panel text-slate-300 hover:border-lime/40'}`}>{filter}</button>)}</div><div className="grid gap-x-7 gap-y-12 md:grid-cols-2">{visibleProjects.map((project, i) => <ProjectCard key={project.title} project={project} index={i} />)}</div>{visibleProjects.length === 0 && <p className="py-12 text-center text-muted">No projects in this category yet.</p>}</Container></section>
    <CTA />
  </>
}