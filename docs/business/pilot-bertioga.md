# Plano do piloto — Bertioga bairro a bairro

> Premissa estratégica: primeiro prove o ciclo econômico em **um bairro âncora**; depois replique. Toda expansão segue o playbook "aldeia-piloto → região" inspirado no caso chinês.

## Bairros candidatos e lógica de escolha

| Bairro/Zona | Perfil | Prós | Contras |
|---|---|---|---|
| **Centrinho (Centro)** | Comércio denso, moradores + turista de passagem | Maior densidade de lojas; base de clientes recorrente; proximidade logística curta | Ticket médio menor; concorrência informal já consolidada |
| **Enseada** | Turismo familiar, quiosques e restaurantes | Alto volume de temporada; cenário visual forte p/ mídia | Sazonalidade extrema fora do verão |
| **Boracéia** | Veraneio residencial | Pousadas + segunda residência; potencial locação de temporada | Dispersão urbana maior |
| **Guaratuba** | Gastronomia local tradicional | Fiel de moradores; identidade cultural | Menos tráfego turístico espontâneo |
| **Riviera de São Lourenço** | Alto padrão, condomínio fechado | Ticket alto; demanda previsível de serviços | Acesso condominial exige relacionamento interno; menos MEIs |

**Recomendação:** começar pelo **Centrinho** (densidade e recorrência compensam erros de aprendizado) com campanha âncora simultânea de praia em **Enseada** (volume), usando o mesmo catálogo integrado. Metas-exemplo abaixo são hipóteses calibráveis após o primeiro mês.

## Cronograma macro (primeiros 6 meses)

```mermaid
gantt
  dateFormat YYYY-MM-DD
  axisFormat %b
  section Fundação
    Setup infra + tenants :done, d1, 2026-12-01, 14d
    Politica de privacidade e contratos-padrao :d2, after d1, 14d
  section Adesao
    Convite aos 30 primeiros lojistas :d3, after d2, 21d
    Onboarding assistido (IA + revisao) :d4, after d3, 21d
  section Operacao
    Vitrine no ar + QR codes fisicos :d5, after d4, 7d
    Pedidos piloto reais (taxa promocional) :d6, after d5, 60d
  section Avaliacao
    Retrospectiva + ajuste de metas :d7, after d6, 14d
    Decisao de expansao Enseada/Boraceia :d8, after d7, 7d
```

## Metas-exemplo (hipóteses a validar, não promessas)

| Métrica | Mês 1–2 | Mês 3–6 |
|---|---|---|
| Lojas ativas na vitrine | 15–30 | 40–60 |
| Pedidos/mês por loja ativa | ≥3 | ≥10 |
| % pedidos com pagamento via plataforma | ≥70% | ≥85% |
| Taxa de retenção mensal das lojas | ≥80% | ≥90% |
| Tempo médio do pedido (clique→entrega) | ≤45 min | ≤30 min |
| Receita média mensal por loja via plataforma | meta definida junto ao lojista (rampa de crescimento conjunta) | idem |

*Obs.: valores de receita por loja dependem do mix de turismo/alimentação/hospedagem; definir caso a caso com cada estabelecimento na semana de adesão.*

## Checklist operacional do dia 1 (resumo)

- [ ] Tenant configurado (`bertioga-centrinho`) com taxa de zona e horários de atendimento
- [ ] 15+ lojas fotografadas e aprovadas no painel (onboarding IA + curadoria)
- [ ] QR codes físicos nas lojas (download impresso automático no painel)
- [ ] Rede de entregadores cadastrada com contrato de uso (zona centrinho ↔ praias próximas)
- [ ] Conta PSP homologada com split ativo e repasses diários programados
- [ ] Templates WhatsApp aprovados (confirmação, saída para entrega, rastreamento)
- [ ] Painel do operador treinado na associação comercial; suporte via WhatsApp real humano 🙂

## Mapa de stakeholders

| Ator | Papel | Interesse |
|---|---|---|
| Comerciantes locais | Cliente final do produto | Mais venda, menos trabalho manual |
| Prefeitura / Secretaria de Desenvolvimento | Apoiador institucional (política pública) | Formalização econômica, imagem de cidade digital |
| **CDL Bertioga** (Av. Anchieta, 1.189) e Sincomércio (subsede) | Canal de adesão e confiança. *Associação comercial própria não foi encontrada em fonte oficial (M5, dez/2026).* | Fortalecimento da rede associativa |
| **Sebrae Aqui** (Poupatempo, Av. 19 de Maio, 694/696) | Formalização de MEI **gratuita** no balcão e capacitação | Educação empreendedora (degrau 4 da escada) |
| **Secretaria de Turismo e Cultura / Receptivo (CAT)** | Vitrine para visitantes e eventos | Consumo local e permanência do turista |
| Sebrae | Capacitação complementar | Educação empreendedora |
| Entregadores autônomos | Rede logística | Ganhos estáveis com fluxo previsível |
| Moradores/turistas | Usuários finais | Conveniência, preço transparente, confiança |

## Registro de riscos do piloto

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| Baixa adesão de lojas por desconfiança | Média | Alto | Piloto com 2-3 âncoras conhecidas; demonstração presencial (protótipo HTML); contrato sem fidelidade longa |
| Conectividade instável na alta temporada | Alta | Médio | PWA offline-first (ADR-002); fila local sincroniza na reconexão |
| Custo de mensageria acima do previsto | Média | Médio | Categorias utility prioritárias; marketing somente opt-in; revisar plano trimestral |
| Concorrência de app gigante entrar na categoria | Baixa-Média | Médio | Vantagem local: vitrine de bairro, relação pessoal, tempo de reação rápido |
| Desalinhamento com poder público municipal | Média | Médio | Governança tripartite documentada desde o início; zero dependência de verba pública para sobreviver |
