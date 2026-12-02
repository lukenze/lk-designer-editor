// ═════════ REEL · "R$ 25 mil" (alcance) ═════════
const rr=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const strikeEl=(w)=>`<span class="stk" style="position:absolute;left:-8px;right:-8px;top:50%;height:12px;margin-top:-6px;background:#0080FF;box-shadow:0 0 26px #0080FF;transform-origin:left;transform:scaleX(0)"></span>`;
const NODE=(x,y,id)=>`<div class="abs nd" id="${id}" style="left:${x-26}px;top:${y-26}px;width:52px;height:52px;border-radius:50%;border:4px solid rgba(255,255,255,.22);background:#07101E"></div>`;
function lit(n,t,t0){const on=t>=t0,p=E.outBack(P(t,t0,.4));n.style.borderColor=on?'#4DA6FF':'rgba(255,255,255,.22)';n.style.background=on?'#0080FF':'#07101E';
  n.style.boxShadow=on?`0 0 ${mix(70,34,P(t,t0,.6))}px rgba(0,128,255,.9)`:'none';n.style.transform=`scale(${on?mix(1.5,1,p):1})`}

// 1 · GANCHO — número em impacto no primeiro quadro
B.rhook=(sc)=>{const g=sc.seg[0];
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs kick" style="left:90px;top:300px;font-size:34px;color:var(--bs)">${words('SE SUA EMPRESA JÁ FATURA')}</div>
   <div class="abs" id="num" style="left:84px;top:360px;transform-origin:0 0;white-space:nowrap">
     <div class="glow" style="font:800 210px/1 Sora;letter-spacing:-.06em"><span class="w">R$&nbsp;25</span> <span class="w blue">MIL</span></div>
     <div style="font:700 56px/1 Sora;color:#C9D2DE;margin-top:6px"><span class="w">por mês.</span></div></div>
   <div class="abs" style="left:90px;top:720px"><div style="font:700 60px/1.1 Sora;letter-spacing:-.03em;color:#C9D2DE">${words('Talvez o problema não seja')}</div>
     <div style="position:relative;display:inline-block;margin-top:18px;font:800 132px/.98 Sora;letter-spacing:-.055em" id="fc">${letters('FALTA DE')}<br>${letters('CLIENTES.')}${strikeEl()}</div></div></div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const kk=qa('.kick .w'),nw=qa('#num .w'),num=q('#num'),tw=qa('div[style*="font:700 60px"] .w'),fc=qa('#fc .ch'),stk=q('#fc .stk');
  const tK=[WT(g,'se'),WT(g,'sua'),WT(g,'empresa'),WT(g,'ja'),WT(g,'fatura')],tV=WT(g,'vinte'),tP=WT(g,'por'),tT=WT(g,'talvez'),tF=WT(g,'falta'),tC=WT(g,'clientes'),tE=TL.segs[g].e;
  cue(0.02,'hit_soft',.8);cue(0.02,'whoosh_soft',.5);cue(tV,'pop',.55);cue(tT,'swoosh_short',.35);cue(tF,'pop_light',.45);cue(tE-.05,'swish_short',.45,0,.3);
  return {el,tin:'none',tout:'whip',flash:[0.04],upd(t){
    kk.forEach((w,i)=>kw(w,t,tK[Math.min(i,4)]-.05));kw(nw[0],t,0,'slam',.45);kw(nw[1],t,0.12,'slam',.45);kw(nw[2],t,tP);
    const k=E.inOut(P(t,tT-.15,.5));num.style.transform=`scale(${mix(1,.62,k)}) translateY(${mix(0,-30,k)}px)`;
    tw.forEach((w,i)=>kw(w,t,tT+i*.12));kl(fc,t,tF,.035,'slam');stk.style.transform=`scaleX(${E.outCubic(P(t,tE-.1,.35))})`;
    fc.forEach(c=>{if(t>tE)c.style.opacity=.45})},cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*60}px)`}};

// 2 · QUEBRA — de "mais vendas" para "processo previsível"
B.rquebra=(sc)=>{const g=sc.seg[0];let dots='';for(let i=0;i<22;i++)dots+=`<div class="abs dt" style="width:22px;height:22px;border-radius:50%;background:#4DA6FF"></div>`;
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" style="left:90px;top:300px"><div class="kick" style="font-size:30px">${words('VOCÊ TENTA')}</div>
     <div style="position:relative;display:inline-block;margin-top:16px;font:800 120px/1 Sora;letter-spacing:-.05em" id="av">${letters('MAIS VENDAS')}${strikeEl()}</div></div>
   ${dots}
   <div class="abs" style="left:90px;top:820px;font:800 128px/.98 Sora;letter-spacing:-.055em" id="pp"><div>${letters('PROCESSO')}</div><div class="blue glow">${letters('PREVISÍVEL.')}</div></div></div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const kk=qa('.kick .w'),av=qa('#av .ch'),stk=q('#av .stk'),D=qa('.dt'),pp=qa('#pp .ch');
  const tT=WT(g,'tentando'),tA=WT(g,'aumentar'),tQ=WT(g,'quando'),tTr=WT(g,'transformar'),tAq=WT(g,'aquisicao'),tPr=WT(g,'processo'),tPv=WT(g,'previsivel');
  cue(tA,'pop',.5);cue(tQ+.1,'swish_short',.4);cue(tAq,'whoosh_soft',.35);cue(tPr,'hit_soft',.7);cue(tPr+.02,'swell',.3);
  return {el,tin:'whip',tout:'up',upd(t){kk.forEach((w,i)=>kw(w,t,sc.s+.05+i*.12));kl(av,t,Math.min(tA,sc.s+.45),.03,'slam');
    stk.style.transform=`scaleX(${E.outCubic(P(t,tQ+.1,.35))})`;av.forEach(c=>{if(t>tQ+.3)c.style.opacity=.4});
    const k=E.inOut(P(t,tAq-.1,1.2));
    D.forEach((d,i)=>{const x0=120+rr(i)*840,y0=560+rr(i+30)*200,x1=110+i*40,y1=740;const kk2=E.inOut(P(t,tAq-.1+i*.02,1));
      d.style.left=mix(x0,x1,kk2)+'px';d.style.top=mix(y0,y1,kk2)+Math.sin(t*2+i)*8*(1-kk2)+'px';d.style.opacity=cl(P(t,tQ,.4))*.85;
      d.style.transform=`scale(${mix(.6+rr(i+7)*.8,.55,kk2)})`;d.style.boxShadow=kk2>.9?'0 0 16px #0080FF':'none'});
    kl(pp,t,tPr,.03,'slam')},cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*50}px)`}};

