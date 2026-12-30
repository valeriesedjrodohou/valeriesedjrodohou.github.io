const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function horloge(){const d=new Date();$('#date-heure').textContent=d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' | '+d.toLocaleTimeString('fr-FR')}
horloge();setInterval(horloge,1000);

const dot=$('.cursor-dot'),ring=$('.cursor-ring');
if(dot&&ring){let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';
const s=e.target.closest('a,button,input,textarea,select,label'),b=!s&&e.target.closest('.project-card,.site-card');
ring.classList.toggle('is-hover',!!s);dot.classList.toggle('is-hover',!!s);ring.classList.toggle('is-hover-big',!!b);dot.classList.toggle('is-hover-big',!!b)});
(function loop(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop)})()}

const burger=$('#burgerBtn'),links=$('.nav-links');
burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)});
$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');burger.classList.remove('open')}));

const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('visible');
const f=e.target.querySelector('.skill-fill');setTimeout(()=>f.style.width=f.dataset.width+'%',200);so.unobserve(e.target)}),{threshold:.2});
$$('.skill-item').forEach((el,i)=>{el.style.transitionDelay=i*.08+'s';so.observe(el)});

const po=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');po.unobserve(e.target)}}),{threshold:.1});
$$('.project-card').forEach(c=>po.observe(c));
$$('.filter-tab').forEach(t=>t.addEventListener('click',()=>{
$$('.filter-tab').forEach(x=>x.classList.toggle('active',x===t));
$$('.project-card').forEach(c=>{const ok=t.dataset.filter==='all'||c.dataset.category.split(' ').includes(t.dataset.filter);c.style.display=ok?'':'none';if(ok)c.classList.add('is-visible')})}));

const track=$('.diaporama-track'),slides=$$('.diaporama-slide'),dotsBox=$('.diaporama-dots');let cur=0,x0=null;
slides.forEach((_,i)=>{const d=document.createElement('span');d.onclick=()=>go(i);dotsBox.appendChild(d)});
function go(i){cur=(i+slides.length)%slides.length;track.style.transform=`translateX(-${cur*100}%)`;[...dotsBox.children].forEach((d,n)=>d.classList.toggle('active',n===cur))}
$('.diaporama-btn.prev').onclick=()=>go(cur-1);$('.diaporama-btn.next').onclick=()=>go(cur+1);
track.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
track.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(cur+(d<0?1:-1));x0=null});
go(0);

$('#contactForm').addEventListener('submit',e=>{e.preventDefault();
const v=id=>$('#'+id).value.trim(),body=`${v('message')}\n\n— ${v('prenom')} ${v('nom')} (${v('email')})`;
location.href=`mailto:valeriesedjrodohou@gmail.com?subject=${encodeURIComponent('[Portfolio] '+v('sujet'))}&body=${encodeURIComponent(body)}`});
