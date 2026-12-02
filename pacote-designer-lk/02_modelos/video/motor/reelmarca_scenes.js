// ═════════ REEL HQ · "Por que algumas marcas são impossíveis de esquecer?" ═════════
// Personagem original (consumidora) + marca fictícia original (moro café). Reaproveita painel()/painelMov()/STAR/BANG/SFXT do reel HQ.
function consSlot(el,sel){const g=el.querySelector(sel);let k='';return (expr,o={})=>{const t=window.__t||0,bl=((t+(o.ph||0))%3.4)<.12,tl=(o.tilt||0)+Math.sin(t*1.4)*2.2,dy=Math.sin(t*2.2)*4;
  const key=expr+JSON.stringify(o)+bl+tl.toFixed(1)+dy.toFixed(1);if(key!==k){g.innerHTML=`<g transform="translate(0 ${dy})">${cons(expr,{...o,blink:bl,tilt:tl})}</g>`;k=key}}}
const popT=(node,x,y,p,rot=0)=>node.setAttribute('transform',`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.001,p)})`);
const CUP=`<g><path d="M-70,-90 L70,-90 L56,90 Q0,104 -56,90 Z" fill="#F4F7FB" stroke="#0A0D14" stroke-width="7" stroke-linejoin="round"/><rect x="-80" y="-112" width="160" height="26" rx="10" fill="#2A1D18" stroke="#0A0D14" stroke-width="6"/>
  <rect x="-64" y="-30" width="128" height="74" fill="${MORO}" stroke="#0A0D14" stroke-width="5"/><g transform="translate(0 6)">${moroSym(26,4)}</g></g>`;
const PHONEPOST=`<g><rect x="-110" y="-190" width="220" height="380" rx="30" fill="#0B1220" stroke="#0A0D14" stroke-width="8"/><rect x="-94" y="-170" width="188" height="340" rx="16" fill="#F4F7FB"/>
  <g transform="translate(-66 -142)">${moroSym(14,3)}</g><rect x="-44" y="-150" width="80" height="10" rx="5" fill="#0A0D14" opacity=".6"/>
  <rect x="-94" y="-120" width="188" height="188" fill="${MORO}"/><g transform="translate(0 -26)">${moroSym(52,5)}</g>
  <rect x="-80" y="84" width="120" height="10" rx="5" fill="#0A0D14" opacity=".5"/><rect x="-80" y="104" width="80" height="10" rx="5" fill="#0A0D14" opacity=".3"/></g>`;
const STORE=`<g><rect x="-170" y="-120" width="340" height="240" fill="#F4F7FB" stroke="#0A0D14" stroke-width="7"/><rect x="-170" y="-120" width="340" height="70" fill="${MORO}" stroke="#0A0D14" stroke-width="7"/>
  <g transform="translate(-60 -85) scale(.55)">${moroLogo(1)}</g>
  <rect x="-140" y="-30" width="120" height="150" fill="#1B2A44" stroke="#0A0D14" stroke-width="6"/><rect x="10" y="-30" width="130" height="90" fill="#9FD0FF" stroke="#0A0D14" stroke-width="6"/>
  ${[0,1,2,3,4,5].map(i=>`<path d="M${-170+i*57},-50 L${-142+i*57},-24 L${-113+i*57},-50Z" fill="${i%2?'#F4F7FB':MORO}" stroke="#0A0D14" stroke-width="4"/>`).join('')}</g>`;
const PROFILE=`<g><rect x="-150" y="-150" width="300" height="300" rx="26" fill="#F4F7FB" stroke="#0A0D14" stroke-width="7"/>
  <g transform="translate(-90 -92)"><circle r="40" fill="none" stroke="${MORO}" stroke-width="6"/>${moroSym(32,3)}</g>
  <rect x="-36" y="-110" width="140" height="14" rx="7" fill="#0A0D14"/><rect x="-36" y="-84" width="96" height="10" rx="5" fill="#0A0D14" opacity=".4"/>
  ${[0,1,2,3,4,5].map(i=>`<rect x="${-130+(i%3)*88}" y="${-26+Math.floor(i/3)*86}" width="80" height="80" fill="${i%2?MORO:'#FFD2BC'}" stroke="#0A0D14" stroke-width="3"/>`).join('')}
  ${[0,2,4].map(i=>`<g transform="translate(${-90+(i%3)*88} ${14+Math.floor(i/3)*86})">${moroSym(18,2)}</g>`).join('')}</g>`;

