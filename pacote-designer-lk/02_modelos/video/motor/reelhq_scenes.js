// ═════════ REEL HQ · "O empresário que queria mais leads" ═════════
const PX0=60,PY0=240,PW=960,PH=840; // quadro da HQ (acima das legendas)
function painel(id,bg,inner,tilt=0){return `<svg class="abs" style="left:0;top:0" width="1080" height="1200">${HQDEFS}
  <defs><clipPath id="cp${id}"><rect x="${PX0}" y="${PY0}" width="${PW}" height="${PH}"/></clipPath></defs>
  <g class="pg" data-tilt="${tilt}" transform="rotate(${tilt} 540 660)"><rect x="${PX0-14}" y="${PY0-14}" width="${PW+28}" height="${PH+28}" fill="#F4F7FB"/>
  <g clip-path="url(#cp${id})"><rect x="${PX0}" y="${PY0}" width="${PW}" height="${PH}" fill="${bg}"/><rect x="${PX0}" y="${PY0}" width="${PW}" height="${PH}" fill="url(#ht)"/>${inner}</g>
  <rect x="${PX0}" y="${PY0}" width="${PW}" height="${PH}" fill="none" stroke="#0A0D14" stroke-width="10"/></g></svg>`}
function charSlot(el,sel){const g=el.querySelector(sel);let k='';return (expr,o={})=>{const t=window.__t||0,bl=((t+(o.ph||0))%3.2)<.12,tl=(o.tilt||0)+Math.sin(t*1.5)*2.4+(o.shake?Math.sin(t*38)*1.6:0),dy=Math.sin(t*2.3)*4+(o.bounce||0);
  const key=expr+JSON.stringify(o)+bl+tl.toFixed(1)+dy.toFixed(1);if(key!==k){g.innerHTML=`<g transform="translate(${o.shake?Math.sin(t*45)*3:0} ${dy}) scale(1 ${1+Math.sin(t*2.3)*.006})">${emp(expr,{...o,blink:bl,tilt:tl})}</g>`;k=key}}}
// quadro entra com impacto (escala + giro) e pode tremer
function painelMov(el,t,sc,tilt=0,shake=0){const g=el.querySelector('.pg');if(!g)return;const k=E.outBack(P(t,sc.s-.08,.55));const sx=shake?Math.sin(t*50)*shake:0,sy=shake?Math.cos(t*43)*shake:0;
  g.setAttribute('transform',`translate(${540+sx} ${660+sy}) rotate(${tilt+(1-k)*-5}) scale(${mix(.84,1,k)}) translate(-540 -660)`)}
const BANG=(id,x,y)=>`<g id="${id}" opacity="0" transform="translate(${x} ${y})"><path d="M-30,-70 L-14,-6 M0,-84 L0,-10 M30,-70 L14,-6" stroke="#FFE14D" stroke-width="10" stroke-linecap="round"/><path d="M-30,-70 L-14,-6 M0,-84 L0,-10 M30,-70 L14,-6" stroke="#0A0D14" stroke-width="3" stroke-linecap="round" opacity=".35"/></g>`;
const STAR=(x,y,r)=>`<path class="st" d="M${x},${y-r} L${x+r*.25},${y-r*.25} L${x+r},${y} L${x+r*.25},${y+r*.25} L${x},${y+r} L${x-r*.25},${y+r*.25} L${x-r},${y} L${x-r*.25},${y-r*.25}Z" fill="#FFE14D" stroke="#0A0D14" stroke-width="3" opacity="0"/>`;
const SFXT=(id,txt,x,y,rot,sz=96)=>`<text id="${id}" x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" text-anchor="middle" font-family="Sora" font-weight="800" font-style="italic" font-size="${sz}" fill="#FFE14D" stroke="#0A0D14" stroke-width="7" paint-order="stroke" letter-spacing="-2" opacity="0">${txt}</text>`;

