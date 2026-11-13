import { Link } from 'react-router'
import { Seo } from '../components/Seo'

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" description="The requested BOBOTale page could not be found." />
      <section className="not-found">
        <div className="container narrow center-text">
          <p className="eyebrow">404</p>
          <h1>This tale has wandered away.</h1>
          <p>The page you are looking for does not exist or may have moved.</p>
          <Link className="button primary" to="/">Return home</Link>
        </div>
      </section>
    </>
  )
}
