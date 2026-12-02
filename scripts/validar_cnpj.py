#!/usr/bin/env python3
"""Valida CNPJs de uma planilha de prospecção contra dados públicos da Receita (via BrasilAPI).

Uso:  python3 scripts/validar_cnpj.py entrada.csv saida.csv
Entrada: CSV (separador ; ou ,) com uma coluna chamada `cnpj`. Nada além do CNPJ é enviado à API.
Saída: as colunas originais + validação. Pausa de 1,2 s entre consultas (limite da API gratuita).
O CNPJ que NÃO existe, está inativo ou fica fora de Bertioga/SP é sinalizado, não apagado.
"""
import csv, json, re, sys, time, urllib.request, urllib.error

def so_digitos(s): return re.sub(r'\D', '', s or '')

def cnpj_valido(c):
    c = so_digitos(c)
    if len(c) != 14 or len(set(c)) == 1: return False
    def dv(base, pesos):
        t = sum(int(d) * p for d, p in zip(base, pesos)); r = t % 11
        return '0' if r < 2 else str(11 - r)
    d1 = dv(c[:12], [5,4,3,2,9,8,7,6,5,4,3,2]); d2 = dv(c[:12] + d1, [6,5,4,3,2,9,8,7,6,5,4,3,2])
    return c[12:] == d1 + d2

def consulta(c):
    req = urllib.request.Request('https://brasilapi.com.br/api/cnpj/v1/' + c, headers={'User-Agent': 'mare-validador'})
    with urllib.request.urlopen(req, timeout=20) as r: return json.load(r)

COLS = ['cnpj_valido', 'situacao_receita', 'e_mei', 'porte_receita', 'cnae_principal', 'municipio_receita', 'uf_receita', 'fantasia_receita', 'bate_bertioga', 'alerta']

def main(ent, sai):
    txt = open(ent, encoding='utf-8-sig').read()
    sep = ';' if txt.split('\n', 1)[0].count(';') >= txt.split('\n', 1)[0].count(',') else ','
    rows = list(csv.DictReader(txt.splitlines(), delimiter=sep))
    if not rows or 'cnpj' not in rows[0]: sys.exit('A planilha precisa ter uma coluna "cnpj".')
    out = []
    for r in rows:
        c = so_digitos(r.get('cnpj')); extra = dict.fromkeys(COLS, '')
        if not c: extra['alerta'] = 'sem CNPJ informado'
        elif not cnpj_valido(c): extra.update(cnpj_valido='NÃO', alerta='dígito verificador inválido (provável erro ou invenção)')
        else:
            extra['cnpj_valido'] = 'SIM'
            try:
                d = consulta(c)
                extra.update(situacao_receita=d.get('descricao_situacao_cadastral', ''), e_mei='SIM' if d.get('opcao_pelo_mei') else 'NÃO', porte_receita=d.get('porte', ''),
                    cnae_principal=f"{d.get('cnae_fiscal','')} {d.get('cnae_fiscal_descricao','')}".strip(), municipio_receita=d.get('municipio', ''), uf_receita=d.get('uf', ''), fantasia_receita=d.get('nome_fantasia', ''))
                extra['bate_bertioga'] = 'SIM' if (d.get('municipio', '').upper() == 'BERTIOGA' and d.get('uf') == 'SP') else 'NÃO'
                al = []
                if extra['situacao_receita'].upper() != 'ATIVA': al.append('situação não é ATIVA')
                if extra['bate_bertioga'] == 'NÃO': al.append('endereço da Receita fora de Bertioga')
                extra['alerta'] = '; '.join(al)
            except urllib.error.HTTPError as e: extra['alerta'] = 'consulta falhou (HTTP %s) — CNPJ pode não existir' % e.code
            except Exception as e: extra['alerta'] = 'consulta falhou: %s' % e
            time.sleep(1.2)
        out.append({**r, **extra})
    with open(sai, 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) + COLS, delimiter=';'); w.writeheader(); w.writerows(out)
    print('Validadas %d linhas -> %s' % (len(out), sai))

if __name__ == '__main__':
    if len(sys.argv) != 3: sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
