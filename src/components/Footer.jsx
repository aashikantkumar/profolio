import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="paper-footer">
      <div className="paper-footer-invitation">
        <p className="paper-eyebrow">THE NEXT CHAPTER</p>
        <Link to="/contact">
          Let’s make something <em>meaningful.</em>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="paper-footer-bottom">
        <p>
          © {new Date().getFullYear()} Aashikant Kumar
          <span>Made with curiosity & a little imagination.</span>
        </p>
        <div>
          <a
            href="https://github.com/aashikantkumar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/aashikant-kumar-89898627b/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <Link to="/settings">Appearance</Link>
        </div>
      </div>
    </footer>
  );
}
