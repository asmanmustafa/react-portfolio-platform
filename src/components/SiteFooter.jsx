import { ArrowUpRightIcon } from "./Icons.jsx";

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark brand-mark-small" aria-hidden="true">
            AM
          </span>
          <div>
            <strong>Asman Studio</strong>
            <span>Portfolio Platform</span>
          </div>
        </div>

        <p className="footer-note">
          Built with React + Vite.{" "}
          <a
            href="https://github.com/asmanmustafa"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub
            <ArrowUpRightIcon />
          </a>
        </p>
      </div>
    </footer>
  );
}

export default SiteFooter;
