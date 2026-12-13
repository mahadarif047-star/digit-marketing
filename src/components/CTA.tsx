import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from './Container'

export default function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#202c3e] via-[#151d30] to-[#28234b] px-7 py-14 text-center sm:px-14 sm:py-20">
          <div className="orb absolute -right-10 -top-24 h-72 w-72 rounded-full bg-violet-500" />
          <div className="orb absolute -bottom-28 -left-10 h-72 w-72 rounded-full bg-lime" />
          <div className="relative">
            <span className="mx-auto mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-lime text-ink"><Sparkles /></span>
            <p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-lime">Your next chapter starts here</p>
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold leading-tight sm:text-5xl">Ready to make your brand <span className="text-gradient">impossible to ignore?</span></h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">Let's turn your goals into a digital strategy that moves your business forward.</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-bold text-ink transition hover:-translate-y-1">Let's work together <ArrowUpRight size={18} /></Link>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}