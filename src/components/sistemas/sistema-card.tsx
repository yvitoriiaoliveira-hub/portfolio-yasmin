import { ArrowRight, Gift } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Sistema } from "@/content/sistemas";
import { cn } from "@/lib/utils";

import { temasSistema } from "./tema";

/** Card do sistema em "Minhas Criações": leva para a página dele dentro do portfólio. */
export function SistemaCard({ sistema }: { sistema: Sistema }) {
  const t = temasSistema[sistema.id];

  return (
    <Link
      href={`/sistemas/${sistema.slug}`}
      data-umami-event={`portfolio-sistema-${sistema.id}`}
      className={cn(
        "group relative isolate flex h-full w-full flex-col overflow-hidden rounded-3xl border p-6 shadow-card sm:p-8",
        "transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1 active:scale-[0.99]",
        t.fundo,
        t.borda,
        t.bordaHover,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("absolute -top-24 -right-16 -z-10 size-64 rounded-full opacity-80 blur-3xl transition-opacity duration-500 group-hover:opacity-100", t.brilho)}
      />

      <span className="flex items-start justify-between gap-4">
        <Image
          src={sistema.logo.src}
          alt={sistema.nome}
          width={sistema.logo.largura}
          height={sistema.logo.altura}
          sizes="200px"
          className="h-14 w-auto sm:h-16"
        />
        {sistema.selo ? (
          <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", t.selo)}>
            <Gift aria-hidden="true" className="size-3.5" />
            {sistema.selo}
          </span>
        ) : null}
      </span>

      <span className={cn("mt-6 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium", t.etiqueta)}>
        <span className="relative flex size-2">
          <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60", t.ponto)} />
          <span className={cn("relative inline-flex size-2 rounded-full", t.ponto)} />
        </span>
        No ar · {sistema.publico}
      </span>

      <span className={cn("mt-4 block text-base leading-relaxed sm:text-lg", t.texto)}>{sistema.resumo}</span>

      <span className={cn("mt-auto flex items-center gap-1.5 pt-6 text-[0.95rem] font-semibold", t.destaque)}>
        Conhecer as funcionalidades
        <ArrowRight aria-hidden="true" className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