// 1 · HOOK — o símbolo é reconhecido antes do nome
B.mk1=(sc)=>{const g=sc.seg[0];
  const el=$(`<div class="scene"><div class="cam">${painel('m1','#123461',`
    <rect x="60" y="760" width="960" height="320" fill="#0B2244"/><rect x="60" y="760" width="960" height="320" fill="url(#ht)"/>
    <g id="st" transform="translate(720 600)">${STORE}</g>
    <g id="ch" transform="translate(300 860) scale(1.05)"></g>
    ${BANG('bg1',300,560)}`)}</div></div>`);
  const q=s=>el.querySelector(s);const ch=consSlot(el,'#ch'),st=q('#st'),bg=q('#bg1');
  const wm=st.querySelectorAll('text');
  const tR=WT(g,'reconhece'),tA=WT(g,'antes'),tN=WT(g,'nome');
  cue(0.02,'pop',.6);cue(tR,'pop',.55);cue(tR+.02,'tone_quick',.3);cue(tN,'swish_short',.3);
  return {el,tin:'none',tout:'whip',upd(t){window.__t=t;ch(t<tR?'curiosa':'reconhece',{gaze:[1,-.6]});painelMov(el,t,sc);
    const k=E.inOut(P(t,0,sc.e));st.setAttribute('transform',`translate(${mix(760,700,k)} ${mix(620,590,k)}) scale(${mix(1,1.18,k)})`);
    wm.forEach(w=>w.style.filter=t<tN+.4?'blur(9px)':'blur(9px)');
    const p=E.outBack(P(t,tR,.3));bg.setAttribute('opacity',t<tR?0:cl(1.6-P(t,tR+1.5,.4)));bg.setAttribute('transform',`translate(300 ${560-p*8}) scale(${Math.max(.001,p)})`)},
    cam:t=>`scale(${mix(1,1.05,P(t,sc.s,sc.e-sc.s))})`}};

