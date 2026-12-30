import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

const SOBRE_DESCRIPTION =
  "Engenheira de formação, curiosa por natureza. A história da Ludmila, da engenharia à cripto, à IA e aos jogos.";

export const metadata: Metadata = {
  title: "Sobre mim",
  description: SOBRE_DESCRIPTION,
  alternates: {
    canonical: "/sobre",
  },
  openGraph: {
    type: "website",
    url: "/sobre",
    title: "Sobre mim | Ludmila",
    description: SOBRE_DESCRIPTION,
  },
};

export default function SobrePage() {
  return (
    <main style={{ background: "var(--bg)", color: "var(--fg)", minHeight: "100%" }}>
      <section className="simple-hero" style={{ padding: "48px 40px 20px", maxWidth: 1400, margin: "0 auto" }}>
        <h1
          className="simple-title"
          style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontSize: "clamp(72px, 10vw, 128px)",
            fontWeight: 800,
            lineHeight: 0.88,
            letterSpacing: "-0.05em",
          }}
        >
          Sobre mim.
        </h1>
        <p className="simple-lede" style={{ marginTop: 32, fontSize: 18, maxWidth: 620, lineHeight: 1.4 }}>
          Oi, eu sou a Ludmila. Engenheira de formação, curiosa por natureza.
        </p>
      </section>

      <div className="now-list">
        <section className="now-row">
          <h2 className="now-label">Engenharia</h2>
          <div className="about-text">
            <p>
              Estudei Engenharia de Controle e Automação na UFMG. Entrei na DTI como estagiária,
              fiquei como desenvolvedora e passei anos escrevendo software por lá.
            </p>
            <p>
              Automatizar coisa repetitiva virou hábito. Quando fui analista de SEO na Melhor Plano,
              acabei escrevendo os scripts que cuidavam dos dados do Prêmio Melhor Plano.
            </p>
          </div>
        </section>

        <section className="now-row">
          <h2 className="now-label">Cripto</h2>
          <div className="about-text">
            <p>
              Desde 2017 eu pesquiso e programo em cripto. Contribuí com comunidades do Ethereum como
              Yearn, Bankless e BuidlGuidl. No DeFi Pulse, entrei para cuidar de SEO e terminei à
              frente de conteúdo e marketing.
            </p>
            <p>
              Também construí plataformas de NFT no Lens, uma rede social na web3. Uma delas, o Lens
              Agora, ganhou um hackathon, e mais de 30 mil pessoas me seguiram por lá.
            </p>
          </div>
        </section>

        <section className="now-row">
          <h2 className="now-label">IA</h2>
          <div className="about-text">
            <p>
              Programo com IA desde o começo do ChatGPT. Hoje ela me ajuda a tirar do papel as
              ferramentas que eu mesma quero usar, como um editor de vídeo para o meu canal. As que
              já dá para mostrar estão em <Link href="/build">Projetos</Link>.
            </p>
          </div>
        </section>

        <section className="now-row">
          <h2 className="now-label">Jogos</h2>
          <div className="about-text">
            <p>
              No <Link href="/youtube">YouTube</Link>, falo sobre jogos e sobre o que eles mudam na
              gente, e jogo campanhas inteiras ao vivo com o chat junto.
            </p>
            <p>
              Agora quero entender como eles são feitos. Estou estudando game design e publiquei o{" "}
              <a href={SITE.CORRE_PANCINHA_URL} target="_blank" rel="noreferrer">
                Corre Pancinha!
              </a>
              , em que uma gata corre pela noite fugindo de fogueiras, árvores e bolas de fogo.
            </p>
          </div>
        </section>

        <section className="now-row">
          <h2 className="now-label">Contato</h2>
          <div className="about-text">
            <p>
              Quer conversar sobre alguma dessas coisas? Me escreve em{" "}
              <a href={`mailto:${SITE.EMAIL}`}>{SITE.EMAIL}</a>.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
