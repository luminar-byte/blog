import { useState } from 'react'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'
import { usePageMeta } from '../lib/usePageMeta'

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(projects[0]?.id ?? null)
  usePageMeta('项目 · Elio Li', '后端工程、AI 应用与一些交互实验的实践记录。')

  return (
    <>
      <PageHead
        index="04"
        label="PROJECTS"
        stamp="SELECTED WORK / 2026"
        title={
          <>
            做一些具体的事，
            <br />
            并把它<span className="mark">做好。</span>
          </>
        }
        lead={
          <>
            我相信工程能力长在真实的约束里。
            <br />
            这些项目记录了我对性能、数据与体验的取舍。
          </>
        }
        meta={[
          { label: 'TOTAL', value: `${projects.length} 个` },
          { label: 'SHIPPED', value: `${projects.filter((p) => p.status === '已完成').length} 个` },
          { label: 'STACK', value: 'JAVA / REACT' },
        ]}
      />

      <section className="projects">
        <div className="projects__head">
          <span>INDEX</span>
          <span>PROJECT</span>
          <span>YEAR / STATUS</span>
          <span />
        </div>

        {projects.map((project, index) => {
          const open = openId === project.id
          return (
            <Reveal key={project.id} delay={index * 50}>
              <article className={`proj${open ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="proj__head"
                  aria-expanded={open}
                  aria-controls={`project-detail-${project.id}`}
                  onClick={() => setOpenId(open ? null : project.id)}
                >
                  <span className="proj__index">{project.index}</span>

                  <span className="proj__main">
                    <span className="proj__latin">{project.latin}</span>
                    <span className="proj__name">{project.name}</span>
                    <span className="proj__summary">{project.summary}</span>
                    <span className="proj__tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </span>
                  </span>

                  <span className="proj__meta">
                    <span className="proj__year">{project.year}</span>
                    <span
                      className={`proj__status${project.status === '已完成' ? ' is-done' : ''}`}
                    >
                      {project.status}
                    </span>
                  </span>

                  <span className="proj__toggle" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>

                <div
                  className="proj__detail"
                  id={`project-detail-${project.id}`}
                  style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                >
                  <div className="proj__detail-inner">
                    <div className="proj__items">
                      {project.details.map((detail) => (
                        <div className="proj__item" key={detail.label}>
                          <span>{detail.label}</span>
                          <p>{detail.text}</p>
                        </div>
                      ))}
                    </div>
                    <span className="proj__stamp">
                      {project.latin.split(' / ')[0]} · {project.year}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}

        <p className="projects__note">MORE EXPERIMENTS IN PROGRESS / 更多实验，正在路上。</p>
      </section>
    </>
  )
}
