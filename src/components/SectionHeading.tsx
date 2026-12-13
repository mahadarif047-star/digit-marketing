import { motion } from 'framer-motion'

type Props = { eyebrow: string; title: string; description?: string; centered?: boolean }

export default function SectionHeading({ eyebrow, title, description, centered = false }: Props) {
  return (
    <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55 }}
      className={`mb-12 max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-lime">{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-base leading-8 text-muted sm:text-lg">{description}</p>}
    </motion.div>
  )
}