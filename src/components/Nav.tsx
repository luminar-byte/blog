import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { quoteMeta, quotes } from '../data/quotes'
import { allNavItems, site } from '../data/site'
import { Close, Menu, Refresh } from './Icons'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quoteIndex, setQuoteIndex] = useState(() =>
    Math.floor(Math.random() * quotes.length),
  )
  const [copied, setCopied] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setQuoteOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      setQuoteOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const quote = quotes[quoteIndex]
  const meta = quoteMeta[quote.author]

  const nextQuote = () => {
    setCopied(false)
    setQuoteIndex((current) => {
      if (quotes.length < 2) return current
      let next = current
      while (next === current) next = Math.floor(Math.random() * quotes.length)
      return next
    })
  }

  const openQuote = () => {
    setQuoteOpen(true)
    setCopied(false)
  }

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(`「${quote.text}」—— ${quote.author}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      /* 剪贴板不可用时静默失败 */
    }
  }

  return (
    <>
      <header className={`masthead${scrolled ? ' is-scrolled' : ''}`}>
        <div className="masthead__inner">
          <Link to="/" className="brand" aria-label={`${site.name} · 返回首页`}>
            <span className="brand__mark">E</span>
            <span className="brand__text">
              <b>{site.name}</b>
              <em>field notes</em>
            </span>
          </Link>

          <nav className="nav" aria-label="主导航">
            {allNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <button type="button" className="nav__quote" onClick={openQuote}>
              抽一句
              <span aria-hidden="true">✳</span>
            </button>
          </nav>

          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav className="mobile-menu__nav" aria-label="移动端导航">
          {allNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `mobile-menu__link${isActive ? ' is-active' : ''}`}
              tabIndex={open ? 0 : -1}
            >
              <i>{item.index}</i>
              {item.label}
              <em>{item.en}</em>
            </NavLink>
          ))}
          <button
            type="button"
            className="mobile-menu__link"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              setOpen(false)
              openQuote()
            }}
          >
            <i>06</i>
            抽一句
            <em>ORACLE</em>
          </button>
        </nav>
        <div className="mobile-menu__foot">
          <span>{site.grade} · 2029 届</span>
          <span>© {new Date().getFullYear()} {site.name}</span>
        </div>
      </div>

      {quoteOpen ? (
        <aside className="quote-card" aria-live="polite">
          <div className="quote-card__bar">
            <span>ORACLE / {meta.en}</span>
            <button
              type="button"
              className="quote-card__close"
              aria-label="关闭语录"
              onClick={() => setQuoteOpen(false)}
            >
              <Close size={14} />
            </button>
          </div>
          <div className="quote-card__body">
            <p className="quote-card__text" key={quote.id}>
              「{quote.text}」
            </p>
            <span className="quote-card__meta">
              —— {quote.author} / {meta.source}
              {quote.truncated ? ' · 未完待续' : ''}
            </span>
          </div>
          <div className="quote-card__foot">
            <button type="button" className="quote-card__btn" onClick={nextQuote}>
              <Refresh size={12} />
              再抽一条
            </button>
            <button type="button" className="quote-card__btn" onClick={copyQuote}>
              {copied ? '已复制' : '复制这句'}
            </button>
          </div>
        </aside>
      ) : null}

      <button
        type="button"
        className={`quote-fab${open ? ' is-hidden' : ''}`}
        aria-label="抽一句语录"
        onClick={() => (quoteOpen ? setQuoteOpen(false) : openQuote())}
      >
        语录
      </button>
    </>
  )
}
