export type Project = {
  title: string;
  /** What it is, in a few words anyone understands. */
  kind: string;
  /** One sentence saying what it does. Also used on the home page. */
  summary: string;
  /** How it works, for the projects page. */
  details?: readonly string[];
  href: string;
  /** Source code, when href points somewhere else. */
  repo?: string;
  /** Screenshots, 1600x1000, from public/projects. */
  shots?: readonly { src: string; alt: string }[];
  /** Shown on the home page too. */
  featured?: boolean;
};

const GITHUB = "https://github.com/ludmila-omlopes";

export const PROJECTS: Project[] = [
  {
    title: "ludylops.live",
    kind: "Site da minha live",
    summary:
      "O lugar onde o público participa da minha live: junta pontos assistindo e usa esses pontos para mexer no que acontece na tela.",
    details: [
      "Quem assiste ganha pipetz, os pontos da live, e aparece no ranking.",
      "Dá para apostar pipetz, sugerir jogos e vídeos e resgatar efeitos que aparecem na transmissão.",
      "Por trás, ele liga o chat do YouTube ao OBS, o programa que uso para transmitir.",
    ],
    href: "https://ludylops.live",
    repo: `${GITHUB}/ludylops-live`,
    shots: [
      {
        src: "/projects/ludylops-live-inicio.webp",
        alt: "Página inicial do ludylops.live, com o título “Oi, eu sou a Ludylops. Eu jogo, o chat palpita.”",
      },
      {
        src: "/projects/ludylops-live-apostas.webp",
        alt: "Página de apostas do ludylops.live, com as rodadas abertas e o total de pipetz em jogo",
      },
    ],
    featured: true,
  },
  {
    title: "filazo.app",
    kind: "App para organizar jogos",
    summary:
      "Junta num lugar só os jogos que você tem na Steam, no PlayStation e no Xbox, e ajuda a escolher o próximo.",
    details: [
      "O mesmo jogo em duas plataformas aparece uma vez só.",
      "Dá para marcar o que você tem, o que quer e o que está jogando, e escrever um diário de cada jogo.",
      "Tem versão gratuita, em português e em inglês.",
    ],
    href: "https://filazo.app",
    repo: `${GITHUB}/filazo`,
    shots: [
      {
        src: "/projects/filazo-jogando.webp",
        alt: "Biblioteca no filazo.app, com três jogos em andamento e as horas jogadas em cada um",
      },
      {
        src: "/projects/filazo-hoje.webp",
        alt: "Tela “Que tipo de noite é hoje?” do filazo.app, com um jogo sugerido para jogar",
      },
    ],
    featured: true,
  },
  {
    title: "YouTube Analyzer MCP",
    kind: "Ferramenta para assistentes de IA",
    summary:
      "Faz um assistente de IA, como o Claude, assistir a um vídeo do YouTube por você e responder perguntas sobre ele.",
    details: [
      "Resume o vídeo e aponta em que momento cada assunto aparece.",
      "Funciona também com vídeos longos, como gravações de live.",
      "MCP é o padrão que conecta o assistente a ferramentas de fora. Quem analisa o vídeo é o Gemini, do Google.",
    ],
    href: `${GITHUB}/youtube-video-analyzer-mcp`,
    featured: true,
  },
  {
    title: "Video Timeline Copilot",
    kind: "Edição de vídeo com IA",
    summary:
      "Você pede um corte a um agente de IA e recebe uma timeline para abrir e ajustar no seu editor de vídeo.",
    details: [
      "Transcreve a gravação e usa o texto para achar silêncios e trechos repetidos.",
      "Entrega cortes e legendas editáveis, em vez de um vídeo fechado.",
      "Funciona com DaVinci Resolve, Final Cut Pro e outros editores que abrem FCPXML.",
    ],
    href: `${GITHUB}/video-timeline-copilot`,
    featured: true,
  },
  {
    title: "Talk to the Other Side",
    kind: "Brinquedo para fãs de RPG",
    summary: "Um tradutor dos símbolos de Ordem Paranormal, o RPG de mesa brasileiro.",
    details: [
      "Você digita um texto e ele vira símbolos, ou clica nos símbolos para descobrir o que dizem.",
      "Tem dois alfabetos: o do Estrangeiro e o do Outro Lado.",
      "É um projeto de fã, sem ligação oficial com Ordem Paranormal.",
    ],
    href: "https://other-side-nine.vercel.app/",
    repo: `${GITHUB}/other-side`,
  },
  {
    title: "Lens Agora",
    kind: "Marketplace de arte digital",
    summary:
      "Era um lugar para criar, vender e comentar arte digital em NFT dentro do Lens, uma rede social na web3.",
    details: [
      "Quem criava podia lançar uma peça única ou uma série.",
      "Ganhou um hackathon do Lens.",
      "O projeto foi descontinuado, mas o código continua aberto.",
    ],
    href: `${GITHUB}/lens-agora`,
  },
  {
    title: "ludylops.com",
    kind: "Este site",
    summary: "O site em que você está agora, projetado, escrito e construído por mim, do design ao deploy.",
    href: "/",
    repo: `${GITHUB}/ludylops-com`,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
