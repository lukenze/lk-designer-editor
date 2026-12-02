// ═════════ LK-009 · POR TRÁS DO PRINT ═════════
const brl2=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const outQuart=t=>1-Math.pow(1-t,4);
// contador natural: desacelera e trava no valor exato, com pulso de escala no travamento
function counterN(el,t,t0,d,v1,fmt){const p=P(t,t0,d);el.textContent=fmt(t<t0?0:(p>=1?v1:v1*outQuart(p)));
  const k=P(t,t0+d,.35);el.style.transform=`scale(${t<t0+d?1:1+.06*Math.sin(Math.PI*k)})`}
function cueCount(t0,d,n,g=.22,lock='tone_quick'){for(let i=1;i<n;i++){const k=i/n;const p=1-Math.pow(1-k,.25);cue(t0+p*d,'tick',g*(1-k*.5),(i%3)-1,0)}cue(t0+d,lock,.4)}
// painel genérico (sem números, sem texto legível) para o mural do gancho
function fakeCard(i){const acc=rnd(i)>.5?'#0080FF':'#4DA6FF';
  const pts=Array.from({length:9},(_,k)=>`${k*31},${92-Math.round(rnd(i*13+k)*46)-k*6}`).join(' ');
  const bars=Array.from({length:6},(_,k)=>Math.round(26+rnd(i*9+k)*80));
  return `<div class="fc abs" style="width:300px;height:380px;border-radius:22px;background:linear-gradient(180deg,#152035,#0A101B);border:1.5px solid rgba(255,255,255,.09);box-shadow:0 24px 60px rgba(0,0,0,.65);padding:26px;overflow:hidden">
   <div style="height:12px;width:${45+rnd(i+3)*40}%;background:rgba(255,255,255,.2);border-radius:6px"></div>
   <div style="height:32px;width:${40+rnd(i+5)*35}%;background:rgba(255,255,255,.5);border-radius:9px;margin-top:16px"></div>
   <svg width="248" height="100" viewBox="0 0 248 100" style="margin-top:20px"><polyline points="${pts}" fill="none" stroke="${acc}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>
   <div style="display:flex;align-items:flex-end;gap:12px;height:110px;margin-top:16px">${bars.map(v=>`<div style="flex:1;height:${v}px;background:linear-gradient(180deg,${acc},rgba(0,128,255,.12));border-radius:6px"></div>`).join('')}</div></div>`}

