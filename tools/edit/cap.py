# uso: python3 cap.py align.json config.json OUTDIR   -> caps.ass, punch.json, fc.txt
import re,json,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ptnum import merge, norm
from abertura import bridge_time, fit_size
A=json.load(open(sys.argv[1],encoding='utf-8')); CFG=json.load(open(sys.argv[2],encoding='utf-8')); OUT=sys.argv[3]
HERE=os.path.dirname(os.path.abspath(__file__))
DUR=round(A['dur']-0.02,2)
words=[tuple(w) for w in A['words']]
words=merge(words)
# cortes = inicio de cada linha (a partir da 2.) menos 0.32 s
starts={}
for w in words: starts.setdefault(w[3],w[1])
CUTS=[round(starts[k]-0.32,3) for k in sorted(starts) if k>=1]
def clean(w): return re.sub(r'[.,:!;…]','',w).upper()
def T(t): return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
# unidades de legenda
units=[]; cur=[]
def flush():
    global cur
    i=0
    while i<len(cur):
        n=min(3,len(cur)-i); rem=len(cur)-i
        if rem==4: n=2
        while n>1 and sum(len(x[0]) for x in cur[i:i+n])+n-1>20: n-=1
        units.append(cur[i:i+n]); i+=n
    cur=[]
for k,w in enumerate(words):
    cur.append(w); nxt=words[k+1][1] if k+1<len(words) else 1e9
    if re.search(r'[.,:?!]$',w[0]) or nxt-w[2]>0.12: flush()
flush()
hdr=open(os.path.join(HERE,'ass_header.txt'),encoding='utf-8').read()
ACT='&H0000C4FF&'; RED='&H003C3CFF&'; ev=[]
ALERT=set(norm(x) for x in CFG.get('alert_words',[]))   # palavras de perigo/choque -> vermelho
# palavras mascaradas com "piii" (v31+: "P@rr@", "merd@"): vermelho + tremor + zoom de impacto
SHAKE=set(norm(x) for x in CFG.get('shake_words',[])); ALERT|=SHAKE
SHAKE_FX="\\fscx135\\fscy135\\t(0,90,\\fscx100\\fscy100)\\t(0,50,\\frz6)\\t(50,100,\\frz-6)\\t(100,150,\\frz5)\\t(150,200,\\frz-4)\\t(200,250,\\frz3)\\t(250,300,\\frz0)"
CFG.setdefault('keywords',[]); CFG['keywords']=list(CFG['keywords'])+list(CFG.get('shake_words',[]))
isnum=lambda s: re.search(r'\d',s) is not None
for ui,u in enumerate(units):
    nxt=units[ui+1][0][1] if ui+1<len(units) else 1e9
    for k,(w,s,e,ci) in enumerate(u):
        en2=u[k+1][1] if k+1<len(u) else min(e+0.04,nxt)
        parts=[]
        for j,x in enumerate(u):
            c=clean(x[0])
            if isnum(c): c="{\\fs128\\1c"+ACT+"}"+c+"{\\fs104\\1c&HFFFFFF&}"
            col=RED if norm(x[0]) in ALERT else ACT
            parts.append(("{\\1c"+col+"}"+c+"{\\1c&HFFFFFF&}") if j==k and not isnum(c) else c)
        big=isnum(clean(u[k][0]))
        shk=any(norm(x[0]) in SHAKE for x in u)
        pop="{\\an5\\pos(540,1290)"+("\\fscx82\\fscy82\\t(0,110,\\fscx100\\fscy100)" if (k==0 or big) and not shk else "")+(SHAKE_FX if shk and norm(u[k][0]) in SHAKE else "")+"}"
        ev.append(f"Dialogue: 1,{T(s)},{T(en2)},Cap,,0,0,0,,{pop}{' '.join(parts)}")
