import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
const links = [
  ["/", "Home"],
  ["/projects", "Work"],
  ["/about", "About"],
  ["/articles", "Journal"],
  ["/github", "Code"],
  ["/contact", "Contact"],
];
export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="paper-header">
      <Link
        to="/"
        className="paper-brand"
        onClick={() => setOpen(false)}
        aria-label="Aashikant Kumar, home"
      >
        <span>
          ak<i>.</i>
        </span>
        <small>
          AASHIKANT KUMAR
          <br />
          <b>A DEVELOPER’S SKETCHBOOK</b>
        </small>
      </Link>
      <button
        className="paper-menu-toggle"
        aria-expanded={open}
        aria-controls="paper-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close ×" : "Menu +"}
      </button>
      <nav
        id="paper-navigation"
        aria-label="Main navigation"
        className={open ? "is-open" : ""}
      >
        {links.map(([path, name]) => (
          <NavLink
            to={path}
            end={path === "/"}
            onClick={() => setOpen(false)}
            key={path}
          >
            {name}
          </NavLink>
        ))}
        <NavLink
          className="paper-appearance-link"
          to="/settings"
          onClick={() => setOpen(false)}
        >
          Appearance
        </NavLink>
      </nav>
    </header>
  );
}
