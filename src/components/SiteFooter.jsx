import { ArrowUpRightIcon } from "./Icons.jsx";

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>Personal Project Showcase App · Built with React + Vite</p>
        <a
          href="https://github.com/asmanmustafa"
          target="_blank"
          rel="noreferrer"
        >
          View GitHub
          <ArrowUpRightIcon />
        </a>
      </div>
    </footer>
  );
}

export default SiteFooter;
