import { useState } from 'react'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

type LogEntry = {
  id: string
  date: string
  time: string
  tag: 'SITE' | 'BACKEND' | 'STUDY' | 'AI' | 'FRONTEND' | 'LIFE'
  title: string
  text: string
}

const logs: LogEntry[] = [
  {
    id: '023',
    date: '2026.12.11',
    time: '23:40',
    tag: 'SITE',
    title: '把博客整个拆了重建',
    text: '删掉悬浮胶囊导航、光斑背景和所有照片，换成左侧导航轨配单一强调色。结构、排版、动效全部重写，只留下真正想保留的内容。',
  },
  {
    id: '022',
    date: '2026.12.09',
    time: '21:15',
    tag: 'BACKEND',
    title: 'TraceSage：链路列表接口收口',
    text: '列表不返回大字段，分页参数设置上限；Elasticsearch 只负责检索，MySQL 仍是权威存储，双写失败只记录告警。',
  },
  {
    id: '021',
    date: '2026.12.04',
    time: '00:20',
    tag: 'STUDY',
    title: '重读 MySQL 索引',
    text: '回表、覆盖索引、最左前缀。把之前背过的结论，逐个换成执行计划里能亲眼看见的东西。',
  },
  {
    id: '020',
    date: '2026.11.28',
    time: '22:05',
    tag: 'AI',
    title: '给 RAG 加上引用溯源',
    text: '回答末尾标注来源片段。宁可少答一点，也要让人能回到原文自己验证。',
  },
  {
    id: '019',
    date: '2026.11.21',
    time: '19:30',
    tag: 'LIFE',
    title: '下午三点的操场',
    text: '跑完两公里，回来继续改 bug。身体和代码都需要一点耐心。',
  },
  {
    id: '018',
    date: '2026.11.16',
    time: '23:55',
    tag: 'FRONTEND',
    title: '把页面动效减到最少',
    text: '删掉一半 transition 之后，剩下的那几处反而更清楚。动效应该解释层级，而不是提醒你它在动。',
  },
  {
    id: '017',
    date: '2026.11.11',
    time: '20:40',
    tag: 'BACKEND',
    title: 'RabbitMQ 延迟消息关单',
    text: '订单超时关闭、库存回补、优惠券释放，一条延迟消息串起来。兜底的定时任务仍然保留。',
  },
  {
    id: '016',
    date: '2026.11.02',
    time: '01:10',
    tag: 'STUDY',
    title: '期中之后的空档',
    text: '把落下的 JVM 笔记补完，GC 日志终于能读懂一点。慢，但确实在往前走。',
  },
  {
    id: '015',
    date: '2026.10.27',
    time: '22:30',
    tag: 'BACKEND',
    title: 'MukoBazaar 完整复盘',
    text: '防超卖最终落在 Redis 原子预扣减加数据库乐观锁兜底，补偿任务每五分钟扫一次，接受最终一致。',
  },
  {
    id: '014',
    date: '2026.10.15',
    time: '21:00',
    tag: 'AI',
    title: '第一次跑通 LangChain4j',
    text: '模型成功调用工具的那一刻，比想象中安静。接下来要处理的是错误、重试和边界。',
  },
  {
    id: '013',
    date: '2026.09.30',
    time: '18:20',
    tag: 'LIFE',
    title: '国庆前的图书馆',
    text: '人很少，适合把学习路线重新排一遍。把「想学」改成「这周做什么」。',
  },
  {
    id: '012',
    date: '2026.09.12',
    time: '20:00',
    tag: 'STUDY',
    title: '大二上的第一周',
    text: '课表变满，还是给代码留了晚上。这学期想把 Spring Cloud 和消息队列真正用进项目里。',
  },
]

const filters = ['全部', 'SITE', 'BACKEND', 'STUDY', 'AI', 'FRONTEND', 'LIFE'] as const

const nowRows = [
  { label: '在做', value: 'TraceSage 链路检索与拓扑' },
  { label: '在学', value: 'LangChain4j / RAG 工程化' },
  { label: '在读', value: 'MySQL 索引与事务' },
]

export default function Moments() {
  const [active, setActive] = useState<(typeof filters)[number]>('全部')
  const [query, setQuery] = useState('')
  usePageMeta(
    `动态 · ${site.name}`,
    '开发日志：项目进度、学习笔记与一些慢下来的时刻。',
  )

  const keyword = query.trim().toLowerCase()
  const shown = logs.filter((entry) => {
    const matchTag = active === '全部' || entry.tag === active
    const matchQuery =
      !keyword ||
      entry.title.toLowerCase().includes(keyword) ||
      entry.text.toLowerCase().includes(keyword)
    return matchTag && matchQuery
  })

  return (
    <>
      <PageHead
        index="03"
        label="MOMENTS / LOG"
        stamp={`SYNCED ${logs[0].date.replaceAll('.', '-')} ${logs[0].time}`}
        title={
          <>
            把日子拆成
            <br />
            一条条<span className="mark">日志。</span>
          </>
        }
        lead={
          <>
            代码会报错，需求会改，日子还是要一天天过。
            <br />
            这里记录项目进度、学习笔记，和一些慢下来的时刻。
          </>
        }
        meta={[
          { label: 'ENTRIES', value: `${logs.length} 条` },
          { label: 'ZONE', value: 'UTC+8' },
          { label: 'MODE', value: 'APPEND ONLY' },
        ]}
      />

      <section className="log">
        <Reveal>
          <div className="log__now frame">
            <div className="log__now-main">
              <p className="label">NOW / CURRENT CONTEXT</p>
              <dl>
                {nowRows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="log__now-side">
              <span>STATUS</span>
              <strong>BUILDING</strong>
              <p>大二上 · 2029 届</p>
            </div>
          </div>
        </Reveal>

        <div className="log__toolbar">
          <div className="chips" role="group" aria-label="按类型筛选日志">
            {filters.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`chip${active === tag ? ' is-active' : ''}`}
                aria-pressed={active === tag}
                onClick={() => setActive(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
          <label className="field log__search">
            <span className="sr-only">搜索日志</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="SEARCH LOG"
            />
          </label>
        </div>

        {shown.length === 0 ? (
          <div className="empty">
            <p className="empty__title">这一段还没有记录。</p>
            <p>换个筛选条件，或者清空搜索。</p>
            <button
              type="button"
              className="btn btn--small"
              onClick={() => {
                setActive('全部')
                setQuery('')
              }}
            >
              重置
            </button>
          </div>
        ) : (
          <ol className="log__list">
            {shown.map((entry, index) => (
              <Reveal key={entry.id} delay={Math.min(index * 40, 160)}>
                <li className="log-entry">
                  <div className="log-entry__time">
                    <span>{entry.date}</span>
                    <em>{entry.time}</em>
                  </div>
                  <div className="log-entry__body">
                    <div className="log-entry__head">
                      <span className="log-entry__tag">{entry.tag}</span>
                      <h2 className="log-entry__title">{entry.title}</h2>
                    </div>
                    <p>{entry.text}</p>
                  </div>
                  <span className="log-entry__id">#{entry.id}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        )}

        <p className="log__end">END OF LOG · 未完待续</p>
      </section>
    </>
  )
}
