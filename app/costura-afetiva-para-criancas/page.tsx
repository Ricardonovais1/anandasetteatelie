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
import type { Imagem } from "@/components/venda/tipos";

const tema = curso.tema;

/* Fotos em public/img/costura-afetiva/. As da página antiga (2020) foram
   trocadas pelas novas da Ananda em 14/12/2026; as fotos das atividades e
   dos bônus ficam em `dados.ts`, junto do texto. */
const fotos = {
  meninaCosturando: {
    src: "/img/costura-afetiva/menina-costurando.webp",
    alt: "Menina concentrada costurando um botão num quadradinho de feltro, com o jogo da velha bordado em feltro na mesa",
    w: 900,
    h: 1200,
    pos: "50% 40%",
  },
  /* As três telas do mockup do "Como funciona". */
  telas: [
    { src: "/img/costura-afetiva/bonecas-amarracao.webp", alt: "", w: 1100, h: 848 },
    { src: "/img/costura-afetiva/menina-bordado.webp", alt: "", w: 820, h: 1093, pos: "50% 70%" },
    { src: "/img/costura-afetiva/menina-costurando.webp", alt: "", w: 900, h: 1200, pos: "50% 60%" },
  ] as [Imagem, Imagem, Imagem],
  almofada: {
    src: "/img/costura-afetiva/almofada-arco-iris-2.webp",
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
  meninas: {
    src: "/img/costura-afetiva/meninas-monstrinhos.webp",
    alt: "Três meninas sorrindo com os monstrinhos de feltro que costuraram, diante da parede de carretéis de linha",
    w: 900,
    h: 1009,
  },
  ananda: {
    src: "/img/costura-afetiva/ananda-retrato.webp",
    alt: "Ananda Sette sorrindo, com um colar de olhos gregos costurados em tecido",
    w: 640,
    h: 640,
  },
} satisfies Record<string, Imagem | Imagem[]>;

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
      "Plantar a semente da costura e das poéticas manuais nos corações. Curso 100% online, 15 módulos, acesso vitalício.",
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

        {curso.sobre && <SobreComFoto prosa={curso.sobre} foto={fotos.meninaCosturando} />}

        {curso.comoFunciona && <ComoFuncionaComFoto prosa={curso.comoFunciona} fotos={fotos.telas} />}

        <CitacaoOcre texto="Aulas de costura desenvolvem nas crianças o estado contemplativo e a beleza de viver mais a ~presença~." />

        <AtividadesCartoes titulo={curso.tituloModulos} itens={curso.modulos.slice(0, 4)} />
        <FaixaMoldes itens={curso.modulos.slice(4)} />

        <EsperarComFoto
          titulo="Com o curso você vai:"
          esperar={curso.esperar}
          atuacao={curso.atuacao}
          foto={fotos.almofada}
          legenda="Mais linhas e agulhas, menos telas!"
        />

        <BeneficiosComFoto
          titulo={curso.beneficios.titulo}
          itens={curso.beneficios.itens}
          foto={fotos.rosaNaMaquina}
        />

        <OCursoTemBastidor
          nome={curso.nome}
          itens={curso.oQueTem}
          foto={fotos.meninas}
          citacao={{ texto: "A infância é um chão que pisamos a vida inteira", autor: "Lya Luft" }}
        />

        <BonusComFoto itens={curso.bonus} />

        <DepoimentosZigZag itens={curso.depoimentos} />

        <ProfessoraBastidor curso={curso} foto={fotos.ananda} />

        <OfertaBloco
          tema={tema}
          oferta={curso.oferta}
          topo={<FaixaZigZag />}
          titulo={
            <>
              O método completo, com os bônus, <span className="cursiva inline-block pb-[0.35em] [--cursiva:var(--color-tijolo-cl)]">para sempre</span>
            </>
          }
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
