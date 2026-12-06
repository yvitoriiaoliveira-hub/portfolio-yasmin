/**
 * YV Tech — Central de Acesso (página /links, usada na bio do Instagram).
 * Todos os links, o telefone e as mensagens da página ficam só aqui.
 */

export const centralDeAcesso = {
  marca: "YV Tech",
  frase: "Tecnologia que simplifica. Soluções que evoluem.",
  chamada: "Encontre sua solução.",
  textoComplementar: "Conheça nossos sistemas e encontre o canal ideal para falar com nossa equipe.",

  seo: {
    titulo: "YV Tech | Nossas soluções e atendimento",
    descricao:
      "YV Tech: YV Commerce, gestão inteligente para o seu comércio, e YV Vitta, gestão inteligente para clínicas e profissionais. Fale com a nossa equipe pelo WhatsApp.",
  },

  instagram: {
    usuario: "@useyvtech",
    url: "https://www.instagram.com/useyvtech/",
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

export type IconeDestino = "comercio" | "saude" | "whatsapp" | "suporte";

export type Destino = {
  id: string;
  titulo: string;
  descricao: string;
  href: string;
  icone: IconeDestino;
  /** Produtos ganham destaque visual. */
  destaque: boolean;
  /** Texto curto do indicador de navegação. */
  acao: string;
  /** Nome do evento contado no Umami. */
  evento: string;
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
  const { sistemas, whatsapp, suporte } = config;
  const lista: Destino[] = [
    {
      id: "commerce",
      ...sistemas.commerce,
      href: sistemas.commerce.url,
      icone: "comercio",
      destaque: true,
      acao: "Acessar sistema",
      evento: "links-commerce",
    },
    {
      id: "vitta",
      ...sistemas.vitta,
      href: sistemas.vitta.url,
      icone: "saude",
      destaque: true,
      acao: "Acessar sistema",
      evento: "links-vitta",
    },
    {
      id: "whatsapp",
      titulo: whatsapp.titulo,
      descricao: whatsapp.descricao,
      href: linkWhatsapp(whatsapp.numero, whatsapp.mensagem),
      icone: "whatsapp",
      destaque: false,
      acao: "Iniciar conversa",
      evento: "links-whatsapp",
    },
  ];

  if (enderecoValido(suporte.url)) {
    lista.push({
      id: "suporte",
      titulo: suporte.titulo,
      descricao: suporte.descricao,
      href: suporte.url.trim(),
      icone: "suporte",
      destaque: false,
      acao: "Abrir suporte",
      evento: "links-suporte",
    });
  }

  return lista;
}
