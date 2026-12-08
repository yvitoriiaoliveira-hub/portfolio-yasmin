import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Gift, MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ExternalLink } from "@/components/shared/external-link";
import { temasSistema } from "@/components/sistemas/tema";
import { siteConfig } from "@/content/site";
import { getSistema, sistemas } from "@/content/sistemas";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sistemas.map((sistema) => ({ slug: sistema.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sistema = getSistema(slug);
  if (!sistema) return {};

  const path = `/sistemas/${sistema.slug}`;
  return {
    title: sistema.nome,
    description: sistema.resumo,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${sistema.nome} · ${siteConfig.shortName}`, description: sistema.resumo },
    twitter: { card: "summary_large_image", title: sistema.nome, description: sistema.resumo },
  };
}

export default async function SistemaPage({ params }: PageProps) {
  const { slug } = await params;
  const sistema = getSistema(slug);
  if (!sistema) notFound();

  const t = temasSistema[sistema.id];
  const outro = sistemas.find((item) => item.slug !== sistema.slug);
  const botaoBase = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-[0.95rem] font-semibold transition-colors";

  return (
    <article className="relative isolate overflow-hidden pt-28 pb-24 sm:pt-36">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[46rem] bg-grid mask-radial opacity-80" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Você está em" className="text-sm">
          <ol className="flex flex-wrap items-center gap-2 text-subtle">
            <li>
              <Link href="/" className="hover:text-foreground">
                Início
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#projetos" className="hover:text-foreground">
                Minhas Criações
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {sistema.nome}
            </li>
          </ol>
        </nav>

        {/* Abertura com as cores da marca */}
        <Reveal className="mt-8">
          <header className={cn("relative isolate overflow-hidden rounded-3xl border p-7 sm:p-12", t.fundo, t.borda)}>
            <span aria-hidden="true" className={cn("absolute -top-32 -right-24 -z-10 size-96 rounded-full blur-3xl", t.brilho)} />

            <div className="flex flex-wrap items-start justify-between gap-4">
              <Image
                src={sistema.logo.src}
                alt={sistema.nome}
                width={sistema.logo.largura}
                height={sistema.logo.altura}
                sizes="260px"
                priority
                className="h-16 w-auto sm:h-20"
              />
              {sistema.selo ? (
                <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold", t.selo)}>
                  <Gift aria-hidden="true" className="size-4" />
                  {sistema.selo}
                </span>
              ) : null}
            </div>

            <p className={cn("mt-10 text-xs font-semibold tracking-[0.18em] uppercase", t.destaque)}>{sistema.publico}</p>
            <h1 className={cn("mt-3 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl", t.texto)}>
              {sistema.chamada}
            </h1>
            <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed", t.apoio)}>{sistema.descricao}</p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {sistema.destaques.map((item) => (
                <li key={item} className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm", t.etiqueta)}>
                  <Check aria-hidden="true" className="size-4" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ExternalLink href={sistema.url} data-umami-event={`portfolio-acessar-${sistema.id}`} className={cn(botaoBase, t.botao)}>
                Acessar o {sistema.nome}
                <ArrowUpRight aria-hidden="true" className="size-[18px]" />
              </ExternalLink>
              <Link href="/#contato" className={cn(botaoBase, "border", t.botaoSecundario)}>
                <MessageSquare aria-hidden="true" className="size-[18px]" />
                Tirar dúvidas comigo
              </Link>
            </div>
          </header>
        </Reveal>

        {/* Funcionalidades */}
        <section className="mt-20" aria-labelledby="funcionalidades-titulo">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.18em] text-subtle uppercase">Funcionalidades</p>
            <h2 id="funcionalidades-titulo" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Tudo o que o {sistema.nome} faz por você
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {sistema.funcionalidades.map(({ icone: Icone, titulo, texto }) => (
              <StaggerItem key={titulo} className="h-full">
                <div className={cn("h-full rounded-2xl border border-border bg-surface p-6 transition-colors", t.cardHover)}>
                  <span className={cn("inline-flex size-11 items-center justify-center rounded-xl ring-1", t.icone)}>
                    <Icone aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{titulo}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{texto}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* Chamada final */}
        <Reveal className="mt-20">
          <div
            className={cn(
              "relative isolate flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border p-7 sm:flex-row sm:items-center sm:p-10",
              t.fundo,
              t.borda,
            )}
          >
            <span aria-hidden="true" className={cn("absolute -bottom-32 -left-20 -z-10 size-80 rounded-full blur-3xl", t.brilho)} />
            <div>
              <p className={cn("text-2xl font-semibold tracking-tight", t.texto)}>
                {sistema.selo ? `Experimente por ${sistema.selo}.` : `Conheça o ${sistema.nome}.`}
              </p>
              <p className={cn("mt-1", t.apoio)}>Crie sua conta e veja na prática como o {sistema.nome} simplifica a sua rotina.</p>
            </div>
            <ExternalLink href={sistema.url} data-umami-event={`portfolio-acessar-${sistema.id}`} className={cn(botaoBase, "w-full sm:w-auto", t.botao)}>
              Ir para o {sistema.nome}
              <ArrowUpRight aria-hidden="true" className="size-[18px]" />
            </ExternalLink>
          </div>
        </Reveal>

        {/* Voltar e o outro sistema */}
        <nav aria-label="Outros sistemas" className="mt-20 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          <Link href="/#projetos" className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/40">
            <span className="flex items-center gap-1.5 font-mono text-xs text-subtle">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> Voltar
            </span>
            <span className="mt-2 block font-display text-lg font-semibold tracking-tight">Minhas Criações</span>
          </Link>
          {outro ? (
            <Link
              href={`/sistemas/${outro.slug}`}
              className="group rounded-2xl border border-border bg-surface p-5 text-right transition-colors hover:border-primary/40"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-xs text-subtle">
                Conheça também <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 block font-display text-lg font-semibold tracking-tight">{outro.nome}</span>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
