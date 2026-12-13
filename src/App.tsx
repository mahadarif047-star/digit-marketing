import { Route, Routes } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Team from './pages/Team'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'

function PageFrame({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>{children}</motion.div>
}

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<PageFrame><Home /></PageFrame>} />
          <Route path="/about" element={<PageFrame><About /></PageFrame>} />
          <Route path="/services" element={<PageFrame><Services /></PageFrame>} />
          <Route path="/team" element={<PageFrame><Team /></PageFrame>} />
          <Route path="/portfolio" element={<PageFrame><Portfolio /></PageFrame>} />
          <Route path="/contact" element={<PageFrame><Contact /></PageFrame>} />
          <Route path="*" element={<PageFrame><main className="grid min-h-[60vh] place-items-center px-6 text-center"><div><h1 className="font-display text-5xl font-extrabold">404</h1><p className="mt-3 text-muted">This page couldn't be found.</p><a href="/" className="mt-6 inline-block text-lime">Back home ↗</a></div></main></PageFrame>} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}