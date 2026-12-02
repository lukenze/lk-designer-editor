// LK · personagem ORIGINAL da HQ: "o empresário" (traço próprio, cel shading, contorno de HQ).
// emp(expr,{gaze,blink,sweat,tilt}) → SVG <g> com origem no centro do rosto (cabeça ≈ 300 px de altura, ombros até y≈330).
(function(){
const INK='#0A0D14',SK='#E7B08C',SKS='#C98E6C',HAIR='#2A1D18',HAIRL='#4A3428',BL='#14284A',BLS='#0C1A33',SH='#F3F6FA',SHS='#C9D3E2';
const EX={ // sobrancelhas [ângulo int, altura], olhos [abertura], boca
  feliz:   {bA:-4,bY:0,eo:.85,m:'M-34,62 Q0,92 34,62 Q0,78 -34,62Z',mf:'#7A2E2E',teeth:true},
  sonha:   {bA:-10,bY:-6,eo:.55,m:'M-30,64 Q0,86 30,64 Q0,74 -30,64Z',mf:'#7A2E2E',teeth:true},
  surpresa:{bA:-14,bY:-14,eo:1.15,m:'M-14,60 Q0,46 14,60 Q16,84 0,86 Q-16,84 -14,60Z',mf:'#5A1E22'},
  tenso:   {bA:16,bY:4,eo:1,m:'M-30,72 Q-15,62 0,70 Q15,78 30,66',mf:null},
  esgotado:{bA:20,bY:8,eo:.6,m:'M-26,74 Q0,62 26,74',mf:null},
  focado:  {bA:8,bY:2,eo:.9,m:'M-24,68 L24,66',mf:null},
  confiante:{bA:-2,bY:-2,eo:.9,m:'M-30,62 Q4,84 34,58',mf:null},
};
window.emp=function(expr='feliz',o={}){const e=EX[expr],gz=o.gaze||[0,0],tilt=o.tilt||0,bl=o.blink?.1:1,eo=e.eo*bl;
  const eye=(x,s)=>`<g transform="translate(${x} -18)"><ellipse rx="22" ry="${15*eo}" fill="#fff" stroke="${INK}" stroke-width="4"/>
    ${eo>.2?`<circle cx="${gz[0]*8}" cy="${gz[1]*5}" r="${Math.min(10,15*eo)}" fill="#1B2A44"/><circle cx="${gz[0]*8+3}" cy="${gz[1]*5-3}" r="3" fill="#fff"/>`:''}
    <path d="M-24,${-15*eo-2} Q0,${-15*eo-9} 24,${-15*eo-2}" stroke="${INK}" stroke-width="5" fill="none"/></g>`;
  const brow=(x,s)=>`<path d="M${x-26},${-54+e.bY+s*e.bA*.6} L${x+24},${-58+e.bY-s*e.bA*.6}" stroke="${HAIR}" stroke-width="11" stroke-linecap="round"/>`;
  return `<g transform="rotate(${tilt})">
  <!-- ombros e blazer -->
  <path d="M-240,340 C-236,250 -200,206 -120,188 L-50,168 L50,168 L120,188 C200,206 236,250 240,340 Z" fill="${BL}" stroke="${INK}" stroke-width="6"/>
  <path d="M120,188 C200,206 236,250 240,340 L150,340 C160,280 150,230 110,200 Z" fill="${BLS}"/>
  <path d="M-50,168 L0,250 L50,168 L40,162 L-40,162 Z" fill="${SH}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M0,250 L50,168 L40,162 L18,200 Z" fill="${SHS}"/>
  <path d="M-50,168 L-84,180 L-30,300 L0,250 Z M50,168 L84,180 L30,300 L0,250 Z" fill="${BL}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M-16,214 L-34,180 M16,214 L34,180" stroke="${INK}" stroke-width="4"/>
  <!-- pescoço -->
  <path d="M-38,96 L-40,172 Q0,190 40,172 L38,96 Z" fill="${SKS}" stroke="${INK}" stroke-width="5"/>
  <!-- orelhas -->
  <ellipse cx="-104" cy="-6" rx="18" ry="30" fill="${SK}" stroke="${INK}" stroke-width="5"/><ellipse cx="104" cy="-6" rx="18" ry="30" fill="${SKS}" stroke="${INK}" stroke-width="5"/>
  <!-- rosto -->
  <path d="M-102,-40 C-104,-138 -62,-172 0,-172 C62,-172 104,-138 102,-40 C100,40 76,104 0,124 C-76,104 -100,40 -102,-40 Z" fill="${SK}" stroke="${INK}" stroke-width="6"/>
  <path d="M40,-160 C80,-148 104,-110 102,-40 C100,40 76,104 0,124 C50,96 74,40 74,-30 C74,-90 62,-136 40,-160 Z" fill="${SKS}" opacity=".85"/>
  <path d="M-70,70 C-40,112 40,112 70,70 C60,100 36,120 0,124 C-36,120 -60,100 -70,70Z" fill="#9A6A52" opacity=".28"/>
  <!-- cabelo (risca lateral, topete curto) -->
  <path d="M-110,-48 C-122,-150 -52,-212 18,-204 C86,-198 124,-150 112,-52 C104,-96 92,-118 60,-128 C30,-112 -20,-110 -60,-128 C-86,-112 -102,-86 -110,-48 Z" fill="${HAIR}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M-40,-190 C0,-200 50,-190 76,-160" stroke="${HAIRL}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M-58,-128 C-50,-160 -30,-176 -6,-186" stroke="${INK}" stroke-width="4" fill="none"/>
  ${brow(-40,1)}${brow(40,-1)}
  ${eye(-40)}${eye(40)}
  <path d="M-4,-6 C-12,22 -16,34 -4,40 L10,38" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${e.mf?`<path d="${e.m}" fill="${e.mf}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${e.teeth?'<path d="M-26,64 Q0,72 26,64 L24,68 Q0,76 -24,68Z" fill="#fff"/>':''}`:`<path d="${e.m}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
  ${o.sweat?`<path d="M96,-110 C108,-90 112,-74 100,-70 C88,-66 84,-84 96,-110Z" fill="#9FD0FF" stroke="${INK}" stroke-width="4"/><path d="M-118,-70 C-110,-56 -108,-46 -116,-44 C-124,-42 -126,-54 -118,-70Z" fill="#9FD0FF" stroke="${INK}" stroke-width="3"/>`:''}
  </g>`};
// celular na mão (para cenas de notificação)
window.fone=function(lit=1){return `<g><path d="M-70,180 C-90,120 -60,60 -20,60 L40,60 C70,60 80,110 70,180Z" fill="${SK}" stroke="${INK}" stroke-width="6"/>
  <rect x="-80" y="-170" width="160" height="290" rx="24" fill="#0B1220" stroke="${INK}" stroke-width="7"/>
  <rect x="-66" y="-150" width="132" height="250" rx="12" fill="${lit?'#0A3F86':'#111827'}"/>
  <rect x="-66" y="-150" width="132" height="250" rx="12" fill="url(#scrG)" opacity="${lit}"/>
  <path d="M-90,40 C-110,30 -112,0 -96,-6 L-72,-8 L-72,40Z M-90,-20 C-112,-28 -110,-58 -92,-60 L-72,-60 L-72,-20Z" fill="${SK}" stroke="${INK}" stroke-width="5"/></g>`};
window.HQDEFS=`<defs><linearGradient id="scrG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4DA6FF" stop-opacity=".9"/><stop offset="1" stop-color="#0080FF" stop-opacity=".2"/></linearGradient>
  <pattern id="ht" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.4" fill="#4DA6FF" opacity=".35"/></pattern>
  <pattern id="htW" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2" fill="#fff" opacity=".18"/></pattern></defs>`;
// linhas de impacto/velocidade (HQ)
window.speed=function(cx,cy,r0,r1,n,col='#fff',op=.5){let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+(i%3)*.05,w=2+(i%4);s+=`<line x1="${cx+Math.cos(a)*r0}" y1="${cy+Math.sin(a)*r0}" x2="${cx+Math.cos(a)*r1}" y2="${cy+Math.sin(a)*r1}" stroke="${col}" stroke-width="${w}" opacity="${op}"/>`}return s};
// notificação estilizada (sem marcas de terceiros)
window.notif=function(x,y,w,txt,kind='msg',dim=0){const ic=kind==='call'?'<path d="M-9,-6 C-9,6 2,13 9,13 L12,6 L6,2 L2,6 C-2,4 -4,2 -6,-2 L-2,-6 L-6,-12Z" fill="#fff"/>':'<path d="M-11,-8 H11 V7 H-2 L-9,12 V7 H-11Z" fill="#fff"/>';
  return `<g transform="translate(${x} ${y})" opacity="${dim?'.45':'1'}"><rect width="${w}" height="76" rx="18" fill="${dim?'#1C2433':'#F4F7FB'}" stroke="${INK}" stroke-width="5"/>
   <g transform="translate(40 38)"><circle r="22" fill="${dim?'#4A5568':'#0080FF'}"/>${ic}</g>
   <text x="76" y="48" font-family="Sora" font-weight="700" font-size="26" fill="${dim?'#A0AEC0':'#0A0D14'}">${txt}</text></g>`};
})();
