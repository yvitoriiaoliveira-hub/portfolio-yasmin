"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Check, Gift, Plus, X } from "lucide-react";
import Image from "next/image";

import { ExternalLink } from "@/components/shared/external-link";
import type { Sistema } from "@/content/sistemas";
import { cn } from "@/lib/utils";

/** Cores de cada marca: os cards ficam iguais no tema claro e no escuro do portfólio. */
const temas = {
  commerce: {
    fundo: "bg-[linear-gradient(145deg,#0b1324_0%,#0d1f2b_55%,#0f2f31_100%)]",
    borda: "border-[#14b8a6]/25 hover:border-[#2dd4bf]/60",
    brilho: "bg-[#14b8a6]/25 group-hover:bg-[#14b8a6]/35",
    destaque: "text-[#2dd4bf]",
    ponto: "bg-[#2dd4bf]",
    etiqueta: "border-[#2dd4bf]/30 bg-[#2dd4bf]/10 text-[#99f6e4]",
    selo: "bg-[#14b8a6] text-[#04201d]",
    botao: "bg-[#14b8a6] text-[#04201d] hover:bg-[#2dd4bf]",
    texto: "text-[#f1f5f9]",
    apoio: "text-[#a6b4c8]",
    linha: "border-white/10",
  },
  vitta: {
    fundo: "bg-[linear-gradient(145deg,#293442_0%,#222c38_55%,#1a222c_100%)]",
    borda: "border-[#B08D57]/30 hover:border-[#C7AE83]/70",
    brilho: "bg-[#B08D57]/22 group-hover:bg-[#B08D57]/32",
    destaque: "text-[#C7AE83]",
    ponto: "bg-[#C7AE83]",
    etiqueta: "border-[#C7AE83]/35 bg-[#B08D57]/12 text-[#E3D3B6]",
    selo: "bg-[#B08D57] text-[#293442]",
    botao: "bg-[#B08D57] text-[#293442] hover:bg-[#C7AE83]",
    texto: "text-[#F7F7F5]",
    apoio: "text-[#B9C1CB]",
    linha: "border-white/10",
  },
} as const;

export function SistemaCard({ sistema }: { sistema: Sistema }) {
  const t = temas[sistema.id];

  return (
    <Dialog.Root>
      <Dialog.Trigger
        data-umami-event={`portfolio-sistema-${sistema.id}`}
        className={cn(
          "group relative isolate flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl border p-6 text-left shadow-card sm:p-8",
          "transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1 active:scale-[0.99]",
          t.fundo,
          t.borda,
        )}
      >
        <span aria-hidden="true" className={cn("absolute -top-24 -right-16 -z-10 size-64 rounded-full blur-3xl transition-colors duration-500", t.brilho)} />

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
          Saiba mais
          <Plus aria-hidden="true" className="size-[18px] transition-transform duration-300 group-hover:rotate-90" />
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-[#02040d]/75 backdrop-blur-sm" />
        <Dialog.Content
          className={cn(
            "fixed inset-x-0 bottom-0 z-[70] flex max-h-[90dvh] flex-col overflow-hidden rounded-t-3xl border shadow-2xl outline-none",
            "sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[calc(100%-2rem)] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl",
            t.fundo,
            t.borda,
          )}
        >
          <div className={cn("flex items-center justify-between gap-3 border-b px-5 py-4 sm:px-7", t.linha)}>
            <Image src={sistema.logo.src} alt="" width={sistema.logo.largura} height={sistema.logo.altura} sizes="160px" className="h-10 w-auto" />
            <Dialog.Close
              aria-label="Fechar"
              className={cn("inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/10", t.apoio)}
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>

          <div className="overflow-y-auto px-5 pt-6 pb-7 sm:px-7">
            <p className={cn("text-xs font-semibold tracking-[0.18em] uppercase", t.destaque)}>{sistema.publico}</p>
            <Dialog.Title className={cn("mt-2 font-display text-2xl font-semibold tracking-tight", t.texto)}>{sistema.nome}</Dialog.Title>
            <Dialog.Description className={cn("mt-3 text-[0.95rem] leading-relaxed sm:text-base", t.apoio)}>{sistema.descricao}</Dialog.Description>

            <ul className={cn("mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t pt-5 sm:mt-6 sm:pt-6", t.linha)}>
              {sistema.recursos.map((recurso) => (
                <li key={recurso} className={cn("flex items-start gap-2 text-sm leading-snug sm:text-[0.95rem]", t.texto)}>
                  <Check aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", t.destaque)} />
                  {recurso}
                </li>
              ))}
            </ul>

            <ExternalLink
              href={sistema.url}
              data-umami-event={`portfolio-acessar-${sistema.id}`}
              className={cn(
                "mt-6 inline-flex min-h-12 sm:mt-8 w-full items-center justify-center gap-2 rounded-2xl text-[0.95rem] font-semibold transition-colors",
                t.botao,
              )}
            >
              Acessar o {sistema.nome}
              <ArrowUpRight aria-hidden="true" className="size-[18px]" />
            </ExternalLink>
            {sistema.selo ? <p className={cn("mt-3 text-center text-sm", t.apoio)}>{sistema.selo} para testar, sem compromisso.</p> : null}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
