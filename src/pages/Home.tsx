import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ArrowRight, ArrowUpRight, Refresh } from '../components/Icons'
import { interviewQuestions } from '../data/interview'
import { projects } from '../data/projects'
import { quoteCount, quoteMeta, quotes } from '../data/quotes'
import { site } from '../data/site'
import { formatDate, getPosts } from '../lib/posts'
import { useLocalTime } from '../lib/useLocalTime'
import { usePageMeta } from '../lib/usePageMeta'

const stackGroups = [
  { label: 'LANG', items: ['Java', 'TypeScript', 'SQL'] },
  { label: 'BACKEND', items: ['Spring Boot', 'MySQL', 'Redis', 'RabbitMQ'] },
  { label: 'AI', items: ['LangChain4j', 'RAG', 'SSE'] },
  { label: 'FRONTEND', items: ['React', 'Vite', 'CSS'] },
]

const nowItems = [
  {
    index: '01',
    label: '在做',
    text: 'TraceSage 链路检索与拓扑，把采集到的调用链还原成能读的图。',
  },
  {
    index: '02',
    label: '在学',
    text: 'LangChain4j 与 RAG 的工程化落地，重点在切分、召回与引用溯源。',
  },
  {
    index: '03',
    label: '在读',
    text: 'MySQL 索引与事务，把零散的笔记重新串成一张能用的知识地图。',
  },
]

const entries = [
  { to: '/moments', index: '03', name: '动态', en: 'LOG', note: '每天一点进度' },
  { to: '/projects', index: '04', name: '项目', en: 'PROJECTS', note: '四个具体的系统' },
  { to: '/interview', index: '05', name: '八股', en: 'QA', note: '用自己的话重写' },
  { to: '/lab', index: '06', name: '实验室', en: 'LAB', note: '会回应你的泡泡' },
  { to: '/quotes', index: '07', name: '语录', en: 'ORACLE', note: '点一下，神就来了' },
  { to: '/about', index: '08', name: '关于', en: 'ABOUT', note: '一份简单的档案' },
]

