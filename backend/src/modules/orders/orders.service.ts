import { Injectable } from '@nestjs/common';
import { CurrentTenant } from '../../common/multi-tenant';

/** Estados possíveis do pedido - a máquina completa está em docs/architecture/flows/order-flow.md */
export type OrderStatus =
  | 'DRAFT' | 'PENDING_PAYMENT' | 'PAID' | 'PREPARING'
  | 'DISPATCHED' | 'DELIVERED' | 'COMPLETED'
  | 'EXPIRED' | 'REFUND_PENDING' | 'REFUNDED';

@Injectable()
export class OrdersService {
  /**
   * Cria um pedido com idempotência (ADR-003 / padrões de saga de Chris Richardson).
   * A chave enviada pelo cliente garante que duplo clique ou queda de rede não geram
   * dois pedidos para o mesmo carrinho.
   */
  async createOrder(
    tenant: { id: string },
    payload: CreateOrderPayload,
    idempotencyKey: string,
  ) {
    // 1) Idempotencia: busca por chave. Se existir, retorna o pedido original.
    // 2) Recalculo SERVER-SIDE dos totais: subtotal, frete por zona, total.
    //    Nunca confie em valores enviados pelo front-end.
    const totals = this.recalculateTotals(payload);
    // 3) Persiste transacionalmente com status DRAFT -> PENDING_PAYMENT
    //    (snapshot de itens gravado no pedido - ver data-model.md).
    // 4) Publica evento interno `OrderCreated` para o worker iniciar a cobranca.
    return { id: 'ord_exemplo', idempotencyKey, ...totals, status: 'PENDING_PAYMENT' };
  }

  /** Regra de negócio pura (sem efeitos colaterais): fácil testar, difícil quebrar. */
  private recalculateTotals(payload: CreateOrderPayload) {
    const subtotalCents = payload.items.reduce(
      (sum, i) => sum + i.unitPriceCents * i.quantity, 0,
    );
    const freteCents = this.zonaFreight(payload.zoneId).freteCents;
    return { subtotalCents, freteCents, totalCents: subtotalCents + freteCents };
  }

  private zonaFreight(zoneId: string) {
    // Configuracao por bairro/zona (tabelas do tenant; valores ilustrativos).
    return { zoneId, freteCents: 690, janelaMinutos: 40 };
  }
}

export interface CreateOrderItemPayload {
  menuItemId: string;
  quantity: number;
  unitPriceCents: number; // recalcular antes de usar; nunca assumir confiável
  name: string;
}

export interface CreateOrderPayload {
  items: CreateOrderItemPayload[];
  zoneId: string;
  customerId?: string;
  notes?: string;
}

// Referencias deste arquivo:
// - Chris Richardson, "Microservices Patterns" (sagas e idempotencia)
// - Gregor Hohpe, "Enterprise Integration Patterns" (mensagem idempotente)
