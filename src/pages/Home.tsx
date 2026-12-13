import { ArrowDown, ArrowUpRight, BarChart3, Check, Play, Sparkles, TrendingUp, Users, MousePointerClick } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import CTA from '../components/CTA'
import { projects, services, testimonials } from '../data/siteData'

const rise = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .7 } } }

export default function Home() {
  return (
    <>
      <section className="page-grid relative isolate overflow-hidden">
        <div className="orb absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600" /><div className="orb absolute -right-32 top-28 h-96 w-96 rounded-full bg-lime" />
        <Container className="relative grid min-h-[700px] items-center gap-14 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-28">
          <motion.div variants={rise} initial="hidden" animate="show">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[.07] px-4 py-2 text-xs font-semibold text-lime"><Sparkles size={14} /> DIGITAL STRATEGY THAT MOVES YOU FORWARD</div>
            <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.08] tracking-[-.05em] sm:text-6xl lg:text-[76px]">Grow your business with <span className="text-gradient">digital marketing.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">We help ambitious businesses get seen, build trust and turn more of the right people into loyal customers.</p>
            <div className="mt-9 flex flex-wrap items-center gap-4"><Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-4 font-bold text-ink transition hover:-translate-y-1">Start growing <ArrowUpRight size={18} /></Link><Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 font-semibold transition hover:border-lime/50"><Play size={15} className="text-lime" /> View our work</Link></div>
            <div className="mt-12 flex flex-wrap gap-7 border-t border-white/10 pt-7"><div><p className="font-display text-2xl font-extrabold">360°</p><p className="mt-1 text-xs text-muted">Growth mindset</p></div><div><p className="font-display text-2xl font-extrabold">6+</p><p className="mt-1 text-xs text-muted">Core services</p></div><div><p className="font-display text-2xl font-extrabold">1 team</p><p className="mt-1 text-xs text-muted">On your side</p></div></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: .92, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .8, delay: .15 }} className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-lime/20 to-violet-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#141c30] p-3 shadow-2xl shadow-black/40">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90" alt="Digital marketing analytics dashboard on a laptop" className="h-[340px] w-full rounded-[1.5rem] object-cover sm:h-[420px]" />
              <div className="absolute inset-x-7 bottom-7 grid grid-cols-2 gap-3">
                <div className="glass rounded-2xl p-4"><div className="flex items-center gap-2 text-xs text-slate-300"><TrendingUp size={15} className="text-lime" /> Growth overview</div><p className="mt-2 font-display text-2xl font-extrabold">+84.6%</p><p className="text-[11px] text-muted">Illustrative campaign growth</p></div>
                <div className="glass rounded-2xl p-4"><div className="flex items-center gap-2 text-xs text-slate-300"><Users size={15} className="text-violet-300" /> Audience</div><p className="mt-2 font-display text-2xl font-extrabold">24.8k</p><p className="text-[11px] text-muted">Sample dashboard metric</p></div>
              </div>
            </div>
            <div className="glass absolute -left-8 top-14 hidden items-center gap-3 rounded-2xl p-4 sm:flex"><span className="grid h-10 w-10 place-items-center rounded-xl bg-lime/15 text-lime"><BarChart3 /></span><div><p className="text-xs text-muted">Smart decisions</p><p className="text-sm font-bold">Powered by insight</p></div></div>
            <div className="glass absolute -right-6 top-1/2 hidden items-center gap-3 rounded-2xl p-4 sm:flex"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-400/15 text-violet-300"><MousePointerClick /></span><div><p className="text-xs text-muted">Every click</p><p className="text-sm font-bold">Has a purpose</p></div></div>
          </motion.div>
        </Container>
        <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[.25em] text-muted lg:flex"><ArrowDown size={13} /> Scroll to explore</div>
      </section>

      <section className="py-24"><Container><SectionHeading eyebrow="What we do" title="Everything your brand needs to grow." description="From the first click to the lasting relationship, we bring the right pieces of digital marketing together." centered /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map((service, i) => <ServiceCard key={service.number} service={service} index={i} />)}</div><div className="mt-9 text-center"><Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-lime">Explore all services <ArrowUpRight size={16} /></Link></div></Container></section>

      <section className="border-y border-white/[.06] bg-[#0d1322] py-24"><Container><div className="grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr]"><div><SectionHeading eyebrow="Why Digital Growth" title="Good marketing should move your business forward." description="We combine clear thinking, creative execution and honest collaboration to help you make progress with purpose." /><Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold hover:border-lime/50">Get to know us <ArrowUpRight size={16} /></Link></div><div className="grid gap-4 sm:grid-cols-2">{[{ icon: Check, title: 'Strategy first', text: 'Every action starts with your goals, audience and a clear plan.' }, { icon: Sparkles, title: 'Creative thinking', text: 'Distinctive ideas and content designed to earn attention.' }, { icon: BarChart3, title: 'Insight-led', text: 'We use meaningful data to learn, refine and improve.' }, { icon: Users, title: 'Real partnership', text: 'A collaborative team that cares about your progress.' }].map(({ icon: Icon, title, text }, i) => <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="rounded-3xl border border-white/[.08] bg-panel/70 p-7"><span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/10 text-lime"><Icon size={21} /></span><h3 className="mt-6 font-display text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-7 text-muted">{text}</p></motion.div>)}</div></div></Container></section>

      <section className="py-24"><Container><SectionHeading eyebrow="Selected work" title="A little look at what we create." description="A selection of sample projects that show how strategy and creative thinking come together." /><div className="grid gap-x-7 gap-y-12 md:grid-cols-2">{projects.slice(0, 4).map((project, i) => <ProjectCard key={project.title} project={project} index={i} />)}</div><div className="mt-10"><Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-bold text-lime">See all projects <ArrowUpRight size={16} /></Link></div></Container></section>

      <section className="bg-[#0d1322] py-24"><Container><SectionHeading eyebrow="Kind words" title="Good work. Good relationships." description="What collaboration should feel like: clear, thoughtful and focused on the things that matter." centered /><div className="grid gap-4 lg:grid-cols-3">{testimonials.map((item, i) => <motion.blockquote key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="rounded-3xl border border-white/[.08] bg-panel p-7"><div className="mb-6 text-3xl tracking-widest text-lime">★★★★★</div><p className="min-h-32 text-base leading-8 text-slate-200">“{item.quote}”</p><footer className="mt-7 border-t border-white/10 pt-5"><p className="font-bold">{item.name}</p><p className="mt-1 text-xs text-muted">{item.role}</p></footer></motion.blockquote>)}</div></Container></section>
      <CTA />
    </>
  )
}