# Registro de decisões de arquitetura (ADRs)

Formato adaptado do processo criado por **Michael Nygard** e popularizado pelo ThoughtWorks. Cada decisão importante ganha um documento curto com **contexto, decisão e consequências**, mantido perto do código que ela afeta.

| # | Título | Status |
|---|---|---|
| ADR-001 | Plataforma única multi-tenant em vez de instância por cidade | Aceito |
| ADR-002 | Frontend PWA offline-first em vez de app nativo | Aceito |
| ADR-003 | Checkout híbrido WhatsApp + site próprio, Pix com split na origem | Aceito |
| ADR-004 | Onboarding assistido por IA com curadoria humana obrigatória | Aceito |
| ADR-005 | Deploy pragmático: container único em VPS + Caddy no início | Aceito |

## Processo

1. Abrir `NNN-titulo.md` seguindo o template dos arquivos existentes.
2. Discutir trade-offs (mínimo: custo, operação, escalabilidade, risco de segurança/LGPD).
3. Registrar **Referências** — livro, artigo ou pessoa-chave que sustenta a decisão.
4. Se a decisão mudar depois, não apague: crie novo ADR marcado como *substitui ADR-XXX*. Histórico é ativo.

Template mínimo:

```markdown
# ADR-NNN - Título

- Status: Proposto | Aceito | Descontinuado
- Data: AAAA-MM-DD

## Contexto
Força que motiva a decisão (problema, restrição de negócio ou técnica).

## Decisão
Escolha feita (uma frase inequívoca).

## Consequências
Boas, ruins e neutras. O que fica mais fácil, o que fica mais caro.

## Referências
- Pessoa/livro/site que embasa.
```
