import type { ReactNode } from 'react'

type PageHeadProps = {
  index: string
  label: string
  stamp: string
  title: ReactNode
  lead?: ReactNode
  meta?: { label: string; value: string }[]
}

export default function PageHead({ index, label, stamp, title, lead, meta }: PageHeadProps) {
  return (
    <header className="phead">
      <div className="phead__bar">
        <span>
          {index} / {label}
        </span>
        <span>{stamp}</span>
      </div>
      <h1 className="phead__title">{title}</h1>
      {lead || meta ? (
        <div className="phead__body">
          {lead ? <p className="phead__lead">{lead}</p> : <span />}
          {meta ? (
            <dl className="phead__meta">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      ) : null}
    </header>
  )
}
