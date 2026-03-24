import { motion } from 'framer-motion'

/* ── Visual 1: Lesson player + AI chat ──────────── */
function LessonPlayerMockup() {
  return (
    <div style={{
      height: '100%',
      minHeight: 440,
      borderRadius: 16,
      overflow: 'hidden',
      border: '1px solid rgba(0,198,189,0.13)',
      background: '#070d1a',
      boxShadow: [
        '0 0 40px rgba(0,198,189,0.07)',
        '0 24px 64px rgba(0,0,0,0.55)',
        'inset 0 1px 0 rgba(255,255,255,0.05)',
      ].join(', '),
      display: 'flex',
      flexDirection: 'column',
      userSelect: 'none',
    }}>

      {/* ── Video player area ─────────────────── */}
      <div style={{
        flex: '0 0 56%',
        background: '#040810',
        position: 'relative',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>

        {/* Subtle scanline texture */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.055) 3px, rgba(0,0,0,0.055) 4px)',
        }} />

        {/* Ambient teal glow from center */}
        <div style={{
          position: 'absolute',
          width: 160, height: 160,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,198,189,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Faint code/content lines in background */}
        <div style={{
          position: 'absolute', top: 18, left: 20,
          display: 'flex', flexDirection: 'column', gap: 7, opacity: 0.20,
        }}>
          {[72, 50, 62, 40, 55].map((w, i) => (
            <div key={i} style={{ height: 5, width: `${w}%`, background: 'rgba(255,255,255,0.18)', borderRadius: 3 }} />
          ))}
        </div>

        {/* Play button */}
        <motion.div
          animate={{
            boxShadow: [
              '0 0 0px rgba(0,198,189,0)',
              '0 0 28px rgba(0,198,189,0.55)',
              '0 0 0px rgba(0,198,189,0)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 54, height: 54, borderRadius: '50%',
            background: 'rgba(0,198,189,0.12)',
            border: '1.5px solid rgba(0,198,189,0.48)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#00c6bd" aria-hidden="true">
            <polygon points="6,3 20,12 6,21" />
          </svg>
        </motion.div>

        {/* Bottom overlay: lesson meta + progress */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '24px 16px 12px',
          background: 'linear-gradient(to top, rgba(4,8,16,0.95) 0%, transparent 100%)',
        }}>
          <p style={{
            fontFamily: 'Source Sans 3', fontSize: '0.54rem',
            color: '#00c6bd', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 5,
          }}>
            Modul 3 · Lecția 2
          </p>
          <p style={{
            fontFamily: 'Lexend', fontSize: '0.84rem', fontWeight: 600,
            color: 'rgba(255,255,255,0.90)', lineHeight: 1.28,
          }}>
            Automatizare cu AI în fluxul tău de lucru
          </p>

          {/* Time bar */}
          <div style={{ marginTop: 10, height: 2, background: 'rgba(255,255,255,0.07)', borderRadius: 2 }}>
            <div style={{ width: '38%', height: '100%', background: '#00c6bd', borderRadius: 2 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
            <span style={{ fontFamily: 'Source Sans 3', fontSize: '0.52rem', color: 'rgba(255,255,255,0.25)' }}>14:22</span>
            <span style={{ fontFamily: 'Source Sans 3', fontSize: '0.52rem', color: 'rgba(255,255,255,0.25)' }}>38:00</span>
          </div>
        </div>
      </div>

      {/* ── AI assistant chat ──────────────────── */}
      <div style={{ flex: 1, padding: '13px 15px', display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <motion.div
            animate={{ boxShadow: ['0 0 0px rgba(0,198,189,0)', '0 0 8px rgba(0,198,189,0.55)', '0 0 0px rgba(0,198,189,0)'] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: 18, height: 18, borderRadius: '50%',
              background: 'rgba(0,198,189,0.10)', border: '1px solid rgba(0,198,189,0.28)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}
          >
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#00c6bd' }} />
          </motion.div>
          <span style={{ fontFamily: 'Source Sans 3', fontSize: '0.54rem', textTransform: 'uppercase', letterSpacing: '0.09em', color: 'rgba(0,198,189,0.50)' }}>
            Asistent AI
          </span>
        </div>

        {/* User bubble */}
        <div style={{
          alignSelf: 'flex-end',
          background: 'rgba(0,198,189,0.09)',
          border: '1px solid rgba(0,198,189,0.20)',
          borderRadius: '10px 10px 2px 10px',
          padding: '7px 11px', maxWidth: '82%',
        }}>
          <p style={{ fontFamily: 'Source Sans 3', fontSize: '0.60rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.5 }}>
            Cum aplic asta în domeniul meu?
          </p>
        </div>

        {/* AI bubble */}
        <div style={{
          alignSelf: 'flex-start',
          background: 'rgba(255,255,255,0.025)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '2px 10px 10px 10px',
          padding: '7px 11px', maxWidth: '90%',
        }}>
          <p style={{ fontFamily: 'Source Sans 3', fontSize: '0.60rem', color: 'rgba(255,255,255,0.52)', lineHeight: 1.58 }}>
            Poți folosi ChatGPT pentru a automatiza rapoartele săptămânale. Iată un prompt specific pentru domeniul tău...
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── Visual 2: Prompt in action ──────────────────── */
function PromptMockup() {
  return (
    <div style={{
      flex: 1,
      borderRadius: 14,
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.07)',
      borderTopColor: 'rgba(255,255,255,0.10)',
      borderLeftColor: 'rgba(0,198,189,0.14)',
      background: '#070d1a',
      boxShadow: [
        '0 0 24px rgba(0,198,189,0.05)',
        '0 14px 36px rgba(0,0,0,0.48)',
        'inset 0 1px 0 rgba(255,255,255,0.04)',
      ].join(', '),
      padding: '14px 15px',
      display: 'flex',
      flexDirection: 'column',
      gap: 9,
      userSelect: 'none',
    }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <div style={{
          width: 22, height: 22, borderRadius: 6,
          background: 'rgba(0,198,189,0.09)', border: '1px solid rgba(0,198,189,0.22)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00c6bd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
          </svg>
        </div>
        <span style={{ fontFamily: 'Lexend', fontSize: '0.65rem', fontWeight: 600, color: 'rgba(255,255,255,0.72)' }}>
          Prompt live
        </span>
      </div>

      {/* Prompt input */}
      <div style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 8,
        padding: '9px 11px',
      }}>
        <p style={{
          fontFamily: 'Source Sans 3', fontSize: '0.60rem',
          color: 'rgba(255,255,255,0.48)', lineHeight: 1.60, fontStyle: 'italic',
        }}>
          „Scrie un email de follow-up profesional după o întâlnire de vânzare — ton cald, direct, cu next step clar."
        </p>
      </div>

      {/* Arrow */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(0,198,189,0.38)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>

      {/* AI output */}
      <div style={{
        background: 'rgba(0,198,189,0.04)',
        border: '1px solid rgba(0,198,189,0.12)',
        borderRadius: 8,
        padding: '9px 11px',
        flex: 1,
      }}>
        <p style={{
          fontFamily: 'Source Sans 3', fontSize: '0.58rem',
          color: 'rgba(255,255,255,0.42)', lineHeight: 1.68,
        }}>
          <span style={{ color: 'rgba(255,255,255,0.68)' }}>Subiect:</span> Mulțumesc pentru timpul acordat<br /><br />
          Bună ziua, Andrei,<br />
          A fost o plăcere să discutăm despre nevoile echipei tale. Ca next step, propun...
        </p>
      </div>
    </div>
  )
}

/* ── Visual 3: Progress & skill tags ─────────────── */
function ProgressMockup() {
  const modules = [
    { label: 'Intro AI',      pct: 100, done: true },
    { label: 'Prompturi',     pct: 100, done: true },
    { label: 'Automatizare',  pct: 62,  done: false },
  ]
  const skills = ['Prompting', 'Automatizare', 'GPT Avansat']

  return (
    <div style={{
      flex: 1,
      borderRadius: 14,
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.07)',
      borderTopColor: 'rgba(255,255,255,0.10)',
      borderLeftColor: 'rgba(0,198,189,0.14)',
      background: '#070d1a',
      boxShadow: [
        '0 0 24px rgba(0,198,189,0.05)',
        '0 14px 36px rgba(0,0,0,0.48)',
        'inset 0 1px 0 rgba(255,255,255,0.04)',
      ].join(', '),
      padding: '14px 15px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      userSelect: 'none',
    }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'Lexend', fontSize: '0.65rem', fontWeight: 600, color: 'rgba(255,255,255,0.72)' }}>
          Progresul tău
        </span>
        <span style={{ fontFamily: 'Source Sans 3', fontSize: '0.56rem', color: '#00c6bd' }}>
          62% complet
        </span>
      </div>

      {/* Module progress rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {modules.map((m) => (
          <div key={m.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{
                fontFamily: 'Source Sans 3', fontSize: '0.58rem',
                color: m.done ? 'rgba(255,255,255,0.38)' : 'rgba(255,255,255,0.65)',
              }}>
                {m.label}
              </span>
              <span style={{
                fontFamily: 'Source Sans 3', fontSize: '0.55rem',
                color: m.done ? 'rgba(0,198,189,0.65)' : 'rgba(255,255,255,0.32)',
              }}>
                {m.pct}%
              </span>
            </div>
            <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
              <motion.div
                initial={{ width: '0%' }}
                whileInView={{ width: `${m.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.4 + modules.indexOf(m) * 0.12, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: m.done
                    ? '#00c6bd'
                    : 'linear-gradient(90deg, #00c6bd 0%, rgba(0,198,189,0.55) 100%)',
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Skill tags */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 4 }}>
        {skills.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.7 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'Source Sans 3', fontSize: '0.54rem',
              padding: '3px 9px', borderRadius: 99,
              background: 'rgba(0,198,189,0.08)',
              border: '1px solid rgba(0,198,189,0.22)',
              color: 'rgba(0,198,189,0.72)',
              letterSpacing: '0.02em',
            }}
          >
            {s}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

/* ── Main section ────────────────────────────────── */
export default function VisualSection() {
  return (
    <section className="relative z-10 py-20 md:py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        <div className="section-divider mb-14" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.60, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
          style={{ maxWidth: 560 }}
        >
          <p className="overline mb-4">Cum arată platforma</p>
          <h2
            className="font-heading font-bold text-white mb-4"
            style={{
              fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
              lineHeight: 1.14,
              letterSpacing: '-0.03em',
            }}
          >
            Cum arată învățarea pe{' '}
            <span className="text-teal" style={{ textShadow: '0 0 24px rgba(0,198,189,0.28)' }}>
              RestartSchool
            </span>
          </h2>
          <p
            className="font-body"
            style={{ fontSize: '0.98rem', lineHeight: 1.72, color: 'rgba(255,255,255,0.42)' }}
          >
            Lecții practice, exemple reale și instrumente AI aplicate direct în muncă.
          </p>
        </motion.div>

        {/* Asymmetric grid: [large] [small / small] */}
        <div className="grid lg:grid-cols-[3fr_2fr] gap-5 items-stretch">

          {/* ── Left: large lesson player ──────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.015 }}
            style={{ height: '100%', transition: 'box-shadow 0.25s ease' }}
          >
            <LessonPlayerMockup />
          </motion.div>

          {/* ── Right: two stacked cards ─────────────── */}
          <div className="flex flex-col gap-5" style={{ minHeight: 440 }}>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.018 }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
            >
              <PromptMockup />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.018 }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
            >
              <ProgressMockup />
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  )
}
