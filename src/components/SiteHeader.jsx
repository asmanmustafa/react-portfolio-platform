import ThemeToggle from "./ThemeToggle.jsx";

function SiteHeader({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Asman Studio, back to top">
          <span className="brand-mark" aria-hidden="true">
            AM
          </span>
          <span className="brand-text">
            <strong>Asman Studio</strong>
            <span>Portfolio Platform</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a className="nav-link" href="#projects">
            Work
          </a>
          <a className="nav-link" href="#add-project">
            Add project
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
