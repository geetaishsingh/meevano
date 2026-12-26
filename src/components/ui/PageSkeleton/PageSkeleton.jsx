import "./PageSkeleton.scss";

/**
 * Full-page loading skeleton matching the Meevano hero + card-grid layout.
 */
export default function PageSkeleton() {
  return (
    <main className="ui-page-skeleton" aria-busy="true" aria-label="Loading page">
      <section className="ui-page-skeleton__hero">
        <div className="ui-page-skeleton__hero-inner">
          <div className="ui-page-skeleton__copy">
            <span className="skeleton-block skeleton-pill" />
            <span className="skeleton-block skeleton-title" />
            <span className="skeleton-block skeleton-title is-short" />
            <span className="skeleton-block skeleton-text" />
            <span className="skeleton-block skeleton-text is-medium" />
            <div className="ui-page-skeleton__actions">
              <span className="skeleton-block skeleton-btn" />
              <span className="skeleton-block skeleton-btn is-secondary" />
            </div>
            <div className="ui-page-skeleton__checks">
              <span className="skeleton-block skeleton-chip" />
              <span className="skeleton-block skeleton-chip" />
              <span className="skeleton-block skeleton-chip" />
            </div>
          </div>

          <div className="ui-page-skeleton__panel">
            <div className="ui-page-skeleton__panel-head">
              <span className="skeleton-block skeleton-avatar" />
              <div className="ui-page-skeleton__panel-meta">
                <span className="skeleton-block skeleton-line" />
                <span className="skeleton-block skeleton-line is-short" />
              </div>
            </div>
            <div className="ui-page-skeleton__panel-tiles">
              <span className="skeleton-block skeleton-tile" />
              <span className="skeleton-block skeleton-tile" />
              <span className="skeleton-block skeleton-tile" />
            </div>
          </div>
        </div>
      </section>

      <section className="ui-page-skeleton__section">
        <div className="ui-page-skeleton__section-inner">
          <div className="ui-page-skeleton__section-head">
            <span className="skeleton-block skeleton-pill" />
            <span className="skeleton-block skeleton-heading" />
            <span className="skeleton-block skeleton-text is-short" />
          </div>

          <div className="ui-page-skeleton__grid">
            {[0, 1, 2].map((item) => (
              <div className="ui-page-skeleton__card" key={item}>
                <span className="skeleton-block skeleton-icon" />
                <span className="skeleton-block skeleton-line" />
                <span className="skeleton-block skeleton-text" />
                <span className="skeleton-block skeleton-text is-short" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
