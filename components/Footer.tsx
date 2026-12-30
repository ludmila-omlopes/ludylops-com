import { SITE } from "@/lib/site";

export function Footer() {
  const linkStyle = {
    color: "var(--fg)",
    textDecoration: "underline",
    textUnderlineOffset: 4,
  } as const;

  return (
    <footer
      className="site-footer"
      style={{
        borderTop: "1px solid var(--fg)",
        padding: "28px 40px 40px",
        display: "flex",
        justifyContent: "space-between",
        fontSize: 14,
        background: "var(--bg)",
        color: "var(--fg)",
      }}
    >
      <div className="site-footer-links" style={{ display: "flex", gap: 20 }}>
        <a href={SITE.YT_LUDYLOPS_URL} target="_blank" rel="noreferrer" style={linkStyle}>
          YouTube
        </a>
        <a href={SITE.GH_URL} target="_blank" rel="noreferrer" style={linkStyle}>
          GitHub
        </a>
        <a href={SITE.IG_URL} target="_blank" rel="noreferrer" style={linkStyle}>
          Instagram
        </a>
        <a href={SITE.X_URL} target="_blank" rel="noreferrer" style={linkStyle}>
          X
        </a>
        <a href={SITE.TH_URL} target="_blank" rel="noreferrer" style={linkStyle}>
          Threads
        </a>
        <a href={SITE.DC_URL} target="_blank" rel="noreferrer" style={linkStyle}>
          Discord
        </a>
      </div>
      <div className="site-footer-credit" style={{ opacity: 0.6 }}>
        Feito com amor (e Codex) por Ludmila Lopes &#x1FA77;
      </div>
    </footer>
  );
}
