# Give every item an inventory icon entry. New items get the sprite that sync_art.py found.
# Usage: python fill_art.py <site dir>
import json, os, sys
site = sys.argv[1]
rd = lambda f: json.load(open(os.path.join(site, f), encoding='utf-8'))
art, items, portraits = rd('inventory-art.json'), rd('gear-allitems.json'), rd('portraits.json')
added = []
for item in items:
    sprite = portraits.get(item['id']) or item.get('portrait')
    if item['id'] not in art and sprite:
        art[item['id']] = sprite; added.append(item['key'])
missing = [i['key'] for i in items if i['id'] not in art]
json.dump(art, open(os.path.join(site, 'inventory-art.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print('inventory icons added:', added)
if missing: print('WARNING: items without any sprite:', missing)
