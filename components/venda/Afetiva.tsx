import Image from "next/image";
import Link from "next/link";
import { temas } from "../jornada/tema";
import { Aspas, DivisorCosturado, PontoCruz, Seta, Visto } from "../site/Ornaments";
import { BotaoCompra, Microcopy } from "./Partes";
import type { Bonus, Curso, Depoimento, Imagem, Modulo, Prosa } from "./tipos";

/* ==================================================================
   Costura Afetiva para Crianças — as dobras da página antiga
   (WordPress, post 28042, 2020–2023) redesenhadas na identidade nova.

   O que veio de lá: o cabeçalho em zigue-zague de quatro cores e o
   coração da marca, a faixa azul do "para quem", o "sobre" com a foto
   da Ananda com a Sofia, a faixa ocre da citação, os quatro cartões de
   atividades com foto, a faixa dos moldes, "o que esperar" com a
   almofada de arco-íris, os seis benefícios com a Rosa na máquina, o
   bastidor "crescer", os bônus numerados com foto, os depoimentos sobre
   o zigue-zague amarelo e o retrato redondo da Ananda.

   O que é da identidade nova: linho, Playfair + DM Sans, pontos de
   alinhavo, o bastidor como moldura e o tijolo como cor da página. As
   cores antigas entram baixadas de saturação (tokens `af-*` no CSS).

   Revisão da Ananda (14/12/2026): fotos novas, textos dela, a cursiva
   Sacramento destacando palavras (`~assim~` no conteúdo), retalhos
   alinhavados delimitando trechos, o barrado de retalhos na citação e o
   mockup das telas desenhado na página, com o nome certo do curso.
================================================================== */

/** As quatro cores, sempre nesta ordem — a do cabeçalho antigo. */
const cores = [
  { nome: "verde", zz: "zz-verde", pale: "bg-af-verde-pale", forte: "text-af-verde" },
  { nome: "azul", zz: "zz-azul", pale: "bg-af-azul-pale", forte: "text-af-azul" },
  { nome: "amarelo", zz: "zz-amarelo", pale: "bg-af-amarelo-pale", forte: "text-af-amarelo" },
  { nome: "rosa", zz: "zz-rosa", pale: "bg-af-rosa-pale", forte: "text-af-rosa" },
] as const;

const atraso = (ms: number) => ({ ["--reveal-delay" as string]: `${ms}ms` });

/** Texto com as duas marcações do conteúdo: **negrito** e ~cursiva~.
 *  A cursiva é a palavra em destaque, na letra de linha de costura. */
export function Rico({ texto }: { texto: string }) {
  const partes = texto.split(/(\*\*[^*]+\*\*|~[^~]+~)/g).filter(Boolean);
  return (
    <>
      {partes.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i} className="font-medium text-verde">{p.slice(2, -2)}</strong>;
        if (p.startsWith("~")) return <span key={i} className="cursiva">{p.slice(1, -1)}</span>;
        return p;
      })}
    </>
  );
}

/** Foto que corta para caber no quadro, ou recorte inteiro sobre a cor. */
function Foto({ img, sizes, className = "" }: { img: Imagem; sizes: string; className?: string }) {
  return (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.w}
      height={img.h}
      sizes={sizes}
      style={img.pos ? { objectPosition: img.pos } : undefined}
      className={`h-full w-full ${img.recorte ? "object-contain p-[7%] drop-shadow-[0_16px_18px_rgba(56,64,48,0.2)]" : "object-cover"} ${className}`}
    />
  );
}

/* ------------------------------------------------------- ornamentos ---- */

/** A faixa de quatro painéis em zigue-zague do cabeçalho antigo.
 *
 *  Não tem fundo próprio: pousa sobre a cor da seção e se dissolve em
 *  cima e embaixo. A altura é sempre um número inteiro de fileiras (14px
 *  cada) — 4 no celular, 5 do tablet em diante — para nenhuma fileira
 *  ficar cortada ao meio. */
export function FaixaZigZag({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`grid h-[56px] grid-cols-4 sm:h-[70px] ${className}`}>
      {cores.map((c) => (
        <span key={c.nome} className={`zz zz-funde-y ${c.zz} block h-full`} />
      ))}
    </div>
  );
}

/** Traço curto em zigue-zague, usado como sublinhado colorido. */
function Ziguezague({ cor, className = "" }: { cor: (typeof cores)[number]; className?: string }) {
  return <span aria-hidden="true" className={`zz zz-funde-x ${cor.zz} block h-3.5 ${className}`} />;
}

