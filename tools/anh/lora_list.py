import json, urllib.request, re, collections
BS = chr(92)
j = json.loads(urllib.request.urlopen('http://127.0.0.1:8188/object_info/LoraLoaderModelOnly').read())
l = j['LoraLoaderModelOnly']['input']['required']['lora_name'][0]
print('tong', len(l))
c = collections.Counter(x.split(BS)[0] if BS in x else '(goc)' for x in l); print(dict(c))
r = re.compile(r'ink|sumi|water|chinese|china|wuxia|xia|hanfu|shuimo|paint|brush|sketch|outline|vector|style|illust|gongbi|oriental|asia|japan|ukiyo|sumie|art', re.I)
for x in l:
    if r.search(x): print(x.encode('ascii', 'replace').decode())
