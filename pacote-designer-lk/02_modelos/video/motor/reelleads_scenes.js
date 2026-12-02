// ═════════ REEL · "O problema não é falta de leads" ═════════
const LEADDOT=(cls='ld')=>`<div class="abs ${cls}" style="width:26px;height:26px;border-radius:50%;background:#4DA6FF;box-shadow:0 0 14px rgba(0,128,255,.8)"></div>`;

// 1 · GANCHO — frase forte no 1º quadro + "chuva" de leads
B.khook=(sc)=>{const g=sc.seg[0];let d='';for(let i=0;i<40;i++)d+=LEADDOT();
  const el=$(`<div class="scene"><div class="cam">${d}
   <div class="abs" style="left:84px;top:300px;font:800 88px/1.04 Sora;letter-spacing:-.05em" id="hk">
     <div>${words('VOCÊ NÃO PRECISA')}</div><div style="color:#C9D2DE">${words('NECESSARIAMENTE')}</div>
     <div style="font-size:138px;margin-top:10px">${words('DE MAIS')} <span class="w blue glow">LEADS.</span></div></div></div></div>`);
  const W=[...el.querySelectorAll('#hk .w')],D=[...el.querySelectorAll('.ld')];
  const tM=WT(g,'mais'),tL=WT(g,'leads');
  cue(0.02,'hit_soft',.8);cue(0.02,'whoosh_soft',.5);for(let i=0;i<6;i++)cue(.35+i*.28,'tick',.22,i%3,(i%2?.3:-.3));cue(tL,'pop',.6);
  return {el,tin:'none',tout:'whip',flash:[0.04],upd(t){
    W.forEach((w,i)=>kw(w,t,i<3?0.02+i*.07:(i<4?0.25:(i<6?.45+(i-4)*.08:.62)),i>=6?'slam':'rise',.4));
    D.forEach((d,i)=>{const t0=.1+rr(i)*1.8,k=P(t,t0,.9),x=90+rr(i+11)*900,y0=-60,y1=900+rr(i+23)*170;
      d.style.left=x+'px';d.style.top=mix(y0,y1,E.outCubic(k))+'px';d.style.opacity=t<t0?0:mix(.95,.55,k);d.style.transform=`scale(${mix(.7,1,k)})`})},
    cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*70}px)`}};

// 2 · QUEBRA — leads entram no fluxo e vazam antes da venda
B.kquebra=(sc)=>{const g=sc.seg[0];let d='';for(let i=0;i<18;i++)d+=LEADDOT('fd');
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" style="left:84px;top:290px;font:800 112px/1 Sora;letter-spacing:-.055em" id="eq">
     <div>${letters('MAIS LEADS')}</div><div id="ne" class="blue glow" style="font-size:150px;line-height:1;margin:6px 0 2px">≠</div><div>${letters('MAIS VENDAS')}</div></div>
   <svg class="abs" style="left:0;top:0" width="1080" height="1200">
     <path d="M90,900 H600" stroke="rgba(77,166,255,.55)" stroke-width="8" stroke-linecap="round"/>
     <path id="gap" d="M700,900 H880" stroke="rgba(255,255,255,.18)" stroke-width="8" stroke-dasharray="6 14" stroke-linecap="round"/></svg>
   <div class="abs" style="left:60px;top:950px;font:800 26px/1 Sora;letter-spacing:.14em;color:#C9D2DE">CONTATOS</div>
   <div class="abs" id="vn" style="left:900px;top:868px;width:64px;height:64px;border-radius:50%;border:4px solid rgba(255,255,255,.25)"></div>
   <div class="abs" style="left:858px;top:950px;width:150px;text-align:center;font:800 26px/1 Sora;letter-spacing:.14em;color:rgba(255,255,255,.45)">VENDA</div>
   ${d}</div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const ch=qa('#eq .ch'),ne=q('#ne'),F=qa('.fd'),vn=q('#vn');
  const tR=WT(g,'recebe'),tN=WT(g,'nao'),tA=WT(g,'aumentar'),tPo=WT(g,'pode');
  cue(tR-.1,'whoosh_soft',.35);cue(tN,'glitch',.45);cue(tA,'pop_light',.4);cue(tPo,'pop',.5);
  return {el,tin:'whip',tout:'up',upd(t){kl(ch.slice(0,9),t,sc.s+.05,.03,'slam');kw(ne,t,tN,'pop',.4);kl(ch.slice(9),t,tN+.2,.03,'slam');
    if(t>tN&&t<tN+.3)ne.style.transform+=` translateX(${(rr(Math.floor(t*30))-.5)*16}px)`;
    vn.style.boxShadow='none';
    F.forEach((d,i)=>{const per=2.2,ph=((t-sc.s)/per+i/F.length)%1,x=mix(90,980,ph),fall=ph>.62?(ph-.62)/.38:0;
      d.style.left=(x<640?x:mix(640,700,fall))-13+'px';d.style.top=887+fall*fall*420+'px';d.style.opacity=cl(P(t,tR-.1,.4))*(fall>0?1-fall:1);d.style.background=fall>0?'#7A8AA0':'#4DA6FF'})},
    cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*40}px)`}};

