import { useState } from 'react'
import { cn } from '../../lib/utils'

// Single accordion item — expands on hover (and focus, for keyboard users).
function AccordionItem({ item, isActive, onActivate }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn(
        'group relative h-[380px] sm:h-[440px] overflow-hidden cursor-pointer rounded-[22px] shrink-0',
        'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'border border-black/[0.06]',
        isActive ? 'flex-[2.4] sm:flex-[3]' : 'flex-[0.6]',
      )}
      style={{ minWidth: isActive ? '0' : '64px' }}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        onError={(e) => {
          const target = e.target
          target.onerror = null
          target.src = 'https://placehold.co/600x450/0f172a/ffffff?text=' + encodeURIComponent(item.title)
        }}
      />

      {/* Tonal overlay — slightly lifts on inactive, deeper on active for legibility */}
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-500',
          isActive
            ? 'bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/25 to-transparent'
            : 'bg-[#0f172a]/55',
        )}
      />

      {/* Vertical caption (collapsed state) */}
      <span
        className={cn(
          'absolute left-1/2 -translate-x-1/2 bottom-20 -rotate-90 origin-center whitespace-nowrap',
          'font-heading font-semibold text-white text-sm tracking-tight',
          'transition-opacity duration-300',
          isActive ? 'opacity-0' : 'opacity-90',
        )}
      >
        {item.title}
      </span>

      {/* Expanded content */}
      <div
        className={cn(
          'absolute inset-x-0 bottom-0 p-6 sm:p-7 transition-all duration-500',
          isActive
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3 pointer-events-none',
        )}
      >
        {item.icon ? (
          <div
            className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl"
            style={{
              background: 'rgba(0,198,189,0.18)',
              border: '1px solid rgba(0,198,189,0.32)',
              color: '#00c6bd',
              backdropFilter: 'blur(8px)',
            }}
          >
            {item.icon}
          </div>
        ) : null}

        <h3
          className="font-heading font-bold text-white mb-2"
          style={{ fontSize: '1.35rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}
        >
          {item.title}
        </h3>

        {item.description ? (
          <p
            className="font-body text-white/85"
            style={{ fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '36ch' }}
          >
            {item.description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

// Composable image-accordion. Items: { id, title, imageUrl, description?, icon? }.
export function ImageAccordion({ items, defaultActiveIndex = 0, className }) {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex)

  return (
    <div
      className={cn(
        'flex flex-row items-stretch justify-center gap-3 sm:gap-4 w-full',
        className,
      )}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.id ?? index}
          item={item}
          isActive={index === activeIndex}
          onActivate={() => setActiveIndex(index)}
        />
      ))}
    </div>
  )
}
