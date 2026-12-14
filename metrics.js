(()=>{
 if(document.documentElement.dataset.redirecting||location.hostname!=='screenarrange.roylive.com'||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||navigator.webdriver)return
 const params=new URLSearchParams(location.search)
 const tag=x=>/^[\w.-]{1,48}$/.test(x||'')?x.toLowerCase():''
 let ref=document.referrer?new URL(document.referrer).hostname:''
 try{ref=sessionStorage.saFrom||ref;sessionStorage.removeItem('saFrom')}catch{}
 const tagged=['utm_source','utm_medium','utm_campaign','gclid','msclkid','gbraid','wbraid','dclid'].some(k=>params.has(k))
 const search=/^(www\.)?google\.(com|[a-z]{2}|(?:co|com)\.[a-z]{2})$/.test(ref)?'google':/^(www\.|cn\.)?bing\.com$/.test(ref)?'bing':''
 const src=tag(params.get('utm_source'))
 const source=tagged?(src&&!src.startsWith('organic.')?src:'tagged'):search?'organic.'+search:tag(ref!==location.hostname&&!ref.startsWith('organic.')?ref:'')||'direct'
 const device=/iPhone|iPad|Android/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)?'Mobile':/Mac/.test(navigator.platform)?'Mac':/Win/.test(navigator.platform)?'Windows':'Other'
 let state
 try{state=JSON.parse(sessionStorage.saVisit)}catch{}
 function send(event){
 const now=Date.now()
 if(!state||now-state.at>1800000||!state.id||(event==='view'&&state.source!==source&&(tagged||search)))state={id:crypto.randomUUID(),source,campaign:tag(params.get('utm_campaign'))||'-'}
 state.at=now
 try{sessionStorage.saVisit=JSON.stringify(state)}catch{}
 fetch('/event',{method:'POST',body:JSON.stringify({...state,event,device,lang:document.documentElement.lang}),credentials:'omit',referrerPolicy:'origin',keepalive:true}).catch(()=>{})
 }
 send('view')
 document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a){
 if(a.pathname.endsWith('.dmg'))send('download')
 else if(a.pathname.endsWith('.sha256'))send('checksum')
 else if(a.hash==='#install')send('install')
 else if(a.hostname==='github.com')send('github')
 }
 if(e.target.closest('.picker a,#auto'))send('language')
 if(e.target.closest('#faq summary')&&!e.target.closest('details').open)send('faq')
 const n=Array.from(document.querySelectorAll('.switch button')).indexOf(e.target.closest('button'))
 if(n>=0)send(['desk','portrait','mirror'][n])
 })
})()
