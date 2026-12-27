'use strict'
const $ = s => document.querySelector(s)
const symbols = {
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9.1 9a3 3 0 1 1 4.6 2.5Q12 12.6 12 14 M12 17h.01',
  close:'M6 6l12 12M18 6L6 18', left:'m14.5 5-7 7 7 7', right:'m9 5 7 7-7 7', down:'m5 9 7 7 7-7',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1', arrow:'M4 12h16m-6-6 6 6-6 6',
  phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2 M10 5h4 M11 19h2',
  alert:'M10.2 4a2 2 0 0 1 3.6 0L22 19q.5 2-2 2H4q-2.5 0-2-2Z M12 9v5 M12 17h.01',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 16v-5M12 7.5h.01',
  check:'M4 12l5 5L20 6', refresh:'M3 12a9 9 0 1 0 3-6.7L3 8m0-6v6h6',
  flag:'M5 22V4q3-2 7 0t8 0v10q-4 2-8 0t-7 0',
  download:'M12 3v12m-5-5 5 5 5-5 M3 16v4h18v-4',
  saved:'M4 6h16v14H4zM8 6V3h8v3M8 13l3 3 5-6',
  wifi:'M3 10a14 14 0 0 1 18 0M6 13a9.5 9.5 0 0 1 12 0M9 16a5 5 0 0 1 6 0 M12 19h.01',
  file:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6M9 16h4',
  cursor:'M3 10 21 3 14 21l-3-8Z',
  scan:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M3 12h18'
}
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><path d="${symbols[k]}"/></svg>`
for (const node of document.querySelectorAll('[data-icon]')) node.outerHTML=icon(node.dataset.icon)

// A schematic of a single right turn. It is not a surveyed floor plan.
const course = `<figure class="course">
<svg class="map" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 302" role="img" aria-label="예시 코스. A 표지판에서 직진해 B 모퉁이에서 오른쪽으로 돌아 C 입구에 도착합니다.">
<defs>
 <linearGradient id="floor" x2=".8" y2="1"><stop stop-color="#eef5ff"/><stop offset="1" stop-color="#fff"/></linearGradient>
 <linearGradient id="wall"><stop stop-color="#d4e4fd"/><stop offset="1" stop-color="#a9c4e9"/></linearGradient>
 <linearGradient id="glass" x1="0" x2=".8" y2="1"><stop stop-color="#5276a8"/><stop offset="1" stop-color="#a4c6f0"/></linearGradient>
 <linearGradient id="blue" x2=".5" y2="1"><stop stop-color="#4586ff"/><stop offset="1" stop-color="#104bd9"/></linearGradient>
 <pattern id="grid" patternUnits="userSpaceOnUse" width="68" height="34" x="6" y="1"><path d="m0 17 34-17 34 17-34 17Z" fill="none" stroke="#dce6f6"/></pattern>
 <filter id="shade" x="-.3" y="-.5" width="1.6" height="2"><feGaussianBlur stdDeviation="8"/></filter>
 <g id="tree">
  <ellipse rx="21" ry="7" fill="#8aa8cd" opacity=".33"/>
  <path d="M-12-20h24L9 0Q0 5-9 0Z" fill="#fff"/><path d="M3-20h9L9 0Q6 2 3 2Z" fill="#c3d5ee"/>
  <ellipse cy="-20" rx="12" ry="5" fill="#52818f"/>
  <path d="M0-18q-19-3-22-24Q-6-40 0-18Q-10-45 1-58Q11-46 0-18Q8-44 23-43Q22-26 0-18" fill="#408b92"/>
  <path d="M1-18Q-10-21-12-48Q3-42 1-18Q2-39 16-51Q18-30 1-18" fill="#68b7ad"/>
 </g>
</defs>
<path d="M48 217 380 48 603 169 447 246 380 210 198 300Z" fill="#91aed9" opacity=".38" filter="url(#shade)"/>
<path d="M40 201v10l150 75 190-95 86 43 135-67v-10l-135 67-86-43-190 95Z" fill="#a7bfde"/>
<path d="M40 201 380 31 601 157 466 224 380 181 190 276Z" fill="url(#floor)"/>
<path d="M40 201 380 31 601 157 466 224 380 181 190 276Z" fill="url(#grid)"/>
<path d="M43 202V153L380 3v36Z" fill="url(#wall)"/>
<path d="m380 3 221 105v49L380 39Z" fill="#d0e2fc"/>
<path d="M43 153 380 3 601 108" stroke="white" stroke-width="6" fill="none"/>
<path d="M43 199 380 36 601 153" stroke="#7396c6" stroke-width="3" fill="none" opacity=".7"/>
<g transform="matrix(1 -.475 0 1 163 138)">
 <rect width="121" height="43" y="-43" fill="#aec5e6" stroke="#f6fbff" stroke-width="4"/>
 <path d="M1-40H118V-1H1Z" fill="url(#glass)"/>
 <path d="M5-41h19L41-1H21ZM48-41h7L74-1h-8Z" fill="#fff" opacity=".25"/>
 <path d="M40-42V0M80-42V0" stroke="#ecf4ff" stroke-width="3"/>
</g>
<g transform="matrix(1 .51 0 1 425 62)">
 <path d="M0 0v-40h86V0Z" stroke="#f6faff" stroke-width="3" fill="url(#glass)"/>
 <path d="M30-40V0M58-40V0" stroke="#fff" stroke-width="2"/>
</g>
<use href="#tree" x="321" y="85"/>
<g transform="translate(113 178)">
 <ellipse rx="30" ry="8" fill="#a2bde0" opacity=".33"/>
 <path d="M-19-55 -26-59V-5L-19 0Z" fill="#7194c3"/>
 <g transform="skewY(-24)">
  <rect x="-19" y="-63" width="38" height="63" rx="2" fill="white"/>
  <rect x="-16" y="-60" width="32" height="31" fill="#124ec7"/>
  <path d="M-10-20H10M-10-14H3" stroke="#91b0d6" stroke-width="3"/>
  <text y="-39" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">B1</text>
 </g>
