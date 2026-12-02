import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Extrai o tenant resolvido pela camada HTTP (middleware/subdominio).
 * Em produção o tenant vem do dominio + header assinado; nunca do body.
 */
export const CurrentTenant = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<any>();
    return request.tenant as { id: string; slug: string };
  },
);

/**
 * Estratégia de isolamento por Row-Level Security (ADR-001):
 * antes de qualquer consulta, a sessão Postgres recebe o tenant atual:
 *
 *   await prisma.$executeRaw`SET LOCAL app.current_tenant = ${tenantId}`;
 *
 * Assim, mesmo um bug de código não vaza dados entre cidades/lojas.
 * Testes automatizados cruzando tenants são obrigatórios no CI.
 */
export const TENANT_GUARD_EXPLANATION = `
Policy template (Postgres):
  ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
  CREATE POLICY orders_tenant_isolation ON orders
    USING (tenant_id = current_setting('app.current_tenant')::uuid);
`;
