import logoImage from '../../_code.png'

export default function BrandLogo({
  href,
  width = 188,
  height = 36,
}) {
  const content = (
    <span
      className="block overflow-hidden flex-shrink-0"
      style={{ width, height }}
    >
      <img
        src={logoImage}
        alt="RestartSchool"
        className="block w-full h-full"
        style={{
          objectFit: 'cover',
          objectPosition: 'center center',
        }}
      />
    </span>
  )

  if (href) {
    return (
      <a href={href} className="flex items-center" aria-label="RestartSchool">
        {content}
      </a>
    )
  }

  return <div className="flex items-center">{content}</div>
}