// 2 · cor, formato, embalagem, frase → a mente reconhece
B.mk2=(sc)=>{const g=sc.seg[0];
  const el=$(`<div class="scene"><div class="cam">${painel('m2','#0E2A52',`
    <g id="ph">${[[300,455],[780,455],[300,865],[780,865]].map(([x,y])=>`<g class="phc" transform="translate(${x} ${y})"><rect x="-225" y="-195" width="450" height="390" fill="#0B2244" stroke="#4DA6FF" stroke-opacity=".5" stroke-width="5" stroke-dasharray="18 12"/><text y="40" text-anchor="middle" font-family="Sora" font-weight="800" font-size="150" fill="#4DA6FF" fill-opacity=".35">?</text></g>`).join('')}</g>
    <g id="grid">
     <g class="cel" data-x="300" data-y="455"><rect x="-225" y="-195" width="450" height="390" fill="#0B2244" stroke="#0A0D14" stroke-width="7"/><circle r="130" fill="${MORO}" stroke="#0A0D14" stroke-width="7"/><text y="170" text-anchor="middle" font-family="Sora" font-weight="800" font-size="30" fill="#fff" letter-spacing="4">COR</text></g>
     <g class="cel" data-x="780" data-y="455"><rect x="-225" y="-195" width="450" height="390" fill="#0B2244" stroke="#0A0D14" stroke-width="7"/><g transform="scale(2.1)"><circle r="56" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/></g><g transform="scale(1.9)">${moroSym(52,0).replace(`fill="${MORO}"`,'fill="none"')}</g><text y="170" text-anchor="middle" font-family="Sora" font-weight="800" font-size="30" fill="#fff" letter-spacing="4">FORMATO</text></g>
     <g class="cel" data-x="300" data-y="865"><rect x="-225" y="-195" width="450" height="390" fill="#0B2244" stroke="#0A0D14" stroke-width="7"/><g transform="translate(0 -14) scale(1.05)">${CUP}</g><text y="170" text-anchor="middle" font-family="Sora" font-weight="800" font-size="30" fill="#fff" letter-spacing="4">EMBALAGEM</text></g>
     <g class="cel" data-x="780" data-y="865"><rect x="-225" y="-195" width="450" height="390" fill="#0B2244" stroke="#0A0D14" stroke-width="7"/><path d="M-170,-110 H170 V40 H-40 L-90,90 V40 H-170Z" fill="#F4F7FB" stroke="#0A0D14" stroke-width="7"/><text y="-40" text-anchor="middle" font-family="Sora" font-weight="800" font-size="34" fill="#0A0D14">“Sempre um</text><text y="4" text-anchor="middle" font-family="Sora" font-weight="800" font-size="34" fill="${MORO}">bom café.”</text><text y="170" text-anchor="middle" font-family="Sora" font-weight="800" font-size="30" fill="#fff" letter-spacing="4">FRASE</text></g>
    </g>
    <g id="mente" opacity="0"><g id="ch" transform="translate(330 860) scale(1.15)"></g>
      <path d="M600,330 C600,270 680,250 720,280 C750,230 860,230 890,280 C950,260 1000,310 980,370 C1020,410 1000,480 940,490 C940,560 850,580 810,540 C770,590 670,580 650,530 C590,540 560,470 600,430 C560,400 560,340 600,330Z" fill="#fff" stroke="#0A0D14" stroke-width="7"/>
      <circle cx="560" cy="560" r="24" fill="#fff" stroke="#0A0D14" stroke-width="6"/><circle cx="520" cy="616" r="14" fill="#fff" stroke="#0A0D14" stroke-width="5"/>
      <g id="mlogo" transform="translate(690 420)">${moroLogo(1,true)}</g></g>`)}</div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];const ch=consSlot(el,'#ch'),C=qa('.cel'),PH=qa('.phc'),phg=q('#ph'),gr=q('#grid'),me=q('#mente'),ml=q('#mlogo');
  const tc=[WT(g,'cor'),WT(g,'formato'),WT(g,'embalagem'),WT(g,'frase')],tM=WT(g,'mente'),tI=WT(g,'identificar');
  tc.forEach((x,i)=>{cue(x,'pop',.55,i*2,[-.3,.3,-.3,.3][i]);cue(x+.02,'swish_short',.25,i)});cue(tM-.15,'whoosh_soft',.4);cue(sc.s+.25,'swish_short',.25,0);cue(tI,'tone_ok',.4);
  return {el,tin:'whip',tout:'whip',upd(t){window.__t=t;ch(t<tI?'pensa':'sorri',{gaze:[1,-1]});painelMov(el,t,sc);
    PH.forEach((c,i)=>{const pi=E.outBack(P(t,sc.s+.25+i*.12,.35));const [x,y]=[[300,455],[780,455],[300,865],[780,865]][i];c.setAttribute('opacity',t<tc[i]-.12?1:0);c.setAttribute('transform',`translate(${x} ${y+Math.sin(t*2.4+i)*5}) scale(${Math.max(.001,pi)})`)});phg.setAttribute('opacity',1-E.inOut(P(t,tM-.2,.45)));
    C.forEach((c,i)=>{const p=E.outBack(P(t,tc[i]-.12,.4));c.setAttribute('opacity',t<tc[i]-.12?0:1);popT(c,+c.dataset.x,+c.dataset.y,p,(1-p)*(i%2?8:-8))});
    const kg=E.inOut(P(t,tM-.2,.45));gr.setAttribute('opacity',1-kg);gr.setAttribute('transform',`translate(540 660) scale(${mix(1,.7,kg)}) translate(-540 -660)`);
    me.setAttribute('opacity',kg);const pl=E.outBack(P(t,tI-.1,.45));ml.setAttribute('transform',`translate(690 ${430}) scale(${Math.max(.001,pl)})`)},
    cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*40}px)`}};

