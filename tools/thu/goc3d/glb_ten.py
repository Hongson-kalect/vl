# liệt kê động tác và xương trong một file .glb: python -I glb_ten.py x.glb
import json, struct, sys
b = open(sys.argv[1], 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); A = j['accessors']
for a in j.get('animations', []): print(a['name'], round(max(A[s['input']]['max'][0] for s in a['samplers']), 2), end=' | ')
print('\nXUONG', [j['nodes'][i]['name'] for i in j['skins'][0]['joints']])
