import { Blocks, Building2, Code2, Headset, HeartPulse, ShoppingBag, Stethoscope, Store } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import type { IconeDestino, IconePilar } from "@/content/central";
import { cn } from "@/lib/utils";

const icones = {
  comercio: Store,
  saude: HeartPulse,
  whatsapp: FaWhatsapp,
  suporte: Headset,
  institucional: Building2,
  sobMedida: Blocks,
  codigo: Code2,
  sacola: ShoppingBag,
  estetoscopio: Stethoscope,
} satisfies Record<IconeDestino | IconePilar, unknown>;

export function DestinoIcone({ icone, className }: { icone: IconeDestino | IconePilar; className?: string }) {
  const Icone = icones[icone];
  return <Icone aria-hidden="true" className={cn("size-6", className)} strokeWidth={1.75} />;
}
