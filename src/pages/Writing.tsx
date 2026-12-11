import { useDeferredValue, useState } from 'react'
import PageHead from '../components/PageHead'
import PostRow from '../components/PostRow'
import Reveal from '../components/Reveal'
import { Search } from '../components/Icons'
import { getAllTags, getPosts } from '../lib/posts'
import { usePageMeta } from '../lib/usePageMeta'

export default function Writing() {
  const posts = getPosts()
  const tags = getAllTags()
  const [activeTag, setActiveTag] = useState('全部')
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)

  usePageMeta('博客 · Elio Li', '技术文章、工程实践与一些关于设计的思考。')

  const keyword = deferredQuery.trim().toLowerCase()
  const filtered = posts.filter((post) => {
    const matchesTag = activeTag === '全部' || post.tags.includes(activeTag)
    const matchesQuery =
      !keyword ||
      post.title.toLowerCase().includes(keyword) ||
      post.description.toLowerCase().includes(keyword) ||
      post.tags.some((tag) => tag.toLowerCase().includes(keyword))
    return matchesTag && matchesQuery
  })

  const groups = filtered.reduce<Record<string, typeof filtered>>((result, post) => {
    const year = post.date.slice(0, 4)
    ;(result[year] ??= []).push(post)
    return result
  }, {})
  const order = new Map(filtered.map((post, index) => [post.slug, index]))

  const resetFilters = () => {
    setActiveTag('全部')
    setQuery('')
  }

  return (
    <>
      <PageHead
        index="02"
        label="WRITING"
        stamp={`${String(posts.length).padStart(2, '0')} ENTRIES · SINCE 2026`}
        title={
          <>
            写下来的，
            <br />
            才算真正<span className="mark">想过。</span>
          </>
        }
        lead={
          <>
            关于后端工程、前端体验与 AI 实践的长短句。
            <br />
            不追热点，只记录那些值得反复想清楚的问题。
          </>
        }
        meta={[
          { label: 'TOTAL', value: `${posts.length} 篇` },
          { label: 'TAGS', value: `${tags.length} 类` },
          { label: 'SORT', value: 'NEWEST' },
        ]}
      />

      <section className="writing">
        <div className="writing__toolbar">
          <div className="chips" role="group" aria-label="按标签筛选">
            {['全部', ...tags].map((tag) => (
              <button
                type="button"
                key={tag}
                className={`chip${activeTag === tag ? ' is-active' : ''}`}
                aria-pressed={activeTag === tag}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <label className="field writing__search">
            <Search size={14} />
            <span className="sr-only">搜索文章</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="SEARCH TITLE / TAG"
            />
          </label>
        </div>

        <div className="writing__count">
          <span>
            {String(filtered.length).padStart(2, '0')} / {String(posts.length).padStart(2, '0')}
          </span>
          <span className="writing__rule" />
          <span>{activeTag === '全部' ? 'ALL ENTRIES' : activeTag.toUpperCase()}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="empty">
            <p className="empty__title">没有找到相关的文字。</p>
            <p>换个关键词，或者回到全部文章。</p>
            <button type="button" className="btn btn--small" onClick={resetFilters}>
              清除筛选
            </button>
          </div>
        ) : (
          <div className="writing__list">
            {Object.entries(groups).map(([year, yearPosts]) => (
              <div className="year-group" key={year}>
                <div className="year-group__label">
                  <span>{year}</span>
                  <span>{String(yearPosts.length).padStart(2, '0')} ENTRIES</span>
                  <i />
                </div>
                <div className="post-list">
                  {yearPosts.map((post) => (
                    <Reveal key={post.slug}>
                      <PostRow
                        post={post}
                        index={String((order.get(post.slug) ?? 0) + 1).padStart(2, '0')}
                      />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
