import { motion } from 'framer-motion'

const BASE_FRAME_WIDTH = 400
const BASE_FRAME_HEIGHT = 400

/* ── Icons ────────────────────────────────────────── */
const IconBook = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
)
const IconPen = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9"/>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
  </svg>
)
const IconCode = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
  </svg>
)
const IconTrend = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
)
const IconAICore = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="8" height="8" rx="2"/>
    <rect x="14" y="2" width="8" height="8" rx="2"/>
    <rect x="2" y="14" width="8" height="8" rx="2"/>
    <path d="M18 14v4M16 16h4"/>
  </svg>
)

/* ── Data pulse dot travelling along a connection line */
function TravelDot({ startX, startY, endX, endY, delay }) {
  const horizontal = startY === endY
  return (
    <motion.circle
      cx={startX}
      cy={startY}
      r={3.5}
      fill="#00c6bd"
      style={{
        filter: [
          'drop-shadow(0 0 5px rgba(0,198,189,0.90))',
          'drop-shadow(0 0 10px rgba(0,198,189,0.45))',
        ].join(' '),
      }}
      animate={
        horizontal
          ? { cx: [startX, endX], opacity: [1, 0.45] }
          : { cy: [startY, endY], opacity: [1, 0.45] }
      }
      transition={{
        duration: 7,
        delay,
        repeat: Infinity,
        repeatDelay: 0.4,
        ease: 'linear',
      }}
    />
  )
}

/* ── Satellite card (horizontal or vertical layout) ─ */
function NodeCard({ icon, label, sublabel, teal, dir, delay, style }) {
  const initMap = {
    up:    { y: -10, opacity: 0 },
    down:  { y:  10, opacity: 0 },
    left:  { x: -10, opacity: 0 },
    right: { x:  10, opacity: 0 },
  }
  const isH = dir === 'up' || dir === 'down'

  return (
    <motion.div
      initial={initMap[dir]}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={teal ? 'premium-surface-teal' : 'premium-surface'}
      style={{
        position: 'absolute',
        borderRadius: 10,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        ...style,
      }}
    >
      {isH ? (
        /* Top / bottom cards — row layout */
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '0 12px', height: '100%' }}>
          <div style={{ color: teal ? '#00c6bd' : 'rgba(255,255,255,0.48)', flexShrink: 0 }}>
            {icon}
          </div>
          <div>
            <p style={{ fontFamily: 'Lexend', fontWeight: 600, fontSize: '0.72rem', color: 'rgba(255,255,255,0.86)', lineHeight: 1, marginBottom: 3 }}>
              {label}
            </p>
            <p style={{ fontFamily: 'Source Sans 3', fontSize: '0.61rem', color: teal ? 'rgba(0,198,189,0.60)' : 'rgba(255,255,255,0.30)', lineHeight: 1 }}>
              {sublabel}
            </p>
          </div>
        </div>
      ) : (
        /* Left / right cards — column layout */
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5, padding: '8px 0', height: '100%' }}>
          <div style={{ color: teal ? '#00c6bd' : 'rgba(255,255,255,0.48)' }}>
            {icon}
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'Lexend', fontWeight: 600, fontSize: '0.66rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1, marginBottom: 2 }}>
              {label}
            </p>
            <p style={{ fontFamily: 'Source Sans 3', fontSize: '0.58rem', color: teal ? 'rgba(0,198,189,0.55)' : 'rgba(255,255,255,0.28)', lineHeight: 1 }}>
              {sublabel}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  )
}

