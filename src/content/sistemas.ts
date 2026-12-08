/**
 * Sistemas da YV Tech já no ar: cards em "Minhas Criações" e uma página para cada um (/sistemas/[slug]).
 * Cada um usa as cores e o logo da própria marca. Os endereços e o teste grátis vêm da Central de Acesso.
 */
import {
  Banknote,
  BarChart3,
  BellRing,
  Boxes,
  Building2,
  CalendarCheck,
  CalendarDays,
  CreditCard,
  Globe,
  RefreshCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Tags,
  Truck,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { centralDeAcesso } from "./central";

export type Funcionalidade = { icone: LucideIcon; titulo: string; texto: string };

export type Sistema = {
  id: "commerce" | "vitta";
  slug: string;
  nome: string;
  /** Para quem é, em poucas palavras. */
  publico: string;
  /** Frase curta do card. */
  resumo: string;
  /** Título grande da página do sistema. */
  chamada: string;
  /** Texto de abertura da página. */
  descricao: string;
  /** Selos curtos logo abaixo da abertura. */
  destaques: string[];
  funcionalidades: Funcionalidade[];
  url: string;
  logo: { src: string; largura: number; altura: number };
  /** Selo de teste grátis (vazio esconde). */
  selo: string;
};

const { testeGratis } = centralDeAcesso;

export const sistemas: Sistema[] = [
  {
    id: "commerce",
    slug: "yv-commerce",
    nome: "YV Commerce",
    publico: "Lojas de roupas, calçados e acessórios",
    resumo: "Venda mais e perca menos tempo: PDV, estoque, etiquetas e financeiro da sua loja em um só lugar.",
    chamada: "Sua loja organizada, do caixa ao estoque.",
    descricao:
      "Chega de caderno, planilha e estoque no chute. Com o YV Commerce você vende rápido no caixa, sabe exatamente o que tem em cada loja e acompanha as vendas e o financeiro de qualquer lugar. Tudo pensado para o dia a dia de quem vende moda.",
    destaques: ["100% online", "Uma ou várias lojas", "Cada pessoa vê só a parte dela"],
    funcionalidades: [
      {
        icone: ShoppingCart,
        titulo: "PDV rápido",
        texto:
          "Venda pelo código de barras em segundos, com pagamento dividido em várias formas, troco automático, desconto com aprovação e preço de atacado por quantidade.",
      },
      {
        icone: Banknote,
        titulo: "Caixa sem furos",
        texto: "Abertura e fechamento de caixa por operador, com sangrias, suprimentos e conferência do que entrou em cada forma de pagamento.",
      },
      {
        icone: Boxes,
        titulo: "Estoque por loja e por grade",
        texto:
          "Produtos com tamanho e cor, estoque separado por filial, alerta de estoque baixo e importação da sua planilha em Excel ou CSV.",
      },
      {
        icone: Tags,
        titulo: "Etiquetas com código de barras",
        texto: "Gere e imprima as etiquetas dos produtos direto do sistema, com código de barras pronto para ler no caixa.",
      },
      {
        icone: Truck,
        titulo: "Compras e transferências",
        texto: "Pedidos aos fornecedores, recebimento parcial ou total, custo médio calculado sozinho e envio de mercadoria entre as lojas.",
      },
      {
        icone: RefreshCcw,
        titulo: "Trocas e devoluções",
        texto: "Troca, devolução e vale-troca em poucos cliques, com o estoque e o financeiro acertados na hora.",
      },
      {
        icone: CreditCard,
        titulo: "Crediário e financeiro",
        texto:
          "Venda a prazo para suas clientes, contas a pagar e a receber, despesas, contas bancárias e fluxo de caixa sempre atualizado.",
      },
      {
        icone: BarChart3,
        titulo: "Metas, promoções e relatórios",
        texto: "Painel com os números do dia, metas da equipe, promoções programadas e relatórios para baixar em PDF ou Excel.",
      },
      {
        icone: ShieldCheck,
        titulo: "Equipe com permissões",
        texto: "Gerente, vendedora e caixa entram com a própria senha e veem só o que precisam. Tudo fica registrado.",
      },
    ],
    url: centralDeAcesso.sistemas.commerce.url,
    logo: { src: "/images/sistemas/yv-commerce-logo.png", largura: 1081, altura: 428 },
    selo: testeGratis.selo,
  },
  {
    id: "vitta",
    slug: "yv-vitta",
    nome: "YV Vitta",
    publico: "Clínicas, consultórios e profissionais da saúde",
    resumo: "Agenda cheia e rotina leve: o paciente marca sozinho e você cuida do que importa, o atendimento.",
    chamada: "Agenda cheia, rotina leve.",
    descricao:
      "Diga adeus ao vai e vem de mensagens para marcar horário. Com o YV Vitta seus pacientes agendam online a qualquer hora, recebem lembretes e faltam menos. Você acompanha agenda, equipe e faturamento em um só lugar, do computador ou do celular.",
    destaques: ["Computador, tablet e celular", "E-mail e WhatsApp da clínica", "Cada clínica separada das outras"],
    funcionalidades: [
      {
        icone: Globe,
        titulo: "Página de agendamento da clínica",
        texto:
          "Sua clínica ganha uma página com os serviços, os preços e os horários livres. O paciente escolhe e agenda sozinho, 24 horas por dia.",
      },
      {
        icone: CalendarDays,
        titulo: "Agenda única, sem horário duplicado",
        texto: "Uma agenda só para a clínica, por profissional e por unidade, com bloqueio de horários e aviso quando não há vaga.",
      },
      {
        icone: BellRing,
        titulo: "Lembretes automáticos",
        texto: "Mensagem de agendamento recebido e lembrete na véspera, enviados sozinhos pelo e-mail e pelo WhatsApp da clínica.",
      },
      {
        icone: UserRound,
        titulo: "Ficha completa do paciente",
        texto: "Contatos, histórico de atendimentos, valores pagos e avaliações de cada paciente reunidos em um só lugar.",
      },
      {
        icone: Banknote,
        titulo: "Carteira e financeiro",
        texto: "Veja o que entrou, o que falta receber, os sinais pagos por Pix e as despesas da clínica, mês a mês.",
      },
      {
        icone: CalendarCheck,
        titulo: "Área do paciente",
        texto: "O paciente entra com a própria conta e acompanha os agendamentos dele, sem precisar ligar para a recepção.",
      },
      {
        icone: Star,
        titulo: "Avaliações",
        texto: "Depois do atendimento, o paciente avalia a experiência e você acompanha a satisfação da clínica.",
      },
      {
        icone: Building2,
        titulo: "Várias unidades",
        texto: "Atende em mais de um endereço? Organize agendas, serviços e equipe de cada unidade no mesmo sistema.",
      },
      {
        icone: ShieldCheck,
        titulo: "Equipe com acessos separados",
        texto: "Recepção, profissionais e gestão entram com a própria senha e veem só a parte deles, inclusive no financeiro.",
      },
    ],
    url: centralDeAcesso.sistemas.vitta.url,
    logo: { src: "/images/sistemas/yv-vitta-logo.png", largura: 640, altura: 252 },
    selo: testeGratis.selo,
  },
];

export function getSistema(slug: string) {
  return sistemas.find((sistema) => sistema.slug === slug);
}
