import Image from "next/image";
import Link from "next/link";
import { GlitchVerb } from "@/components/GlitchVerb";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { getListedBlogPosts } from "@/lib/blog-posts";
import { CHANNEL_STATS } from "@/lib/channel-stats";
import { FEATURED_PROJECTS, PROJECTS } from "@/lib/projects";
import { SERIES } from "@/lib/series";

const LABEL_STYLE = {
  fontSize: 13,
  textTransform: "uppercase" as const,
  letterSpacing: ".18em",
  opacity: 0.55,
  fontWeight: 500,
};

const SOCIALS: Array<[string, string]> = [
  ["Threads", SITE.TH_URL],
  ["X", SITE.X_URL],
  ["Discord", SITE.DC_URL],
];

export default function HomePage() {
  const postCount = getListedBlogPosts().length;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.NAME,
    url: SITE.URL,
    image: `${SITE.URL}/ludpfp.jpg`,
    jobTitle: "Engenheira e criadora de conteúdo",
    description: SITE.DESCRIPTION,
    knowsAbout: ["Criação de conteúdo", "YouTube", "Jogos", "Game design", "Inteligência artificial", "Automação", "Desenvolvimento web"],
    sameAs: [SITE.YT_LUDYLOPS_URL, SITE.YT_GAMES_URL, SITE.GH_URL, SITE.X_URL, SITE.TH_URL, SITE.DC_URL],
  };

  return (
    <main style={{ background: "var(--bg)", color: "var(--fg)", minHeight: "100%" }}>
      <JsonLd data={personJsonLd} />
      {/* HERO */}
      <section
        className="home-hero"
        style={{
          padding: "56px 40px 72px",
          maxWidth: 1400,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)",
          gap: 64,
          alignItems: "stretch",
        }}
      >
        <div
          className="home-hero-copy"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: 480,
          }}
        >
          <div>
            <div style={{ ...LABEL_STYLE, marginBottom: 20 }}>Oi, eu sou a Ludmila</div>
            <h1
              className="home-title"
              style={{
                margin: 0,
                fontWeight: 800,
                fontFamily: "var(--font-display)",
                fontSize: "clamp(68px, 8.6vw, 132px)",
                lineHeight: 0.92,
                letterSpacing: "-0.05em",
              }}
            >
              <span style={{ display: "block" }}>
                Eu <GlitchVerb words={["crio", "desenvolvo", "automatizo", "jogo"]} />
              </span>
              <span style={{ display: "block" }}>coisas.</span>
            </h1>
          </div>

          <div className="home-intro" style={{ marginTop: 40, maxWidth: 540 }}>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5 }}>
              Engenheira de formação, curiosa por natureza. Construo ferramentas com IA, estudo game
              design e conto tudo no YouTube.
            </p>
          </div>
        </div>

        <div className="home-portrait-wrap" style={{ position: "relative" }}>
          <div
            className="home-portrait"
            style={{
              aspectRatio: "4/5",
              overflow: "hidden",
              background: "var(--fg)",
              width: "100%",
              height: "100%",
              minHeight: 480,
            }}
          >
            <Image
              src="/ludmila.jpg"
              alt="Ludmila"
              width={1104}
              height={1472}
              priority
              sizes="(max-width: 1180px) min(100vw, 520px), 42vw"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        </div>
      </section>

      {/* PORTFOLIO: projects, channel, games and contact */}
      <section className="home-pillars">
        <div className="home-pillar">
          <h2 className="home-pillar-title">Construo.</h2>
          <div className="home-pillar-links">
            {FEATURED_PROJECTS.map((project) => (
              <a
                className="home-pillar-link"
                key={project.href}
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="home-pillar-link-title">{project.title}</span>
                <span className="home-pillar-link-description">{project.description}</span>
                <span className="home-pillar-link-meta" aria-hidden>
                  ↗
                </span>
              </a>
            ))}
            <Link className="home-pillar-more" href="/build">
              Ver todos os {PROJECTS.length} projetos <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="home-pillar">
          <h2 className="home-pillar-title">Crio.</h2>
          <div className="home-pillar-links">
            <Link className="home-pillar-link" href="/youtube">
              <span className="home-pillar-link-title">YouTube</span>
              <span className="home-pillar-link-description">
                Vídeos editados no Ludylops. Campanhas e lives no LudylopsGames. Juntos, já passaram
                de {CHANNEL_STATS.views} visualizações.
              </span>
              <span className="home-pillar-link-meta">
                2 canais · +{CHANNEL_STATS.liveHours} h de live <span aria-hidden>→</span>
              </span>
            </Link>
            <Link className="home-pillar-link" href="/blog">
              <span className="home-pillar-link-title">Blog</span>
              <span className="home-pillar-link-description">
                Textos sobre tech, jogos, IA e experimentos.
              </span>
              <span className="home-pillar-link-meta">
                {postCount} textos <span aria-hidden>→</span>
              </span>
            </Link>
            <div className="home-pillar-link">
              <h3 className="home-pillar-link-title">Redes sociais</h3>
              <ul className="home-socials">
                {SOCIALS.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {label} <span aria-hidden>↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="home-pillar" id="jogos">
          <h2 className="home-pillar-title">Jogo.</h2>
          <div className="home-pillar-links">
            <p className="home-pillar-text">
              Campanhas inteiras ao vivo, do começo ao fim, com o chat junto.
            </p>
            <ul className="home-games">
              {SERIES.map((series) => (
                <li key={series.title}>
                  <a href={series.url} target="_blank" rel="noreferrer">
                    {series.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="home-pillar home-pillar--last" id="contato">
          <h2 className="home-pillar-title">Contato.</h2>
          <div className="home-pillar-links">
            <p className="home-pillar-text">
              Quer conversar sobre um projeto, um vídeo ou um jogo? Me escreve.
            </p>
            <a className="home-contact-email" href={`mailto:${SITE.EMAIL}`}>
              {SITE.EMAIL}
            </a>
            <p className="home-pillar-text">
              Também estou no{" "}
              <a href={SITE.DC_URL} target="_blank" rel="noreferrer">
                Discord
              </a>{" "}
              e no{" "}
              <a href={SITE.GH_URL} target="_blank" rel="noreferrer">
                GitHub
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