// 3 · EDUCAÇÃO — 3 pontos que se conectam
B.kedu=(sc)=>{const g=sc.seg[0];const Y=[520,700,880],X=130;const T=[['PÚBLICO CERTO.','está atraindo as pessoas certas?'],['ATENDIMENTO.','está respondendo rápido?'],['FOLLOW-UP.','existe acompanhamento?']];
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs kick" style="left:90px;top:300px;font-size:30px;color:var(--bs)">${words('ANTES DE AUMENTAR O ORÇAMENTO')}</div>
   <div class="abs" style="left:86px;top:350px;font:800 80px/1 Sora;letter-spacing:-.05em">${words('ENTENDA 3 COISAS:')}</div>
   <svg class="abs" style="left:0;top:0" width="1080" height="1200"><path id="vl" d="M${X},${Y[0]} V${Y[2]}" stroke="#1E8BFF" stroke-width="5" fill="none" style="filter:drop-shadow(0 0 10px #0080FF)"/></svg>
   ${Y.map((y,i)=>NODE(X,y,'e'+i)+`<div class="abs et" style="left:${X+64}px;top:${y-40}px"><div style="font:800 64px/1 Sora;letter-spacing:-.04em">${T[i][0]}</div><div style="font:600 30px/1 Sora;color:#AEB8C6;margin-top:12px">${T[i][1]}</div></div>`).join('')}
  </div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const kk=qa('.kick .w'),hh=qa('div[style*="font:800 80px"] .w'),vl=q('#vl'),N=[0,1,2].map(i=>q('#e'+i)),ET=qa('.et');const L=vl.getTotalLength();vl.style.strokeDasharray=L;
  const tAn=WT(g,'antes'),tTr=WT(g,'tres'),tE=[WT(g,'publico'),WT(g,'atendimento'),WT(g,'acompanhamento')];
  cue(tTr,'pop',.5);tE.forEach((x,i)=>{cue(x,'click',.55,i*2);cue(x+.03,'tone_quick',.25,i*2)});
  return {el,tin:'up',tout:'whip',upd(t){kk.forEach((w,i)=>kw(w,t,tAn+i*.09));hh.forEach((w,i)=>kw(w,t,Math.min(tTr-.25,tAn+.45)+i*.1,'slam'));
    vl.style.strokeDashoffset=L*(1-E.inOut(P(t,tE[0],tE[2]-tE[0])));
    N.forEach((n,i)=>{kw(n,t,Math.min(tTr+.2,tAn+.9)+i*.1,'pop',.35);lit(n,t,tE[i])});
    ET.forEach((e,i)=>{kw(e,t,tE[i]-.15,'left',.45);e.style.opacity=t<tE[i]-.15?0:(+e.style.opacity)*(i<2&&t>tE[i+1]?.55:1)})},
    cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*40}px)`}};

// 4 · O CLIQUE — o cursor clica no anúncio e dali nasce o caminho
B.kclique=(sc)=>{const g=sc.seg[0];
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs card" id="ad" style="left:90px;top:330px;width:520px;height:300px;padding:30px">
     <div style="display:flex;align-items:center;gap:14px"><div style="width:52px;height:52px;border-radius:50%;background:#1A2740"></div><div><div style="width:180px;height:12px;border-radius:6px;background:rgba(255,255,255,.35)"></div><div style="width:110px;height:10px;border-radius:5px;background:rgba(255,255,255,.15);margin-top:10px"></div></div></div>
     <div style="height:92px;border-radius:14px;background:linear-gradient(135deg,#0B3158,#0A1426);margin-top:22px"></div>
     <div id="btn" style="margin-top:18px;width:200px;height:44px;border-radius:12px;background:#0080FF;display:grid;place-items:center;font:800 20px Sora;letter-spacing:.1em">ANÚNCIO</div></div>
   <div class="cursor" id="cur">${CURSOR}</div>
   <svg class="abs" style="left:0;top:0" width="1080" height="1200"><path id="pt" d="M190,610 C190,700 420,730 560,730 S900,750 960,640" stroke="#1E8BFF" stroke-width="6" fill="none" style="filter:drop-shadow(0 0 12px #0080FF)"/>
     <circle id="op" cx="960" cy="640" r="16" fill="#E8F4FF" style="filter:drop-shadow(0 0 18px #0080FF)"/></svg>
   <div class="abs" style="left:86px;top:800px;font:800 96px/1.02 Sora;letter-spacing:-.05em" id="tx"><div>${words('O CLIQUE É')}</div><div class="blue glow">${words('O COMEÇO.')}</div><div style="color:#C9D2DE;font-size:64px;margin-top:8px">${words('NÃO O FIM.')}</div></div></div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const ad=q('#ad'),cur=q('#cur'),btn=q('#btn'),pt=q('#pt'),op=q('#op'),tw=qa('#tx .w');const L=pt.getTotalLength();pt.style.strokeDasharray=L;
  const tC=WT(g,'clica'),tAl=WT(g,'ali'),tOp=WT(g,'oportunidade'),tCo=WT(g,'comeca');
  cue(tC,'click',.7);cue(tAl,'whoosh_soft',.4);cue(tOp,'pop',.55);cue(tCo,'tone_ok',.4);
  return {el,tin:'whip',tout:'zoom',upd(t){kw(ad,t,sc.s+.05,'rise',.5);
    const k=E.inOut(P(t,sc.s+.3,tC-sc.s-.3));cur.style.left=mix(760,250,k)+'px';cur.style.top=mix(900,560,k)+'px';cur.style.opacity=cl(P(t,sc.s+.2,.2));
    const pr=P(t,tC,.25);btn.style.transform=`scale(${t>=tC?1-.08*Math.sin(Math.PI*pr):1})`;cur.style.transform=`scale(${t>=tC?1-.15*Math.sin(Math.PI*pr):1})`;
    pt.style.strokeDashoffset=L*(1-E.inOut(P(t,tAl-.1,tCo-tAl+.1)));op.style.opacity=cl(P(t,tCo-.1,.3));
    tw.forEach((w,i)=>kw(w,t,i<3?tAl-.05+i*.06:(i<5?tOp-.1+(i-3)*.08:tCo-.15+(i-5)*.08),i>=3&&i<5?'slam':'rise'))},
    cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*50}px)`}};

