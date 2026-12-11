import { ArrowUpRightIcon } from "./Icons.jsx";

function Hero({ projectCount, visibleCount, featuredProjects }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Portfolio platform · 2026
          </p>

          <h1 id="hero-title">
            Work worth <em>sharing.</em>
          </h1>

          <p className="hero-lede">
            A living archive of experiments, products, and design-led builds.
            Add a project, search the collection, and keep the story moving.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#add-project">
              Add a project
              <ArrowUpRightIcon />
            </a>
            <a className="button button-ghost" href="#projects">
              Browse the archive
            </a>
          </div>

          <dl className="hero-stats">
            <div>
              <dt>Projects</dt>
              <dd>{projectCount}</dd>
            </div>
            <div>
              <dt>Showing</dt>
              <dd>{visibleCount}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>React</dd>
            </div>
          </dl>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit" />
          <div className="showcase-stack">
            {featuredProjects.map((project, index) => (
              <div
                className={`showcase-card showcase-${index + 1}`}
                key={project.id}
              >
                <div className={`showcase-thumb gradient-${index + 1}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="showcase-body">
                  <span className="showcase-kicker">Selected work</span>
                  <p>{project.title}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="hero-badge">
            <span>SPA</span>
            <small>
              Single page
              <br />
              application
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
