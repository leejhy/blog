import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/blog', label: 'Blog' },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'block min-w-[96px] rounded-full px-4 py-2.5 text-center text-sm font-semibold transition backdrop-blur',
    'whitespace-nowrap',
    isActive
      ? 'bg-white/90 text-slate-900 shadow-soft'
      : 'text-slate-700 hover:bg-white/70 hover:text-slate-900',
  ].join(' ')

function SiteHeader() {
  return (
    <header className="relative z-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 sm:py-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-soft">
            <span className="text-lg font-semibold">JH</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Portfolio</p>
            <p className="font-display text-lg sm:text-xl">Junhyeong</p>
          </div>
        </div>

        <nav className="no-scrollbar gradient-border glass mx-auto inline-grid w-fit max-w-full grid-cols-2 gap-2 rounded-full p-2 md:mx-0 md:flex md:w-auto md:items-center">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={navLinkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
