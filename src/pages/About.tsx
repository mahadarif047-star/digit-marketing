
import { motion } from 'framer-motion'
import { Eye, Flag, Target } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'

const goals = [
  'Help businesses grow online.',
  'Improve social media presence.',
  'Create attractive marketing content.',
  'Build strong customer relationships.'
]

export default function About() {
  return <>
    <section className="page-grid py-24 sm:py-32">
      <Container>
        <p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-lime">
          A little about us
        </p>

        <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">
          We make digital feel <span className="text-gradient">more human.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
          Digital Growth is a digital marketing agency helping businesses build their online presence with creative ideas, thoughtful strategy and meaningful connections.
        </p>
      </Container>
    </section>

    <section className="py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.img
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
            alt="Marketing team collaborating around a table"
            className="h-[430px] w-full rounded-[2rem] object-cover"
          />

          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="Small details. Big-picture thinking."
              description="We believe the best marketing happens when a strong strategy meets genuinely good creative work. Our job is to understand your business, find the opportunity and help you move towards it."
            />

            <p className="leading-8 text-muted">
              We work across social media, search, content, email, websites and advertising—bringing the right mix together for every project.
            </p>
          </div>
        </div>
      </Container>
    </section>

    <section className="bg-[#0d1322] py-24">
      <Container>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-panel p-8">
            <Target className="text-lime" size={28} />
            <h2 className="mt-6 font-display text-2xl font-bold">Our mission</h2>
            <p className="mt-4 leading-8 text-muted">
              To help businesses grow online through smart marketing strategies, creative ideas and meaningful customer connections.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-panel p-8">
            <Eye className="text-violet-300" size={28} />
            <h2 className="mt-6 font-display text-2xl font-bold">Our vision</h2>
            <p className="mt-4 leading-8 text-muted">
              To become a trusted digital marketing agency known for quality work, honest partnerships and positive impact.
            </p>
          </div>
        </div>
      </Container>
    </section>

    <section className="py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="What drives us"
              title="Our goals keep us moving."
              description="We measure success by the progress we help our clients make."
            />
          </div>

          <div className="space-y-4">
            {goals.map((goal, i) => (
              <motion.div
                key={goal}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * .08 }}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-panel/60 p-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime/10 text-lime">
                  <Flag size={18} />
                </span>

                <span className="font-semibold">{goal}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>

    <CTA />
  </>
}
