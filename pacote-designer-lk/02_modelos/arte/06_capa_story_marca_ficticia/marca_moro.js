// Personagem ORIGINAL "a consumidora" + marca FICTÍCIA "moro café" (símbolo próprio, não imita marcas existentes).
(function(){
const INK='#0A0D14',SK='#B97E5A',SKS='#9A6446',HAIR='#1C1410',HAIRL='#3A2A22',TOP='#2F7DE0',TOPS='#1F5FB8',TEE='#F3F6FA';
const EX={
  neutra:{bY:0,bA:0,eo:.9,m:'M-24,66 Q0,74 24,66',mf:null},
  curiosa:{bY:-10,bA:-8,eo:1.05,m:'M-16,66 Q0,72 16,64',mf:null},
  reconhece:{bY:-12,bA:-6,eo:1.1,m:'M-32,60 Q0,94 32,60 Q0,76 -32,60Z',mf:'#6E2A2A',teeth:true},
  sorri:{bY:-2,bA:2,eo:.8,m:'M-30,62 Q0,88 30,62 Q0,74 -30,62Z',mf:'#6E2A2A',teeth:true},
  pensa:{bY:-6,bA:10,eo:.85,m:'M-18,68 Q0,64 18,70',mf:null},
};
window.cons=function(expr='neutra',o={}){const e=EX[expr],gz=o.gaze||[0,0],tilt=o.tilt||0,eo=e.eo*(o.blink?.1:1);
  const eye=x=>`<g transform="translate(${x} -16)"><ellipse rx="21" ry="${15*eo}" fill="#fff" stroke="${INK}" stroke-width="4"/>
    ${eo>.2?`<circle cx="${gz[0]*8}" cy="${gz[1]*5}" r="${Math.min(10,15*eo)}" fill="#2A1A12"/><circle cx="${gz[0]*8+3}" cy="${gz[1]*5-3}" r="3" fill="#fff"/>`:''}
    <path d="M-25,${-15*eo-1} Q0,${-15*eo-10} 25,${-15*eo-1}" stroke="${INK}" stroke-width="6" fill="none"/>
    <path d="M${x<0?-24:24},${-15*eo-2} l${x<0?-8:8},-6" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
  const brow=(x,s)=>`<path d="M${x-24},${-52+e.bY+s*e.bA*.5} Q${x},${-60+e.bY} ${x+24},${-54+e.bY-s*e.bA*.5}" stroke="${HAIR}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  let curls='';for(let i=0;i<15;i++){const a=Math.PI*(1.02+i*.07),r=118+(i%2)*10;curls+=`<circle cx="${Math.cos(a)*r*.95}" cy="${-70+Math.sin(a)*r*.82}" r="${30+(i%3)*5}" fill="${HAIR}" stroke="${INK}" stroke-width="5"/>`}
  return `<g transform="rotate(${tilt})">
  <path d="M-230,340 C-226,252 -192,210 -116,192 L-46,174 L46,174 L116,192 C192,210 226,252 230,340 Z" fill="${TOP}" stroke="${INK}" stroke-width="6"/>
  <path d="M116,192 C192,210 226,252 230,340 L150,340 C160,282 150,232 106,202 Z" fill="${TOPS}"/>
  <path d="M-58,176 C-40,232 40,232 58,176 L46,172 L-46,172Z" fill="${TEE}" stroke="${INK}" stroke-width="5"/>
  <path d="M-86,186 L-60,340 M86,186 L60,340" stroke="${INK}" stroke-width="5"/>
  <g>${curls}</g>
  <path d="M-34,98 L-36,176 Q0,192 36,176 L34,98 Z" fill="${SKS}" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="-96" cy="-4" rx="15" ry="26" fill="${SK}" stroke="${INK}" stroke-width="5"/><ellipse cx="96" cy="-4" rx="15" ry="26" fill="${SKS}" stroke="${INK}" stroke-width="5"/>
  <circle cx="-98" cy="26" r="7" fill="#FFD27A" stroke="${INK}" stroke-width="3"/><circle cx="98" cy="26" r="7" fill="#FFD27A" stroke="${INK}" stroke-width="3"/>
  <path d="M-94,-40 C-96,-132 -56,-162 0,-162 C56,-162 96,-132 94,-40 C92,36 70,100 0,118 C-70,100 -92,36 -94,-40 Z" fill="${SK}" stroke="${INK}" stroke-width="6"/>
  <path d="M38,-150 C74,-138 96,-104 94,-40 C92,36 70,100 0,118 C46,92 68,38 68,-28 C68,-86 58,-128 38,-150 Z" fill="${SKS}" opacity=".85"/>
  <path d="M-96,-60 C-100,-150 -40,-196 10,-190 C70,-186 108,-140 98,-62 C80,-108 40,-126 -6,-120 C-46,-116 -74,-100 -96,-60Z" fill="${HAIR}" stroke="${INK}" stroke-width="6"/>
  <circle cx="-70" cy="-112" r="24" fill="${HAIR}"/><circle cx="-24" cy="-136" r="26" fill="${HAIR}"/><circle cx="30" cy="-134" r="26" fill="${HAIR}"/><circle cx="72" cy="-108" r="22" fill="${HAIR}"/>
  <path d="M-30,-170 C0,-182 40,-176 66,-150" stroke="${HAIRL}" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${brow(-38,1)}${brow(38,-1)}${eye(-38)}${eye(38)}
  <path d="M-2,-4 C-8,20 -12,32 -2,38 L10,36" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${e.mf?`<path d="${e.m}" fill="${e.mf}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${e.teeth?'<path d="M-24,62 Q0,70 24,62 L22,66 Q0,74 -22,66Z" fill="#fff"/>':''}`:`<path d="${e.m}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
  <path d="M-62,40 Q-50,46 -40,40 M40,40 Q50,46 62,40" stroke="#C96A5A" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>
  </g>`};
// marca fictícia: "moro café" — círculo laranja com onda de vapor em "m"
window.MORO='#FF7A3D';
window.moroSym=function(r=60,stroke=6){return `<g><circle r="${r}" fill="${MORO}" stroke="${INK}" stroke-width="${stroke}"/>
  <path d="M${-r*.5},${r*.22} C${-r*.5},${-r*.32} ${-r*.08},${-r*.32} ${-r*.08},${r*.05} C${-r*.08},${-r*.32} ${r*.42},${-r*.32} ${r*.42},${r*.05} L${r*.42},${r*.22}" stroke="#fff" stroke-width="${r*.16}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="${r*.28}" cy="${-r*.48}" r="${r*.08}" fill="#fff"/></g>`};
window.moroLogo=function(s=1,dark=false){return `<g transform="scale(${s})">${moroSym(42,5)}<text x="58" y="18" font-family="Sora" font-weight="800" font-size="56" letter-spacing="-2" fill="${dark?'#0A0D14':'#fff'}">moro</text><text x="62" y="44" font-family="Sora" font-weight="700" font-size="16" letter-spacing="5" fill="${dark?'#0A0D14':'#FFD9C4'}">CAFÉ</text></g>`};
})();
