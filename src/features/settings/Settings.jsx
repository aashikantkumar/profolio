import { Helmet, HelmetProvider } from "react-helmet-async";
import { useTheme } from "../../context/ThemeContext";
import PageHeading from "../../components/PageHeading";
const palettes = [
  {
    id: "paper",
    name: "Ivory ink",
    description: "Warm paper, charcoal lettering, and a touch of terracotta.",
    paper: "#eee6d7",
    ink: "#8c4f3c",
  },
  {
    id: "parchment",
    name: "Old parchment",
    description: "A sun-warmed page with deeper sepia and earthy ink.",
    paper: "#e8dbc3",
    ink: "#88452d",
  },
  {
    id: "sage",
    name: "Quiet garden",
    description: "Soft botanical paper and calm, moss-colored accents.",
    paper: "#e5e7dc",
    ink: "#526645",
  },
];
export default function Settings() {
  const { theme, changeTheme } = useTheme();
  return (
    <HelmetProvider>
      <Helmet>
        <title>Aashikant Kumar | Appearance</title>
      </Helmet>
      <PageHeading
        eyebrow="07 / MAKE YOURSELF AT HOME"
        title="Choose your"
        accent="paper & ink."
        description="The same sketchbook, with a slightly different mood. Your chosen paper tone stays with you as you explore."
      />
      <div className="paper-palette-grid">
        {palettes.map((palette) => (
          <article
            className="paper-palette"
            data-selected={theme === palette.id}
            key={palette.id}
          >
            <div
              className="paper-palette-preview"
              style={{ background: palette.paper, color: palette.ink }}
              aria-hidden="true"
            >
              <img
                src={`${
                  import.meta.env.BASE_URL
                }illustrations/ink-landscape.webp`}
                alt=""
              />
              <span>ak.</span>
            </div>
            <h2>{palette.name}</h2>
            <p>{palette.description}</p>
            <button
              className={`paper-action${
                theme === palette.id ? "" : " secondary"
              }`}
              aria-pressed={theme === palette.id}
              onClick={() => changeTheme(palette.id)}
            >
              {theme === palette.id ? "Selected ✓" : "Use this palette"}
            </button>
          </article>
        ))}
      </div>
      <p className="paper-home-note" role="status">
        CURRENT PALETTE:{" "}
        {palettes.find((palette) => palette.id === theme)?.name.toUpperCase()}
      </p>
    </HelmetProvider>
  );
}
