function scanner(){
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
let floor='',dots='',wallpanels='',slats='',leaves='',lenses='',samples=''
const A=[220,215],B=[540,124],C=[792,204],D=[472,295]
for(let i=1;i<12;i++)floor+='<path d="M'+mix(A,B,i/12)+' L'+mix(D,C,i/12)+' M'+mix(A,D,i/12)+' L'+mix(B,C,i/12)+'"/>'
for(let i=1;i<9;i++)wallpanels+='<path d="M'+mix(A,B,i/9)+' v-91" />'
for(let i=1;i<6;i++)wallpanels+='<path d="M'+mix(B,C,i/6)+' v-112" />'
for(let i=0;i<6;i++)slats+='<path d="M'+(680+6*i)+','+(111+i*1.9)+' v57" stroke="#aec7e7" stroke-width="3"/>'
for(let i=0;i<10;i++)leaves+='<path transform="translate(708 211) rotate('+(-70+14*i)+')" d="M0 0 Q-13 -27 0 -'+(27+(i*17)%26)+' Q11 -19 0 0" fill="'+['#365f83','#78a9ba','#416f87','#579394'][i%4]+'"/>'
for(const [x,y] of [[22,21],[52,38],[22,55]])lenses+='<g transform="translate('+x+' '+y+')"><circle r="16" fill="#08132b" stroke="#8fa4c1" stroke-width="1.4"/><circle r="13" fill="url(#lens)" stroke="#354c69" stroke-width="1.4"/><circle r="7" fill="#0b1427" stroke="#263949"/><circle cx="3" cy="-4" r="2.7" fill="#7babec" opacity=".68"/><circle cx="-3" cy="3" r="1.4" fill="#436ed6"/></g>'
function points(x,y,n,m,slope){
 let out=''
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)out+='<circle cx="'+(x+5*i)+'" cy="'+(y+5*j+5*i*slope)+'" r="1.25"/>'
 return out
}
for(const [i,x0,y0,spread] of [[0,459,149,29],[1,626,60,25]]){
 const R=(dx,dy)=>[x0+dx,y0+dy+dx*.31]
 let rays=''
 for(let j=-3;j<=3;j++)rays+='<path d="M154 125 L'+R(1,j*spread/3)+'" opacity="'+(j===0?.95:.37)+'" stroke-width="'+(j===0?2:.9)+'"/>'
 dots+='<g class="target t'+i+'"><path d="M154 125 L'+R(-20,-spread)+' L'+R(20,-spread)+' L'+R(20,spread)+' L'+R(-20,spread)+'Z" fill="url(#fan)"/><g stroke="#197cff">'+rays+'</g><g fill="#1476ff">'+points(x0-20,y0-spread-6,9,(spread*2)/5+1,.31)+'</g><circle cx="'+x0+'" cy="'+y0+'" r="12" fill="#ff793e" opacity=".23"/><circle cx="'+x0+'" cy="'+y0+'" r="6" fill="#ff6a23" stroke="white" stroke-width="2"/><path d="M154 125 L'+x0+' '+y0+'" stroke="#126bfa" stroke-width="2" stroke-linecap="round"/><path class="beam" d="M'+x0+' '+y0+' L154 125" stroke="#c2f8ff" stroke-width="2.8" stroke-dasharray="15 110" stroke-linecap="round"/><path d="M'+x0+' '+y0+' L154 125" stroke="#ff823a" stroke-opacity=".8" stroke-width="1.5" transform="translate(0 5)" stroke-dasharray="4 5"/></g>'
}
return `<section class="scanner" id="scan" data-aim="0"><div class="visual">
<svg viewBox="0 0 840 318" role="img" aria-label="아이폰에서 기둥 또는 뒤쪽 벽으로 빛이 갔다가 돌아오는 원리">
<defs>
<linearGradient id="fan" x1="0" x2="1"><stop stop-color="#1256ff" stop-opacity=".72"/><stop offset="1" stop-color="#3199ff" stop-opacity=".22"/></linearGradient>
<linearGradient id="fplane" x2=".75" y2="1"><stop stop-color="#b3c6ea"/><stop offset="1" stop-color="#f6faff"/></linearGradient>
<linearGradient id="pane" x1=".2" x2="1" y2=".4"><stop stop-color="#f8fcff"/><stop offset="1" stop-color="#c9dafa"/></linearGradient>
<linearGradient id="sidewall"><stop stop-color="#acbfdf"/><stop offset="1" stop-color="#e6efff"/></linearGradient>
<linearGradient id="phone" x2=".93" y2=".45"><stop stop-color="#6d829c"/><stop offset=".25" stop-color="#344b69"/><stop offset="1" stop-color="#142544"/></linearGradient>
<linearGradient id="rim" x2="0" y2="1"><stop stop-color="#112237"/><stop offset=".12" stop-color="#92aac7"/><stop offset=".22" stop-color="#192742"/><stop offset=".82" stop-color="#405576"/><stop offset=".94" stop-color="#a8bcd6"/><stop offset="1" stop-color="#061328"/></linearGradient>
<radialGradient id="lens"><stop stop-color="#657993"/><stop offset=".54" stop-color="#162e50"/><stop offset=".87" stop-color="#061124"/><stop offset="1" stop-color="#435a79"/></radialGradient>
<linearGradient id="window" x1="0" y1="1" x2=".6" y2=".1"><stop stop-color="#274c7e"/><stop offset=".57" stop-color="#89b5e2"/><stop offset=".58" stop-color="#6894ce"/><stop offset="1" stop-color="#315c92"/></linearGradient>
<filter id="shade" x="-40%" width="180%" y="-90%" height="300%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
<path fill="#4570bc" filter="url(#shade)" opacity=".25" d="M216 230 L535 150 L800 220 L470 312Z"/>
<g stroke-linejoin="round" stroke-width="1">
<path d="M220 215L472 295L792 204V215L472 307L220 227Z" fill="#92add9"/><path d="M220 215L472 295V307L220 227Z" fill="#b4cbec"/>
<path d="M220 215 L540 124 L792 204 L472 295Z" fill="url(#fplane)"/>
<g stroke="#96afd2" opacity=".52" stroke-width=".8">${floor}</g>
<path d="M220 215L540 124V28L220 119Z" fill="url(#pane)"/>
<path d="M220 119L540 28L532 24L212 115Z" fill="#fff"/><path d="M220 119L212 115V211L220 215Z" fill="#a1bcdf"/>
<path d="M540 124L792 204V92L540 12Z" fill="url(#sidewall)"/>
<path d="M540 12L552 9L804 89L792 92Z" fill="#fff"/>
<path d="M792 92L804 89V200L792 204Z" fill="#acbed9"/>
<g stroke="#9bb4d9" opacity=".52" stroke-width=".8">${wallpanels}</g>
<path d="M220 207L540 116L792 196" fill="none" stroke="#92afd5" stroke-width="4"/>
<g transform="matrix(1 -.285 0 1 329 114)">
<rect width="81" height="70" fill="#8aa6ca"/><rect x="4" y="3" width="77" height="67" fill="url(#window)"/>
<path d="M43 3V70" stroke="#eff7ff" stroke-width="2"/><path d="M38 35V48M48 35V48" stroke="white" stroke-width="2"/>
<rect x="25" y="-16" width="36" height="10" rx="1.8" fill="#648bc4"/><path d="M34 -11H51" stroke="#eaf1ff" stroke-width="2"/>
</g>
<g transform="matrix(1 .317 0 1 670 80)">
<rect width="93" height="86" fill="#8da9d8"/>
<rect x="5" y="4" width="88" height="82" fill="url(#window)"/>
<path d="M9 31H93 M9 58H93" stroke="#f6fbff" stroke-opacity=".32"/>
<path d="M32 4V86M65 4V86" stroke="#cde6ff" stroke-width="2"/>
<path d="M-4 -13H98V3H-4Z" fill="#366bce"/>
<path d="M7 -5H40 M45 -5H53" stroke="white" stroke-width="3" stroke-linecap="round"/>
</g>
<path d="M415 208L465 226L553 201L500 189Z" fill="#7399d7" opacity=".33"/>
<path d="M435 91L484 106V218L435 203Z" fill="url(#pane)" stroke="#cadbf5"/>
<path d="M484 106L519 96V208L484 218Z" fill="#94b4e3"/>
<path d="M435 91L470 81L519 96L484 106Z" fill="#fff" stroke="#d2e1f7"/>
<path d="M435 195L484 210L519 200" stroke="#718fc2" stroke-width="3" fill="none"/>
<path d="M484 106V217" stroke="#fff" opacity=".8"/>
<ellipse cx="714" cy="234" rx="29" ry="7" fill="#758cbc" opacity=".2"/>
<path d="M692 207L696 232Q709 238 721 232L725 207" fill="#fbfdff"/><path d="M708 210L708 235L721 232L725 207" fill="#bdd2ea"/>
<ellipse cx="708" cy="207" rx="16.5" ry="4" fill="#9eb6d5"/>${leaves}
</g>
<ellipse cx="121" cy="272" rx="75" ry="10" filter="url(#shade)" opacity=".28" fill="#4365a3"/>
<g transform="matrix(.9 .18 -.095 .97 107 43)">
<rect x="-10" y="3" width="114" height="211" rx="21" fill="url(#rim)" stroke="#263a5b"/>
<rect width="111" height="212" rx="20" fill="url(#phone)" stroke="#bacce6" stroke-width="1.4"/>
<path d="M-9 65v18 M-9 93v20" stroke="#091f3e" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(7 9)">
<rect x="-1" y="1" width="73" height="78" rx="17" fill="#102444"/><rect width="74" height="76" rx="16" fill="url(#phone)" stroke="#7e92ac"/>
${lenses}<circle cx="53" cy="12" r="7" fill="#fff2d7"/><circle cx="53" cy="64" r="8" fill="#153255" stroke="#92abd4"/><circle cx="53" cy="64" r="5" fill="#55baff"/>
</g>
<path d="M39 135l12 -24h15c16 1 14 18 -4 19H52l-3 5Z" fill="#acd1ff" opacity=".34"/><ellipse cx="61" cy="120" rx="4.5" ry="3.5" fill="#243956"/>
</g>
${dots}
<circle cx="154" cy="125" r="10" fill="#4bbcff" opacity=".4"/><circle cx="154" cy="125" r="4" fill="#f0ffff"/>
</svg><div id="distance" class="measure" aria-live="polite">3 m</div></div>
<div class="scan-controls"><div class="targets" role="group" aria-label="거리 측정 대상"><button aria-pressed="true" data-target="0">기둥</button><button aria-pressed="false" data-target="1">뒤쪽 벽</button></div><div class="measurements"><span>왕복 시간 <b id="ns">20 ns</b></span><i></i><span>편도 거리 <b id="met">3 m</b></span></div></div></section>`
}
