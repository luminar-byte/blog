import { useDeferredValue, useState } from 'react'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import { ChevronDown, Search } from '../components/Icons'
import { interviewCategories, interviewQuestions } from '../data/interview'
import { usePageMeta } from '../lib/usePageMeta'

const categories = ['全部', ...interviewCategories]

export default function Interview() {
  const [activeCategory, setActiveCategory] = useState('全部')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(interviewQuestions[0]?.id ?? null)
  const deferredQuery = useDeferredValue(query)

  usePageMeta(
    '八股 · Elio Li',
    '把常见的后端面试题整理成自己的话：Java、MySQL、Redis、Spring、消息队列与计算机网络。',
  )

  const keyword = deferredQuery.trim().toLowerCase()
  const filtered = interviewQuestions.filter((item) => {
    const matchesCategory = activeCategory === '全部' || item.category === activeCategory
    const matchesQuery =
      !keyword ||
      item.question.toLowerCase().includes(keyword) ||
      item.answer.some((paragraph) => paragraph.toLowerCase().includes(keyword)) ||
      item.points?.some((point) => point.toLowerCase().includes(keyword))
    return matchesCategory && matchesQuery
  })

  const countOf = (category: string) =>
    category === '全部'
      ? interviewQuestions.length
      : interviewQuestions.filter((item) => item.category === category).length

  const resetFilters = () => {
    setActiveCategory('全部')
    setQuery('')
  }

  const jumpToAnswer = (id: string) => {
    setOpenId(id)
    window.setTimeout(() => {
      const body = document.getElementById(`qa-body-${id}`)
      if (!body) return
      const top = body.getBoundingClientRect().top + window.scrollY - 110
      window.scrollTo({ top, behavior: 'smooth' })
    }, 460)
  }

  return (
    <>
      <PageHead
        index="05"
        label="INTERVIEW / QA"
        stamp={`${String(interviewQuestions.length).padStart(2, '0')} QUESTIONS`}
        title={
          <>
            把八股，
            <br />
            答成自己的<span className="mark">理解。</span>
          </>
        }
        lead={
          <>
            面试题只是索引，真正重要的是背后的取舍。
            <br />
            这里记录我整理过的答案，以及愿意继续追问的地方。
          </>
        }
        meta={[
          { label: 'TOTAL', value: `${interviewQuestions.length} 问` },
          { label: 'TOPICS', value: `${interviewCategories.length} 类` },
          { label: 'REVIEW', value: 'ONGOING' },
        ]}
      />

      <section className="qa-wrap">
        <aside className="qa-side" aria-label="八股分类">
          <div className="qa-side__head">
            <span className="label">INDEX / 分类</span>
            <span className="qa-side__total">{interviewQuestions.length}</span>
          </div>
          <nav className="qa-cats">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`qa-cat${activeCategory === category ? ' is-active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <em>{String(countOf(category)).padStart(2, '0')}</em>
              </button>
            ))}
          </nav>
          <p className="qa-side__note">答案会继续补充，也会继续被推翻。</p>
        </aside>

        <div className="qa-main">
          <div className="qa-toolbar">
            <span className="qa-toolbar__meta" aria-live="polite">
              {activeCategory === '全部' ? 'ALL TOPICS' : activeCategory.toUpperCase()} /{' '}
              {String(filtered.length).padStart(2, '0')} 问
            </span>
            <label className="field qa-search">
              <Search size={14} />
              <span className="sr-only">搜索八股题</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="SEARCH QUESTION"
              />
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <p className="empty__title">没有找到相关的问题。</p>
              <p>换个关键词，或者回到全部分类。</p>
              <button type="button" className="btn btn--small" onClick={resetFilters}>
                清除筛选
              </button>
            </div>
          ) : (
            <div className="qa-list">
              {filtered.map((item, index) => {
                const open = openId === item.id
                return (
                  <Reveal key={item.id} delay={Math.min(index * 20, 160)}>
                    <article className={`qa${open ? ' is-open' : ''}`}>
                      <button
                        type="button"
                        className="qa__head"
                        aria-expanded={open}
                        aria-controls={`qa-body-${item.id}`}
                        onClick={() => (open ? setOpenId(null) : jumpToAnswer(item.id))}
                      >
                        <span className="qa__index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="qa__main">
                          <span className="qa__category">{item.category}</span>
                          <span className="qa__question">{item.question}</span>
                        </span>
                        <span className="qa__toggle" aria-hidden="true">
                          <ChevronDown size={14} />
                        </span>
                      </button>

                      <div
                        className="qa__body"
                        id={`qa-body-${item.id}`}
                        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                      >
                        <div className="qa__body-inner">
                          <div className="qa__answer">
                            {item.answer.map((paragraph) => (
                              <p key={paragraph}>{paragraph}</p>
                            ))}
                            {item.points ? (
                              <ul>
                                {item.points.map((point) => (
                                  <li key={point}>{point}</li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
