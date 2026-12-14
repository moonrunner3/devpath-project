import { useEffect } from 'react'
import { Routes, Route, Outlet, Link, NavLink, useLocation } from 'react-router-dom'
import Home from './Home'
import Courses from './Courses'
import Webinars from './Webinars'
import About from './About'
import Contact from './Contact'

const links = [
  ['/courses', 'Our Courses'],
  ['/webinars', 'Webinars'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <header className="border-b border-line">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4 py-4">
          <Link to="/" className="flex items-center gap-2.5 font-display text-xl font-bold">
            <span className="grid size-10 place-items-center rounded-[10px] bg-ink font-mono text-[15px] font-semibold text-cream">{'{d}'}</span>
            DevPath Academy
          </Link>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] font-medium">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `py-2 ${isActive ? 'text-accent' : ''}`}>
                {label}
              </NavLink>
            ))}
            <Link to="/contact" className="rounded-full bg-accent px-5 py-2.5 font-semibold text-white">Join the community</Link>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-line py-7 text-sm text-mute">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap justify-between gap-3">
          <span>© 2026 DevPath Academy · All rights reserved</span>
          <span className="flex gap-5">
            <a href="#">YouTube</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
          </span>
        </div>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/webinars" element={<Webinars />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