</g>
<g transform="matrix(1 -.5 0 1 509 203)">
 <path d="M-8-4V-92L86-92L92-84H0V0Z" fill="#bbceea"/>
 <path d="M-8-4V-92L0-84V0Z" fill="#84a6d4"/>
 <rect width="92" y="-84" height="84" fill="#fafdff"/>
 <path d="M8 0V-61H84V0" fill="url(#glass)"/>
 <path d="M46-61V0M8-24H84" stroke="#ddebff" stroke-width="2"/>
 <path d="M13-61H26L50 0H37ZM36-61H42L65 0H59Z" fill="#fff" opacity=".22"/>
 <path d="M6-80H86V-64H6Z" fill="#3463af"/>
 <path d="M19-72H57M63-72H72" stroke="white" stroke-width="3" stroke-linecap="round"/>
</g>
<path d="M211 259 380 175 447 209V164L380 130 211 214Z" fill="#d9ebff" opacity=".66"/>
<path d="M211 259V214L380 130 447 164V209M380 175V130M275 227V182M333 199V154" stroke="#9ebae0" stroke-width="2" fill="none"/>
<path d="M211 214 380 130 447 164" fill="none" stroke="white" stroke-width="4"/>
<use href="#tree" x="455" y="215"/>
<g fill="none" stroke-linejoin="round" stroke-linecap="round">
 <path d="M143 222 380 103 515 171" stroke="#fff" stroke-width="16"/>
 <path d="M143 222 380 103 515 171" stroke="#145ae3" stroke-width="9"/>
 <path d="M243 175l13-10-16-2M442 126l8 12-16 2" stroke="#145ae3" stroke-width="6"/>
</g>
<g fill="white" stroke="#1353ce" stroke-width="5"><circle cx="143" cy="222" r="10"/><circle cx="380" cy="103" r="9"/><circle cx="515" cy="171" r="9" stroke="#ed692f"/></g>
<g fill="#134bb4" font-size="20" font-weight="760" text-anchor="middle">
 <path d="M143 234V252H112M380 92V65" fill="none" stroke="#5881ba" stroke-width="2.5"/>
 <rect x="28" y="233" width="110" height="39" rx="19.5" fill="#144ebb"/>
 <text x="83" y="259" fill="white">A 표지판</text>
 <rect x="320" y="23" width="120" height="39" rx="19.5" fill="#144ebb"/>
 <text x="380" y="49" fill="white">B 모퉁이</text>
 <path d="M520 185v24l26 13" fill="none" stroke="#df7b45" stroke-width="2.5"/>
 <rect x="527" y="209" width="97" height="39" rx="19.5" fill="#c7501d"/>
 <text x="575" y="235" fill="white">C 입구</text>
