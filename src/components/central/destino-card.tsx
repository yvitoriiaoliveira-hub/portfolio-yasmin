import { ArrowUpRight, Gift } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { ExternalLink } from "@/components/shared/external-link";
import type { Destino, IconeDestino } from "@/content/central";
import { cn } from "@/lib/utils";

import { DestinoIcone } from "./destino-icone";

/** Classes da moldura dos cards: todos do mesmo tamanho e com o mesmo efeito de toque e hover. */
export const classeCard = cn(
  "group central-entrada relative isolate flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 text-left shadow-card",
  "transition-[transform,border-color,background-color] duration-300 ease-out",
  "hover:-translate-y-1 hover:border-primary/45 hover:bg-surface-2 active:scale-[0.985] active:bg-surface-2",
  "cursor-pointer focus-visible:outline-offset-4",
);

type ConteudoProps = {
  icone: IconeDestino;
  etiqueta: string;
  titulo: string;
  descricao: string;
  acao: string;
  destaque?: boolean;
  /** Selo de teste grátis, logo abaixo do título. */
  selo?: string;
  /** Ícone do indicador de navegação (padrão: seta para fora). */
  indicador?: ReactNode;
};

/** Miolo do card: ícone, etiqueta, título, descrição e indicador. */
export function CardConteudo({ icone, etiqueta, titulo, descricao, acao, destaque, selo, indicador }: ConteudoProps) {
  return (
    <>
      {/* Brilho discreto no topo do card */}
      <span
        aria-hidden="true"
        className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-violeta/0 via-primary/60 to-violeta/0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="absolute -top-24 -right-20 -z-10 size-56 rounded-full bg-violeta/12 blur-3xl transition-colors duration-300 group-hover:bg-violeta/22"
      />

      <span className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "inline-flex size-14 items-center justify-center rounded-2xl text-primary-strong ring-1",
            destaque ? "bg-gradient-to-br from-primary/25 to-violeta/20 ring-primary/30" : "bg-primary-soft ring-primary/20",
          )}
        >
          <DestinoIcone icone={icone} className="size-7" />
        </span>
        <span className="rounded-full border border-border-strong px-3 py-1 text-xs font-medium tracking-wide text-muted">
          {etiqueta}
        </span>
      </span>

      <span className="mt-5 block font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {titulo}
      </span>
      {selo ? (
        <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
          <Gift aria-hidden="true" className="size-4" />
          {selo}
        </span>
      ) : null}
      <span className="mt-2 block text-base leading-relaxed text-muted">{descricao}</span>

      <span className="mt-auto flex items-center gap-1.5 pt-5 text-[0.95rem] font-semibold text-primary">
        {acao}
        {indicador ?? (
          <ArrowUpRight
            aria-hidden="true"
            className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        )}
      </span>
    </>
  );
}

type DestinoCardProps = { destino: Destino; atraso?: number } & Pick<ComponentProps<"a">, "className">;

/** Card de um destino: a área inteira é o link e abre em nova aba. */
export function DestinoCard({ destino, atraso = 0, className }: DestinoCardProps) {
  return (
    <ExternalLink
      href={destino.href}
      data-umami-event={destino.evento}
      style={{ animationDelay: `${atraso}ms` } as CSSProperties}
      className={cn(classeCard, className)}
    >
      <CardConteudo
        icone={destino.icone}
        etiqueta={destino.etiqueta}
        titulo={destino.titulo}
        descricao={destino.descricao}
        acao={destino.acao}
        destaque={destino.etiqueta !== "Atendimento"}
        selo={destino.selo}
      />
    </ExternalLink>
  );
}
