# Revisão P1 e P3 — motoboys, entregas e regras do motofrete em Bertioga (03/12/2026)

> Dados: `dados/p1-motoboys-maps-2026-12-03.csv` (14 negócios) e `dados/p3-entidades-regras-motofrete-2026-12-03.csv` (14 itens), ambos com coluna `revisao`. **Telefones dos 7 autônomos foram removidos do repositório.** Conferência: **consulta à Receita** (BrasilAPI) dos CNPJs citados + `scripts/checar_links.py`.

## Quem existe de verdade (P1)
O Maps, em 28 consultas (limite de ~5 por consulta, o próprio Gemini avisa), mostrou **14 negócios**; só **6 servem** a entregas locais de pequeno comércio.

| Candidato | Tipo | Evidência | Leitura |
|---|---|---|---|
| **BERTLOG Transportes e Motofrete** | Empresa | **Receita conferida:** CNPJ **ATIVO**, **microempresa** (não MEI), CNAE 5320-2/02 **entrega rápida**, município Bertioga | **Melhor candidato formal.** Endereços divergem; site a abrir à mão |
| **Riviera Master Express** | Autônomo c/ perfil | T1, 24 h, 53 avaliações, WhatsApp no perfil | **Melhor autônomo no T1** |
| **Motoboy em Bertioga (Motor's Seg)** | Autônomo c/ perfil | 75 avaliações, Centro, sem WhatsApp no perfil | Mais bem avaliado |
| Fernando Mineiro; Edjhones | Autônomos c/ perfil | 24 h, 19 e 9 avaliações | Base possivelmente residencial: abordar com cuidado |
| Expresso Log | Autônomo c/ perfil | 12 avaliações, 7h–22h | Pode ser carga, não entrega rápida |

**Fora de escopo:** J&T (rede de encomendas; ponto de coleta), Delivery Much (plataforma de comida), FT Cargo (contêineres), Pássaro Marron (ônibus), Fretes Bertioga (mudança), Bert Express, Bertioga Logística e "Motoboys em Bertioga SP" (fichas mínimas). O **nível A que o Gemini deu à J&T contradiz a própria observação** dele.
**T3 (Indaiá): nenhum encontrado.** Como o Maps sub-registra informais, o Indaiá precisa de indicação dos multiplicadores.

## Entidades e regras (P3)
- **Receita:** SINDIMOTO-Baixada e Sincomércio-BSVR estão **ATIVOS**; **ASEMBASA e AMBASA estão INAPTAS** (provavelmente inativas): o Gemini as listou sem checar. **Não contar com elas.**
- **Regra local:** **não existe** (que o Gemini tenha achado) formulário ou lei municipal de autorização de motofrete. Só dá para saber ligando para a **Secretaria de Segurança e Mobilidade**, (13) 3319-9201. O PL 019/2025 só cria o Dia do Motoboy (27/07).
- **Regras federais:** Lei 12.009/2009 e Resolução Contran 943/2022 (CNH A, curso, moto de aluguel, equipamentos, inspeção semestral); a MP 1.360/2026 consta como encerrada.
- **Formalizar o entregador:** curso especializado do Detran-SP (30 h EAD + prova), com programa **Motofretista Seguro** e crédito no Banco do Povo Paulista, segundo o Gemini (não verifiquei). **O Banco do Povo e o Sebrae Aqui estão no Poupatempo de Bertioga:** a ponte natural do projeto.
- **Plataformas:** a Uber lista Bertioga (Envios, Envios Moto, Envios+); a 99Entrega aceita itens de até 10 kg e 35×40×30 cm e, segundo reportagem regional, opera na Baixada; **cobertura por trecho só se confirma no app**.

## O que fazer
1. **Ligar** para: Secretaria de Segurança e Mobilidade (regra local), **Bertlog** (cotação), Sindimoto-Baixada (como achar motoboys regularizados). Use a ficha de `docs/business/logistica-entregas.md`.
2. **Visitar** o endereço da Riviera Master Express (T1) e do Motor's Seg (Av. Anchieta, 1250).
3. **Testar** Uber Envios Moto com uma entrega real no T1 (preço e tempo).
4. **Autônomos:** contato só com identificação e opção de sair; não guardar o telefone no repositório.
5. **Formalização como programa:** montar com Sebrae Aqui + Banco do Povo + curso do Detran um "caminho do entregador" (emprego formal para parte da rede).

## Limites
- 14 negócios é piso, não censo; o Maps subestima informais.
- Só 4 de 14 linhas têm link; confiança baixa para a maioria.
- CNPJs conferidos só os que o Gemini citou. O site do SEDERSP e o `cnpj.biz` não foram lidos pelo conferidor (a segunda fonte bloqueia robô).