// 1 · o pedido: mais leads (balão de pensamento)
B.hq1=(sc)=>{const g=sc.seg[0];let icons='';for(let i=0;i<8;i++){const x=665+(i%4)*78,y=360+Math.floor(i/4)*84;icons+=`<g class="li" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})" opacity="0"><circle r="26" fill="#0080FF" stroke="#0A0D14" stroke-width="4"/><circle cy="-6" r="8" fill="#fff"/><path d="M-13,14 C-13,2 13,2 13,14Z" fill="#fff"/></g>`}
  const el=$(`<div class="scene"><div class="cam">${painel('a','#0F2A52',`
    <g id="rays">${speed(330,780,180,900,46,'#4DA6FF',.25)}</g>
    <g id="bub" opacity="0"><path d="M600,320 C600,260 680,240 720,270 C750,220 860,220 890,270 C950,250 1010,300 990,360 C1030,400 1010,480 950,490 C950,560 860,580 820,540 C780,590 680,580 660,530 C590,540 560,470 600,430 C560,400 560,340 600,320Z" fill="#fff" stroke="#0A0D14" stroke-width="7"/>
      <circle cx="560" cy="560" r="26" fill="#fff" stroke="#0A0D14" stroke-width="6"/><circle cx="520" cy="620" r="16" fill="#fff" stroke="#0A0D14" stroke-width="5"/></g>${icons}
    <g id="ch" transform="translate(330 760) scale(1.25)"></g>${STAR(580,300,22)}${STAR(1000,420,18)}${STAR(620,610,14)}`)}
    <div class="abs" style="left:84px;top:270px;background:#FFE14D;color:#0A0D14;font:800 26px/1 Sora;letter-spacing:.06em;padding:12px 18px;border:5px solid #0A0D14" id="cap1">O PEDIDO DO DIA</div></div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];const ch=charSlot(el,'#ch'),bub=q('#bub'),LI=qa('.li'),cap=q('#cap1'),ry=q('#rays');
  const tP=WT(g,'pedido'),tM=WT(g,'mais'),tL=WT(g,'leads');
  cue(0.02,'pop',.6);cue(tP-.2,'pop_light',.5,3);for(let i=0;i<6;i++)cue(tM+i*.12,'tick',.25,i%4,.3);
  return {el,tin:'none',tout:'whip',upd(t){window.__t=t;ch(t<tP-.2?'feliz':'sonha',{gaze:t<tP-.2?[0,0]:[1,-1]});kw(cap,t,0,'pop',.3);
    const kb=E.outBack(P(t,tP-.2,.4));bub.setAttribute('opacity',cl(kb*2));bub.setAttribute('transform',`translate(780 400) scale(${mix(.3,1,kb)}) translate(-780 -400)`);
    LI.forEach((l,i)=>{const p=E.outBack(P(t,tM-.2+i*.08,.3));l.setAttribute('opacity',cl(p*3));l.setAttribute('transform',`translate(${l.dataset.x} ${l.dataset.y}) scale(${Math.max(.01,p)})`)});
    ry.setAttribute('transform',`rotate(${t*4} 330 780)`);painelMov(el,t,sc);LI.forEach((l,i)=>{if(t>tM)l.setAttribute('transform',`translate(${l.dataset.x} ${+l.dataset.y+Math.sin(t*5+i)*5}) scale(${Math.max(.01,E.outBack(P(t,tM-.2+i*.08,.3)))})`)});qa('.st').forEach((e,i)=>{const p=P(t,tP+i*.15,.5);e.setAttribute('opacity',t<tP?0:Math.abs(Math.sin((t-tP)*4+i)))})},
    cam:t=>`scale(${mix(1,1.06,P(t,sc.s,sc.e-sc.s))})`}};

// 2 · os contatos chegam: celular vibrando, notificações
B.hq2=(sc)=>{const g=sc.seg[0];const N=[['Olá, quero um orçamento','msg'],['Chamada perdida','call'],['Ainda está disponível?','msg'],['Pode me ligar?','msg'],['Chamada perdida','call']];
  const el=$(`<div class="scene"><div class="cam">${painel('b','#0B2244',`
    <g id="ch" transform="translate(300 780) scale(1.15)"></g>${BANG("bg2",300,520)}
    <g id="ph" transform="translate(470 860) scale(1.05)">${fone(1)}</g>
    <g id="nt">${N.map((n,i)=>`<g class="nn" opacity="0">${notif(560,300+i*104,440,n[0],n[1])}</g>`).join('')}</g>
    ${SFXT('bz','BZZZ!',820,960,-8,110)}${SFXT('pl','PLIM!',220,360,6,84)}`)}</div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];const ch=charSlot(el,'#ch'),ph=q('#ph'),NN=qa('.nn'),bz=q('#bz'),pl=q('#pl');
  const tC=WT(g,'contatos'),tCh=WT(g,'chegar'),tN=WT(g,'nao'),tA=WT(g,'acompanhar');
  const tI=i=>tC+i*.45;NN.forEach((_,i)=>cue(tI(i),i%2?'pop_light':'pop',.5,i%3,.3));cue(tC,'glitch',.25);cue(tCh,'swoosh_short',.3);
  return {el,tin:'whip',tout:'whip',upd(t){window.__t=t;ch(t<tN?'surpresa':'tenso',{gaze:[1,-.5],sweat:t>=tN});
    const vib=t>tC?Math.sin(t*90)*11*(1-P(t,tA+.5,.4)):0;const bg2=q('#bg2'),pb=E.outBack(P(t,tC,.3));bg2.setAttribute('opacity',t<tC?0:cl(1.5-P(t,tC+1.4,.4)));bg2.setAttribute('transform',`translate(300 ${520-pb*10}) scale(${pb})`);
    const hit=Math.max(0,...NN.map((_,i)=>t>=tI(i)?1-P(t,tI(i),.25):0));painelMov(el,t,sc,0,hit*9);ph.setAttribute('transform',`translate(${470+vib} 860) rotate(${vib*.8}) scale(1.05)`);
    NN.forEach((n,i)=>{const p=E.outBack(P(t,tI(i),.35));n.setAttribute('opacity',cl(p*2));n.setAttribute('transform',`translate(${(1-p)*300} 0)`)});
    [[bz,tC+.1],[pl,tC+.5]].forEach(([e,t0])=>{const p=P(t,t0,.3);e.setAttribute('opacity',t<t0?0:cl(1.6-P(t,t0+1.2,.5)));e.style.transform=`scale(${mix(1.6,1,E.outBack(p))})`;e.style.transformBox='fill-box';e.style.transformOrigin='center'})},
    cam:t=>`translateX(${t>tC?Math.sin(t*40)*2:0}px)`}};

