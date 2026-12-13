import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import Container from '../components/Container'

export default function Contact() {
  const [sent, setSent] = useState(false)
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
  }
  return <>
    <section className="page-grid py-24 sm:py-32"><Container><p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-lime">Let's make something happen</p><h1 className="max-w-4xl font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">Tell us what <span className="text-gradient">growth looks like.</span></h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted">Have a project, a question or just an idea? We'd love to hear from you.</p></Container></section>
    <section className="pb-24"><Container><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div className="space-y-5"><div className="rounded-3xl border border-white/10 bg-panel p-6"><Mail className="text-lime" /><p className="mt-4 text-sm text-muted">Email us</p><p className="mt-1 font-semibold">hello@digitalgrowth.example</p></div><div className="rounded-3xl border border-white/10 bg-panel p-6"><Phone className="text-lime" /><p className="mt-4 text-sm text-muted">Call us</p><p className="mt-1 font-semibold">+92 300 0000000</p></div><div className="rounded-3xl border border-white/10 bg-panel p-6"><MapPin className="text-lime" /><p className="mt-4 text-sm text-muted">Location</p><p className="mt-1 font-semibold">Lahore, Pakistan</p></div></div>
      <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl border border-white/10 bg-panel/80 p-7 sm:p-9">
        {sent ? <div className="py-12 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-lime text-ink">✓</div><h2 className="mt-5 font-display text-2xl font-bold">Thanks for reaching out!</h2><p className="mt-3 text-muted">This demo form is not connected to an email service yet. Connect a backend or form provider to receive submissions.</p><button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-bold text-lime">Send another message</button></div> : <>
          <h2 className="font-display text-2xl font-bold">Start a conversation</h2><p className="mt-2 text-sm text-muted">Tell us a little about what you need.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2"><label className="text-sm font-semibold">Your name<input required name="name" placeholder="e.g. Alex Morgan" className="mt-2 w-full rounded-xl border border-white/10 bg-ink px-4 py-3.5 font-normal outline-none transition placeholder:text-slate-600 focus:border-lime" /></label><label className="text-sm font-semibold">Email address<input required type="email" name="email" placeholder="alex@company.com" className="mt-2 w-full rounded-xl border border-white/10 bg-ink px-4 py-3.5 font-normal outline-none transition placeholder:text-slate-600 focus:border-lime" /></label></div>
          <label className="mt-5 block text-sm font-semibold">What service are you interested in?<select name="service" className="mt-2 w-full rounded-xl border border-white/10 bg-ink px-4 py-3.5 font-normal text-slate-300 outline-none focus:border-lime"><option>Social Media Marketing</option><option>SEO</option><option>Content Marketing</option><option>Email Marketing</option><option>Website Development</option><option>Online Advertising</option><option>Not sure yet</option></select></label>
          <label className="mt-5 block text-sm font-semibold">Tell us about your project<textarea required name="message" rows={5} placeholder="A little about your business, goals and timeline..." className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-ink px-4 py-3.5 font-normal outline-none transition placeholder:text-slate-600 focus:border-lime" /></label>
          <button className="mt-7 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-4 font-bold text-ink transition hover:-translate-y-1">Send message <ArrowUpRight size={18} /></button>
        </>}</motion.form></div></Container></section>
  </>
}