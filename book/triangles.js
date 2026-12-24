'use strict'
// Two diagrams. Within each drawing, the horizontal and forward scales match.
function triangleLab(){
 const controls=[
  ['u','픽셀 위치 u',300,900,15,900,'px'],
  ['fx','초점거리 fₓ',300,1200,25,600,'px'],
  ['z','정면 깊이 D',1,10,0.5,4,'m']
 ]
 return `<section id="rayLab" aria-label="픽셀과 깊이로 두 삼각형 맞춰 보기">
  <div class="rayTitle"><strong>같은 방향, 서로 다른 단위</strong><button type="button" class="textbtn" data-preset="reset">초기화</button></div>
  <div class="rayDiagrams"><div><h3>가상 이미지 평면 <small>px</small></h3><div id="rayPixel"></div></div><div><h3>실제 공간 <small>m</small></h3><div id="rayWorld"></div></div></div>
  <div class="rayPanel">
   <div class="rayNumbers" aria-live="polite"></div>
   <div class="rayPresets"><button data-preset="far">깊이 두 배</button><button data-preset="long">초점거리 두 배</button><button data-preset="left">왼쪽 픽셀</button><button data-preset="center">정면</button></div>
   ${controls.map(([id,label,min,max,step,val,unit])=>`<label class="rayControl">${label}<input id="ray-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"><output for="ray-${id}">${val} ${unit}</output></label>`).join('')}
   <div class="rayCalc"></div>
  </div>
 </section>`
}
function connectTriangleLab(el){
 const get=s=>el.querySelector(s)
 const u=get('#ray-u'),fx=get('#ray-fx'),depth=get('#ray-z')
 const fmt=(v,places=3)=>String(+v.toFixed(places)).replace('-','−')
 function draw(node,world,h,w,value,across,ang){
  const flip=w<0,dir=flip?-1:1,ox=155-w/2+dir*10,oy=220
  const width=Math.max(218,Math.abs(w)+120)
  const refH=(world?4:600)*h/value,refW=dir*refH*.5
  const changed=Math.abs(h-refH)>.01 || Math.abs(w-refW)>.01 || flip
  const cx=ox,cy=oy-h,px=ox+w, base=world?'F':'C',point=world?'Q':'P'
  const c='var(--accent)',t='var(--rayAcross)',g='var(--quiet)'
  const forward=(world?'D = ':'fₓ = ')+fmt(value)+(world?' m':' px')
  const horizontal=(world?'X = ':'u − cₓ = ')+fmt(across)+(world?' m':' px')
  const label=(x,y,v,col='var(--ink)',size=16)=>`<text text-anchor="middle" x="${x}" y="${y}" font-size="${size}" font-weight="650" fill="${col}">${v}</text>`
  const circle=(x,y,col)=>`<circle cx="${x}" cy="${y}" r="4.4" stroke="var(--bg)" stroke-width="1.4" fill="${col}"/>`
  const r=Math.min(38,h*.47)
  const path=`M ${ox} ${oy-r} A ${r} ${r} 0 0 ${flip?0:1} ${ox+r*Math.sin(ang)} ${oy-r*Math.cos(ang)}`
  node.innerHTML=`<svg viewBox="${155-width/2} 0 ${width} 256" role="img" aria-label="정면 ${forward}, 가로 ${horizontal}, 방향각 ${fmt(ang*180/Math.PI,2)}도">
   <path d="M${ox} 13V228 M22 ${cy}H288" stroke="${g}" stroke-opacity=".5" stroke-dasharray="4 5"/>
   ${changed&&!flip?`<path d="M${ox} ${oy}V${oy-refH}h${refW}Z" fill="none" stroke="${g}" opacity=".54" stroke-width="1.8" stroke-dasharray="5 4"/>`:''}
   <path d="M${ox} ${oy}V${cy}H${px}Z" fill="var(--accent)" fill-opacity=".14"/>
   <path d="M${ox} ${oy}L${px} ${cy}" stroke="var(--ink)" stroke-width="2.4"/>
   <path d="M${ox} ${oy}V${cy}" stroke="${c}" stroke-width="3.3"/>
   <path d="M${ox} ${cy}H${px}" stroke="${t}" stroke-width="3.3"/>
   ${Math.abs(w)>14?`<path d="M${ox} ${cy+9}h${9*dir}v-9" fill="none" stroke="${g}"/>`:''}
   ${w?`<path d="${path}" stroke="${g}" stroke-width="2" fill="none"/>`:''}
   ${circle(ox,oy,'var(--ink)')}${circle(cx,cy,c)}${circle(px,cy,t)}
   ${label(ox,oy+22,'O')}${label(cx-dir*16,cy+5,base,c)}${label(px+dir*16,cy+5,point,t)}
   ${label(ox-dir*44,(cy+oy)/2+5,world?'D':'fₓ',c,19)}
   ${label(Math.max(75,Math.min(235,(ox+px)/2)),cy-12,world?'X':'u − cₓ',t,16)}
   ${w?`<path d="M${ox+r*Math.sin(ang/2)} ${oy-r*Math.cos(ang/2)} L${ox+dir*46} ${oy-12}" stroke="${g}" stroke-width="1.4" stroke-dasharray="3 2"/>`:''}
   ${label(ox+dir*56,oy-5,w?'θ':'0°',g,16)}
  </svg><div class="rayKey"><b>${forward}</b><b>${horizontal}</b></div>`
 }
 function paint(){
  const a=+u.value-600,f=+fx.value,d=+depth.value,ratio=a/f,x=ratio*d,angle=Math.atan(ratio)
  const pxScale=Math.min(.225,182/f),mScale=Math.min(33,182/d)
  draw(get('#rayPixel'),false,f*pxScale,a*pxScale,f,a,angle)
  draw(get('#rayWorld'),true,d*mScale,x*mScale,d,x,angle)
  for (let ctl of [u,fx,depth])ctl.nextElementSibling.textContent=ctl.value+(ctl===depth?' m':' px')
  get('.rayNumbers').innerHTML=[['기울기 tan θ',fmt(ratio,4)],['각도 θ',fmt(angle*180/Math.PI,2)+'°'],['가로 위치 X',fmt(x)+' m']].map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')
  get('.rayCalc').innerHTML='<div>주점 cₓ = 600 px 고정</div><strong class="formula">'+formula('X = ⟨'+u.value+' − 600/'+fx.value+'⟩ × '+d+' m '+(Math.abs(x*1000-Math.round(x*1000))<1e-8?'=':'≈')+' '+fmt(x)+' m')+'</strong><p>'+(x?'정면으로 '+d+' m 떨어진 곳에서 중심축보다 '+(x<0?'왼쪽':'오른쪽')+'으로 약 '+fmt(Math.abs(x))+' m에 있다.':'픽셀과 주점이 겹친다. 깊이를 바꿔도 가로 위치는 0 m다.')+'</p>'
 }
 el.addEventListener('input',paint)
 el.addEventListener('click',e=>{
  const key=e.target.closest('[data-preset]')?.dataset.preset
  if(!key)return
  const v={reset:[900,600,4],far:[900,600,8],long:[900,1200,4],left:[300,600,4],center:[600,600,4]}[key]
  u.value=v[0];fx.value=v[1];depth.value=v[2];paint()
 })
 paint()
}