// 1 · GANCHO — mural de prints em alta velocidade, disparos de captura, freada e revelação "POR TRÁS"
B.phook=(sc)=>{const g=sc.seg[0];let cards='';for(let i=0;i<24;i++)cards+=fakeCard(i);
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" id="mur" style="left:-140px;top:-240px;width:1360px;height:2400px;transform-origin:680px 1200px">${cards}</div>
   <div class="abs" id="dim" style="left:0;top:0;width:1080px;height:1920px;background:radial-gradient(75% 40% at 50% 40%,rgba(4,6,10,.92),rgba(4,6,10,.6) 70%,rgba(4,6,10,.35))"></div>
   <svg class="abs" id="vf" style="left:330px;top:400px;overflow:visible" width="420" height="520" viewBox="0 0 420 520"><g stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"><path d="M0 70V0h70M350 0h70v70M420 450v70h-70M70 520H0v-70"/></g></svg>
   <div class="abs" id="shut" style="left:0;top:0;width:1080px;height:1920px;background:#EAF4FF;opacity:0"></div>
   <div class="abs" id="tA" style="left:0;right:0;top:560px;text-align:center">
     <div style="font:800 250px/.9 Sora;letter-spacing:-.06em" class="glow">${letters('PRINT')}</div>
     <div style="font:700 64px/1 Sora;letter-spacing:-.02em;margin-top:26px;color:#C9D2DE">${words('de resultado…')}</div></div>
   <div class="abs" id="tB" style="left:0;right:0;top:580px;text-align:center;font:800 132px/.95 Sora;letter-spacing:-.055em">
     <div>${words('TODO MUNDO')}</div><div class="blue glow">${words('MOSTRA.')}</div></div>
   <div class="abs" id="tC" style="left:90px;right:90px;top:330px;text-align:center;font:700 52px/1.15 Sora;letter-spacing:-.02em;color:#C9D2DE">${words('O que quase ninguém mostra…')}</div>
   <div class="abs" id="tD" style="left:0;right:0;top:520px;text-align:center">
     <div style="font:700 60px/1 Sora;letter-spacing:-.02em">${words('é o que está')}</div>
     <div class="blue glow" style="font:800 250px/.86 Sora;letter-spacing:-.06em;margin-top:34px"><div>${letters('POR')}</div><div>${letters('TRÁS')}<span class="ch" id="pd" style="display:inline-block;width:46px;height:46px;border-radius:50%;background:#0080FF;box-shadow:0 0 40px #0080FF;margin-left:14px"></span></div></div></div>
  </div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const mur=q('#mur'),FC=qa('.fc'),dim=q('#dim'),vf=q('#vf'),shut=q('#shut');
  const A=qa('#tA .ch'),Aw=qa('#tA .w'),Bw=qa('#tB .w'),Cw=qa('#tC .w'),Dw=qa('#tD .w'),Dc=qa('#tD .ch');
  const tPr=WT(g,'print'),tRe=WT(g,'resultado'),tTo=WT(g,'todo'),tMu=WT(g,'mundo'),tMo=WT(g,'mostra'),tO=WT(g,'o'),tNi=WT(g,'ninguem'),tMo2=WT(g,'mostra',1),tE=WT(g,'e$'),tPo=WT(g,'por'),tTr=WT(g,'tras'),tDe=WT(g,'dele');
  const SNAP=[tPr,tPr+.95,tPr+1.4],tBrake=tO-.15,dB=1.1,V0=1650;
  const S=t=>t<tBrake?V0*t:V0*tBrake+V0*(Math.min(t-tBrake,dB)-Math.min(t-tBrake,dB)**2/(2*dB));
  cue(0,'hit_soft',.75);cue(0,'whoosh_soft',.55,0,-.4);SNAP.forEach((x,i)=>cue(x,'shutter',i?.6:.9,i==1?2:i==2?-1:0,i==1?.3:i==2?-.3:0));
  cue(tRe,'swish_short',.3,0,.3);cue(tTo,'pop',.55,0,-.3);cue(tMu,'pop_light',.45,2,.3);cue(tMo,'pop',.6,-1);cue(tBrake,'swoosh_up',.35,-3);
  cue(tNi,'tick',.35);cue(tE-.55,'riser_soft',.32);cue(tPo,'hit_soft',.8);cue(tPo+.02,'swell',.3);cue(tDe,'pop_light',.35,3);
  return {el,tout:'whip',flash:[tPo],upd(t){
    // mural: 4 colunas, velocidades diferentes (parallax de feed), freada antes da virada
    const s=S(t);FC.forEach((c,i)=>{const col=i%4,row=Math.floor(i/4),sp=[1,.82,1.12,.9][col];
      const y=(((row*420+col*137-s*sp)%2520)+2520)%2520-300;c.style.left=col*340+'px';c.style.top=y+'px'});
    const kz=E.outExpo(P(t,0,.7)),kt=E.outExpo(P(t,tTo,.6)),kb=E.inOut(P(t,tBrake,dB));
    mur.style.transform=`perspective(1400px) rotateX(${mix(26,18,kz)}deg) rotateZ(${mix(-14,-9,kz)}deg) scale(${mix(1.5,1.05,kz)*mix(1,.8,kt)*mix(1,.92,kb)})`;
    mur.style.filter=`blur(${mix(5,0,kz)+kb*7}px) brightness(${mix(1,.55,kb)})`;
    dim.style.opacity=mix(.55,1,kb)*cl(P(t,tPr-.2,.3)+.4);
    // disparos de captura: clarão curto + cantos do visor
    let f=0;SNAP.forEach(x=>{if(t>=x)f=Math.max(f,1-P(t,x,.16))});shut.style.opacity=f*.42;
    const vk=SNAP.reduce((a,x)=>t>=x-.05&&t<x+.32?Math.max(a,1-P(t,x,.32)):a,0);vf.style.opacity=vk;vf.style.transform=`scale(${mix(1,1.12,vk)})`;
    // tipografia
    kl(A,t,tPr,.045,'slam');Aw.forEach((w,i)=>kw(w,t,tRe+i*.08));
    if(t>=tTo-.12){[...A,...Aw].forEach(e=>out(e,t,tTo-.12,.22,-60))}
    Bw.forEach((w,i)=>kw(w,t,[tTo,tMu,tMo][i],i==2?'slam':'rise',.35));if(t>=tBrake)Bw.forEach(w=>out(w,t,tBrake,.3,-80));
    Cw.forEach((w,i)=>kw(w,t,tO+i*.16,'rise'));
    if(t>=tE-.05)Cw.forEach(w=>{w.style.opacity=(+w.style.opacity)*mix(1,.5,P(t,tE-.05,.3))});
    Dw.forEach((w,i)=>kw(w,t,tE+i*.07));kl(Dc.slice(0,3),t,tPo,.04,'slam');kl(Dc.slice(3,7),t,tTr,.04,'slam');
    const pd=q('#pd');kw(pd,t,tDe,'pop',.4);if(t>tDe+.4)pd.style.transform=`scale(${1+.12*Math.sin((t-tDe)*6)})`},
    cam:t=>`translateZ(${E.outCubic(P(t,tPo,1.5))*60}px)`}};

