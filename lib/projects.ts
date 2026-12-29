export type Project = {
  title: string;
  description: string;
  href: string;
  /** Shown on the home page too. */
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "ludylops.live",
    description:
      "Nasceu da minha própria live: o chat interage, sugere jogos e manda quotes pra tela, tudo integrado com Streamer.bot e OBS.",
    href: "https://ludylops.live",
    featured: true,
  },
  {
    title: "filazo.app",
    description:
      "Uma biblioteca que junta listas de jogos de várias fontes, feita para aposentar a planilha de \"o que jogar depois\".",
    href: "https://filazo.app",
    featured: true,
  },
  {
    title: "YouTube Analyzer MCP",
    description:
      "Ferramenta local que usa o Gemini para analisar vídeos do YouTube: pesquisar e resumir sem assistir tudo de novo.",
    href: "https://github.com/ludmila-omlopes/youtube-video-analyzer-mcp",
    featured: true,
  },
  {
    title: "Video Timeline Copilot",
    description:
      "Gera timelines editáveis a partir da transcrição do vídeo. A parte chata da edição, automatizada.",
    href: "https://github.com/ludmila-omlopes/video-timeline-copilot",
    featured: true,
  },
  {
    title: "Talk to the Other Side",
    description: "Tradutor Estrangeiro <-> português para fãs de Ordem Paranormal RPG.",
    href: "https://other-side-nine.vercel.app/",
  },
  {
    title: "Lens Agora",
    description: "Um marketplace social na web3. Atualmente sendo migrado e repensado.",
    href: "https://lensagora.xyz",
  },
  {
    title: "ludylops.com",
    description: "Este site: projetado, escrito e construído por mim, do design ao deploy.",
    href: "https://ludylops.com",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
