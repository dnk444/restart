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
    <section className="relative z-10 flex items-center pt-10 pb-28 px-6 md:px-12 lg:px-20 overflow-hidden">

      {/* Bottom teal glow gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 280,
          background: 'linear-gradient(to top, rgba(0,198,189,0.13) 0%, rgba(0,198,189,0.05) 40%, transparent 100%)',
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
            className="font-heading font-bold text-white mb-7"
            style={{
              fontSize: 'clamp(3.2rem, 6.5vw, 5.8rem)',
              lineHeight: 1.04,
              letterSpacing: '-0.04em',
            }}
          >
            Învață să fii<br />
            eficient cu{' '}
            <span
              className="text-teal"
              style={{ textShadow: '0 0 48px rgba(0,198,189,0.38)' }}
            >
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
              color: 'rgba(255,255,255,0.45)',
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
                color: '#080f1c',
                boxShadow: '0 0 32px rgba(0,198,189,0.20)',
                letterSpacing: '-0.01em',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#00d4cb'
                e.currentTarget.style.boxShadow = '0 0 44px rgba(0,198,189,0.32)'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#00c6bd'
                e.currentTarget.style.boxShadow = '0 0 32px rgba(0,198,189,0.20)'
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
                color: 'rgba(255,255,255,0.24)',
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
