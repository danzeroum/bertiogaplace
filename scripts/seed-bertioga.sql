-- ──────────────────────────────────────────────────────────────
-- Semente de demonstração — PROJETO MARÉ / Bairro âncora: Centrinho
-- TODOS os dados abaixo são FICTÍCIOS, criados para testes de piloto.
-- Coordenadas são aproximadas apenas para efeito visual no mapa.
-- Executar com: psql "$DATABASE_URL" -f scripts/seed-bertioga.sql
-- ──────────────────────────────────────────────────────────────

BEGIN;

-- Tenant de desenvolvimento (repetível: limpa se rodar de novo)
DELETE FROM tenants WHERE slug = 'bertioga-centrinho';

INSERT INTO tenants (id, slug, nome, config, "createdAt")
VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'bertioga-centrinho',
  'Bertioga — Centrinho',
  '{"taxaPlataformaBps": 800, "moeda": "BRL", "zonaPadrao": "centrinho"}',
  now()
);

-- Zonas de entrega
INSERT INTO delivery_zones (id, "tenantId", name, "maxRadiusM", "feeCents", active) VALUES
  ('z1', 'a0000000-0000-0000-0000-000000000001', 'centrinho',     1500, 490, true),
  ('z2', 'a0000000-0000-0000-0000-000000000001', 'enseada-praia', 3000, 890, true),
  ('z3', 'a0000000-0000-0000-0000-000000000001', 'boraceia',      3500, 990, true),
  ('z4', 'a0000000-0000-0000-0000-000000000001', 'guaratuba',     2500, 790, true);

-- Lojas fictícias (nomes inventados para o piloto)
INSERT INTO establishments (id, "tenantId", name, categoria, bairro, latitude, longitude, ativo, "whatsappPhone", descricao) VALUES
  ('e1', 'a0000000-0000-0000-0000-000000000001', 'Quiosque da Tainá',   'quiosque',   'Enseada',  -23.8561, -46.1279, true, '+5513900000001', 'Água de coco, pastel e vista para o mar.'),
  ('e2', 'a0000000-0000-0000-0000-000000000001', 'Padaria Pão de Maré', 'padaria',    'Centrinho','-23.8547, -46.1365, true, '+5513900000002', 'Pão na chapa e pão de queijo o dia todo.'),
  ('e3', 'a0000000-0000-0000-0000-000000000001', 'Café Sarau',          'cafe',       'Centrinho','-23.8553, -46.1352, true, '+5513900000003', 'Cafés especiais da região em ambiente musical.'),
  ('e4', 'a0000000-0000-0000-0000-000000000001', 'Restaurante Maré Cheia','restaurante','Guaratuba','-23.8740, -46.1600, true, '+5513900000004', 'Peixes frescos e moquecas tradicionais.'),
  ('e5', 'a0000000-0000-0000-0000-000000000001', 'Açaí da Mata',        'lanchonete', 'Boracéia', '-23.8430, -46.1020, true, '+5513900000005', 'Açaí artesanal e smoothies naturais.');

-- Itens de catálogo (preços SEMPRE em centavos)
INSERT INTO menu_items (id, "tenantId", "establishmentId", name, description, "priceCents", currency, tags, meta, ativo) VALUES
  ('m1', 'a0000000-0000-0000-0000-000000000001', 'e1', 'Água de coco',           'Natural, direto da praia',   800,  'BRL', '{}',         '{"origem":"local"}', true),
  ('m2', 'a0000000-0000-0000-0000-000000000001', 'e1', 'Pastel de camarão',      'Massa fina, recheio generoso', 1200, 'BRL', '{camarão}',   '{"alergenicos":["crustáceos"]}', true),
  ('m3', 'a0000000-0000-0000-0000-000000000001', 'e2', 'Pão na chapa',            'Clássico de padaria',        900,  'BRL', '{}',         '{}', true),
  ('m4', 'a0000000-0000-0000-0000-000000000001', 'e2', 'Pão de queijo',           'Assado na hora',             700,  'BRL', '{}',         '{}', true),
  ('m5', 'a0000000-0000-0000-0000-000000000001', 'e3', 'Café coado na hora',    'Grãos da Riviera',           1500, 'BRL', '{}',         '{}', true),
  ('m6', 'a0000000-0000-0000-0000-000000000001', 'e3', 'Bolacha caseira',         'Receita da dona Cida',       600,  'BRL', '{}',         '{}', true),
  ('m7', 'a0000000-0000-0000-0000-000000000001', 'e4', 'Moqueca de peixe',        'Panela de barro, serve 2',   9800, 'BRL', '{peixe}',     '{}', true),
  ('m8', 'a0000000-0000-0000-0000-000000000001', 'e5', 'Açaí 500ml',              'Com granola e banana',       2200, 'BRL', '{}',         '{}', true);

-- Pedido de demonstração (completado, com repasse financeiro auditável)
INSERT INTO orders (id, "publicCode", "tenantId", "customerId", "idempotencyKey", status, "subtotalCents", "freteCents", "totalCents", "zoneId", notes, "createdAt")
VALUES (
  'o1', 'ORD-DEMO01', 'a0000000-0000-0000-0000-000000000001', NULL,
  'seed-idem-0001', 'COMPLETED', 2000, 490, 2490, 'z1',
  'Demo semente: dois itens + frete centrinho', now()
);

INSERT INTO order_items (id, "orderId", "menuItemId", "snapshotName", "unitPriceCents", quantity) VALUES
  ('oi1', 'o1', 'm1', 'Água de coco', 800, 1),
  ('oi2', 'o1', 'm2', 'Pastel de camarão', 1200, 1);

INSERT INTO payments (id, "orderId", "tenantId", provider, "providerChargeId", "qrPayload", status, "amountCents", "feePspCents", "platformShareCents", "merchantShareCents", "paidAt")
VALUES (
  'p1', 'o1', 'a0000000-0000-0000-0000-000000000001', 'pix-psp', 'ch_seed_001', '00020126...', 'CONFIRMED',
  2490, 25, 197, 2268, now()
);

-- Razao financeira (dupla entrada) do mesmo pedido: nada fica sem contrapartida
INSERT INTO ledger_entries (id, "tenantId", "orderId", direction, account, "amountCents", reason) VALUES
  ('l1', 'a0000000-0000-0000-0000-000000000001', 'o1', 'CREDIT', 'plataforma', 197, 'taxa_plataforma'),
  ('l2', 'a0000000-0000-0000-0000-000000000001', 'o1', 'CREDIT', 'lojista',     2268, 'repasse_venda'),
  ('l3', 'a0000000-0000-0000-0000-000000000001', 'o1', 'DEBIT',  'psp',           25, 'tarifa_psp');

COMMIT;

-- Conferencia rapida esperada apos rodar este arquivo:
-- SELECT COUNT(*) AS lojas FROM establishments WHERE "tenantId" = 'a0000000-0000-0000-0000-000000000001';
-- SELECT publicCode, status FROM orders WHERE "tenantId" = 'a0000000-0000-0000-0000-000000000001';