# ── GANCHO (0-3.45 s) ──
H=CFG['hook']; S=CFG.get('stamp'); C=CFG.get('counter')
V2=CFG.get('abertura')==2                       # abertura v2 (a partir do v16): ver abertura.py
BR=CFG.get('bridge') if V2 else None
BT=bridge_time(words,bool(C)) if BR else None   # ponte dos 3 s
HEND=BT if BT else 3.45                         # fim do título, selo e contador
if V2:
    hfs=fit_size([H[0],H[1]],960,180,2,12)
    ev.append(f"Dialogue: 2,{T(0)},{T(HEND)},Hook,,0,0,0,,{{\\an5\\pos(540,{max(470,330+hfs)})\\fs{hfs}\\fscx106\\fscy106\\t(0,150,\\fscx100\\fscy100)\\fad(0,80)}}{H[0]}\\N{{\\1c{ACT}}}{H[1]}")
else:
    ev.append(f"Dialogue: 2,{T(0)},{T(3.45)},Hook,,0,0,0,,{{\\an5\\pos(540,330)\\fscx88\\fscy88\\t(0,120,\\fscx108\\fscy108)\\t(120,240,\\fscx100\\fscy100)\\fad(0,200)}}{H[0]}\\N{{\\1c{ACT}}}{H[1]}")
if S:
    ev.append(f"Dialogue: 2,{T(1.45)},{T(HEND)},Tag,,0,0,0,,{{\\an5\\pos(540,{max(730, max(470,330+hfs)+hfs+150) if V2 else 560})\\frz-3\\fscx60\\fscy60\\t(0,120,\\fscx114\\fscy114)\\t(120,220,\\fscx100\\fscy100)\\fad(0,{80 if V2 else 200})}}  {S[0]}\\N  {S[1]}  ")
if C:
    CE=2.45 if BT else 2.95          # v2: o número final fica ~0,6 s no ecrã antes da ponte (igual em sfx.py)
    CF,CY,LF,LY=(260,920,84,1120) if V2 else (170,960,72,1100)
    t=1.55
    while t<CE-0.03:
        x=(t-1.55)/(CE-1.6); v=max(1,int(round(C['to']*min(1,x)**1.8))); nt=min(CE,t+0.067)
        ev.append(f"Dialogue: 3,{T(t)},{T(nt)},Hook,,0,0,0,,{{\\an5\\pos(540,{CY})\\fs{CF}\\bord12}}{v}"); t=nt
    ev.append(f"Dialogue: 3,{T(CE)},{T(HEND)},Hook,,0,0,0,,{{\\an5\\pos(540,{CY})\\fs{CF}\\bord12\\1c{ACT}\\fscx115\\fscy115\\t(0,120,\\fscx100\\fscy100)\\fad(0,120)}}{C['to']}")
    ev.append(f"Dialogue: 3,{T(1.55)},{T(HEND)},Hook,,0,0,0,,{{\\an5\\pos(540,{LY})\\fs{LF}\\bord8\\1c{ACT}\\fad(0,120)}}{C['label']}")
# ── barra de progresso (retenção) ──
ev.append(f"Dialogue: 0,{T(0)},{T(DUR)},Cap,,0,0,0,,{{\\an7\\pos(90,1480)\\p1\\1c&H0A1A2A&\\1a&H70&\\bord0\\shad0}}m 0 0 l 900 0 l 900 12 l 0 12")
ev.append(f"Dialogue: 0,{T(0)},{T(DUR)},Cap,,0,0,0,,{{\\an7\\pos(90,1480)\\p1\\1c{ACT}\\bord0\\shad0\\fscx0\\t(0,{int(DUR*1000)},\\fscx100)}}m 0 0 l 900 0 l 900 12 l 0 12")
def find(word,nth=0):
    ws=[w[1] for w in words if clean(w[0])==clean(word)]
    if len(ws)<=nth: raise SystemExit(f"palavra nao encontrada nas legendas: {word!r} (nth={nth}); alinhadas: {sorted(set(clean(w[0]) for w in words))}")
    return ws[nth]
def at(a):
    if isinstance(a,(int,float)): return float(a)
    return find(a['word'],a.get('nth',0))+a.get('off',-0.05)
TAGS=[]
for tg in CFG.get('tags',[]): TAGS.append((at(tg['at']),tg['text'].replace('\n','\\N  '),tg.get('dur',2.4),tg.get('kind','d')))
# CTA de marca no fim (a partir da palavra "Siga")
if CFG.get('cta_tag',True):
    sg=[w[1] for w in words if clean(w[0])=='SIGA']
    if sg:
        t0=sg[-1]-0.05
        TAGS.append((t0,"SIGA PARA A PRÓXIMA\\N  HISTÓRIA IMPROVÁVEL",DUR-t0,'d'))
