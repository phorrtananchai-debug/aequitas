import { Link, NavLink, Outlet } from 'react-router-dom'
import { navItems } from '../data/landing.js'

function MarketingLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(247,249,245,0.96),_rgba(231,237,233,0.86)_38%,_#dde6e1_100%)] text-[#16343d]">
      <div className="absolute inset-x-0 top-0 -z-0 h-[34rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0))]" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-12 pt-6 sm:px-8 lg:px-12">
        <header className="rounded-full border border-white/60 bg-white/68 px-6 py-4 shadow-[0_18px_50px_rgba(18,37,41,0.08)] backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173940] text-sm font-semibold uppercase tracking-[0.24em] text-[#edf3ef]">
                Ae
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#718781]">
                  Aequitas
                </p>
                <p className="text-sm text-[#53676e]">Calm investing intelligence</p>
              </div>
            </Link>
            <nav className="flex flex-wrap items-center gap-3 text-sm text-[#4d6269]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 transition hover:bg-white/70 hover:text-[#16343d]"
                >
                  {item.label}
                </a>
              ))}
              <NavLink
                to="/beginner"
                className={({ isActive }) =>
                  `rounded-full border px-4 py-2 transition ${
                    isActive
                      ? 'border-[#173940] bg-[#173940] text-[#edf3ef]'
                      : 'border-[#bfd0ca] bg-white/60 text-[#16343d] hover:border-[#173940]'
                  }`
                }
              >
                Open Beginner Mode
              </NavLink>
            </nav>
          </div>
        </header>
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MarketingLayout