// 5 · CTA
B.kcta=(sc)=>{const g=sc.seg[0];
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs kick" style="left:90px;top:300px;font-size:32px;color:var(--bs)">${words('SE VOCÊ É EMPRESÁRIO')}</div>
   <div class="abs" style="left:86px;top:370px;font:800 112px/1.02 Sora;letter-spacing:-.055em" id="mk"><div>${letters('MARKETING')}</div><div>${letters('CONECTADO A')}</div><div class="blue glow">${letters('RESULTADOS.')}</div></div>
   <div class="abs" id="sg" style="left:90px;top:780px;display:flex;align-items:center;gap:22px">
     <img src="assets/logo-lk-monograma.png" style="width:74px"><div style="font:700 36px/1.25 Sora"><span style="color:#4DA6FF">Acompanhe a LK</span><br><span style="color:#C9D2DE;font-weight:600">LK Performance Digital</span></div></div></div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const kk=qa('.kick .w'),MK=qa('#mk .ch'),sg=q('#sg');
  const tS=[WT(g,'se'),WT(g,'voce'),WT(g,'e'),WT(g,'empresario')],tM=WT(g,'marketing'),tG=WT(g,'gerar'),tA=WT(g,'acompanha');
  cue(tM-.3,'riser_soft',.3);cue(tM,'hit_soft',.7);cue(tG,'pop_light',.4);cue(tA,'pop',.55);
  return {el,tin:'zoom',tout:'zoom',flash:[tM],upd(t){kk.forEach((w,i)=>kw(w,t,tS[Math.min(i,3)]-.05));
    kl(MK.slice(0,9),t,Math.min(tM-.1,sc.s+1.2),.025,'rise');kl(MK.slice(9,19),t,Math.min(tM+.05,sc.s+1.5),.025,'rise');kl(MK.slice(19),t,tM+.2,.03,'slam');kw(sg,t,tA-.1,'rise',.5)},
    cam:t=>`translateZ(${E.outCubic(P(t,tM,3))*60}px)`}};

B.logo=(sc)=>{const el=$(`<div class="scene"><div class="cam"><img id="lg" class="abs" src="assets/logo-lk-full.png" style="left:50%;top:480px;width:460px;margin-left:-230px"></div></div>`);
  const lg=el.querySelector('#lg');cue(sc.s+.05,'logo',.4);
  return {el,tin:'zoom',upd(t){const e=E.outExpo(P(t,sc.s,.9));lg.style.clipPath=`inset(0 ${(1-e)*100}% 0 0)`;lg.style.filter=`drop-shadow(0 0 ${mix(60,20,e)}px rgba(0,128,255,.8))`}}};
