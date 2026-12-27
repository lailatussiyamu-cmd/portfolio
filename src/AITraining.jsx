import { motion } from 'motion/react'
import { aiCompanies } from './data'

const ease = [0.22, 1, 0.36, 1]
const rise = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }

// Company names only: project details are under NDA.
export default function AITraining() {
  return (
    <section id="ai" className="ai light">
      <div className="wrap">
        <motion.div className="head" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger}>
          <motion.p className="num" variants={rise}>(02) AI training &amp; evaluation</motion.p>
          <motion.h2 variants={rise}>Careful work for <em>global AI teams.</em></motion.h2>
          <motion.p className="intro" variants={rise}>Remote AI training and data work for international clients since 2023. Project details are confidential under NDA.</motion.p>
        </motion.div>
        <motion.ul className="ai-companies" aria-label="Companies" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger}>
          {aiCompanies.map((c) => <motion.li key={c} variants={rise}>{c}</motion.li>)}
        </motion.ul>
      </div>
    </section>
  )
}