</g>
</svg>
<figcaption>예시 코스<span>한 층에서 한 번 꺾는 길</span></figcaption></figure>`


// Text in double asterisks is an on-device control or a status to look for.
const rich = str => str.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
const rows = items => '<ol class="rows">'+items.map(([title,body])=>`<li><h3>${title}</h3><p>${rich(body)}</p></li>`).join('')+'</ol>'
const detail = (title,content,opened=false)=>`<details${opened?' open':''}><summary>${title}${icon('down')}</summary><div class="inside">${content}</div></details>`
const note = (text,kind='info')=>`<div class="note ${kind}">${icon(kind)}<p>${rich(text)}</p></div>`
const jump = (id,title)=>`<a class="jump" href="#${id}">${title} ${icon('arrow')}</a>`
const topic = (key,label)=>`<button class="topic" data-help="${key}">${icon('help')}${label}${icon('right')}</button>`
const transfer = (from,format,to)=>`<div class="transfer" aria-label="파일 전달"><span>${icon('phone')}${from}</span><b>${icon('file')}${format}</b><span>${icon('phone')}${to}</span></div>`
const installApple = rows([
 ['Mac에서 프로젝트 열기','팀의 3.0 현장판 프로젝트를 통째로 풀고 **iOS/PathPassLab.xcodeproj**를 Xcode로 여세요. 함께 들어 있는 Android 폴더도 유지하세요.'],
 ['실제 아이폰 연결','아이폰에서 컴퓨터를 신뢰한 뒤 Xcode에서 **PathPassLab → Signing &amp; Capabilities → Team**을 선택하세요. 필요하면 Xcode 설정에서 Apple 계정을 추가하세요.'],
 ['아이폰에서 실행','실행 대상을 연결한 아이폰으로 정하고 **⌘R**을 누르세요. 개발자 모드 요청이 뜨면 아이폰 **설정 → 개인정보 보호 및 보안 → 개발자 모드**에서 재시동과 확인을 마친 뒤 다시 실행하세요.'],
 ['홈 화면 확인','**PathPass Lab**을 다시 열고 **새 지도 만들기**가 보이는지 확인하세요. 수집에는 iOS 16 이상, LiDAR가 있는 아이폰 Pro 또는 Pro Max가 필요해요.']
])
const installGalaxy = rows([
 ['기기 확인','Android 8 이상에서 <a href="https://developers.google.com/ar/devices" target="_blank" rel="noopener noreferrer">ARCore 지원 모델 ↗</a>인지 확인하세요. 구글 플레이에서 **Google Play AR 서비스**를 설치하거나 업데이트하세요.'],
 ['팀에서 받은 APK 열기','**내 파일 → 다운로드 → PathPass-Galaxy-v3.0.0.apk → 설치 → 열기** 순으로 누르세요. 팀이 전달한 파일인지 확인하고, 설치가 차단되면 기기 관리자나 팀에 문의하세요.'],
 ['준비 상태 확인','앱을 다시 열고 **지도 가져오기**를 찾으세요. **안내 체험하기**는 연습용 수동 지도예요. 실시간 안내를 시험하려면 아이폰이 만든 지도가 필요해요.']
])
const issues = {
 install:['출발 전에 앱을 설치하려면',detail('아이폰 설치 · Mac 필요',installApple)+detail('갤럭시 설치 · APK',installGalaxy)],
 switch:['가이드를 보려고 앱을 나왔어요','<p>아이폰은 화면 잠금이나 앱 전환으로 수집·안내가 끝날 수 있어요. 마지막으로 저장된 지도를 열어 A·B·C와 경로를 확인하세요. 빠진 구간이 있으면 새 회차로 수집하세요.</p><p>갤럭시는 추적이 초기화될 수 있어요. 남은 기록을 먼저 저장하고 중단된 회차로 구분하세요. 이후에는 다른 휴대폰으로 가이드를 보세요.</p>'],
 capture:['장면이 늘지 않거나 이름을 못 붙여요','<p>카메라 권한과 라이다 센서가 가려졌는지 확인하세요. 무늬가 있는 표지판과 바닥이 함께 보이게 천천히 옆으로 움직이세요. 장면 수가 늘면 멈춰 이름을 붙이고 최근 기록을 확인하세요.</p><p>최소 2장면이 있어야 종료할 수 있어요. 220장면에 도달하면 수집이 끝나므로 짧은 코스로 시작하세요.</p>'],
 wall:['경로가 유리벽이나 통제 구역을 지나가요','<p>실제 통행이 가능할 때까지 지도 공유를 멈추세요. **바닥과 통로 검토 → 통행 제한선**을 고르고 막힌 구간 양 끝을 찍으세요. **적용 → 저장** 뒤 A에서 C로 가는 길을 확인하세요.</p><p>제한선 근처 40 cm의 연결도 막힙니다. 이전에 추가한 자동 통로는 다시 검토하고, 새 파일을 보내 수신 기기에서 다시 가져오세요.</p>'],
 share:['실시간 지도 공유가 회색이에요','<p>출발지와 목적지를 잇는 열린 길이 있는지 확인하세요. 특징점이 8개 이상인 장면도 최소 두 개 필요해요. 지점이 비어 있거나 장면이 부족하면 문틀과 고정 표식을 여러 방향에서 담아 다시 만드세요.</p>'],
 import:['갤럭시에 카메라 안내 버튼이 없어요','<p>지도를 열고 **실시간 위치 지원** 표시를 확인하세요. 일반 지도와 실시간 지도 모두 .ppnav로 끝납니다. 아이폰에서 **갤럭시용 실시간 지도 공유**로 다시 내보내세요.</p><p>ARCore 지원 여부와 Google Play AR 서비스도 확인하세요. 카메라를 거부했다면 **설정에서 카메라 허용**을 누르세요.</p>'],
 iphone:['아이폰에서 수동 안내만 나와요','<p>단일 구역에서는 **기기에 저장한 지도**에서 **3D 지도**를 선택하세요. 아이폰에서 .ppnav를 열면 지점을 직접 확인하는 안내가 나와요. 다른 라이다 아이폰을 쓴다면 원본 .ppmap을 옮겨 통로를 다시 검토하세요.</p>'],
 locate:['A에서 내 위치를 못 찾아요','<p>처음 찍었던 표지판과 문틀을 함께 비추세요. 안전한 곳에서 옆으로 조금 움직였다가 A에서 처음 정한 방향을 다시 보세요. 위치가 다른 복도로 잡히면 걷기 전에 관찰자가 기록하세요.</p><p>계속 실패하면 이번 기록을 저장하세요. 수동 안내가 필요하면 아이폰은 **직접 출발지를 선택해 안내받기**, 갤럭시는 **위치를 못 찾나요? 지점 직접 선택**을 눌러요. 수동으로 도착한 시도는 따로 세세요.</p>'],
 missed:['B에서 위치를 잃었거나 번호가 달라요','<p>B에 서 있다면 위치가 없어도 돈 뒤 **기준점 1 기록**을 한 번 누르세요. 2번으로 바뀌었는지 확인하세요. 단, 이미 도착 화면이면 **도착 기준점 1 기록**을 누르고 조기 도착으로 남기세요.</p><p>B를 건너뛰었거나 두 번 눌렀다면 C에서 번호를 맞추려 하지 마세요. 파일과 사유를 저장한 뒤 새로 시작하세요.</p>'],
 early:['입구 전에 도착이 떴어요','<p>실제 위치·시각·마지막 기록 번호를 적으세요. 예정한 B에서 떴다면 **도착 기준점 1 기록**을 눌러요. B와 C 사이라면 가짜 C 기록을 만들지 마세요.</p><p>갤럭시는 도착이 확정되면 추적이 끝나요. 현재 기록을 저장하고 조기 도착으로 표시하세요. 자동 분석이 놓칠 수 있어 관찰 메모도 남겨야 해요.</p>'],
 late:['C에 왔는데 도착 표시가 없어요','<p>입구 앞에서 안전하게 멈춰 표식을 다시 비추세요. 정해 둔 대기 시간이 끝나도 안 뜨면 **기준점 2 기록**만 한 번 누르고 미도착으로 남기세요. 나중에 도착이 뜨더라도 버튼을 한 번 더 누르지 마세요.</p>'],
 log:['기준점 기록 버튼이 없어요','<p>안내 시작 전 아이폰은 **안내 설정 · 현장 테스트 → 현장 기록 저장**, 갤럭시는 **현장 테스트 기록**을 켜야 해요. 수동 안내에서는 지원하지 않아요. 이전 시도를 기록 누락으로 남기고 새 시도에서 다시 확인하세요.</p>'],
 lost:['갤럭시에서 위치 확인이 중단됐어요','<p>**위치 확인 중단** 화면에 **이전 기록 내보내기**가 보이면 먼저 파일을 저장하세요. 그다음 **다시 시도**를 누르고 A로 돌아가세요.</p>'],
 csv:['실측표가 열리지 않거나 결과가 이상해요','<p>아이폰의 **실측표 예시 저장** 양식은 기준점 3개짜리예요. 이번 코스는 B와 C만 누르므로 예시 행을 모두 교체하세요. 시작점 0행은 방향까지 실측했을 때만 넣고 마지막 쉼표를 유지하세요.</p><p>UTF-8 쉼표 구분 CSV를 쓰세요. 안내 기록의 열을 바꾸지 말고, 중간본과 최종본이 중복되지 않았는지 확인하세요. 같은 지도·기기·목적지·시작 방향끼리 묶어 비교하세요.</p>']
}
const groups=[
 ['준비','현장 준비','두 기기 함께'],
 ['지도 제작','아이폰 지도 제작','라이다 아이폰'],
 ['갤럭시','갤럭시 길안내','갤럭시'],
 ['아이폰','아이폰 길안내','아이폰'],
 ['결과','결과 비교','아이폰']
]
const keepOpen = phone=>note('**가이드는 '+phone+'에서 보세요.** 테스트 중인 폰은 앱을 전환하거나 화면을 잠그면 기록이 끊길 수 있어요.','alert')
const walking = (galaxy) => `<div class="locations">
  <section><b>A</b><div><h3>표지판 앞에서 첫 위치 확인</h3><p>촬영 때와 같은 방향으로 문틀과 표지판을 비추세요. 내 위치와 방향이 맞으면 출발하세요.</p><strong>자동 기록 · 0번은 누르지 않아요</strong></div></section>
  <section><b>B</b><div><h3>모퉁이를 돈 뒤 멈추기</h3><p>실제 B에서 C를 바라보고 한 번만 누르세요. 위치가 안 잡혀도 기록하고 번호가 2로 바뀌었는지 보세요.</p><strong>기준점 1 기록</strong></div></section>
  <section><b>C</b><div><h3>실제 입구 앞에서 멈추기</h3><p>입구를 비추고 도착 표시를 확인하세요. 아래 두 경우 중 하나만 누르세요.</p>
    <div class="choice"><span>도착 표시가 뜨면</span><strong>도착 기준점 2 기록</strong><span>끝까지 안 뜨면</span><strong>기준점 2 기록</strong></div>
  </div></section>
