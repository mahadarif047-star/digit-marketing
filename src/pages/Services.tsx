import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import CTA from '../components/CTA'
import { services } from '../data/siteData'

export default function Services() {
  return <>
    <section className="page-grid py-24 sm:py-32"><Container><p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-lime">What we can do together</p><h1 className="max-w-4xl font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">The right tools for <span className="text-gradient">real growth.</span></h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted">A connected set of digital services to help your brand get noticed, earn trust and turn attention into action.</p></Container></section>
    <section className="py-20"><Container><SectionHeading eyebrow="Our services" title="A smarter mix of digital marketing." description="Choose the support you need today. We'll help you connect the dots and build a plan that can grow with you." /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map((service, i) => <ServiceCard key={service.number} service={service} index={i} />)}</div></Container></section>
    <section className="bg-[#0d1322] py-20"><Container><div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-lime">Not sure where to start?</p><h2 className="font-display text-3xl font-extrabold sm:text-4xl">Let's find the right next step.</h2><p className="mt-3 max-w-xl leading-7 text-muted">Tell us what you're working towards. We'll help you identify the opportunities worth focusing on.</p></div><Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lime px-6 py-4 font-bold text-ink">Talk to our team <ArrowUpRight size={18} /></Link></div></Container></section>
    <CTA />
  </>
}