// 3 · pontos de contato + repetição ao longo do tempo
B.mk3=(sc)=>{const g=sc.seg[0];
  const TP=[['ANÚNCIO',PHONEPOST,300,455,.9],['FACHADA',STORE,780,440,1.15],['EMBALAGEM',CUP,300,800,1.15],['REDES SOCIAIS',PROFILE,780,800,1.0]];
  const el=$(`<div class="scene"><div class="cam">${painel('m3','#0E2A52',`
    ${TP.map(([n,svg,x,y,s],i)=>`<g class="tp" data-x="${x}" data-y="${y}" data-s="${s}" opacity="0">${svg}<text y="${i===0?225:i===1?170:i===2?140:190}" text-anchor="middle" font-family="Sora" font-weight="800" font-size="${Math.round(28/s)}" fill="#fff" stroke="#0A0D14" stroke-width="${Math.round(6/s)}" paint-order="stroke" letter-spacing="3">${n}</text></g>`).join('')}
    <g id="tl" opacity="0"><rect x="110" y="1020" width="860" height="14" rx="7" fill="#0A0D14"/><rect id="tlf" x="110" y="1020" width="0" height="14" rx="7" fill="${MORO}"/>
      ${[0,1,2,3,4,5,6].map(i=>`<g class="stp" transform="translate(${150+i*125} 990)" opacity="0">${moroSym(20,3)}</g>`).join('')}</g>
    <g id="lbl" opacity="0">${['IDENTIDADE VISUAL','COMUNICAÇÃO CONSISTENTE','EXPERIÊNCIAS'].map((s,i)=>`<g class="lb" opacity="0" transform="translate(540 ${300+i*80})"><rect x="-340" y="-42" width="680" height="76" fill="#FFE14D" stroke="#0A0D14" stroke-width="7"/><text y="12" text-anchor="middle" font-family="Sora" font-weight="800" font-size="36" fill="#0A0D14">${s}</text></g>`).join('')}</g>
    <g id="intro"><g id="ib"><path d="M170,330 H910 V640 H620 L540,740 L560,640 H170Z" fill="#F4F7FB" stroke="#0A0D14" stroke-width="9"/><text x="540" y="535" text-anchor="middle" font-family="Sora" font-weight="800" font-size="150" letter-spacing="-6" fill="#0A0D14">POR <tspan fill="${MORO}">QUÊ?</tspan></text></g>
      <g transform="translate(540 900)">${moroSym(70,6)}</g></g>
    <g id="cf" opacity="0"><g id="ch" transform="translate(540 940) scale(.95)"></g><g id="hl" transform="translate(760 560)">${moroSym(46,5)}</g></g>`)}</div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];const ch=consSlot(el,'#ch'),T=qa('.tp'),tl=q('#tl'),tlf=q('#tlf'),SP=qa('.stp'),LB=qa('.lb'),lbl=q('#lbl'),cf=q('#cf'),hl=q('#hl'),it=q('#intro'),ib=q('#ib');
  const tM=WT(g,'marcas'),tC=WT(g,'constroem'),tRe=WT(g,'reconhecimento'),tL=WT(g,'longo'),tId=WT(g,'identidade'),tCo=WT(g,'comunicacao'),tEx=WT(g,'experiencias'),tFa=WT(g,'fazem'),tLe=WT(g,'lembrar');
  const tTP=[tM-.1,tC,tC+.45,tRe+.2];tTP.forEach((x,i)=>cue(x,'pop_light',.45,i*2,[-.3,.3,-.3,.3][i]));SP.forEach((_,i)=>cue(tL+.15+i*.12,'tick',.3,i%4));
  [tId,tCo,tEx].forEach((x,i)=>cue(x,'click',.5,i*2));cue(sc.s+.2,'pop',.5,0,0);cue(tLe,'tone_ok',.4);
  return {el,tin:'up',tout:'zoom',upd(t){window.__t=t;ch(t<tLe?'pensa':'sorri',{gaze:[1,-1]});painelMov(el,t,sc);
    {const pi=E.outBack(P(t,sc.s+.2,.4)),po=E.inOut(P(t,tM-.35,.3));it.setAttribute('opacity',1-po);it.setAttribute('transform',`translate(540 560) scale(${Math.max(.001,pi*(1-po*.4))}) rotate(${Math.sin(t*3)*1.2}) translate(-540 -560)`)}
    const kO=E.inOut(P(t,tId-.3,.4));
    T.forEach((n,i)=>{const p=E.outBack(P(t,tTP[i],.45));n.setAttribute('opacity',(t<tTP[i]?0:1)*(1-kO*.7));const fl=Math.sin(t*2+i)*6;popT(n,+n.dataset.x,+n.dataset.y+fl,p*n.dataset.s*mix(1,.8,kO),0)});
    tl.setAttribute('opacity',cl(P(t,tL-.2,.3))*(1-cl(P(t,tFa,.4))));tlf.setAttribute('width',860*E.inOut(P(t,tL,1.2)));
    SP.forEach((s,i)=>{const p=E.outBack(P(t,tL+.15+i*.12,.3));s.setAttribute('opacity',t<tL+.15+i*.12?0:1);s.setAttribute('transform',`translate(${150+i*125} 990) scale(${Math.max(.001,p)})`)});
    lbl.setAttribute('opacity',(t>tId-.2?1:0)*(1-cl(P(t,tFa,.35))));LB.forEach((l,i)=>{const t0=[tId,tCo,tEx][i],p=E.outBack(P(t,t0-.1,.35));l.setAttribute('opacity',t<t0-.1?0:1);l.setAttribute('transform',`translate(${540+(1-p)*-300} ${560+i*110}) rotate(${(1-p)*-6+(i%2?1.5:-1.5)})`)});
    cf.setAttribute('opacity',cl(P(t,tFa-.1,.4)));const ph=E.outBack(P(t,tLe,.45));hl.setAttribute('transform',`translate(760 ${560+Math.sin(t*3)*8}) scale(${Math.max(.001,ph)})`)},
    cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*30}px)`}};

