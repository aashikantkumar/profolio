import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";
import PageHeading from "../../components/PageHeading";
import "../../paper-theme.css";
export default function ErrorPage() {
  const { theme } = useTheme();
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <div className={`paper-site theme-${theme}`}>
      <NavBar />
      <main className="paper-main">
        <PageHeading
          eyebrow={
            missing ? "404 / A PAGE NOT YET WRITTEN" : "A SMALL INTERRUPTION"
          }
          title={missing ? "A little off" : "Let’s turn"}
          accent={missing ? "the beaten path." : "the page."}
          description={
            missing
              ? "This page doesn’t exist. There’s still plenty to explore in the sketchbook."
              : "This page couldn’t be loaded. Try returning home or exploring my work."
          }
        />
        <div className="paper-actions">
          <Link className="paper-action" to="/">
            Back to home ↗
          </Link>
          <Link className="paper-text-link" to="/projects">
            Explore my work →
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
