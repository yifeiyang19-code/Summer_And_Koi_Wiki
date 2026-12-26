import re,os,sys,json
def parse(text):
    lines=text.replace('\r','').split('\n'); i=0; stack=[{}]; keys=[]
    out={}
    path=[]
    while i<len(lines):
        raw=lines[i]; s=raw.strip(); i+=1
        if not s or s.startswith('//') or s.startswith('#'): continue
        if s=='}' or s=='},':
            if path: path.pop()
            continue
        if s=='{' : continue
        m=re.match(r'^("?)([^":]+)\1\s*:\s*(.*)$',s)
        if not m: continue
        k=m.group(2).strip(); v=m.group(3).strip()
        if v=='{': path.append(k); continue
        if v=='':
            # next nonempty line maybe ''' or {
            while i<len(lines) and not lines[i].strip(): i+=1
            nx=lines[i].strip() if i<len(lines) else ''
            if nx=='{': path.append(k); i+=1; continue
            if nx.startswith("'''"):
                v=nx
                i+=1
            else: continue
        if v.startswith("'''"):
            rest=v[3:]
            if rest.endswith("'''") and len(rest)>=3:
                val=rest[:-3]
            else:
                buf=[] if not rest else [rest]
                while i<len(lines) and not lines[i].strip().endswith("'''"):
                    buf.append(lines[i].strip()); i+=1
                last=lines[i].strip()[:-3] if i<len(lines) else ''
                if last: buf.append(last)
                i+=1; val='\n'.join(buf)
        else:
            val=v
            if len(val)>=2 and val[0]=='"' and val[-1]=='"':
                try: val=json.loads(val)
                except: val=val[1:-1]
        out['.'.join(path+[k])]=val
    return out
def load(locdir,lang):
    res={}
    for root,_,files in os.walk(locdir):
        for f in files:
            if not f.endswith('.hjson'): continue
            base=f[:-6]
            if not base.startswith(lang): continue
            prefix=base[len(lang):].lstrip('_')
            d=parse(open(os.path.join(root,f),encoding='utf-8-sig').read())
            for k,v in d.items():
                res[(prefix+'.'+k) if prefix else k]=v
    return res
