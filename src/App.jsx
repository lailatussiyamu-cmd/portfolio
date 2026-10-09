import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, animate, motion, useInView, useScroll, useMotionValueEvent } from 'motion/react'
import { clinical, contacts, education, skills } from './data'
import PersonaPortrait from './PersonaPortrait'
import ProjectShowcase from './ProjectShowcase'
import AITraining from './AITraining'

const ease = [0.22, 1, 0.36, 1]
const EMAIL = 'lailatussiyamu@gmail.com'

const up = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}
const group = (gap = 0.07) => ({ hidden: {}, show: { transition: { staggerChildren: gap } } })

function InView({ as = 'div', gap = 0.07, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag variants={group(gap)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} {...rest}>
      {children}
    </Tag>
  )
}

/* ---------- header ---------- */

const nav = [
  { id: 'work', label: 'Work' },
  { id: 'ai', label: 'AI Training' },
  { id: 'clinical', label: 'Clinical' },
  { id: 'credentials', label: 'Credentials' },
]

function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [onHero, setOnHero] = useState(true)
  const [light, setLight] = useState(false)   // header contrasts with the band underneath: navy over light bands, ivory over dark ones
  useEffect(() => { window.dispatchEvent(new Event('scroll')); scrollY.set(window.scrollY + 0.01) }, [scrollY])
  useMotionValueEvent(scrollY, 'change', (v) => {
    setScrolled(v > 12)
    const under = [...document.querySelectorAll('.light')].some((el) => {
      const r = el.getBoundingClientRect()
      const y = document.querySelector('.top')?.offsetHeight ?? 80   // probe just under the bar
      return r.top <= y && r.bottom > y
    })
    setLight(!under)
    const hero = document.querySelector('.hero-band')?.getBoundingClientRect()
    const y = document.querySelector('.top')?.offsetHeight ?? 80
    setOnHero(!!hero && hero.bottom > y)
  })
  return (
    <header className={`top ${scrolled ? 'scrolled' : ''} ${light ? 'on-light' : ''} ${onHero ? 'on-hero' : ''}`}>
      <div className="wrap top-in">
        <a href="#top" className="brand">
          <span className="mark">LS</span>
          <span className="brand-name">Lailatus Siyamu N.</span>
        </a>
        <nav className="nav">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`}>{n.label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn dark sm">Let's build <span aria-hidden>→</span></a>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */

function Hero() {
  return (
    <section id="top" className="hero wrap">
      <InView className="hero-text" gap={0.08}>
        <motion.p variants={up} className="status">
          <span className="dot" /> <span className="status-txt">Open to remote AI training &amp; health-tech projects</span>
        </motion.p>
        <motion.p variants={up} className="eyebrow">PICU Nurse · AI Trainer · Health Tech Developer</motion.p>
        <motion.h1 variants={up}>Lailatus Siyamu Nurrohmi</motion.h1>
        <motion.p variants={up} className="lede">
          Where intensive care meets software. I design tools that nurses rely on at the bedside, and evaluate AI for global teams
          with <strong>the same quiet precision</strong> that critical care demands.
        </motion.p>
        <motion.div variants={up} className="cta">
          <a href="#work" className="btn dark">View selected work</a>
          <a href={`mailto:${EMAIL}`} className="btn line">Email me</a>
        </motion.div>
        <motion.ul variants={up} className="creds">
          <li><b>RSUD Dr. Saiful Anwar</b><span>Clinical since 2009</span></li>
          <li><b>S.Kep., Ners</b><span>Registered nurse</span></li>
          <li><b>RWS</b><span>Certified Linguistic AI Trainer</span></li>
          <li><b>Google</b><span>Data Analytics certificate</span></li>
        </motion.ul>
      </InView>

      <PersonaPortrait src={`${import.meta.env.BASE_URL}portrait-clean.jpg`} alt="Portrait of Lailatus Siyamu Nurrohmi in a navy blazer" />
    </section>
  )
}

/* ---------- proof ---------- */

function Count({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.4, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{prefix}{n.toLocaleString('en-US')}{suffix}</span>
}

const proof = [
  { to: 17, label: 'years in clinical nursing', sub: 'Internal medicine, ICU, PICU' },
  { to: 3, suffix: '+', label: 'years in remote AI work', sub: 'Annotation, transcription, evaluation' },
  { to: 2400, prefix: '~', label: 'bacterial isolates analysed', sub: 'ICU antibiogram audit, 2025' },
  { to: 30, prefix: '25–', label: 'nurses per training intake', sub: 'PICU clinical instructor' },
]

function Proof() {
  return (
    <InView className="proof wrap" gap={0.08}>
      {proof.map((p) => (
        <motion.div key={p.label} variants={up} className="proof-item">
          <b><Count {...p} /></b>
          <span className="pl">{p.label}</span>
          <span className="ps">{p.sub}</span>
        </motion.div>
      ))}
    </InView>
  )
}

/* ---------- sections ---------- */

function Head({ n, label, title, intro }) {
  return (
    <InView className="head" gap={0.06}>
      <motion.p variants={up} className="num">({n}) {label}</motion.p>
      <motion.h2 variants={up}>{title}</motion.h2>
      {intro && <motion.p variants={up} className="intro">{intro}</motion.p>}
    </InView>
  )
}

function Rows({ items }) {
  return (
    <InView as="ol" className="rows" gap={0.05}>
      {items.map((it) => (
        <motion.li key={it.title + it.year} variants={up} className="row">
          <div className="row-main">
            <h3>{it.title}</h3>
            {it.org && <p className="org">{it.org}</p>}
            {it.text && <p className="row-text">{it.text}</p>}
          </div>
          <span className="year">{it.year}</span>
        </motion.li>
      ))}
    </InView>
  )
}

function Clinical() {
  return (
    <section id="clinical" className="section wrap">
      <Head n="03" label="Clinical experience" title="RSUD Dr. Saiful Anwar, Malang." intro="A major referral hospital in East Java. Ten years on the internal medicine ward, then adult ICU and PICU from 2019." />
      <Rows items={clinical} />
    </section>
  )
}

function Credentials() {
  return (
    <section id="credentials" className="band light cred-band">
      <div className="wrap">
      <Head n="04" label="Toolkit & credentials" title="Degrees, certificates and tools." />
      <div className="cred-cols">
        <InView className="skills" gap={0.05}>
          {Object.entries(skills).map(([g, list]) => (
            <motion.div key={g} variants={up} className="skill-group">
              <h3>{g}</h3>
              <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
            </motion.div>
          ))}
        </InView>
        <InView as="ul" className="edu" gap={0.05}>
          {education.map((e) => (
            <motion.li key={e.title} variants={up}>
              <div>
                <h3>{e.title}</h3>
                <p>{e.org}{e.text ? ` · ${e.text}` : ''}</p>
              </div>
              <span className="year">{e.year}</span>
            </motion.li>
          ))}
        </InView>
      </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }
  return (
    <section id="contact" className="contact">
      <InView className="wrap contact-in" gap={0.08}>
        <motion.p variants={up} className="num soft">(05) Contact</motion.p>
        <motion.h2 variants={up}>Let's work together.</motion.h2>
        <motion.p variants={up} className="intro soft">
          Open to remote AI training and evaluation, data work, and health-tech projects that need someone who knows the ward.
        </motion.p>
        <motion.div variants={up} className="mail">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button onClick={copy} className="btn line-light sm">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={copied ? 'y' : 'n'} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.18 }}>
                {copied ? 'Copied ✓' : 'Copy'}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.div>
        <motion.div variants={up} className="socials">
          {contacts.filter((c) => !c.copy).map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noreferrer">
              <span>{c.label}</span>{c.value} ↗
            </a>
          ))}
        </motion.div>
      </InView>
      <footer className="wrap foot">
        <span>© 2026 Lailatus Siyamu Nurrohmi</span>
        <span>Malang, Indonesia · UTC+7</span>
      </footer>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <div className="band light hero-band">
          <Hero />
          <Proof />
        </div>
        <ProjectShowcase />
        <AITraining />
        <Clinical />
        <Credentials />
        <Contact />
      </main>
    </MotionConfig>
  )
}
