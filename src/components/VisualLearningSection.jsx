import { motion, useReducedMotion } from 'framer-motion'
import studentImage from '../assets/visual-learning/online-learning.jpg'
import lessonImage from '../assets/visual-learning/coding-practice.jpg'
import aiImage from '../assets/visual-learning/ai-chat-workflow.jpg'
import resultImage from '../assets/visual-learning/real-world-result.jpg'

const sectionIntro = {
  title: 'Cum înveți pe RestartSchool',
  subtitle:
    'Lecții practice, instrumente reale și AI integrat într-o experiență modernă de învățare.',
}

const supportingPoints = [
  'Înveți în ritmul tău',
  'Lucrezi pe exemple reale',
  'AI devine parte din proces',
]

const collageCards = [
  {
    id: 'student',
    image: studentImage,
    alt: 'Cursantă care lucrează și învață online de pe laptop',
    badge: 'Înveți online',
    caption: 'Clar și accesibil',
    accent: 'neutral',
    objectPosition: 'center 30%',
    delay: 0.08,
    floatDelay: 0,
    className:
      'left-4 top-10 h-[250px] w-[72%] sm:left-8 sm:top-12 sm:h-[300px] sm:w-[68%] lg:left-8 lg:top-14 lg:h-[360px] lg:w-[60%] xl:h-[390px] xl:w-[61%] z-20',
  },
  {
    id: 'ai',
    image: aiImage,
    alt: 'Laptop cu asistent AI deschis pe ecran',
    badge: 'AI integrat',
    caption: 'Asistență contextuală',
    accent: 'ai',
    objectPosition: 'center 45%',
    delay: 0.22,
    floatDelay: 0.8,
    className:
      'right-0 top-0 h-[152px] w-[50%] sm:h-[178px] sm:w-[46%] lg:right-2 lg:top-3 lg:h-[208px] lg:w-[41%] xl:h-[224px] xl:w-[40%] z-30',
  },
  {
    id: 'lesson',
    image: lessonImage,
    alt: 'Participant care aplică practic pe laptop în timpul unei lecții',
    badge: 'Lecții reale',
    caption: 'Exerciții practice',
    accent: 'teal',
    objectPosition: 'center 48%',
    delay: 0.34,
    floatDelay: 1.5,
    className:
      'left-0 bottom-16 h-[136px] w-[46%] sm:left-2 sm:bottom-16 sm:h-[158px] sm:w-[42%] lg:left-0 lg:bottom-20 lg:h-[176px] lg:w-[34%] xl:h-[188px] xl:w-[33%] z-30',
  },
  {
    id: 'result',
    image: resultImage,
    alt: 'Monitor cu un rezultat aplicat în lucru folosind AI',
    badge: 'Rezultate',
    caption: 'Aplici în muncă',
    accent: 'rose',
    objectPosition: 'center 40%',
    delay: 0.46,
    floatDelay: 2.2,
    className:
      'right-3 bottom-0 h-[148px] w-[52%] sm:right-7 sm:bottom-2 sm:h-[164px] sm:w-[46%] lg:right-7 lg:bottom-8 lg:h-[170px] lg:w-[38%] xl:h-[184px] xl:w-[37%] z-20',
  },
]

const accentStyles = {
  neutral: {
    border: 'rgba(255,255,255,0.10)',
    glow: 'rgba(255,255,255,0.03)',
    highlight: 'rgba(255,255,255,0.06)',
    pillBackground: 'rgba(8,15,28,0.44)',
    pillBorder: 'rgba(255,255,255,0.10)',
    pillColor: 'rgba(255,255,255,0.70)',
  },
  teal: {
    border: 'rgba(0,198,189,0.18)',
    glow: 'rgba(0,198,189,0.12)',
    highlight: 'rgba(0,198,189,0.10)',
    pillBackground: 'rgba(0,198,189,0.12)',
    pillBorder: 'rgba(0,198,189,0.22)',
    pillColor: '#97f5ef',
  },
  ai: {
    border: 'rgba(0,198,189,0.24)',
    glow: 'rgba(0,198,189,0.18)',
    highlight: 'rgba(0,198,189,0.16)',
    pillBackground: 'rgba(0,198,189,0.16)',
    pillBorder: 'rgba(0,198,189,0.26)',
    pillColor: '#cbfffc',
  },
  rose: {
    border: 'rgba(255,87,87,0.16)',
    glow: 'rgba(255,87,87,0.10)',
    highlight: 'rgba(255,87,87,0.10)',
    pillBackground: 'rgba(255,87,87,0.12)',
    pillBorder: 'rgba(255,87,87,0.18)',
    pillColor: '#ffc6c6',
  },
}