// 2 · DOR — investimento todo mês, vendas sem resposta
B.pdor=(sc)=>{const g=sc.seg[0];const M=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO'];
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" style="left:90px;right:90px;top:300px"><div class="kick" style="font-size:30px;color:var(--bs)">${words('TODO MÊS')}</div>
     <div id="hd" style="font:800 92px/1.02 Sora;letter-spacing:-.045em;margin-top:20px">${words('INVESTINDO EM ANÚNCIO')}</div></div>
   <div class="abs" id="row" style="left:0;top:610px;height:320px;width:2400px">${M.map((m,i)=>`<div class="abs card mc" style="left:${90+i*250}px;top:0;width:220px;height:300px;padding:24px">
     <div style="font:700 28px/1 Sora;color:#C9D2DE;letter-spacing:.12em">${m}</div>
     <div style="font:600 18px/1 InterE;color:var(--mute);margin-top:30px;letter-spacing:.1em">ANÚNCIOS</div>
     <div style="height:14px;border-radius:7px;background:rgba(255,255,255,.08);margin-top:12px;overflow:hidden"><div class="bar" style="height:100%;width:0;background:#0080FF;box-shadow:0 0 18px #0080FF"></div></div>
     <div style="font:600 18px/1 InterE;color:var(--mute);margin-top:34px;letter-spacing:.1em">VENDAS</div>
     <div class="q" style="font:800 72px/1 Sora;margin-top:10px;opacity:0">?</div></div>`).join('')}</div>
   <div class="abs" style="left:90px;right:90px;top:950px;font:700 62px/1.05 Sora;letter-spacing:-.03em;color:#C9D2DE" id="ft">${words('sem saber o que gera')} <span class="w blue glow" style="font-weight:800">VENDA?</span></div></div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const kk=qa('.kick .w'),hd=qa('#hd .w'),row=q('#row'),MC=qa('.mc'),BAR=qa('.bar'),Q=qa('.q'),ft=qa('#ft .w');
  const tIn=WT(g,'investindo'),tAn=WT(g,'anuncio'),tTo=WT(g,'todo'),tMe=WT(g,'mes'),tSe=WT(g,'sem'),tSa=WT(g,'saber'),tO=WT(g,'o'),tQ=WT(g,'que'),tGe=WT(g,'gera'),tVe=WT(g,'venda');
  const tBar=i=>tIn+i*.32,tQm=i=>tSe+i*.12;
  for(let i=0;i<6;i++)cue(tBar(i),'click_soft',.4,i%3,(i-2.5)*.15);cue(tSe,'glitch',.4);for(let i=0;i<5;i++)cue(tQm(i)+.02,'tick',.2,i,0);cue(tVe,'glitch',.5,-2);cue(tVe,'pop',.5);
  return {el,tin:'whip',tout:'whip',upd(t){
    kw(hd[0],t,tIn,'left');kw(hd[1],t,tAn-.12,'left');kw(hd[2],t,tAn,'left');kk.forEach((w,i)=>kw(w,t,[tTo,tMe][i]));
    row.style.transform=`translateX(${-(t-sc.s)*120}px)`;
    MC.forEach((c,i)=>{kw(c,t,sc.s+.05+i*.06,'rise',.5)});
    BAR.forEach((b,i)=>{b.style.width=(E.outCubic(P(t,tBar(i),.5))*mix(70,92,rnd(i)))+'%'});
    Q.forEach((x,i)=>{const p=P(t,tQm(i),.3);x.style.opacity=t<tQm(i)?0:1;const gl=t>=tQm(i)&&t<tQm(i)+.25||t>=tVe&&t<tVe+.25;
      x.style.transform=`translate(${gl?(rnd(Math.floor(t*30)+i)-.5)*14:0}px,0) scale(${mix(1.6,1,E.outExpo(p))})`;
      x.style.textShadow=gl?'-5px 0 rgba(255,40,80,.8),5px 0 rgba(0,160,255,.9)':'0 0 30px rgba(0,128,255,.5)';x.style.color=t>=tVe?'#4DA6FF':'#fff'});
    ft.forEach((w,i)=>kw(w,t,[tSe,tSa,tO,tQ,tGe,tVe][i],i==5?'slam':'rise'))},
    cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*50}px) rotateY(${mix(-3,3,P(t,sc.s,sc.e-sc.s))}deg)`}};

// 3 · PROVA — print real anonimizado (v2), indicadores no mesmo período, ROAS em destaque
B.pprova=(sc)=>{const [g1,g2,g3]=sc.seg;sc.e+=.06;
  const IW=1800,IH=830,s0=1000/IW,CY=650;
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" style="left:0;top:0;width:1080px;height:1920px;perspective:1600px"><div class="abs" id="pw" style="left:${540-IW/2}px;top:${CY-IH/2}px;width:${IW}px;height:${IH}px;transform-origin:${IW/2}px ${IH/2}px">
     <img src="assets/prova_print_v2.png" style="width:${IW}px;height:${IH}px;display:block;border-radius:16px;box-shadow:0 60px 160px rgba(0,0,0,.85),0 0 0 3px rgba(255,255,255,.08)">
     <div class="abs" style="left:0;top:0;width:${IW}px;height:${IH}px;border-radius:16px;background:linear-gradient(115deg,rgba(255,255,255,.06),rgba(255,255,255,0) 32%);pointer-events:none"></div>
     <div class="abs" id="spot" style="left:-14px;top:186px;width:1344px;height:120px;border-radius:20px;box-shadow:0 0 0 5000px rgba(2,4,8,.74);opacity:0"></div>
     <svg class="abs" style="left:-70px;top:140px;overflow:visible" width="1460" height="220"><path id="circ" pathLength="1" d="M 60 80 C 330 -6, 1120 -16, 1400 52 C 1490 78, 1460 178, 1210 196 C 900 220, 300 214, 84 174 C -26 152, -10 76, 150 44" fill="none" stroke="#4DA6FF" stroke-width="10" stroke-linecap="round" style="filter:drop-shadow(0 0 10px rgba(0,128,255,.8))"/></svg>
     <div class="abs" id="note" style="left:30px;top:330px;opacity:0"><div style="width:1.4px;height:46px;background:rgba(201,210,222,.6);margin-left:60px"></div>
       <div style="font:400 27px/1.2 InterE;color:rgba(201,210,222,.62);white-space:nowrap;margin-top:6px">no painel: Faturamento Líquido · não é lucro</div></div>
   </div></div>
   <div class="abs" id="badge" style="left:90px;top:300px;display:flex;align-items:center;gap:16px;font:700 28px/1 Sora;letter-spacing:.2em">
     <span id="live" style="width:18px;height:18px;border-radius:50%;background:#0080FF;box-shadow:0 0 18px #0080FF"></span><span class="w">PAINEL&nbsp;REAL</span><span class="w" style="color:var(--mute)">·&nbsp;CLIENTE&nbsp;LK</span></div>
   <div class="abs" id="pc" style="left:0;top:0;width:1080px;height:1100px">
     <div class="abs kick" id="per" style="left:130px;top:296px;font-size:24px;color:var(--bs);letter-spacing:.16em">${words('NO MESMO PERÍODO REGISTRADO NO PAINEL')}</div>
     <svg class="abs" style="left:70px;top:345px;overflow:visible" width="60" height="570"><path id="brk" pathLength="1" d="M44 4 H14 V566 H44" fill="none" stroke="#4DA6FF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
     <div class="abs card" id="c1" style="left:130px;top:345px;width:860px;height:228px;padding:30px 40px">
       <div class="kick" style="font-size:24px;letter-spacing:.16em">INVESTIMENTO EM ANÚNCIOS</div>
       <div id="v1" style="font:800 96px/1 Sora;letter-spacing:-.045em;margin-top:18px;transform-origin:0 50%;font-variant-numeric:tabular-nums">R$ 0,00</div>
       <div style="font:500 21px/1 InterE;color:rgba(139,151,168,.9);margin-top:16px">no painel: Gastos com anúncios</div></div>
     <div class="abs card" id="c2" style="left:130px;top:597px;width:860px;height:318px;padding:30px 40px;border-color:rgba(0,128,255,.55);box-shadow:0 0 70px rgba(0,128,255,.18),0 30px 80px -20px rgba(0,0,0,.8)">
       <div class="kick" style="font-size:24px;letter-spacing:.16em;color:var(--bs)">FATURAMENTO REGISTRADO</div>
       <div id="v2" class="blue glow" style="font:800 120px/1 Sora;letter-spacing:-.05em;margin-top:22px;transform-origin:0 50%;font-variant-numeric:tabular-nums">R$ 0,00</div>
       <div style="font:500 21px/1 InterE;color:rgba(139,151,168,.9);margin-top:16px">no painel: Faturamento Líquido</div>
       <div id="org" style="font:500 24px/1 InterE;color:#AEB8C6;margin-top:14px">O faturamento inclui todas as origens de venda.</div></div>
   </div>
   <div class="abs" id="eq" style="left:0;right:0;top:330px;text-align:center">
     <div style="display:flex;justify-content:center;align-items:center;gap:26px;font:800 58px/1 Sora;letter-spacing:-.035em;color:#C9D2DE">
       <span class="w" id="e1">R$&nbsp;14.528,17</span><span class="w blue" id="ed" style="font-size:70px">÷</span><span class="w" id="e2">R$&nbsp;2.993,81</span></div>
     <div class="kick w" style="font-size:34px;letter-spacing:.24em;margin-top:70px;color:#fff">ROAS <span class="blue">REGISTRADO</span></div>
     <div id="rv" class="blue glow" style="font:800 300px/.9 Sora;letter-spacing:-.06em;margin-top:20px;font-variant-numeric:tabular-nums;display:inline-block">0,00</div>
     <div class="w" id="def" style="font:500 30px/1.3 InterE;color:#AEB8C6;margin-top:26px">faturamento registrado ÷ investimento em anúncios</div></div>
   <div class="abs" id="foot" style="left:76px;right:76px;top:960px;font:400 20px/1.38 InterE;color:rgba(184,194,208,.92);background:rgba(4,6,10,.74);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:13px 18px">
     Faturamento registrado = indicador “Faturamento Líquido” do painel de vendas do cliente (não representa lucro), no mesmo período registrado no painel, incluindo todas as origens de venda. ROAS = faturamento registrado ÷ investimento em anúncios. Empresa e produtos ocultados com autorização do cliente. Resultados variam conforme cada negócio.</div>
  </div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const pw=q('#pw'),spot=q('#spot'),circ=q('#circ'),note=q('#note'),bw=qa('#badge .w'),live=q('#live'),pc=q('#pc'),per=qa('#per .w'),brk=q('#brk'),c1=q('#c1'),c2=q('#c2'),v1=q('#v1'),v2=q('#v2'),org=q('#org');
  const eq=q('#eq'),eqw=qa('#eq .w'),e1=q('#e1'),ed=q('#ed'),e2=q('#e2'),rv=q('#rv'),def=q('#def'),foot=q('#foot');
  circ.style.strokeDasharray=1;brk.style.strokeDasharray=1;
  const tEs=WT(g1,'este'),tPa=WT(g1,'painel'),tRe=WT(g1,'real'),tCl=WT(g1,'cliente'),tLK=WT(g1,'lk');
  const tCe=WT(g2,'cerca'),tTr=WT(g2,'tres'),tInv=WT(g2,'investidos'),tAn=WT(g2,'anuncios'),tE=WT(g2,'e$'),tCa=WT(g2,'catorze'),tRs=WT(g2,'reais',1),tFa=WT(g2,'faturamento'),tNo=WT(g2,'no'),tMe=WT(g2,'mesmo'),tPe=WT(g2,'periodo'),tRg=WT(g2,'registrado'),tNo2=WT(g2,'no',1),tPn=WT(g2,'painel'),endB=TL.segs[g2].e;
  const tUm=WT(g3,'um'),tRo=WT(g3,'roas'),tRgs=WT(g3,'registrado'),tQu=WT(g3,'quatro'),tCi=WT(g3,'cinco'),endC=TL.segs[g3].e;
  const tPush=tCl-.15,tB=tCe-.25,tC=endB+.05,tOut=endC+.15;
  const d1=Math.max(1.2,tInv+.25-tTr),d2=Math.max(1.3,tRs+.2-tCa),dR=tCi+.12-tQu;
  // sons
  cue(sc.s-.05,'ui_zoom',.45);cue(tRe,'pop_light',.4);cue(tPush,'whoosh_soft',.35,0,.3);cue(tPush+.3,'swish_short',.35,2,.2);
  cue(tB,'whoosh_soft',.35,0,-.3);cue(tCe,'pop_light',.4,0,-.2);cueCount(tTr,d1,12);cue(tE,'pop',.45,2,.2);cueCount(tCa,d2,14,.24,'tone_ok');
  cue(tMe-.05,'swish_short',.32,3,-.2);cue(tPe,'click_soft',.45);
  cue(tC,'whoosh_soft',.35);cue(tRo-.05,'pop',.5);cue(tRgs,'pop_light',.4,2);cue(tQu-.25,'riser_soft',.3);cue(tQu,'hit_soft',.55);cueCount(tQu,dR,10,.2,'tone_ok');cue(tOut,'swoosh_up',.3,-2);
  return {el,tin:'whip',tout:'none',flash:[],upd(t){
    // ── print: entrada 3D → push-in na linha dos 3 indicadores → recua como fundo → volta ao centro para o giro
    const ke=E.outExpo(P(t,sc.s,1.3)),kp=E.inOut(P(t,tPush,.9)),kb=E.inOut(P(t,tB,.7)),ko=E.inOut(P(t,tOut,.6));
    let s=mix(s0*.55,s0,ke),rx=mix(32,5,ke),ry=mix(-26,-5,ke),tx=0,ty=mix(260,0,ke);
    const sP=.78,txP=(900-658)*sP,tyP=560-CY+(415-245)*sP;
    s=mix(s,sP,kp);tx=mix(tx,txP,kp);ty=mix(ty,tyP,kp);rx=mix(rx,0,kp);ry=mix(ry,0,kp);
    s=mix(s,s0*.82,kb);tx=mix(tx,0,kb);ty=mix(ty,-40,kb);rx=mix(rx,8,kb);ry=mix(ry,0,kb);
    s=mix(s,s0,ko);ty=mix(ty,0,ko);rx=mix(rx,0,ko);
    pw.style.transform=`translate(${tx}px,${ty}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;
    pw.style.opacity=Math.min(1,cl(P(t,sc.s-.1,.3))*(t<tOut?mix(1,.16,kb):mix(.16,1,ko)));
    pw.style.filter=`blur(${t<tOut?kb*7:mix(7,0,ko)}px)`;
    spot.style.opacity=cl(P(t,tPush+.1,.45))*(1-kb);circ.style.strokeDashoffset=1-E.inOut(P(t,tPush+.35,.7));circ.style.opacity=1-kb;
    note.style.opacity=.999*cl(P(t,tLK+.05,.4))*(1-cl(P(t,tB-.35,.3)));
    bw.forEach((w,i)=>kw(w,t,[tPa,tCl][i]));live.style.opacity=t<tPa?0:.55+.45*Math.sin(t*7);
    const kbOut=cl(P(t,tB,.3));q('#badge').style.opacity=1-kbOut;
    // ── indicadores: cards lado a lado no tempo, sem seta de causa
    const kcOut=E.inCubic(P(t,tC,.4));pc.style.opacity=1-kcOut;pc.style.transform=`translateY(${-kcOut*60}px) scale(${mix(1,.92,kcOut)})`;pc.style.filter=`blur(${kcOut*8}px)`;
    kw(c1,t,tCe-.1,'rise',.55);if(t>=tCe-.1)c1.style.transform+=` scale(${mix(.86,1,E.outExpo(P(t,tCe-.1,.6)))})`;
    kw(c2,t,tE-.1,'rise',.55);if(t>=tE-.1)c2.style.transform+=` scale(${mix(.86,1,E.outExpo(P(t,tE-.1,.6)))})`;
    counterN(v1,t,tTr,d1,2993.81,brl2);counterN(v2,t,tCa,d2,14528.17,brl2);org.style.opacity=E.outCubic(P(t,tFa,.5));
    brk.style.strokeDashoffset=1-E.inOut(P(t,tMe-.05,.6));const pt=[tNo,tMe,tPe,tRg,tNo2,tPn];per.forEach((w,i)=>kw(w,t,pt[Math.min(i,5)]-.04));
    // ── ROAS: a conta se forma e o 4,85 cresce como maior elemento
    eq.style.opacity=t<tC?0:1-E.inCubic(P(t,tOut,.4));if(t>=tOut)eq.style.filter=`blur(${P(t,tOut,.4)*10}px)`;else eq.style.filter='none';
    kw(e1,t,tC,'left',.5);kw(e2,t,tC+.1,'right',.5);kw(ed,t,tRo-.05,'pop',.4);kw(eqw[3],t,tRgs-.1,'rise');kw(def,t,tCi-.2,'fade',.6);
    const pr=P(t,tQu,dR);rv.textContent=(t<tQu?0:pr>=1?4.85:4.85*outQuart(pr)).toFixed(2).replace('.',',');
    if(t<tQu-.05){rv.style.opacity=0}else{const e=E.outExpo(P(t,tQu-.05,.45));rv.style.opacity=cl(e*2);rv.style.filter=`blur(${(1-e)*14}px)`;
      const lk=P(t,tQu+dR,.4);rv.style.transform=`scale(${mix(1.35,1,e)*(1+.05*Math.sin(Math.PI*lk))})`;rv.style.textShadow=`0 0 ${mix(70,130,Math.sin(Math.PI*lk))}px rgba(0,128,255,.75)`}
    foot.style.opacity=.999*cl(P(t,tPa,.6))*(1-cl(P(t,tOut+.1,.4)))},
    cam:t=>`translateZ(${Math.sin(t*.6)*12}px) rotateY(${Math.sin(t*.35)*1.5}deg)`}};

