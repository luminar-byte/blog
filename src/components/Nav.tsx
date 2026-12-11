import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { allNavItems, site } from '../data/site'
import { useLocalTime } from '../lib/useLocalTime'
import { ArrowUpRight, Close, Menu } from './Icons'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const time = useLocalTime()
  const location = useLocation()
  const current =
    allNavItems.find(
      (item) => item.to !== '/' && location.pathname.startsWith(item.to),
    ) ?? allNavItems[0]

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <aside className="rail">
        <Link to="/" className="rail__brand" aria-label={`${site.name} · 返回首页`}>
          <span className="rail__mark">E/L</span>
          <span className="rail__brand-text">
            <b>{site.name.toUpperCase()}</b>
            <span>SIGNAL / 2026</span>
          </span>
        </Link>

        <nav className="rail__nav" aria-label="主导航">
          {allNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `rail__link${isActive ? ' is-active' : ''}`}
            >
              <i>{item.index}</i>
              <span>{item.label}</span>
              <em>{item.en}</em>
            </NavLink>
          ))}
        </nav>

        <div className="rail__foot">
          <div className="rail__clock">
            <span>{time || '--:--'}</span>
            <em>UTC+8</em>
          </div>
          <p className="rail__status">
            <i />
            OPEN TO INTERNSHIP
          </p>
          <a className="rail__mail" href={`mailto:${site.email}`}>
            {site.email}
            <ArrowUpRight size={10} />
          </a>
          <span className="rail__locale">
            {site.location} · CN / {site.grade}
          </span>
        </div>
      </aside>

      <header className="topbar">
        <Link to="/" className="topbar__brand" aria-label={`${site.name} · 返回首页`}>
          <span>E/L</span>
          {site.name.toUpperCase()}
        </Link>
        <span className="topbar__index">
          {current.index} / {current.en}
        </span>
        <button
          type="button"
          className="topbar__btn"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          aria-controls="site-sheet"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <div id="site-sheet" className={`drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav className="drawer__nav" aria-label="移动端导航">
          {allNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `drawer__link${isActive ? ' is-active' : ''}`}
              tabIndex={open ? 0 : -1}
            >
              <i>{item.index}</i>
              {item.label}
              <em>{item.en}</em>
            </NavLink>
          ))}
        </nav>
        <div className="drawer__foot">
          <span>{time || '--:--'} UTC+8 · {site.grade}</span>
          <span>© {new Date().getFullYear()} {site.name}</span>
        </div>
      </div>
    </>
  )
}
