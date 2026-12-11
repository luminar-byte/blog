import { useEffect, useMemo, useRef, useState } from 'react'
import PageHead from '../components/PageHead'
import { quoteCount, quoteMeta, quotes, type Quote, type QuoteAuthor } from '../data/quotes'
import { usePageMeta } from '../lib/usePageMeta'

type Filter = '全部' | QuoteAuthor

const filters: Filter[] = ['全部', '嘉豪', '神', '花生']

type StackItem = {
  key: number
  seq: number
  quote: Quote
}

function QuoteEntry({ item, latest }: { item: StackItem; latest: boolean }) {
  const [typed, setTyped] = useState('')
  const [copied, setCopied] = useState(false)
  const full = item.quote.text
  const meta = quoteMeta[item.quote.author]

  useEffect(() => {
    if (!latest || full.length > 80) {
      setTyped(full)
      return
    }

    let cursor = 0
    setTyped('')
    const timer = window.setInterval(() => {
      cursor += 1
      setTyped(full.slice(0, cursor))
      if (cursor >= full.length) window.clearInterval(timer)
    }, 24)

    return () => window.clearInterval(timer)
  }, [full, latest])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`「${full}」—— ${item.quote.author}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      /* 剪贴板不可用时静默失败 */
    }
  }

  return (
    <article className={`entry${latest ? ' is-latest' : ''}`}>
      <header className="entry__head">
        <span className="entry__no">[{String(item.seq).padStart(3, '0')}]</span>
        <span className="entry__author">
          {item.quote.author}
          <em>{meta.en}</em>
        </span>
        <span className="entry__source">SRC // {meta.source}</span>
        <button type="button" className="entry__copy" onClick={copy}>
          {copied ? 'COPIED' : 'COPY'}
        </button>
      </header>

      <p className="entry__text">
        「{typed}
        {typed.length < full.length ? <span className="entry__caret" /> : null}
        {typed.length >= full.length ? '」' : null}
      </p>

      {item.quote.truncated ? <span className="entry__more">… 未完待续</span> : null}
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
      [{ key: keyRef.current, seq: seqRef.current, quote }, ...prev].slice(0, 5),
    )
    setCount((value) => value + 1)
  }

  const pickFilter = (next: Filter) => {
    setFilter(next)
    summon(next === '全部' ? quotes : quotes.filter((quote) => quote.author === next))
  }

  return (
    <>
      <PageHead
        index="07"
        label="QUOTES / ORACLE"
        stamp={`${quoteCount} QUOTES LOADED · SESSION ${count}`}
        title={
          <>
            点一下，
            <br />
            <span className="mark">神就来了。</span>
          </>
        }
        lead={
          <>
            三个人的语录都收在这里：打瓦赢了以后的嘉豪、汽修二班的「神」，还有花生那份人生哲学。
            <br />
            点击终端任意位置随机召唤一条，可以筛选，也可以复制带走。仅供娱乐，请勿当真。
          </>
        }
        meta={[
          { label: 'QUOTES', value: String(quoteCount) },
          { label: 'SPEAKERS', value: '3' },
          { label: 'MODE', value: 'RANDOM' },
        ]}
      />

      <section className="oracle">
        <div className="term frame">
          <div className="term__bar">
            <span className="term__path">oracle@elio: ~/quotes</span>

            <div className="term__filters" role="group" aria-label="按发言人筛选">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`term__filter${filter === item ? ' is-active' : ''}`}
                  aria-pressed={filter === item}
                  onClick={() => pickFilter(item)}
                >
                  {item}
                  <em>{item === '全部' ? quoteCount : quotes.filter((q) => q.author === item).length}</em>
                </button>
              ))}
            </div>

            <span className="term__session">SESSION / {String(count).padStart(3, '0')}</span>
          </div>

          <div className="term__screen" onClick={() => summon()}>
            <p className="term__boot">
              &gt; connection established · {quoteCount} quotes loaded · tap to summon
            </p>

            {stack.length === 0 ? (
              <div className="term__empty">
                <span aria-hidden="true">[ ]</span>
                <p>终端已就绪。点击任意位置，召唤第一条语录。</p>
              </div>
            ) : null}

            <div className="term__stream">
              {stack.map((item, index) => (
                <QuoteEntry key={item.key} item={item} latest={index === 0} />
              ))}
            </div>

            <p className="term__prompt">
              <span>$</span>
              <button
                type="button"
                className="term__cmd"
                onClick={(event) => {
                  event.stopPropagation()
                  summon()
                }}
              >
                summon --random
              </button>
              <span className="term__caret" aria-hidden="true" />
            </p>
          </div>

          <div className="term__foot">
            <span>SOURCE // 朋友语录 · 仅供娱乐</span>
            <span>CLICK TO SUMMON · COPY PER ENTRY</span>
          </div>
        </div>

        <ul className="oracle__legend">
          <li>
            <span className="dot" />
            点击屏幕或下方命令随机召唤
          </li>
          <li>
            <span className="dot" />
            每条右上角可复制原话
          </li>
          <li>
            <span className="dot" />
            切换发言人只影响下一次召唤
          </li>
        </ul>
      </section>
    </>
  )
}
