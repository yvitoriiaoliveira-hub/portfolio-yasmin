/**
 * Sistemas da YV Tech já no ar, mostrados em destaque no topo de "Minhas Criações".
 * Cada um usa as cores e o logo da própria marca. Os endereços vêm da Central de Acesso.
 */
import { centralDeAcesso } from "./central";

export type Sistema = {
  id: "commerce" | "vitta";
  nome: string;
  /** Para quem é, em poucas palavras. */
  publico: string;
  /** Frase curta que aparece no card. */
  resumo: string;
  /** Texto da janela que abre ao clicar. */
  descricao: string;
  /** O que o sistema faz, em itens curtos. */
  recursos: string[];
  url: string;
  logo: { src: string; largura: number; altura: number };
  /** Selo de teste grátis (vazio esconde). */
  selo: string;
};

export const sistemas: Sistema[] = [
  {
    id: "commerce",
    nome: "YV Commerce",
    publico: "Lojas de roupas, calçados e acessórios",
    resumo: "Venda mais e perca menos tempo: PDV, estoque, etiquetas e financeiro da sua loja em um só lugar.",
    descricao:
      "Chega de caderno, planilha e estoque no chute. Com o YV Commerce você vende rápido no caixa, sabe exatamente o que tem em cada loja e acompanha o lucro em tempo real, de qualquer lugar. Tudo pensado para o dia a dia de quem vende moda.",
    recursos: [
      "PDV e caixa rápidos",
      "Estoque por filial e grade",
      "Etiquetas com código de barras",
      "Trocas e devoluções",
      "Crediário e financeiro",
      "Metas, promoções e relatórios",
    ],
    url: centralDeAcesso.sistemas.commerce.url,
    logo: { src: "/images/sistemas/yv-commerce-logo.png", largura: 1081, altura: 428 },
    selo: centralDeAcesso.testeGratis.selo,
  },
  {
    id: "vitta",
    nome: "YV Vitta",
    publico: "Clínicas, consultórios e profissionais da saúde",
    resumo: "Agenda cheia e rotina leve: o paciente marca sozinho e você cuida do que importa, o atendimento.",
    descricao:
      "Diga adeus ao vai e vem de mensagens para marcar horário. Com o YV Vitta seus pacientes agendam online a qualquer hora, recebem lembretes e faltam menos. Você acompanha agenda, equipe e faturamento em um só lugar, do computador ou do celular.",
    recursos: [
      "Agenda por profissional",
      "Agendamento online pelo paciente",
      "Cadastro de pacientes",
      "Lembretes e avisos",
      "Pagamentos e despesas",
      "Várias unidades e equipe",
    ],
    url: centralDeAcesso.sistemas.vitta.url,
    logo: { src: "/images/sistemas/yv-vitta-logo.png", largura: 640, altura: 252 },
    selo: centralDeAcesso.testeGratis.selo,
  },
];
