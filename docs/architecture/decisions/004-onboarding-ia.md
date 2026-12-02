# ADR-004 - Onboarding assistido por IA com curadoria humana

- Status: Aceito
- Data: 2026-12-02

## Contexto

Barreira nº 1 da digitalização em cidade pequena não é pagar ferramenta — é **tempo de cadastro**: fotografar/atualizar cardápio, descrever produtos, precificar online. Lojista médio não vai gastar horas preenchendo formulários. Ao mesmo tempo, erro de preço/descrição gera reclamação direta (vender item errado é prejuízo duplo: material + confiança).

## Decisão

Onboarding em duas etapas assistidas:
1. **Captura bruta:** foto do menu/quadro de preços/vitrine → provedor multimodal (visão LLM) extrai itens estruturados (nome, descrição curta, preço, categoria, alergênicos quando visível) dentro de esquema validado estritamente.
2. **Revisão humana obrigatória:** rascunho publicado só após aprovação expressa do lojista (fluxo de 2 minutos no painel). Preços exibidos ao consumidor vêm SEMPRE do valor revisado/aprovado, nunca direto do modelo.

Limites técnicos: extração por lote (custo controlado), cache por hash de imagem, retenção de imagem conforme LGPD com consentimento contratual do lojista, logs de auditoria de cada alteração.

## Consequências

- (+) Cadastro cai de horas para dezenas de minutos; maior adesão ao piloto.
- (+) Qualidade padronizada: fotos melhores, descrições consistentes, dados limpos desde o começo.
- (-) Custo por extração com picos — mitigado por cache, lotes e limites de uso mensal por tenant.
- (-) Responsabilidade editorial continua sendo do lojista (aprovou, publicou) — documentado no contrato de adesão à plataforma; nenhum preço pode ir ao ar sem revisão.
- (-) Provedor externo de IA é dependência estratégica: contratos de sigilo/processamento de dados (LGPD), fallback manual em caso de indisponibilidade.

## Referências

- Eric Evans / Vaughn Vernon — DDD e modelagem de agregados aplicados ao catálogo como domínio.
- Princípios de design centrado no humano (Don Norman, J.J. Garrett — usabilidade aplicada a fluxos operacionais de baixa familiaridade tecnológica).
