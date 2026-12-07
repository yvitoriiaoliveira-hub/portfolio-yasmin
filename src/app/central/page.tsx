import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Gift } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";

import { DestinoCard } from "@/components/central/destino-card";
import { QuemSomos } from "@/components/central/quem-somos";
import { ExternalLink } from "@/components/shared/external-link";
import { centralDeAcesso as config, destinos } from "@/content/central";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: config.seo.titulo },
  description: config.seo.descricao,
  applicationName: config.marca,
  alternates: { canonical: config.enderecoPublico },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: config.enderecoPublico,
    siteName: config.marca,
    title: config.seo.titulo,
    description: config.seo.descricao,
  },
  twitter: { card: "summary_large_image", title: config.seo.titulo, description: config.seo.descricao },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  colorScheme: "dark",
};

const ano = new Date().getFullYear();

export default function CentralDeAcessoPage() {
  const lista = destinos();
  /** O Quem somos é o primeiro card, antes dos destinos. */
  const totalCards = lista.length + 1;

  return (
    <div className="tema-central fundo-central flex min-h-dvh flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,#000_10%,transparent_60%)]"
      />

      <div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
        <header className="central-entrada flex flex-col items-center text-center">
          <Image
            src="/brand/yv-tech-logo.png"
            alt="Logo da YV Tech"
            width={600}
            height={408}
            priority
            sizes="(min-width: 640px) 168px, 140px"
            className="h-auto w-[140px] sm:w-[168px]"
          />
          <h1 className="sr-only">{config.marca}</h1>
          <p className="mt-5 max-w-sm text-base text-muted sm:text-lg">{config.frase}</p>
          {config.testeGratis.destaque.trim() ? (
            <p className="mt-6 inline-flex max-w-md items-center gap-2 rounded-2xl border border-primary/40 bg-primary-soft px-4 py-2.5 text-left text-[0.95rem] font-semibold text-foreground">
              <Gift aria-hidden="true" className="size-5 shrink-0 text-primary" />
              {config.testeGratis.destaque}
            </p>
          ) : null}
        </header>

        <main id="conteudo" className="mt-12 flex-1 sm:mt-14">
          <section aria-labelledby="titulo-solucoes">
            <div className="central-entrada text-center [animation-delay:80ms]">
              <h2 id="titulo-solucoes" className="font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                {config.chamada}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted">{config.textoComplementar}</p>
            </div>

            {/* auto-rows-fr: todas as linhas com a mesma altura, então todos os cards ficam do mesmo tamanho */}
            <ul className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2">
              <li>
                <QuemSomos destinos={lista} atraso={160} />
              </li>
              {lista.map((destino, indice) => (
                <li
                  key={destino.id}
                  className={cn(
                    totalCards % 2 === 1 &&
                      indice === lista.length - 1 &&
                      "sm:col-span-2 sm:w-[calc(50%-0.5rem)] sm:justify-self-center",
                  )}
                >
                  <DestinoCard destino={destino} atraso={240 + indice * 80} />
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="central-entrada mt-14 flex flex-col items-center gap-4 border-t border-border pt-8 text-center [animation-delay:560ms]">
          <ExternalLink
            href={config.instagram.url}
            data-umami-event="central-instagram"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong px-5 text-[0.95rem] font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary active:bg-surface-2"
          >
            <FaInstagram aria-hidden="true" className="size-5" />
            {config.instagram.usuario}
          </ExternalLink>
          <p className="text-sm text-muted">{config.frase}</p>
          <p className="text-xs text-subtle">
            © {ano} {config.marca}. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </div>
  );
}
