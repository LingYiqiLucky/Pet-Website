import { Link } from "react-router";
import { Seo } from "../components/Seo";

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" description="The requested BOBOTale page could not be found." />
      <section className="not-found">
        <div className="container narrow center-text not-found-card">
          <p className="not-found-code" aria-hidden="true">
            404
          </p>
          <p className="eyebrow">Page not found</p>
          <h1>This tale has wandered away</h1>
          <p>The page you are looking for does not exist or may have moved.</p>
          <div className="not-found-actions">
            <Link className="button primary" to="/">
              Return home
            </Link>
            <Link className="button secondary" to="/products">
              View products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
