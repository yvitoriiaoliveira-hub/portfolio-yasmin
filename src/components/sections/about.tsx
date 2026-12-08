import { Download, GraduationCap, Layers, MapPin, Rocket, Route, Sparkles } from "lucide-react";

import { LogoMark } from "@/components/brand/logo";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { about } from "@/content/about";
import { education } from "@/content/education";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

const highlightIcons = { route: Route, layers: Layers, sparkles: Sparkles, rocket: Rocket } as const;

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="sobre-titulo" index="01" eyebrow="Sobre mim" title={about.title} />

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Cartão de perfil (sem foto: a foto já aparece no topo) */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl card-surface p-6">
              <div className="flex items-center gap-3.5">
                <LogoMark className="size-12 rounded-2xl" />
                <div className="min-w-0">
                  <p className="font-display text-base leading-snug font-semibold tracking-tight">{siteConfig.name}</p>
                  <p className="mt-0.5 text-sm text-muted">{siteConfig.role}</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm text-muted">
                <li className="flex items-center gap-2.5">
                  <GraduationCap className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {education.course} · {education.institutionShort}
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {siteConfig.location}
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
                    <span className={cn("size-2 rounded-full", siteConfig.availability.open ? "bg-success" : "bg-subtle")} />
                  </span>
                  {siteConfig.availability.open ? siteConfig.availability.label : siteConfig.availability.closedLabel}
                </li>
              </ul>
              <Button asChild variant="secondary" className="mt-6 w-full">
                <a href={siteConfig.resume.href} download={siteConfig.resume.fileName} data-umami-event="baixar-curriculo">
                  <Download />
                  Baixar currículo
                </a>
              </Button>
            </div>
          </Reveal>

          <div>
            <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p className={cn(index === 0 && "text-lg text-foreground sm:text-xl")}>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
              {about.highlights.map((item) => {
                const Icon = highlightIcons[item.icon];
                return (
                  <StaggerItem key={item.title}>
                    <div className="group h-full rounded-2xl border border-border bg-surface p-4 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 sm:p-5">
                      <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary transition-transform duration-300 group-hover:scale-110 sm:size-10">
                        <Icon className="size-[18px] sm:size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 text-[0.95rem] leading-snug font-semibold tracking-tight sm:mt-4 sm:text-base">{item.title}</h3>
                      <p className="mt-1 text-[0.8rem] leading-relaxed text-muted sm:mt-1.5 sm:text-sm">{item.text}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>

        {/* Como eu trabalho */}
        <Reveal className="mt-16 sm:mt-24">
          <h3 className="font-mono text-xs tracking-[0.18em] text-subtle uppercase">Como eu trabalho</h3>
        </Reveal>
        <Reveal className="mt-8">
          <ol className="relative -mx-3 grid grid-cols-5 sm:mx-0">
            {/* Linha do tempo: passa pelo centro dos círculos */}
            <span
              aria-hidden="true"
              className="absolute top-5 right-[10%] left-[10%] h-px bg-gradient-to-r from-primary/30 via-primary to-primary/30 sm:top-7"
            />
            {about.process.map((step) => (
              <li key={step.step} className="group relative flex flex-col items-center text-center">
                <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-xs text-primary shadow-[0_0_0_4px_var(--background)] transition-[transform,background-color,color] duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground sm:size-14 sm:text-sm">
                  {step.step}
                </span>
                <span className="mt-3 font-display text-[0.72rem] font-semibold tracking-tight sm:mt-4 sm:text-base lg:text-lg">
                  {step.title}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
