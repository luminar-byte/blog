import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ArrowRight, ArrowUpRight, Refresh } from '../components/Icons'
import { interviewCategories, interviewQuestions } from '../data/interview'
import { site } from '../data/site'
import { formatDate, getPosts } from '../lib/posts'
import { usePageMeta } from '../lib/usePageMeta'

function CountUp({ value }: { value: number }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 900)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [value])

  return <>{String(display).padStart(2, '0')}</>
}

const marqueeItems = [
  'JAVA',
  'JVM',
  'MYSQL',
  'REDIS',
  'SPRING',
  'RABBITMQ',
  '并发',
  '索引',
  '事务',
  '缓存',
  '网络',
  '垃圾回收',
]

const tones = ['red', 'blue', 'yellow']

export default function Home() {
  const posts = getPosts()
  const latest = posts.slice(0, 4)
  usePageMeta(`${site.name} · ${site.tagline}`, site.description)

  const [featured, setFeatured] = useState(0)
  const [heroReady, setHeroReady] = useState(false)

  const featuredQuestion = interviewQuestions[featured]
  const categoryCounts = useMemo(
    () =>
      interviewCategories.map((category) => ({
        category,
        count: interviewQuestions.filter((item) => item.category === category).length,
      })),
    [],
  )
  const recentQuestions = useMemo(
    () => [0, 9, 17, 26].map((index) => interviewQuestions[index]).filter(Boolean),
    [],
  )

  useEffect(() => {
    const timer = window.setTimeout(() => setHeroReady(true), 60)
    return () => window.clearTimeout(timer)
  }, [])

  const nextFeatured = () => {
    setFeatured((current) => {
      let next = current
      while (next === current) next = Math.floor(Math.random() * interviewQuestions.length)
      return next
    })
  }

  return (
    <>
      <section
        className={`hero${heroReady ? ' is-ready' : ''}`}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect()
          event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
          event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
        }}
      >
        <div className="hero__intro">
          <p className="label">
            <span className="label__dot" />
            JAVA BACKEND / 2029 · VOL. 03
          </p>

          <h1 className="hero__title">
            把八股，
            <br />
            答成<span className="mark">自己的话</span>。
          </h1>

          <p className="hero__lead">
            我是 {site.name}，{site.school}
            {site.major} 2029 届。这里把 Java、MySQL、Redis、JVM
            这些面试题重新写了一遍——不是背答案，而是讲清楚它为什么这样设计。
          </p>

          <div className="hero__actions">
            <Link to="/interview" className="btn btn--red">
              开始刷题
              <ArrowUpRight size={13} />
            </Link>
            <Link to="/writing" className="btn">
              读博客
              <ArrowRight size={13} />
            </Link>
          </div>

          <p className="hero__hint">
            <span aria-hidden="true">✳</span>
            右下角的「语录」可以点，一次只给你一句。
          </p>
        </div>

        <aside className="hero__card">
          <div className="hero__card-bar">
            <span>QUESTION / {String(featured + 1).padStart(2, '0')}</span>
            <button type="button" onClick={nextFeatured}>
              <Refresh size={12} />
              换一题
            </button>
          </div>

          <div className="hero__card-body" key={featuredQuestion.id}>
            <span className="hero__card-cat">{featuredQuestion.category}</span>
            <h2>{featuredQuestion.question}</h2>
            <p>{featuredQuestion.answer[0]}</p>
          </div>

          <Link
            className="hero__card-foot"
            to={`/interview?q=${encodeURIComponent(featuredQuestion.id)}`}
          >
            看完整回答
            <ArrowUpRight size={13} />
          </Link>
        </aside>
      </section>

      <section className="stat-band">
        <div className="stat-band__cell">
          <strong>
            <CountUp value={interviewQuestions.length} />
          </strong>
          <span>道八股整理</span>
        </div>
        <div className="stat-band__cell">
          <strong>
            <CountUp value={interviewCategories.length} />
          </strong>
          <span>个知识分类</span>
        </div>
        <div className="stat-band__cell">
          <strong>
            <CountUp value={posts.length} />
          </strong>
          <span>篇长文</span>
        </div>
        <div className="stat-band__cell stat-band__cell--note">
          <em>2029</em>
          <span>届 · 全栈方向</span>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((copy) => (
            <div className="marquee__group" key={copy}>
              {marqueeItems.map((item) => (
                <span key={`${copy}-${item}`}>
                  {item}
                  <i>✳</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="sec">
        <Reveal>
          <div className="sec__head">
            <div>
              <p className="label">
                <span className="label__dot" />
                KNOWLEDGE MAP / 知识地图
              </p>
              <h2 className="sec__title">从哪一块开始补</h2>
            </div>
            <Link to="/interview" className="text-link">
              全部 {interviewQuestions.length} 题
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </Reveal>

        <div className="cat-grid">
          {categoryCounts.map((item, index) => (
            <Reveal key={item.category} delay={Math.min(index * 30, 180)}>
              <Link
                to={`/interview?cat=${encodeURIComponent(item.category)}`}
                className={`cat-tile cat-tile--${tones[index % tones.length]}`}
              >
                <span className="cat-tile__count">{String(item.count).padStart(2, '0')}</span>
                <span className="cat-tile__name">{item.category}</span>
                <span className="cat-tile__arrow" aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <Reveal>
          <div className="sec__head">
            <div>
              <p className="label">
                <span className="label__dot" />
                RECENT / 最近整理
              </p>
              <h2 className="sec__title">这几题，最近想得比较多</h2>
            </div>
            <Link to="/interview?q=random" className="btn btn--small">
              随机抽一题
              <Refresh size={12} />
            </Link>
          </div>
        </Reveal>

        <div className="recent-q">
          {recentQuestions.map((item, index) => (
            <Reveal key={item.id} delay={index * 50}>
              <Link
                to={`/interview?q=${encodeURIComponent(item.id)}`}
                className="recent-q__row"
              >
                <span className="recent-q__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="recent-q__main">
                  <span className="recent-q__cat">{item.category}</span>
                  <span className="recent-q__question">{item.question}</span>
                </span>
                <span className="recent-q__go" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <Reveal>
          <div className="sec__head">
            <div>
              <p className="label">
                <span className="label__dot" />
                WRITING / 博客
              </p>
              <h2 className="sec__title">代码之外，也写点长的</h2>
            </div>
            <Link to="/writing" className="text-link">
              全部 {posts.length} 篇
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </Reveal>

        <div className="home-posts">
          {latest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 45}>
              <Link to={`/writing/${post.slug}`} className="home-post">
                <span className="home-post__date">{formatDate(post.date)}</span>
                <span className="home-post__title">{post.title}</span>
                <span className="home-post__desc">{post.description}</span>
                <span className="home-post__tags">
                  {post.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
                <span className="home-post__arrow" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <Reveal>
          <div className="about-strip">
            <div className="about-strip__copy">
              <p className="label">ABOUT / 关于我</p>
              <h2>
                在洛阳读软件工程，
                <br />
                也把<span className="serif"> curiosity </span>当专业课。
              </h2>
              <p>
                喜欢把复杂系统讲清楚，也喜欢把页面做到顺手。这个站会继续更新八股和长文，
                欢迎随便逛逛。
              </p>
              <Link to="/about" className="btn btn--small">
                认识一下
                <ArrowRight size={12} />
              </Link>
            </div>
            <div className="about-strip__mono" aria-hidden="true">
              <span>E.</span>
              <em>{site.grade}</em>
              <em>{site.location}</em>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
