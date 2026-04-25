import { motion } from 'framer-motion'
import { ImageAccordion } from './ui/interactive-image-accordion'

// Same 4 audiences as before — title, description and icon preserved verbatim;
// each gets a contextual image so the accordion has something to expand into.
const AUDIENCE = [
  {
    id: 'profesionisti',
    title: 'Profesioniști',
    description:
      'Angajați care vor să devină mai valoroși și mai eficienți în rolul lor actual.',
    imageUrl:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1600&auto=format&fit=crop',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
  },
  {
    id: 'freelanceri',
    title: 'Freelanceri',
    description:
      'Liber-profesioniști care livrează mai mult, în mai puțin timp, cu aceeași calitate.',
    imageUrl:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    id: 'antreprenori',
    title: 'Antreprenori',
    description:
      'Fondatori și manageri care vor să scaleze fără să mărească echipa sau costurile.',
    imageUrl:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1600&auto=format&fit=crop',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
  },
  {
    id: 'echipe',
    title: 'Echipe',
    description:
      'Grupuri care vor să adopte AI uniform și să lucreze mai inteligent împreună.',
    imageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop',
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
    <section id="pentru-cine" className="relative z-10 py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto">

        <div className="section-divider mb-14" />

        {/* Header — identical content to before */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <p className="overline mb-4">Audiență</p>
          <h2
            className="font-heading font-bold text-[#0f172a]"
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

        {/* Image-accordion replaces the static 4-card grid. Each audience
            keeps its title, description and icon; on hover/focus the active
            card expands and reveals the description over the image. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <ImageAccordion items={AUDIENCE} defaultActiveIndex={0} />
        </motion.div>

      </div>
    </section>
  )
}
