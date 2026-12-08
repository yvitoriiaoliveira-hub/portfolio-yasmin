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
    resumo: "Gestão completa da loja: PDV, estoque, etiquetas, crediário e financeiro em um só lugar.",
    descricao:
      "Sistema online para lojas que querem vender com mais controle. Funciona em várias filiais, com cada pessoa da equipe vendo só o que precisa, e mostra em tempo real como estão as vendas, o estoque e o caixa.",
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
    resumo: "Agenda online, pacientes e financeiro da clínica organizados em um só lugar.",
    descricao:
      "Sistema para clínicas e consultórios organizarem a rotina. O paciente marca o horário sozinho pela página da clínica, e a equipe acompanha agenda, atendimentos e pagamentos de qualquer lugar.",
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