/* ── Main export ─────────────────────────────────── */
export default function HeroLearningPath({ scale = 1 }) {
  // Canvas
  const W = 300, H = 350

  // AI core — center of canvas
  const CX = 150, CY = 188, CR = 29

  // Card bounds [left, top, width, height]
  // TOP  = Practice (input)   — neutral style
  // LFT  = Lesson   (input)   — neutral style
  // RGT  = AI Tool  (output)  — teal style
  // BOT  = Result   (output)  — teal style
  const TOP = [96,  28, 108, 50]
  const BOT = [96, 292, 108, 50]
  const LFT = [0,  159,  74, 58]
  const RGT = [226, 159,  74, 58]

  // Line segments — from core edge to nearest card edge
  //   topLine:  core top   → top card bottom
  //   botLine:  core bottom→ bot card top
  //   lftLine:  core left  → lft card right
  //   rgtLine:  core right → rgt card left
  const topLine = { x1: CX, y1: CY - CR, x2: CX, y2: TOP[1] + TOP[3] }  // 159 → 78, len=81
  const botLine = { x1: CX, y1: CY + CR, x2: CX, y2: BOT[1] }            // 217 → 292, len=75
  const lftLine = { x1: CX - CR, y1: CY, x2: LFT[0] + LFT[2], y2: CY }  // 121 → 74, len=47
  const rgtLine = { x1: CX + CR, y1: CY, x2: RGT[0], y2: CY }            // 179 → 226, len=47

  const lineLen = (l) => Math.round(
    Math.sqrt(Math.pow(l.x2 - l.x1, 2) + Math.pow(l.y2 - l.y1, 2))
  )

  const lines = [
    { ...topLine, len: lineLen(topLine), delay: 0.55 },
    { ...botLine, len: lineLen(botLine), delay: 0.65 },
    { ...lftLine, len: lineLen(lftLine), delay: 0.70 },
    { ...rgtLine, len: lineLen(rgtLine), delay: 0.75 },
  ]

  return (
    <div
      style={{
        width: BASE_FRAME_WIDTH * scale,
        height: BASE_FRAME_HEIGHT * scale,
        display: 'flex',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: BASE_FRAME_WIDTH,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          willChange: 'transform',
        }}
      >

      {/* Header label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        style={{
          fontFamily: 'Source Sans 3',
          fontSize: '0.63rem',
          lineHeight: 1,
          textTransform: 'uppercase',
          letterSpacing: '0.10em',
          color: 'rgba(255,255,255,0.20)',
          marginBottom: 14,
        }}
      >
        Sistem de învățare AI
      </motion.p>

      {/* Canvas */}
      <div style={{ position: 'relative', width: W, height: H }}>

        {/* SVG — connection lines + travelling dots */}
        <svg
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
          aria-hidden="true"
        >
          {/* Primary connection lines */}
          {lines.map((l, i) => (
            <motion.line
              key={`p${i}`}
              x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
              stroke="rgba(0,198,189,0.22)"
              strokeWidth={1}
              strokeDasharray={l.len}
              initial={{ strokeDashoffset: l.len }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 0.45, delay: l.delay, ease: 'easeOut' }}
            />
          ))}

          {/* Secondary lines — offset + blurred for depth/reflection */}
          {lines.map((l, i) => {
            const isV = l.x1 === l.x2
            const ox = isV ? 4 : 0
            const oy = isV ? 0 : 4
            return (
              <motion.line
                key={`s${i}`}
                x1={l.x1 + ox} y1={l.y1 + oy}
                x2={l.x2 + ox} y2={l.y2 + oy}
                stroke="rgba(0,198,189,0.22)"
                strokeWidth={1.5}
                strokeDasharray={l.len}
                initial={{ strokeDashoffset: l.len }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.45, delay: l.delay + 0.06, ease: 'easeOut' }}
                style={{ filter: 'blur(2px)' }}
              />
            )
          })}

          {/* Dots: inputs flow toward core (inward), outputs flow away (outward) */}

          {/* Lesson → AI (left card right edge → core left) */}
          <TravelDot
            startX={LFT[0] + LFT[2]} startY={CY}
            endX={CX - CR}          endY={CY}
            delay={1.6}
          />
          {/* Practice → AI (top card bottom → core top) */}
          <TravelDot
            startX={CX}           startY={TOP[1] + TOP[3]}
            endX={CX}             endY={CY - CR}
            delay={2.2}
          />
          {/* AI → Tool (core right → right card left) */}
          <TravelDot
            startX={CX + CR}  startY={CY}
            endX={RGT[0]}     endY={CY}
            delay={2.8}
          />
          {/* AI → Result (core bottom → bottom card top) */}
          <TravelDot
            startX={CX}   startY={CY + CR}
            endX={CX}     endY={BOT[1]}
            delay={3.5}
          />
        </svg>

        {/* ── AI Core ─────────────────────────────────── */}
        <div style={{
          position: 'absolute',
          left: CX - CR, top: CY - CR,
          width: CR * 2, height: CR * 2,
          pointerEvents: 'none',
        }}>
          {/* Outer pulse rings */}
          {[90, 70].map((size, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: size, height: size,
                borderRadius: '50%',
                border: '1px solid rgba(0,198,189,0.14)',
                left: '50%', top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{ opacity: [0.45, 0.07, 0.45], scale: [1, 1.14, 1] }}
              transition={{ duration: 2.8 + i * 0.7, delay: i * 0.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

          {/* Core circle */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: CR * 2, height: CR * 2,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,198,189,0.18) 0%, rgba(0,198,189,0.04) 100%)',
              border: '1.5px solid rgba(0,198,189,0.55)',
              boxShadow: [
                '0 0 32px rgba(0,198,189,0.28)',
                '0 0 64px rgba(0,198,189,0.10)',
                '0 12px 36px rgba(0,0,0,0.55)',
                'inset 0 1px 0 rgba(255,255,255,0.08)',
                'inset 0 -1px 0 rgba(0,0,0,0.35)',
              ].join(', '),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
            }}
          >
            <div style={{ color: '#00c6bd' }}><IconAICore /></div>
            <p style={{
              fontFamily: 'Lexend',
              fontWeight: 700,
              fontSize: '0.52rem',
              color: 'rgba(0,198,189,0.62)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}>AI</p>
          </motion.div>
        </div>

        {/* ── Satellite cards ──────────────────────────── */}

        {/* TOP — Practică (input → neutral) */}
        <NodeCard
          icon={<IconPen />} label="Practică" sublabel="Exerciții reale"
          teal={false} dir="up" delay={0.60}
          style={{ left: TOP[0], top: TOP[1], width: TOP[2], height: TOP[3] }}
        />

        {/* LEFT — Lecție (input → neutral) */}
        <NodeCard
          icon={<IconBook />} label="Lecție" sublabel="Teorie"
          teal={false} dir="left" delay={0.72}
          style={{ left: LFT[0], top: LFT[1], width: LFT[2], height: LFT[3] }}
        />

        {/* RIGHT — AI Tool (output → teal) */}
        <NodeCard
          icon={<IconCode />} label="AI Tool" sublabel="Aplicat"
          teal={true} dir="right" delay={0.84}
          style={{ left: RGT[0], top: RGT[1], width: RGT[2], height: RGT[3] }}
        />

        {/* BOTTOM — Rezultat (output → teal) */}
        <NodeCard
          icon={<IconTrend />} label="Rezultat" sublabel="Impact real"
          teal={true} dir="down" delay={0.96}
          style={{ left: BOT[0], top: BOT[1], width: BOT[2], height: BOT[3] }}
        />

      </div>

      {/* Footer label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.2 }}
        style={{
          fontFamily: 'Source Sans 3',
          fontSize: '0.60rem',
          lineHeight: 1,
          color: 'rgba(255,255,255,0.14)',
          marginTop: 14,
        }}
      >
        De la zero la rezultate reale
      </motion.p>

      </div>
    </div>
  )
}
