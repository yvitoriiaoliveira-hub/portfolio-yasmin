"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import type { CSSProperties } from "react";

import { ExternalLink } from "@/components/shared/external-link";
import { centralDeAcesso, type Destino } from "@/content/central";

import { CardConteudo, classeCard } from "./destino-card";
import { DestinoIcone } from "./destino-icone";

type QuemSomosProps = { destinos: Destino[]; atraso?: number };

/** Card "Quem somos": abre uma janela com a apresentação da YV Tech e atalhos para as outras opções. */
export function QuemSomos({ destinos, atraso = 0 }: QuemSomosProps) {
  const { quemSomos } = centralDeAcesso;

  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={classeCard}
        style={{ animationDelay: `${atraso}ms` } as CSSProperties}
        data-umami-event="central-quem-somos"
      >
        <CardConteudo
          icone="institucional"
          etiqueta={quemSomos.card.etiqueta}
          titulo={quemSomos.titulo}
          descricao={quemSomos.card.descricao}
          acao={quemSomos.card.acao}
          destaque
          indicador={
            <Plus
              aria-hidden="true"
              className="size-[18px] transition-transform duration-300 group-hover:rotate-90"
            />
          }
        />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="tema-central fixed inset-0 z-[60] bg-[#02040d]/75 backdrop-blur-sm data-[state=open]:animate-[central-aparecer_0.25s_ease-out]" />
        <Dialog.Content
          className="tema-central fixed inset-x-0 bottom-0 z-[70] flex max-h-[92dvh] flex-col rounded-t-3xl border border-border-strong bg-background shadow-2xl outline-none data-[state=open]:animate-[central-subir_0.35s_cubic-bezier(0.22,1,0.36,1)] sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[calc(100%-2rem)] sm:max-w-xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:data-[state=open]:animate-[central-aparecer_0.25s_ease-out]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3 sm:px-7">
            <Dialog.Close className="inline-flex min-h-11 items-center gap-2 rounded-full pr-3 pl-1 text-[0.95rem] font-medium text-muted transition-colors hover:text-primary">
              <ArrowLeft aria-hidden="true" className="size-5" />
              Voltar
            </Dialog.Close>
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">{quemSomos.titulo}</span>
          </div>

          <div className="overflow-y-auto px-5 pt-6 pb-8 sm:px-7">
            <Dialog.Title className="font-display text-[1.75rem] leading-[1.15] font-semibold tracking-tight text-foreground sm:text-[2rem]">
              {quemSomos.chamada}
            </Dialog.Title>
            <Dialog.Description className="mt-4 text-base leading-relaxed text-muted">{quemSomos.texto}</Dialog.Description>

            <ul className="mt-6 grid gap-4 border-t border-border pt-6">
              {quemSomos.pilares.map((pilar) => (
                <li key={pilar.titulo} className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-strong ring-1 ring-primary/20">
                    <DestinoIcone icone={pilar.icone} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display text-base font-semibold text-foreground">{pilar.titulo}</span>
                    <span className="mt-0.5 block text-[0.95rem] leading-snug text-muted">{pilar.texto}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border pt-6">
              <h3 className="font-display text-base font-semibold text-foreground">{quemSomos.tituloSolucoes}</h3>
              <ul className="mt-3 grid gap-2">
                {destinos.map((destino) => (
                  <li key={destino.id}>
                    <ExternalLink
                      href={destino.href}
                      data-umami-event={destino.evento}
                      className="group flex min-h-14 items-center gap-3 rounded-2xl border border-border bg-surface px-3 py-2 transition-colors hover:border-primary/45 hover:bg-surface-2 active:bg-surface-2"
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-strong">
                        <DestinoIcone icone={destino.icone} className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1 text-[0.95rem] font-semibold text-foreground">{destino.titulo}</span>
                      <ArrowUpRight aria-hidden="true" className="size-[18px] text-muted transition-colors group-hover:text-primary" />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>

            <Dialog.Close className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-border-strong text-[0.95rem] font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary active:bg-surface-2">
              <ArrowLeft aria-hidden="true" className="size-5" />
              Voltar para a Central
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