if BR: TAGS.append((BT,BR['text'].replace('\n','\\N  '),float(BR.get('dur',2.6)),'b'))
TAGS.sort(); shown=[]
for i,(s0,tx,d,k) in enumerate(TAGS):
    e0=s0+d
    if i+1<len(TAGS): e0=min(e0,TAGS[i+1][0]-0.05)
    e0=min(e0,DUR)
    if e0-s0<0.9: print('DROP',tx,round(s0,2),round(e0,2)); continue
    shown.append((s0,k))
    if k=='b':      # pergunta da ponte: maior que uma etiqueta normal, entra no instante em que o título sai
        bfs=fit_size(['  '+x.strip()+'  ' for x in BR['text'].split('\n')],900,150,4,18)
        ev.append(f"Dialogue: 4,{T(s0)},{T(e0)},Tag,,0,0,0,,{{\\an5\\pos(540,600)\\fs{bfs}\\frz-2\\fscx80\\fscy80\\t(0,100,\\fscx108\\fscy108)\\t(100,200,\\fscx100\\fscy100)\\fad(0,150)}}  {tx}  ")
    else:
        ev.append(f"Dialogue: 2,{T(s0)},{T(e0)},Tag,,0,0,0,,{{\\an5\\pos(540,560)\\fscx60\\fscy60\\t(0,120,\\fscx112\\fscy112)\\t(120,220,\\fscx100\\fscy100)\\fad(0,180)}}  {tx}  ")
    print(f"tag {s0:.2f}-{e0:.2f} {tx!r} {k}")
# ── dois selos lado a lado (opcional): {"versus":[{"at":..,"text":"HEROÍNA","x":300},..],"versus_end":segundos|{"word":..}}
for j,v in enumerate(CFG.get('versus',[])):
    s0=at(v['at']); e0=at(CFG['versus_end']) if 'versus_end' in CFG else min(s0+3.0,DUR)
    ev.append(f"Dialogue: 3,{T(s0)},{T(e0)},Tag,,0,0,0,,{{\\an5\\pos({v.get('x',300+480*j)},{v.get('y',560)})\\frz{v.get('rot',4 if j==0 else -4)}\\fscx60\\fscy60\\t(0,120,\\fscx118\\fscy118)\\t(120,220,\\fscx100\\fscy100)\\fad(0,150)}} {v['text']} ")
    shown.append((s0,'v')); print(f"versus {s0:.2f}-{e0:.2f} {v['text']!r}")
