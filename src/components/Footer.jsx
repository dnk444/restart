import BrandLogo from './BrandLogo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 py-10 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        <div className="section-divider mb-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

          <BrandLogo
            width={156}
            height={30}
          />

          {/* Tagline */}
          <p
            className="font-body text-[0.73rem] text-center"
            style={{ color: 'rgba(255,255,255,0.18)' }}
          >
            Platformă educațională pentru AI aplicat · lansare în curând
          </p>

          {/* Copyright */}
          <p
            className="font-body text-[0.73rem] whitespace-nowrap"
            style={{ color: 'rgba(255,255,255,0.16)' }}
          >
            &copy; {year} RestartSchool
          </p>

        </div>
      </div>
    </footer>
  )
}
