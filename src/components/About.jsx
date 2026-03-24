import { motion } from 'framer-motion'
import PlatformMockup from './PlatformMockup'

const PILLARS = [
  {
    num:   '01',
    label: 'Aplicat',
    desc:  'Fiecare curs este construit în jurul situațiilor reale din domeniul tău, nu pe teorie abstractă.',
  },
  {
    num:   '02',
    label: 'Structurat',
    desc:  'Programe clare, cu obiective măsurabile și progres vizibil de la prima lecție.',
  },
  {
    num:   '03',
    label: 'Eficient',
    desc:  'Înveți ce contează, în cât mai puțin timp, cu rezultate aplicabile imediat.',
  },
]

export default function About() {
  return (
    <section id="despre" className="relative z-10 pt-20 pb-4 md:pt-4 md:pb-4 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        <div className="section-divider mb-14" />

        {/* Split layout: text left, mockup right */}
        <div className="grid lg:grid-cols-[1fr_420px] gap-16 xl:gap-24 items-center">

          {/* ── Left: text + pillars ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="overline mb-5">Ce este RestartSchool?</p>
            <h2
              className="font-heading font-bold text-white mb-6"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)',
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
              }}
            >
              O platformă educațională construită pentru{' '}
              <span className="text-teal" style={{ textShadow: '0 0 28px rgba(0,198,189,0.28)' }}>
                rezultate practice
              </span>
            </h2>
            <p
              className="font-body mb-12"
              style={{
                fontSize: '1.02rem',
                lineHeight: 1.75,
                color: 'rgba(255,255,255,0.46)',
                maxWidth: '480px',
              }}
            >
              RestartSchool este o platformă de cursuri online specializate în
              inteligența artificială aplicată — conținut creat specific pentru
              profesioniști care vor să lucreze mai inteligent, nu mai mult.
            </p>

            {/* Pillars — compact list */}
            <div className="flex flex-col gap-0">
              {PILLARS.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.50, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 16,
                    padding: '16px 0',
                    borderTop: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Source Sans 3',
                      fontSize: '0.64rem',
                      fontWeight: 500,
                      color: 'rgba(0,198,189,0.50)',
                      letterSpacing: '0.08em',
                      paddingTop: 3,
                      flexShrink: 0,
                      width: 20,
                    }}
                  >
                    {p.num}
                  </span>
                  <div>
                    <p
                      className="font-heading font-semibold text-white"
                      style={{ fontSize: '0.96rem', letterSpacing: '-0.02em', marginBottom: 4 }}
                    >
                      {p.label}
                    </p>
                    <p
                      className="font-body"
                      style={{ fontSize: '0.88rem', lineHeight: 1.68, color: 'rgba(255,255,255,0.40)' }}
                    >
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: platform mockup ───────────────────── */}
          <div className="hidden lg:block">
            <PlatformMockup />
          </div>

        </div>

      </div>
    </section>
  )
}