// 3 · FLUXO — anúncio → lead → atendimento → venda, e as perguntas sem resposta
B.rfluxo=(sc)=>{const g=sc.seg[0];const st=['ANÚNCIO','LEAD','ATENDIMENTO','VENDA'],Y=[330,520,710,900],X=150;
  const el=$(`<div class="scene"><div class="cam">
   <svg class="abs" style="left:0;top:0" width="1080" height="1200">${[0,1,2].map(i=>`<path class="lk" d="M${X},${Y[i]+30} V${Y[i+1]-30}" stroke="#4DA6FF" stroke-width="5" stroke-dasharray="8 12" fill="none"/>`).join('')}</svg>
   ${st.map((s,i)=>NODE(X,Y[i],'n'+i)+`<div class="abs lb" style="left:${X+50}px;top:${Y[i]-20}px;font:800 38px/1 Sora;letter-spacing:.02em">${s}</div>`).join('')}
   ${[0,1,2].map(i=>`<div class="abs qm" style="left:${X-14}px;top:${(Y[i]+Y[i+1])/2-30}px;font:800 52px/1 Sora;color:#4DA6FF;text-shadow:0 0 20px #0080FF;opacity:0">?</div>`).join('')}
   ${['Quais campanhas<br>trazem oportunidades?','Quantos leads<br>viram clientes?','Quanto investir<br>para crescer?'].map((s,i)=>`<div class="abs chip" style="left:590px;top:${360+i*200}px;width:400px;padding:22px 26px;border-radius:20px;background:rgba(10,20,38,.9);border:2px solid rgba(77,166,255,.55);box-shadow:0 0 40px rgba(0,128,255,.18);font:700 30px/1.25 Sora">${s}</div>`).join('')}
  </div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const N=st.map((_,i)=>q('#n'+i)),LB=qa('.lb'),LK=qa('.lk'),QM=qa('.qm'),CH=qa('.chip');
  const tN=[WT(g,'marketing'),WT(g,'contatos'),WT(g,'contatos')+.35,WT(g,'contatos')+.7],tM=WT(g,'mas'),tC=[WT(g,'quais'),WT(g,'quantos'),WT(g,'quanto',0)];
  tN.forEach((x,i)=>cue(x,'click',.5,i*2));cue(tM,'glitch',.4);tC.forEach((x,i)=>cue(x,'pop',.5,i*2,.3));
  return {el,tin:'up',tout:'whip',upd(t){N.forEach((n,i)=>{kw(n,t,sc.s+.05+i*.08,'pop',.4);if(i<2)lit(n,t,tN[i]);else{n.style.borderColor='rgba(255,255,255,.22)'}});
    LB.forEach((l,i)=>{kw(l,t,sc.s+.1+i*.08,'left',.4);l.style.color=i<2&&t>=tN[i]?'#fff':'rgba(255,255,255,.5)'});
    LK.forEach((p,i)=>{p.style.strokeDashoffset=-t*30;p.style.opacity=t<tM?.8:.35});
    QM.forEach((m,i)=>{const p=P(t,tM+i*.15,.3);m.style.opacity=t<tM?0:1;m.style.transform=`translate(${t>=tM&&p<1?(rr(Math.floor(t*30)+i)-.5)*14:0}px,0) scale(${mix(1.8,1,E.outExpo(p))})`});
    CH.forEach((c,i)=>kw(c,t,tC[i]-.05,'right',.45))},cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*40}px)`}};

