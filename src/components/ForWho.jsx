import { motion } from 'framer-motion'

const AUDIENCE = [
  {
    title: 'Profesioniști',
    desc:  'Angajați care vor să devină mai valoroși și mai eficienți în rolul lor actual.',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
  },
  {
    title: 'Freelanceri',
    desc:  'Liber-profesioniști care livrează mai mult, în mai puțin timp, cu aceeași calitate.',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    title: 'Antreprenori',
    desc:  'Fondatori și manageri care vor să scaleze fără să mărească echipa sau costurile.',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
  },
  {
    title: 'Echipe',
    desc:  'Grupuri care vor să adopte AI uniform și să lucreze mai inteligent împreună.',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
]

export default function ForWho() {
  return (
    <section id="pentru-cine" className="relative z-10 py-20 md:py-28 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        <div className="section-divider mb-14" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <p className="overline mb-4">Audiență</p>
          <h2
            className="font-heading font-bold text-white"
            style={{
              fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              maxWidth: '520px',
            }}
          >
            Pentru cine este construit RestartSchool?
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AUDIENCE.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -1 }}
              className="surface flex flex-col px-5 py-6 cursor-default"
              style={{ borderRadius: '16px' }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-5 flex-shrink-0"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.46)',
                }}
              >
                {a.icon}
              </div>

              <h3
                className="font-heading font-semibold text-white mb-2"
                style={{ fontSize: '0.92rem', letterSpacing: '-0.015em' }}
              >
                {a.title}
              </h3>
              <p
                className="font-body"
                style={{ fontSize: '0.85rem', lineHeight: 1.70, color: 'rgba(255,255,255,0.38)' }}
              >
                {a.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