function CollageCard({ card }) {
  const reduceMotion = useReducedMotion()
  const accent = accentStyles[card.accent]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: card.delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? {} : { y: -5, scale: 1.01 }}
      className={`absolute ${card.className}`}
      style={{ willChange: 'transform' }}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 8 + card.floatDelay,
                delay: card.floatDelay,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className="group relative h-full w-full overflow-hidden rounded-[26px]"
        style={{
          border: `1px solid ${accent.border}`,
          background: 'linear-gradient(145deg, rgba(14,27,46,0.90) 0%, rgba(9,16,32,0.98) 100%)',
          boxShadow: [
            '0 22px 58px rgba(0,0,0,0.42)',
            `0 0 24px ${accent.glow}`,
            'inset 0 1px 0 rgba(255,255,255,0.05)',
          ].join(', '),
        }}
      >
        <div className="absolute inset-[1px] overflow-hidden rounded-[25px]">
          <img
            src={card.image}
            alt={card.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
            style={{
              objectPosition: card.objectPosition,
              filter: card.accent === 'ai'
                ? 'brightness(0.70) saturate(0.92) contrast(1.06)'
                : 'brightness(0.75) saturate(0.90) contrast(1.03)',
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background: [
                'linear-gradient(180deg, rgba(8,15,28,0.06) 0%, rgba(8,15,28,0.16) 38%, rgba(8,15,28,0.74) 100%)',
                card.accent === 'ai'
                  ? 'linear-gradient(135deg, rgba(0,198,189,0.18) 0%, transparent 48%, rgba(8,15,28,0.18) 100%)'
                  : card.accent === 'rose'
                    ? 'linear-gradient(135deg, rgba(255,87,87,0.10) 0%, transparent 38%, rgba(8,15,28,0.16) 100%)'
                    : 'linear-gradient(135deg, rgba(33,48,76,0.12) 0%, transparent 42%, rgba(8,15,28,0.14) 100%)',
              ].join(', '),
            }}
          />

          <div
            className="absolute -right-6 top-0 h-24 w-24 rounded-full blur-3xl"
            style={{ background: accent.highlight }}
          />

          <div className="absolute left-4 top-4">
            <span
              className="inline-flex items-center rounded-full px-3 py-1"
              style={{
                fontFamily: 'Source Sans 3',
                fontSize: '0.62rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: accent.pillColor,
                background: accent.pillBackground,
                border: `1px solid ${accent.pillBorder}`,
                backdropFilter: 'blur(10px)',
              }}
            >
              {card.badge}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <p
              className="font-heading font-medium text-white"
              style={{
                fontSize: 'clamp(0.9rem, 1.25vw, 1.02rem)',
                letterSpacing: '-0.02em',
                textShadow: '0 4px 20px rgba(0,0,0,0.45)',
              }}
            >
              {card.caption}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function LearningShowcaseSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="cum-inveti" className="relative z-10 pt-24 pb-24 md:pt-4 md:pb-4 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="section-divider mb-16" />

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[32rem]"
          >
            <p className="overline mb-4">Experiența de învățare</p>
            <h2
              className="font-heading font-bold text-white"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.035em',
                maxWidth: '14ch',
              }}
            >
              {sectionIntro.title}
            </h2>

            <p
              className="font-body mt-5"
              style={{
                fontSize: '1rem',
                lineHeight: 1.8,
                color: 'rgba(255,255,255,0.44)',
                maxWidth: '32rem',
              }}
            >
              {sectionIntro.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3.5">
              {supportingPoints.map((point, index) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3"
                >
                  <span
                    className="h-2 w-2 flex-shrink-0 rounded-full"
                    style={{
                      background: '#00c6bd',
                      boxShadow: '0 0 12px rgba(0,198,189,0.78)',
                    }}
                  />
                  <span
                    className="font-body"
                    style={{
                      fontSize: '0.95rem',
                      color: 'rgba(255,255,255,0.66)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {point}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[640px] h-[430px] sm:h-[500px] lg:h-[560px] xl:h-[610px]"
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 10, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute inset-[8%_6%_8%_10%] rounded-[34px]"
              style={{
                border: '1px solid rgba(255,255,255,0.05)',
                background: 'linear-gradient(145deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.01) 100%)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
              }}
            />

            <div
              className="pointer-events-none absolute left-[18%] top-[12%] h-[52%] w-[56%] rounded-full blur-3xl"
              style={{ background: 'rgba(0,198,189,0.07)' }}
            />

            <div
              className="pointer-events-none absolute right-[12%] top-[10%] h-[28%] w-[28%] rounded-full blur-3xl"
              style={{ background: 'rgba(33,48,76,0.32)' }}
            />

            {collageCards.map(card => (
              <CollageCard key={card.id} card={card} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
