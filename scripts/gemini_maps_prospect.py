#!/usr/bin/env python3
"""MODELO SEM TESTE: consulta a API do Gemini com as ferramentas Google Maps + Google Search.

Uso:
  export GEMINI_API_KEY=...  GEMINI_MODEL=<modelo que aceite a ferramenta Maps; veja a lista atual na documentação>
  python3 scripts/gemini_maps_prospect.py "lanchonete" -23.8530 -46.1385 [--dry-run]

Mostra o texto e as fontes estruturadas (placeId, título, link) que a API devolve em groundingMetadata.
Lat/lng do exemplo é só aproximado; ajuste ao trecho (T1, T2, T3). Formato da requisição baseado na documentação
"Grounding with Google Maps" (confirme campos e nomes na documentação atual antes de usar).
"""
import json, os, sys, urllib.request

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    dry = '--dry-run' in sys.argv
    if len(args) != 3: sys.exit(__doc__)
    cat, lat, lng = args[0], float(args[1]), float(args[2])
    model = os.environ.get('GEMINI_MODEL', '<MODELO>')
    prompt = ('Liste até 10 negócios da categoria "%s" perto do ponto informado, em Bertioga/SP. Para cada um: nome, endereço comercial, '
              'telefone comercial se publicado, horário, nota e quantidade de avaliações. Use NAO_ENCONTRADO onde não houver dado. Não invente.' % cat)
    body = {'contents': [{'parts': [{'text': prompt}]}],
            'tools': [{'googleMaps': {}}, {'googleSearch': {}}],
            'toolConfig': {'retrievalConfig': {'latLng': {'latitude': lat, 'longitude': lng}}}}
    url = 'https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent' % model
    if dry: print(url); print(json.dumps(body, ensure_ascii=False, indent=1)); return
    key = os.environ.get('GEMINI_API_KEY') or sys.exit('Defina GEMINI_API_KEY.')
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': key})
    r = json.load(urllib.request.urlopen(req, timeout=120))
    c = r['candidates'][0]
    print(''.join(p.get('text', '') for p in c['content']['parts']))
    print('\nFONTES (groundingChunks):')
    for ch in c.get('groundingMetadata', {}).get('groundingChunks', []):
        m = ch.get('maps') or ch.get('web') or {}
        print('-', m.get('title'), m.get('placeId', ''), m.get('uri'))

if __name__ == '__main__': main()
