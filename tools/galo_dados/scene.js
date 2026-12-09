const W=1080,H=1920,FPS=30;
const RED='#FF3B30',WH='#F4F4F2',GR='#6c6c72',DG='#2a2a2e',BG='#0a0a0b';
const cv=document.getElementById('c'),g=cv.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const eOut=t=>1-Math.pow(1-clamp(t),3),eIO=t=>(1-Math.cos(Math.PI*clamp(t)))/2,eBack=t=>{t=clamp(t);const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const pr=(t,a,b)=>clamp((t-a)/(b-a));
const fmt=n=>{n=Math.round(n);return n>=1000?Math.floor(n/1000)+'.'+String(n%1000).padStart(3,'0'):String(n)};
function rnd(s){let a=s|0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const WORDS=window.WORDS; // [text,start,end]
const T_END=WORDS[WORDS.length-1][2]+0.02;
const wS=i=>WORDS[i][1], wE=i=>WORDS[i][2];

// ───────── primitivas ─────────
function txt(s,x,y,o={}){g.save();g.font=`${o.it?'italic ':''}${o.w||'normal'} ${o.sz||80}px ${o.f||'Anton'}`;g.textAlign=o.al||'center';g.textBaseline=o.bl||'alphabetic';g.fillStyle=o.c||WH;g.globalAlpha=o.a==null?1:o.a;if(o.ls)g.letterSpacing=o.ls+'px';
  if(o.rot){g.translate(x,y);g.rotate(o.rot);x=0;y=0}
  if(o.sc){g.translate(x,y);g.scale(o.sc,o.sc);x=0;y=0}
  if(o.stroke){g.lineWidth=o.sw||8;g.strokeStyle=o.stroke;g.lineJoin='round';g.strokeText(s,x,y)}
  g.fillText(s,x,y);g.restore()}
function line(pts,o={}){g.save();g.strokeStyle=o.c||WH;g.lineWidth=o.lw||7;g.lineCap='round';g.lineJoin='round';g.globalAlpha=o.a==null?1:o.a;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(o.close)g.closePath();
  if(o.fill){g.fillStyle=o.fill;g.fill()}g.stroke();g.restore()}
// desenha poligono progressivamente (0..1) como traço
function drawOn(pts,p,o={}){const segs=[];let L=0;for(let i=0;i<pts.length-1;i++){const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);segs.push(d);L+=d}
  let rem=L*clamp(p),out=[pts[0]];for(let i=0;i<segs.length;i++){if(rem>=segs[i]){out.push(pts[i+1]);rem-=segs[i]}else{const k=rem/segs[i];out.push([lerp(pts[i][0],pts[i+1][0],k),lerp(pts[i][1],pts[i+1][1],k)]);break}}
  if(out.length>1)line(out,o)}
function rr(x,y,w,h,r,o={}){g.save();g.beginPath();g.roundRect(x,y,w,h,r);if(o.fill){g.fillStyle=o.fill;g.globalAlpha=o.a==null?1:o.a;g.fill()}if(o.stroke){g.strokeStyle=o.stroke;g.lineWidth=o.lw||7;g.stroke()}g.restore()}
function pill(s,x,y,o={}){g.save();g.font=`600 ${o.sz||30}px Inter`;const w=g.measureText(s).width+60;const h=(o.sz||30)+34;const a=o.a==null?1:o.a;g.globalAlpha=a;rr(x-w/2,y-h/2,w,h,h/2,{fill:'#16161a',stroke:o.c||GR,lw:3});g.fillStyle=o.tc||WH;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+2);g.restore()}
function glow(x,y,r,rgb,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}

