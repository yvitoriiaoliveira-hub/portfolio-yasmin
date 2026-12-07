/**
 * YV Tech — Central de Acesso (página /central, usada na bio do Instagram).
 * Todos os links, o telefone e as mensagens da página ficam só aqui.
 */

export const centralDeAcesso = {
  marca: "YV Tech",
  frase: "Tecnologia que simplifica. Soluções que evoluem.",
  /** Endereço oficial da página (canonical e compartilhamento). */
  enderecoPublico: "https://yvtech.com.br/central",

  quemSomos: {
    titulo: "Quem somos",
    /** Card que abre a janela do Quem somos. */
    card: {
      descricao: "Conheça a YV Tech e o que fazemos.",
      etiqueta: "Institucional",
      acao: "Saiba mais",
    },
    chamada: "Gestão inteligente para empresas que querem crescer.",
    texto:
      "A YV Tech transforma a maneira como empresas organizam sua rotina, conectam processos e gerenciam seus negócios. Tudo isso por meio de sistemas desenvolvidos para simplificar o dia a dia e impulsionar resultados.",
    pilares: [
      {
        icone: "codigo",
        titulo: "Tecnologia própria",
        texto: "Desenvolvemos nossas próprias soluções, pensando nas necessidades reais de cada negócio.",
      },
      {
        icone: "sacola",
        titulo: "Gestão para o varejo",
        texto: "Mais controle sobre produtos, estoque, vendas e financeiro da sua loja.",
      },
      {
        icone: "estetoscopio",
        titulo: "Gestão para a saúde",
        texto: "Mais organização para agendas, pacientes e rotinas administrativas da sua clínica.",
      },
      {
        icone: "sobMedida",
        titulo: "Projetos sob medida",
        texto: "Sistemas exclusivos, desenvolvidos a partir das necessidades da sua empresa.",
      },
    ],
    /** Título da lista de atalhos dentro da janela. */
    tituloSolucoes: "Conheça nossas soluções",
  },

  /**
   * Teste grátis do YV Commerce e do YV Vitta, em destaque no topo e nos dois cards.
   * O número de dias é configurado na Central: se mudar lá, mude aqui também.
   * Deixe vazio ("") para esconder.
   */
  testeGratis: {
    selo: "7 dias grátis",
    destaque: "Teste o YV Commerce e o YV Vitta grátis por 7 dias.",
  },

  chamada: "Encontre sua solução.",
  textoComplementar: "Conheça nossos sistemas e encontre o canal ideal para falar com nossa equipe.",

  seo: {
    titulo: "YV Tech | Nossas soluções e atendimento",
    descricao:
      "YV Tech: YV Commerce, gestão inteligente para o seu comércio, YV Vitta, gestão inteligente para clínicas e profissionais, e sistemas sob medida para a sua empresa. Fale com a nossa equipe pelo WhatsApp.",
  },

  instagram: {
    usuario: "@yvtech_tech",
    url: "https://www.instagram.com/yvtech_tech/",
  },

  sistemas: {
    commerce: {
      titulo: "YV Commerce",
      descricao: "Gestão inteligente para o seu comércio.",
      url: "https://commerce.yvtech.com.br",
    },
    vitta: {
      titulo: "YV Vitta",
      descricao: "Gestão inteligente para clínicas e profissionais.",
      url: "https://vitta.yvtech.com.br",
    },
  },

  /** Sistema exclusivo para uma empresa: o pedido chega pelo WhatsApp, com mensagem própria. */
  sobMedida: {
    titulo: "Sistema sob medida",
    descricao: "Um sistema exclusivo, criado a partir da necessidade da sua empresa.",
    mensagem:
      "Olá! Conheci a YV Tech pelo Instagram e gostaria de conversar sobre um sistema sob medida para a minha empresa.",
  },

  whatsapp: {
    titulo: "Fale pelo WhatsApp",
    descricao: "Estamos prontos para atender você.",
    /** Número comercial com DDI e DDD, só dígitos. */
    numero: "5531972272031",
    mensagem: "Olá! Conheci a YV Tech pelo Instagram e gostaria de saber mais sobre as soluções de vocês.",
  },

  suporte: {
    titulo: "Suporte técnico",
    descricao: "Precisa de ajuda? Acesse nosso suporte.",
    /**
     * Endereço do sistema de chamados. Ainda não informado.
     * Enquanto estiver vazio, o card de suporte não aparece na página.
     * Preencha com o endereço completo, começando com https://
     */
    url: "",
  },
} as const;

export type IconeDestino = "comercio" | "saude" | "sobMedida" | "whatsapp" | "suporte" | "institucional";
export type IconePilar = (typeof centralDeAcesso.quemSomos.pilares)[number]["icone"];

export type Destino = {
  id: string;
  titulo: string;
  descricao: string;
  href: string;
  icone: IconeDestino;
  /** Etiqueta do card. */
  etiqueta: "Sistema" | "Sob medida" | "Atendimento";
  /** Texto curto do indicador de navegação. */
  acao: string;
  /** Nome do evento contado no Umami. */
  evento: string;
  /** Selo de teste grátis (só nos sistemas). */
  selo?: string;
};

/** Monta o link do WhatsApp com a mensagem inicial. */
export function linkWhatsapp(numero: string, mensagem: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

/** Só aceita endereço completo com https://, para nunca levar a uma página quebrada. */
export function enderecoValido(url: string) {
  try {
    return new URL(url.trim()).protocol === "https:";
  } catch {
    return false;
  }
}

/** Cards da página, na ordem em que aparecem. O suporte só entra quando tiver endereço. */
export function destinos(config = centralDeAcesso): Destino[] {
  const { sistemas, sobMedida, whatsapp, suporte, testeGratis } = config;
  const selo = testeGratis.selo.trim() || undefined;
  const lista: Destino[] = [
    {
      id: "commerce",
      ...sistemas.commerce,
      href: sistemas.commerce.url,
      icone: "comercio",
      etiqueta: "Sistema",
      acao: "Acessar sistema",
      evento: "central-commerce",
      selo,
    },
    {
      id: "vitta",
      ...sistemas.vitta,
      href: sistemas.vitta.url,
      icone: "saude",
      etiqueta: "Sistema",
      acao: "Acessar sistema",
      evento: "central-vitta",
      selo,
    },
    {
      id: "sob-medida",
      titulo: sobMedida.titulo,
      descricao: sobMedida.descricao,
      href: linkWhatsapp(whatsapp.numero, sobMedida.mensagem),
      icone: "sobMedida",
      etiqueta: "Sob medida",
      acao: "Solicitar projeto",
      evento: "central-sob-medida",
    },
    {
      id: "whatsapp",
      titulo: whatsapp.titulo,
      descricao: whatsapp.descricao,
      href: linkWhatsapp(whatsapp.numero, whatsapp.mensagem),
      icone: "whatsapp",
      etiqueta: "Atendimento",
      acao: "Iniciar conversa",
      evento: "central-whatsapp",
    },
  ];

  if (enderecoValido(suporte.url)) {
    lista.push({
      id: "suporte",
      titulo: suporte.titulo,
      descricao: suporte.descricao,
      href: suporte.url.trim(),
      icone: "suporte",
      etiqueta: "Atendimento",
      acao: "Abrir suporte",
      evento: "central-suporte",
    });
  }

  return lista;
}
