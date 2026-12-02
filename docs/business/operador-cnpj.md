# Operador — o que o cartão CNPJ permite (e o que pede cuidado)

> Extraído do comprovante de inscrição e de situação cadastral (emitido em 17/08/2026). Dados de contato foram omitidos de propósito. O PDF **não** foi incluído no repositório.

| Item | Valor | Leitura |
|---|---|---|
| Razão social / natureza | Ltda. (206-2) | Pode contratar, emitir NFS-e e firmar convênio |
| Porte | **ME** | Não é MEI: R$ 1 mi/ano não estoura o limite do MEI |
| Abertura / situação | 02/12/2019 · **ATIVA** | Aprox. 7 anos de CNPJ |
| CNAE principal | 62.09-1-00 suporte técnico e manutenção em TI | Aderente à plataforma |
| CNAEs secundários | 62.04-0-00 consultoria em TI · 63.11-9-00 tratamento de dados, hospedagem e serviços de aplicação | Cobrem o SaaS (assinatura/por pedido) e a hospedagem |
| Município | São Paulo (Jaguaré), não Bertioga | Ver abaixo |

## Pontos de atenção

1. **CNAE e cada receita.** O cadastro cobre software e hospedagem. Outras receitas do plano podem pedir CNAE próprio — **confirmar com o contador**: vender espaço/mídia patrocinada (camada 3), treinamento/mutirão (camada 4 do mutirão e capacitação) e intermediação/clube de benefícios com cashback (camada 5). Receber e repassar dinheiro de lojistas deve passar por **PSP/IP regulado com split** (como já está no desenho), nunca pela conta da empresa.
2. **CPSI (LC 182/2021).** Pelos dados do cartão, a empresa tem cerca de 7 anos de CNPJ; o critério de "até 10 anos" **não foi verificado na lei** (ver `docs/legal/memorando-estruturacao-cpsi.md`); se valer, a janela iria até ~dez/2029. Receita bruta deve ficar dentro do teto de startup (a confirmar, R$ 16 mi). Não é um problema hoje, mas é **prazo**: o contrato público não pode ficar para depois de 2029.
3. **Sede em São Paulo.** Para a prefeitura e para o lojista de Bertioga, ter presença local pesa. Avaliar endereço/filial ou parceria formal (Sebrae Aqui, associação comercial). Também confirmar com o contador **onde recolher ISS** quando o serviço é prestado a clientes de Bertioga.
4. **Comprovante vencido para cadastros.** Plataformas pedem documento recente: emitir novo cartão CNPJ antes dos mutirões. O endereço digitado deve ser idêntico ao da Receita (regra do Temu).
5. **NFS-e nacional.** Como prestador de serviço (ME/Simples), emitir nota de cada assinatura/taxa; checar enquadramento (Anexo III ou V pelo fator R) com o contador.
6. **LGPD.** A empresa será operadora/controladora dos dados do painel e da vitrine: política de privacidade e contrato com lojistas antes do piloto (`docs/security-lgpd.md`).
