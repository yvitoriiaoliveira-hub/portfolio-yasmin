import { Headset, HeartPulse, Store } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import type { IconeDestino } from "@/content/links";
import { cn } from "@/lib/utils";

const icones = {
  comercio: Store,
  saude: HeartPulse,
  whatsapp: FaWhatsapp,
  suporte: Headset,
} satisfies Record<IconeDestino, unknown>;

export function DestinoIcone({ icone, className }: { icone: IconeDestino; className?: string }) {
  const Icone = icones[icone];
  return <Icone aria-hidden="true" className={cn("size-6", className)} strokeWidth={1.75} />;
}
