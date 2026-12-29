const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q)
const icons={rain:'M2 13a10 10 0 0 1 20 0Q19 10 16 13Q12 10 8 13Q5 10 2 13M12 2V1M12 12V20a2 2 0 0 1-4 0M6 2 5 4M20 2 19 4M4 16l-1 2M19 16l-1 2',full:'M3 9V4H9M15 4H21V9M21 15V20H15M9 20H3V15',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',pic:'M4 3H20Q22 3 22 5V19Q22 21 20 21H4Q2 21 2 19V5Q2 3 4 3M3 17L8 12 12 16 17 10 22 15M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',home:'M2 11L12 2 22 11M5 9V21H19V9M10 21V14H14V21',eye:'M1 12Q12 -4 23 12Q12 28 1 12ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',left:'M15 5L8 12 15 19',right:'M9 5L16 12 9 19',close:'M5 5L19 19M5 19L19 5'}
all('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[b.dataset.i]+'"/></svg>'))
const home=$('#home'),read=$('#read'),dlg=$('dialog'),list=$('#list'),zoom=$('#zoom'),range=$('input'),art=$('#art'),last=pages.length-1
let p=0,g=0,touch,stop=0
try{p=Math.min(last,Math.max(0,Number(localStorage.znpage)||0))}catch{}
function cover(){read.hidden=true;home.hidden=false;$('#start span').textContent=p?'继续阅读':'开始阅读'}
cover()
range.max=last
const extraCG = Object.create(null)
const sceneRanges = [
  [0, 3, 'cg-shenshen/01-01.jpg'],
  [13, 14, 'cg-shenshen/01-02.jpg'],
  [6, 7, 'cg-shenshen/01-03.jpg'],
  [74, 77, 'cg-shenshen/01-04.jpg'],
  [20, 25, 'cg-shenshen/01-05.jpg'],
  [41, 45, 'cg-shenshen/01-06.jpg'],
  [58, 61, 'cg-shenshen/01-07.jpg'],
  [104, 108, 'cg-shenshen/01-08.jpg'],
  [126, 129, 'cg-shenshen/02-01.jpg'],
  [149, 152, 'cg-shenshen/02-02.jpg'],
  [158, 160, 'cg-shenshen/02-03.jpg'],
  [279, 280, 'cg-shenshen/02-04.jpg'],
  [176, 179, 'cg-shenshen/02-05.jpg'],
  [190, 192, 'cg-shenshen/02-06.jpg'],
  [196, 201, 'cg-shenshen/02-07.jpg'],
  [219, 222, 'cg-shenshen/02-08.jpg'],
  [310, 313, 'cg-shenshen/03-01.jpg'],
  [326, 331, 'cg-shenshen/03-02.jpg'],
  [339, 345, 'cg-shenshen/03-03.jpg'],
  [452, 455, 'cg-shenshen/03-04.jpg'],
  [301, 305, 'cg-shenshen/03-05.jpg'],
  [360, 364, 'cg-shenshen/03-06.jpg'],
  [386, 391, 'cg-shenshen/03-07.jpg'],
  [442, 445, 'cg-shenshen/03-08.jpg'],
  [547, 548, 'cg-shenshen/04-01.jpg'],
  [563, 568, 'cg-shenshen/04-02.jpg'],
  [587, 589, 'cg-shenshen/04-03.jpg'],
  [597, 599, 'cg-shenshen/04-04.jpg'],
  [478, 483, 'cg-shenshen/04-05.jpg'],
  [521, 526, 'cg-shenshen/04-06.jpg'],
  [576, 581, 'cg-shenshen/04-07.jpg'],
  [609, 614, 'cg-shenshen/04-08.jpg'],
  [632, 634, 'cg-shenshen/05-01.jpg'],
  [644, 649, 'cg-shenshen/05-02.jpg'],
  [702, 707, 'cg-shenshen/05-03.jpg'],
  [745, 749, 'cg-shenshen/05-04.jpg'],
  [743, 744, 'cg-shenshen/05-05.jpg'],
  [657, 660, 'cg-shenshen/05-06.jpg'],
  [681, 684, 'cg-shenshen/05-07.jpg'],
  [728, 731, 'cg-shenshen/05-08.jpg'],
  [763, 768, 'cg-shenshen/06-01.jpg'],
  [831, 836, 'cg-shenshen/06-02.jpg'],
  [865, 869, 'cg-shenshen/06-03.jpg'],
  [873, 876, 'cg-shenshen/06-04.jpg'],
  [770, 774, 'cg-shenshen/06-05.jpg'],
  [787, 790, 'cg-shenshen/06-06.jpg'],
  [820, 825, 'cg-shenshen/06-07.jpg'],
  [888, 892, 'cg-shenshen/06-08.jpg'],
  [913, 913, 'cg-shenshen/07-01.jpg'],
  [914, 916, 'cg-shenshen/07-02.jpg'],
  [979, 980, 'cg-shenshen/07-03.jpg'],
  [984, 990, 'cg-shenshen/07-04.jpg'],
  [925, 926, 'cg-shenshen/07-05.jpg'],
  [946, 949, 'cg-shenshen/07-06.jpg'],
  [961, 964, 'cg-shenshen/07-07.jpg'],
  [1020, 1023, 'cg-shenshen/07-08.jpg'],
  [1058, 1059, 'cg-shenshen/08-01.jpg'],
  [1132, 1136, 'cg-shenshen/08-02.jpg'],
  [1156, 1158, 'cg-shenshen/08-03.jpg'],
  [1159, 1161, 'cg-shenshen/08-04.jpg'],
  [1064, 1069, 'cg-shenshen/08-05.jpg'],
  [1113, 1116, 'cg-shenshen/08-06.jpg'],
  [1148, 1151, 'cg-shenshen/08-07.jpg'],
  [1183, 1187, 'cg-shenshen/08-08.jpg'],
  [1208, 1210, 'cg-shenshen/09-01.jpg'],
  [1220, 1224, 'cg-shenshen/09-02.jpg'],
  [1283, 1287, 'cg-shenshen/09-03.jpg'],
  [1296, 1301, 'cg-shenshen/09-04.jpg'],
  [1212, 1215, 'cg-shenshen/09-05.jpg'],
  [1237, 1240, 'cg-shenshen/09-06.jpg'],
  [1243, 1245, 'cg-shenshen/09-07.jpg'],
  [1308, 1311, 'cg-shenshen/09-08.jpg'],
  [1384, 1389, 'cg-shenshen/10-01.jpg'],
  [1396, 1400, 'cg-shenshen/10-02.jpg'],
  [1421, 1424, 'cg-shenshen/10-03.jpg'],
  [1471, 1476, 'cg-shenshen/10-04.jpg'],
  [1369, 1373, 'cg-shenshen/10-05.jpg'],
  [1379, 1381, 'cg-shenshen/10-06.jpg'],
  [1407, 1412, 'cg-shenshen/10-07.jpg'],
  [1430, 1434, 'cg-shenshen/10-08.jpg'],
  [1512, 1514, 'cg-shenshen/11-01.jpg'],
  [1564, 1565, 'cg-shenshen/11-02.jpg'],
  [1596, 1598, 'cg-shenshen/11-03.jpg'],
  [1641, 1643, 'cg-shenshen/11-04.jpg'],
  [1519, 1522, 'cg-shenshen/11-05.jpg'],
  [1539, 1544, 'cg-shenshen/11-06.jpg'],
  [1579, 1582, 'cg-shenshen/11-07.jpg'],
  [1634, 1638, 'cg-shenshen/11-08.jpg'],
  [1680, 1682, 'cg-shenshen/12-01.jpg'],
  [1737, 1742, 'cg-shenshen/12-02.jpg'],
  [1750, 1755, 'cg-shenshen/12-03.jpg'],
  [1769, 1775, 'cg-shenshen/12-04.jpg'],
  [1689, 1694, 'cg-shenshen/12-05.jpg'],
  [1722, 1727, 'cg-shenshen/12-06.jpg'],
  [1795, 1799, 'cg-shenshen/12-07.jpg'],
  [1807, 1810, 'cg-shenshen/12-08.jpg']
]
for (const [first, lastPage, file] of sceneRanges) {
  for (let page = first; page <= lastPage; page++) extraCG[page] = file
}
gallery.splice(0, gallery.length, ...[0, 4, 5, 6, 13, 15, 20, 32, 41, 50, 54, 58, 64, 65, 71, 72, 74, 96, 98, 104, 124, 125, 126, 143, 149, 153, 158, 161, 169, 176, 182, 190, 196, 219, 226, 227, 234, 235, 237, 240, 246, 252, 253, 279, 289, 301, 310, 326, 332, 339, 347, 350, 360, 386, 397, 400, 416, 424, 431, 442, 449, 451, 452, 459, 474, 478, 487, 503, 509, 521, 530, 547, 550, 557, 563, 569, 576, 587, 591, 597, 600, 603, 609, 632, 644, 657, 670, 673, 680, 681, 702, 708, 718, 725, 726, 728, 743, 745, 752, 757, 760, 763, 770, 778, 787, 792, 802, 811, 812, 813, 814, 818, 820, 831, 840, 842, 848, 857, 865, 873, 888, 905, 913, 914, 925, 946, 961, 979, 981, 982, 984, 991, 993, 1005, 1007, 1009, 1017, 1018, 1020, 1058, 1064, 1086, 1096, 1101, 1113, 1119, 1129, 1131, 1132, 1148, 1155, 1156, 1159, 1162, 1164, 1169, 1183, 1190, 1191, 1198, 1205, 1208, 1211, 1212, 1220, 1232, 1236, 1237, 1243, 1249, 1251, 1265, 1275, 1283, 1289, 1296, 1306, 1308, 1319, 1327, 1334, 1335, 1342, 1358, 1369, 1379, 1384, 1390, 1392, 1396, 1407, 1416, 1421, 1430, 1439, 1443, 1454, 1466, 1471, 1477, 1491, 1512, 1515, 1519, 1528, 1531, 1539, 1556, 1564, 1569, 1576, 1579, 1584, 1596, 1599, 1608, 1634, 1640, 1641, 1646, 1663, 1668, 1679, 1680, 1683, 1687, 1689, 1700, 1711, 1722, 1737, 1750, 1756, 1761, 1764, 1769, 1781, 1784, 1795, 1807, 1813, 1815, 1816, 1822])
const src=n=>extraCG[n] || (pages[n][1]<110?'a/':'b/')+pages[n][1]+'.webp'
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