/** Os tecidos do barrado: poá, listra, xadrez, viés e liso — nas cores
 *  da faixa antiga e da identidade nova. */
const tecidos: React.CSSProperties[] = [
  { background: "radial-gradient(circle, #fff9 1.4px, transparent 1.9px) 0 0 / 9px 9px, var(--color-af-rosa)" },
  { background: "repeating-linear-gradient(90deg, var(--color-linho) 0 3px, var(--color-af-azul) 3px 7px)" },
  { background: "linear-gradient(90deg, #ffffff55 50%, transparent 0) 0 0 / 12px 12px, linear-gradient(#ffffff55 50%, transparent 0) 0 0 / 12px 12px, var(--color-af-verde)" },
  { background: "var(--color-tijolo)" },
  { background: "repeating-linear-gradient(45deg, var(--color-af-amarelo-pale) 0 4px, var(--color-af-amarelo) 4px 9px)" },
  { background: "radial-gradient(circle, var(--color-tijolo) 1.6px, transparent 2.1px) 0 0 / 11px 11px, var(--color-linho)" },
  { background: "repeating-linear-gradient(0deg, #fff8 0 2px, transparent 2px 8px), var(--color-petroleo-2)" },
  { background: "radial-gradient(circle, #fffc 2.6px, transparent 3.1px) 0 0 / 14px 14px, var(--color-af-azul)" },
  { background: "linear-gradient(90deg, #0000000f 50%, transparent 0) 0 0 / 10px 10px, linear-gradient(#0000000f 50%, transparent 0) 0 0 / 10px 10px, var(--color-af-rosa-pale)" },
  { background: "repeating-linear-gradient(-45deg, var(--color-verde) 0 3px, var(--color-af-verde) 3px 8px)" },
];
const larguras = [58, 44, 66, 38, 52, 70, 46, 60, 40, 54, 64, 48];

/** Barrado de retalhos de tecido, com a barra picotada. Ocupa a largura
 *  toda da seção, num repeteco que não fecha nunca no mesmo ponto. */
export function BarradoRetalhos({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`barrado flex h-11 overflow-hidden sm:h-14 ${className}`}>
      {Array.from({ length: 44 }, (_, i) => (
        <span
          key={i}
          className="relative h-full flex-none shadow-[inset_-1px_0_0_rgba(0,0,0,0.12)]"
          style={{ ...tecidos[(i * 7) % tecidos.length], width: larguras[i % larguras.length] }}
        >
          {/* a costura de emenda entre um retalho e outro */}
          <span className="absolute inset-y-1 right-[3px] border-r border-dashed border-white/60" />
        </span>
      ))}
    </div>
  );
}

/** O coração costurado da marca antiga, redesenhado. Sem `relative` na
 *  raiz: o posicionamento vem de quem usa, pela `className`. */
export function CoracaoAfetivo({ className = "" }: { className?: string }) {
  const coracao =
    "M100 170C30 120 5 85 5 52 5 24 27 5 55 5c20 0 37 12 45 29 8-17 25-29 45-29 28 0 50 19 50 47 0 33-25 68-95 118Z";

  return (
    <div aria-hidden="true" className={`aspect-[200/176] ${className}`}>
      <svg viewBox="0 0 200 176" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={coracao} className="fill-af-verde" />
        <path
          d={coracao}
          transform="translate(11 10) scale(0.89)"
          fill="none"
          stroke="#fff"
          strokeOpacity=".8"
          strokeWidth="1.6"
          strokeDasharray="5 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center pb-[16%] text-center leading-none text-white">
        <span className="text-[0.62em] font-medium tracking-[0.18em]">COSTURA</span>
        <span className="mt-[0.2em] text-[0.62em] font-medium tracking-[0.18em]">AFETIVA</span>
        <span className="mt-[0.15em] font-display text-[0.8em] italic text-tijolo">para</span>
        <span className="mt-[0.1em] text-[0.62em] font-bold tracking-[0.22em]">crianças</span>
      </span>
    </div>
  );
}

