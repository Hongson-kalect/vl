import json,glob
for p in sorted(glob.glob('feat_parts/f02_vuong__k0*/parts.json'))[:4]:
    j=json.load(open(p)); print(p, j['runs'], {k:[round(x) for x in v['anchor_abs']]+v['size'] for k,v in j['parts'].items()})
