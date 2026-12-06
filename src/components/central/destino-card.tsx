import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { ExternalLink } from "@/components/shared/external-link";
import type { Destino } from "@/content/central";
import { cn } from "@/lib/utils";

import { DestinoIcone } from "./destino-icone";

type DestinoCardProps = { destino: Destino; atraso?: number; className?: string };

/** Card da Central de Acesso: todos do mesmo tamanho, a área inteira é o link e abre em nova aba. */
export function DestinoCard({ destino, atraso = 0, className }: DestinoCardProps) {
  const estilo = { animationDelay: `${atraso}ms` } as CSSProperties;
  const sistema = destino.etiqueta === "Sistema";

  return (
    <ExternalLink
      href={destino.href}
      data-umami-event={destino.evento}
      style={estilo}
      className={cn(
        "group central-entrada relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-card",
        "transition-[transform,border-color,background-color] duration-300 ease-out",
        "hover:-translate-y-1 hover:border-primary/45 hover:bg-surface-2 active:scale-[0.985] active:bg-surface-2",
        "focus-visible:outline-offset-4",
        className,
      )}
    >
      {/* Brilho discreto no topo do card */}
      <span
        aria-hidden="true"
        className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="absolute -top-24 -right-20 -z-10 size-56 rounded-full bg-primary/10 blur-3xl transition-colors duration-300 group-hover:bg-primary/20"
      />

      <span className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "inline-flex size-14 items-center justify-center rounded-2xl text-primary-strong ring-1",
            sistema ? "bg-gradient-to-br from-primary/25 to-primary/5 ring-primary/30" : "bg-primary-soft ring-primary/20",
          )}
        >
          <DestinoIcone icone={destino.icone} className="size-7" />
        </span>
        <span className="rounded-full border border-border-strong px-3 py-1 text-xs font-medium tracking-wide text-muted">
          {destino.etiqueta}
        </span>
      </span>

      <span className="mt-5 block font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {destino.titulo}
      </span>
      <span className="mt-2 block text-base leading-relaxed text-muted">{destino.descricao}</span>

      <span className="mt-auto flex items-center gap-1.5 pt-5 text-[0.95rem] font-semibold text-primary">
        {destino.acao}
        <ArrowUpRight
          aria-hidden="true"
          className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </ExternalLink>
  );
}
