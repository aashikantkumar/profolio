import { Outlet, useLocation, useNavigation } from "react-router-dom";
export default function Pages() {
  const { pathname } = useLocation();
  const { state } = useNavigation();
  return (
    <main className="paper-main" id="page-content" tabIndex={-1}>
      <div className="paper-navigation-status" role="status">
        {state === "loading" ? "Turning the page…" : ""}
      </div>
      <div className="paper-page-content" key={pathname}>
        <Outlet />
      </div>
    </main>
  );
}
