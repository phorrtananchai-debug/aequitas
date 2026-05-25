import { Link, NavLink, Outlet } from 'react-router-dom'
import { navItems } from '../data/landing.js'

function MarketingLayout() {
  return (
    <div className="app-shell">
      <div className="page-frame">
        <header className="topbar section-wrap px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ae-accent)] text-sm font-semibold uppercase tracking-[0.22em] text-[#f6f3ec]">
                Ae
              </span>
              <div className="stack-2">
                <p className="type-eyebrow">Aequitas</p>
                <p className="text-sm text-[var(--ae-text-soft)]">Calm Financial OS</p>
              </div>
            </Link>
            <nav className="flex flex-wrap items-center gap-2.5 text-sm text-[var(--ae-text-soft)]">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="btn-base btn-ghost px-4 py-2">
                  {item.label}
                </a>
              ))}
              <NavLink
                to="/beginner"
                className={({ isActive }) =>
                  `btn-base ${isActive ? 'btn-primary' : 'btn-secondary'} px-4 py-2`
                }
              >
                เข้า Beginner Mode
              </NavLink>
            </nav>
          </div>
        </header>
        <main className="section-wrap pt-8 sm:pt-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MarketingLayout
