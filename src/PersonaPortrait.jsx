import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]
const CYCLE = 6500

const MODES = {
  nurse: {
    label: 'Nurse',
    badgeK: 'At the bedside',
    badgeT: 'Advanced Nurse (Perawat Mahir), PICU',
    badgeS: 'RSUD Dr. Saiful Anwar, Malang',
  },
  dev: {
    label: 'Health-tech developer',
    badgeK: 'At the keyboard',
    badgeT: 'Builds PediDrip, SynClinics & Stella',
    badgeS: 'Clinical tools nurses actually use',
  },
}

const pop = (delay = 0) => ({
  initial: { opacity: 0, y: 14, scale: 0.94 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease, delay } },
  exit: { opacity: 0, y: -8, scale: 0.96, transition: { duration: 0.25 } },
})

/* ---------- nurse props ---------- */

function Monitor() {
  // one heartbeat: flat, P wave, QRS spike, T wave, flat; repeated across the strip
  const beat = 'l8 0 q3 -5 6 0 l5 0 l3 4 l4 -30 l4 36 l3 -10 l6 0 q5 -9 10 0 l10 0'
  const d = `M0 34 ${beat} ${beat} ${beat} ${beat}`
  return (
    <motion.div className="prop monitor" {...pop(0.15)}>
      <div className="mon-top">
        <span className="mon-k">ECG II</span>
        <span className="mon-live"><i /> live</span>
      </div>
      <svg viewBox="0 0 240 48" className="ecg" aria-hidden>
        <motion.path
          d={d}
          fill="none"
          stroke="#34d399"
          strokeWidth="2"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 1 }}
          animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
          transition={{ duration: 2.4, times: [0, 0.85, 1], repeat: Infinity, ease: 'linear' }}
        />
      </svg>
      <div className="mon-vals">
        <div>
          <span className="mon-l">HR</span>
          <b className="hr">
            118
            <motion.svg viewBox="0 0 24 24" className="heart" animate={{ scale: [1, 1.3, 1, 1.15, 1] }} transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.4 }} aria-hidden>
              <path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.9 3.8 4.3 7.3C19.5 16.4 12 21 12 21z" fill="#f87171" />
            </motion.svg>
          </b>
        </div>
        <div>
          <span className="mon-l">SpO₂</span>
          <b className="spo">98<small>%</small></b>
        </div>
      </div>
    </motion.div>
  )
}

function Pump() {
  return (
    <motion.div className="prop chip pump" {...pop(0.35)}>
      <svg viewBox="0 0 24 24" aria-hidden className="ico">
        <path d="M14 3l7 7M17.5 6.5L9 15l-3 0 0-3 8.5-8.5M6 15l-3 3M9 9l2 2M11 7l2 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div>
        <span className="chip-k">Syringe pump</span>
        <b>
          <motion.span key="rate" initial={{ opacity: 0 }} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>●</motion.span> 2.4 mL/h
        </b>
      </div>
    </motion.div>
  )
}

/* ---------- developer props ---------- */

const CODE = [
  [['k', 'const '], ['v', 'rate'], ['p', ' = (dose * kg * '], ['n', '60'], ['p', ') / conc']],
  [['k', 'if '], ['p', '(rate < '], ['n', '0.1'], ['p', ') '], ['f', 'warn'], ['p', '('], ['s', "'rate too slow'"], ['p', ')']],
  [['f', 'printCard'], ['p', '({ rate, patient, '], ['v', 'version'], ['p', ' })']],
]
const CODE_LEN = CODE.map((l) => l.reduce((n, [, t]) => n + t.length, 0))

function Editor() {
  const reduce = useReducedMotion()
  const total = CODE_LEN.reduce((a, b) => a + b, 0)
  const [n, setN] = useState(reduce ? total : 0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setN((v) => (v >= total ? v : v + 1)), 32)
    return () => clearInterval(id)
  }, [reduce, total])

  // the caret sits on the line currently being typed (or the last line once done)
  let caretLine = CODE.length - 1
  for (let i = 0, sum = 0; i < CODE.length; i++) { sum += CODE_LEN[i]; if (n < sum) { caretLine = i; break } }
  let left = n
  return (
    <motion.div className="prop editor" {...pop(0.15)}>
      <div className="ed-top">
        <i /><i /><i />
        <span>pedidrip / rate.js</span>
      </div>
      <pre>
        {CODE.map((line, li) => {
          let budget = Math.max(0, Math.min(left, CODE_LEN[li]))
          left -= CODE_LEN[li]
          return (
            <div key={li} className="ln">
              <span className="no">{li + 1}</span>
              <code>
                {line.map(([cls, txt], ti) => {
                  const part = txt.slice(0, Math.max(0, budget))
                  budget -= txt.length
                  return part ? <span key={ti} className={`t-${cls}`}>{part}</span> : null
                })}
                {li === caretLine && <span className="caret" />}
              </code>
            </div>
          )
        })}
      </pre>
    </motion.div>
  )
}

