import { useEffect, useMemo, useRef, useState } from 'react'
import { quoteCount, quoteMeta, quotes, type Quote, type QuoteAuthor } from '../data/quotes'
import { usePageMeta } from '../lib/usePageMeta'

type Filter = '全部' | QuoteAuthor

const filters: Filter[] = ['全部', '嘉豪', '神', '花生']

type StackItem = {
  key: number
  seq: number
  quote: Quote
  rotate: number
  x: number
  y: number
}

function QuoteCard({ item, index }: { item: StackItem; index: number }) {
  const [typed, setTyped] = useState('')
  const [copied, setCopied] = useState(false)
  const full = item.quote.text
  const meta = quoteMeta[item.quote.author]

  useEffect(() => {
    if (full.length > 70) {
      setTyped(full)
      return
    }

    let cursor = 0
    setTyped('')
    const timer = window.setInterval(() => {
      cursor += 1
      setTyped(full.slice(0, cursor))
      if (cursor >= full.length) window.clearInterval(timer)
    }, 26)

    return () => window.clearInterval(timer)
  }, [full])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`「${full}」—— ${item.quote.author}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      /* 剪贴板不可用时静默失败 */
    }
  }

  const style = {
    zIndex: 20 - index,
    transform: `translate(-50%, -50%) translate(${item.x}px, ${item.y + index * 20}px) rotate(${item.rotate}deg) scale(${1 - index * 0.045})`,
    opacity: index > 1 ? 0.3 : 1 - index * 0.2,
  }

  return (
    <article
      className={`oracle-card is-${item.quote.author}`}
      style={style}
      onClick={(event) => event.stopPropagation()}
    >
      <div className="oracle-card__body">
        <header className="oracle-card__head">
          <span className="oracle-card__no">NO.{String(item.seq).padStart(3, '0')}</span>
          <span className="oracle-card__author">
            {item.quote.author}
            <em>{meta.en}</em>
          </span>
        </header>

        <p className="oracle-card__text">
          {typed}
          {typed.length < full.length ? <span className="oracle-card__caret" /> : null}
        </p>

        <footer className="oracle-card__foot">
          <span className="oracle-card__source">
            SOURCE // {meta.source}
            {item.quote.truncated ? ' · 未完待续' : ''}
          </span>
          <button type="button" className="oracle-card__copy" onClick={copy}>
            {copied ? '已复制' : '复制'}
          </button>
        </footer>
      </div>
    </article>
  )
}

export default function Quotes() {
  usePageMeta(
    '语录 · Elio Li',
    '嘉豪、神与花生的语录终端：点击任意位置，随机召唤一条中二语录。',
  )

  const [filter, setFilter] = useState<Filter>('全部')
  const [stack, setStack] = useState<StackItem[]>([])
  const [count, setCount] = useState(0)
  const keyRef = useRef(0)
  const seqRef = useRef(0)

  const pool = useMemo(
    () => (filter === '全部' ? quotes : quotes.filter((quote) => quote.author === filter)),
    [filter],
  )

  const summon = (source?: Quote[]) => {
    const activePool = source && source.length > 0 ? source : pool
    const lastId = stack[0]?.quote.id
    const candidates =
      activePool.length > 1 && lastId ? activePool.filter((quote) => quote.id !== lastId) : activePool
    const quote = candidates[Math.floor(Math.random() * candidates.length)]

    keyRef.current += 1
    seqRef.current += 1

    setStack((prev) =>
      [
        {
          key: keyRef.current,
          seq: seqRef.current,
          quote,
          rotate: (Math.random() - 0.5) * 3.4,
          x: (Math.random() - 0.5) * 28,
          y: (Math.random() - 0.5) * 16,
        },
        ...prev,
      ].slice(0, 3),
    )
    setCount((value) => value + 1)
  }

  const pickFilter = (next: Filter) => {
    setFilter(next)
    summon(next === '全部' ? quotes : quotes.filter((quote) => quote.author === next))
  }

  return (
    <section className="oracle-page">
      <div className="oracle-page__grid" aria-hidden="true" />
      <span className="oracle-page__glow oracle-page__glow--a" aria-hidden="true" />
      <span className="oracle-page__glow oracle-page__glow--b" aria-hidden="true" />
      <span className="oracle-page__glow oracle-page__glow--c" aria-hidden="true" />

      <div className="container oracle-head">
        <p className="oracle-eyebrow">
          <span className="oracle-eyebrow__dot" />
          ORACLE / QUOTE TERMINAL
        </p>
        <h1>
          点一下，
          <br />
          <span className="oracle-head__mark">神就来了。</span>
        </h1>
        <p className="oracle-lead">
          三个人的语录都收在这里：打瓦赢了以后的嘉豪、汽修二班的「神」，还有花生那份人生哲学。
          点击舞台任意位置随机召唤一条，可以筛选，也可以复制带走。仅供娱乐，请勿当真。
        </p>
        <ul className="oracle-stats">
          <li>
            <strong>{quoteCount}</strong>
            <span>条语录</span>
          </li>
          <li>
            <strong>3</strong>
            <span>位发言人</span>
          </li>
          <li>
            <strong>∞</strong>
            <span>种中二</span>
          </li>
        </ul>
      </div>

      <div className="container oracle-console">
        <div className="oracle-console__bar">
          <div className="oracle-filters" role="group" aria-label="按发言人筛选">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={`oracle-filter${filter === item ? ' is-active' : ''}`}
                aria-pressed={filter === item}
                onClick={() => pickFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="oracle-counter">
            SESSION // 已召唤 <strong>{count}</strong> 条
          </span>
        </div>

        <div className="oracle-stage" onClick={() => summon()}>
          <div className="oracle-stage__rings" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p className="oracle-stage__watermark" aria-hidden="true">
            TAP TO SUMMON
          </p>

          {stack.length === 0 ? (
            <p className="oracle-stage__empty">点击任意位置，召唤第一条语录</p>
          ) : null}

          {stack.map((item, index) => (
            <QuoteCard key={item.key} item={item} index={index} />
          ))}

          <button
            type="button"
            className="oracle-core"
            onClick={(event) => {
              event.stopPropagation()
              summon()
            }}
          >
            <span className="oracle-core__halo" aria-hidden="true" />
            <span className="oracle-core__label">SUMMON</span>
            <strong>点击请神</strong>
          </button>
        </div>

        <p className="oracle-tip">
          点击舞台任意位置召唤 · 卡片右上角可复制 · 语录来自朋友，仅供娱乐
        </p>
      </div>
    </section>
  )
}