function Eyebrow({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <p data-reveal className={`eyebrow flex items-center gap-3 ${className}`}>
      <PontoCruz className="h-[11px] w-[11px]" />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------- herói ---- */

export function AfetivaHero({ curso }: { curso: Curso }) {
  const t = temas[curso.tema];

  return (
    <section id="topo" className={`relative overflow-hidden ${t.fundoEscuro} pt-32 text-linho lg:pt-40`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{ background: t.brilhoHero }}
      />

      <div className="u-container relative pb-16 sm:pb-20 lg:pb-24">
        <nav aria-label="Trilha" className="mb-9">
          <Link
            href="/"
            className="link-stitch inline-flex items-center gap-2 text-[0.82rem] text-linho/60 transition-colors hover:text-linho"
          >
            <Seta className="h-3.5 w-3.5 rotate-180" />
            Ateliê Ananda Sette
          </Link>
        </nav>

        {/* Título · vídeo · texto e botão. No celular empilham nesta ordem;
            no desktop o vídeo atravessa as duas linhas da direita. */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-7">
          <div className="lg:col-span-6">
            <p className={`eyebrow flex items-center gap-3 ${t.acentoClaro}`}>
              <PontoCruz className="h-[11px] w-[11px]" />
              {curso.eyebrow}
            </p>
            <h1 className="mt-5 !text-linho">
              <span className="block text-[clamp(1.5rem,2.6vw,2.05rem)]">{curso.nome}</span>
              <span
                className={`mt-2 block text-[clamp(2.7rem,6vw,4.6rem)] italic leading-[0.98] ${t.acentoClaro}`}
              >
                {curso.promessa}
              </span>
            </h1>
          </div>

          {/* Só no celular: o zigue-zague de quatro cores entre o título e o
              vídeo, de ponta a ponta da tela (desfaz o respiro do container). */}
          <FaixaZigZag className="-mx-6 -my-3 sm:hidden" />

          <div className="relative lg:col-span-6 lg:row-span-2 lg:self-center">
            {curso.vimeo && (
              <div
                className={`aspect-video overflow-hidden rounded-[1.25rem] border ${t.bordaClara} bg-black/25 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.8)]`}
              >
                <iframe
                  src={`https://player.vimeo.com/video/${curso.vimeo}?dnt=1`}
                  title={`Vídeo de apresentação — ${curso.nome}`}
                  allow="fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            )}
            {/* No celular o título fica logo acima do vídeo, então o coração desce
                para o canto de baixo; do tablet em diante, sobe para o de cima. */}
            <CoracaoAfetivo className="absolute -bottom-9 -right-1 w-[5.75rem] rotate-[8deg] text-[11.5px] drop-shadow-[0_10px_18px_rgba(0,0,0,0.3)] sm:-right-5 sm:-top-14 sm:bottom-auto sm:w-[8.5rem] sm:text-[17px]" />
          </div>

          <div className="lg:col-span-6">
            <div className="grid max-w-[46ch] gap-3 text-[1rem] leading-relaxed text-linho/85">
              {curso.chamadaHero.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {curso.destaquesHero.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-[0.9rem] text-linho/85">
                  <Visto className={`mt-[4px] h-3.5 w-3.5 shrink-0 ${t.acentoClaro}`} />
                  {d}
                </li>
              ))}
            </ul>

            {/* Sem data-reveal no herói: o botão não pode esperar um scroll. */}
            <div className="mt-8">
              <BotaoCompra tema={curso.tema} oferta={curso.oferta} claro largo />
              <Microcopy oferta={curso.oferta} claro />
            </div>
          </div>
        </div>
      </div>

      <FaixaZigZag className="relative -mt-4 mb-2" />
    </section>
  );
}

/* ---------------------------------------------------------- para quem ---- */

/** A faixa azul da página antiga, com o pré-requisito em destaque. */
export function ParaQuemAzul({ texto, prerequisito }: { texto: string; prerequisito: string }) {
  return (
    <section className="bg-af-azul-pale py-16 sm:py-20">
      <div className="u-container">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="eyebrow flex items-center justify-center gap-3 text-petroleo-2">
            <Ziguezague cor={cores[1]} className="w-10" />
            Para quem é este curso
            <Ziguezague cor={cores[1]} className="w-10" />
          </p>
          <p
            data-reveal
            style={atraso(80)}
            className="mt-7 font-display text-[1.4rem] leading-snug text-verde lg:text-[1.75rem]"
          >
            {texto}
          </p>
          <p
            data-reveal
            style={atraso(140)}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-linho px-6 py-3 font-display text-[1.1rem] italic text-tijolo shadow-[0_14px_30px_-22px_rgba(35,75,72,0.6)]"
          >
            <PontoCruz className="h-3 w-3 shrink-0 text-af-azul" />
            <span>
              <Rico texto={prerequisito} />
            </span>
            <PontoCruz className="h-3 w-3 shrink-0 text-af-azul" />
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- sobre ---- */

export function SobreComFoto({ prosa, foto }: { prosa: Prosa; foto: Imagem }) {
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <div className="u-container">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="card-paper rounded-[1.75rem] p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <Eyebrow className="text-terra-2">O curso</Eyebrow>
            <h2 data-reveal className="display-l mt-6">
              <Rico texto={prosa.titulo} />
            </h2>
            <div
              data-reveal
              style={atraso(80)}
              className="mt-7 grid gap-5 text-[1.03rem] leading-relaxed text-verde-2/88"
            >
              {prosa.paragrafos.map((p) => (
                <p key={p.slice(0, 24)}>
                  <Rico texto={p} />
                </p>
              ))}
            </div>
            {prosa.lista && (
              <ul data-reveal style={atraso(120)} className="retalho mt-6 grid gap-x-6 gap-y-2.5 px-6 py-6 sm:grid-cols-2 sm:px-8">
                {prosa.lista.map((item, i) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.97rem] leading-snug text-verde-2">
                    <PontoCruz className={`mt-[5px] h-3 w-3 shrink-0 ${cores[i % cores.length].forte}`} />
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <p data-reveal className="mt-8 text-[1.45rem] text-tijolo">
              <span className="cursiva">Vamos comigo?</span>
            </p>
          </div>

          <figure data-reveal style={atraso(120)} className="rounded-[1.75rem] bg-af-verde-pale p-4 sm:p-5 lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-[1.25rem]">
              <Foto img={foto} sizes="(min-width: 1024px) 30rem, 92vw" />
            </div>
            {prosa.destaque && (
              <figcaption className="px-3 pb-3 pt-6 font-display text-[1.25rem] italic leading-snug text-verde sm:px-4 lg:text-[1.35rem]">
                {prosa.destaque}
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ como funciona ---- */

/** Uma tela do curso aberto: barra do ateliê, vídeo com a foto, o nome do
 *  curso e a lista de aulas. Medidas em `cqw` — tudo escala com o mockup. */
function TelaCurso({ foto, forma }: { foto: Imagem; forma: "larga" | "media" | "estreita" }) {
  const aulas = [
    "Aula introdutória · O fazer manual na infância",
    "Treino da coordenação motora fina",
    "Aprender brincando",
    "Criatividade",
    "Moldes em PDF",
  ];
  const larga = forma === "larga";
  const n = larga ? 5 : forma === "media" ? 4 : 3;
  const fonte = larga ? 1 : forma === "media" ? 0.62 : 0.42;
  const em = (v: number) => `${(v * fonte).toFixed(2)}cqw`;

  return (
    <div
      className={`flex flex-col overflow-hidden bg-creme ${larga ? "aspect-[16/10]" : forma === "media" ? "aspect-[3/4]" : "aspect-[9/18]"}`}
      style={{ borderRadius: em(0.6) }}
    >
      <div className="flex shrink-0 items-center gap-[0.6em] bg-tijolo text-linho" style={{ padding: `${em(0.9)} ${em(1.4)}`, fontSize: em(1.25) }}>
        <span className="rounded-full bg-linho/90" style={{ width: em(1.4), height: em(1.4) }} />
        <span className="truncate">Ateliê Ananda Sette</span>
      </div>
      <div className={`flex min-h-0 flex-1 ${larga ? "flex-row" : "flex-col"}`} style={{ gap: em(1.3), padding: em(1.4) }}>
        <div className={larga ? "w-[60%] shrink-0" : "shrink-0"}>
          <div className="relative aspect-video overflow-hidden" style={{ borderRadius: em(0.6) }}>
            <Image src={foto.src} alt="" width={foto.w} height={foto.h} sizes="16rem" className="h-full w-full object-cover" style={foto.pos ? { objectPosition: foto.pos } : undefined} />
            <span className="absolute inset-0 grid place-items-center bg-black/10">
              <span className="grid place-items-center rounded-full bg-linho/90" style={{ width: em(4.4), height: em(4.4) }}>
                <span className="ml-[12%] border-y-transparent border-l-tijolo" style={{ borderWidth: `${em(1)} 0 ${em(1)} ${em(1.6)}` }} />
              </span>
            </span>
          </div>
          <p className="font-display leading-[1.1] text-verde" style={{ fontSize: em(2.35), marginTop: em(1.1) }}>
            Costura Afetiva para Crianças
          </p>
          <span className="block rounded-full bg-tijolo-pale" style={{ height: em(0.55), marginTop: em(1), width: "100%" }}>
            <span className="block h-full w-[38%] rounded-full bg-tijolo" />
          </span>
        </div>
        <ul className="grid min-w-0 flex-1 content-start" style={{ gap: em(0.7) }}>
          {aulas.slice(0, n).map((a, i) => (
            <li key={a} className="flex items-center rounded-[0.4em] bg-linho text-verde-2" style={{ gap: em(0.7), padding: `${em(0.7)} ${em(0.8)}`, fontSize: em(1.15) }}>
              <span className={`shrink-0 rounded-full ${i < 2 ? "bg-af-verde" : "border border-tijolo/40"}`} style={{ width: em(1.2), height: em(1.2) }} />
              <span className="truncate">{a}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** O curso aberto num notebook, num tablet e num celular — desenhado na
 *  página, e não numa imagem, para o nome do curso aparecer nítido. */
export function MockupCurso({ fotos }: { fotos: [Imagem, Imagem, Imagem] }) {
  const moldura = "bg-[#2b2623] shadow-[0_24px_40px_-24px_rgba(70,40,25,0.55)]";
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[10/7.6] w-full max-w-[34rem] [container-type:inline-size]">
      {/* notebook */}
      <div className="absolute left-[9%] top-0 w-[82%]">
        <div className={`${moldura} rounded-t-[1.8cqw] p-[1.3cqw] pb-[1.7cqw]`}>
          <TelaCurso foto={fotos[0]} forma="larga" />
        </div>
        <div className="relative -mx-[7%] h-[2.3cqw] rounded-b-[1.6cqw] bg-gradient-to-b from-[#e2ddd5] to-[#a9a197] shadow-[0_18px_24px_-16px_rgba(70,40,25,0.6)]">
          <span className="absolute left-1/2 top-0 h-[0.8cqw] w-[15%] -translate-x-1/2 rounded-b-[0.8cqw] bg-[#8e877d]" />
        </div>
      </div>
      {/* tablet */}
      <div className={`${moldura} absolute bottom-[1%] left-0 w-[29%] rounded-[2.2cqw] p-[1.2cqw]`}>
        <TelaCurso foto={fotos[1]} forma="media" />
      </div>
      {/* celular */}
      <div className={`${moldura} absolute bottom-0 right-[3%] w-[16%] rounded-[2.2cqw] p-[0.8cqw]`}>
        <TelaCurso foto={fotos[2]} forma="estreita" />
      </div>
    </div>
  );
}

export function ComoFuncionaComFoto({ prosa, fotos }: { prosa: Prosa; fotos: [Imagem, Imagem, Imagem] }) {
  return (
    <section className="bg-tijolo-pale py-16 sm:py-24 lg:py-28">
      <div className="u-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <figure
            data-reveal
            className="relative overflow-hidden rounded-[1.75rem] bg-af-amarelo-pale px-5 pb-8 pt-12 sm:px-8 lg:col-span-6"
          >
            <Ziguezague cor={cores[2]} className="absolute inset-x-8 top-5" />
            <MockupCurso fotos={fotos} />
          </figure>

          <div className="lg:col-span-6">
            <Eyebrow className="text-terra-2">Como funciona o curso</Eyebrow>
            <h2 data-reveal className="display-l mt-6">
              <Rico texto={prosa.titulo} />
            </h2>
            {prosa.lista && (
              <ul className="mt-8 grid gap-3">
                {prosa.lista.map((item, i) => (
                  <li
                    key={item}
                    data-reveal
                    style={atraso(i * 40)}
                    className="flex items-start gap-3 border-b border-dashed border-tijolo/20 pb-3 text-[0.98rem] leading-relaxed text-verde-2/88"
                  >
                    <Visto className="mt-[6px] h-3.5 w-3.5 shrink-0 text-terra-2" />
                    <span>
                      <Rico texto={item} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {prosa.fecho && (
              <p data-reveal className="retalho mt-8 px-7 py-6 font-display text-[1.2rem] leading-[1.65] text-verde [--retalho:var(--color-linho)]">
                <Rico texto={prosa.fecho} />
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ citação ocre ---- */

/** A faixa ocre da citação, com o barrado de retalhos em cima. A frase
 *  vai em letra sem serifa, para ler fácil; a palavra-chave, na cursiva. */
export function CitacaoOcre({ texto }: { texto: string }) {
  return (
    <section className="relative overflow-hidden bg-af-amarelo pb-16 sm:pb-20 lg:pb-24">
      <span aria-hidden="true" className="zz zz-funde-y absolute inset-0 opacity-20 [--zz-borda:4rem] [--zz:var(--color-linho)]" />
      <BarradoRetalhos className="relative" />
      <div className="u-container relative pt-12 text-center sm:pt-14">
        <Aspas className="mx-auto h-8 w-8 text-verde opacity-50" />
        <blockquote
          data-reveal
          className="mx-auto mt-6 max-w-3xl font-sans text-[1.45rem] font-normal leading-snug text-verde lg:text-[1.9rem]"
        >
          <Rico texto={texto} />
        </blockquote>
      </div>
    </section>
  );
}

/* -------------------------------------------- o que tem neste curso ---- */

/** Os quatro cartões de atividades, cada um numa cor da faixa antiga. */
export function AtividadesCartoes({
  titulo,
  intro,
  itens,
}: {
  titulo: string;
  intro?: string;
  itens: Modulo[];
}) {
  return (
    <section id="conteudo-do-curso" className="scroll-mt-28 py-16 sm:py-24 lg:py-28">
      <div className="u-container">
        <header className="mx-auto max-w-2xl text-center">
          <p data-reveal className="eyebrow flex items-center justify-center gap-3 text-terra-2">
            <PontoCruz className="h-[11px] w-[11px]" />O conteúdo
            <PontoCruz className="h-[11px] w-[11px]" />
          </p>
          <h2 data-reveal className="display-l mt-6">
            {titulo}
          </h2>
          {intro && (
            <p data-reveal style={atraso(100)} className="mt-6 text-[1.05rem] leading-relaxed text-verde-2/85">
              {intro}
            </p>
          )}
        </header>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {itens.map((m, i) => {
            const c = cores[i % cores.length];
            return (
              <li
                key={m.titulo}
                data-reveal
                style={atraso(i * 80)}
                className={`flex flex-col rounded-[1.5rem] ${c.pale} p-5 pb-7`}
              >
                <div className={`aspect-square overflow-hidden rounded-[1.1rem] ${m.imagem?.recorte ? "bg-white/45" : ""}`}>
                  {m.imagem && (
                    <Foto img={m.imagem} sizes="(min-width: 1024px) 16rem, (min-width: 640px) 45vw, 88vw" />
                  )}
                </div>
                <Ziguezague cor={c} className="mt-5 w-14" />
                <h3 className="mt-4 font-display text-[1.3rem] leading-snug text-verde">{m.titulo}</h3>
                {m.texto && (
                  <p className="mt-2.5 text-[0.93rem] leading-relaxed text-verde-2/85">{m.texto}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** A faixa escura dos moldes e das atividades extras. */
export function FaixaMoldes({ itens }: { itens: Modulo[] }) {
  return (
    <section className="relative overflow-hidden bg-petroleo py-16 text-linho sm:py-20 lg:py-24">
      <div className="u-container">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
          {itens.map((m, i) => (
            <article key={m.titulo} data-reveal style={atraso(i * 100)} className="flex flex-col gap-6 sm:flex-row sm:items-center">
              {m.imagem && (
                <Image
                  src={m.imagem.src}
                  alt={m.imagem.alt}
                  width={m.imagem.w}
                  height={m.imagem.h}
                  sizes="(min-width: 640px) 13rem, 88vw"
                  className="aspect-square w-full shrink-0 rounded-[1.25rem] object-cover sm:w-[13rem]"
                />
              )}
              <div>
                <p className="eyebrow text-petroleo-cl">Também no curso</p>
                <h3 className="mt-3 font-display text-[1.6rem] leading-tight !text-linho">{m.titulo}</h3>
                {m.texto && <p className="mt-3 text-[0.97rem] leading-relaxed text-linho/80">{m.texto}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- o que esperar ---- */

export function EsperarComFoto({
  titulo,
  esperar,
  atuacao,
  foto,
  legenda,
}: {
  titulo: string;
  legenda: string;
  esperar: string[];
  atuacao: { titulo: string; itens: string[] };
  foto: Imagem;
}) {
  const listas = [
    { titulo, itens: esperar, cor: cores[0] },
    { titulo: atuacao.titulo, itens: atuacao.itens, cor: cores[3] },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <div className="u-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-2">
            {listas.map((l) => (
              <div key={l.titulo}>
                <h2 data-reveal className="font-display text-[1.55rem] leading-tight text-verde">
                  {l.titulo}
                </h2>
                <Ziguezague cor={l.cor} className="mt-4 w-14" />
                <ul className="mt-6 grid gap-3.5">
                  {l.itens.map((e, i) => (
                    <li
                      key={e}
                      data-reveal
                      style={atraso(i * 60)}
                      className="flex items-start gap-3 border-b border-dashed border-tijolo/20 pb-3.5 text-[1rem] leading-relaxed text-verde-2/90"
                    >
                      <PontoCruz className={`mt-[6px] h-3 w-3 shrink-0 ${l.cor.forte}`} />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <figure
            data-reveal
            style={atraso(120)}
            className="mx-auto w-full max-w-[24rem] rotate-[2deg] bg-creme p-3 pb-12 shadow-[0_30px_50px_-30px_rgba(56,64,48,0.55)] lg:col-span-5"
          >
            <Image
              src={foto.src}
              alt={foto.alt}
              width={foto.w}
              height={foto.h}
              sizes="24rem"
              className="w-full object-cover"
            />
            <figcaption className="mt-5 text-center text-[1.25rem] text-verde-3">
              <span className="cursiva">{legenda}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- benefícios ---- */

export function BeneficiosComFoto({
  titulo,
  itens,
  foto,
}: {
  titulo: string;
  itens: string[];
  foto: Imagem;
}) {
  return (
    <section className="bg-tijolo-pale py-16 sm:py-24 lg:py-28">
      <div className="u-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <figure data-reveal className="overflow-hidden rounded-[1.75rem] lg:col-span-5">
            <Image
              src={foto.src}
              alt={foto.alt}
              width={foto.w}
              height={foto.h}
              sizes="(min-width: 1024px) 28rem, 92vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>

          <div className="lg:col-span-7">
            <h2 data-reveal className="display-l max-w-xl">
              {titulo}
            </h2>
            <ol className="mt-9 grid gap-3 sm:grid-cols-2">
              {itens.map((b, i) => {
                const c = cores[i % cores.length];
                return (
                  <li
                    key={b}
                    data-reveal
                    style={atraso(i * 60)}
                    className="card-paper flex items-center gap-4 rounded-2xl px-5 py-4"
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${c.pale} font-display text-[1.1rem] text-verde`}>
                      {i + 1}
                    </span>
                    <span className="font-display text-[1.15rem] leading-snug text-verde">{b}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- o curso tem ---- */

/** "O curso tem:" ao lado de uma foto de turma, pregada como um retalho,
 *  com uma frase embaixo. */
export function OCursoTemBastidor({
  nome,
  itens,
  foto,
  citacao,
}: {
  nome: string;
  itens: string[];
  foto: Imagem;
  citacao?: { texto: string; autor: string };
}) {
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <div className="u-container">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="text-terra-2">O que você recebe</Eyebrow>
            <h2 data-reveal className="display-l mt-6">
              O curso {nome} tem
            </h2>
            <ul className="mt-9 grid gap-3.5 sm:grid-cols-2">
              {itens.map((item, i) => (
                <li
                  key={item}
                  data-reveal
                  style={atraso(i * 50)}
                  className="flex items-start gap-3 border-b border-dashed border-tijolo/20 pb-3.5 text-[1rem] leading-relaxed text-verde-2/90"
                >
                  <Visto className="mt-[5px] h-3.5 w-3.5 shrink-0 text-terra-2" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <figure data-reveal style={atraso(120)} className="mx-auto w-full max-w-[24rem]">
              <div className="retalho p-[1.4rem] [--retalho:var(--color-af-rosa-pale)]">
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  width={foto.w}
                  height={foto.h}
                  sizes="24rem"
                  className="relative w-full rounded-[0.6rem]"
                />
              </div>
              {citacao && (
                <figcaption className="mt-6 text-center">
                  <span className="block font-display text-[1.3rem] italic leading-snug text-verde">
                    &ldquo;{citacao.texto}&rdquo;
                  </span>
                  <span className="mt-2 block text-[0.82rem] uppercase tracking-[0.16em] text-terra-2">{citacao.autor}</span>
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ bônus ---- */

export function BonusComFoto({ itens }: { itens: Bonus[] }) {
  return (
    <section className="bg-af-verde-pale py-16 sm:py-24 lg:py-28">
      <div className="u-container">
        <header className="mx-auto max-w-2xl text-center">
          <p data-reveal className="eyebrow flex items-center justify-center gap-3 text-sage-2">
            <PontoCruz className="h-[11px] w-[11px]" />
            Além das aulas
            <PontoCruz className="h-[11px] w-[11px]" />
          </p>
          <h2 data-reveal className="display-l mt-6">
            Bônus <span className="cursiva">inclusos</span>
          </h2>
        </header>

        <ol className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-14">
          {itens.map((b, i) => (
            <li
              key={b.titulo}
              data-reveal
              style={atraso(i * 90)}
              className="card-paper flex flex-col overflow-hidden rounded-[1.5rem]"
            >
              <div className="relative">
                {b.imagem && (
                  <div className="aspect-[4/3] overflow-hidden">
                    <Foto img={b.imagem} sizes="(min-width: 768px) 24rem, 92vw" />
                  </div>
                )}
                <span className="absolute -bottom-7 left-6 grid h-14 w-14 place-items-center rounded-full bg-tijolo font-display text-[1.6rem] leading-none text-linho ring-4 ring-creme">
                  {i + 1}
                </span>
              </div>
              <div className="flex-1 px-6 pb-7 pt-11">
                <p className="eyebrow text-terra-2">Bônus {i + 1}</p>
                <h3 className="mt-2.5 font-display text-[1.3rem] leading-snug text-verde">{b.titulo}</h3>
                {b.subtitulo && (
                  <p className="mt-2 font-display text-[1.02rem] italic leading-snug text-tijolo">{b.subtitulo}</p>
                )}
                <div className="mt-3 grid gap-2.5 text-[0.93rem] leading-relaxed text-verde-2/85">
                  {b.texto.split("\n\n").map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ depoimentos ---- */

/** Os depoimentos sobre o zigue-zague amarelo, como na página antiga. */
export function DepoimentosZigZag({ itens }: { itens: Depoimento[] }) {
  return (
    <section className="relative overflow-hidden bg-af-amarelo-pale py-16 sm:py-24 lg:py-28">
      <span aria-hidden="true" className="zz zz-funde-y zz-amarelo absolute inset-0 opacity-30 [--zz-borda:6rem]" />
      <div className="u-container relative">
        <h2 data-reveal className="display-l mx-auto max-w-2xl text-center">
          Depoimentos de <span className="cursiva">quem já participou</span>
        </h2>

        <ul className="mt-20 grid gap-x-6 gap-y-16 md:grid-cols-3">
          {itens.map((d, i) => (
            <li key={d.nome} data-reveal style={atraso(i * 90)}>
              <figure className="card-paper flex h-full flex-col items-center rounded-[1.5rem] px-6 pb-8 text-center">
                {d.avatar ? (
                  <Image
                    src={d.avatar}
                    alt=""
                    width={320}
                    height={320}
                    sizes="6rem"
                    className="-mt-12 h-24 w-24 rounded-full object-cover ring-[6px] ring-af-amarelo"
                  />
                ) : (
                  <span className="-mt-12 grid h-24 w-24 place-items-center rounded-full bg-tijolo-pale ring-[6px] ring-af-amarelo">
                    <PontoCruz className="h-6 w-6 text-terra" />
                  </span>
                )}
                <figcaption className="mt-5">
                  <span className="block font-display text-[1.25rem] leading-tight text-verde">{d.nome}</span>
                  <span className="mt-1 block text-[0.82rem] text-terra-2">{d.detalhe}</span>
                </figcaption>
                <DivisorCosturado className="mt-5 w-24" />
                <blockquote className="mt-5 font-sans text-[0.97rem] font-normal not-italic leading-relaxed text-verde-2/90">
                  &ldquo;{d.texto}&rdquo;
                </blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- professora ---- */

export function ProfessoraBastidor({ curso, foto }: { curso: Curso; foto: Imagem }) {
  return (
    <section className="bg-af-rosa-pale py-16 sm:py-24 lg:py-28">
      <div className="u-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <figure data-reveal className="hoop mx-auto aspect-square w-full max-w-[16rem]">
              <Image
                src={foto.src}
                alt={foto.alt}
                width={foto.w}
                height={foto.h}
                sizes="16rem"
                className="h-full w-full object-cover"
              />
            </figure>
          </div>

          <div className="lg:col-span-8">
            <Eyebrow className="text-terra-2">Quem ensina</Eyebrow>
            <h2 data-reveal className="display-l mt-5">
              Ananda Sette
            </h2>
            <p data-reveal style={atraso(80)} className="mt-4 max-w-[44ch] font-display text-[1.25rem] italic leading-[1.65] text-tijolo">
              <Rico texto={curso.bioChamada} />
            </p>
            <Ziguezague cor={cores[3]} className="mt-7 w-16" />
            {curso.bioLista && (
              <ul data-reveal style={atraso(120)} className="mt-7 grid max-w-[60ch] gap-2 sm:grid-cols-2 sm:gap-x-6">
                {curso.bioLista.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.95rem] leading-snug text-verde-2/90">
                    <PontoCruz className="mt-[5px] h-3 w-3 shrink-0 text-af-rosa" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <div data-reveal style={atraso(160)} className="mt-6 grid max-w-[60ch] gap-4 text-[1rem] leading-relaxed text-verde-2/88">
              {curso.bio.map((p) => (
                <p key={p.slice(0, 24)}>
                  <Rico texto={p} />
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
