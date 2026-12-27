'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), pad=n=>String(n).padStart(2,'0')
const icons={
menu:'M3 5h18M3 12h18M3 19h18',search:'M20.5 20.5l-5-5M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0',
book:'M12 6C9 3 5 3 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 2v14',library:'M4 4v16M9 4v16M14 5l4-1 4 15-4 1z',
down:'M6 9l6 6 6-6',close:'M5 5l14 14M5 19L19 5',ref:'M6 3h9l4 4v14H5V3zM14 3v5h5M8 12h8M8 16h6',
save:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1z',
note:'M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6M16 5l3 3M10 17l-4 1 1-4L18 3q1-1 2 0l1 1q1 1 0 2z',
list:'M8 6h13M8 12h13M8 18h13M3 6h.4M3 12h.4M3 18h.4',
check:'M4 12l5 5L20 6',done:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
hand:'M9 13V5a2 2 0 0 1 4 0v6l2-1 4 2a3 3 0 0 1 2 3l-2 6H9l-6-7q-.5-2 2-2l4 3M5 8a6 6 0 0 1 12-2',
quiz:'M4 5h16v14H4zM8 12l3 3 5-6'
}
const ic=k=>'<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
all('[data-i]').forEach(e=>e.outerHTML=ic(e.dataset.i))
const groups=[[1,4,'공간 측정의 기초'],[5,10,'지도와 경로 만들기'],[11,15,'내 위치 추적하기'],[16,19,'실시간 길안내'],[20,26,'지도 품질과 오차 검증'],[27,32,'서비스 설계와 현장 실험']]
const group=n=>groups.findIndex(([s,t])=>n>=s&&n<=t)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const $art=$('#chapter'),$dlg=$('#modal'),$body=$('.panelcontent')
const KEY='PathPass.Book.1'
let st={current:1,done:{},marks:{},notes:{},answers:{},scroll:{},theme:'light',face:'sans',size:1}
let stored=true
try{let raw=JSON.parse(localStorage.getItem(KEY));if(raw&&typeof raw==='object') Object.assign(st,raw)}catch{stored=false}
let page=0,opened=new Set(),toastId,touch,tipTimer,scrollTimer,showReview='marks',recentTerms=[],lastPanel='',query='',observers=[],restoring=false,attempt=0
const valid=n=>Number.isInteger(n)&&n>=1&&n<=lessons.length
// The original basic record and its numeric URLs remain valid.
const basicCourse=lessons
st.advanced ||= {done:{},marks:{},notes:{},answers:{},scroll:{}}
// A selected index from an older question must never grade a new question.
for(const [mode,level] of [st,st.advanced].entries()){
 if(level.quizEdition===3)continue
 for(const n of revisedQuizzes[mode]){
  if(level.answers[n]==null)continue
  level.previousAnswers ||= {}
  level.previousAnswers[n]=level.answers[n]
  delete level.answers[n]
 }
 level.quizEdition=3
}
let deep=false, record=st, course=lessons, libraryDeep=false
const levelLabel=mode=>mode?'심화':'기본'
const chapterLink=(n,mode=deep)=>'#'+n+(mode?'-deep':'')
function readRoute(hash){
 const match=/^#(\d+)(-deep)?$/.exec(hash)
 return match&&valid(+match[1])?{n:+match[1],mode:!!match[2]}:null
}
function switcher(mode,action){
 return '<div class="levels" role="group" aria-label="학습 단계">'+[false,true].map(m=>'<button data-'+action+'="'+Number(m)+'" aria-pressed="'+(m===mode)+'">'+levelLabel(m)+'</button>').join('')+'</div>'
}
function formula(t){
 return esc(t).replace(/⟨([^⟩/]+)\/([^⟩]+)⟩/g,(_,top,base)=>'<span class="fraction"><span>'+top+'</span><span class="sr"> 나누기 </span><span>'+base+'</span></span>')
}
function steps(title,rows){
 return '<div class="derivation"><h3>'+rich(title)+'</h3><ol>'+rows.map(row=>{
  const [label,expr,why]=row.split('¦')
  return '<li><span>'+rich(label)+'</span><div class="formula">'+formula(expr)+'</div><p>'+rich(why)+'</p></li>'
 }).join('')+'</ol></div>'
}
function notify(msg){clearTimeout(toastId);$('#notice').textContent=msg;$('#notice').hidden=false;toastId=setTimeout(()=>$('#notice').hidden=true,2400)}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(st));stored=true}catch{if(stored)notify('이 브라우저에서 저장할 수 없어 이번 창에서만 유지됩니다.');stored=false}
}
function style(){
 const html=document.documentElement
 html.dataset.theme=st.theme;html.dataset.face=st.face
 html.style.setProperty('--reading','calc('+[.935,1,1.12,1.24][st.size]+' * var(--reading-base))')
 $('meta[name=theme-color]').content=st.theme==='dark'?'#111b2a':'#ffffff'
}
style()
const termName=k=>terms[k]?.[9]||k
function rich(text){
 return esc(text).replace(/\[([^\]]+)\]/g,(_,k)=>'<button type="button" class="term" data-term="'+k+'" aria-haspopup="dialog">'+k+'</button>')
}
function progress(){
 $('#progressTitle').textContent=levelLabel(deep)+' 진도'
 $('#finished').setAttribute('aria-label',levelLabel(deep)+' 학습 완료 수')
 const count=Object.keys(record.done).filter(n=>record.done[n]).length
 $('#finished').value=count;$('#percent').innerHTML='<b>'+count+'</b> / 32강'
 const btn=$('[data-act="finish"]')
 if(btn){btn.setAttribute('aria-pressed',!!record.done[page]);btn.innerHTML=ic(record.done[page]?'done':'check')+(record.done[page]?'학습 완료됨':'학습 완료');btn.className=record.done[page]?'secondary yes':'primary'}
 $('#savepage')?.setAttribute('aria-pressed',!!record.marks[page])
 $('[data-act=note]')?.setAttribute('aria-pressed',!!record.notes[page]?.trim())
}
function toc(center=false){
 let s=''
 groups.forEach(([a,z,name],i)=>{
  const show=opened.has(i)
  s+='<section class="group"><button class="part '+(group(page)===i?'current':'')+'" data-group="'+i+'" aria-controls="pg'+i+'" aria-expanded="'+show+'"><em>'+pad(i+1)+'</em>'+name+ic('down')+'</button><div class="lessons" id="pg'+i+'" '+(!show?'hidden':'')+'>'
  for(let n=a;n<=z;n++)s+='<a class="lesson" href="'+chapterLink(n)+'" '+(n===page?'aria-current="page"':'')+'><small>'+pad(n)+'</small><span>'+esc(lessons[n-1].name)+'</span>'+(record.done[n]?'<span class="done" aria-label="학습 완료">'+ic('check')+'</span>':record.marks[n]?ic('save'):'')+'</a>'
  s+='</div></section>'
 })
 $('#toc').innerHTML=s
 $('[data-act=expand]').textContent=opened.size===groups.length?'모두 접기':'모두 펼치기'
 if(center){
  const cur=$('#toc [aria-current]'),pane=$('#toc')
  if(cur){const c=cur.getBoundingClientRect(),p=pane.getBoundingClientRect();if(c.top<p.top||c.bottom>p.bottom-15)pane.scrollTop+=c.top-p.top-80}
 }
}
function navmenu(open){
 document.body.classList.toggle('menu',open)
 $('#overlay').hidden=!open;$('#hamb').setAttribute('aria-expanded',open)
 if(open){opened.add(group(page));toc(true);$('#close-rail').focus()}
 $('#main').inert=open;$('#top').inert=open;$('#navfoot').inert=open
}
function bookmark(){
 record.marks[page]=!record.marks[page];save();progress();toc()
 notify(!stored?'이 창에서만 유지됩니다.':record.marks[page]?'내 서재에 북마크를 추가했어요.':'북마크를 해제했어요.')
}
// Each app example links to its illustrated section in the architecture guide.
const guideSections=[
 'sensors','pixels','rays','mapping','mapping','mapping','maps','walkable','pp-floor-review','path',
 'findme','walk','walk','particle','walk','recover','walk','arrival-explainer','path',
 'mapping','mapping','walkable','pp-floor-review','truth','results','results','system','system','findme','walk','overview','verify'
]
function fieldExample(n,title,text){
 const target=guideSections[n-1]
 return '<aside id="app-example" class="app-example" tabindex="-1" aria-labelledby="app-title">'+
   '<div class="app-meta"><span>PathPass 3.0 현장판</span><a href="../#'+target+'" target="_blank" rel="noopener">관련 구조 보기 <span aria-hidden="true">↗</span></a></div>'+
   '<h2 id="app-title">'+rich(title)+'</h2><p>'+rich(text)+'</p></aside>'
}
function updateQuiz(){
 const [q,answers,c,why,feedback]=course[page-1].quiz,k=record.answers[page],answered=k!=null
 $('.answers').innerHTML=answers.map((a,i)=>'<button data-answer="'+i+'" aria-pressed="'+(k===i)+'" class="'+(k===i?(k===c?'yes':'no'):'')+'"><small>'+(k===i?ic(k===c?'check':'close'):String.fromCharCode(65+i))+'</small>'+esc(a)+'</button>').join('')
 $('.explain').hidden=!answered
 $('.explain').innerHTML=answered?'<strong class="'+(k===c?'yes':'no')+'">'+(k===c?'정답이에요.':'다시 생각해 볼까요?')+'</strong>'+(feedback?'<div>'+esc(feedback[k])+'</div>'+(k===c?'<div class="solution">'+esc(why)+'</div>':'<details class="solution"><summary>정답과 풀이 보기</summary><p>'+String.fromCharCode(65+c)+'. '+esc(answers[c])+'</p>'+esc(why)+'</details>'):esc(why)):''
 $('#retry').hidden=!answered
 $('.revised-note').hidden=answered||record.previousAnswers?.[page]==null
}
function wantScroll(){
 if(!page||restoring)return
 record.scroll[page]=Math.max(0,Math.round(window.scrollY))
}
function go(n,mode=deep){
 if(!valid(n))return
 if($dlg.open)$dlg.close()
 navmenu(false)
 if(page===n&&mode===deep){window.scrollTo(0,0);return}
 wantScroll();save();location.hash=chapterLink(n,mode)
}
function mount(f){
 const doc=f.contentDocument
 if(!doc?.body)return
 doc.documentElement.classList.toggle('dark',st.theme==='dark')
 const size=()=>{if(f.isConnected){const h=Math.ceil(doc.body.getBoundingClientRect().height)+2;if(h>28&&Math.abs(f.offsetHeight-h)>1)f.style.height=h+'px'}}
 const ro=new ResizeObserver(size);ro.observe(doc.body);observers.push(ro)
 doc.addEventListener('keydown',e=>{if(e.target===doc.body)shortcuts(e)})
 size()
}
function render(n,initial=false,mode=deep){
 if(page&&!initial)wantScroll()
 observers.forEach(x=>x.disconnect());observers=[]
 const old=group(page);page=n;st.current=n;st.mode=deep=mode
 record=deep?st.advanced:st
 course=deep?deepLessons:lessons
 $art.dataset.level=deep?'deep':'basic'
 navmenu(false);if($dlg.open)$dlg.close()
 if(old!==group(n))opened=new Set([group(n)]);else opened.add(group(n))
 const l=course[n-1],i=group(n)
 document.title=pad(n)+'강 '+levelLabel(deep)+' | '+l.name+' | PathPass'
 let html='<div class="chapter-head"><div class="trail"><b>STEP '+pad(n)+'</b><i></i><span>'+esc(l.en)+'</span></div><div class="pageops"><button class="pagebutton" id="savepage" aria-label="북마크" title="북마크" data-act="mark">'+ic('save')+'</button><button class="pagebutton" data-act="note" title="메모" aria-label="메모">'+ic('note')+'</button></div></div><h1>'+esc(l.title)+'</h1>'
 html+='<div class="level-row">'+switcher(deep,'level')+'<span>'+(deep?'원리와 응용 문제':'개념과 기초 문제')+'</span><button class="jump-example" data-act="app" aria-controls="app-example">앱에서는? <span aria-hidden="true">↓</span></button></div>'
 l.blocks.forEach(([kind,t,body,...more],idx)=>{
    if(kind==='p')html+='<p'+(!idx?' class="lead"':'')+'>'+rich(t)+'</p>'
    else if(kind===':')html+='<h2>'+rich(t)+'</h2>'
    else if(kind==='app')html+=fieldExample(n,t,body)
    else if(kind==='>')html+=steps(t,[body,...more])
    else if(kind==='^')html+='<div class="math"><strong class="formula">'+formula(t)+'</strong><p>'+rich(body)+'</p></div>'
    else if(kind==='@'&&t==='triangles')html+='<figure class="figure">'+triangleLab()+'<figcaption class="labcap">'+ic('hand')+'<span>'+rich(body)+'</span></figcaption></figure>'
    else if(kind==='@')html+='<figure class="figure">'+(t==='scan'?scanner():'<div class="labbox"><iframe title="'+esc(body)+'" src="labs/'+t+'.html?v=field3-1" data-lab="'+t+'"></iframe></div>')+'<figcaption class="labcap">'+ic('hand')+'<span>'+rich(body)+'</span></figcaption></figure>'
    else html+='<div class="'+(kind==='='?'math':'aside')+'"><strong>'+rich(t.trim())+'</strong><p>'+rich(body)+'</p></div>'
 })
 html+='<section id="quiz" class="quiz"><div class="eyebrow">'+ic('quiz')+(deep?' 심화 응용 문제':' 기본 이해도 확인')+'</div><h2>'+esc(l.quiz[0])+'</h2>'+(deep?'<details class="hint"><summary>힌트 보기</summary><p>'+esc(l.quiz[5])+'</p></details>':'')+'<div class="answers"></div><p class="revised-note" hidden>문제가 바뀌어 이전 답은 채점에서 제외했어요. 새 문제를 풀어 보세요.</p><div class="explain" aria-live="polite"></div><button class="textbtn" id="retry" data-act="retry">다시 풀기</button></section><div class="study-strip"><button data-act="note" class="textbtn">'+ic('note')+' 이 강에 메모하기</button><button data-act="finish"></button></div>'
 html+='<a class="other-level" href="'+chapterLink(n,!deep)+'"><span>'+pad(n)+'강 '+levelLabel(!deep)+(deep?' 다시 보기':' 이어서 보기')+'</span><b>'+esc((deep?lessons:deepLessons)[n-1].title)+'</b></a>'
 $art.innerHTML=html
 if($('#rayLab')) connectTriangleLab($('#rayLab'))
 progress();toc(true);updateQuiz()
 $('[data-act=prev]').disabled=n===1
 $('[data-act=next]').textContent=n===32?'학습 기록':'다음 강'
 $('#pagenum').textContent=pad(page)
 const pos=initial?record.scroll[page]||0:0
 restoring=true;let gen=++attempt
 window.scrollTo(0,0)
 if(!initial){$art.focus({preventScroll:true});if(window.matchMedia('(prefers-reduced-motion: no-preference)').matches&&$art.animate)$art.animate([{opacity:.54,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:185})}
 const fs=all('iframe')
 let loaded=0
 const back=()=>{if(gen!==attempt||!restoring)return;window.scrollTo(0,pos);restoring=false}
 fs.forEach(f=>{
  f.addEventListener('load',()=>{if(!f.isConnected)return;mount(f);if(++loaded===fs.length)requestAnimationFrame(back)},{once:true})
 })
 if(!pos||!fs.length)back()
 else setTimeout(back,1500)
 save();hideTip()
}
function panel(title,html,kind){
 hideTip()
 $('#panelName').textContent=title
 $body.innerHTML=html;$dlg.dataset.panel=kind
 if(!$dlg.open)$dlg.showModal()
 $body.scrollTop=0
 const input=$body.querySelector('input,textarea')
 if(input)input.focus({preventScroll:true})
 else $('[data-act=close]').focus({preventScroll:true})
}
function matches(v,q){
 const clean=x=>x.toLowerCase().replace(/\s|[·()]/g,'')
 return clean(String(v)).includes(clean(q))
}
function lessonResult(n,sub,mode=deep){
 const lesson=(mode?deepLessons:lessons)[n-1]
 return '<a class="result" href="'+chapterLink(n,mode)+'"><span>'+pad(n)+'강 '+levelLabel(mode)+'　'+esc(lesson.name)+'</span><small>'+esc(sub||lesson.title)+'</small></a>'
}
function searchPanel(which,q=''){
 lastPanel=which;recentTerms=[];query=q
 const d=which==='dictionary',j=which==='jump'
 const hint=d?'한글 또는 영어로 용어 찾기':j?'강 번호 또는 제목 찾기':'강 제목, 본문, 용어 검색'
 panel(d?'용어 사전':j?'강 선택':'교재 검색','<input type="search" aria-label="'+hint+'" autocomplete="off" id="find" placeholder="'+hint+'"><div id="hits"></div>',which)
 const input=$('#find')
 input.value=q
 function filter(){
  query=input.value.trim();let view=''
  const modes=!j&&query?[deep,!deep]:[deep]
  const a=d?[]:modes.flatMap(mode=>(mode?deepLessons:lessons).map((l,i)=>[l,i+1,mode])).filter(([l,n])=>!query||Number(query)===n||matches([l.title,l.name,l.en,...(j?[]:[...l.blocks.flat(),l.quiz[0]])].join(' '),query))
  const b=j?[]:Object.values(terms).filter(entry=>!query||matches(entry.slice(0,d?5:4).join(' '),query)).sort((a,b)=>Number(matches(b[0],query))-Number(matches(a[0],query))||a[0].localeCompare(b[0],'ko'))
  const termList=b.length?'<p class="small">용어 '+b.length+'개</p>'+b.map(([k,ko,en,def])=>'<button class="result" data-term="'+esc(k)+'"><span>'+esc(termName(k))+'</span><small>'+esc(def)+'</small></button>').join(''):''
  const body=a.length?'<p class="small">본문 '+a.length+'강</p>'+a.map(([l,n,mode])=>lessonResult(n,null,mode)).join(''):''
  view=b.length&&query&&b.length<6?termList+body:body+termList
  $('#hits').innerHTML=view||'<p class="small">일치하는 항목이 없습니다. 다른 표현을 입력해 보세요.</p>'
 }
 input.oninput=filter;filter()
}
function termPanel(k,back=false){
 if(!terms[k])return
 if(!$dlg.open){lastPanel='';recentTerms=[];query=''}
 if(!back)recentTerms.push(k)
 const [_,ko,en,def,how,ex,limit,rel]=terms[k]
 const linked=[deep,!deep].flatMap(m=>(m?deepLessons:lessons).flatMap((l,i)=>JSON.stringify(l.blocks).includes('['+k+']')?[lessonResult(i+1,null,m)]:[]))
 const label=recentTerms.length>1?'이전 개념':lastPanel?'검색 결과':'용어 목록'
 let s='<div class="infoBody"><button class="textbtn" data-act="backterm">'+ic('list')+label+'</button><h2>'+esc(termName(k))+'</h2><div class="concept">'+esc(en)+'</div><p>'+esc(def)+'</p>'
 for(const [header,t] of [['작동 원리',how],['실내에서의 예',ex],['헷갈리기 쉬운 점',limit]])s+='<h3>'+header+'</h3><p>'+esc(t)+'</p>'
 s+='<h3>연결되는 개념</h3><div class="pills">'+rel.filter(r=>terms[r]).map(r=>'<button data-term="'+esc(r)+'">'+esc(r)+'</button>').join('')+'</div>'
 if(linked.length)s+='<h3>관련 강의</h3>'+linked.join('')
 panel('용어 해설',s+'</div>','term')
}
function pref(){
 let content=''
 for(const [label,key,options] of [['글자 크기','size',['작게','기본','크게','아주 크게']],['본문 글꼴','face',['고딕','명조']],['화면','theme',['밝게','어둡게']]]){
 content+='<div class="pref"><h3>'+label+'</h3><div class="pills">'+options.map((opt,i)=>{
 const val=key==='size'?i:key==='face'?['sans','serif'][i]:['light','dark'][i]
 return '<button data-pref="'+key+'" data-value="'+val+'" aria-pressed="'+(val===st[key])+'">'+opt+'</button>'}).join('')+'</div></div>'
 }
 panel('읽기 설정',content+'<p class="small">키보드 좌우 방향키로 강을 넘기고 ⌘ K 또는 Ctrl K로 검색할 수 있습니다.</p>','prefs')
}
function note(){
 panel(pad(page)+'강 '+levelLabel(deep)+' 메모','<h3>'+esc(lessons[page-1].name)+'</h3><textarea maxlength="8000" aria-label="강의 메모" placeholder="내 말로 설명하거나, 다시 확인할 점을 적어 보세요."></textarea><div class="notehead"><div class="small" id="saved"></div><button class="primary" data-act="close">완료</button></div>','note')
 const input=$('textarea')
 input.value=record.notes[page]||'';input.setSelectionRange(input.value.length,input.value.length)
 const status=()=>$('#saved').textContent=stored?'이 브라우저에 자동 저장':'현재 창에서만 유지됩니다.'
 status();input.oninput=()=>{record.notes[page]=input.value;save();status();progress()}
}
function review(tab=showReview,mode=deep){
 libraryDeep=mode
 const record=mode?st.advanced:st, lessons=mode?deepLessons:basicCourse
 showReview=tab
 const correct=lessons.filter((l,i)=>record.answers[i+1]===l.quiz[2]).length
 const count=lessons.filter((l,i)=>record.done[i+1]).length
 const items=lessons.map((l,i)=>i+1).filter(n=>tab==='marks'?record.marks[n]:tab==='notes'?record.notes[n]?.trim():tab==='quiz'?record.answers[n]!=null&&record.answers[n]!==lessons[n-1].quiz[2]:!record.done[n])
 const empty={marks:'각 강의 북마크 아이콘을 누르면 여기에 모입니다.',notes:'연필 아이콘으로 남긴 메모가 여기에 모입니다.',quiz:'현재 다시 풀 오답이 없습니다.',todo:'32강을 모두 읽었어요. 수고하셨습니다.'}
 let html=switcher(mode,'library')+'<h3>'+levelLabel(mode)+' 학습 완료 '+count+' / 32강</h3><p class="small">퀴즈 '+Object.values(record.answers).filter(x=>x!=null).length+'개 풀이, 현재 '+correct+'개 정답</p><div class="pills">'
 for(const [key,title] of [['marks','북마크'],['notes','메모'],['quiz','오답'],['todo','남은 강']])html+='<button data-tab="'+key+'" aria-pressed="'+(tab===key)+'">'+title+'</button>'
 html+='</div>'
 if(!items.length)html+='<p class="small">'+empty[tab]+'</p>'
 for(const n of items)html+='<button class="result" data-review="'+n+'"><span>'+pad(n)+'　'+esc(lessons[n-1].name)+'</span><small>'+esc(tab==='quiz'?lessons[n-1].quiz[0]:tab==='notes'?record.notes[n].slice(0,105):lessons[n-1].title)+'</small></button>'
 panel('내 서재',html+'<p class="small">학습 기록은 지금 쓰는 브라우저에 저장됩니다. 사이트 데이터를 지우면 사라집니다.</p>','review')
}
function sources(){
 const refs=[
 ['02–04','OpenCV','카메라의 투영식과 초점거리','https://docs.opencv.org/4.13.0/d9/d0c/group__calib3d.html'],
 ['13','Kalman Filter','1차원 칼만 필터의 가중치와 분산','https://www.kalmanfilter.net/kalman1d.html'],
 ['01–07','Apple','ARKit의 공간 추적','https://developer.apple.com/documentation/arkit/understanding-world-tracking'],
 ['02–04','Apple','깊이 지도에서 점 구름 만들기','https://developer.apple.com/documentation/arkit/displaying-a-point-cloud-using-scene-depth'],
 ['09–10','NetworkX','A* 알고리즘과 휴리스틱','https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.shortest_paths.astar.astar_path.html'],
 ['12–15','Apple','Core Motion과 기기 움직임','https://developer.apple.com/documentation/coremotion/getting-processed-device-motion-data'],
 ['16–19','OGC','실내 공간의 연결 관계와 IndoorGML','https://docs.ogc.org/is/22-045r5/22-045r5.html'],
 ['20–21','Open3D','여러 점 구름의 정합과 최적화','https://www.open3d.org/docs/latest/tutorial/pipelines/multiway_registration.html'],
 ['24–26','Visual Localization Benchmark','기준 지도와 새로운 사진으로 위치 평가하기','https://www.visuallocalization.net/'],
 ['27–28','PathPass','지도 파일과 기기별 안내','../#system'],
 ['29','Sarlin et al.','계층적 시각 위치 인식','https://proceedings.mlr.press/v87/sarlin18a.html'],
 ['29','OpenCV','PnP를 이용한 카메라 자세 계산','https://docs.opencv.org/4.13.0/d5/d1f/calib3d_solvePnP.html'],
 ['30','Apple','배터리 사용량 줄이기','https://developer.apple.com/documentation/xcode/reducing-your-app-s-battery-use'],
 ['31','PathPass','팀 아키텍처 설명 페이지','https://orialthq.github.io/path-pass/'],
 ['32','PathPass','실측과 비교하기 · 현장 검증','../#verify']
 ]
 panel('참고 자료','<p class="small">앱 동작은 PathPass 3.0 현장판의 아이폰·갤럭시 구현을 기준으로 설명합니다. 실습 그림과 예제 수치는 원리를 보여 주는 가상 자료입니다. 외부 자료는 각 알고리즘을 더 공부할 때 참고하세요.</p>'+refs.map(([n,owner,text,href])=>'<a class="result" target="_blank" rel="noopener noreferrer" href="'+href+'"><span>'+text+'</span><small>'+n+'강　'+owner+'</small></a>').join(''),'sources')
}
const actions={
  app:()=>{
    const section=$('#app-example')
    section.focus({preventScroll:true})
    section.scrollIntoView({block:'center'})
  },
  outline:()=>navmenu(true),'close-rail':()=>{navmenu(false);$('#hamb').focus()},
  expand:()=>{opened=opened.size===groups.length?new Set():new Set(groups.map((g,i)=>i));toc()},
  prev:()=>go(page-1),next:()=>page<32?go(page+1):review('todo'),mark:bookmark,note,
  finish:()=>{record.done[page]=!record.done[page];save();progress();toc();notify(record.done[page]?(Object.values(record.done).filter(Boolean).length===32?levelLabel(deep)+' 32강을 모두 읽었어요!':pad(page)+'강 '+levelLabel(deep)+' 학습을 완료했어요.'):'완료 표시를 해제했어요.')},
  search:()=>searchPanel('search'),dictionary:()=>searchPanel('dictionary'),jump:()=>searchPanel('jump'),
  review:()=>review(),backterm:()=>{recentTerms.pop();if(recentTerms.length)termPanel(recentTerms.at(-1),true);else searchPanel(lastPanel||'dictionary',query)},
  prefs:pref,sources,close:()=>$dlg.close(),retry:()=>{delete record.answers[page];save();updateQuiz();$('.answers button').focus({preventScroll:true})}
}
document.addEventListener('click',e=>{
 const o=e.target.closest('a,button')
 if(e.target===$('#overlay'))return navmenu(false)
 if(e.target===$dlg){
   const r=$dlg.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$dlg.close()
 }
 if(!o)return
 if(o.matches('a[href^="#"]')&&readRoute(o.hash)&&!e.metaKey&&!e.ctrlKey){
   e.preventDefault();const dest=readRoute(o.hash);go(dest.n,dest.mode);return
 }
 const d=o.dataset
 if(d.act&&actions[d.act])return actions[d.act]()
 if(d.term)return termPanel(d.term)
 if(d.group!=null){
  const i=+d.group
  if(opened.has(i))opened.delete(i);else opened.add(i)
  toc();$('[data-group="'+i+'"]').focus({preventScroll:true})
 }
 if(d.answer!=null){record.answers[page]=+d.answer;save();updateQuiz();$('[data-answer="'+d.answer+'"]').focus({preventScroll:true})}
 if(d.target!=null){
  $('#scan').dataset.aim=d.target
  all('[data-target]').forEach(b=>b.setAttribute('aria-pressed',b===o))
  $('#ns').textContent=+d.target?'40 ns':'20 ns';$('#met').textContent=$('#distance').textContent=+d.target?'6 m':'3 m'
 }
 if(d.level!=null){if(!!+d.level!==deep)go(page,!!+d.level);return}
 if(d.library!=null)return review(showReview,!!+d.library)
 if(d.tab)return review(d.tab,libraryDeep)
 if(d.review){
   const tab=showReview,n=+d.review
   if(n===page&&libraryDeep===deep){$dlg.close();if(tab==='quiz')$('#quiz').scrollIntoView();else if(tab==='notes')note();else window.scrollTo(0,0)}
   else{
    window.addEventListener('hashchange',()=>{if(tab==='notes')note();if(tab==='quiz'){const focus=()=>$('#quiz')?.scrollIntoView();focus();const fs=all('iframe');for(const f of fs)f.addEventListener('load',()=>{if(n===page)requestAnimationFrame(focus)},{once:true})}},{once:true})
    go(n,libraryDeep)
   }
 }
 if(d.pref){
   st[d.pref]=d.pref==='size'?Number(d.value):d.value
   style();save()
   if(d.pref==='theme')all('iframe').forEach(f=>{const url=new URL(f.src);url.searchParams.set('view',st.theme);f.src=url.href;f.onload=()=>mount(f)})
   all('[data-pref="'+d.pref+'"]').forEach(b=>b.setAttribute('aria-pressed',b===o))
 }
})
function shortcuts(e){
 if(e.defaultPrevented)return
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();navmenu(false);searchPanel('search');return}
 if(e.altKey||e.metaKey||e.ctrlKey||$dlg.open||e.target.closest('input,textarea,select,[contenteditable]'))return
 if(document.body.classList.contains('menu')){if(e.key==='Escape')actions['close-rail']();return}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(page+(e.key==='ArrowLeft'?-1:1))}
}
document.addEventListener('keydown',shortcuts)
const tip=document.createElement('div');tip.className='tip';document.body.append(tip)
function hideTip(){clearTimeout(tipTimer);tip.hidden=true}
document.addEventListener('pointerover',e=>{
 const t=e.target.closest('.term')
 if(!t||e.pointerType!=='mouse')return
 hideTip()
 tipTimer=setTimeout(()=>{
   if(!t.isConnected||$dlg.open)return
   const r=t.getBoundingClientRect(),k=t.dataset.term
   tip.innerHTML='<b>'+esc(termName(k))+'</b>'+esc(terms[k][3]);tip.hidden=false
   tip.style.left=Math.max(10,Math.min(innerWidth-tip.offsetWidth-12,r.left))+'px'
   tip.style.top=(r.top>tip.offsetHeight+18?r.top-tip.offsetHeight-9:r.bottom+9)+'px'
 },160)
})
document.addEventListener('pointerout',e=>{if(e.target.closest('.term'))hideTip()})
$art.addEventListener('touchstart',e=>{touch=e.touches.length===1&&!e.target.closest('button,iframe,a,input')?e.touches[0]:null},{passive:true})
$art.addEventListener('touchend',e=>{
 if(!touch||window.getSelection()?.toString())return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 touch=null;if(Math.abs(dx)>85&&Math.abs(dx)>Math.abs(dy)*3)go(page+(dx<0?1:-1))
},{passive:true})
window.addEventListener('scroll',()=>{
 hideTip()
 if(restoring)return
 clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{wantScroll();save()},180)
},{passive:true})
window.addEventListener('pagehide',()=>{wantScroll();save()})
window.addEventListener('resize',()=>{if(innerWidth>930&&document.body.classList.contains('menu'))navmenu(false)})
window.addEventListener('hashchange',()=>{
 const route=readRoute(location.hash)
 if(route&&(route.n!==page||route.mode!==deep))render(route.n,false,route.mode)
})
history.scrollRestoration='manual'
const initial=readRoute(location.hash)||{n:valid(st.current)?st.current:1,mode:!!st.mode}
if(!readRoute(location.hash))history.replaceState(null,'',chapterLink(initial.n,initial.mode))
render(initial.n,true,initial.mode)
if(!stored)notify('학습 기록은 이 창에서만 유지됩니다.')