// ───────── ícones line-art ─────────
function ico(n,x,y,s,o={}){g.save();g.translate(x,y);g.scale(s/100,s/100);g.strokeStyle=o.c||WH;g.lineWidth=o.lw||7;g.lineCap='round';g.lineJoin='round';g.globalAlpha=o.a==null?1:o.a;g.beginPath();
  if(n==='fork'){g.arc(0,0,38,0,7);g.moveTo(-60,-30);g.lineTo(-60,30);g.moveTo(-68,-30);g.lineTo(-68,-8);g.moveTo(-52,-30);g.lineTo(-52,-8);g.moveTo(-60,-8);g.lineTo(-60,40);g.moveTo(62,-30);g.quadraticCurveTo(76,-6,62,6);g.lineTo(62,40)}
  if(n==='bulb'){g.arc(0,-12,36,Math.PI*0.8,Math.PI*0.2+Math.PI*2);g.lineTo(18,38);g.lineTo(-18,38);g.lineTo(-28,18);g.moveTo(-14,52);g.lineTo(14,52);g.moveTo(0,-62);g.lineTo(0,-76);g.moveTo(-50,-40);g.lineTo(-60,-50);g.moveTo(50,-40);g.lineTo(60,-50)}
  if(n==='drop'){g.moveTo(0,-62);g.bezierCurveTo(40,-8,50,12,50,26);g.arc(0,26,50,0,Math.PI,false);g.bezierCurveTo(-50,12,-40,-8,0,-62)}
  if(n==='bus'){g.roundRect(-56,-44,112,84,14);g.moveTo(-56,-6);g.lineTo(56,-6);g.moveTo(-30,-44);g.lineTo(-30,-6);g.moveTo(0,-44);g.lineTo(0,-6);g.moveTo(30,-44);g.lineTo(30,-6);g.moveTo(-38,40);g.lineTo(-38,56);g.moveTo(38,40);g.lineTo(38,56);g.moveTo(-34,18);g.lineTo(-24,18);g.moveTo(24,18);g.lineTo(34,18)}
  if(n==='house'){g.moveTo(-70,0);g.lineTo(0,-64);g.lineTo(70,0);g.moveTo(-54,-12);g.lineTo(-54,60);g.lineTo(54,60);g.lineTo(54,-12);g.moveTo(-14,60);g.lineTo(-14,18);g.lineTo(14,18);g.lineTo(14,60)}
  if(n==='bubble'){g.roundRect(-70,-50,140,90,22);g.moveTo(-26,40);g.lineTo(-40,66);g.lineTo(-4,40)}
  if(n==='pin'){g.moveTo(0,60);g.bezierCurveTo(-46,0,-44,-30,-30,-46);g.bezierCurveTo(-14,-64,14,-64,30,-46);g.bezierCurveTo(44,-30,46,0,0,60);g.moveTo(14,-20);g.arc(0,-20,14,0,7)}
  if(n==='calc'){g.roundRect(-46,-62,92,124,12);g.moveTo(-32,-44);g.lineTo(32,-44);g.lineTo(32,-24);g.lineTo(-32,-24);g.closePath();for(let r=0;r<3;r++)for(let c=0;c<3;c++){g.moveTo(-26+c*26,-2+r*22);g.lineTo(-20+c*26,-2+r*22)}}
  g.stroke();g.restore()}
function cross(x,y,r,p,o={}){g.save();g.strokeStyle=o.c||RED;g.lineWidth=o.lw||14;g.lineCap='round';const a=clamp(p*2),b=clamp(p*2-1);g.beginPath();g.moveTo(x-r,y-r);g.lineTo(x-r+2*r*a,y-r+2*r*a);g.stroke();if(b>0){g.beginPath();g.moveTo(x+r,y-r);g.lineTo(x+r-2*r*b,y-r+2*r*b);g.stroke()}g.restore()}