// 4 · POR TRÁS — o print gira 180° e revela a operação (linha do tempo de etapas)
B.pback=(sc)=>{const g=sc.seg[0];
  const ST=[['estrategia','ESTRATÉGIA'],['pixel','PIXEL E RASTREAMENTO'],['campanhas','CAMPANHAS COM DADOS'],['funil','FUNIL E QUALIFICAÇÃO'],['suporte','SUPORTE AO COMERCIAL']];
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" id="fl" style="left:40px;top:419px;width:1000px;height:461px;transform-style:preserve-3d">
     <div class="abs" style="left:0;top:0;width:100%;height:100%;backface-visibility:hidden;-webkit-backface-visibility:hidden"><img src="assets/prova_print_v2.png" style="width:100%;height:100%;display:block;border-radius:9px;box-shadow:0 60px 160px rgba(0,0,0,.85)"></div>
     <div class="abs" id="fb" style="left:0;top:0;width:100%;height:100%;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:rotateY(180deg);border-radius:28px;background:linear-gradient(160deg,#0F2B4D,#081220 62%);border:1.5px solid rgba(77,166,255,.5);box-shadow:0 0 90px rgba(0,128,255,.28),inset 0 1px 0 rgba(255,255,255,.12)"></div></div>
   <div class="abs" id="tlw" style="left:110px;right:90px;top:300px;height:740px">
     <div class="kick" style="font-size:28px;color:var(--bs);letter-spacing:.22em">${words('POR TRÁS DO PAINEL')}</div>
     <div class="abs" style="left:38px;top:140px;width:4px;height:560px;background:rgba(255,255,255,.1);border-radius:2px"><div id="prog" style="width:100%;height:0;background:#0080FF;box-shadow:0 0 16px #0080FF;border-radius:2px"></div></div>
     ${ST.map(([k,tx],i)=>`<div class="abs stp" style="left:0;top:${100+i*140}px;display:flex;align-items:center;gap:30px;white-space:nowrap"><div class="nd" style="width:80px;height:80px;border-radius:50%;border:3px solid rgba(255,255,255,.2);background:#0A1220;display:grid;place-items:center;font:700 26px/1 Sora;color:var(--mute);flex:none">0${i+1}</div><div class="sl" style="font:800 52px/1 Sora;letter-spacing:-.03em;color:rgba(255,255,255,.3);transform-origin:0 50%">${tx}</div></div>`).join('')}
     <div class="dot" id="dt" style="width:28px;height:28px;margin:-14px 0 0 -14px"></div></div>
  </div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const fl=q('#fl'),tlw=q('#tlw'),kk=qa('#tlw .kick .w'),stp=qa('.stp'),nd=qa('.nd'),sl=qa('.sl'),prog=q('#prog'),dt=q('#dt');
  const tAg=WT(g,'agora'),tPo=WT(g,'por'),tTr=WT(g,'tras'),tDe=WT(g,'desse'),tPa=WT(g,'painel');const T=ST.map(([k])=>WT(g,k));
  const tF=tAg-.02,dF=.75,tX=tF+dF-.05,dX=.6,Y=i=>140+i*140;
  cue(tF-.1,'whoosh_soft',.55,-1,0);cue(tF+dF*.55,'slide_click',.55);cue(tF+dF,'hit_soft',.45);cue(tX+.15,'swoosh_up',.3,2);
  [tPo,tTr,tDe,tPa].forEach((x,i)=>cue(x,'tick',.3,i));T.forEach((x,i)=>{cue(x,'click',.5,i*2,0);cue(x+.03,'tone_quick',.22,i*2)});
  return {el,tin:'none',tout:'zoom',upd(t){
    const kf=E.inOut(P(t,tF,dF)),kx=E.inOut(P(t,tX,dX));
    const L=mix(40,60,kx),Tp=mix(419,262,kx),Wd=mix(1000,960,kx),Ht=mix(461,820,kx);
    fl.style.left=L+'px';fl.style.top=Tp+'px';fl.style.width=Wd+'px';fl.style.height=Ht+'px';
    fl.style.transform=`translateZ(${Math.sin(Math.PI*kf)*-260}px) rotateY(${kf*180}deg) rotateX(${Math.sin(Math.PI*kf)*6}deg)`;
    tlw.style.opacity=cl(P(t,tX+.3,.3));kk.forEach((w,i)=>kw(w,t,[tPo,tTr,tDe,tPa][i]));
    stp.forEach((s,i)=>kw(s,t,tPa+.1+i*.09,'rise',.45));
    let y=Y(0),act=-1;T.forEach((x,i)=>{if(t>=x)act=i});
    if(act>=0){const nx=Math.min(4,act+1);y=act<4&&t>T[nx]-.4?mix(Y(act),Y(nx),E.inOut(P(t,T[nx]-.4,.4))):Y(act)}
    prog.style.height=(act<0?0:y-140)+'px';dt.style.left='40px';dt.style.top=y+'px';dt.style.opacity=act<0?0:1;
    nd.forEach((n,i)=>{const on=t>=T[i],p=E.outBack(P(t,T[i],.4));n.style.background=on?'#0080FF':'#0A1220';n.style.borderColor=on?'#4DA6FF':'rgba(255,255,255,.2)';n.style.color=on?'#fff':'';
      n.style.boxShadow=on?`0 0 ${i===act?40:18}px rgba(0,128,255,${i===act?.9:.5})`:'none';n.style.transform=`scale(${on?mix(1.3,1,p):1})`;
      sl[i].style.color=on?(i===act?'#fff':'rgba(255,255,255,.78)'):'rgba(255,255,255,.3)';sl[i].style.transform=`scale(${i===act?mix(1.08,1.03,P(t,T[i],.5)):1})`;
      sl[i].style.textShadow=i===act?'0 0 40px rgba(0,128,255,.6)':'none'})},
    cam:t=>`translateZ(${E.outCubic(P(t,tX,2.5))*30}px) rotateY(${Math.sin(t*.45)*2}deg)`}};

