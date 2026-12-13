import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Container from './Container'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Portfolio', to: '/portfolio' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }: { isActive: boolean }) => `text-sm transition-colors hover:text-lime ${isActive ? 'text-lime' : 'text-slate-300'}`
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.07] bg-ink/80 backdrop-blur-xl">
      <Container className="flex h-[76px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime font-display text-lg font-black text-ink">D</span>
          <span className="font-display text-lg font-extrabold tracking-tight">digital<span className="text-lime">growth.</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(link => <NavLink key={link.to} to={link.to} className={linkClass}>{link.label}</NavLink>)}
        </nav>
        <Link to="/contact" className="hidden items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-lime/90 md:inline-flex">
          Let's talk <ArrowUpRight size={16} />
        </Link>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      {open && <div className="border-t border-white/10 bg-ink px-6 py-5 md:hidden">
        <nav className="mx-auto flex max-w-7xl flex-col gap-5">
          {links.map(link => <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={linkClass}>{link.label}</NavLink>)}
          <Link to="/contact" onClick={() => setOpen(false)} className="text-sm font-bold text-lime">Let's talk ↗</Link>
        </nav>
      </div>}
    </header>
  )
}