export default function Home() {
  const posts = getPosts()
  const latest = posts.slice(0, 4)
  const time = useLocalTime()
  usePageMeta(`${site.name} · ${site.tagline}`, site.description)

  const [quoteIndex, setQuoteIndex] = useState(() =>
    Math.floor(Math.random() * quotes.length),
  )
  const quote = quotes[quoteIndex]
  const quoteInfo = quoteMeta[quote.author]

  const stats = useMemo(
    () => [
      { value: String(posts.length).padStart(2, '0'), label: '篇文章' },
      { value: String(quoteCount).padStart(2, '0'), label: '条语录' },
      { value: String(interviewQuestions.length).padStart(2, '0'), label: '道八股' },
      { value: String(projects.length).padStart(2, '0'), label: '个项目' },
    ],
    [posts.length],
  )

  const nextQuote = () => {
    setQuoteIndex((current) => {
      if (quotes.length < 2) return current
      let next = current
      while (next === current) next = Math.floor(Math.random() * quotes.length)
      return next
    })
  }

  return (
    <>
      <section className="hero">
        <div className="hero__grid">
          <div className="hero__copy">
            <p className="label">
              <span className="label__dot" />
              SOFTWARE ENGINEERING / 2029
            </p>

            <h1 className="hero__title">
              把系统做<span className="mark">稳</span>，
              <br />
              把体验做<span className="mark">顺</span>。
            </h1>

            <p className="hero__lead">
              我是 {site.name}，{site.school}
              {site.major} 2029 届，目前{site.grade}。方向是 Java 后端，也把前端体验当作工程的一部分。
              这里存放写过的文章、做过的系统、背过的八股，和一些朋友留下的语录。
            </p>

            <div className="hero__actions">
              <Link to="/writing" className="btn btn--primary">
                阅读博客
                <ArrowUpRight size={13} />
              </Link>
              <Link to="/quotes" className="btn">
                打开语录终端
                <ArrowRight size={13} />
              </Link>
            </div>

            <dl className="hero__facts">
              <div>
                <dt>BASE</dt>
                <dd>{site.location} · {site.school}</dd>
              </div>
              <div>
                <dt>FOCUS</dt>
                <dd>Java 后端 / AI 应用</dd>
              </div>
              <div>
                <dt>STATUS</dt>
                <dd>
                  <i className="dot" />
                  开放实习机会
                </dd>
              </div>
            </dl>
          </div>

          <aside className="console frame" aria-label="个人状态终端">
            <div className="console__bar">
              <span>elio@bytebrew</span>
              <span>~/signal</span>
              <span className="console__lights" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="console__body">
              <p className="console__line">
                <span className="console__prompt">$</span> whoami
              </p>
              <p className="console__out">elio.li / software engineering student</p>

              <p className="console__line">
                <span className="console__prompt">$</span> cat focus.txt
              </p>
              <p className="console__out">
                java · spring boot · mysql · redis
                <br />
                learning langchain4j / rag
              </p>

              <p className="console__line">
                <span className="console__prompt">$</span> ls ./latest
              </p>
              <div className="console__files">
                {latest.slice(0, 3).map((post) => (
                  <Link key={post.slug} to={`/writing/${post.slug}`} className="console__file">
                    <span>{post.slug}.md</span>
                    <em>{formatDate(post.date)}</em>
                  </Link>
                ))}
              </div>

              <p className="console__line">
                <span className="console__prompt">$</span>
                <span className="console__caret" aria-hidden="true" />
              </p>
            </div>
            <div className="console__foot">
              <span>LOCAL {time || '--:--'}</span>
              <span>UTC+8</span>
              <span>SESSION 01</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="stats-band">
        {stats.map((stat) => (
          <div className="stats-band__cell" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
        <div className="stats-band__cell stats-band__cell--note">
          <span className="label">SINCE 2026 · STILL BUILDING</span>
        </div>
      </section>

      <section className="sec">
        <Reveal>
          <div className="sec__head">
            <div>
              <p className="label">
                <span className="label__dot" />
                LATEST / 最近更新
              </p>
              <h2 className="sec__title">最近写下的字</h2>
            </div>
            <Link to="/writing" className="text-link">
              全部 {posts.length} 篇
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </Reveal>

        <div className="latest">
          {latest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 50}>
              <Link to={`/writing/${post.slug}`} className="latest__row">
                <span className="latest__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="latest__date">{formatDate(post.date)}</span>
                <span className="latest__main">
                  <span className="latest__title">{post.title}</span>
                  <span className="latest__desc">{post.description}</span>
                </span>
                <span className="latest__tag">{post.tags[0] ?? 'NOTE'}</span>
                <span className="latest__arrow" aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="home-split">
          <Reveal className="home-split__col">
            <p className="label">NOW / 正在发生</p>
            <h2 className="sec__title">这段时间的三件事</h2>
            <div className="now-list">
              {nowItems.map((item) => (
                <div className="now-item" key={item.index}>
                  <span className="now-item__index">{item.index}</span>
                  <div>
                    <span className="now-item__label">{item.label}</span>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/moments" className="text-link">
              看完整动态
              <ArrowRight size={12} />
            </Link>
          </Reveal>

          <Reveal className="home-split__col" delay={90}>
            <div className="quote-mini frame">
              <div className="quote-mini__bar">
                <span>quote --random</span>
                <button type="button" className="quote-mini__btn" onClick={nextQuote}>
                  <Refresh size={12} />
                  换一条
                </button>
              </div>
              <div className="quote-mini__body">
                <span className="quote-mini__index">
                  NO.{String(quoteIndex + 1).padStart(3, '0')} · {quoteInfo.en}
                </span>
                <p className="quote-mini__text" key={quote.id}>
                  「{quote.text}」
                </p>
                <span className="quote-mini__author">
                  —— {quote.author} / {quoteInfo.source}
                </span>
              </div>
              <div className="quote-mini__foot">
                <Link to="/quotes" className="text-link">
                  进入语录终端
                  <ArrowUpRight size={12} />
                </Link>
                <span className="quote-mini__count">{quoteCount} QUOTES LOADED</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <Reveal>
          <div className="sec__head">
            <div>
              <p className="label">
                <span className="label__dot" />
                TOOLKIT / 常用的工具
              </p>
              <h2 className="sec__title">手边这套东西</h2>
            </div>
            <span className="sec__note">NO FRAMEWORK HYPE</span>
          </div>
        </Reveal>

        <div className="toolkit">
          {stackGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 60}>
              <div className="toolkit__group">
                <span className="toolkit__label">{group.label}</span>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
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
                INDEX / 站点索引
              </p>
              <h2 className="sec__title">还有这些可以逛</h2>
            </div>
            <span className="sec__note">PICK A DOOR</span>
          </div>
        </Reveal>

        <div className="index-grid">
          {entries.map((item, index) => (
            <Reveal key={item.to} delay={index * 45}>
              <Link to={item.to} className="index-card">
                <span className="index-card__top">
                  <span className="index-card__index">{item.index}</span>
                  <span className="index-card__en">{item.en}</span>
                </span>
                <span className="index-card__name">{item.name}</span>
                <span className="index-card__note">{item.note}</span>
                <span className="index-card__arrow" aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
