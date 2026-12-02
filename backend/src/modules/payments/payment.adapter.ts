/**
 * Contrato de dominio para provedores de pagamento (ADR-003).
 * O modulo de pedidos conhece APENAS esta interface; QI Tech, Celcoin,
 * Efi, Stripe etc. sao detalhes plugaveis (adapters em pastas infra/).
 */
export interface PaymentProvider {
  /** Cria cobrança (Pix QR dinamico/cartao) e devolve charge publicavel. */
  createCharge(args: ChargeArgs): Promise<ChargeResult>;
  /** Confirma liquidação apos webhook OU consulta ativa (fallback polling). */
  confirm(chargeId: string): Promise<PaymentConfirmation>;
  /** Estorno total ou parcial, sempre auditado. */
  refund(chargeId: string, amountCents?: number): Promise<RefundResult>;
}

export interface ChargeArgs {
  orderId: string;
  tenantId: string;
  amountCents: number;
  currency: 'BRL';
  payerPhone?: string;     // facilita conciliacao e recuperacao de abandono
  expiresInSec: number;    // Pix expira (ex.: 30 min) - alinhado ao fluxo
  metadata: Record<string, string>;
}

export interface ChargeResult {
  chargeId: string;              // identificador unico do PSP
  qrCodePayload: string;         // copia-e-cola do QR dinâmico
  expiresAt: Date;
}

export interface PaymentConfirmation {
  chargeId: string;
  paidAt: Date;
  amountCents: number;           // valor efetivamente recebido
  feePspCents: number;           // tarifa retida na origem pelo PSP
}

export interface RefundResult {
  refundId: string;
  amountCents: number;
  status: 'pending' | 'confirmed';
}

/**
 * Calculo do split (reparticao financeira) executado no servidor.
 * Taxa da plataforma configuravel POR TENANT (default 8% - ex.).
 * Regra imutavel: lojista recebe liquido, nada passa "por fora".
 */
export function calculateSplit(input: {
  grossCents: number;
  pspFeePercentBps: number;
  platformTakeRateBps: number;
}) {
  const pspFeeCents = Math.round((input.grossCents * input.pspFeePercentBps) / 10_000);
  const netAfterPsp = input.grossCents - pspFeeCents;
  const platformShareCents = Math.round(
    (netAfterPsp * input.platformTakeRateBps) / 10_000,
  );
  const merchantShareCents = netAfterPsp - platformShareCents;

  return { pspFeeCents, platformShareCents, merchantShareCents };
}

// Exemplo de adaptador concreto (sandbox ilustrativo):
// export class PixPspAdapter implements PaymentProvider { ... }
// - Assinatura HMAC do webhook verificada ANTES de qualquer estado mudar.
// - Confirmacao idempotente: mesma charge confirmada duas vezes nao duplica efeito.