# ── Desafio do Galo (v31+, RUNBOOK 3.1.5) ──
# "desafio":{"at":{"word":"Desafio:"},"until":{"word":"resposta?"}}: carimbo DESAFIO no canto superior esquerdo
# e anel de tempo que se enche até à resposta (vermelho nos últimos 3 s); na resposta completa, brilha e sai.
# Som automático: carimbo, tique-taque, riser antes da resposta e chime na resposta (a música pára via "twist" = "resposta?").
import math
DS=CFG.get('desafio')
if DS:
    s0=at(DS['at']); e0=at(DS['until'])+0.05
    CX,CY,RO,RI=165,400,96,74
    def arc(a1,ro=RO,ri=RI):
        n=max(3,int(64*a1/(2*math.pi))+2)
        pa=[(-math.pi/2+a1*i/(n-1)) for i in range(n)]
        o=[(CX+ro*math.cos(a),CY+ro*math.sin(a)) for a in pa]; ii=[(CX+ri*math.cos(a),CY+ri*math.sin(a)) for a in reversed(pa)]
        pts=o+ii
        return "m "+" ".join(f"{int(round(x))} {int(round(y))}" + (" l" if j==0 else "") for j,(x,y) in enumerate(pts))
    # fundo escuro do relógio + anel cinzento
    ev.append(f"Dialogue: 5,{T(s0)},{T(e0)},Cap,,0,0,0,,{{\\an7\\pos(0,0)\\p1\\1c&H0A1A2A&\\1a&H40&\\bord0\\shad0\\fad(120,0)}}{arc(2*math.pi-1e-3,RO+6,0)}")
    ev.append(f"Dialogue: 6,{T(s0)},{T(e0)},Cap,,0,0,0,,{{\\an7\\pos(0,0)\\p1\\1c&HFFFFFF&\\1a&HB0&\\bord0\\shad0\\fad(120,0)}}{arc(2*math.pi-1e-3)}")
    t_=s0; step=0.2
    while t_<e0-0.01:
        nt=min(e0,t_+step); fr=(nt-s0)/(e0-s0)
        col=RED if e0-t_<=3.0 else ACT
        ev.append(f"Dialogue: 7,{T(t_)},{T(nt)},Cap,,0,0,0,,{{\\an7\\pos(0,0)\\p1\\1c{col}\\bord0\\shad0}}{arc(max(0.05,2*math.pi*fr-1e-3))}"); t_=nt
    ev.append(f"Dialogue: 7,{T(s0)},{T(e0)},Hook,,0,0,0,,{{\\an5\\pos({CX},{CY+4})\\fs118\\bord7\\fad(120,0)}}?")
    ev.append(f"Dialogue: 7,{T(s0)},{T(e0+0.6)},Tag,,0,0,0,,{{\\an5\\pos({CX},{CY-150})\\fs66\\frz6\\fscx320\\fscy320\\t(0,140,\\fscx100\\fscy100)\\fad(0,250)}} DESAFIO ")
    # resposta: anel completo a brilhar e a crescer, "!" no centro
    ev.append(f"Dialogue: 7,{T(e0)},{T(e0+0.6)},Cap,,0,0,0,,{{\\an7\\pos(0,0)\\p1\\1c&HFFFFFF&\\bord0\\shad0\\fad(0,350)}}{arc(2*math.pi-1e-3)}")
    ev.append(f"Dialogue: 7,{T(e0)},{T(e0+0.6)},Hook,,0,0,0,,{{\\an5\\pos({CX},{CY+4})\\fs128\\bord7\\1c{ACT}\\fscx160\\fscy160\\t(0,150,\\fscx100\\fscy100)\\fad(0,350)}}!")
    CFG.setdefault('sfx',[]); CFG.setdefault('loops',[])
    CFG['sfx']=list(CFG['sfx'])+[{"at":round(s0,2),"kind":"press","gain":0.6},{"at":round(e0-1.3,2),"kind":"riser","gain":0.5},{"at":round(e0+0.02,2),"kind":"chime","gain":0.65}]
    CFG['loops']=list(CFG['loops'])+[{"kind":"clocktick","from":round(s0+0.3,2),"to":round(s0+3.8,2),"every":0.5,"accel":0.97,"min":0.3,"gain":0.3},
                                     {"kind":"clocktick","from":round(max(s0+4,e0-3.0),2),"to":round(e0-0.45,2),"every":0.4,"accel":0.9,"min":0.12,"gain":0.35}]
    shown.append((s0,'d')); print(f"desafio {s0:.2f}-{e0:.2f}")
# cartão AMANHÃ: "amanha":{"at":{"word":"Amanhã:"},"text":"O REI QUE\nDESAPARECEU"} (entra pela direita; sai no CTA)
AM=CFG.get('amanha')
if AM:
    s0=at(AM['at']); sg_=[w[1] for w in words if clean(w[0])=='SIGA']; e0=(sg_[-1]-0.1) if sg_ else min(s0+3,DUR)
    tx=AM['text'].replace('\n','\\N  ')
    ev.append(f"Dialogue: 4,{T(s0)},{T(e0)},Hook,,0,0,0,,{{\\an5\\move(1400,440,540,440,0,220)\\fs92\\bord9\\1c{ACT}\\frz-3}}AMANHÃ")
    ev.append(f"Dialogue: 4,{T(s0)},{T(e0)},Tag,,0,0,0,,{{\\an5\\move(1500,600,540,600,40,260)\\fs76\\frz-3\\fad(0,150)}}  {tx}  ")
    shown.append((s0,'d')); print(f"amanha {s0:.2f}-{e0:.2f}")