// ───────── fundo + pós ─────────
const GRAIN=[0,1,2,3].map(k=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),id=q.createImageData(256,256),r=rnd(40+k);for(let i=0;i<id.data.length;i+=4){const v=r()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}q.putImageData(id,0,0);return c});
function bg(t){g.fillStyle=BG;g.fillRect(0,0,W,H);
  g.save();g.fillStyle='rgba(255,255,255,.07)';for(let x=60;x<W;x+=60)for(let y=60;y<H;y+=60){g.fillRect(x-1.5,y-1.5,3,3)}g.restore();
  const vg=g.createRadialGradient(W/2,H*.42,300,W/2,H*.42,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.65)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
function post(f){g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.10;const p=g.createPattern(GRAIN[f%4],'repeat');g.translate((f*53)%256,(f*97)%256);g.fillStyle=p;g.fillRect(-256,-256,W+512,H+512);g.restore()}

// ───────── cenas ─────────
// helper contador
function counter(v,x,y,sz,o={}){txt(fmt(v)+(o.unit===undefined?' €':o.unit),x,y,Object.assign({sz,c:RED},o))}
const BK=900/1228; // px por euro (barras)
const BX=90;
function bar(x,y,w,h,col,o={}){g.save();g.globalAlpha=o.a==null?1:o.a;g.fillStyle=col;g.fillRect(x,y,Math.max(0,w),h);g.restore()}
function tagLabel(s,x,y,c){txt(s,x,y,{sz:44,c:c||GR,ls:3,al:'left',f:'Inter',w:'800'})}

// S1 gancho 0 → 3.87
function sc_hook(t,s){
  const k=eBack(pr(s,0,.35));
  // nota de 920
  g.save();g.translate(540,560);g.rotate(-.05+Math.sin(s*3)*.004);g.scale(.8+.2*k,.8+.2*k);
  rr(-420,-190,840,380,26,{fill:'#111114',stroke:WH,lw:8});rr(-396,-166,792,332,16,{stroke:GR,lw:3});
  txt('SALÁRIO MÍNIMO',0,-120,{sz:58,c:GR,ls:6,f:'Inter',w:'800'});
  txt('920 €',0,95,{sz:240,c:WH});
  g.restore();
  // skyline + pin a partir de "Lisboa?"
  const p=pr(t,wS(8)-.25,wS(8)+.3);
  if(p>0){const base=1010;
    const hills=[[0,1040],[140,990],[260,1010],[380,950],[470,900],[520,880],[600,900],[680,940],[800,990],[920,1010],[1080,1040]];
    drawOn(hills,p,{lw:6,c:WH});
    // castelo
    drawOn([[470,900],[470,850],[490,850],[490,865],[510,865],[510,850],[530,850],[530,865],[550,865],[550,850],[570,850],[570,900]],clamp(p*1.4-.2),{lw:6,c:WH});
    // casas
    const r=rnd(5);for(let i=0;i<9;i++){const x=70+i*115,y=1040-(i%3)*18;if(p>.5)line([[x,y],[x,y-40],[x+36,y-60],[x+72,y-40],[x+72,y]],{lw:5,c:GR,a:clamp((p-.5)*3)})}
    const py=lerp(640,862,eOut(pr(t,wS(8)-.1,wS(8)+.3)));if(t>wS(8)-.1){ico('pin',470,py-8,150,{c:RED,lw:9});glow(470,py,120,'255,59,48',.25)}
  }
  // calculadora no "faz a conta"
  const q=pr(t,wS(9),wS(9)+.25);
  if(q>0){g.save();g.globalAlpha=1;g.fillStyle='rgba(10,10,11,.92)';g.fillRect(0,0,W,1180);g.restore();
    const sc=.7+.3*eBack(q);g.save();g.translate(540,640);g.scale(sc,sc);ico('calc',0,0,520,{lw:6});
    txt('= ?',0,-170*0.0-120,{sz:150,c:RED,rot:0});g.restore();}
}
// planta
function plan(x,y,w,h,p,lbl,sub){const pts=[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];drawOn(pts,p,{lw:9});
  if(p>.55){const a=clamp((p-.55)*2.2);line([[x+w*.62,y],[x+w*.62,y+h*.48]],{lw:6,c:GR,a});line([[x+w*.62,y+h*.7],[x+w*.62,y+h]],{lw:6,c:GR,a});line([[x,y+h*.55],[x+w*.38,y+h*.55]],{lw:6,c:GR,a})}
  return}
function sc_t1(t,s){ // 4.0 → 6.4
  const p=eOut(pr(t,wS(13),wS(17)+.2));plan(190,470,700,440,p);
  const a=pr(t,wS(15),wS(15)+.3);
  if(a>0){txt('8 m',540,440,{sz:50,c:GR,f:'Inter',w:'800',a});txt('5 m',150,710,{sz:50,c:GR,f:'Inter',w:'800',a,rot:-Math.PI/2})}
  const b=pr(t,wS(17)-.1,wS(17)+.35);
  if(b>0){txt('T1',540,345,{sz:130,c:GR,a:1});txt('40 m²',540,940,{sz:230,c:WH,sc:.6+.4*eBack(b),a:b});}
  else txt('T1',540,345,{sz:200,c:WH,sc:.7+.3*eBack(pr(t,wS(13),wS(13)+.2))});
}
function sc_rent1(t,s){ // 6.4 → 8.9
  const v=lerp(0,818,eOut(pr(t,wS(18)-.05,wE(21)-.05)));
  txt('RENDA MENSAL',540,330,{sz:56,c:GR,ls:6,f:'Inter',w:'800'});
  counter(v,540,700,340,{});
  const sh=pr(t,wS(22),wS(22)+.12);
  if(sh>0){g.save();g.translate(540,860);g.rotate(-.06);g.globalAlpha=clamp(sh*3);const sc=1.6-.6*eOut(sh);g.scale(sc,sc);rr(-260,-60,520,120,10,{stroke:RED,lw:10});txt('SÓ DE RENDA',0,28,{sz:76,c:RED});g.restore()}
  pill('40 m² × 20,46 €/m² (simulação)',540,1060,{sz:30,a:pr(t,wS(19),wS(19)+.3)});
}
function sc_sal(t,s){ // 9.0 → 11.2
  const w=eOut(pr(t,wS(28)-.05,wE(30)))*920*BK;
  txt('SALÁRIO MÍNIMO (BRUTO)',BX,440,{sz:44,c:GR,ls:3,al:'left',f:'Inter',w:'800'});
  bar(BX,480,w,140,WH);
  counter(lerp(0,920,eOut(pr(t,wS(28)-.05,wE(30)))),540,1010,330,{c:WH});
  txt('?',540,300,{sz:300,c:RED,a:1-pr(t,wS(28),wS(28)+.3)});
}
function sc_ss(t,s){ // 11.28 → 14.4
  const cut=eIO(pr(t,wS(33)-.1,wS(33)+.5));
  const fl=pr(t,wS(35)-.1,wE(37));
  const full=920*BK,keep=819*BK;
  txt('SALÁRIO MÍNIMO (BRUTO)',BX,440,{sz:44,c:GR,ls:3,al:'left',f:'Inter',w:'800',a:1-cut});
  bar(BX,480,lerp(full,keep,cut),140,WH);
  // fatia que sai
  if(cut>0){const sw=(full-keep);g.save();g.translate(BX+keep+cut*60,480-cut*260);g.rotate(cut*.4);g.globalAlpha=1-pr(cut,.7,1);g.fillStyle=RED;g.fillRect(0,0,sw,140);g.restore();
    if(cut>.2)txt('−101 €',540,330,{sz:150,c:RED,a:clamp(cut*2)});
    if(cut>.2)txt('SEGURANÇA SOCIAL · 11 %',540,395,{sz:40,c:GR,ls:2,f:'Inter',w:'800',a:clamp(cut*2)});}
  const v=lerp(920,819,eIO(pr(t,wS(35)-.1,wE(37)-.05)));
  counter(t<wS(35)-.1?920:v,540,1030,330,{c:WH});
  if(t>wE(37)-.05)txt('LÍQUIDO ≈ 819 €',540,1120,{sz:50,c:GR,ls:3,f:'Inter',w:'800',a:pr(t,wE(37)-.05,wE(37)+.2)});
}
const barY=440;
function barBase(t,withRent){ // barra de 819 com bloco vermelho
  const keep=819*BK;bar(BX,barY,keep,130,WH);}
function sc_sobra(t,s){ // 14.45 → 16.05
  barBase(t);
  const p=eOut(pr(t,wS(38)-.05,wS(39)));const rw=lerp(0,818*BK,p);
  bar(BX,barY,rw,130,RED);
  bar(BX+818*BK,barY,6,130,WH,{a:pr(t,wS(38),wS(38)+.3)});
  if(p>.9){txt('RENDA −818 €',BX+rw/2,barY+82,{sz:56,c:'#fff'})}
  const k=pr(t,wS(39),wS(39)+.2);
  if(k>0){// seta + 1 €
    g.save();g.strokeStyle=WH;g.lineWidth=7;g.beginPath();g.moveTo(BX+819*BK+4,barY+150);g.lineTo(BX+819*BK+4,barY+240);g.lineTo(BX+819*BK-24,barY+212);g.moveTo(BX+819*BK+4,barY+240);g.lineTo(BX+819*BK+32,barY+212);g.stroke();g.restore();
    const gs=1+.28*Math.max(0,1-pr(t,wS(39),wS(39)+.22));txt('1 €',540,1060,{sz:400,c:WH,sc:gs,a:clamp(k*4)});
    glow(540,860,520,'255,59,48',.18*(1-pr(t,wS(39),wS(39)+.6)));}
}
function sc_icons(t,s){ // 16.1 → 19.1
  barBase(t);bar(BX,barY,818*BK,130,RED);bar(BX+818*BK,barY,6,130,WH);
  txt('SOBRAM',BX,barY+215,{sz:42,c:GR,ls:3,al:'left',f:'Inter',w:'800'});txt('1 €',BX+190,barY+222,{sz:90,c:WH,al:'left'});
  const items=[['fork',wS(43),'COMER'],['bulb',wS(44),'LUZ'],['drop',wS(45),'ÁGUA'],['bus',wS(47),'TRANSPORTES']];
  items.forEach(([n,tt,l],i)=>{const cx=240+(i%2)*600/1.0*0.6+ (i%2?0:0),cy=0;
    const x=[270,810,270,810][i],y=[840,840,1100,1100][i];const p=pr(t,tt-.05,tt+.2);if(p<=0)return;const sc=eBack(p);
    g.save();g.translate(x,y);g.scale(sc,sc);rr(-215,-120,430,240,24,{fill:'#121215',stroke:DG,lw:4});ico(n,0,-22,140,{lw:8});txt(l,0,92,{sz:40,c:GR,ls:2,f:'Inter',w:'800'});g.restore();
    const c=pr(t,tt+.28,tt+.5);if(c>0){g.save();g.translate(x,y-22);cross(0,0,78*sc,c,{lw:16});g.restore()}});
}
function sc_t2plan(t,s){ // 19.14 → 21.9
  const p=eOut(pr(t,wS(51),wE(53)));
  txt('T2',540,345,{sz:200,c:WH,sc:.7+.3*eBack(pr(t,wS(48),wS(48)+.2))});
  plan(120,470,840,560,p);
  const a=pr(t,wS(52),wS(52)+.3);
  if(a>0){txt('10 m',540,445,{sz:50,c:GR,f:'Inter',w:'800',a});txt('6 m',80,760,{sz:50,c:GR,f:'Inter',w:'800',a,rot:-Math.PI/2})}
  const b=pr(t,wE(53)-.15,wE(53)+.3);if(b>0)txt('60 m²',540,1210,{sz:200,sc:.6+.4*eBack(b),a:b});
}
function sc_rent2(t,s){ // 21.9 → 23.95
  const v=lerp(0,1228,eOut(pr(t,wS(54)-.05,wE(60)-.05)));
  txt('RENDA MENSAL · T2',540,330,{sz:56,c:GR,ls:6,f:'Inter',w:'800'});
  counter(v,540,720,330);
  pill('60 m² × 20,46 €/m² (simulação)',540,900,{sz:30,a:pr(t,wS(54),wS(54)+.3)});
  const e=pr(t,wE(60)-.05,wE(60)+.2);if(e>0)glow(540,640,640,'255,59,48',.22*(1-pr(e,0,1)*.4));
}
function sc_over(t,s){ // 23.97 → 25.7
  const p1=eOut(pr(t,wS(61),wS(65)));
  txt('SALÁRIO MÍNIMO',BX,430,{sz:44,c:GR,ls:3,al:'left',f:'Inter',w:'800'});bar(BX,470,920*BK*Math.min(1,p1*1.6),120,WH);txt('920 €',BX+920*BK+24,560,{sz:80,al:'left',a:clamp(p1*2-.8)});
  txt('RENDA T2',BX,720,{sz:44,c:GR,ls:3,al:'left',f:'Inter',w:'800'});
  const p2=eOut(pr(t,wS(65)-.1,wE(66)));bar(BX,760,1228*BK*p2,120,RED);
  if(p2>.98){const x0=BX+920*BK,x1=BX+1228*BK;line([[x0,930],[x0,960],[x1,960],[x1,930]],{lw:6,c:WH});txt('+308 €',(x0+x1)/2,1070,{sz:170,c:RED,sc:.7+.3*eBack(pr(t,wE(66)-.05,wE(66)+.3))})}
}
function sc_roof(t,s){ // 25.7 → 27.09
  const k=pr(t,wS(67),wS(67)+.3);
  g.save();g.translate(540,640);g.scale(.8+.2*eBack(k),.8+.2*eBack(k));ico('house',0,0,560,{lw:9});g.restore();
  const tg=pr(t,wS(71)-.15,wS(71)+.25);if(tg>0){g.save();g.translate(790,520+(1-eOut(tg))*-200);g.rotate(Math.sin(s*7)*.06);line([[0,-90],[0,0]],{lw:4,c:GR});rr(-170,0,340,130,16,{fill:'#16161a',stroke:RED,lw:7});txt('1.228 €/mês',0,84,{sz:62,c:RED});g.restore()}
}
function sc_merda(t,s){ // 27.09 → 27.86
  const k=pr(t,wS(72),wS(73)+.1);
  g.save();g.translate(540,640);ico('house',0,0,560,{lw:9,c:GR});g.restore();
  cross(540,650,230,eOut(pr(t,wS(72),wS(72)+.2)),{lw:30});
}
function sc_pedida(t,s){ // 27.86 → 29.67
  const cards=[['T1 · 40 m²','818 €/mês',340],['T2 · 60 m²','1.228 €/mês',590]];
  cards.forEach(([a,b,y],i)=>{const p=eBack(pr(t,wS(74)+i*.18,wS(74)+i*.18+.3));if(p<=0)return;g.save();g.translate(540,y);g.scale(.85+.15*p,.85+.15*p);g.globalAlpha=clamp(p);rr(-400,-100,800,200,24,{fill:'#121215',stroke:DG,lw:4});txt(a,-360,-10,{sz:52,al:'left',f:'Inter',w:'800'});txt('ANÚNCIO',-360,58,{sz:32,c:GR,al:'left',ls:4,f:'Inter',w:'800'});txt(b,360,28,{sz:76,al:'right',c:WH});g.restore()});
  const st=pr(t,wS(79)-.1,wS(79)+.15);
  if(st>0){g.save();g.translate(540,880);g.rotate(-.12);const sc=1.7-.7*eOut(st);g.scale(sc,sc);g.globalAlpha=clamp(st*3);rr(-390,-110,780,220,14,{stroke:RED,lw:14});txt('PREÇO PEDIDO',0,40,{sz:130,c:RED});g.restore()}
}
function sc_chart1(t,s){ // 29.69 → 32.66
  txt('RENDA MÉDIA PEDIDA · € POR M²',BX,300,{sz:42,c:GR,ls:2,al:'left',f:'Inter',w:'800'});
  const maxv=20.46,pxm=840/maxv;
  const p=eOut(pr(t,wS(80)+.2,wE(87)-.1));
  txt('LISBOA',BX,470,{sz:70,al:'left'});bar(BX,500,20.46*pxm*p,150,RED);
  const v=20.46*p;txt(v.toFixed(2).replace('.',',')+' €',BX,900,{sz:250,al:'left',c:RED});
  pill('FONTE: DOUTOR FINANÇAS · OBS. IMOBILIÁRIO · MAIO 2026',540,1130,{sz:26,a:pr(t,wS(80),wS(80)+.3)});
  txt('rendas pedidas · distrito de Lisboa',540,1190,{sz:30,c:GR,f:'Inter',w:'600',a:pr(t,wS(80),wS(80)+.3)});
}
function sc_chart2(t,s){ // 32.66 → 34.85
  const maxv=20.46,pxm=840/maxv;
  txt('RENDA MÉDIA PEDIDA · € POR M²',BX,290,{sz:42,c:GR,ls:2,al:'left',f:'Inter',w:'800'});
  txt('LISBOA',BX,400,{sz:64,al:'left'});bar(BX,425,20.46*pxm,130,RED);txt('20,46 €',BX+20.46*pxm-14,520,{sz:84,al:'right',c:'#fff'});
  txt('PAÍS',BX,660,{sz:64,al:'left'});
  const p=eOut(pr(t,wS(90)-.15,wE(90)));bar(BX,685,16.23*pxm*p,130,WH);
  if(p>.97)txt('16,23 €',BX+16.23*pxm-14,780,{sz:84,al:'right',c:'#0a0a0b'});
  const b=pr(t,wE(90)-.1,wE(90)+.3);
  if(b>0){const x0=BX+16.23*pxm,x1=BX+20.46*pxm;line([[x0,880],[x0,905],[x1,905],[x1,880]],{lw:6,c:WH,a:b});txt('+26 %',(x0+x1)/2,1050,{sz:150,c:RED,sc:.7+.3*eBack(b),a:b})}
  pill('FONTE: DOUTOR FINANÇAS · OBS. IMOBILIÁRIO · MAIO 2026',540,1170,{sz:26});
}
function sc_comment(t,s){ // 34.85 → 38.2
  const k=eBack(pr(t,wS(91),wS(91)+.3));
  g.save();g.translate(540,470);g.scale(k,k);ico('bubble',0,0,560,{lw:9});
  const dots=pr(t,wS(95),wE(95)+.3);
  for(let i=0;i<3;i++){const y=-6+Math.sin(t*9+i*1.1)*10;g.fillStyle=RED;g.beginPath();g.arc(-70+i*70,y,16,0,7);g.fill()}
  g.restore();
  const e=pr(t,wS(96),wS(96)+.2);
  if(e>0){g.save();g.fillStyle='#0a0a0b';g.fillRect(380,400,320,140);g.restore();txt('COMO?',540,570,{sz:210,c:RED,sc:.6+.4*eBack(e),a:e})}
}
function sc_end(t,s){ // 38.2 → fim
  const a=eBack(pr(t,wS(101),wS(101)+.25));
  const fade=1-pr(t,wS(103)-.05,wS(103)+.1);
  if(fade>0)txt('a sério.',540,640,{sz:220,c:WH,it:true,f:'DejaVu Serif',w:'bold',sc:.6+.4*a,a:clamp(a)*fade});
  const b=eBack(pr(t,wS(103),wS(103)+.3));
  if(b>0){g.save();g.translate(540,560);g.scale(b,b);ico('bubble',0,0,420,{lw:9});for(let i=0;i<3;i++){g.fillStyle=RED;g.beginPath();g.arc(-50+i*50,-6+Math.sin(t*9+i*1.1)*8,11,0,7);g.fill()}g.restore()}
  const c=pr(t,wS(105)-.2,wS(105)+.2);
  if(c>0){const y=860+Math.sin(t*8)*14;g.save();g.globalAlpha=c;line([[540,y],[540,y+100],[496,y+56],[540,y+100],[584,y+56]],{lw:11,c:WH});g.restore();txt('COMENTA',540,1080,{sz:96,c:WH,ls:8,a:c})}
}
const SCENES=[
 [0,wS(13)-.02,sc_hook],[wS(13)-.02,wS(18)-.0,sc_t1],[wS(18)-.0,wS(25)-.0,sc_rent1],[wS(25),wS(31)-.02,sc_sal],
 [wS(31)-.02,wS(38)-.03,sc_ss],[wS(38)-.03,wS(42)-.0,sc_sobra],[wS(42),wS(48)-.02,sc_icons],[wS(48)-.02,wS(54)-.02,sc_t2plan],
 [wS(54)-.02,wS(61)-.02,sc_rent2],[wS(61)-.02,wS(67)-.02,sc_over],[wS(67)-.02,wS(72)-.01,sc_roof],[wS(72)-.01,wS(74)-.02,sc_merda],
 [wS(74)-.02,wS(80)-.02,sc_pedida],[wS(80)-.02,wS(88)+.02,sc_chart1],[wS(88)+.02,wS(91)-.02,sc_chart2],[wS(91)-.02,wS(101)-.02,sc_comment],[wS(101)-.02,99,sc_end]];
// ───────── legendas ─────────
const U=[ // [w0,w1,[[texto,w0,w1,flags]...]]
 [[ 'GANHAS',0,0],['O MÍNIMO',1,2]],[['E QUERES',3,4],['VIVER',5,5]],[['SOZINHO',6,6],['EM LISBOA?',7,8]],[['FAZ A CONTA,',9,11]],[['CARA***',12,12,'hit']],
 [['UM T1.',13,14]],[['40 M²',15,17,'num']],[['818 €',18,21,'num']],[['SÓ DE',22,23],['RENDA.',24,24]],[['O TEU',25,26],['SALÁRIO?',27,27]],[['920 €',28,30,'num']],
 [['MENOS',31,31],['A SEGURANÇA',32,33]],[['SOCIAL...',34,34]],[['819 €',35,37,'num']],[['SOBRA',38,38],['UM',39,39,'it'],['EURO.',40,40]],[['UM!',41,41,'it']],
 [['PARA',42,42],['COMER,',43,43]],[['LUZ,',44,44],['ÁGUA',45,45]],[['E',46,46],['TRANSPORTES.',47,47]],[['QUERES',48,49],['UM T2?',50,50]],[['60 M²',51,53,'num']],[['1.228 €',54,60,'num']],
 [['MAIS DO QUE',61,63]],[['O SALÁRIO',64,65],['INTEIRO!',66,66,'it']],[['SÓ PARA',67,68],['TERES',69,69]],[['UM TETO.',70,71,'it']],[['QUE',72,72],['MER**.',73,73,'hit']],
 [['E ISTO',74,75],['É A',76,77]],[['MÉDIA',78,78],['PEDIDA.',79,79,'it']],[['LISBOA:',80,80]],[['MAIS DE',81,82],['20 €',83,84,'num']],[['POR M²',85,87]],
 [['O PAÍS:',88,89]],[['16 €',90,90,'num']],[['SE ACHAS',91,92],['QUE',93,93]],[['ISTO DÁ...',94,95]],[['EXPLICA-ME',96,96,'it']],[['NOS',97,97],['COMENTÁRIOS',98,98]],[['COMO',99,99],['FAZES.',100,100]],
 [['A SÉRIO.',101,102,'it']],[['EU QUERO',103,104],['APRENDER.',105,105,'it']]];
function drawCaps(t){
  let ui=-1;for(let i=0;i<U.length;i++){const w0=U[i][0][1];if(t>=wS(w0)-.02)ui=i;}
  if(ui<0)return;const u=U[ui];const lastW=u[u.length-1][2];
  const nextStart=ui+1<U.length?wS(U[ui+1][0][1]):99;
  if(t>Math.max(wE(lastW)+.35,0)&&t<nextStart&&nextStart-wE(lastW)>.5&&t>wE(lastW)+.35)return;
  const age=t-wS(u[0][1]);
  const pop=1+.18*Math.max(0,1-age/.1);
  const big=u.some(x=>x[3]==='num'),hit=u.some(x=>x[3]==='hit');
  const sz=big?165:112;const cy=big?1400:1390;
  g.save();g.translate(540,cy);g.scale(pop,pop);
  if(hit){g.translate(Math.sin(age*60)*10,Math.cos(age*47)*8)}
  // medir
  g.font=`${sz}px Anton`;g.letterSpacing='2px';const gap=26;
  const parts=u.map(x=>{const it=x[3]==='it';g.font=it?`italic bold ${sz*.82}px "DejaVu Serif"`:`${sz}px Anton`;return {w:g.measureText(x[0]).width,x}});
  const total=parts.reduce((a,p)=>a+p.w,0)+gap*(parts.length-1);const stack=total>940;let x=-total/2,yy=0;if(stack)yy=-(parts.length-1)*60;
  parts.forEach((p,pi)=>{if(stack){x=-p.w/2}const [tx,w0,w1,fl]=p.x;const it=fl==='it'||fl==='hit',num=fl==='num';
    const st=wS(w0),en=wE(w1);let col;if(t<st-.01)col='#5a5a60';else if(t<=en+.02)col=(num||fl==='hit'||it)?RED:WH;else col=WH;
    if(fl==='hit'&&t>=st)col=RED;if(num&&t>=st)col=RED;if(it&&t>=st)col=RED;
    g.font=fl==='it'?`italic bold ${sz*.82}px "DejaVu Serif"`:`${sz}px Anton`;g.letterSpacing='2px';g.textAlign='left';g.textBaseline='alphabetic';
    g.lineJoin='round';g.lineWidth=18;g.strokeStyle='#000';g.strokeText(tx,x,yy);g.fillStyle=col;g.fillText(tx,x,yy);if(stack)yy+=125;else x+=p.w+gap});
  g.restore();
}
// ───────── marca / quadro ─────────
function hud(t){txt('GALO DADOS',70,112,{sz:34,c:GR,al:'left',ls:6,f:'Inter',w:'800',a:.8});
  g.fillStyle=RED;g.beginPath();g.arc(52,100,8,0,7);g.fill();
  // barra de progresso fina
  g.fillStyle=DG;g.fillRect(70,140,500,4);g.fillStyle=RED;g.fillRect(70,140,500*clamp(t/T_END),4)}
function flashAt(t){let a=0;SCENES.forEach(([t0],i)=>{if(i>0){const d=t-t0;if(d>=0&&d<.12)a=Math.max(a,.22*(1-d/.12))}});return a}
window.drawFrame=function(f){
  const t=f/FPS;g.save();bg(t);
  let si=0;SCENES.forEach(([t0],i)=>{if(t>=t0)si=i});const [t0,t1,fn]=SCENES[si];const s=t-t0;
  // câmara: zoom lento + shake nos golpes
  const z=1+.035*pr(s,0,Math.max(.8,t1-t0));g.translate(540,760);g.scale(z,z);
  let sx=0,sy=0;const hitT=[wS(12)-.0,wS(39),wS(73),wS(66),wS(21)];hitT.forEach(h=>{const d=t-h;if(d>=0&&d<.3){const m=Math.exp(-d*14)*16;sx+=Math.sin(d*90)*m;sy+=Math.cos(d*70)*m}});
  g.translate(-540+sx,-760+sy+(si===0?0:24));
  fn(t,s);
  g.restore();
  hud(t);drawCaps(t);
  const fl=flashAt(t);if(fl>0){g.fillStyle=`rgba(255,255,255,${fl})`;g.fillRect(0,0,W,H)}
  // flash vermelho de impacto
  hitT.forEach?0:0;
  post(f);
};
window.TOTAL=Math.ceil(T_END*FPS);window.READY=true;
