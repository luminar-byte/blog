import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFound() {
  usePageMeta('页面未找到 · Elio Li')

  return (
    <section className="nf">
      <p className="label">
        <span className="label__dot" />
        ERROR / 404
      </p>
      <span className="nf__code" aria-hidden="true">
        404
      </span>
      <h1 className="nf__title">这页像泡泡一样，消失了。</h1>
      <p className="nf__text">你访问的页面不存在，或者已经被我收进了抽屉。</p>
      <Link to="/" className="btn btn--primary">
        回到首页
        <ArrowRight size={13} />
      </Link>
    </section>
  )
}
