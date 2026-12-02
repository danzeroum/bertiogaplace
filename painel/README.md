# Painel de Canais — Projeto Maré

Ferramenta simples para o lojista acompanhar **em que pé está cada canal** (redes sociais, marketplaces, apps de entrega, vitrine Maré) e para o **operador** ver todas as lojas num quadro só.

- Sem instalação, sem cadastro, sem servidor: abra `index.html` (ou publique a pasta no GitHub Pages).
- Funciona offline e no celular (PWA). Os dados ficam **no aparelho**.
- Não guarda CNPJ, senhas nem documentos — só status, anotações e números do mês.

## Três telas: Simples, Completo, Operador

- **Simples** (abre por padrão): para quem tem pouca prática com celular. Um passo por vez, botões grandes, 🔊 Ouvir, 🆘 Pedir ajuda. Escada de 5 degraus (WhatsApp → mapa → Pix com QR → MEI → vender mais). Ver `docs/product/comunicacao-simples.md`.
- **Completo**: canais, números, simulador, envio.
- **Operador**: quadro de todas as lojas.

## Como ensinar (tela Completo) (10 minutos, com o botão "Carregar loja de exemplo" na aba Aprenda)

1. **Início** — nome, o que vende, se grava vídeo. O painel recomenda canais *por perfil* (produto, comida ou serviço).
2. **Canais** — cada cartão tem status (Não iniciado → Documentos → Enviado → Em análise → Aprovado → 1ª venda → Vendendo; ou Travado), checklist do cadastro, taxas, link oficial, próxima ação e data.
3. **Números** — pedidos e faturamento por canal, uma vez por mês.
4. **Simulador** — mesmas fórmulas da planilha `docs/pesquisa/comparativo_marketplaces_bertioga.xlsx`, com comissão, taxa fixa e frete editáveis por canal.
5. **Enviar** — gera um código (ou arquivo `.mare`) para mandar ao operador por WhatsApp.

## Visão do operador

Alterne para **Operador**: cole os códigos recebidos (pode colar a mensagem inteira do WhatsApp) ou importe arquivos.
- **Quadro**: matriz lojas × canais, colorida por status.
- **Precisam de ajuda**: canais travados, parados há mais de 14 dias ou com ação atrasada.
- **Indicadores**: lojas ativas, faturamento, empregos, MEIs formalizados, funil por canal. Recompra/avaliação e pontos de coleta aparecem como "a coletar" (ainda sem campo de entrada).
- **Lojas → Cadastrar**: modo mutirão, para preencher no lugar do lojista.
- **CSV** e **backup** do quadro. Regra de merge: vence o pacote com `updatedAt` mais recente.

## O que isto é (e não é)

- É um **acompanhamento assistido**: o status é informado por quem usa. **Não** lê as contas das plataformas — TikTok Shop, Temu, SHEIN etc. exigem credenciais/aprovação de API que cada seller teria de conceder.
- Conexão automática com o lojista: hoje por código/arquivo. O pacote é JSON versionado (`app: "mare-painel"`, `v: 1`), pensado para virar um `POST /tenants/:slug/painel-sync` no backend NestJS (`backend/`) quando houver servidor. Aí o operador passa a receber sozinho.
- Dados que vêm de fora são tratados como não confiáveis (campos conhecidos, tamanhos limitados, HTML escapado, CSV protegido contra fórmulas).

## LGPD

Dados pessoais mínimos (nome da loja/responsável). O envio é voluntário e explícito. O operador deve informar a finalidade e permitir apagar os dados da loja sob pedido (botão Remover). Ver `docs/security-lgpd.md`.

## Catálogo

`catalog.js` concentra canais, taxas, passos e a regra de recomendação. Atualize aqui quando as plataformas mudarem (revisão trimestral).
