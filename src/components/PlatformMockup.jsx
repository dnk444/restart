import { motion } from 'framer-motion'

const MODULES = [
  { title: 'Intro AI',     done: true,  active: false },
  { title: 'Prompturi',    done: true,  active: false },
  { title: 'Automatizare', done: false, active: true  },
  { title: 'GPT Avansat',  done: false, active: false },
  { title: 'Fluxuri AI',   done: false, active: false },
]

const CheckIcon = () => (
  <svg width="7" height="6" viewBox="0 0 12 10" fill="none">
    <polyline points="1 5 5 9 11 1" stroke="white" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function PlatformMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid rgba(0,198,189,0.14)',
        boxShadow: [
          '0 0 50px rgba(0,198,189,0.07)',
          '0 32px 72px rgba(0,0,0,0.58)',
          'inset 0 1px 0 rgba(255,255,255,0.05)',
        ].join(', '),
        userSelect: 'none',
      }}
    >

      {/* ── Browser chrome ─────────────────────────── */}
      <div style={{
        height: 36,
        background: '#070d1a',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 14,
        paddingRight: 14,
        gap: 6,
      }}>
        {/* Traffic lights */}
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#ff5757', opacity: 0.85, flexShrink: 0 }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', flexShrink: 0 }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', flexShrink: 0 }} />

        {/* URL bar */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <div style={{
            padding: '3px 16px',
            borderRadius: 5,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
            fontSize: '0.59rem',
            color: 'rgba(255,255,255,0.25)',
            fontFamily: 'Source Sans 3',
            letterSpacing: '0.02em',
          }}>
            app.restartschool.ro/curs/ai-aplicat
          </div>
        </div>
      </div>

      {/* ── App layout ────────────────────────────── */}
      <div style={{ display: 'flex', height: 258 }}>

        {/* Left sidebar — module list */}
        <div style={{
          width: 130,
          background: '#070d1a',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          paddingTop: 14,
          flexShrink: 0,
        }}>
          <p style={{
            fontFamily: 'Source Sans 3',
            fontSize: '0.55rem',
            textTransform: 'uppercase',
            letterSpacing: '0.10em',
            color: 'rgba(255,255,255,0.22)',
            padding: '0 13px',
            marginBottom: 10,
          }}>
            Module
          </p>

          {MODULES.map((m, i) => (
            <div
              key={m.title}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 13px',
                background: m.active ? 'rgba(0,198,189,0.07)' : 'transparent',
                borderLeft: `2px solid ${m.active ? '#00c6bd' : 'transparent'}`,
              }}
            >
              {/* Status circle */}
              <div style={{
                width: 15, height: 15,
                borderRadius: '50%',
                flexShrink: 0,
                background: m.done
                  ? '#00c6bd'
                  : m.active
                    ? 'rgba(0,198,189,0.14)'
                    : 'rgba(255,255,255,0.06)',
                border: m.done
                  ? 'none'
                  : `1px solid ${m.active ? 'rgba(0,198,189,0.42)' : 'rgba(255,255,255,0.11)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {m.done && <CheckIcon />}
                {m.active && (
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#00c6bd' }} />
                )}
              </div>

              <span style={{
                fontFamily: 'Lexend',
                fontSize: '0.63rem',
                fontWeight: m.active ? 600 : 400,
                color: m.done
                  ? 'rgba(255,255,255,0.38)'
                  : m.active
                    ? '#fff'
                    : 'rgba(255,255,255,0.28)',
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}>
                {m.title}
              </span>
            </div>
          ))}
        </div>

        {/* Right: lesson content */}
        <div style={{
          flex: 1,
          padding: '16px 18px',
          background: '#091120',
          overflow: 'hidden',
        }}>

          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 10 }}>
            <span style={{
              fontFamily: 'Source Sans 3',
              fontSize: '0.57rem',
              color: '#00c6bd',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
            }}>Modul 3</span>
            <span style={{ color: 'rgba(255,255,255,0.18)', fontSize: '0.55rem' }}>›</span>
            <span style={{
              fontFamily: 'Source Sans 3',
              fontSize: '0.57rem',
              color: 'rgba(255,255,255,0.28)',
            }}>Lecția 2 din 6</span>
          </div>

          {/* Lesson title */}
          <h4 style={{
            fontFamily: 'Lexend',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 1.28,
            marginBottom: 14,
          }}>
            Automatizare cu AI<br />în fluxul tău de lucru
          </h4>

          {/* Progress bar */}
          <div style={{ marginBottom: 14 }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 5,
            }}>
              <span style={{
                fontFamily: 'Source Sans 3',
                fontSize: '0.56rem',
                color: 'rgba(255,255,255,0.28)',
              }}>Progres modul</span>
              <span style={{
                fontFamily: 'Lexend',
                fontSize: '0.56rem',
                fontWeight: 600,
                color: '#00c6bd',
              }}>62%</span>
            </div>
            <div style={{
              height: 3,
              borderRadius: 2,
              background: 'rgba(255,255,255,0.06)',
            }}>
              <motion.div
                initial={{ width: '0%' }}
                whileInView={{ width: '62%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.7, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #00c6bd 0%, rgba(0,198,189,0.60) 100%)',
                  borderRadius: 2,
                }}
              />
            </div>
          </div>

          {/* Lesson card */}
          <div style={{
            background: 'rgba(255,255,255,0.025)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 8,
            padding: '10px 12px',
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}>
            <div style={{
              width: 28, height: 28,
              borderRadius: 7,
              background: 'rgba(0,198,189,0.08)',
              border: '1px solid rgba(0,198,189,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="#00c6bd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{
                fontFamily: 'Lexend',
                fontSize: '0.64rem',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.82)',
                marginBottom: 3,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}>
                Instrument AI: ChatGPT
              </p>
              <p style={{
                fontFamily: 'Source Sans 3',
                fontSize: '0.55rem',
                color: 'rgba(255,255,255,0.28)',
              }}>
                18 min · Nivel mediu
              </p>
            </div>
          </div>

          {/* CTA */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 14px',
            background: '#00c6bd',
            borderRadius: 7,
          }}>
            <span style={{
              fontFamily: 'Lexend',
              fontSize: '0.63rem',
              fontWeight: 600,
              color: '#080f1c',
            }}>Continuă lecția</span>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none"
              stroke="#080f1c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>

        </div>
      </div>

      {/* ── AI assistant bar ──────────────────── */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.04)',
        padding: '9px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        background: 'rgba(0,198,189,0.022)',
      }}>
        <motion.div
          style={{
            width: 22, height: 22,
            borderRadius: '50%',
            background: 'rgba(0,198,189,0.11)',
            border: '1px solid rgba(0,198,189,0.22)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
          animate={{
            boxShadow: [
              '0 0 0px rgba(0,198,189,0)',
              '0 0 9px rgba(0,198,189,0.55)',
              '0 0 0px rgba(0,198,189,0)',
            ],
          }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00c6bd' }} />
        </motion.div>

        <span style={{
          fontFamily: 'Source Sans 3',
          fontSize: '0.61rem',
          color: 'rgba(255,255,255,0.33)',
          fontStyle: 'italic',
        }}>
          "Cum aplic asta în domeniul meu?" — Întreabă AI-ul oricând
        </span>
      </div>

    </motion.div>
  )
}
