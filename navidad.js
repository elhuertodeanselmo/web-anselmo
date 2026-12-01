/* Navidad en el huerto: nieve sutil, guirnalda de luces bajo la cabecera y franja de «La Navidad de Anselmo».
   Se apaga sola después de Reyes (8-1-2027). Para quitarlo antes, borra la línea de este script en las páginas. */
(function(){
  if(Date.now()>Date.parse('2027-01-08T00:00:00+01:00'))return;
  var d=document.documentElement;d.classList.add('navidad');
  var css=''
  +'html.navidad .franja-nav{display:block}'
  +'.franja-nav{display:none;background:#7a1f1f;color:#fff7ea;text-align:center;font-weight:600;font-size:.95rem;padding:9px 16px;text-decoration:none;letter-spacing:.01em}'
  +'@media(max-width:560px){.franja-nav .fn-largo{display:none}.franja-nav{font-size:.88rem}}'
  +'.franja-nav b{color:#f3c96b;font-weight:800}.franja-nav:hover{background:#651818}'
  +'html.navidad .cab{border-bottom:0}'
  +'html.navidad .cab::after{content:"";position:absolute;left:0;right:0;bottom:-7px;height:12px;pointer-events:none;'
  +'background:radial-gradient(circle at 7px 7px,#d94c3d 3.2px,transparent 4px) 0 0/84px 12px repeat-x,'
  +'radial-gradient(circle at 35px 7px,#f3c96b 3.2px,transparent 4px) 0 0/84px 12px repeat-x,'
  +'radial-gradient(circle at 63px 7px,#4f8a4a 3.2px,transparent 4px) 0 0/84px 12px repeat-x,'
  +'linear-gradient(#5a4a3a,#5a4a3a) 0 3px/100% 1px no-repeat;animation:luces 2.4s ease-in-out infinite alternate}'
  +'@keyframes luces{from{opacity:.75}to{opacity:1}}'
  +'html.navidad .cab nav a.adv{display:inline-flex!important;align-items:center;gap:4px;color:#7a1f1f;font-weight:700;white-space:nowrap}'
  +'html.navidad .cab nav a.adv:hover{color:#4d1212}'
  +'@media(max-width:560px){html.navidad .cab nav .bt.teja.peq{display:none}html.navidad .cab nav a.adv{background:#7a1f1f;color:#fff;border-radius:12px;padding:.55em 1em;font-size:.88rem}}'
  +'#nieve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60}'
  +'@media (prefers-reduced-motion:reduce){html.navidad .cab::after{animation:none}#nieve{display:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function nieve(){
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    var c=document.createElement('canvas');c.id='nieve';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
    var x=c.getContext('2d'),w,h,r=Math.min(window.devicePixelRatio||1,2),copos=[];
    function medir(){w=window.innerWidth;h=window.innerHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0)}
    medir();window.addEventListener('resize',medir);
    var n=w<720?18:34; // pocos copos: que se note, pero sin molestar
    for(var i=0;i<n;i++)copos.push(nuevo(true));
    function nuevo(empezar){return{x:Math.random()*w,y:empezar?Math.random()*h:-6,r:1+Math.random()*2.2,v:.25+Math.random()*.55,o:.35+Math.random()*.45,f:Math.random()*6.28,a:.3+Math.random()*.6}}
    function paso(){
      x.clearRect(0,0,w,h);
      for(var i=0;i<copos.length;i++){var p=copos[i];
        p.y+=p.v;p.f+=.01;p.x+=Math.sin(p.f)*p.a*.35;
        if(p.y>h+6||p.x<-10||p.x>w+10){copos[i]=nuevo(false);continue}
        x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);
        x.fillStyle='rgba(255,255,255,'+p.o+')';x.fill();
        x.lineWidth=.6;x.strokeStyle='rgba(120,100,80,'+(p.o*.35)+')';x.stroke();
      }
      requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nieve);else nieve();
})();