// 3 · o caos: sem resposta, esperas, oportunidades perdidas
B.hq3=(sc)=>{const g=sc.seg[0];const M=['Oi? Alguém aí?','Ainda aguardo retorno','Vou ver em outro lugar','Esquece, obrigado'];
  const el=$(`<div class="scene"><div class="cam">${painel('c','#1A1F2E',`
    <g id="sp">${speed(540,700,260,900,60,'#fff',.18)}</g>
    <g id="ch" transform="translate(540 880) scale(1.15)"></g><g id="scr" transform="translate(540 600)"><path d="M-60,0 C-60,-40 60,-40 60,0 C60,34 -40,40 -44,6 C-46,-22 30,-26 32,0 C32,18 -14,20 -14,4" stroke="#0A0D14" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-60,0 C-60,-40 60,-40 60,0 C60,34 -40,40 -44,6 C-46,-22 30,-26 32,0 C32,18 -14,20 -14,4" stroke="#FFE14D" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    ${M.map((m,i)=>`<g class="mm" opacity="0">${notif(i%2?510:90,290+i*92,480,m,'msg')}</g>`).join('')}
    <g id="clk" opacity="0" transform="translate(900 900)"><circle r="56" fill="#F4F7FB" stroke="#0A0D14" stroke-width="7"/><path id="hand" d="M0,0 V-38" stroke="#0A0D14" stroke-width="7" stroke-linecap="round"/><path d="M0,0 H26" stroke="#0A0D14" stroke-width="7" stroke-linecap="round"/></g>
    ${SFXT('ns','SEM RESPOSTA',540,1040,-4,68)}`,-2)}</div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];const ch=charSlot(el,'#ch'),MM=qa('.mm'),clk=q('#clk'),hand=q('#hand'),ns=q('#ns'),sp=q('#sp');
  const tAl=WT(g,'alguns'),tR=WT(g,'resposta'),tO=WT(g,'outros'),tD=WT(g,'demais'),tOp=WT(g,'oportunidades'),tPe=WT(g,'perder');
  const tm=[tAl,tR+.2,tO+.1,tD+.1];tm.forEach((x,i)=>cue(x,'pop_light',.45,-i));cue(tR,'glitch',.4);cue(tO,'clock',.4);cue(tPe,'hit_soft',.55);cue(tPe+.05,'swell',.25);
  return {el,tin:'whip',tout:'zoom',upd(t){window.__t=t;ch(t<tOp?'tenso':'esgotado',{sweat:true,gaze:[0,.3],shake:t>tO});q('#scr').setAttribute('transform',`translate(540 ${590+Math.sin(t*3)*6}) rotate(${t*140}) scale(${cl(P(t,tR,.4))})`);painelMov(el,t,sc,-2,t>tOp?2.5:0);
    MM.forEach((m,i)=>{const p=E.outBack(P(t,tm[i],.35)),fade=P(t,tOp+.2+i*.12,.6);m.setAttribute('opacity',cl(p*2)*mix(1,.25,fade));
      m.setAttribute('transform',`translate(${(i%2?1:-1)*fade*160+(t>tO&&fade<.05?Math.sin(t*30+i)*3:0)} ${-fade*30}) rotate(${(i%2?4:-4)*fade} ${i%2?750:320} ${330+i*92})`)});
    clk.setAttribute('opacity',cl(P(t,tO,.3)));hand.setAttribute('transform',`rotate(${(t-tO)*240})`);
    const p=P(t,tR+.1,.3);ns.setAttribute('opacity',t<tR+.1?0:cl(1.6-P(t,tO,.4)));ns.style.transform=`scale(${mix(1.5,1,E.outBack(p))})`;ns.style.transformBox='fill-box';ns.style.transformOrigin='center';
    sp.setAttribute('opacity',mix(.5,1,P(t,tOp,.6)))},cam:t=>`translateZ(${P(t,sc.s,sc.e-sc.s)*80}px) rotateZ(${Math.sin(t*3)*.4}deg)`}};

// 4 · a virada: processo organizado
B.hq4=(sc)=>{const g=sc.seg[0];const st=['LEADS','ATENDIMENTO','VENDAS'],X=[560,720,880],Y=470;
  let dots='';for(let i=0;i<9;i++)dots+=`<circle class="fd" r="11" fill="#4DA6FF" stroke="#0A0D14" stroke-width="3"/>`;
  const el=$(`<div class="scene"><div class="cam">${painel('d','#0A2A5C',`
    <rect x="${PX0}" y="${PY0}" width="${PW}" height="${PH}" fill="url(#htW)" opacity=".5"/>
    <g id="bd" opacity="0"><rect x="470" y="330" width="510" height="300" rx="18" fill="#F4F7FB" stroke="#0A0D14" stroke-width="7"/>
      <path d="M${X[0]},${Y} H${X[2]}" stroke="#0A2A5C" stroke-width="8" stroke-linecap="round"/>
      ${X.map((x,i)=>`<circle class="nd2" cx="${x}" cy="${Y}" r="30" fill="#F4F7FB" stroke="#0A0D14" stroke-width="6"/><text x="${x}" y="${Y+76}" text-anchor="middle" font-family="Sora" font-weight="800" font-size="${i===1?22:26}" fill="#0A0D14">${st[i]}</text>`).join('')}
      ${dots}${X.map(x=>`<path class="ck" d="M-12,0 L-3,10 L14,-10" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`).join('')}</g>${STAR(250,420,20)}${STAR(470,700,16)}${STAR(150,640,14)}
    <g id="ch" transform="translate(300 800) scale(1.2)"></g>
    ${SFXT('ok','AGORA SIM.',740,980,-5,72)}`)}</div></div>`);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];const ch=charSlot(el,'#ch'),bd=q('#bd'),ND=qa('.nd2'),FD=qa('.fd'),ok=q('#ok');
  const tA=WT(g,'atrair'),tSu=WT(g,'sua'),tPr=WT(g,'preparada'),tTr=WT(g,'transformar'),tV=WT(g,'vendas');const tn=[tSu,tPr,tV];
  cue(tSu-.2,'whoosh_soft',.4);tn.forEach((x,i)=>{cue(x,'click',.55,i*2);cue(x+.03,'tone_quick',.25,i*2)});cue(tV+.3,'tone_ok',.45);
  return {el,tin:'zoom',tout:'whip',upd(t){window.__t=t;ch(t<tSu?'tenso':(t<tV?'focado':'confiante'),{gaze:t<tSu?[0,0]:[1,-.3]});
    bd.setAttribute('opacity',cl(P(t,sc.s+.2,.4))*(t<tSu?.75:1));bd.setAttribute('transform',`translate(0 ${(1-E.outBack(P(t,sc.s+.2,.5)))*60})`);
    ND.forEach((n,i)=>{const on=t>=tn[i],p=E.outBack(P(t,tn[i],.35));n.setAttribute('fill',on?'#0080FF':'#F4F7FB');n.setAttribute('r',on?30*mix(1.4,1,p):30)});qa('.ck').forEach((c,i)=>{const p=E.outBack(P(t,tn[i]+.1,.35));c.setAttribute('opacity',t<tn[i]+.1?0:1);c.setAttribute('transform',`translate(${X[i]} ${Y}) scale(${Math.max(.01,p)})`)});
    painelMov(el,t,sc);qa('.st').forEach((e,i)=>e.setAttribute('opacity',t<tV?0:Math.abs(Math.sin((t-tV)*4+i*1.3))));
    FD.forEach((d,i)=>{const ph=((t-tTr)*.45+i/9)%1;d.setAttribute('cx',mix(X[0],X[2],ph));d.setAttribute('cy',Y);d.setAttribute('opacity',t<tTr?0:cl(P(t,tTr,.4)))});
    const p=P(t,tV+.25,.3);ok.setAttribute('opacity',t<tV+.25?0:1);ok.style.transform=`scale(${mix(1.5,1,E.outBack(p))})`;ok.style.transformBox='fill-box';ok.style.transformOrigin='center'},
    cam:t=>`scale(${mix(1.04,1,E.outCubic(P(t,sc.s,1.2)))})`}};

// 5 · fechamento cinematográfico + LK
B.hq5=(sc)=>{const g=sc.seg[0];
  const el=$(`<div class="scene"><div class="cam">${painel('e','#071A38',`
    <g id="ry">${speed(540,1000,120,1100,40,'#4DA6FF',.22)}</g>
    <g id="ch" transform="translate(540 820) scale(1.75)"></g><rect id="sw" x="-400" y="200" width="160" height="1100" fill="#fff" opacity="0" transform="rotate(18 540 660)"/>${STAR(200,520,22)}${STAR(880,470,18)}${STAR(930,760,14)}`)}
    <div class="abs" id="qq" style="left:84px;top:270px;width:900px;background:#F4F7FB;color:#0A0D14;font:800 40px/1.2 Sora;letter-spacing:-.01em;padding:18px 24px;border:6px solid #0A0D14">O que acontece <span style="color:#0080FF">depois</span> que os leads chegam?</div>
    <div class="abs" id="sg" style="left:0;right:0;top:880px;text-align:center"><div style="display:inline-flex;align-items:center;gap:20px;background:#0080FF;padding:18px 30px;border:6px solid #0A0D14;box-shadow:8px 8px 0 #0A0D14">
      <img src="assets/logo-lk-monograma.png" style="width:56px;filter:brightness(0) invert(1)"><span style="font:800 34px/1 Sora;color:#fff">SIGA A LK PERFORMANCE DIGITAL</span></div></div></div></div>`);
  const q=s=>el.querySelector(s);const ch=charSlot(el,'#ch'),qq=q('#qq'),sg=q('#sg'),ry=q('#ry');
  const tAn=WT(g,'antes'),tO=WT(g,'olhar'),tS=WT(g,'siga');
  cue(tO,'pop',.5);cue(tS-.3,'riser_soft',.3);cue(tS,'hit_soft',.7);cue(tS+.02,'swell',.3);
  return {el,tin:'zoom',tout:'zoom',flash:[tS],upd(t){window.__t=t;ch(t<tS?'focado':'confiante',{gaze:t<tS?[.4,-.2]:[0,0]});kw(qq,t,tO-.1,'drop',.5);kw(sg,t,tS,'pop',.5);if(t>tS+.5)sg.style.transform=`scale(${1+.035*Math.sin((t-tS)*7)})`;const sw=q('#sw'),ks=P(t,tS-.1,.7);sw.setAttribute('x',mix(-400,1300,E.inOut(ks)));sw.setAttribute('opacity',t>tS-.1&&ks<1?.22:0);painelMov(el,t,sc);el.querySelectorAll('.st').forEach((e,i)=>e.setAttribute('opacity',t<tS?0:Math.abs(Math.sin((t-tS)*4+i))));ry.setAttribute('transform',`rotate(${t*3} 540 1000)`)},
    cam:t=>`scale(${mix(1,1.08,P(t,sc.s,sc.e-sc.s))})`}};

B.logo=(sc)=>{const el=$(`<div class="scene"><div class="cam"><img id="lg" class="abs" src="assets/logo-lk-full.png" style="left:50%;top:480px;width:460px;margin-left:-230px"></div></div>`);
  const lg=el.querySelector('#lg');cue(sc.s+.05,'logo',.4);
  return {el,tin:'zoom',upd(t){const e=E.outExpo(P(t,sc.s,.9));lg.style.clipPath=`inset(0 ${(1-e)*100}% 0 0)`;lg.style.filter=`drop-shadow(0 0 ${mix(60,20,e)}px rgba(0,128,255,.8))`}}};
