import type { Metadata } from "next";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Reveal from "@/components/site/Reveal";
import { Secao } from "@/components/jornada/Partes";
import {
  AfetivaHero,
  AtividadesCartoes,
  BeneficiosComFoto,
  BonusComFoto,
  CitacaoOcre,
  ComoFuncionaComFoto,
  DepoimentosZigZag,
  EsperarComFoto,
  FaixaMoldes,
  FaixaZigZag,
  OCursoTemBastidor,
  ParaQuemAzul,
  ProfessoraBastidor,
  SobreComFoto,
} from "@/components/venda/Afetiva";
import {
  BarraCompra,
  CtaFinal,
  Faq,
  Garantia,
  OfertaBloco,
  OutroCurso,
} from "@/components/venda/Partes";
import { costuraCriancas as curso, modelagem } from "@/components/venda/dados";

const tema = curso.tema;

/* Fotos da página antiga (WordPress, 2020), em public/img/costura-afetiva/.
   As fotos das atividades e dos bônus ficam em `dados.ts`, junto do texto. */
const fotos = {
  anandaESofia: {
    src: "/img/costura-afetiva/ananda-e-sofia.webp",
    alt: "Ananda e uma menina riscando um molde sobre o tecido na mesa do ateliê",
    w: 1400,
    h: 829,
  },
  dispositivos: {
    src: "/img/costura-afetiva/mockup-dispositivos.webp",
    alt: "O curso aberto num computador, num tablet e num celular",
    w: 1400,
    h: 1050,
  },
  almofada: {
    src: "/img/costura-afetiva/almofada-arco-iris.webp",
    alt: "Menina sorrindo com a almofada de arco-íris que costurou",
    w: 553,
    h: 571,
  },
  rosaNaMaquina: {
    src: "/img/costura-afetiva/rosa-maquina.webp",
    alt: "Menina concentrada costurando na máquina",
    w: 500,
    h: 375,
  },
  bastidor: {
    src: "/img/costura-afetiva/bastidor-crescer.webp",
    alt: "Bastidor com retalhos costurados e a palavra “crescer” bordada",
    w: 800,
    h: 883,
  },
  ananda: {
    src: "/img/costura-afetiva/ananda-maquina.webp",
    alt: "Ananda Sette sorrindo atrás de uma máquina de costura antiga e uma pilha de tecidos",
    w: 360,
    h: 360,
  },
};

export const metadata: Metadata = {
  title: "Costura Afetiva para Crianças — curso online de costura na infância",
  description:
    "Curso online para pais, mães e educadores que querem costurar com as crianças. 15 módulos, moldes em PDF, acesso vitalício e certificado de 30 horas, com Ananda Sette.",
  alternates: { canonical: "/costura-afetiva-para-criancas/" },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    title: "Costura Afetiva para Crianças — costurar é crescer",
    description:
      "Plantar a semente da costura e das poéticas manuais nos corações das crianças. Curso 100% online, 15 módulos, acesso vitalício.",
    images: [{ url: "/og/costura-afetiva-para-criancas.jpg", width: 1200, height: 630, alt: "Ateliê Ananda Sette" }],
  },
};

export default function CosturaAfetivaParaCriancas() {
  return (
    <>
      <Header solido />
      <main id="conteudo">
        {/* A ordem das dobras é a da página antiga. */}
        <AfetivaHero curso={curso} />

        <ParaQuemAzul texto={curso.paraQuem.texto} prerequisito={curso.paraQuem.prerequisito} />

        {curso.sobre && <SobreComFoto prosa={curso.sobre} foto={fotos.anandaESofia} />}

        {curso.comoFunciona && <ComoFuncionaComFoto prosa={curso.comoFunciona} foto={fotos.dispositivos} />}

        <CitacaoOcre texto="Aulas de costura desenvolvem nas crianças o estado contemplativo e a beleza de viver o tempo presente." />

        <AtividadesCartoes
          titulo={curso.tituloModulos}
          intro={curso.introModulos}
          itens={curso.modulos.slice(0, 4)}
        />
        <FaixaMoldes itens={curso.modulos.slice(4)} />

        <EsperarComFoto esperar={curso.esperar} atuacao={curso.atuacao} foto={fotos.almofada} />

        <BeneficiosComFoto
          titulo={curso.beneficios.titulo}
          itens={curso.beneficios.itens}
          foto={fotos.rosaNaMaquina}
        />

        <OCursoTemBastidor nome={curso.nome} itens={curso.oQueTem} foto={fotos.bastidor} />

        <BonusComFoto itens={curso.bonus} />

        <DepoimentosZigZag itens={curso.depoimentos} />

        <ProfessoraBastidor curso={curso} foto={fotos.ananda} />

        <FaixaZigZag className="h-9 sm:h-11" />
        <OfertaBloco
          tema={tema}
          oferta={curso.oferta}
          titulo="O método completo, com os bônus, para sempre"
        />

        <Garantia
          tema={tema}
          oferta={curso.oferta}
          texto="Assista às aulas, imprima os moldes, faça a primeira atividade com a criança. Se achar que não era isso, escreva para setteananda@gmail.com dentro do prazo e devolvemos cada centavo — sem formulário e sem justificativa."
        />

        <Secao tema={tema} eyebrow="Dúvidas" titulo="Perguntas frequentes">
          <Faq tema={tema} itens={curso.faq} />
        </Secao>

        <CtaFinal tema={tema} oferta={curso.oferta} texto={curso.ctaFinal} />

        <OutroCurso curso={modelagem} />
      </main>
      <Footer />
      <div aria-hidden="true" className="h-[4.75rem] sm:hidden" />
      <BarraCompra tema={tema} oferta={curso.oferta} />
      <Reveal />
    </>
  );
}
