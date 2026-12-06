import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { ExternalLink } from "@/components/shared/external-link";
import type { Destino } from "@/content/links";
import { cn } from "@/lib/utils";

import { DestinoIcone } from "./destino-icone";

type DestinoCardProps = { destino: Destino; atraso?: number; className?: string };

/** Card da Central de Acesso: a área inteira é o link e abre em nova aba. */
export function DestinoCard({ destino, atraso = 0, className }: DestinoCardProps) {
  const estilo = { animationDelay: `${atraso}ms` } as CSSProperties;

  if (destino.destaque) {
    return (
      <ExternalLink
        href={destino.href}
        data-umami-event={destino.evento}
        style={estilo}
        className={cn(
          "group links-entrada relative isolate flex h-full min-h-[13rem] flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-card",
          "transition-[transform,border-color,background-color] duration-300 ease-out",
          "hover:-translate-y-1 hover:border-primary/45 hover:bg-surface-2 active:scale-[0.985] active:bg-surface-2",
          "focus-visible:outline-offset-4 sm:p-7",
          className,
        )}
      >
        {/* Brilho discreto no topo do card */}
        <span
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="absolute -top-24 -right-20 -z-10 size-56 rounded-full bg-primary/10 blur-3xl transition-opacity duration-300 group-hover:bg-primary/20"
        />

        <span className="flex items-start justify-between gap-4">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary-strong ring-1 ring-primary/30">
            <DestinoIcone icone={destino.icone} className="size-7" />
          </span>
          <span className="rounded-full border border-border-strong px-3 py-1 text-xs font-medium tracking-wide text-muted">
            Sistema
          </span>
        </span>

        <span className="mt-6 block font-display text-2xl font-semibold tracking-tight text-foreground">
          {destino.titulo}
        </span>
        <span className="mt-2 block text-base leading-relaxed text-muted">{destino.descricao}</span>

        <span className="mt-auto flex items-center gap-1.5 pt-6 text-[0.95rem] font-semibold text-primary">
          {destino.acao}
          <ArrowUpRight
            aria-hidden="true"
            className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </ExternalLink>
    );
  }

  return (
    <ExternalLink
      href={destino.href}
      data-umami-event={destino.evento}
      style={estilo}
      className={cn(
        "group links-entrada flex min-h-[5.5rem] items-center gap-4 rounded-2xl border border-border bg-surface/80 p-4 pr-5 shadow-card",
        "transition-[transform,border-color,background-color] duration-300 ease-out",
        "hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-2 active:scale-[0.985] active:bg-surface-2",
        "focus-visible:outline-offset-4",
        className,
      )}
    >
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-strong ring-1 ring-primary/20">
        <DestinoIcone icone={destino.icone} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-semibold tracking-tight text-foreground">{destino.titulo}</span>
        <span className="mt-0.5 block text-[0.95rem] leading-snug text-muted">{destino.descricao}</span>
      </span>
      <span
        aria-hidden="true"
        className="hidden size-9 shrink-0 items-center justify-center rounded-full border min-[360px]:inline-flex border-border-strong text-muted transition-colors duration-300 group-hover:border-primary/50 group-hover:text-primary"
      >
        <ArrowUpRight className="size-[18px]" />
      </span>
    </ExternalLink>
  );
}
