# 把每个物品的贴图更新为游戏当前使用的贴图。用法：python sync_art.py <dump 目录> <wiki 源目录> <模组源码目录>
import json,os,shutil,sys
from PIL import Image
D,W,M=sys.argv[1:4]; rd=lambda f:json.load(open(f'{W}/{f}',encoding='utf-8'))
Z=json.load(open(f'{D}/dump_zh.json',encoding='utf-8'))['items']; A=rd('gear-allitems.json'); P=rd('portraits.json'); n=[];no=[]
for i in A:
    k=i['key']
    if k not in Z: continue
    x=Z[k]; s=f"{M}/{x['tex'].split('/',1)[1]}.png"
    if x['tex'].startswith('Terraria') or not os.path.exists(s):
        if not (P.get(i['id']) or i['portrait']): no.append(k)
        continue
    f='game/'+i['id']+'.png'; t=f'{W}/dist/media/{f}'; a=Image.open(s); F=x['frames']
    old=P.get(i['id']) or i['portrait']
    if k=='LabAccessKey': F=24   # 钥匙的两种形态上下排列
    p={'file':f,'size':list(a.size)}
    if F>1 and a.height%F==0: p['frame']=[0,0,a.width,a.height//F]; p['animation']={'frames':F,'ticksPerFrame':x['ticks'] or (old or {}).get('animation',{}).get('ticksPerFrame',6)}
    same=old and os.path.exists(t) and Image.open(t).convert('RGBA').tobytes()==a.convert('RGBA').tobytes() and Image.open(t).size==a.size
    if same and old.get('animation',{}).get('frames',1)==F: continue
    shutil.copyfile(s,t); n.append(k)
    if i['id'] in P: P[i['id']]=p
    i['portrait']=p if i['id'] not in P else i['portrait']
json.dump(P,open(f'{W}/portraits.json','w',encoding='utf-8'),ensure_ascii=False,indent=2); json.dump(A,open(f'{W}/gear-allitems.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(n),'updated',n[:60]); print('no image',no)
