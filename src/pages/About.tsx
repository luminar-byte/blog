import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import { ArrowRight, ArrowUpRight } from '../components/Icons'
import { facts, learningPath, skills } from '../data/profile'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

const stackGroups = [
  { label: '语言', items: ['Java', 'TypeScript', 'SQL'] },
  { label: '后端', items: ['Spring Boot', 'MySQL', 'Redis', 'RabbitMQ'] },
  { label: 'AI', items: ['LangChain4j', 'RAG', 'Prompt'] },
  { label: '前端', items: ['React', 'Vite', 'CSS'] },
]

const principles = [
  {
    index: '01',
    title: '先正确，再优雅',
    text: '能跑通只是起点。清晰的边界、可预期的失败，比技巧更值得花时间。',
  },
  {
    index: '02',
    title: '清晰胜过聪明',
    text: '让代码和生活都少一点解释成本，是我长期练习的方向。',
  },
  {
    index: '03',
    title: '细节是体验的一部分',
    text: '一个顺滑的过渡、一句准确的提示，都会改变人使用产品时的感受。',
  },
]

const nowItems = [
  { index: '01', title: '正在学习', text: 'LangChain4j 与 Agent 的工程化落地。' },
  { index: '02', title: '正在整理', text: 'MySQL 与 Redis 的知识地图，把实践重新串成体系。' },
  { index: '03', title: '正在打磨', text: '这个博客的排版、动效与交互细节。' },
]

export default function About() {
  usePageMeta(
    `关于 · ${site.name}`,
    `关于 ${site.name}：${site.school} ${site.major}，关注后端工程、AI 应用与前端体验。`,
  )

  return (
    <>
      <PageHead
        index="08"
        label="ABOUT"
        stamp="DOSSIER / ELIO LI"
        title={
          <>
            把复杂留给系统，
            <br />
            把<span className="mark">温柔</span>留给体验。
          </>
        }
        lead={
          <>
            你好，我是 {site.name}。在洛阳读软件工程，
            <br />
            这里记录代码、思考，以及一些认真做出来的小东西。
          </>
        }
        meta={[
          { label: 'ROLE', value: site.role },
          { label: 'YEAR', value: '2029 届' },
          { label: 'BASE', value: site.location },
        ]}
      />

      <section className="about">
        <div className="about__profile">
          <Reveal>
            <aside className="about__card frame" aria-label="个人档案">
              <div className="about__card-bar">
                <span>PROFILE.DAT</span>
                <span>REV 06</span>
              </div>
              <dl className="about__schema">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.en}</dt>
                    <dd>
                      {fact.href ? <a href={fact.href}>{fact.value}</a> : fact.value}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>GRADE</dt>
                  <dd>{site.grade} / 2029 届</dd>
                </div>
                <div>
                  <dt>PERIOD</dt>
                  <dd>{site.period}</dd>
                </div>
              </dl>
              <div className="about__card-foot">
                <span>STATUS · OPEN TO INTERNSHIP</span>
                <span className="dot" />
              </div>
            </aside>
          </Reveal>

          <div className="about__copy">
            <Reveal>
              <p className="about__lead">
                我是一名全栈开发者，主要精力在后端工程，也喜欢把前端体验打磨到顺手。
              </p>
            </Reveal>
            <Reveal delay={70}>
              <p>
                在{site.school}读{site.major}，日常与 Java、Spring Boot、MySQL、Redis
                打交道，正在学习基于 LangChain4j 的 Agent 开发。比起追新，我更想弄清楚
                每项技术背后的取舍：它解决了什么问题，又带来了什么代价。
              </p>
            </Reveal>
            <Reveal delay={130}>
              <p>
                写博客对我来说不是输出焦虑，而是整理思路。把一件事讲清楚的过程，
                往往能暴露自己还没想明白的地方。剩下的一点时间，会分给跑步和咖啡。
              </p>
            </Reveal>
            <Reveal delay={190}>
              <div className="about__actions">
                <Link to="/resume" className="btn btn--primary">
                  查看简历
                  <ArrowUpRight size={13} />
                </Link>
                <a className="btn" href={`mailto:${site.email}`}>
                  写封邮件
                  <ArrowRight size={13} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="about__grid">
          <Reveal>
            <section className="about__block">
              <div className="about__block-head">
                <p className="label">NOW / 最近</p>
                <span className="about__line" />
              </div>
              <div className="about__rows">
                {nowItems.map((item) => (
                  <div className="about__row" key={item.index}>
                    <span className="about__row-index">{item.index}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal delay={90}>
            <section className="about__block">
              <div className="about__block-head">
                <p className="label">PRINCIPLES / 相信的事</p>
                <span className="about__line" />
              </div>
              <div className="about__rows">
                {principles.map((item) => (
                  <div className="about__row" key={item.index}>
                    <span className="about__row-index">{item.index}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </div>

        <Reveal>
          <section className="about__stack">
            <div className="about__block-head">
              <p className="label">STACK / 工具箱</p>
              <span className="about__line" />
            </div>
            <div className="about__stack-grid">
              {stackGroups.map((group) => (
                <div className="about__stack-group" key={group.label}>
                  <span>{group.label}</span>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="about__resume" id="resume">
            <div className="about__block-head">
              <p className="label">RESUME / 一页简历</p>
              <span className="about__line" />
            </div>

            <div className="about__resume-grid">
              <div className="about__edu frame">
                <span className="about__edu-tag">EDUCATION</span>
                <h3>{site.school}</h3>
                <p className="about__edu-meta">
                  {site.major} · 本科 · {site.grade} / {site.location}
                </p>
                <p className="about__edu-desc">
                  主修 Java 后端与计算机基础，把课程项目一路做成可以真正跑起来的系统。
                  从单体到缓存、消息队列与搜索，再到现在正在尝试的 AI Agent。
                </p>
                <div className="about__path">
                  <span>学习路径</span>
                  <div>
                    {learningPath.map((item) => (
                      <em key={item}>{item}</em>
                    ))}
                  </div>
                </div>
              </div>

              <div className="about__skills frame">
                <span className="about__edu-tag">SKILLS</span>
                <h3>技能与方向</h3>
                <p className="about__edu-meta">后端工程 · AI 应用 · 前端体验</p>
                <div className="about__skill-list">
                  {skills.map((skill) => (
                    <div className="about__skill" key={skill.label}>
                      <div className="about__skill-meta">
                        <span>{skill.label}</span>
                        <em>{skill.value}%</em>
                      </div>
                      <div
                        className="about__skill-track"
                        role="progressbar"
                        aria-valuenow={skill.value}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={skill.label}
                      >
                        <span style={{ width: `${skill.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="about__skill-note">自评进度，只代表当前熟练度，不代表终点。</p>
                <Link to="/resume" className="text-link">
                  打开完整简历
                  <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="about__cta">
            <div>
              <p className="label">KEEP EXPLORING</p>
              <h2>如果你也喜欢做点有趣的东西。</h2>
            </div>
            <div className="about__cta-actions">
              <Link to="/projects" className="btn btn--primary">
                看看做过的项目
                <ArrowUpRight size={13} />
              </Link>
              <Link to="/writing" className="text-link">
                读读文章
                <ArrowRight size={12} />
              </Link>
            </div>
          </section>
        </Reveal>
      </section>
    </>
  )
}
