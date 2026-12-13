
import { motion } from 'framer-motion'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'
import { team } from '../data/siteData'

export default function Team() {
  return <>
    <section className="page-grid py-24 sm:py-32">
      <Container>
        <p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-lime">
          The people behind the work
        </p>
        <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">
          Good people. <span className="text-gradient">Great ideas.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
          Our team brings together curious minds, creative energy and a shared passion for helping businesses grow.
        </p>
      </Container>
    </section>

    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Meet the team"
          title="A team that cares about your growth."
          description="Different strengths, one shared goal: making meaningful work that moves your business forward."
        />

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * .07 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-panel/70"
            >
              <div className="relative aspect-[.95] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-lime">{member.role}</p>
                <p className="mt-4 text-sm leading-7 text-muted">{member.bio}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>

    <CTA />
  </>
}
