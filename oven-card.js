/* Oven Card — animated electric oven on a smart plug (watts, switch, energy) for Home Assistant.
 * Phases: off, standby, preheating, cooking, done. Styles: futuristic, industrial, sport, retro. */
const OVC_VERSION = "1.0.0";
(()=>{ if(!document.getElementById('hac-font-2')){ const l=document.createElement('link'); l.id='hac-font-2'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&family=Righteous&display=swap'; document.head.appendChild(l); } })();

const OVC_T = {
  it:{off:'Spento',sb:'Standby',pre:'Preriscaldamento',cook:'In cottura',done:'Finito!',un:'Non disponibile',
    cPre:'Preriscaldo',cCook:'Cottura',cDone:'Finito',hOn:'Resistenze accese',hOff:'Resistenze spente',
    el:'tempo',dur:'durata',clk:'ora',pOff:'presa spenta',pw:'Potenza',now:'adesso',ses:'Sessione',last:'Ultima',
    today:'Oggi',start:'Inizio',since:'dalle',end:'FINE',on:'Accendi presa',off2:'Spegni presa',sure:'Tocca di nuovo per confermare'},
  en:{off:'Off',sb:'Standby',pre:'Preheating',cook:'Cooking',done:'Done!',un:'Unavailable',
    cPre:'Preheat',cCook:'Cooking',cDone:'Done',hOn:'Elements on',hOff:'Elements off',
    el:'elapsed',dur:'total',clk:'time',pOff:'plug off',pw:'Power',now:'now',ses:'Session',last:'Last',
    today:'Today',start:'Started',since:'since',end:'END',on:'Turn plug on',off2:'Turn plug off',sure:'Tap again to confirm'}
};

/* Family look (same values as shutter-card) + retro */
const OVC_S = {
  futuristic:{acc:'#00E5FF',txt:'#dff8ff',mute:'#7fa6c0',font:'Orbitron,"Segoe UI",Roboto,sans-serif',num:'Orbitron,ui-monospace,Menlo,monospace',
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,transparent 55%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'background:repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,transparent 1px 18px)',
    border:'1px solid #00E5FF66',radius:'18px',pc:{off:'#6f8aa3',sb:'#dff8ff',pre:'#FF8A3D',cook:'#00E5FF',done:'#5CFFB0'},
    btn:'border:1.5px solid #00E5FF;color:#00E5FF;background:#00E5FF14;box-shadow:0 0 10px #00E5FF55,inset 0 0 10px #00E5FF22;border-radius:10px',
    tile:'background:#00E5FF0d;border:1px solid #00E5FF33;border-radius:10px',val:'color:#dff8ff',
    chip:'border:1px solid #00E5FF33;color:#6f9ab3;border-radius:8px;background:#00E5FF08',
    on:'color:#04101f;background:var(--pc);border-color:var(--pc);box-shadow:0 0 12px var(--pc)',ok:'color:#00E5FF;border-color:#00E5FF66',
    tm:'color:#00E5FF;text-shadow:0 0 14px #00E5FF88',ph:'text-shadow:0 0 10px var(--pc)',
    dsp:'font:700 15px Orbitron,ui-monospace,monospace;fill:#00E5FF;filter:drop-shadow(0 0 3px #00E5FF)'},
  industrial:{acc:'#E0A800',txt:'#f3e7c4',mute:'#a89f86',font:'"Arial Black","Arial Bold",Arial,sans-serif',num:'"Courier New",Courier,monospace',
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',
    deco:'background:radial-gradient(circle at 14px 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at 14px calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 6px)',
    border:'3px solid #6b6e74',radius:'10px',pc:{off:'#8d8778',sb:'#f3e7c4',pre:'#FF6A2A',cook:'#E0A800',done:'#9BD35A'},
    btn:'border:2px solid #1a1a1a;color:#1a1a1a;background:linear-gradient(#f0d27a,#b88a2a);box-shadow:inset 0 1px 0 #fff8,0 2px 0 #000a;border-radius:6px',
    tile:'background:#1b1c1f;border:2px solid #0d0d0e;border-radius:4px;box-shadow:inset 0 1px 0 #ffffff12',val:'color:#E0A800',
    chip:'background:#1b1c1f;color:#8d8778;border:1px solid #000;border-radius:3px',on:'background:var(--pc);color:#111',ok:'color:#E0A800',
    tm:'color:#E0A800',ph:'',dsp:'font:700 15px "Courier New",monospace;fill:#E0A800;filter:drop-shadow(0 0 2px #E0A800)'},
  sport:{acc:'#FF2A2A',txt:'#ffffff',mute:'#9a9a9a',font:'Rajdhani,"Segoe UI",Roboto,sans-serif',num:'Orbitron,ui-monospace,Menlo,monospace',
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'background:repeating-linear-gradient(45deg,#ffffff07 0 4px,transparent 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,transparent 4px 8px),linear-gradient(180deg,transparent 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),transparent calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),transparent calc(100% - 5px))',
    border:'1px solid #FF2A2A88',radius:'14px',pc:{off:'#7a7a7a',sb:'#ffffff',pre:'#FF8A00',cook:'#FF2A2A',done:'#FFB000'},
    btn:'border:none;color:#fff;background:linear-gradient(135deg,#FF2A2A,#FF6A00);transform:skewX(-12deg);border-radius:4px;box-shadow:0 0 12px #FF2A2A66',
    tile:'background:linear-gradient(135deg,#ffffff12,#ffffff04);border-left:3px solid #FF2A2A;border-radius:3px;transform:skewX(-8deg)',val:'color:#fff;font-style:italic',
    chip:'background:#ffffff0d;color:#8a8a8a;transform:skewX(-12deg);border-radius:3px',on:'background:linear-gradient(135deg,var(--pc),#FF6A00);color:#fff',ok:'color:#FF6A00',
    tm:'color:#fff;font-style:italic;text-shadow:0 0 12px #FF2A2A',ph:'font-style:italic;text-shadow:0 0 10px var(--pc)',
    dsp:'font:italic 700 14px Orbitron,ui-monospace,monospace;fill:#fff;filter:drop-shadow(0 0 3px #FF2A2A)'},
  retro:{acc:'#2a9d8f',txt:'#3d2b1f',mute:'#8a7560',font:'Righteous,"Trebuchet MS",sans-serif',num:'Righteous,"Trebuchet MS",sans-serif',
    bg:'linear-gradient(165deg,#f3e9d2,#e6d9bb)',
    deco:'background:linear-gradient(180deg,#fbfcfd 0,#c9ccd1 2px,#9ea3ab 4px,#e4e6ea 6px,transparent 6px),radial-gradient(120% 80% at 100% 0%,#ffffff66,transparent 60%)',
    border:'2px solid #c9ccd1',radius:'22px',pc:{off:'#9a8670',sb:'#3d2b1f',pre:'#d05a3e',cook:'#d05a3e',done:'#1f8577'},
    btn:'border:2px solid #c9ccd1;color:#fffaf0;background:linear-gradient(#36b2a3,#22867a);box-shadow:inset 0 1px 0 #ffffff66,0 3px 0 #1b6b61,0 6px 10px #3d2b1f33;border-radius:999px',
    tile:'background:#fffaf0;border:1.5px solid #d9c9a3;border-radius:14px;box-shadow:inset 0 -2px 0 #efe3c8',val:'color:#3d2b1f',
    chip:'background:#efe3c8;color:#8a7560;border-radius:999px;border:1px solid #d9c9a3',on:'background:var(--pc);color:#fffaf0;border-color:var(--pc)',ok:'color:#2a9d8f;border-color:#2a9d8f88',
    tm:'color:#3d2b1f',ph:'',dsp:''}
};

const p2=n=>String(n).padStart(2,'0');
const ovEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ovTk=(cx,cy,r1,r2,n,a0,st)=>{let d='';for(let i=0;i<n;i++){const a=(a0+i*st)*Math.PI/180,s=Math.sin(a),c=-Math.cos(a);d+=`M${(cx+s*r1).toFixed(1)} ${(cy+c*r1).toFixed(1)}L${(cx+s*r2).toFixed(1)} ${(cy+c*r2).toFixed(1)}`;}return d;};
const ovZ=y=>`M38 ${y}q4 -3 8 0`+'t8 0'.repeat(15);
const ovChv=(x,y,col,d=18)=>[0,1,2].map(i=>`<path class="chv" d="M${x-5} ${y+3}l5-5 5 5" stroke="${col}" style="--d:${d}px;animation-delay:-${(i*.55).toFixed(2)}s"/>`).join('');
const OVC_DC='<radialGradient id="lt" cx=".86" cy=".28" r="1.05"><stop offset="0" stop-color="#ffefc6"/><stop offset=".3" stop-color="#f3a446" stop-opacity=".88"/><stop offset=".72" stop-color="#9e4418" stop-opacity=".92"/><stop offset="1" stop-color="#3a1606"/></radialGradient><linearGradient id="hg" x2="0" y2="1"><stop offset="0" stop-color="#ff3d00" stop-opacity=".55"/><stop offset=".28" stop-color="#ff3d00" stop-opacity="0"/><stop offset=".72" stop-color="#ff3d00" stop-opacity="0"/><stop offset="1" stop-color="#ff3d00" stop-opacity=".55"/></linearGradient><filter id="bl" x="-10%" y="-100%" width="120%" height="300%"><feGaussianBlur stdDeviation="1.6"/></filter>';
const OVC_FOOD={
  pizza:'<path d="M60 143h88l-3 3H63z" fill="#2b2d31"/><ellipse cx="104" cy="137" rx="40" ry="7.5" fill="#a9642a"/><ellipse cx="104" cy="135.5" rx="39" ry="7" fill="#eab466"/><ellipse cx="104" cy="135.3" rx="33" ry="5.3" fill="#cc3a20"/><g fill="#f8d77e"><ellipse cx="90" cy="135" rx="7" ry="2"/><ellipse cx="110" cy="137" rx="8" ry="1.9"/><ellipse cx="121" cy="134" rx="6" ry="1.7"/><ellipse cx="100" cy="133.4" rx="5" ry="1.4"/></g><g fill="#9c1f12"><ellipse cx="83" cy="136.2" rx="3.4" ry="1.4"/><ellipse cx="103" cy="136" rx="3.4" ry="1.4"/><ellipse cx="117" cy="137.6" rx="3.4" ry="1.4"/><ellipse cx="127" cy="134.6" rx="3" ry="1.2"/><ellipse cx="95" cy="133.6" rx="2.8" ry="1.1"/></g><g fill="#2f8a3a"><ellipse cx="97" cy="137.4" rx="2.6" ry="1"/><ellipse cx="113" cy="133.8" rx="2.6" ry="1"/></g>',
  cake:'<rect x="76" y="124" width="56" height="19" rx="2" fill="#3f4349"/><path d="M78 130h52M78 136h52" stroke="#000" stroke-opacity=".2"/><path d="M77 123q27-28 54 0z" fill="#e3a54e"/><rect x="74" y="122.5" width="60" height="3.5" rx="1.5" fill="#8f959d"/><path d="M87 114q12-8 26-3" stroke="#f6cd86" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M96 111q8 4 14-.5" stroke="#a8622a" stroke-width="1.2" fill="none"/>',
  bundt:'<path d="M74 143l5-17h50l5 17z" fill="#c9ccd1" stroke="#8e939b" stroke-width=".8"/><path d="M85 143l2-17M95 143l1-17M104 143v-17M113 143l-1-17M123 143l-2-17" stroke="#8e939b" stroke-width=".9"/><path d="M79 126q1-12 15-12q8 0 10 2q2-2 10-2q14 0 15 12z" fill="#c98a43"/><ellipse cx="104" cy="117" rx="5" ry="1.8" fill="#6e3d14"/><path d="M86 120q7-5 13-5M110 115q9 0 14 7" stroke="#e8b06a" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M90 118h.1M98 116.5h.1M113 116.5h.1M120 119h.1M104 121h.1" stroke="#fffaf0" stroke-width="1.8" stroke-linecap="round"/>'
};

/* Inside of the oven (clipped by the window): light, heating elements, rack, food, heat shimmer, glass */
function ovCav(ph,heat,food,P){
  const A=ph==='pre'||ph==='cook',hot=A&&heat,R=f=>`<rect x="16" y="60" width="176" height="112" ${f}/>`;
  let s=R(`fill="${P.in}"`);
  if(A) s+=R('fill="url(#lt)"'); else if(ph==='done') s+=R('fill="#ff7a2a" opacity=".12"');
  if(hot) s+=R(`fill="url(#hg)"${ph==='cook'?' class="pul"':''}`);
  s+=`<path d="M30 104h148M30 124h148" stroke="#000" stroke-opacity=".25"/><circle cx="171" cy="98" r="3" fill="${A?'#fff6dc':'#4a4a4a'}"${A?' class="lamp"':''}/>`;
  for(const y of [82,154]){ const z=ovZ(y);
    s+=hot?`<path d="${z}" class="glw${ph==='cook'?' pul':''}" filter="url(#bl)"/><path d="${z}" class="el hot${ph==='cook'?' cp':''}"/>`
      :`<path d="${z}" class="el" stroke="${ph==='cook'?'#7a2e16':P.cold}"/>`; }
  s+=`<path d="M30 143h148" stroke="${P.rk}" stroke-width="1.6"/><path d="M30 143h148" stroke="${P.rk}" stroke-width="4" stroke-dasharray="1 11"/>`+OVC_FOOD[food];
  if(A||ph==='done') s+=[76,104,132].map((x,i)=>`<path class="sh${A&&!heat?' sl':''}" d="M${x} 116q-3-5 0-10t0-10t0-10" stroke="${ph==='done'?'#ffffff':'#fff1d0'}" style="animation-delay:-${i*.8}s"/>`).join('');
  return s+'<path d="M58 60h24L42 172H18z" fill="#fff" opacity=".06"/><path d="M92 60h8L60 172h-8z" fill="#fff" opacity=".05"/>';
}

/* One oven front per style. Returns [svg, thermometer geometry for live updates] */
const OVC_D = {
  futuristic(ph,heat,A){
    const off=ph==='off';let u='';
    for(let i=0;i<14;i++) u+=`<rect x="213" y="${162-i*11}" width="12" height="8" rx="2"/>`;
    return [`<svg viewBox="0 0 240 196" class="ov ${ph}"><defs>${OVC_DC}<linearGradient id="bd" x2="0" y2="1"><stop offset="0" stop-color="#10244a"/><stop offset="1" stop-color="#060c1c"/></linearGradient><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="19"><stop offset="0" stop-color="#00E5FF"/><stop offset=".55" stop-color="#C77DFF"/><stop offset="1" stop-color="#FF4D6D"/></linearGradient><clipPath id="wc"><rect x="30" y="72" width="148" height="92" rx="12"/></clipPath><clipPath id="tc"><rect id="tcr" x="200" y="170" width="40" height="0"/></clipPath></defs>
<rect x="8" y="8" width="192" height="178" rx="16" fill="url(#bd)" stroke="#00E5FF" stroke-width="1.5" class="ng"/>
<path d="M76 12h56" stroke="#00E5FF" stroke-opacity=".35" stroke-width="2" stroke-dasharray="5 3"/>
<rect x="16" y="16" width="176" height="30" rx="8" fill="#030814" stroke="#00E5FF" stroke-opacity=".35"/>
<g fill="none" stroke="#C77DFF" stroke-width="1.4" stroke-linecap="round" class="vg"><circle cx="31" cy="31" r="7.5"/><path d="M28.4 28.4a3.7 3.7 0 1 0 5.2 0M31 26v4"/><circle cx="51" cy="31" r="7.5"/><path d="M47.5 31h7M51 27.5v7"/></g>
<text id="dsp" x="104" y="36.5" text-anchor="middle" class="dsp${ph==='done'?' bl':''}"></text>
<circle cx="146" cy="31" r="2.6" fill="${heat?'#FF5A1F':'#163050'}"${heat?' class="pil"':''}/>
<circle cx="174" cy="31" r="9.5" fill="#06122a" stroke="#00E5FF" stroke-opacity=".4"/><path d="M167.4 35.5a7.8 7.8 0 1 1 13.2 0" fill="none" stroke="#C77DFF" stroke-width="2" stroke-linecap="round" class="vg"/><circle cx="${A?179:169}" cy="27" r="1.6" fill="#00E5FF"/>
<rect x="16" y="52" width="176" height="126" rx="12" fill="#061022" stroke="#00E5FF" stroke-opacity=".28"/>
<rect x="46" y="58" width="116" height="5" rx="2.5" fill="#00E5FF" class="ng"/>
<g clip-path="url(#wc)">${ovCav(ph,heat,'pizza',{in:'#03060d',cold:'#1f3654',rk:'#47698c'})}</g>
<rect x="30" y="72" width="148" height="92" rx="12" fill="none" stroke="#00E5FF" stroke-opacity=".6" stroke-width="1.5"/>
<path d="M30 86v-8a6 6 0 0 1 6-6h8M164 72h8a6 6 0 0 1 6 6v8M178 150v8a6 6 0 0 1-6 6h-8M44 164h-8a6 6 0 0 1-6-6v-8" fill="none" stroke="#C77DFF" stroke-width="2.2" class="vg"/>
<rect x="64" y="170" width="80" height="2.4" rx="1.2" fill="${A?'#00E5FF':'#12304d'}"${A?' class="ng"':''}/>
<rect x="208" y="14" width="22" height="160" rx="11" fill="#030814" stroke="#00E5FF" stroke-opacity=".5"/>
<g fill="#0d2340">${u}</g><g fill="url(#tg)" clip-path="url(#tc)">${u}</g>
${ph==='pre'?ovChv(219,60,'#ffffff')+ovChv(219,118,'#ffffff'):''}
<circle cx="219" cy="184" r="5" fill="${off?'#12304d':'#FF4D6D'}"/></svg>`,{t:'v',y:170,l:151}];
  },
  industrial(ph,heat,A){
    const off=ph==='off',
      kn=(x,a)=>`<g transform="rotate(${a} ${x} 32)"><circle cx="${x}" cy="32" r="12.5" fill="#141414" stroke="#3d3d3d" stroke-width="2.6" stroke-dasharray="1.6 1.4"/><circle cx="${x}" cy="32" r="8.5" fill="#2b2b2b" stroke="#000"/><rect x="${x-1.6}" y="21.5" width="3.2" height="9" rx="1.2" fill="url(#bs)"/></g>`,
      B=(x,y,w,h,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#bd)" stroke="#1c1d20" stroke-width="2.5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#br)"/>`,
      rv=p=>p.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#c4c8ce" stroke="#2a2b2e"/>`).join('');
    let tk='';for(let y=30;y<=158;y+=8) tk+=`M209 ${y}h${(y-30)%32?3:5}`;
    return [`<svg viewBox="0 0 240 196" class="ov ${ph}"><defs>${OVC_DC}<linearGradient id="bd" x2="1"><stop offset="0" stop-color="#55595f"/><stop offset=".5" stop-color="#7b7f86"/><stop offset="1" stop-color="#45484d"/></linearGradient><pattern id="br" width="6" height="3" patternUnits="userSpaceOnUse"><path d="M0 1h6" stroke="#fff" stroke-opacity=".07"/></pattern><linearGradient id="bs" x2="0" y2="1"><stop offset="0" stop-color="#f0d27a"/><stop offset="1" stop-color="#a87a22"/></linearGradient><pattern id="hp" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="#E0A800"/><rect x="5" width="5" height="10" fill="#111"/></pattern><clipPath id="wc"><rect x="30" y="72" width="148" height="92" rx="3"/></clipPath><clipPath id="tc"><rect id="tcr" x="200" y="160" width="40" height="0"/></clipPath></defs>
${B(8,8,192,180,5)}${rv([[14,14],[194,14],[14,182],[194,182]])}
<rect x="20" y="16" width="168" height="32" rx="2" fill="#26282c" stroke="#111" stroke-width="2"/>
${kn(38,off?-135:35)}
<rect x="62" y="22" width="66" height="20" rx="1.5" fill="#0d0805" stroke="#000" stroke-width="1.5"/>
<text id="dsp" x="95" y="36.5" text-anchor="middle" class="dsp${ph==='done'?' bl':''}"></text>
<circle cx="143" cy="32" r="5" fill="${heat?'#ff3b1a':'#4a1410'}" stroke="url(#bs)" stroke-width="1.6"${heat?' class="pil"':''}/>
${kn(170,A?75:off?-135:-25)}
${B(16,54,176,124,3)}${rv([[23,61],[185,61],[23,171],[185,171]])}
<rect x="46" y="57" width="6" height="10" fill="#222"/><rect x="156" y="57" width="6" height="10" fill="#222"/>
<rect x="38" y="58" width="132" height="7" rx="3.5" fill="url(#bs)" stroke="#1a1a1a"/>
<g clip-path="url(#wc)">${ovCav(ph,heat,'cake',{in:'#08080a',cold:'#40444b',rk:'#6b7078'})}</g>
<rect x="30" y="72" width="148" height="92" rx="3" fill="none" stroke="#1a1a1a" stroke-width="5"/>
<rect x="88" y="168" width="32" height="6" rx="1" fill="url(#bs)" stroke="#1a1a1a" stroke-width=".8"/>
<rect x="16" y="180" width="176" height="5" fill="${A?'url(#hp)':'#2a2b2e'}"/>
<rect x="207" y="10" width="26" height="180" rx="4" fill="url(#bs)" stroke="#1a1a1a" stroke-width="1.5"/>
<path d="${tk}" stroke="#4a3608"/><circle cx="220" cy="15.5" r="2" fill="#7a5a1a"/>
<rect x="214" y="22" width="12" height="142" rx="6" fill="#efe8d4" stroke="#5a4a1e"/>
<rect x="216.5" y="24" width="7" height="146" rx="3.5" fill="#c0161c" clip-path="url(#tc)"/>
<circle cx="220" cy="174" r="9" fill="${off?'#5a1c1c':'#c0161c'}" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="217" cy="171" r="2.4" fill="#fff" opacity=".35"/>
${ph==='pre'?ovChv(220,70,'#1a1a1a')+ovChv(220,124,'#1a1a1a'):''}</svg>`,{t:'v',y:160,l:134}];
  },
  sport(ph,heat,A){
    const off=ph==='off',kn=(x,c,a)=>`<circle cx="${x}" cy="31" r="10.5" fill="#1a1a1a" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="31" r="6.5" fill="#2a2a2a"/><path d="M${x} 31v-8" stroke="#fff" stroke-width="2" stroke-linecap="round" transform="rotate(${a} ${x} 31)"/>`;
    let u='';for(let i=0;i<12;i++){const y=168-i*13;u+=`<path d="M${(215-(y-12)*5/176).toFixed(1)} ${y}h14l-2 9h-14z"/>`;}
    return [`<svg viewBox="0 0 240 196" class="ov ${ph}"><defs>${OVC_DC}<pattern id="cf" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#121212"/><path d="M0 0h3v3H0zM3 3h3v3H3z" fill="#212121"/></pattern><linearGradient id="gs" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="rg" x2="1"><stop offset="0" stop-color="#FF2A2A"/><stop offset="1" stop-color="#FF6A00"/></linearGradient><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" y1="177" x2="0" y2="25"><stop offset="0" stop-color="#FFB000"/><stop offset=".5" stop-color="#FF6A00"/><stop offset="1" stop-color="#FF2A2A"/></linearGradient><clipPath id="wc"><path d="M42 72H180L166 164H28Z"/></clipPath><clipPath id="tc"><rect id="tcr" x="200" y="177" width="40" height="0"/></clipPath></defs>
<rect x="8" y="8" width="192" height="178" rx="12" fill="url(#cf)" stroke="#FF2A2A" stroke-opacity=".75" stroke-width="1.5"/><rect x="8" y="8" width="192" height="178" rx="12" fill="url(#gs)"/>
<path d="M24 16h166l-6 30H18z" fill="#0a0a0a" stroke="#333"/>
${kn(38,'#FF2A2A',off?-120:40)}
<path d="M64 21h68l-3 20H61z" fill="#050505" stroke="#2a2a2a"/>
<text id="dsp" x="96" y="36.5" text-anchor="middle" class="dsp${ph==='done'?' bl':''}"></text>
<path d="M141 26h12l-2 10h-12z" fill="${heat?'#FF6A00':'#2a2a2a'}"${heat?' class="pil"':''}/>
${kn(169,'#FF6A00',A?60:off?-120:0)}
<rect x="16" y="52" width="176" height="126" rx="8" fill="#0c0c0c" stroke="#2a2a2a"/>
<path d="M52 57h112l-4 7H48z" fill="url(#rg)"/>
<g clip-path="url(#wc)">${ovCav(ph,heat,'pizza',{in:'#060606',cold:'#3a3a3a',rk:'#666'})}</g>
<path d="M42 72H180L166 164H28Z" fill="none" stroke="url(#rg)" stroke-width="2"/>
<path d="M28 168h92l-2 4H26z" fill="#FF2A2A"/><path d="M124 168h52l-2 4h-52z" fill="#FF6A00"/>
<path d="M211 12h22l-5 176h-22z" fill="#0a0a0a" stroke="#333"/>
<g fill="#262626">${u}</g><g fill="url(#tg)" clip-path="url(#tc)">${u}</g>
${ph==='pre'?ovChv(219,64,'#ffffff')+ovChv(218,122,'#ffffff'):''}</svg>`,{t:'v',y:177,l:152}];
  },
  retro(ph,heat,A){
    const off=ph==='off',kn=(x,g,a)=>`<circle cx="${x}" cy="31" r="12.5" fill="url(#${g})" stroke="#2b1a10" stroke-width=".8"/><path d="M${x} 31v-10" stroke="#f3e9d2" stroke-width="2.2" stroke-linecap="round" transform="rotate(${a} ${x} 31)"/><circle cx="${x}" cy="31" r="3.8" fill="url(#cr)"/>`,
      arc='M121.34 36A10 10 0 1 1 138.66 36';
    return [`<svg viewBox="0 0 240 196" class="ov ${ph}"><defs>${OVC_DC}<linearGradient id="en" x2="0" y2="1"><stop offset="0" stop-color="#fdf7e8"/><stop offset="1" stop-color="#e2d2ae"/></linearGradient><linearGradient id="cr" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".45" stop-color="#c9ccd1"/><stop offset=".55" stop-color="#9ea3ab"/><stop offset="1" stop-color="#e9ebee"/></linearGradient><radialGradient id="bk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8a5a3a"/><stop offset="1" stop-color="#2b1a10"/></radialGradient><radialGradient id="bt" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6fd0c3"/><stop offset="1" stop-color="#1b6b61"/></radialGradient><linearGradient id="ga" x2="1"><stop offset="0" stop-color="#2a9d8f"/><stop offset=".55" stop-color="#e9c46a"/><stop offset="1" stop-color="#e76f51"/></linearGradient><clipPath id="wc"><rect x="32" y="78" width="144" height="82" rx="18"/></clipPath></defs>
<g transform="translate(16 0)">
<rect x="22" y="182" width="18" height="9" rx="3" fill="#3d2b1f"/><rect x="168" y="182" width="18" height="9" rx="3" fill="#3d2b1f"/>
<rect x="8" y="8" width="192" height="176" rx="22" fill="url(#en)" stroke="#cdb98e" stroke-width="1.5"/>
<path d="M28 12.5h152" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>
${kn(34,'bk',off?-130:40)}
<circle cx="80" cy="31" r="14" fill="url(#cr)"/><circle cx="80" cy="31" r="11.4" fill="#fffaf0"/><path d="${ovTk(80,31,9,10.6,12,0,30)}" stroke="#3d2b1f"/>
<g transform="translate(80 31)" stroke="#3d2b1f" stroke-linecap="round"><path id="hh" d="M0 0v-6" stroke-width="2"/><path id="hm" d="M0 0v-9" stroke-width="1.2"/></g><circle cx="80" cy="31" r="1.6" fill="#e76f51"/>
<circle cx="130" cy="31" r="16.5" fill="url(#cr)"/><circle cx="130" cy="31" r="14" fill="#fffaf0"/>
<path d="${arc}" fill="none" stroke="#eadfc6" stroke-width="3.4"/><path id="tf" d="${arc}" fill="none" stroke="url(#ga)" stroke-width="3.4" pathLength="100" stroke-dasharray="0 100"/>
<path d="${ovTk(130,31,12.2,13.6,9,-120,30)}" stroke="#3d2b1f" stroke-width=".8"/>
${ph==='pre'?ovChv(130,42,'#e76f51',3):''}
<g transform="translate(130 31)"><g${ph==='pre'?' class="tw"':''}><path id="tn" d="M0 2v-14" stroke="#e76f51" stroke-width="1.6" stroke-linecap="round"/></g></g><circle cx="130" cy="31" r="2.2" fill="#3d2b1f"/>
${kn(176,'bt',A?80:off?-130:-30)}
<rect x="8" y="50" width="192" height="5" fill="url(#cr)"/>
<rect x="16" y="60" width="176" height="118" rx="16" fill="url(#en)" stroke="#d3c29a" stroke-width="1.2"/>
<rect x="50" y="63" width="6" height="8" rx="2" fill="#9ea3ab"/><rect x="152" y="63" width="6" height="8" rx="2" fill="#9ea3ab"/>
<rect x="42" y="64" width="124" height="7" rx="3.5" fill="url(#cr)" stroke="#8e939b" stroke-width=".8"/>
<g clip-path="url(#wc)">${ovCav(ph,heat,'bundt',{in:'#1d140e',cold:'#6b625a',rk:'#8e939b'})}</g>
<rect x="32" y="78" width="144" height="82" rx="18" fill="none" stroke="url(#cr)" stroke-width="5"/>
<path d="M44 169h46M118 169h46" stroke="#2a9d8f" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="104" cy="169" rx="10" ry="4.2" fill="#e76f51" stroke="url(#cr)" stroke-width="1.5"/>
</g></svg>`,{t:'d'}];
  }
};

class OvenCard extends HTMLElement {
  static getStubConfig(h){ const s=(h&&h.states)||{}; const e=Object.keys(s).find(k=>k.startsWith('sensor.')&&(s[k].attributes||{}).unit_of_measurement==='W'); return {entity:e||'sensor.oven_power'}; }
  setConfig(c){
    if(!c||!c.entity) throw new Error('entity (power sensor in W) is required');
    const n=(v,d)=>v!=null&&v!==''&&isFinite(v)?Number(v):d;
    this.c=Object.assign({style:'futuristic',lang:'it'},c,{heating_above:n(c.heating_above,500),idle_below:n(c.idle_below,30)});
    this._lk='oven-card:'+c.entity;
    let D=null; try{ D=JSON.parse(localStorage.getItem(this._lk)); }catch(e){}
    this._D=D&&typeof D==='object'?D:{};
    if(this._D.s&&typeof this._D.s.s!=='number') this._D.s=null;
    if(!this.shadowRoot){ this.attachShadow({mode:'open'}); this.shadowRoot.addEventListener('click',e=>this._click(e)); }
    this._k=null; this._rec=0;
  }
  getCardSize(){ return 5; }
  getGridOptions(){ return {columns:12,rows:'auto'}; }
  connectedCallback(){ this._go(); }
  disconnectedCallback(){ clearInterval(this._iv); clearTimeout(this._at); this._iv=this._at=null; this._arm=0; }
  _go(){ if(!this._iv&&this.isConnected&&this._h) this._iv=setInterval(()=>{ this._adv(); this._render(); },1000); }
  set hass(h){
    this._h=h; const c=this.c; if(!c) return;
    const st=h.states[c.entity],sw=c.switch?h.states[c.switch]:null;
    if(st!==this._ps||sw!==this._pw){ this._ps=st; this._pw=sw; this._adv(); }
    this._render(); this._go();
    if(c.energy&&Date.now()-(this._tf||0)>3e5){ this._tf=Date.now(); this._today(); }
    if(!this._rec&&this._ph()!=='off'){ this._rec=1; this._recover(); }
  }

  /* ---- readings ---- */
  _num(id){ const s=id&&this._h.states[id],v=s?parseFloat(s.state):NaN; return isNaN(v)?null:v; }
  _u(id){ const s=id&&this._h.states[id]; return s&&s.attributes?s.attributes.unit_of_measurement:''; }
  _w(){ const v=this._num(this.c.entity); return v!=null&&this._u(this.c.entity)==='kW'?v*1e3:v; }
  _E(){ const e=this.c.energy,v=this._num(e); return v!=null&&this._u(e)==='Wh'?v/1e3:v; }
  _pr(){ const p=this.c.price; if(p==null||p==='') return null; const n=Number(p); return isNaN(n)?this._num(p):n; }
  _sk(S,E){ return S.kf!=null?S.kf:E!=null&&S.e0!=null&&E>=S.e0?E-S.e0:S.k; }
  _fin(S,E){ const e=S.lo!=null?S.lo:S.lt; return {e,d:e-S.s,k:this._sk(S,E)}; }

  /* ---- session state machine (one sample at a time; also replays history) ----
     s start, e0 energy at start, k integrated kWh, lt/lw last sample, p preheating,
     ho elements off since, lo idle since, d done at, kf final kWh */
  _step(D,t,w,E,rep){
    const c=this.c,hi=c.heating_above,lo=c.idle_below; let S=D.s;
    if(S&&!S.d){
      if(S.lo!=null&&t-S.lo>=9e4){ S.kf=this._sk(S,E); D.l=this._fin(S,E); S.d=S.lo+9e4; }
      else if(!rep&&t-S.lt>9e5&&w<lo){ D.l=this._fin(S,E); S=null; }
    }
    if(S&&S.d&&(t-S.d>18e4||w>hi)) S=null;
    if(!S){ if(w>hi) S={s:t,e0:E,k:0,lt:t,lw:w,p:1,ho:null,lo:null}; }
    else if(!S.d){
      S.k+=S.lw*Math.max(0,t-S.lt)/3.6e9; S.lt=t; S.lw=w;
      if(S.p&&S.ho!=null&&t-S.ho>=1e4) S.p=0;
      if(w>hi) S.ho=null; else if(S.ho==null) S.ho=t;
      if(w<lo){ if(S.lo==null) S.lo=t; } else S.lo=null;
    }
    D.s=S;
  }
  _adv(){
    const h=this._h,c=this.c,D=this._D; if(!h||!c) return;
    const sw=c.switch?h.states[c.switch]:null;
    if(sw&&sw.state==='off'){ if(D.s){ if(!D.s.d) D.l=this._fin(D.s,this._E()); D.s=null; this._save(); } return; }
    const w=this._w(); if(w==null) return;
    this._step(D,Date.now(),w,this._E()); this._save();
  }
  _save(){ try{ const D=this._D; if(D.s||D.l) localStorage.setItem(this._lk,JSON.stringify(D)); else localStorage.removeItem(this._lk); }catch(e){} }
  _ph(){
    const c=this.c,sw=c.switch?this._h.states[c.switch]:null,S=this._D.s; this._un=0;
    if(sw&&sw.state==='off') return 'off';
    if(this._w()==null&&(!sw||sw.state==='unavailable'||sw.state==='unknown')){ this._un=1; return 'off'; }
    return !S?'sb':S.d?'done':S.p?'pre':'cook';
  }
  async _today(){
    let v=null;
    try{ const r=await this._h.callWS({type:'recorder/statistic_during_period',statistic_id:this.c.energy,calendar:{period:'day'},types:['change']});
      if(r&&r.change!=null&&isFinite(r.change)) v=Number(r.change)/(this._u(this.c.energy)==='Wh'?1e3:1); }catch(e){}
    this._td=v; this._render();
  }
  /* Rebuild the session from the last 6 h of history: works across devices and after missed endings */
  async _recover(){
    const h=this._h,c=this.c; if(!h.callWS) return;
    try{
      const r=await h.callWS({type:'history/history_during_period',start_time:new Date(Date.now()-216e5).toISOString(),entity_ids:[c.entity],minimal_response:true,no_attributes:true,significant_changes_only:false});
      const m=this._u(c.entity)==='kW'?1e3:1;
      const rows=((r&&r[c.entity])||[]).map(x=>[typeof x.lu==='number'?x.lu*1e3:typeof x.lc==='number'?x.lc*1e3:Date.parse(x.last_updated||x.last_changed),parseFloat(x.s!=null?x.s:x.state)*m])
        .filter(x=>!isNaN(x[0])&&!isNaN(x[1])).sort((a,b)=>a[0]-b[0]);
      if(rows.length<2) return;
      const D={s:null,l:null},L=this._D.s;
      rows.forEach(([t,w])=>this._step(D,t,w,null,1));
      const w=this._w(); if(w!=null) this._step(D,Date.now(),w,null,1);
      const S=D.s,E=this._E();
      if(S&&!S.d) S.e0=L&&L.e0!=null&&Math.abs(S.s-L.s)<18e4?L.e0:E!=null?E-S.k:null;
      D.l=D.l||this._D.l; this._D=D; this._save(); this._k=null; this._render();
    }catch(e){}
  }

  /* ---- actions ---- */
  _click(e){
    if(e.target.closest('.bt')){ e.stopPropagation(); this._press(); return; }
    if(e.target.closest('.art,.nm')){ const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:this.c.entity}; this.dispatchEvent(ev); }
  }
  _press(){
    const c=this.c,h=this._h,sw=h&&c.switch&&h.states[c.switch];
    if(!sw||(sw.state!=='on'&&sw.state!=='off')) return;
    clearTimeout(this._at);
    if(!this._arm){ this._arm=1; this._at=setTimeout(()=>{ this._arm=0; this._render(); },3000); }
    else { this._arm=0; h.callService(c.switch.split('.')[0],sw.state==='on'?'turn_off':'turn_on',{entity_id:c.switch}); }
    this._render();
  }

  /* ---- view ---- */
  _render(){
    const h=this._h,c=this.c; if(!h||!c) return;
    const T=this.T=OVC_T[c.lang]||OVC_T.it,ph=this._ph(),w=this._w(),heat=ph!=='off'&&w!=null&&w>c.heating_above;
    const st=h.states[c.entity],sw=c.switch?h.states[c.switch]:null,D=this._D;
    const name=c.name||(st&&st.attributes&&st.attributes.friendly_name)||c.entity;
    const t2=D.s?'s':D.l?'l':'',t3=c.energy&&this._td!=null?'t':D.s?'b':'';
    const k=[c.style,c.lang,name,ph,heat,this._un,t2,t3,sw&&sw.state,this._arm,c.switch].join('|');
    if(k!==this._k){ this._k=k; this._paint(ph,heat,name,t2,t3,sw); }
    this._live(ph,heat);
  }
  _paint(ph,heat,name,t2,t3,sw){
    const c=this.c,T=this.T,st=OVC_S[c.style]?c.style:'futuristic',S=OVC_S[st],A=ph==='pre'||ph==='cook',R=st==='retro',hot=R?'#d05a3e':'#FF6A2A';
    const [svg,th]=OVC_D[st](ph,heat,A); this._th=th;
    const sh=R?`0 10px 24px #3d2b1f45,0 2px 5px #3d2b1f26,inset 0 1px 0 #fff${A&&heat?`,0 0 0 1px ${hot}88`:''}`:`0 0 ${A?24:14}px ${A?(heat?hot:S.acc)+'66':S.acc+'2a'}`;
    const ix={pre:0,cook:1,done:2}[ph],swOk=sw&&(sw.state==='on'||sw.state==='off');
    const tl=(l,i)=>`<div class="tl"><em>${l}</em><b id="${i}"></b><small id="${i}2"></small></div>`;
    const _cm=[...this.shadowRoot.children].filter(n=>n.localName==='card-mod');this.shadowRoot.innerHTML=`<style>
:host{display:block}
ha-card{display:block;position:relative;overflow:hidden;padding:14px 14px ${st==='sport'?24:st==='industrial'?18:16}px;color:${S.txt};font-family:${S.font};background:${S.bg};border:${S.border};border-radius:${S.radius};box-shadow:${sh};container-type:inline-size;--pc:${S.pc[ph]}}
ha-card::before{content:'';position:absolute;inset:0;${S.deco};pointer-events:none}
${st==='futuristic'?'ha-card::after{content:"";position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,#00E5FF12,transparent);animation:ovscan 5s linear infinite;pointer-events:none}':''}
.hz{${st==='industrial'&&A?'position:absolute;left:0;right:0;bottom:0;height:7px;background:repeating-linear-gradient(-45deg,#E0A800 0 10px,#111 10px 20px);background-size:28px 7px;animation:ovhz 1s linear infinite':'display:none'}}
.row{display:flex;gap:14px;align-items:center;position:relative;z-index:1}
.art{flex:0 0 43%;max-width:270px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.art svg{width:100%;height:auto;display:block}
.info{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}
.top{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:21px}
.nm{font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:.8;font-weight:700;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hp{flex:none;display:flex;align-items:center;gap:5px;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:3px 8px;border-radius:999px;border:1px solid;color:${S.mute}}
.hp i{width:7px;height:7px;border-radius:50%;background:currentColor}
.hp.on{color:${hot};background:${hot}1c}
.hp.on i{box-shadow:0 0 8px ${hot};animation:ovb 1s ease-in-out infinite}
.ph{font-size:${st==='sport'?23:18}px;line-height:1.1;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--pc);${A||ph==='done'?S.ph:''}}
.ph.dn{animation:ovpop 1.4s ease-in-out infinite;transform-origin:0 50%}
.tmw{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap}
.tm{font:${st==='industrial'?700:900} 36px/1 ${S.num};${S.tm};font-variant-numeric:tabular-nums;white-space:nowrap}
.off .tm{opacity:.4}
.tc{font-size:11px;letter-spacing:1px;text-transform:uppercase;opacity:.7}
.chips{display:flex;gap:5px}
.chips span{flex:1 1 auto;min-width:0;text-align:center;font-size:10px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;padding:5px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${S.chip}}
.chips span.on{${S.on}}
.chips span.ok{${S.ok}}
.chips span.ok::before{content:'\\2713  '}
.tiles{display:grid;grid-template-columns:repeat(${t3?3:2},minmax(0,1fr));gap:6px}
.tl{padding:6px 8px;min-width:0;${S.tile}}
.tl>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis${st==='sport'?';transform:skewX(8deg)':''}}
.tl em{font-style:normal;font-size:9.5px;letter-spacing:1px;text-transform:uppercase;opacity:.7}
.tl b{font:700 16px/1.3 ${S.num};${S.val}}
.tl b i{font-size:10px;font-style:normal;margin-left:3px;opacity:.75}
.tl small{font-size:10.5px;opacity:.75;min-height:13px}
.bt{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:12px;padding:9px 6px;cursor:pointer;position:relative;z-index:1;font:700 13px ${S.font};letter-spacing:1.5px;text-transform:uppercase;text-align:center;${S.btn}}
.bt:active{filter:brightness(1.25)}
.bt.arm{animation:ovb .8s ease-in-out infinite}
.bt.dis{opacity:.45;cursor:default}
.ov.off{filter:${R?'saturate(.4) brightness(.86)':'brightness(.6) saturate(.45)'}}
.ng{filter:drop-shadow(0 0 3px #00E5FF)}
.vg{filter:drop-shadow(0 0 2px #C77DFF)}
.off .ng,.off .vg{filter:none}
.dsp{${S.dsp};letter-spacing:1px}
.el{fill:none;stroke-width:2.2;stroke-linecap:round}
.hot{stroke:#ff7a33}
.glw{fill:none;stroke:#ff2a00;stroke-width:6;opacity:.6}
.pul{animation:ovp 1.5s ease-in-out infinite}
.cp{animation:ovc 1.5s ease-in-out infinite}
.lamp{filter:drop-shadow(0 0 4px #ffd27a)}
.sh{fill:none;stroke-width:1.5;stroke-linecap:round;opacity:0;animation:ovs 2.4s ease-in infinite}
.sh.sl{animation-duration:3.8s}
.chv{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:0;animation:ovr 1.65s linear infinite}
.pil,.bl{animation:ovb 1.1s ease-in-out infinite}
.tw{animation:ovw 1.8s ease-in-out infinite}
@keyframes ovp{50%{opacity:.2}}
@keyframes ovc{50%{stroke:#9c3214}}
@keyframes ovs{0%{transform:translateY(6px);opacity:0}35%{opacity:.6}100%{transform:translateY(-14px);opacity:0}}
@keyframes ovr{0%{transform:translateY(var(--d));opacity:0}30%,60%{opacity:.9}100%{transform:translateY(calc(var(--d) * -1));opacity:0}}
@keyframes ovb{50%{opacity:.35}}
@keyframes ovw{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes ovscan{to{top:110%}}
@keyframes ovhz{to{background-position:28px 0}}
@keyframes ovpop{50%{transform:scale(1.07)}}
@container (max-width:470px){.row{flex-direction:column;align-items:stretch}.art{flex:none;width:82%;max-width:300px;margin:0 auto}}
@container (max-width:340px){.tl{padding:5px 6px}.tl b{font-size:13px}.tl small{font-size:9.5px}.tm{font-size:30px}}
@media (prefers-reduced-motion:reduce){ha-card *,ha-card::after{animation:none!important}}
</style><ha-card class="${st} ${ph}"><span class="hz"></span>
<div class="row"><div class="art">${svg}</div><div class="info">
<div class="top"><div class="nm">${ovEsc(name)}</div>${ph!=='off'&&ph!=='done'?`<div class="hp${heat?' on':''}"><i></i>${heat?T.hOn:T.hOff}</div>`:''}</div>
<div class="ph${ph==='done'?' dn':''}">${ph==='off'&&this._un?T.un:T[ph]}</div>
<div class="tmw"><span class="tm" id="tm"></span><span class="tc">${ph==='off'?(this._un?'':T.pOff):ph==='sb'?T.clk:ph==='done'?T.dur:T.el}</span></div>
<div class="chips">${[T.cPre,T.cCook,T.cDone].map((l,i)=>`<span class="${ix==null?'':i<ix?'ok':i===ix?'on':''}">${l}</span>`).join('')}</div>
<div class="tiles">${tl(T.pw,'vw')}${tl(t2==='l'?T.last:T.ses,'vs')}${t3?tl(t3==='t'?T.today:T.start,'vt'):''}</div>
</div></div>
${c.switch?`<button class="bt${this._arm?' arm':''}${swOk?'':' dis'}"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 3v8M6.6 6.6a7.5 7.5 0 1 0 10.8 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><span>${this._arm?T.sure:!swOk?T.un:sw.state==='on'?T.off2:T.on}</span></button>`:''}
</ha-card>`;_cm.forEach(n=>this.shadowRoot.appendChild(n));
  }
  /* Values that change every second or with every reading: updated in place, no re-render */
  _live(ph,heat){
    const r=this.shadowRoot,q=i=>r.getElementById(i),c=this.c,T=this.T,D=this._D,S=D.s,now=Date.now(),E=this._E(),pr=this._pr(),w=this._w(),en=c.lang==='en';
    const set=(i,v)=>{ const e=q(i); if(e&&e.innerHTML!==v) e.innerHTML=v; };
    const kw=n=>n==null?'—':(n<10?n.toFixed(2):n.toFixed(1)).replace('.',en?'.':',')+'<i>kWh</i>';
    const eu=n=>pr==null||n==null?'':en?'€'+n.toFixed(2):n.toFixed(2).replace('.',',')+' €';
    const hm=t=>{ const d=new Date(t); return p2(d.getHours())+':'+p2(d.getMinutes()); };
    const ms=S?(S.d?S.lo:now)-S.s:0,t=Math.max(0,Math.floor(ms/1e3)),H=Math.floor(t/3600),M=Math.floor(t/60)%60,s=t%60;
    set('tm',ph==='off'?'--:--':ph==='sb'?hm(now):H?H+':'+p2(M)+':'+p2(s):M+':'+p2(s));
    set('dsp',ph==='off'?'':ph==='sb'?hm(now):ph==='done'?T.end:H?H+'h'+p2(M):p2(M)+':'+p2(s));
    set('vw',w==null?'—':Math.round(w)+'<i>W</i>'); set('vw2',T.now);
    if(S){ const k=this._sk(S,E); set('vs',kw(k)); set('vs2',eu(k*pr)||T.since+' '+hm(S.s)); }
    else if(D.l){ const m=Math.round(D.l.d/6e4); set('vs',kw(D.l.k)); set('vs2',(m<60?m+"'":Math.floor(m/60)+'h'+p2(m%60)+"'")+(pr!=null?' · '+eu(D.l.k*pr):'')); }
    else { set('vs','—'); set('vs2',''); }
    if(c.energy&&this._td!=null){ set('vt',kw(this._td)); set('vt2',eu(this._td*pr)); } else if(S){ set('vt',hm(S.s)); set('vt2',''); }
    /* thermometer: estimated, no probe (preheat follows a 5-minute exponential rise) */
    const f=ph==='off'?0:ph==='sb'?.06:ph==='pre'?Math.min(.94,.1+.86*(1-Math.exp(-ms/3e5))):ph==='cook'?(heat?1:.95):.62,g=this._th;
    if(g&&g.t==='v'){ const e=q('tcr'); if(e){ e.setAttribute('y',(g.y-g.l*f).toFixed(1)); e.setAttribute('height',(g.l*f+40).toFixed(1)); } }
    else if(g){ const d=new Date(),a=q('tf'),n=q('tn'),hh=q('hh'),mm=q('hm');
      if(a) a.setAttribute('stroke-dasharray',(f*100).toFixed(1)+' 100');
      if(n) n.setAttribute('transform',`rotate(${(-120+240*f).toFixed(1)})`);
      if(hh) hh.setAttribute('transform',`rotate(${(d.getHours()%12)*30+d.getMinutes()/2})`);
      if(mm) mm.setAttribute('transform',`rotate(${d.getMinutes()*6})`); }
  }
}

if(!customElements.get('oven-card')) customElements.define('oven-card',OvenCard);
window.customCards=window.customCards||[];
if(!window.customCards.find(x=>x.type==='oven-card')) window.customCards.push({type:'oven-card',name:'Oven Card',description:'Animated electric oven on a smart plug: preheating, cooking, done, session and daily kWh and cost. Styles: futuristic, industrial, sport, retro.',preview:true});
console.info(`%c OVEN-CARD %c v${OVC_VERSION} `,'color:#1a0d05;background:#FF6A2A;font-weight:700','color:#FF6A2A;background:#1a0d05');
