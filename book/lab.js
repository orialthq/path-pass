(()=>{
const key='pp-study-lab-1:'+location.pathname
let widgetState
try{widgetState=JSON.parse(localStorage.getItem(key));document.documentElement.classList.toggle('dark',parent.document.documentElement.dataset.theme==='dark')}catch{}
window.exercise={widgetState,setWidgetState:async s=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}}}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&window.parent!==window)window.frameElement.focus()})
})()