os.makedirs(OUT,exist_ok=True)
open(os.path.join(OUT,'caps.ass'),'w',encoding='utf-8').write(hdr+"\n".join(ev)+"\n")
# cortes secundarios e reviravolta (gravados pelo retime.py na pasta do align.json)
tm=os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])),'timing.json')
TM=json.load(open(tm)) if os.path.exists(tm) else {'subcuts':[],'twist':None}
SUB=TM['subcuts']; TW=TM['twist']
if not os.path.exists(tm): print('AVISO: sem timing.json (correr retime.py): sem cortes secundarios nem reviravolta')
# ── zooms (interrupções de padrão, por omissao no maximo 3.0 s entre eles; config punch_gap) ──
key=set(norm(x) for x in CFG.get('keywords',[]))
P=[w[1] for w in words if norm(w[0]) in key]+[s for s,k in shown]
GAP=float(CFG.get('punch_gap',3.0))
allp=sorted(set([3.2]+CUTS+SUB+P)); fill=[]; ws_st=[w[1] for w in words]
for _ in range(6):
    allp=sorted(set(allp+fill)); added=False
    for a,b in zip(allp,allp[1:]+[DUR]):
        if b-a>GAP:
            mid=a+(b-a)/2; fill.append(min(ws_st,key=lambda x:abs(x-mid))); added=True
    if not added: break
punch=sorted(set(P+fill)); punch=[p for p in punch if p>3.7 and all(abs(p-c)>0.5 for c in CUTS+SUB) and not (TW and TW['t']-0.5<p<TW['end'])]
pr=[]
for p in punch:
    if not pr or p-pr[-1]>=1.8: pr.append(p)
punch=pr
json.dump({'punch':punch,'tags':shown,'cuts':CUTS,'subcuts':SUB,'twist':TW,'dur':DUR,'counter':bool(C),'words':[(w[0],w[1],w[2]) for w in words],'sfx':CFG.get('sfx',[]),'music':CFG.get('music','dark'),'drums':CFG.get('drums',[]),'loops':CFG.get('loops',[]),'loop_end':CFG.get('loop_end',True),'bridge_t':BT},open(os.path.join(OUT,'punch.json'),'w'))
br="gte(t,0)*0.07*exp(-max(0\\,t-0)*16)+gte(t,1.45)*0.2*exp(-max(0\\,t-1.45)*16)"
for c in CUTS: br+=f"+gte(t,{c})*0.18*exp(-max(0\\,t-{c})*16)"
if BT: br+=f"+gte(t,{BT})*0.12*exp(-max(0\\,t-{BT})*14)"   # clarão na ponte
if CFG.get('loop_end',True): br+=f"+gte(t,{DUR-0.35:.2f})*0.28*(t-{DUR-0.35:.2f})/0.35"   # flash a subir no fim -> liga ao flash do frame 0 (loop)
zz="0.05*exp(-t*6)"+"".join(f"+gte(t,{p:.2f})*0.045*exp(-max(0\\,t-{p:.2f})*7)" for p in punch)
if BT: zz+=f"+gte(t,{BT})*0.06*exp(-max(0\\,t-{BT})*5)"   # zoom de impacto na ponte
if TW:   # aproximacao da camara na reviravolta (entra em 0,5 s; sai no corte seguinte ou desce em 0,5 s)
    a,b=TW['t'],TW['end']
    zz+=f"+gte(t,{a})*lt(t,{b})*0.10*min(1\\,(t-{a})/0.5)"+("" if TW['cut_at_end'] else f"*min(1\\,max(0\\,({b}-t)/0.5))")
fc=f"""[0:v]scale=w='2*trunc(1080*(1+{zz})/2)':h=-2:eval=frame,crop=1080:1920,eq=brightness='{br}':eval=frame,ass=caps.ass,format=yuv420p[b];
[2:v]scale=170:-1,format=rgba,colorchannelmixer=aa=0.55[wm];
[b][wm]overlay=W-w-44:150[vo];
[1:a]loudnorm=I=-14:TP=-1.5:LRA=9[a]"""
open(os.path.join(OUT,'fc.txt'),'w').write(fc)
print(len(units),'unidades; cortes',CUTS,'; secundarios',SUB,'; reviravolta',TW and TW['t'],'; punch:',[round(p,1) for p in punch],'; DUR',DUR)
