/**
 * Cliente de API do front-end. Contrato único entre UI e domínio.
 * Regra: valores monetários chegam em CENTAVOS (inteiros) e são formatados
 * apenas na última milha pelo helper `formatBrl`.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? '/api/v1';

interface TenantHeadersOptions {
  tenantSlug: string;
  requestId?: string;
}

function headersForTenant({ tenantSlug, requestId }: TenantHeadersOptions): Record<string, string> {
  return {
    'X-Tenant': tenantSlug, // resolução de tenant única e explícita (ADR-001)
    ...(requestId ? { 'X-Request-Id': requestId } : {}),
  };
}

/** Fetch com retry exponencial simples para quedas de conexão em campo. */
async function resilientFetch(input: string, init: RequestInit, retries = 2): Promise<Response> {
  try {
    const response = await fetch(input, init);
    if (response.status >= 500 && retries > 0) {
      await delay(Math.pow(2, 2 - retries) * 500);
      return resilientFetch(input, init, retries - 1);
    }
    return response;
  } catch (error) {
    if (retries > 0) {
      await delay(800);
      return resilientFetch(input, init, retries - 1);
    }
    throw error;
  }
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface StorefrontData {
  nome: string;
  cidade: string;
  bairros: { nome: string; cor: string }[];
  lojas: { id: string; nome: string; bairro: string; descricao?: string; lat: number; lng: number; categoria: string }[];
}

export async function getStorefront(tenantSlug: string): Promise<StorefrontData> {
  const url = `${API_BASE}/tenants/${encodeURIComponent(tenantSlug)}/storefront`;
  const res = await resilientFetch(url, { headers: headersForTenant({ tenantSlug }) });
  if (!res.ok) throw new Error(`storefront_${res.status}`);
  return res.json() as Promise<StorefrontData>;
}

/** Formatação exibida centralizada: nunca arredondar float de dinheiro no front. */
export function formatBrl(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Fila offline (ADR-002): quando `navigator.onLine === false`, comandos de
// pedido entram numa fila persistente (IndexedDB via idb-wrapper próprio) e
// são sincronizados automaticamente no evento 'online'. A UI deve exibir
// status honesto ao usuário ("Pedido guardado — enviamos assim que a rede voltar").
