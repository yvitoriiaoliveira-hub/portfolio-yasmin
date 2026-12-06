import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { FaInstagram } from "react-icons/fa6";

import { DestinoCard } from "@/components/links/destino-card";
import { ExternalLink } from "@/components/shared/external-link";
import { centralDeAcesso as config, destinos } from "@/content/links";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: config.seo.titulo },
  description: config.seo.descricao,
  applicationName: config.marca,
  alternates: { canonical: "/links" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/links",
    siteName: config.marca,
    title: config.seo.titulo,
    description: config.seo.descricao,
  },
  twitter: { card: "summary_large_image", title: config.seo.titulo, description: config.seo.descricao },
};

export const viewport: Viewport = {
  themeColor: "#031417",
  colorScheme: "dark",
};

const ano = new Date().getFullYear();

export default function CentralDeAcessoPage() {
  const lista = destinos();
  const produtos = lista.filter((destino) => destino.destaque);
  const atendimento = lista.filter((destino) => !destino.destaque);

  return (
    <div className="tema-links flex min-h-dvh flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,#000_10%,transparent_60%)]"
      />

      <div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
        <header className="links-entrada flex flex-col items-center text-center">
          <Image
            src="/brand/yv-tech-logo.png"
            alt="Logo da YV Tech"
            width={600}
            height={408}
            priority
            sizes="(min-width: 640px) 168px, 140px"
            className="h-auto w-[140px] sm:w-[168px]"
          />
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{config.marca}</h1>
          <p className="mt-2 max-w-sm text-base text-muted sm:text-lg">{config.frase}</p>
        </header>

        <main id="conteudo" className="mt-12 flex-1 sm:mt-14">
          <section aria-labelledby="titulo-solucoes" className="links-entrada text-center [animation-delay:80ms]">
            <h2 id="titulo-solucoes" className="font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
              {config.chamada}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted">{config.textoComplementar}</p>
          </section>

          <section aria-labelledby="titulo-sistemas" className="mt-9">
            <h3 id="titulo-sistemas" className="sr-only">
              Nossos sistemas
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {produtos.map((destino, indice) => (
                <li key={destino.id}>
                  <DestinoCard destino={destino} atraso={160 + indice * 80} />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="titulo-atendimento" className="mt-4">
            <h3 id="titulo-atendimento" className="sr-only">
              Atendimento
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {atendimento.map((destino, indice) => (
                <li key={destino.id} className={cn(atendimento.length === 1 && "sm:col-span-2")}>
                  <DestinoCard destino={destino} atraso={320 + indice * 80} className="h-full" />
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="links-entrada mt-14 flex flex-col items-center gap-4 border-t border-border pt-8 text-center [animation-delay:480ms]">
          <ExternalLink
            href={config.instagram.url}
            data-umami-event="links-instagram"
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