function Build() {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(!!reduce)
  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setDone(true), 2600)
    return () => clearTimeout(t)
  }, [reduce])
  return (
    <motion.div className="prop chip build" {...pop(0.35)}>
      {done ? (
        <motion.svg key="ok" viewBox="0 0 24 24" className="ico ok" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }} aria-hidden>
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      ) : (
        <motion.span key="spin" className="spin" animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }} />
      )}
      <div>
        <span className="chip-k">PWA build</span>
        <b>{done ? 'Offline ready' : 'Building…'}</b>
      </div>
    </motion.div>
  )
}

/* ---------- backdrops ---------- */
// Each mode gets its own quiet backdrop behind the photo: an ECG strip for the ward, a code grid for the keyboard.

const BG_CODE = [
  'const dose = weightKg * mcgPerKgMin',
  'export function rate({ dose, conc })',
  'if (!navigator.onLine) useCache()',
  "label.print({ size: '60x90' })",
  'score = news2(vitals)',
  'await sync(referral, hospital)',
  'table.version = "2026.09.06c"',
  'return Math.round(rate * 10) / 10',
]

function NurseScene() {
  const beat = 'l26 0 q8 -12 16 0 l12 0 l7 9 l9 -70 l10 86 l7 -25 l14 0 q12 -20 24 0 l30 0'
  return (
    <>
      <div className="sc-grid ecg-grid" />
      <motion.svg className="sc-trace" viewBox="0 0 1240 200" preserveAspectRatio="none" aria-hidden
        animate={{ x: ['0%', '-50%'] }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}>
        <path d={`M0 120 ${Array(8).fill(beat).join(" ")}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      </motion.svg>
      <span className="bokeh b1" /><span className="bokeh b2" /><span className="bokeh b3" />
      <svg className="sc-cross" viewBox="0 0 24 24" aria-hidden><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor" /></svg>
    </>
  )
}

function DevScene() {
  return (
    <>
      <div className="sc-grid dot-grid" />
      <motion.pre className="sc-code" aria-hidden animate={{ y: ['0%', '-50%'] }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}>
        {[...BG_CODE, ...BG_CODE].join('\n')}
      </motion.pre>
      <span className="sc-brace l">{'{'}</span>
      <span className="sc-brace r">{'}'}</span>
      <span className="bokeh b1" /><span className="bokeh b2" />
    </>
  )
}

/* ---------- portrait ---------- */

export default function PersonaPortrait({ src, alt }) {
  const reduce = useReducedMotion()
  const [mode, setMode] = useState('nurse')
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0)   // restarts the progress bar when the user picks a mode

  useEffect(() => {
    if (reduce || paused) return
    const t = setTimeout(() => setMode((m) => (m === 'nurse' ? 'dev' : 'nurse')), CYCLE)
    return () => clearTimeout(t)
  }, [mode, paused, reduce, tick])

  const m = MODES[mode]
  const pick = (k) => {
    setMode(k)
    setTick((t) => t + 1)
  }

  return (
    <motion.figure
      className={`persona ${mode}`}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease, delay: 0.15 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="frame">
        <div className="tint" />
        <AnimatePresence initial={false}>
          <motion.div key={mode} className={`scene ${mode}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
            {mode === 'nurse' ? <NurseScene /> : <DevScene />}
          </motion.div>
        </AnimatePresence>
        <motion.img
          src={src}
          alt={alt}
          width="520"
          height="1000"
          animate={{ scale: mode === 'nurse' ? 1 : 1.035, x: mode === 'nurse' ? 0 : -6 }}
          transition={{ duration: 1.2, ease }}
        />
      </div>

      <div className="switch" role="tablist" aria-label="Show me as">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? 'on' : ''} onClick={() => pick(k)}>
            {mode === k && <motion.span layoutId="persona-pill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="lbl">{v.label}</span>
          </button>
        ))}
        {!reduce && (
          <motion.span
            key={mode + tick + paused}
            className="progress"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused ? 0 : 1 }}
            transition={{ duration: paused ? 0.2 : CYCLE / 1000, ease: 'linear' }}
          />
        )}
      </div>

      <AnimatePresence mode="wait">
        {mode === 'nurse' ? (
          <motion.div key="nurse" className="props">
            <Monitor />
            <Pump />
          </motion.div>
        ) : (
          <motion.div key="dev" className="props">
            <Editor />
            <Build />
          </motion.div>
        )}
      </AnimatePresence>

      <figcaption className="badge" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
            <span className="badge-k">{m.badgeK}</span>
            <b>{m.badgeT}</b>
            <span className="badge-s">{m.badgeS}</span>
          </motion.div>
        </AnimatePresence>
      </figcaption>
    </motion.figure>
  )
}