</div>`+note(galaxy?'**아직 안내를 종료하지 마세요.** 다음 단계에서 갤럭시 기록을 파일로 저장해요.':'입구에서 기록한 뒤 **안내 종료**를 누르면 아이폰에 기록이 저장돼요.',galaxy?'alert':'info')+topic('early','도착이 너무 일찍 떴어요')+topic('missed','기준점 번호가 달라요')
const steps=[
 {
  id:'start',group:0,short:'진행 순서와 설치',title:'코엑스 현장 테스트',
  intro:'아이폰으로 짧은 복도를 지도에 담고, 다른 사람이 갤럭시와 아이폰으로 같은 입구를 찾아가요.',
  body:course+
   note('**두 대 중 한 대는 가이드용으로 쓰세요.** 아이폰으로 지도를 만들 땐 갤럭시로 이 페이지를 보세요. 안내 중인 폰에서 앱을 바꾸면 추적이 끊길 수 있어요.','phone')+
   '<h2>출발 전 앱 설치</h2><p class="sub">두 기기에 팀에서 받은 3.0 현장판을 설치하세요. 이미 설치했다면 다음 단계로 넘어가세요.</p>'+
   detail('아이폰 · Mac과 Xcode로 설치',installApple)+detail('갤럭시 · APK 설치',installGalaxy),
  check:'두 기기에서 앱이 열려요'
 },
 {
  id:'course',group:0,short:'코스 정하기',title:'표지판, 모퉁이, 입구를 정하세요',
  intro:'한 층에서 오른쪽으로 한 번 꺾는 짧은 길로 시작하세요. 그림은 연습용이고, 실제 위치는 현장에서 골라요.',
  body:course+rows([
    ['A · 출발 표지판','촬영이 허용된 한적한 복도에서 다시 찾기 쉬운 표지판을 고르세요. 바닥에서 서 있을 자리를 정하고 휴대폰 정면을 B로 향하세요.'],
    ['B · 모퉁이와 C · 실제 입구','B에서 오른쪽으로 돌았을 때 보이는 입구 하나를 C로 정하세요. 같은 매장에 문이 여러 개면 어떤 문인지 구분하세요.'],
    ['관찰자가 따로 재기','멈춘 자리의 휴대폰 중심을 기준으로 줄자로 A–B, B–C를 재세요. B에서 돈 뒤와 C에서는 모두 B에서 C로 향한 방향을 유지해요. 지도 이름과 회차를 적으세요.']
  ])+detail('위치 오차까지 비교하려면','<p>구간 길이 두 개만으로는 지도에서 A가 어디인지 알 수 없어요. 지도 원점과 축을 아는 경우에만 A의 X·Z 좌표와 방향을 별도로 재세요. 알 수 없으면 0으로 채우지 말고 실제 도착과 잘못된 안내를 메모하세요.</p>')+note('C에서 도착 표시를 얼마나 기다릴지 미리 정하세요. 두 기기 모두 같은 시간만큼 기다리고, 통행을 막지 않는 곳에 멈춰서 버튼을 누르세요.'),
  check:'A·B·C와 방향, 두 구간의 길이를 기록했어요'
 },
 {
  id:'scan',group:1,short:'공간 기록 시작',title:'A에서 새 지도를 만드세요',
  intro:'아이폰 Pro 또는 Pro Max로 수집해요. 갤럭시를 든 팀원이 다음 동작을 읽어 주세요.',
  body:keepOpen('갤럭시')+rows([
   ['지도 이름 입력','아이폰 앱 홈 **새 지도 만들기**에서 **지도 이름**에 구역과 회차를 쓰세요. 예를 들어 ‘코엑스 B1 복도 01’처럼 구분해요.'],
   ['카메라 켜기','**공간 기록 시작**을 누르세요. 처음이면 **카메라 열고 시작하기**를 누르고 카메라 접근을 허용하세요.'],
   ['장면 수 확인','아이폰을 세로로 들고 A 표지판과 문틀, 바닥이 같이 보이게 비추세요. 천천히 시선을 옮기며 장면 수가 늘어나는지 확인하세요.']
  ])+topic('capture','장면 수가 늘지 않아요'),check:'장면이 기록되고 있어요'
 },
 {
  id:'mark',group:1,short:'세 지점 기록',title:'A, B, C에 이름을 붙이세요',
  intro:'세 곳 모두 같은 순서예요. 잠시 멈춘 상태에서 이름을 붙이고, 최근 기록을 확인한 다음 이동하세요.',
  body:note('**지점 이름** 입력 → **지금 위치에 이름 붙이기** → **최근 기록** 확인','scan')+rows([
   ['A에서 시작','표지판 앞에서 **A**라고 입력하고 이름을 붙이세요. 이름은 가장 최근에 기록한 장면에 붙어요.'],
   ['B에서 방향 전환','모퉁이까지 천천히 걸은 뒤 멈춰 **B**를 붙이세요. 방향을 바꿀 때도 문틀이나 기둥이 계속 보이게 하세요.'],
   ['C에서 종료','실제 입구 앞에 서서 **C**를 붙이고 최근 기록까지 확인하세요. **기록 종료 · 지도 만들기**를 눌러 지도가 나올 때까지 기다리세요.']
  ])+detail('같은 장소를 다시 인식하는지도 보려면','<p>별도 회차에서 C를 기록한 뒤 종료하지 말고 A로 돌아오세요. 처음과 비슷한 방향을 보며 조금 움직인 뒤 종료하세요. 미리보기 목적지는 마지막 장면 대신 직접 C로 지정하세요.</p>')+topic('capture','이름 붙이기 버튼이 회색이에요'),
  check:'지도에 A·B·C가 모두 있어요'
 },
 {
  id:'review',group:1,short:'경로 확인',title:'파란 길이 실제 복도를 따라가나요?',
  intro:'벽이나 닫힌 문을 지나가는 경로가 보이면 공유하기 전에 수정하세요.',
  body:rows([
   ['A와 C 선택','**미리 볼 출발지**에서 A, **목적지**에서 C를 선택하세요. **기록한 길로 약 …** 표시와 거리를 확인하세요.'],
   ['통행 가능한 길 확인','**경로**에서 파란 선이 모퉁이를 따라가는지 확인하세요. **3D 공간**과 **보정 전**도 번갈아 보며 벽과 이동 경로가 맞는지 살펴보세요.'],
   ['수정했다면 저장','처음 만든 지도는 자동 저장돼요. 변경한 경우 오른쪽 위 **저장**을 누르고 **저장됨**과 A–C 경로를 다시 확인하세요.']
  ])+topic('wall','경로가 유리벽을 지나가요')+detail('통로를 추가해야 할 때만','<p>직접 걸어온 길만으로도 시험할 수 있어요. 새 통로가 필요하면 <strong>바닥과 통로 검토 → 통로 찾기 → 바닥에서 통로 찾기</strong>를 누르세요. 실제로 걸어서 확인한 곳만 <strong>확인한 길 추가 → 걸어서 확인한 길 추가 → 적용 → 저장</strong> 순으로 승인하세요.</p>'),
  check:'저장된 경로가 실제 A–B–C와 맞아요'
 },
 {
  id:'share',group:1,short:'갤럭시에 공유',title:'실시간 지도를 갤럭시로 보내세요',
  intro:'갤럭시가 주변을 알아보려면 길 정보와 문틀의 특징이 함께 든 파일이 필요해요.',
  body:transfer('아이폰','.ppnav v2','갤럭시')+rows([
   ['공유 방식 고르기','**다른 휴대폰에 길 공유 → 갤럭시용 실시간 지도 공유 → 공유 준비**를 누르세요. **일반 길찾기 지도 공유**는 수동 안내용이에요.'],
   ['팀에만 파일 보내기','공유 화면에서 팀 전용 채널로 **PathPass-Live-….ppnav** 파일을 보내세요. 실내 구조가 들어 있어 공개 채널에는 올리지 마세요.'],
   ['갤럭시에 저장','갤럭시에서 파일을 내려받고 **내 파일 → 다운로드** 등 저장 위치를 확인하세요. 지도를 수정했다면 새 파일을 다시 보내고 가져와야 해요.']
  ])+detail('다른 아이폰에서 카메라 안내를 하려면','<p>제작한 폰에서는 저장된 3D 지도를 그대로 써요. 다른 라이다 아이폰은 <strong>기술 검증 결과와 원본 내보내기 → 원본 지도 준비 → ppmap 공유하기</strong>로 받은 원본을 <strong>지도 가져오기</strong>로 여세요. 외부 원본의 연결과 통로를 다시 검토하고 저장하세요.</p>')+topic('share','실시간 지도 공유를 누를 수 없어요')+note('이제 아이폰에서 이 가이드의 **갤럭시** 메뉴를 누르세요. 갤럭시를 든 사람이 A로 돌아가 안내를 시작해요.','phone'),
  check:'갤럭시에 실시간 지도 파일을 받았어요'
 },

 {
  id:'galaxy',group:2,short:'갤럭시 안내 시작',title:'갤럭시로 지도를 여세요',
  intro:'지도를 만들지 않은 사람이 갤럭시를 들고 A에 서세요. 위치와 기록 설정을 먼저 확인해요.',
  body:keepOpen('아이폰')+rows([
   ['실시간 지도 가져오기','**지도 가져오기**를 눌러 받은 .ppnav를 고르세요. **경로 미리보기**에서 **실시간 위치 지원** 표시를 확인하세요. 이미 가져왔다면 지도 선택 후 **경로 찾기**를 누르세요.'],
   ['도착지를 C로 선택','**도착** 옆 지점 이름을 누르고 **C → 카메라로 실시간 안내 시작**을 선택하세요. 실제 출발 위치는 카메라로 찾아요.'],
   ['기록 스위치 켜기','**현장 테스트 기록**을 켜세요. 걸음도 비교하려면 **걸음으로 위치 보완**을 켜고 **한 걸음 … cm**에서 실제 한 걸음 길이와 가까운 값을 고르세요.'],
   ['위치 찾기','**카메라로 위치 찾기**를 누르고 카메라와 필요한 신체 활동 권한을 허용하세요. A의 표지판을 비추고 **실시간 안내**와 남은 거리를 확인하세요.']
  ])+topic('import','실시간 위치 지원이 안 보여요')+topic('locate','위치를 못 찾아요'),check:'갤럭시에서 현장 테스트 기록을 켰어요'
 },
 {
  id:'galaxy-walk',group:2,short:'갤럭시로 걷기',title:'B와 C에서 한 번씩 누르세요',
  intro:'갤럭시로 안내를 받고, 아이폰을 든 관찰자가 다음 순서를 읽어 주세요.',
  body:walking(true)+topic('log','기록 버튼이 안 보여요'),check:'갤럭시의 실제 도착 여부와 누락을 확인했어요'
 },
 {
  id:'galaxy-save',group:2,short:'갤럭시 기록 저장',title:'안내를 끝내기 전에 저장하세요',
  intro:'갤럭시는 파일로 저장해야 기록이 남아요. 지금 보고 있는 앱 화면에 맞는 순서를 따르세요.',
  body:detail('도착 화면이 떴어요',rows([
   ['실제 도착 장소 확인','**목적지에 도착했어요**가 뜬 장소가 실제 입구인지 확인하고, C에서 2번을 이미 눌렀다면 다시 누르지 마세요.'],
   ['파일 저장 후 종료','**현장 기록 CSV 저장**을 누르고 다운로드 등 저장 위치를 고르세요. **현장 기록을 저장했어요.**를 확인한 다음 **안내 종료**를 누르세요.']
  ]),true)+detail('C인데 아직 안내 중이에요','<p>실제 C에서 아직 누르지 않았다면 <strong>기준점 2 기록</strong>을 한 번 누르세요. 이미 2번을 눌렀다면 바로 저장하세요. <strong>‹ 경로</strong> 또는 뒤로 가기 → <strong>저장하고 종료</strong>를 눌러 저장을 마치세요. ‘CSV 저장’으로 받은 중간본을 최종본과 중복해서 세지 마세요.</p>')+
  topic('early','도착이 너무 일찍 떴어요')+topic('lost','위치 확인이 중단됐어요')+
  transfer('갤럭시','기록 CSV','아이폰')+
  rich('<p>**PathPass-Galaxy-….csv**를 팀 전용 채널로 아이폰의 **파일** 앱에 옮기세요. 기종과 지도 이름, 회차, 실패 사유를 파일명과 함께 별도로 적으세요.</p>')+note('파일을 옮겼다면 갤럭시에서 이 가이드의 **아이폰** 메뉴를 누르세요. 아이폰을 든 사람이 A로 돌아가요.','phone'),
  check:'아이폰 파일 앱에서 갤럭시 CSV를 확인했어요'
 },
 {
  id:'iphone',group:3,short:'아이폰 안내 시작',title:'아이폰에서 원본 지도를 여세요',
  intro:'갤럭시와 같은 출발 위치와 방향, 목적지로 새 안내를 시작하세요. 라이다가 있는 아이폰을 사용해요.',
  body:keepOpen('갤럭시')+rows([
    ['3D 지도 선택','홈 **기기에 저장한 지도**에서 아까 만든 **3D 지도**를 여세요. **목적지**는 C예요. 갤럭시에 보낸 .ppnav를 아이폰에서 열면 수동 안내만 돼요.'],
    ['한 걸음 길이 맞추기','**안내 설정 · 현장 테스트 → 한 걸음 길이**에서 **직접 잰 거리 (m)**와 **직접 센 걸음 수**를 넣고 **실측값 사용하기**를 누르세요.'],
    ['안내 기록 켜기','**현장 기록 저장**을 켜세요. 새 안내를 시작할 때마다 다시 확인하세요.'],
    ['A에서 새로 시작','하단 **C까지 현장 안내**를 누르고 A 표지판을 비추세요. C 자리에는 정해 둔 목적지 이름이 표시돼요.']
  ])+topic('iphone','수동 안내만 나와요')+topic('locate','위치를 못 찾아요'),check:'아이폰에서 현장 기록 저장을 켰어요'
 },
 {
  id:'iphone-walk',group:3,short:'아이폰으로 걷기',title:'같은 자리에서 같은 순서로 기록하세요',
  intro:'아이폰으로 안내를 받고, 갤럭시를 든 관찰자가 기록 순서와 실제 도착 장소를 확인하세요.',
  body:walking(false)+topic('log','기록 버튼이 안 보여요'),check:'아이폰의 실제 도착 여부와 누락을 확인했어요'
 },
 {
  id:'iphone-save',group:3,short:'아이폰 기록 저장',title:'안내를 종료하고 파일을 확인하세요',
  intro:'아이폰은 현장 기록 저장을 켜 두면 안내 종료 시 CSV가 기기에 저장돼요.',
  body:rows([
    ['마지막 기록 확인','실제 입구에서 2번을 눌렀는지 확인하세요. 너무 일찍 도착이 떴다면 그 장소와 시각을 따로 적으세요.'],
    ['안내 종료','**안내 종료**를 누르고 **현장 기록을 저장했어요**를 확인하세요. **기록 공유 · CSV**로 파일을 확인할 수 있어요.'],
    ['기기별 기록 구분','**파일 → 나의 iPhone → PathPass Lab → PathPassTrials**에서 PathPass-….csv를 찾으세요. 갤럭시에서 옮긴 파일과 회차를 나눠 두세요.']
  ])+note('표지판을 못 찾은 시도나 중간에 끊긴 시도도 남기세요. 파일이 없다면 관찰 메모에 기종·회차·실패 사유를 적으세요.')+
  jump('iphone','아이폰 안내 다시 하기'),check:'아이폰 기록 파일과 관찰 메모를 확인했어요'
 },
 {
  id:'truth',group:4,short:'실측표 만들기',title:'실제로 잰 값으로 실측표를 만드세요',
  intro:'실측표는 앱이 표시한 위치를 채점할 정답지예요. 앱 양식을 쓰거나 직각 코스라면 아래 작성기를 사용하세요.',
  body:rows([
    ['아이폰에서 양식 받기','홈 **현장 기록 비교하기 → 실측표 작성과 기록 방법 → 실측표 예시 저장**을 누르세요.'],
    ['예시 행 모두 교체','받은 양식은 세 번 누르는 예시예요. 여기서는 B와 C에서 두 번만 눌렀으니 1번은 B, 2번은 C로 바꾸세요. 시작 위치와 방향까지 알면 0행도 추가하세요.'],
    ['CSV로 저장','거리 단위는 m, 각도는 °예요. 열 순서와 쉼표를 유지하고 **UTF-8 쉼표 구분 CSV**로 저장하세요.']
  ])+detail('실측표 예시 · 정면 5 m, 오른쪽 3 m','<p>A가 지도 원점이고 정면이 −Z인 예시예요. B에서 오른쪽으로 돈 뒤 C를 바라보면 90°예요. 마지막 칸에는 B는 0, 실제 입구 C는 1을 적어요.</p><pre>checkpoint,x_m,z_m,heading_deg,arrival\n0,0,0,0,\n1,0,-5,90,0\n2,3,-5,90,1</pre><p>0행의 끝 쉼표는 그대로 두세요. 시작 기준만 모르면 0행을 빼고 1번부터 작성하세요.</p>')+
  detail('직각 코스 실측표를 여기서 만들기',truthForm())+
  note('**지도 기준을 모르면 좌표 점수는 보류하세요.** 실제 입구에 도착했는지, 잘못된 안내가 언제 떴는지는 관찰 기록으로 확인할 수 있어요.','alert'),check:'실측표를 만들었거나 관찰만 할 회차를 구분했어요'
 },
 {
  id:'results',group:4,short:'결과 비교',title:'두 기기의 결과를 따로 확인하세요',
  intro:'아이폰 홈에서 현장 기록 비교하기를 여세요. 같은 기종·지도 버전·코스·출발 방향의 기록끼리만 묶어요.',
  body:rows([
    ['실측표와 안내 기록 열기','**실측표 CSV 열기 → 안내 기록 여러 개 선택 → 실측값과 비교하기** 순서예요. 기록은 1개도 돼요. 갤럭시와 아이폰은 따로 실행하세요.'],
    ['첫 위치와 누락 확인','**첫 위치 시험 성공**은 실측 0행이 있을 때만 확인해요. 3초 안에, 오차 1 m 이내, 방향 오차 15° 이내를 모두 만족해야 해요. **위치 기록**에서 빠진 지점도 세세요.'],
    ['큰 오차와 도착 확인','오차를 작은 순서로 세웠을 때 95% 지점인 **P95**를 보세요. **다른 곳에서 도착 표시**와 **실제 도착을 놓침**을 관찰 메모와 비교하세요.'],
    ['관찰 결과 저장','**32강 · 6단계 현장 점검표**에 장소·지도 버전·기기와 직접 확인한 수치, 실패 사유를 적고 **파일에 저장**을 누르세요. 모르는 값은 비워 두세요.']
  ])+topic('csv','실측표가 안 열리거나 숫자가 달라요')+
  note('실제 입구에 갔는지와 앱에 도착이 떴는지는 따로 적으세요. 한 번의 짧은 시험만으로 전체 성능을 평가할 수는 없어요.')+
  '<div class="more"><a href="../book/#32">32강 현장 실험 보기 ↗</a><a href="../#verify">결과 해석 예시 ↗</a></div>',
  check:'두 기기의 결과와 실패 사유를 남겼어요'
 }
]


// No measurements or files leave the page. Only the checklist and last step persist.
function truthForm(){
  return `<form id="builder">
    <p>A에서 B를 향해 직진한 뒤 정확히 90° 도는 코스용이에요. 안내 기록에서 좌표를 복사하지 말고 별도로 잰 값을 넣으세요. 정면 −Z가 0°, 오른쪽 +X가 90°예요.</p>
    <div class="fields">
      <label>A의 X 좌표 (m)<input name="x" type="number" step="any" min="-1000000" max="1000000" required></label>
      <label>A의 Z 좌표 (m)<input name="z" type="number" step="any" min="-1000000" max="1000000" required></label>
      <label>A의 방향 (°)<input name="angle" type="number" step="any" min="-360" max="360" required></label>
      <label>B에서 회전<select name="turn" required><option value="">선택</option><option value="90">오른쪽</option><option value="-90">왼쪽</option></select></label>
      <label>A–B 거리 (m)<input name="ab" inputmode="decimal" type="number" step="any" min="0.01" required></label>
      <label>B–C 거리 (m)<input name="bc" inputmode="decimal" type="number" step="any" min="0.01" required></label>
    </div>
    <p class="small">B에서는 회전한 뒤에, C에서는 같은 방향을 보고 기록한 경우에만 사용하세요. 입력값은 새로고침하면 사라져요.</p>
    <pre id="preview" aria-live="polite" hidden></pre>
    <label class="confirm"><input type="checkbox" name="independent" required>안내 기록과 별도로 잰 값이에요.</label>
    <button class="primary" type="submit">${icon('download')}실측표 CSV 저장</button>
  </form>`
}
function makeCSV(data){
  const {x,z,angle,turn,ab,bc}=data
  const vals=[x,z,angle,turn,ab,bc]
  if(vals.some(v=>v==null||String(v).trim()===''||!Number.isFinite(Number(v)))) return ''
  if(Math.abs(+angle)>360||Math.abs(+turn)!==90||+ab<.01||+bc<.01) return ''
  const heading=(+angle + +turn+540)%360-180
  const move=(X,Z,degrees,distance)=>[X+Math.sin(degrees*Math.PI/180)*distance,Z-Math.cos(degrees*Math.PI/180)*distance]
  const b=move(+x,+z,+angle,+ab),c=move(...b,heading,+bc)
  if([+x,+z,...b,...c].some(n=>Math.abs(n)>1e6))return ''
  const row=(id,X,Z,deg,arrived)=>[id,...[X,Z,deg].map(n=>+n.toFixed(5)),arrived].join(',')
  return ['checkpoint,x_m,z_m,heading_deg,arrival',row(0,+x,+z,+angle,''),row(1,...b,heading,0),row(2,...c,heading,1)].join('\n')+'\n'
}
let measurements={}
function setupForm(){
  const form=$('#builder')
  if(!form)return
  for(const [key,value] of Object.entries(measurements))form.elements.namedItem(key).value=value
  function preview(){
    const {independent,...fields}=Object.fromEntries(new FormData(form))
    measurements=fields
    const text=makeCSV(fields)
    $('#preview').hidden=!text
    $('#preview').textContent=text
    return text
  }
  preview()
  form.addEventListener('input',preview)
  form.addEventListener('submit',e=>{
    e.preventDefault()
    const data=preview()
    if(!data){notify('지도 좌표와 거리를 확인하세요.');return}
    const url=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}))
    const link=document.createElement('a')
    link.download='PathPass-Truth-ABC.csv'
    link.href=url
    form.append(link)
    link.click()
    link.remove()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  })
}

const key='pathpass.guide.v1'
let saved={},canSave=true,offline=false,timer
try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{canSave=false}
const done=new Set(steps.filter(s=>Array.isArray(saved.done)&&saved.done.includes(s.id)).map(s=>s.id))
const lookup=id=>steps.findIndex(s=>s.id===id)
let current=0
function persist(){
  try{localStorage.setItem(key,JSON.stringify({last:steps[current].id,done:[...done]}))}
  catch{canSave=false}
}
function notify(text){
  $('#message').textContent=text
  $('#message').hidden=false
  clearTimeout(timer)
  timer=setTimeout(()=>$('#message').hidden=true,3200)
}
function menu(expanded){
  return groups.map(([name,title],i)=>{
    const list=steps.filter(s=>s.group===i),active=steps[current].group===i
    const finished=list.every(s=>done.has(s.id))
    return `<section class="group${active?' active':''}"><a href="#${list[0].id}" class="groupTitle"><span class="ordinal${finished?' done':''}">${finished?icon('check'):'0'+(i+1)}</span>${title}</a>
      ${expanded||active?list.map(s=>`<a href="#${s.id}" class="subitem" ${steps[current]===s?'aria-current="step"':''}>${s.short}${done.has(s.id)?icon('check'):''}</a>`).join(''):''}</section>`
  }).join('')
}
function tools(){
  return `<div class="tools"><span>${icon('saved')}${canSave?'이 브라우저에 체크 저장':'이 창에서만 체크 유지'}</span>
    ${offline?'<span>'+icon('wifi')+'가이드 오프라인 열람 가능</span>':''}
    <button data-action="reset">${icon('refresh')}체크 초기화</button></div>`
}
function status(){
  const g=steps[current].group
  $('#tabs').innerHTML=groups.map(([name,title],i)=>`<a href="#${steps.find(s=>s.group===i).id}" aria-label="${title}" ${g===i?'aria-current="location"':''}>${name}</a>`).join('')
  $('#count').textContent=done.size+' / '+steps.length+' 확인'
  $('#toc').innerHTML=menu(false)
  $('#railTools').innerHTML=tools()
  $('#stepCount').innerHTML=`<b>${current+1}</b> / ${steps.length}`
  $('.back').disabled=current===0
  const next=steps[current+1]
  $('.next').innerHTML=(next?next.short:'전체 순서 보기')+icon('arrow')
}
function show({first=false}={}){
  const step=steps[current]
  const group=steps.filter(s=>s.group===step.group)
  const local=group.indexOf(step)+1
  document.title=(current===0?'코엑스 현장 테스트':step.short)+' | PathPass 현장 가이드'
  $('#step').innerHTML=`<div class="meta"><span>${groups[step.group][2]}</span><i></i>${groups[step.group][0]} ${local} / ${group.length} <small>3.0 현장판</small></div>
    <h1 id="heading">${step.title}</h1>
    <p class="intro">${step.intro}</p>
    ${step.body}
    <label class="doneBox"><input type="checkbox" id="tick" ${done.has(step.id)?'checked':''}><span>${icon('check')}</span>${step.check}</label>
    <div class="after">${current===0?'체크는 이 가이드에만 남아요. 실제 기록은 앱에서 저장하세요.':''}</div>`
  setupForm()
  persist()
  status()
  $('#tick').addEventListener('change',e=>{
    if(e.target.checked)done.add(step.id)
    else done.delete(step.id)
    persist()
    status()
  })
  if(!first)$('#step').focus({preventScroll:true})
  window.scrollTo(0,0)
}
const box=$('dialog')
function sheet(title,html){
  $('#dialogTitle').textContent=title
  $('#sheet').innerHTML=html
  if(!box.open)box.showModal()
  $('#sheet').scrollTop=0
  document.body.classList.add('locked')
}
box.addEventListener('close',()=>document.body.classList.remove('locked'))
box.addEventListener('click',e=>{
  if(e.target!==box)return
  const r=box.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()
})
function help(k){
  const entries=k?[issues[k]]:Object.values(issues)
  sheet(k?issues[k][0]:'문제 해결',entries.map(([q,a])=>{
    const html=rich(a)
    return k?'<div class="answer">'+html+'</div>':detail(q,html)
  }).join(''))
}
function contents(){
  sheet('테스트 순서',`<p class="small">${steps.length}단계 중 ${done.size}개 확인 · 원하는 단계로 바로 이동하세요.</p>${menu(true)}${tools()}`)
}
function go(id){
  if(lookup(id)<0)return
  if(box.open)box.close()
  if(location.hash==='#'+id){window.scrollTo(0,0);$('#step').focus({preventScroll:true});return}
  location.hash=id
}
document.addEventListener('click',e=>{
  const hit=e.target.closest('a,button')
  if(!hit)return
  if(hit.matches('.skip')){e.preventDefault();$('#step').focus();return}
  if(hit.matches('a[href^="#"]')&&lookup(hit.hash.slice(1))!==-1&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
    e.preventDefault()
    go(hit.hash.slice(1))
  }
  if(hit.dataset.help)help(hit.dataset.help)
  switch(hit.dataset.action){
    case 'help':help();break
    case 'prev':if(current>0)go(steps[current-1].id);break
    case 'next':if(current<steps.length-1)go(steps[current+1].id);else contents();break
    case 'contents':contents();break
    case 'close':box.close();break
    case 'reset':
      sheet('이번 가이드의 체크를 지울까요?','<p>입력한 실측값과 체크를 지우고 처음으로 돌아가요. 앱의 지도와 기록, 교재 진도는 유지돼요.</p><div class="reset"><button data-action="close">취소</button><button class="primary" data-action="confirm">체크 초기화</button></div>');break
    case 'confirm':
      done.clear();measurements={};box.close()
      if(current===0){show();$('#step').focus({preventScroll:true})}else go('start')
      notify('가이드를 처음으로 되돌렸어요.');break
  }
})
if('scrollRestoration' in history)history.scrollRestoration='manual'
function route(first){
  const hash=location.hash.slice(1)
  const next=lookup(hash||saved.last)
  current=next<0?0:next
  if(!hash||next<0)history.replaceState(null,'','#'+steps[current].id)
  if(box.open)box.close()
  show({first})
}
window.addEventListener('hashchange',()=>route(false))
route(true)
if('serviceWorker' in navigator && window.isSecureContext){
  navigator.serviceWorker.register('./offline.js',{scope:'./'})
    .then(()=>navigator.serviceWorker.ready)
    .then(async registration=>{
      const url=new URL('./',location.href).href
      if(registration.scope===url && await caches.match(url)){
        offline=true
        $('#railTools').innerHTML=tools()
      }
    })
    .catch(()=>{})
}
