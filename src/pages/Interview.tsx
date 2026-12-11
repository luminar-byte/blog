import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import { ChevronDown, Refresh, Search } from '../components/Icons'
import { interviewCategories, interviewQuestions } from '../data/interview'
import { usePageMeta } from '../lib/usePageMeta'

const categories = ['全部', ...interviewCategories]
const tones = ['red', 'blue', 'yellow']

export default function Interview() {
  const [params, setParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState('全部')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(interviewQuestions[0]?.id ?? null)
  const deferredQuery = useDeferredValue(query)

  usePageMeta(
    '八股 · Elio Li',
    '64 道 Java 后端面试题：Java 基础、JVM、并发、MySQL、Redis、Spring、消息队列、操作系统与计算机网络。',
  )

  const categoryIndex = (category: string) =>
    Math.max(0, interviewCategories.indexOf(category))
  const toneOf = (category: string) => tones[categoryIndex(category) % tones.length]

  const scrollToQuestion = (id: string) => {
    window.setTimeout(() => {
      const element = document.getElementById(`qa-${id}`)
      if (!element) return
      element.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 320)
  }

  useEffect(() => {
    const q = params.get('q')
    const cat = params.get('cat')
    if (cat) setActiveCategory(cat)
    if (!q) return
    const target =
      q === 'random'
        ? interviewQuestions[Math.floor(Math.random() * interviewQuestions.length)]
        : interviewQuestions.find((item) => item.id === q)
    if (!target) return
    setOpenId(target.id)
    scrollToQuestion(target.id)
    // 只在进入页面时处理一次查询参数
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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

  const activeCount = useMemo(() => filtered.length, [filtered])

  const resetFilters = () => {
    setActiveCategory('全部')
    setQuery('')
    setParams({}, { replace: true })
  }

  const openRandom = () => {
    const target = interviewQuestions[Math.floor(Math.random() * interviewQuestions.length)]
    setActiveCategory('全部')
    setQuery('')
    setOpenId(target.id)
    setParams({ q: target.id }, { replace: true })
    scrollToQuestion(target.id)
  }

  return (
    <>
      <PageHead
        index="02"
        label="INTERVIEW / QA"
        stamp={`${interviewQuestions.length} QUESTIONS · UPDATED 2026.12`}
        title={
          <>
            把八股，
            <br />
            答成<span className="mark">自己的话</span>。
          </>
        }
        lead={
          <>
            面试题只是索引，真正重要的是背后的取舍。
            <br />
            这里把 Java 后端的常见问题重新整理了一遍，答案尽量讲人话，也保留我还没想清楚的地方。
          </>
        }
        meta={[
          { label: 'TOTAL', value: `${interviewQuestions.length} 题` },
          { label: 'TOPICS', value: `${interviewCategories.length} 类` },
          { label: 'MODE', value: '持续整理' },
        ]}
      />

      <section className="qa-page">
        <div className="qa-bar">
          <div className="chips qa-bar__chips" role="group" aria-label="按分类筛选">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`chip${activeCategory === category ? ' is-active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category)
                  setParams(category === '全部' ? {} : { cat: category }, { replace: true })
                }}
              >
                {category}
                <em>{countOf(category)}</em>
              </button>
            ))}
          </div>

          <div className="qa-bar__tools">
            <label className="field qa-bar__search">
              <Search size={14} />
              <span className="sr-only">搜索八股题</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索题目 / 关键词"
              />
            </label>
            <button type="button" className="btn btn--small btn--red" onClick={openRandom}>
              随机一题
              <Refresh size={12} />
            </button>
          </div>
        </div>

        <div className="qa-summary">
          <span className="qa-summary__count">
            {String(activeCount).padStart(2, '0')} / {String(interviewQuestions.length).padStart(2, '0')}
          </span>
          <span className="qa-summary__label">
            {activeCategory === '全部' ? 'ALL QUESTIONS' : activeCategory.toUpperCase()}
          </span>
          <span className="qa-summary__line" />
          <span className="qa-summary__tip">点击题目展开答案</span>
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
              const tone = toneOf(item.category)
              return (
                <Reveal key={item.id} delay={Math.min(index * 18, 140)}>
                  <article
                    className={`qa qa--${tone}${open ? ' is-open' : ''}`}
                    id={`qa-${item.id}`}
                  >
                    <button
                      type="button"
                      className="qa__head"
                      aria-expanded={open}
                      aria-controls={`qa-body-${item.id}`}
                      onClick={() => setOpenId(open ? null : item.id)}
                    >
                      <span className="qa__index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="qa__main">
                        <span className="qa__category">{item.category}</span>
                        <span className="qa__question">{item.question}</span>
                      </span>
                      <span className="qa__toggle" aria-hidden="true">
                        <ChevronDown size={15} />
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
                          {item.points && item.points.length > 0 ? (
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
      </section>
    </>
  )
}