// 5 · DIFERENCIAÇÃO — riscos de marcador e "É OPERAÇÃO."
B.pdif=(sc)=>{const g=sc.seg[0];
  const strike=`<svg class="abs stk" style="left:-16px;top:38%;width:calc(100% + 32px);height:40px;overflow:visible;clip-path:inset(-20px 100% -20px -20px)" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 24 C 18 16, 40 30, 62 19 S 90 22, 100 15" stroke="#0080FF" stroke-width="11" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 10px rgba(0,128,255,.7))"/></svg>`;
  const el=$(`<div class="scene"><div class="cam">
   <div class="abs" id="pre" style="left:90px;right:90px;top:330px;font:800 96px/1 Sora;letter-spacing:-.045em;color:#C9D2DE;white-space:nowrap">
     <div><div class="ln" style="position:relative;display:inline-block">${words('NÃO É SORTE.')}${strike}</div></div>
     <div style="margin-top:56px"><div class="ln" style="position:relative;display:inline-block">${words('NEM UM ANÚNCIO')}${strike}</div></div>
     <div style="margin-top:14px"><div class="ln" style="position:relative;display:inline-block">${words('ISOLADO.')}${strike}</div></div></div>
   <div class="dot" id="dt"></div>
   <div class="abs" id="op" style="left:0;right:0;top:520px;text-align:center"><div class="kick" style="font-size:46px;color:#fff;letter-spacing:.3em"><span class="w">É</span></div>
     <div class="blue glow" style="font:800 150px/1 Sora;letter-spacing:-.06em;margin-top:24px" id="opw">${letters('OPERAÇÃO.')}</div></div></div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];
  const pre=q('#pre'),pw=qa('#pre .w'),st=qa('.stk'),dt=q('#dt'),ew=q('#op .w'),oc=qa('#opw .ch'),opw=q('#opw');
  
  const S=TL.segs[g].words,tSo=WT(g,'sorte'),tIs=WT(g,'isolado'),tE=WT(g,'e$',1),tOp=WT(g,'operacao');
  const tw=[0,1,2,3,4,5,6].map(i=>S[Math.min(i,S.length-1)].s);
  const tS=[tSo+.38,WT(g,'anuncio')+.3,tIs+.38];
  tS.forEach((x,i)=>cue(x,'swoosh_short',.4,[0,2,-1][i],[-.3,.2,.3][i]));cue(tOp-.75,'riser_soft',.35);cue(tOp,'hit_soft',.85);cue(tOp+.02,'swell',.35);
  return {el,tin:'whip',tout:'zoom',flash:[tOp],upd(t){
    pw.forEach((w,i)=>kw(w,t,tw[i],'rise',.35));st.forEach((p,i)=>{p.style.opacity=t>tS[i]?1:0;p.style.clipPath=`inset(-20px ${(1-E.outCubic(P(t,tS[i],.32)))*100}% -20px -20px)`});
    const ko=E.inCubic(P(t,tE-.2,.3));pre.style.opacity=1-ko;pre.style.filter=`blur(${ko*12}px)`;pre.style.transform=`translateY(${-ko*80}px)`;
    if(t<tE-.2)pw.forEach((w,i)=>{if(t>tS[i<3?0:i<6?1:2]+.3)w.style.color='rgba(201,210,222,.55)';else w.style.color=''});
    const kd=E.inCubic(P(t,tOp-.6,.6)),kx=E.outExpo(P(t,tOp,.6));dt.style.left='540px';dt.style.top=mix(1080,640,kd)+'px';
    if(t<tOp){dt.style.background='#0080FF';dt.style.border='none';dt.style.transform=`scale(${mix(.5,1.1,kd)})`;dt.style.opacity=cl(P(t,tOp-.6,.15))}
    else{dt.style.background='transparent';dt.style.border='3px solid #4DA6FF';dt.style.transform=`scale(${mix(1.1,32,kx)})`;dt.style.opacity=1-P(t,tOp,.6)}
    kw(ew,t,tE,'rise',.3);kl(oc,t,tOp,.03,'slam');opw.style.textShadow=`0 0 ${mix(150,70,P(t,tOp,1.3))}px rgba(0,128,255,${mix(1,.7,P(t,tOp,1.3))})`},
    cam:t=>t<tOp?`translateZ(${P(t,sc.s,tOp-sc.s)*40}px)`:`translateZ(${40+E.outCubic(P(t,tOp,2))*60}px)`}};
