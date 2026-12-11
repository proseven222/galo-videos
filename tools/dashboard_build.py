# uso: python3 tools/dashboard_build.py  -> escreve /home/claude/dash/data.js a partir de dashboard/posts.json + dashboard/thumbs/vNN.jpg
import json,base64,os,datetime,sys,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P=json.load(open(os.path.join(R,'dashboard/posts.json'),encoding='utf-8'))['posts']
for p in P:
    f=os.path.join(R,'dashboard/thumbs',p['id']+'.jpg')
    p['thumb']='data:image/jpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode() if os.path.exists(f) else ''
P.sort(key=lambda p:(p['date'],p['time']))
# guiões ainda por produzir: entram como "planned" (data prevista, 1 por dia). Não ficam no posts.json; recalculam-se a cada execução.
def ler(f): return json.load(open(os.path.join(R,f),encoding='utf-8'))
S=ler('state.json'); NARR=ler('scripts/narr_final.json')
TEMA={i['id']:i.get('tema','') for i in ler('scripts/ptbr_all.json')}
GANCHO={i['id']:' / '.join(i['gancho']) for i in ler('scripts/rascunho_31_40.json') if i.get('gancho')}
# só a série (números seguidos): vídeos especiais como o 99 (10/12) ficam de fora do calendário
nums={int(k) for k in NARR}
total=min(nums)
while total+1 in nums: total+=1
ultimo=max([p['video'] for p in P],default=0)
d=datetime.date.fromisoformat
base=max([d(S['next_publish_date']),datetime.date.today()]+[d(p['date'])+datetime.timedelta(1) for p in P])
for i,n in enumerate(range(ultimo+1,total+1)):
    texto=re.sub(r'\[[a-z]+\]\s*','',NARR[str(n)]).strip()
    P.append({'id':f'v{n:02d}','video':n,'date':str(base+datetime.timedelta(i)),'time':S.get('publish_time','18:00'),
              'status':'planned','title':TEMA.get(n) or f'Vídeo {n}','hookText':GANCHO.get(n,''),'script':texto,'thumb':''})
data={'updated':datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),'meta':{'totalScripts':total},'posts':P}
os.makedirs('/home/claude/dash',exist_ok=True)
open('/home/claude/dash/data.js','w',encoding='utf-8').write('window.GALO_DATA = '+json.dumps(data,ensure_ascii=False).replace('</','<\\/')+';\n')
n=sum(p['status']=='planned' for p in P)
print(len(P)-n,'posts +',n,'por agendar ->','/home/claude/dash/data.js')
