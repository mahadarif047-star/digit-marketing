
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from './Container'

export default function Footer() {
  const socialLinks = [
    { name: 'Instagram', label: 'IG' },
    { name: 'LinkedIn', label: 'in' },
    { name: 'Facebook', label: 'f' },
  ]

  return (
    <footer className="border-t border-white/10 bg-[#080b16] pt-16">
      <Container>
        <div className="grid gap-12 pb-14 md:grid-cols-[1.5fr_1fr_1fr]">

          <div>
            <Link to="/" className="font-display text-2xl font-extrabold">
              digital<span className="text-lime">growth.</span>
            </Link>

            <p className="mt-5 max-w-sm leading-7 text-muted">
              Smart strategy. Creative thinking. Meaningful growth. Let's make your next chapter your best one yet.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#social"
                  aria-label={social.name}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-sm font-bold text-slate-300 transition hover:border-lime hover:text-lime"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-lime">
              Explore
            </p>

            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <Link to="/about">About us</Link>
              <Link to="/services">Our services</Link>
              <Link to="/team">Our team</Link>
              <Link to="/portfolio">Portfolio</Link>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-lime">
              Get in touch
            </p>

            <p className="text-sm leading-7 text-slate-300">
              Have a project in mind?
              <br />
              hello@digitalgrowth.example
            </p>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-lime"
            >
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-muted sm:flex-row">
          <span>
            © {new Date().getFullYear()} Digital Growth. All rights reserved.
          </span>

          <span>Built for ambitious businesses.</span>
        </div>
      </Container>
    </footer>
  )
}
