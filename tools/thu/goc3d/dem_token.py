# python dem_token.py <transcript.jsonl> [<giờ UTC bắt đầu ISO>]: cộng token từ mốc giờ (mặc định: từ tin gần nhất người dùng gõ)
import sys,json
L=[json.loads(x) for x in open(sys.argv[1],encoding='utf-8') if x.strip()]
def go(x):
    if x.get('type')!='user' or x.get('isMeta') or x.get('isSidechain'):return False
    c=x['message']['content'];c=c if isinstance(c,str) else ' '.join(p.get('text','') for p in c if p.get('type')=='text');return bool(c.strip()) and not c.startswith('<')
t0=sys.argv[2] if len(sys.argv)>2 else [x['timestamp'] for x in L if go(x)][-1]
M={x['message']['id']:x['message']['usage'] for x in L if x.get('type')=='assistant' and x.get('timestamp','')>=t0 and x['message'].get('usage')}
s=lambda k:sum(u.get(k) or 0 for u in M.values());print('từ',t0,'| lượt gọi',len(M),'| viết ra',s('output_tokens'),'| đọc mới',s('input_tokens')+s('cache_creation_input_tokens'),'| đọc lại từ bộ nhớ đệm',s('cache_read_input_tokens'))
