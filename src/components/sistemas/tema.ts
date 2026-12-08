import type { Sistema } from "@/content/sistemas";

/** Cores de cada marca: os blocos ficam iguais no tema claro e no escuro do portfólio. */
export const temasSistema = {
  commerce: {
    fundo: "bg-[linear-gradient(145deg,#0b1324_0%,#0d1f2b_55%,#0f2f31_100%)]",
    borda: "border-[#14b8a6]/25",
    bordaHover: "hover:border-[#2dd4bf]/60",
    brilho: "bg-[#14b8a6]/25",
    destaque: "text-[#2dd4bf]",
    ponto: "bg-[#2dd4bf]",
    etiqueta: "border-[#2dd4bf]/30 bg-[#2dd4bf]/10 text-[#99f6e4]",
    selo: "bg-[#14b8a6] text-[#04201d]",
    botao: "bg-[#14b8a6] text-[#04201d] hover:bg-[#2dd4bf]",
    botaoSecundario: "border-white/20 text-[#f1f5f9] hover:border-[#2dd4bf] hover:text-[#2dd4bf]",
    icone: "bg-[#14b8a6]/12 text-[#0d9488] ring-[#14b8a6]/30 dark:text-[#2dd4bf]",
    cardHover: "hover:border-[#14b8a6]/50",
    texto: "text-[#f1f5f9]",
    apoio: "text-[#a6b4c8]",
  },
  vitta: {
    fundo: "bg-[linear-gradient(145deg,#293442_0%,#222c38_55%,#1a222c_100%)]",
    borda: "border-[#B08D57]/30",
    bordaHover: "hover:border-[#C7AE83]/70",
    brilho: "bg-[#B08D57]/22",
    destaque: "text-[#C7AE83]",
    ponto: "bg-[#C7AE83]",
    etiqueta: "border-[#C7AE83]/35 bg-[#B08D57]/12 text-[#E3D3B6]",
    selo: "bg-[#B08D57] text-[#293442]",
    botao: "bg-[#B08D57] text-[#293442] hover:bg-[#C7AE83]",
    botaoSecundario: "border-white/20 text-[#F7F7F5] hover:border-[#C7AE83] hover:text-[#C7AE83]",
    icone: "bg-[#B08D57]/12 text-[#8a6a3a] ring-[#B08D57]/35 dark:text-[#C7AE83]",
    cardHover: "hover:border-[#B08D57]/55",
    texto: "text-[#F7F7F5]",
    apoio: "text-[#B9C1CB]",
  },
} as const satisfies Record<Sistema["id"], Record<string, string>>;
