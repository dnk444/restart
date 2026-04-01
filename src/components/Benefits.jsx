import { motion } from 'framer-motion'

const BENEFITS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    ),
    title: 'Reduci munca manuală',
    desc:  'Identifici și elimini sarcinile repetitive cu instrumente AI aplicate direct în fluxul tău de lucru.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07M8.46 8.46a5 5 0 0 0 0 7.07"/>
      </svg>
    ),
    title: 'Aplici AI în domeniul tău',
    desc:  'Conținut specific pentru industria ta, nu cursuri generice. Fiecare exemplu vine din realitatea ta profesională.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10M18 20V4M6 20v-4"/>
      </svg>
    ),
    title: 'Devii mai eficient',
    desc:  'Ore recuperate zilnic prin procese mai rapide și mai inteligente, cu impact direct asupra rezultatelor.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Îți crești competitivitatea',
    desc:  'Profesioniștii care adoptă AI acum câștigă un avantaj real și durabil față de cei care amână.',
  },
]

export default function Benefits() {
  return (
    <section id="beneficii" className="relative z-10 py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-white">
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
          <p className="overline mb-4">Beneficii</p>
          <h2
            className="font-heading font-bold text-[#0f172a]"
            style={{
              fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              maxWidth: '520px',
            }}
          >
            Ce câștigi concret prin RestartSchool?
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -1 }}
              className="surface flex flex-col gap-5 px-5 py-6 cursor-default"
              style={{ borderRadius: '16px' }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(0,198,189,0.08)',
                  border: '1px solid rgba(0,198,189,0.14)',
                  color: '#00c6bd',
                }}
              >
                {b.icon}
              </div>

              <div>
                <h3
                  className="font-heading font-semibold text-[#0f172a] mb-2"
                  style={{ fontSize: '0.92rem', letterSpacing: '-0.015em', lineHeight: 1.35 }}
                >
                  {b.title}
                </h3>
                <p
                  className="font-body"
                  style={{ fontSize: '0.85rem', lineHeight: 1.70, color: '#475569' }}
                >
                  {b.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
