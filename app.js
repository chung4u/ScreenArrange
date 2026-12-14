const buttons=document.querySelectorAll('.switch button')
buttons.forEach((btn,i)=>btn.onclick=()=>{
 document.querySelector('#stage').className=['stage','stage vertical','stage mirror'][i]
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
})
const lang=document.querySelector('#lang'), title=document.title
function change(en){
 document.documentElement.lang=en?'en':'zh-CN'
 document.title=en?'ScreenArrange — Display layouts and brightness for Mac':title
 lang.textContent=en?'简体中文':'English'
 document.querySelectorAll('[data-en]').forEach(el=>{
 el.dataset.zh??=el.textContent
 el.textContent=en?el.dataset.en:el.dataset.zh
 })
}
change(localStorage.language?localStorage.language==='en':!navigator.language.startsWith('zh'))
lang.onclick=()=>{change(document.documentElement.lang!=='en');localStorage.language=document.documentElement.lang}
