import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { projectGroups, projects } from './data'

const ease = [0.22, 1, 0.36, 1]

/* ---------- device frames (real screenshots) ---------- */

function Browser({ src, url, alt }) {
  return (
    <div className="dev-browser">
      <div className="dev-bar">
        <i /><i /><i />
        <span>{url}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

function Phone({ src, alt }) {
  return (
    <div className="dev-phone">
      <span className="notch" />
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

function Tablet({ src, alt }) {
  return (
    <div className="dev-tablet">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

/* ---------- illustrations (no real data) ---------- */

function Illus({ children, title }) {
  return (
    <div className="illus">
      <div className="illus-head">
        <span>{title}</span>
        <em>Illustration</em>
      </div>
      {children}
    </div>
  )
}

const flow = [
  ['Referral sent', 'Referring hospital'],
  ['Triage review', 'ICU / PICU team'],
  ['Bed confirmed', 'Fast-track slot'],
  ['Handover', 'Patient arrives'],
]
function SynFlow() {
  return (
    <Illus title="Fast-track referral flow">
      <ol className="flow">
        {flow.map(([t, s], i) => (
          <motion.li key={t} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.35, duration: 0.5, ease }}>
            <motion.span className="flow-dot" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.35 + i * 0.35, type: 'spring', stiffness: 400, damping: 18 }}>
              <svg viewBox="0 0 24 24" aria-hidden><path d="M6 12.5l4 4 8-9" fill="none" stroke="#0b1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </motion.span>
            <div><b>{t}</b><span>{s}</span></div>
          </motion.li>
        ))}
      </ol>
    </Illus>
  )
}

function FootsafeResults() {
  const bars = [
    { k: 'Foot drop status', v: 69.2, n: '27 of 39 patients' },
    { k: 'Heel pressure injury', v: 5.1, n: '2 of 39 · both grade 1' },
  ]
  return (
    <div className="illus">
      <div className="illus-head">
        <span>Recorded results · Jul–Aug 2026</span>
        <em>From the team poster</em>
      </div>
      <div className="fs-bars">
        {bars.map((b, i) => (
          <div key={b.k}>
            <div className="fs-top"><span>{b.k}</span><b>{b.v.toLocaleString('en-US')}%</b></div>
            <div className="fs-track">
              <motion.i initial={{ width: 0 }} animate={{ width: `${b.v}%` }} transition={{ duration: 1.1, ease, delay: 0.2 + i * 0.2 }} />
            </div>
            <span className="fs-n">{b.n}</span>
          </div>
        ))}
      </div>
      <p className="fs-note">Post-use status only: no control group and no before–after pairs, so no reduction is claimed.</p>
    </div>
  )
}

const findings = [
  ['Non-communicable diseases', 'dominate referrals out of primary care'],
  ['97%+ chronic return patients', 'the same people referred again and again'],
  ['12.1% dental referrals', 'likely preventable at primary care'],
  ['84% drop in low-birth-weight', 'implausible, flagged for verification before use'],
]
function Findings() {
  return (
    <div className="illus">
      <div className="illus-head">
        <span>Key findings</span>
        <em>1,221 referrals · 2025</em>
      </div>
      <ol className="flow">
        {findings.map(([t, s], i) => (
          <motion.li key={t} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.25, duration: 0.5, ease }}>
            <span className={`flow-dot ${i === 3 ? 'warn' : ''}`}>{i === 3 ? '!' : i + 1}</span>
            <div><b>{t}</b><span>{s}</span></div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function Visual({ p }) {
  switch (p.visual) {
    case 'pedidrip':
      return (
        <div className="stage-pedi">
          <Browser src={`${import.meta.env.BASE_URL}projects/pedidrip-desktop.jpg`} url="lailatussiyamu-cmd.github.io/PediDrip" alt="PediDrip web app on desktop: weight input, drug list and print buttons" />
          <Phone src={`${import.meta.env.BASE_URL}projects/pedidrip-mobile.jpg`} alt="PediDrip on a phone" />
        </div>
      )
    case 'kalkulator':
      return (
        <div className="stage-pedi">
          <Browser src={`${import.meta.env.BASE_URL}projects/kalkulator-picu-desktop.jpg`} url="lailatussiyamu-cmd.github.io/kalkulator-picu" alt="Kalkulator PICU on desktop with a fictitious example patient: weight, age, status and 20 calculation tools" />
          <Phone src={`${import.meta.env.BASE_URL}projects/kalkulator-picu-mobile.jpg`} alt="Kalkulator PICU on a phone" />
        </div>
      )
    case 'stella':
      return <Tablet src={`${import.meta.env.BASE_URL}projects/stella-tablet.jpg`} alt="Stella communication board: picture categories, call-nurse button and yes / no / stop" />
    case 'synclinics':
      return <SynFlow />
    case 'antibiogram':
      return <Browser src={`${import.meta.env.BASE_URL}projects/antibiogram-desktop.jpg`} url="lailatussiyamu-cmd.github.io/Bacterial-map-2026-icu-picu" alt="Antibiogram dashboard: isolate volumes per ICU, PICU and IPIT ward by specimen, with a critical-resistance warning" />
    case 'footsafe':
      return <FootsafeResults />
    case 'pews':
      return (
        <div className="stage-demo">
          <Browser src={`${import.meta.env.BASE_URL}projects/pews-board.jpg`} url="localhost · PEWS board (prototype)" alt="PEWS board: ten PICU beds ordered by assessment due time, with scores, vitals and an unconfirmed-sheet warning" />
          <span className="demo-tag">Simulated data · no real patients</span>
        </div>
      )
    default:
      return <Findings />
  }
}

/* ---------- showcase ---------- */

export default function ProjectShowcase() {
  const ordered = projectGroups.flatMap((g) => projects.filter((p) => p.group === g))
  const [active, setActive] = useState(ordered[0].name)
  const [open, setOpen] = useState(false)
  const p = ordered.find((x) => x.name === active)
  const pick = (name) => {
    setActive(name)
    setOpen(false)
  }

  return (
    <section id="work" className="lux">
      <div className="wrap">
        <motion.div className="lux-head" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}>
          <motion.p className="num gold" variants={rise}>(01) Selected work</motion.p>
          <motion.h2 variants={rise}>Tools built for <em>real wards.</em></motion.h2>
          <motion.p className="lux-intro" variants={rise}>
            Each one started with a problem seen at the bedside or in the data. Some I built myself; hospital team projects are marked as such.
          </motion.p>
        </motion.div>

        <div className="show">
          <nav className="tabs" role="tablist" aria-label="Projects" aria-orientation="vertical">
            {projectGroups.map((g, gi) => (
              <div key={g} className="tab-group">
                <p className="tab-g"><span>0{gi + 1}</span>{g}</p>
                {projects.filter((x) => x.group === g).map((x) => {
                  const on = x.name === active
                  return (
                    <button key={x.name} role="tab" aria-selected={on} className={`tab ${on ? 'on' : ''}`} onClick={() => pick(x.name)}>
                      {on && <motion.span layoutId="tab-bar" className="tab-bar" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                      <b>{x.name}</b>
                      <span>{x.kind.replace('Case study · ', '').replace(' · Team project', '')}{x.team && <em className="team">Team</em>}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </nav>

          <div className="panel" role="tabpanel" aria-label={p.name}>
            <AnimatePresence mode="wait">
              <motion.div key={p.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }}>
                <motion.div className="visual" initial={{ scale: 0.97 }} animate={{ scale: 1 }} transition={{ duration: 0.7, ease }}>
                  <Visual p={p} />
                </motion.div>

                <div className="pbody">
                  <div className="ptext">
                    <p className="num gold">{p.kind}</p>
                    <h3>{p.name}</h3>
                    {p.role && <p className="prole">My role: <b>{p.role}</b></p>}
                    <p className="pblurb">{p.blurb}</p>
                    <div className="ptags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  </div>
                  <dl className="pimpact">
                    {p.impact.map((i) => <div key={i.l}><dt>{i.v}</dt><dd>{i.l}</dd></div>)}
                  </dl>
                </div>

                <div className="pactions">
                  {p.links?.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="lbtn solid">{l.label} ↗</a>
                  ))}
                  {p.caseStudy && (
                    <button className="lbtn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
                      {open ? 'Hide case study' : 'Read the case study'}
                      <motion.span animate={{ rotate: open ? 180 : 0 }} aria-hidden>↓</motion.span>
                    </button>
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {open && p.caseStudy && (
                    <motion.div className="pcase" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }}>
                      <div className="pcase-grid">
                        {Object.entries(p.caseStudy).map(([h, items]) => (
                          <div key={h}>
                            <h4>{h}</h4>
                            {items.length > 1 ? <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul> : <p>{items[0]}</p>}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

const rise = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }
