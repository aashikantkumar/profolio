import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import InkIntro from "../features/home/InkIntro";
import Footer from "./Footer";
import NavBar from "./NavBar";
import Pages from "./Pages";
import { useTheme } from "../context/ThemeContext";
import "../paper-theme.css";
export default function Main() {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      {pathname === "/" && <InkIntro />}
      <div id="portfolio-shell" className={`paper-site theme-${theme}`}>
        <a className="paper-skip-link" href="#page-content">
          Skip to content
        </a>
        <NavBar />
        <Pages />
        <Footer />
      </div>
    </>
  );
}
