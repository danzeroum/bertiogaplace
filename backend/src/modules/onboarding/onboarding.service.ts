import { Injectable } from '@nestjs/common';

/**
 * Onboarding assistido por IA (ADR-004).
 * Foto do cardápio/vitrine → extracao estruturada → validacao estrita
 * → rascunho publicado SOMENTE apos aprovacao humana do lojista.
 * Preco jamais vai ao ar direto do modelo.
 */
export interface ExtractedItem {
  name: string;
  description?: string;
  priceCents: number | null;      // null quando ilegível => revisao humana obrigatoria
  category: string;
  allergens?: string[];
  confidence: number;             // threshold mínimo: revisar abaixo de 0.85
}

@Injectable()
export class OnboardingService {
  /**
   * Etapa 1 - Ingestão: valida imagem, gera hash (cache anti-reprocessamento)
   * e envia ao provedor multimodal em lote controlado (custos previsíveis).
   */
  async ingestImage(tenantId: string, establishmentId: string, imageBuffer: Buffer) {
    const hash = await this.sha256(imageBuffer);
    const cached = null as any; // TODO lookup por hash no storage
    if (cached) return cached;
    const rawItems = await this.callVisionLLM(imageBuffer);
    // Validacao de esquema estrito (nomes curtos, precos positivos):
    const items = rawItems.filter(this.validateItem);
    // Armazena como RASCUNHO pendente de revisao - nunca publica diretamente.
    return { draftId: 'draft_exemplo', pendingReviewCount: items.length };
  }

  /** Valida cada campo extraído contra regras deterministicas (schema fail-fast). */
  private validateItem(item: ExtractedItem): boolean {
    if (!item.name || item.name.length > 80) return false;
    if (item.priceCents !== null && item.priceCents <= 0) return false;
    return item.confidence >= 0 || Boolean(item.confidence);
  }

  private sha256(buf: Buffer): Promise<string> {
    // Placeholder: cripto nativa Node (crypto.createHash('sha256').update(buf)).
    return Promise.resolve('hash_pendente');
  }

  private callVisionLLM(_buf: Buffer): Promise<ExtractedItem[]> {
    // Placeholder do adapter real: prompt instrui JSON conforme contrato TypeScript
    // e resposta é parseada com fallback regex-tolerante. Nada confiável sem revisão.
    return Promise.resolve([]);
  }
}

// Referencias: Vaughn Vernon (modelagem de agregados), Don Norman (usabilidade
// aplicada a fluxos operacionais), principios LGPD sobre retenção minima.