// 4 · PROCESSO — do caos à linha conectada
B.rproc=(sc)=>{const g=sc.seg[0];let dots='';for(let i=0;i<30;i++)dots+=`<div class="abs cd" style="width:18px;height:18px;border-radius:50%;background:#4DA6FF"></div>`;
  const NX=[230,540,850],NY=[920,820,700],NL=['AQUISIÇÃO','QUALIFICAÇÃO','VENDAS'];
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" style="left:90px;top:290px;font:800 84px/1.04 Sora;letter-spacing:-.05em" id="tt"><div>${words('MARKETING NÃO É')}</div><div>${words('SÓ ATRAIR PESSOAS.')}</div></div>
   <div class="abs blue glow" style="left:90px;top:490px;font:800 120px/1 Sora;letter-spacing:-.055em" id="ep">${letters('É PROCESSO.')}</div>
   ${dots}
   <svg class="abs" style="left:0;top:0" width="1080" height="1200"><path id="pl" d="M${NX[0]},${NY[0]} C380,${NY[0]} 380,${NY[1]} ${NX[1]},${NY[1]} C700,${NY[1]} 700,${NY[2]} ${NX[2]},${NY[2]}" stroke="#1E8BFF" stroke-width="6" fill="none" style="filter:drop-shadow(0 0 12px #0080FF)"/></svg>
   ${NX.map((x,i)=>NODE(x,NY[i],'p'+i)+`<div class="abs pl" style="left:${x-150}px;width:300px;text-align:center;top:${NY[i]+46}px;font:800 28px/1 Sora;letter-spacing:.06em">${NL[i]}</div>`).join('')}
  </div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const tw=qa('#tt .w'),ep=qa('#ep .ch'),CD=qa('.cd'),pl=q('#pl'),PN=[0,1,2].map(i=>q('#p'+i)),PL=qa('.pl');const L=pl.getTotalLength();pl.style.strokeDasharray=L;
  const S=TL.segs[g].words,tE=WT(g,'e',0),tCo=WT(g,'construir'),tN=[WT(g,'aquisicao'),WT(g,'qualificacao'),WT(g,'vendas')];
  cue(tE,'hit_soft',.6);cue(tCo,'whoosh_soft',.35);tN.forEach((x,i)=>{cue(x,'click',.5,i*2);cue(x+.03,'tone_quick',.25,i*2)});
  return {el,tin:'whip',tout:'zoom',upd(t){tw.forEach((w,i)=>kw(w,t,S[Math.min(i,S.length-1)].s-.05));kl(ep,t,tE,.03,'slam');
    const k=E.inOut(P(t,tCo-.2,1.4));
    CD.forEach((d,i)=>{const tgt=i%3,u=(i/30);const x0=100+rr(i)*880,y0=640+rr(i+50)*420;const x1=mix(NX[0],NX[2],u),y1=mix(NY[0],NY[2],u)+(u<.5?0:0);
      d.style.left=mix(x0,x1,k)-9+Math.sin(t*1.7+i)*10*(1-k)+'px';d.style.top=mix(y0,y1,k)-9+Math.cos(t*1.3+i)*10*(1-k)+'px';d.style.opacity=(1-k*.9)*cl(P(t,sc.s,.4))*.8});
    pl.style.strokeDashoffset=L*(1-E.inOut(P(t,tN[0]-.2,tN[2]-tN[0]+.3)));
    PN.forEach((n,i)=>{kw(n,t,tN[i]-.25,'pop',.35);lit(n,t,tN[i])});PL.forEach((l,i)=>kw(l,t,tN[i],'rise',.35))},cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*50}px)`}};

// 5 · CTA
B.rcta=(sc)=>{const g=sc.seg[0];
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" id="op" style="left:90px;top:290px;font:800 84px/1.02 Sora;letter-spacing:-.05em">${words("CRESCER")}<br><span class="blue">${words("SEM DEPENDER DE")}</span></div>
   <div class="abs" id="neg" style="left:90px;top:490px;display:flex;gap:26px">
     <div class="ng" style="position:relative;font:800 52px/1 Sora;letter-spacing:-.03em;color:#C9D2DE">INDICAÇÕES${strikeEl()}</div>
     <div class="ng" style="position:relative;font:800 52px/1 Sora;letter-spacing:-.03em;color:#C9D2DE">TENTATIVAS${strikeEl()}</div></div>
   <div class="abs" style="left:90px;top:600px;font:800 104px/1 Sora;letter-spacing:-.055em" id="cr"><div>${letters('CRESCIMENTO')}</div><div>${letters('NÃO É ACASO.')}</div><div class="blue glow">${letters('É ESTRATÉGIA.')}</div></div>
   <div class="abs" id="sg" style="left:90px;top:950px;display:flex;align-items:center;gap:22px">
     <img src="assets/logo-lk-monograma.png" style="width:74px"><div style="font:700 34px/1.25 Sora"><span style="color:#4DA6FF">Acompanhe a LK</span><br><span style="color:#C9D2DE;font-weight:600">crescimento de negócios na prática</span></div></div></div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const OP=qa('#op .w'),NG=qa('.ng'),SK=qa('.ng .stk'),CR=qa('#cr .ch'),sg=q('#sg');
  const tO=[WT(g,'crescer'),WT(g,'sem'),WT(g,'depender'),WT(g,'de')],tI=WT(g,'indicacoes'),tT=WT(g,'tentativas'),tA=WT(g,'acompanha'),tQ=WT(g,'aqui');
  cue(tI,'pop_light',.45);cue(tI+.5,'swoosh_short',.35);cue(tT,'pop_light',.45,2);cue(tT+.45,'swoosh_short',.35,2);cue(tA-.35,'riser_soft',.3);cue(tA,'hit_soft',.75);cue(tA+.02,'swell',.3);cue(tQ,'pop',.45);
  return {el,tin:'zoom',tout:'zoom',flash:[tA],upd(t){OP.forEach((w,i)=>kw(w,t,Math.max(sc.s+.05,tO[Math.min(i,3)]-.1)));if(t>WT(g,'acompanha')-.2)OP.forEach(w=>{w.style.opacity=(+w.style.opacity)*.35});kw(NG[0],t,tI-.05,'rise');kw(NG[1],t,tT-.05,'rise');
    SK[0].style.transform=`scaleX(${E.outCubic(P(t,tI+.45,.3))})`;SK[1].style.transform=`scaleX(${E.outCubic(P(t,tT+.45,.3))})`;
    NG.forEach((n,i)=>{if(t>[tI,tT][i]+.7)n.style.opacity=.5});
    kl(CR.slice(0,11),t,tA-.15,.02,'rise');kl(CR.slice(11,21),t,tA+.1,.02,'rise');kl(CR.slice(21),t,tA+.35,.025,'slam');kw(sg,t,tQ,'rise',.5)},
    cam:t=>`translateZ(${E.outCubic(P(t,tA,3))*60}px)`}};

// encerramento com logo oficial
B.logo=(sc)=>{const el=$(`<div class="scene"><div class="cam"><img id="lg" class="abs" src="assets/logo-lk-full.png" style="left:50%;top:460px;width:460px;margin-left:-230px">
  <div class="abs w" style="left:0;right:0;top:760px;text-align:center;font:700 28px/1 Sora;letter-spacing:.14em;color:#4DA6FF">CRESCIMENTO DE NEGÓCIOS NA PRÁTICA</div></div></div>`);
  const lg=el.querySelector('#lg'),w=el.querySelector('.w');cue(sc.s+.05,'logo',.4);
  return {el,tin:'zoom',upd(t){const e=E.outExpo(P(t,sc.s,.9));lg.style.clipPath=`inset(0 ${(1-e)*100}% 0 0)`;lg.style.filter=`drop-shadow(0 0 ${mix(60,20,e)}px rgba(0,128,255,.8))`;kw(w,t,sc.s+.4)}}};
