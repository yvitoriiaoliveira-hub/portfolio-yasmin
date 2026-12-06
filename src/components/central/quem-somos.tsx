import { centralDeAcesso } from "@/content/central";

import { DestinoIcone } from "./destino-icone";

/** Bloco "Quem somos": apresentação curta e três pilares da YV Tech. */
export function QuemSomos() {
  const { quemSomos } = centralDeAcesso;

  return (
    <section
      aria-labelledby="titulo-quem-somos"
      className="central-entrada rounded-3xl border border-border bg-surface/70 p-6 shadow-card [animation-delay:80ms] sm:p-8"
    >
      <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">{quemSomos.titulo}</p>
      <h2 id="titulo-quem-somos" className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
        {quemSomos.chamada}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-muted">{quemSomos.texto}</p>

      <ul className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-3 sm:gap-5">
        {quemSomos.pilares.map((pilar) => (
          <li key={pilar.titulo} className="flex items-start gap-3 sm:flex-col">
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
    </section>
  );
}