// 4 · muitas empresas disputando espaço → ser lembrado
B.mk4=(sc)=>{const g=sc.seg[0];let wall='';const r=i=>{const x=Math.sin(i*127.1+9)*43758.5;return x-Math.floor(x)};
  for(let i=0;i<36;i++){const c=i%6,rw=Math.floor(i/6),x=80+c*170,y=270+rw*130,sh=Math.floor(r(i)*3);
    wall+=`<g class="wl" data-i="${i}" transform="translate(${x} ${y})"><rect width="150" height="110" fill="#2A3346" stroke="#0A0D14" stroke-width="5"/>${sh===0?'<circle cx="40" cy="55" r="22" fill="#4A5568"/>':sh===1?'<rect x="20" y="34" width="40" height="40" fill="#4A5568"/>':'<path d="M18,78 L42,30 L66,78Z" fill="#4A5568"/>'}<rect x="76" y="44" width="56" height="10" rx="5" fill="#4A5568"/><rect x="76" y="64" width="40" height="8" rx="4" fill="#4A5568"/></g>`}
  const el=$(`<div class="scene"><div class="cam">${painel('m4','#151B29',`<g id="wall">${wall}</g>
    <g id="hero" opacity="0"><rect x="-90" y="-70" width="180" height="140" fill="${MORO}" stroke="#0A0D14" stroke-width="7"/><g transform="scale(1.3)">${moroSym(36,4)}</g></g>
    ${SFXT('sv','SER VISTO',540,560,-3,84)}${SFXT('sl','SER LEMBRADO',540,1000,-3,92)}`)}</div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];const W=qa('.wl'),wa=q('#wall'),he=q('#hero'),sv=q('#sv'),sl=q('#sl');
  const tE=WT(g,'empresas'),tD=WT(g,'disputando'),tVi=WT(g,'visto'),tMa=WT(g,'mas'),tL=WT(g,'lembrado');
  cue(sc.s+.1,'whoosh_soft',.4);cue(tVi,'pop',.45);cue(tL-.3,'riser_soft',.3);cue(tL,'hit_soft',.75);cue(tL+.02,'swell',.3);
  return {el,tin:'whip',tout:'whip',flash:[tL],upd(t){window.__t=t;painelMov(el,t,sc);
    wa.setAttribute('transform',`translate(${-((t-sc.s)*40)%170} 0)`);
    W.forEach((w,i)=>w.setAttribute('opacity',t>tL-.1?.35:mix(.5,1,(Math.sin(t*6+i)+1)/2)));
    const p=E.outBack(P(t,tL-.1,.5));he.setAttribute('opacity',t<tL-.1?0:1);he.setAttribute('transform',`translate(540 780) scale(${Math.max(.001,p*1.35)}) rotate(${(1-p)*-12})`);
    [[sv,tVi-.1,tMa+.2],[sl,tL,99]].forEach(([e,t0,t1])=>{const pp=P(t,t0,.3);e.setAttribute('opacity',t<t0?0:cl(1.6-P(t,t1,.3)*1.6));e.style.transform=`scale(${mix(1.5,1,E.outBack(pp))})`;e.style.transformBox='fill-box';e.style.transformOrigin='center'})},
    cam:t=>`scale(${mix(1,1.05,P(t,sc.s,sc.e-sc.s))})`}};

// 5 · CTA
B.mk5=(sc)=>{const g=sc.seg[0];
  const el=$(`<div class="scene"><div class="cam">${painel('m5','#071A38',`
    <g id="ry">${speed(540,1000,120,1100,40,'#4DA6FF',.22)}</g>
    <g id="ch" transform="translate(540 860) scale(1.55)"></g>
    <rect id="sw" x="-400" y="200" width="160" height="1100" fill="#fff" opacity="0" transform="rotate(18 540 660)"/>${STAR(200,520,22)}${STAR(880,470,18)}${STAR(930,760,14)}`)}
    <div class="abs" id="qq" style="left:84px;top:290px;width:900px;background:#F4F7FB;color:#0A0D14;font:800 40px/1.2 Sora;letter-spacing:-.01em;padding:18px 24px;border:6px solid #0A0D14">Sua marca está apenas <span style="color:#7A8AA0">aparecendo</span>… ou construindo <span style="color:#0080FF">reconhecimento?</span></div>
    <div class="abs" id="sg" style="left:0;right:0;top:880px;text-align:center"><div style="display:inline-flex;align-items:center;gap:20px;background:#0080FF;padding:18px 30px;border:6px solid #0A0D14;box-shadow:8px 8px 0 #0A0D14">
      <img src="assets/logo-lk-monograma.png" style="width:56px;filter:brightness(0) invert(1)"><span style="font:800 34px/1 Sora;color:#fff">SIGA A LK PERFORMANCE DIGITAL</span></div></div></div></div>`);
  const q=s=>el.querySelector(s);const ch=consSlot(el,'#ch'),qq=q('#qq'),sg=q('#sg'),ry=q('#ry');
  const tS=WT(g,'sua'),tR=WT(g,'reconhecimento'),tSi=WT(g,'siga');
  cue(tS,'pop',.5);cue(tR,'tone_quick',.35);cue(tSi-.3,'riser_soft',.3);cue(tSi,'hit_soft',.7);cue(tSi+.02,'swell',.3);
  return {el,tin:'zoom',tout:'zoom',flash:[tSi],upd(t){window.__t=t;ch(t<tSi?'pensa':'sorri',{gaze:t<tSi?[.3,-.5]:[0,0]});painelMov(el,t,sc);kw(qq,t,tS-.1,'drop',.5);kw(sg,t,tSi,'pop',.5);
    if(t>tSi+.5)sg.style.transform=`scale(${1+.035*Math.sin((t-tSi)*7)})`;ry.setAttribute('transform',`rotate(${t*3} 540 1000)`);
    const sw=q('#sw'),ks=P(t,tSi-.1,.7);sw.setAttribute('x',mix(-400,1300,E.inOut(ks)));sw.setAttribute('opacity',t>tSi-.1&&ks<1?.22:0);
    el.querySelectorAll('.st').forEach((e,i)=>e.setAttribute('opacity',t<tSi?0:Math.abs(Math.sin((t-tSi)*4+i))))},
    cam:t=>`scale(${mix(1,1.08,P(t,sc.s,sc.e-sc.s))})`}};
