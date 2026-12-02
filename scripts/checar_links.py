#!/usr/bin/env python3
"""Confere se os links (fonte_url) de um CSV do Gemini abrem, e se a página cita as palavras-chave do nome.

Uso: python3 scripts/checar_links.py entrada.csv saida.csv
Entrada: CSV com `fonte_url` e `nome` (separador ;). Saída: colunas http_status, cita_nome (SIM/NAO/?), obs.
Não prova que a frase do Gemini está certa: só mostra links mortos e páginas que nem mencionam o assunto.
"""
import csv, re, sys, time, unicodedata, urllib.request, urllib.error

def norm(s): return unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()

def chaves(nome):
    ignora = {'de', 'da', 'do', 'das', 'dos', 'e', 'a', 'o', 'trecho', 'rua', 'avenida', 'av', 'praia', 'municipal', 'bertioga'}
    return [w for w in re.findall(r'[a-z0-9]{4,}', norm(nome)) if w not in ignora][:3]

def busca(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; mare-checker)'})
    with urllib.request.urlopen(req, timeout=20) as r:
        ct = r.headers.get('Content-Type', '')
        corpo = r.read(400000).decode('utf-8', 'ignore') if 'html' in ct or 'text' in ct else ''
        return r.status, corpo, ct

def main(ent, sai):
    rows = list(csv.DictReader(open(ent, encoding='utf-8-sig'), delimiter=';'))
    cache, out = {}, []
    for r in rows:
        url = (r.get('fonte_url') or '').strip(); obs = ''
        if url not in cache:
            try: cache[url] = busca(url)
            except urllib.error.HTTPError as e: cache[url] = (e.code, '', '')
            except Exception as e: cache[url] = (0, '', str(e)[:60])
            time.sleep(0.4)
        st, corpo, ct = cache[url]
        cita = '?'
        if corpo:
            k = chaves(r.get('nome', ''))
            cita = 'SIM' if k and any(w in norm(corpo) for w in k) else 'NAO'
        elif st == 200 and 'pdf' in ct: obs = 'PDF: conferir manualmente'
        out.append({**r, 'http_status': st, 'cita_nome': cita, 'obs': obs})
    with open(sai, 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) + ['http_status', 'cita_nome', 'obs'], delimiter=';'); w.writeheader(); w.writerows(out)
    ok = sum(1 for o in out if o['http_status'] == 200)
    print('%d linhas, %d links com 200, %d links únicos' % (len(out), ok, len(cache)))

if __name__ == '__main__':
    if len(sys.argv) != 3: sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
