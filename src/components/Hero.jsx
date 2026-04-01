import { motion } from 'framer-motion'
import HeroLearningPath from './HeroLearningPath'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.10, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}
const HERO_LEARNING_PATH_SCALE = 1.2

export default function Hero() {
  return (
    <section className="relative z-10 flex items-center pt-10 pb-28 px-6 md:px-12 lg:px-20 overflow-hidden bg-white">

      {/* Subtle bottom teal hint */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 180,
          background: 'linear-gradient(to top, rgba(0,198,189,0.04) 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[minmax(0,1fr)_auto] gap-20 items-center">

        {/* ── Left ─────────────────────────────────────── */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >

          {/* H1 */}
          <motion.h1
            variants={item}
            className="font-heading font-bold text-[#0f172a] mb-7"
            style={{
              fontSize: 'clamp(3.2rem, 6.5vw, 5.8rem)',
              lineHeight: 1.04,
              letterSpacing: '-0.04em',
            }}
          >
            Învață să fii<br />
            eficient cu{' '}
            <span className="text-teal">
              AI
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="font-body mb-10"
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.75,
              color: '#475569',
              maxWidth: '440px',
            }}
          >
            Cursuri online gândite pentru domeniul tău — reduci
            munca manuală, câștigi timp și devii mai competitiv
            în fața colegilor care amână.
          </motion.p>

          {/* CTA + trust line */}
          <motion.div variants={item} className="flex flex-col items-start gap-4">
            <a
              href="#despre"
              className="inline-flex items-center gap-2.5 font-heading font-semibold rounded-xl transition-all duration-200"
              style={{
                fontSize: '0.88rem',
                padding: '13px 26px',
                background: '#00c6bd',
                color: '#ffffff',
                boxShadow: '0 4px 20px rgba(0,198,189,0.28)',
                letterSpacing: '-0.01em',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#00b3ab'
                e.currentTarget.style.boxShadow = '0 6px 28px rgba(0,198,189,0.36)'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#00c6bd'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,198,189,0.28)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Descoperă platforma
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            <p
              className="font-body"
              style={{
                fontSize: '0.76rem',
                color: '#94a3b8',
                letterSpacing: '0.06em',
              }}
            >
              Practic · Structurat · Aplicat
            </p>
          </motion.div>

        </motion.div>

        {/* ── Right: learning path ──────────────────────── */}
        <motion.div
          className="hidden lg:flex items-center justify-end"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroLearningPath scale={HERO_LEARNING_PATH_SCALE} />
        </motion.div>

      </div>
    </section>
  )
}
