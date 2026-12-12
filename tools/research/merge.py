"""Merge analyst JSONL rows + capture results into docs/research/references.csv."""
import json, glob, csv
rows = {}
for f in sorted(glob.glob('docs/research/analysis/a*.jsonl')):
    for l in open(f):
        l = l.strip()
        if l:
            d = json.loads(l)
            rows[d.get('slug') or d.get('site')] = d
for f in glob.glob('docs/research/raw/*.json'):
    d = json.load(open(f))
    if d['status'] != 'ok' and d['slug'] not in rows:
        why = 'bot protection or access refused' if d.get('blocked') else (d.get('error') or 'failed to load')
        rows[d['slug']] = {'slug': d['slug'], 'site': d['name'], 'url': d['url'], 'group': d['group'], 'status': 'dropped', 'avoid': 'Not captured: ' + why[:120]}
cols = ['slug','site','url','group','status','awards_seen','hero','nav','fonts','palette','product_card','product_page','motion','mobile_menu','borrow','avoid','relevance','desktop_shot','mobile_shot','product_shot']
order = sorted(rows, key=lambda k: (rows[k].get('status') != 'ok', -int(rows[k].get('relevance') or 0), k))
with open('docs/research/references.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=cols, extrasaction='ignore'); w.writeheader()
    for k in order: w.writerow(rows[k])
ok = [rows[k] for k in order if rows[k].get('status') == 'ok']
print('rows', len(rows), 'ok', len(ok), 'dropped', len(rows) - len(ok))
