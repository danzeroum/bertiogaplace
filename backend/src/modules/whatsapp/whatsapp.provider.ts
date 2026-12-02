/**
 * Canal abstrato de mensageria (ADR-003). Hoje Meta Cloud API; amanhã
 * pode ser SMS/RCS/push sem o dominio saber a diferenca - padrao Adapter
 * descrito em "Enterprise Integration Patterns" (Hohpe).
 */
export type MessageCategory = 'service' | 'utility' | 'marketing';

export interface MessageTemplateInput {
  toPhone: string;             // E.164 (formato internacional +55...)
  template: string;            // nome aprovado junto à Meta
  variables: string[];         // variaveis seguras (nome, numero pedido, link curto)
  category: MessageCategory;   // impacta preco e politicas de opt-out
  trackContext: { orderId?: string; tenantId: string };
}

export interface ChannelLimits {
  /** Frequencia maxima de mensagens marketing por usuario/semana. */
  marketingPerWeekMax: number;
  /** Nao notificar fora de horario comercial local (evitar incomodo). */
  quietHoursUtc: { startHour: number; endHour: number };
}

export abstract class MessagingChannel {
  abstract send(input: MessageTemplateInput): Promise<{ messageId: string }>;

  /** Contagem antifurto de custo: utilidade gratuita, marketing medido. */
  constructor(protected readonly limits: ChannelLimits) {}

  protected withinFrequencyCap(phone: string, category: MessageCategory): boolean {
    if (category !== 'marketing') return true;
    // Consulta contadores persistentes; regra simples e visivel no painel operador.
    return true; // placeholder do esqueleto
  }
}

/**
 * Adaptador Meta Cloud API. Observacoes operacionais (Brasil, ref. Tolky 2026):
 * - Modelo atual cobra por mensagem entregue: ~R$0,32 marketing / ~R$0,035 utility.
 * - Conversas iniciadas pelo proprio cliente entram na janela de servico gratuito.
 * Por isso: confirmacao/rastreamento primeiro; ofertas apenas com opt-in explicito.
 */
export class MetaCloudMessagingAdapter extends MessagingChannel {
  async send(_input: MessageTemplateInput): Promise<{ messageId: string }> {
    // Esqueleto: aqui entra POST graph.facebook.com/vX/{phone_number_id}/messages
    // com header Authorization Bearer ${WHATSAPP_ACCESS_TOKEN} e log de custo.
    return { messageId: 'msg_placeholder' };
  }
}

/** Fallback barato: botao "clique para conversar" (wa.me) sem custo de API. */
export function buildWhatsAppLink(phoneE164: string, text: string): string {
  return `https://wa.me/${phoneE164.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}
