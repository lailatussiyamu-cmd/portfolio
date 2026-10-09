import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { aiWork } from './data'

const ease = [0.22, 1, 0.36, 1]

// steps through 0..n-1 on a timer and loops (or holds the last step when motion is reduced)
function useStep(n, ms, loop = true) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(reduce ? n - 1 : 0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((v) => (v + 1 < n ? v + 1 : loop ? 0 : v)), ms)
    return () => clearInterval(t)
  }, [n, ms, loop, reduce])
  return i
}

function Card({ title, children }) {
  return (
    <div className="ai-card">
      <div className="ai-card-head">
        <span>{title}</span>
        <em>Illustration</em>
      </div>
      {children}
    </div>
  )
}

/* ---------- 1. data labelling ---------- */
const ROWS = [
  ['"Patient denies chest pain."', 'Negation'],
  ['"Give 2 mg IV now."', 'Instruction'],
  ['"Is the dose correct?"', 'Question'],
  ['"SpO₂ dropped to 88%."', 'Observation'],
]
function Label() {
  const i = useStep(ROWS.length + 2, 900)
  return (
    <Card title="Weekly labelling batch">
      <ul className="lab">
        {ROWS.map(([t, l], k) => (
          <li key={t} className={k < i ? 'done' : k === i ? 'now' : ''}>
            <span className="lab-t">{t}</span>
            <AnimatePresence>
              {k < i && (
                <motion.span className="tagchip" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                  {l}
                </motion.span>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <motion.div className="ai-foot" animate={{ opacity: i >= ROWS.length ? 1 : 0.35 }}>
        <span className={`tick ${i >= ROWS.length ? 'on' : ''}`}>✓</span> {i >= ROWS.length ? 'Batch submitted · QA passed' : `Labelling ${Math.min(i + 1, ROWS.length)} of ${ROWS.length}`}
      </motion.div>
    </Card>
  )
}

/* ---------- 2. voice A/B ---------- */
function Wave({ seed, playing, color }) {
  const bars = Array.from({ length: 28 }, (_, k) => 0.25 + 0.75 * Math.abs(Math.sin(k * 1.7 + seed) * Math.cos(k * 0.6 + seed * 2)))
  return (
    <div className="wave">
      {bars.map((h, k) => (
        <motion.i key={k} style={{ background: color }} animate={playing ? { scaleY: [h, h * 0.35, h] } : { scaleY: h * 0.5 }} transition={playing ? { duration: 0.7, repeat: Infinity, delay: k * 0.03 } : { duration: 0.3 }} />
      ))}
    </div>
  )
}
function Voice() {
  const i = useStep(4, 1500)
  return (
    <Card title="Speech-to-speech comparison">
      {['A', 'B'].map((m, k) => (
        <div key={m} className={`ab ${i === 3 && k === 1 ? 'win' : ''}`}>
          <b>Model {m}</b>
          <Wave seed={k * 3 + 1} playing={i === k + 1} color={k ? '#4f46e5' : '#0f766e'} />
          {i === 3 && k === 1 && <motion.span className="tagchip" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>Preferred</motion.span>}
        </div>
      ))}
      <div className="ai-foot">
        {i === 0 ? 'User asks: “Jadwal minum obat saya jam berapa?”' : i < 3 ? `Playing reply ${i === 1 ? 'A' : 'B'}…` : 'Vote recorded → ELO updated'}
      </div>
    </Card>
  )
}

/* ---------- 3. computer-use agent ---------- */
const SPOTS = [
  { x: 18, y: 30, s: 'Open the spreadsheet' },
  { x: 70, y: 36, s: 'Copy the totals' },
  { x: 62, y: 74, s: 'Paste into the email draft' },
  { x: 86, y: 86, s: 'Send · mark sub-task done' },
]
function Agent() {
  const i = useStep(SPOTS.length, 1300)
  const p = SPOTS[i]
  return (
    <Card title="Multi-app desktop task">
      <div className="desk">
        <div className="win w1"><i /><span /><span /><span /></div>
        <div className="win w2"><i /><span /><span /></div>
        <motion.svg className="cursor" viewBox="0 0 24 24" animate={{ left: `${p.x}%`, top: `${p.y}%` }} transition={{ duration: 0.9, ease }}>
          <path d="M4 3l7 17 2.5-7L21 10z" fill="#0b1220" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </motion.svg>
        <motion.span key={i} className="click" style={{ left: `${p.x}%`, top: `${p.y}%` }} initial={{ scale: 0, opacity: 0.6 }} animate={{ scale: 2.4, opacity: 0 }} transition={{ delay: 0.85, duration: 0.5 }} />
      </div>
      <ol className="steps">
        {SPOTS.map((s, k) => <li key={s.s} className={k <= i ? 'on' : ''}><span>{k + 1}</span>{s.s}</li>)}
      </ol>
    </Card>
  )
}

/* ---------- 4. egocentric video ---------- */
const BOXES = [
  { l: 8, t: 46, w: 30, h: 36, n: 'hand' },
  { l: 44, t: 30, w: 22, h: 30, n: 'cup' },
  { l: 70, t: 52, w: 22, h: 26, n: 'phone' },
]
function Video() {
  const i = useStep(BOXES.length + 2, 1000)
  return (
    <Card title="First-person video annotation">
      <div className="frame-v">
        <div className="table" />
        {BOXES.map((b, k) => (
          <AnimatePresence key={b.n}>
            {k < i && (
              <motion.div className="bbox" style={{ left: `${b.l}%`, top: `${b.t}%`, width: `${b.w}%`, height: `${b.h}%` }} initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                <span>{b.n}</span>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
        <div className="rec"><i /> REC 00:0{i + 3}</div>
      </div>
      <div className="timeline-v"><motion.i animate={{ width: `${((i + 1) / (BOXES.length + 2)) * 100}%` }} transition={{ duration: 0.8 }} /></div>
    </Card>
  )
}

/* ---------- 5. transcription ---------- */
const SPOKEN = 'eh iya, besok saya kontrol jam sembilan ya, sama bawa hasil lab'
function Transcribe() {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? SPOKEN.length : 0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setN((v) => (v >= SPOKEN.length + 25 ? 0 : v + 1)), 55)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <Card title="Spontaneous id-ID speech">
      <Wave seed={5} playing={n < SPOKEN.length} color="#c9a86a" />
      <p className="tx">
        <span className="spk">Speaker 1</span>
        {SPOKEN.slice(0, n)}
        <span className="caret dark" />
      </p>
      <div className="ai-foot">Filler words kept · timestamps aligned</div>
    </Card>
  )
}

/* ---------- 6. UI rubric ---------- */
const RUBRIC = [
  ['Visual hierarchy', 4],
  ['Accessibility', 3],
  ['Matches the brief', 5],
  ['Consistency', 4],
]
function Rubric() {
  const i = useStep(RUBRIC.length + 2, 900)
  return (
    <Card title="Rubric-based design review">
      <div className="rub">
        {RUBRIC.map(([k, v], r) => (
          <div key={k}>
            <span>{k}</span>
            <div className="dots">
              {[1, 2, 3, 4, 5].map((d) => (
                <motion.i key={d} animate={{ background: r < i && d <= v ? '#c9a86a' : 'rgba(13,27,46,.1)', scale: r < i && d <= v ? 1 : 0.85 }} transition={{ delay: d * 0.06 }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="ai-foot">{i >= RUBRIC.length ? 'Overall 4.0 / 5 · justification written' : 'Scoring against the rubric…'}</div>
    </Card>
  )
}

const DEMOS = { label: Label, voice: Voice, agent: Agent, video: Video, transcribe: Transcribe, rubric: Rubric }

export default function AITraining() {
  const [active, setActive] = useState(0)
  const it = aiWork[active]
  const Demo = DEMOS[it.demo]
  return (
    <section id="ai" className="ai light">
      <div className="wrap">
        <motion.div className="head" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}>
          <motion.p className="num" variants={rise}>(02) AI training &amp; evaluation</motion.p>
          <motion.h2 variants={rise}>Careful work for <em>global AI teams.</em></motion.h2>
          <motion.p className="intro" variants={rise}>Remote since 2023: data analytics first, then AI training, speech transcription and model evaluation for international clients.</motion.p>
        </motion.div>

        <div className="ai-grid">
          <div className="ai-tabs" role="tablist" aria-label="AI work">
            {aiWork.map((w, k) => (
              <button key={w.title} role="tab" aria-selected={k === active} className={`ai-tab ${k === active ? 'on' : ''}`} onClick={() => setActive(k)}>
                {k === active && <motion.span layoutId="ai-pill" className="ai-pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className="ai-no">0{k + 1}</span>
                <span className="ai-t"><b>{w.title}</b><span>{w.org || 'Multiple clients'} · {w.year}</span></span>
              </button>
            ))}
          </div>

          <div className="ai-panel" role="tabpanel" aria-label={it.title}>
            <AnimatePresence mode="wait">
              <motion.div key={it.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }}>
                <Demo />
                <div className="ai-text">
                  <p className="num">{it.org || 'OneForma · Welocalize · SME Career'} · {it.year}</p>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

const rise = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }
