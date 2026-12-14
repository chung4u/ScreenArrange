const buttons=document.querySelectorAll('.switch button')
buttons.forEach((btn,i)=>btn.onclick=()=>{
 document.querySelector('#stage').className=['stage','stage vertical','stage mirror'][i]
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
})
const menu=document.querySelector('.locale')
const links=Array.from(menu.querySelectorAll('.choices a'))
const current=document.documentElement.lang
const match=code=>links.find(a=>a.dataset.code.toLowerCase()===code.toLowerCase())
function preferred(){
 for(const locale of navigator.languages||[navigator.language]){
  const code=locale.toLowerCase(),base=code.split('-')[0]
  const item=match(code)||match(base)||match(({zh:/hant|tw|mo|hk/.test(code)?'zh-TW':'zh-CN',pt:'pt-BR',no:'nb',iw:'he',in:'id'})[base]||'')
  if(item)return item
 }
 return match('en')
}
function remember(code){try{localStorage.language=code}catch{}}
function dest(a){
 const url=new URL(a.href)
 url.search=location.search
 if(!location.hash||document.querySelector('.hero'))url.hash=location.hash
 return url
}
menu.querySelectorAll('a').forEach(a=>{
 a.href=dest(a)
 a.addEventListener('click',()=>remember(a.dataset.code))
})
document.querySelector('#auto').onclick=()=>{
 remember('auto')
 const a=preferred()
 if(a.dataset.code!==current)location.assign(dest(a))
 else menu.open=false
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false})
if(current==='zh-CN'&&document.querySelector('.hero')&&location.hostname==='screenarrange.roylive.com'&&!document.referrer.startsWith(location.origin+'/')){
 let saved
 try{saved=localStorage.language}catch{}
 const target=match(saved||'')||preferred()
 if(target.dataset.code!==current){
  try{if(document.referrer)sessionStorage.saFrom=new URL(document.referrer).hostname}catch{}
  document.documentElement.dataset.redirecting='true'
  location.replace(dest(target))
 }
}
