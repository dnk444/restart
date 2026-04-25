import { motion, AnimatePresence } from 'framer-motion'
import {
  HoverSlider,
  HoverSliderConsumer,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from './ui/animated-slideshow'

// Same 4 benefits as before — content preserved verbatim, just enriched with
// an image per benefit (used by the new hover-slider visual).
const BENEFITS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
    ),
    title: 'Reduci munca manuală',
    desc:  'Identifici și elimini sarcinile repetitive cu instrumente AI aplicate direct în fluxul tău de lucru.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1600&auto=format&fit=crop',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10M18 20V4M6 20v-4"/>
      </svg>
    ),
    title: 'Devii mai eficient',
    desc:  'Ore recuperate zilnic prin procese mai rapide și mai inteligente, cu impact direct asupra rezultatelor.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1600&auto=format&fit=crop',
  },
]

export default function Benefits() {
  return (
    <section id="beneficii" className="relative z-10 py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="section-divider mb-14" />

        {/* Header — identical content to before */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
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

        {/* Hover-slider replaces the static 4-card grid.
            Titles read top-down on the left; image + description for the
            currently-hovered benefit appears on the right. All benefit copy
            is preserved (title + desc + icon). */}
        <HoverSlider className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">

          {/* ── Left: hover-stagger benefit titles + active description ── */}
          <div>
            <ul className="flex flex-col gap-3 md:gap-4">
              {BENEFITS.map((b, i) => (
                <li key={b.title} className="flex items-center">
                  <TextStaggerHover
                    index={i}
                    text={b.title}
                    className="cursor-pointer font-heading font-bold text-[#0f172a] tracking-tighter"
                    style={{
                      fontSize: 'clamp(1.55rem, 3vw, 2.4rem)',
                      lineHeight: 1.12,
                      letterSpacing: '-0.025em',
                    }}
                  />
                </li>
              ))}
            </ul>

            {/* Active benefit description — preserves the original `desc` field */}
            <HoverSliderConsumer>
              {(activeIndex) => (
                <div className="mt-8 min-h-[88px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-start gap-4"
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: 'rgba(0,198,189,0.08)',
                          border: '1px solid rgba(0,198,189,0.14)',
                          color: '#00c6bd',
                        }}
                      >
                        {BENEFITS[activeIndex].icon}
                      </div>
                      <p
                        className="font-body"
                        style={{
                          fontSize: '0.96rem',
                          lineHeight: 1.72,
                          color: '#475569',
                          maxWidth: '440px',
                        }}
                      >
                        {BENEFITS[activeIndex].desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </HoverSliderConsumer>
          </div>

          {/* ── Right: image preview that swaps via clip-path on hover ── */}
          <HoverSliderImageWrap className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] w-full max-w-[520px] mx-auto rounded-[26px] overflow-hidden border border-black/[0.06] shadow-[0_18px_60px_rgba(0,0,0,0.10)]">
            {BENEFITS.map((b, i) => (
              <HoverSliderImage
                key={b.title}
                index={i}
                imageUrl={b.image}
                src={b.image}
                alt={b.title}
                className="size-full object-cover"
                loading="eager"
                decoding="async"
              />
            ))}
          </HoverSliderImageWrap>

        </HoverSlider>

      </div>
    </section>
  )
}
