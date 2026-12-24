const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q)
const icons={rain:'M2 13a10 10 0 0 1 20 0Q19 10 16 13Q12 10 8 13Q5 10 2 13M12 2V1M12 12V20a2 2 0 0 1-4 0M6 2 5 4M20 2 19 4M4 16l-1 2M19 16l-1 2',full:'M3 9V4H9M15 4H21V9M21 15V20H15M9 20H3V15',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',pic:'M4 3H20Q22 3 22 5V19Q22 21 20 21H4Q2 21 2 19V5Q2 3 4 3M3 17L8 12 12 16 17 10 22 15M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',home:'M2 11L12 2 22 11M5 9V21H19V9M10 21V14H14V21',eye:'M1 12Q12 -4 23 12Q12 28 1 12ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',left:'M15 5L8 12 15 19',right:'M9 5L16 12 9 19',close:'M5 5L19 19M5 19L19 5'}
all('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[b.dataset.i]+'"/></svg>'))
const home=$('#home'),read=$('#read'),dlg=$('dialog'),list=$('#list'),zoom=$('#zoom'),range=$('input'),art=$('#art'),last=pages.length-1
let p=0,g=0,touch,stop=0
try{p=Math.min(last,Math.max(0,Number(localStorage.znpage)||0))}catch{}
function cover(){read.hidden=true;home.hidden=false;$('#start span').textContent=p?'继续阅读':'开始阅读'}
cover()
range.max=last
const src=n=>(pages[n][1]<110?'a/':'b/')+pages[n][1]+'.webp'
const pool=new Map()
function preload(url,priority='low'){
 let img=pool.get(url)
 if(!img){
 img=new Image();img.decoding='async';img.fetchPriority=priority
 img.onerror=()=>pool.delete(url);img.src=url
 pool.set(url,img)
 if(pool.size>8)pool.delete(pool.keys().next().value)
 }
 if(priority==='high')img.fetchPriority='high'
 return img
}
let timer
function renderArt(){
 const url=src(p)
 if(art.getAttribute('src')!==url){
 const image=preload(url,'high')
 const paint=()=>{if(src(p)!==url)return
 art.src=url;$('#blur').style.backgroundImage='url('+url+')'}
 if(image.complete&&image.naturalWidth)paint()
 else if(image.decode)image.decode().then(paint,paint)
 else paint()
 }
 clearTimeout(timer)
 timer=setTimeout(()=>{
 const next=new Set()
 for(let i=p+1;i<=last&&next.size<(navigator.connection?.saveData?1:3);i++)
 if(src(i)!==url)next.add(src(i))
 next.forEach(s=>preload(s))
 },110)
}
function go(n){
 if(n>last){p=0;try{localStorage.znpage=0}catch{}cover();return}
 p=Math.max(n,0);try{localStorage.znpage=p}catch{}
 home.hidden=true;read.hidden=false;read.classList.remove('clean')
 const [text,id,c]=pages[p]
 $('#chapter').textContent=chap[c][0]+' ﹀'.replace('﹀','⌄')
 $('#words').textContent=text
 $('#count').textContent=(p+1)+' / '+pages.length
 $('#next span').textContent=p===last?'完结':'下页'
 $('#prev').disabled=p===0;range.value=p
 renderArt()
}
$('#start').onclick=()=>go(p);$('#back').onclick=cover
$('#prev').onclick=()=>go(p-1);$('#next').onclick=()=>go(p+1)
range.oninput=()=>go(+range.value)
$('#hide').onclick=()=>read.classList.add('clean')
read.onclick=e=>{if(Date.now()<stop||e.target.closest('header,nav'))return
 if(read.classList.contains('clean'))read.classList.remove('clean');else go(p+1)}
all('[data-i=full]').forEach(b=>{if(!document.fullscreenEnabled)b.hidden=true
 b.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()})
function menu(pic){
 $('#title').textContent=pic?'CG 图鉴 · '+gallery.length:'章节目录'
 list.className=pic?'pics':'';list.replaceChildren()
 ;(pic?gallery:chap).forEach((v,i)=>{
 const b=document.createElement('button')
 if(pic){b.innerHTML='<img loading="lazy" decoding="async" fetchpriority="low" alt="CG '+(i+1)+'" src="'+src(v)+'">';b.onclick=()=>{dlg.close();show(i)}}
 else{b.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small>'+v[0].split(' ')[1];b.classList.toggle('current',i===pages[p][2]);b.onclick=()=>{dlg.close();go(v[1])}}
 list.append(b)
 })
 dlg.showModal();dlg.scrollTop=0
}
all('[data-menu]').forEach(b=>b.onclick=()=>menu(+b.dataset.menu))
$('.head button').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
function show(i){
 g=(i+gallery.length)%gallery.length;zoom.hidden=false
 $('#zoom img').src=src(gallery[g]);$('#num').textContent=chap[pages[gallery[g]][2]][0]+'  ·  '+(g+1)+' / '+gallery.length
}
function closePic(){zoom.hidden=true;menu(1);list.children[g].scrollIntoView({block:'center'})}
$('#zoom header button').onclick=closePic
const z=all('#zoom footer button')
z[0].onclick=()=>show(g-1);z[1].onclick=()=>{zoom.hidden=true;go(gallery[g])};z[2].onclick=()=>show(g+1)
function step(d){if(!zoom.hidden)show(g+d);else if(!read.hidden)go(p+d)}
document.onkeydown=e=>{
 if(dlg.open)return
 if(e.key==='Escape'){if(!zoom.hidden)closePic();else if(read.classList.contains('clean'))read.classList.remove('clean');else cover();return}
 if(['ArrowLeft','ArrowRight',' '].includes(e.key)&&(!read.hidden||!zoom.hidden)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
}
document.addEventListener('touchstart',e=>{touch=e.touches.length!==1||dlg.open||e.target.closest('button,input')?null:e.touches[0]},{passive:true})
document.addEventListener('touchend',e=>{if(!touch)return
 const x=e.changedTouches[0].clientX-touch.clientX,y=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(x)>48&&Math.abs(x)>Math.abs(y)){stop=Date.now()+350;step(x<0?1:-1)}touch=null},{passive:true})
preload(src(p))

document.addEventListener('touchcancel',()=>{touch=null},{passive:true})