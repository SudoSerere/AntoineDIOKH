/* Antoine Diokh : comportements communs */
(function(){
var d=document, root=d.documentElement;
function isSimple(){return root.classList.contains('simple')}
var still=matchMedia('(prefers-reduced-motion: reduce)').matches, reduce=still||isSimple();
var AD=window.AD={};
var vh=innerHeight;
function clamp(v,a,b){return v<a?a:v>b?b:v}
function ease(t){return 1-Math.pow(1-t,3)}
function smooth(a,b,v){var t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)}

/* ── thème ── */
var mq=matchMedia('(prefers-color-scheme: dark)');
function isDark(){return root.classList.contains('dark')}
AD.syncTheme=function(){d.querySelectorAll('[data-theme-btn]').forEach(function(b){b.setAttribute('aria-pressed',String(isDark()))});d.querySelector('meta[name=theme-color]').content=isDark()?'#0d0d0d':'#ffffff'};
d.addEventListener('click',function(e){var b=e.target.closest('[data-theme-btn]');if(!b)return;var v=!isDark();root.classList.toggle('dark',v);try{localStorage.setItem('ad_theme',v?'dark':'light')}catch(_){}AD.syncTheme()});
mq.addEventListener('change',function(e){var s=null;try{s=localStorage.getItem('ad_theme')}catch(_){}if(!s){root.classList.toggle('dark',e.matches);AD.syncTheme()}});
AD.syncTheme();

/* ── menu ── */
var menu=d.getElementById('menu'), lastFocus=null;
function openMenu(o){
  if(!menu)return;
  menu.classList.toggle('open',o);menu.setAttribute('aria-hidden',String(!o));
  d.querySelectorAll('[data-menu]').forEach(function(b){b.setAttribute('aria-expanded',String(o))});
  if(o){lastFocus=d.activeElement;setTimeout(function(){var f=menu.querySelector('[data-close]');f&&f.focus()},60);d.body.style.overflow='hidden';AD.onMenu&&AD.onMenu()}
  else{d.body.style.overflow='';lastFocus&&lastFocus.focus&&lastFocus.focus()}
}
d.addEventListener('click',function(e){
  if(e.target.closest('[data-menu]')){openMenu(true);return}
  if(e.target.closest('[data-close]')){openMenu(false);return}
  if(menu&&menu.classList.contains('open')&&e.target.closest('.menu-l a'))openMenu(false);
});
d.addEventListener('keydown',function(e){
  if(!menu||!menu.classList.contains('open'))return;
  if(e.key==='Escape'){openMenu(false);return}
  if(e.key==='Tab'){
    var f=[].slice.call(menu.querySelectorAll('a,button,input,[tabindex]:not([tabindex="-1"])')).filter(function(x){return !x.disabled&&x.offsetParent!==null});
    if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}
  }
});

/* ── titres qui s'écrivent : découpe en mots et lettres ── */
var waves=[];
AD.wave=function(){
  waves=[];
  d.querySelectorAll('[data-wave]').forEach(function(h){
    if(h.querySelector('.w'))h.innerHTML=h._html;
    var txt=h.textContent.replace(/\s+/g,' ').trim();
    h._html=h.innerHTML;
    if(reduce){h.removeAttribute('aria-label');return}
    var src=h.cloneNode(true), out=d.createDocumentFragment(), letters=[];
    function words(str){
      /* l'insécable reste dans le mot : un « : » ne passe jamais seul à la ligne */
      str.split(/([ \t\r\n]+)/).forEach(function(part){
        if(!part)return;
        if(/^[ \t\r\n]+$/.test(part)){out.appendChild(d.createTextNode(' '));return}
        var w=d.createElement('span');w.className='w';
        Array.from(part).forEach(function(ch){var c=d.createElement('span');c.className='c';c.textContent=ch;w.appendChild(c);letters.push(c)});
        out.appendChild(w);
      });
    }
    src.childNodes.forEach(function(n){
      if(n.nodeType===3)words(n.textContent);
      else if(n.nodeName==='BR')out.appendChild(d.createElement('br'));
      else{var keep=out,wrap=n.cloneNode(false);out=wrap;words(n.textContent);out=keep;out.appendChild(wrap)}
    });
    h.setAttribute('aria-label',txt);
    var inner=d.createElement('span');inner.setAttribute('aria-hidden','true');inner.appendChild(out);
    h.textContent='';h.appendChild(inner);
    waves.push({el:h,letters:letters,last:-1});
  });
  cardRoles();tick();
};
function drawWave(wv){
  var r=wv.el.getBoundingClientRect();
  var p=clamp((vh*.94-r.top)/(vh*.42),0,1);
  if(Math.abs(p-wv.last)<.002)return;wv.last=p;
  var n=wv.letters.length, spread=1.1;
  for(var i=0;i<n;i++){
    var k=ease(clamp(p*(1+spread)-i/n*spread,0,1)), q=1-k;
    wv.letters[i].style.transform=q<.001?'':'translate3d(0,'+(q*108).toFixed(1)+'%,0) rotate('+(q*12).toFixed(2)+'deg)';
  }
}

/* ── cartes lenticulaires ── */
var cards=[];
function initLenti(){
  d.querySelectorAll('[data-lenti]').forEach(function(el){
    var c={el:el,rx:0,ry:0,trx:0,try_:0,px:null,last:0,idle:el.hasAttribute('data-idle'),scroll:el.hasAttribute('data-scroll'),neg:el.getAttribute('data-flip')==='neg',tag:el.querySelector('.l-tag'),forced:null,f:0};
    var zone=el.closest('[data-tilt-zone]')||el;
    zone.addEventListener('pointermove',function(e){
      if(e.pointerType==='touch')return;
      var r=el.getBoundingClientRect();
      c.px=clamp((e.clientX-(r.left+r.width/2))/(r.width*.9),-1,1);
      c.py=clamp((e.clientY-(r.top+r.height/2))/(r.height*1.2),-1,1);
      c.last=performance.now();c.forced=null;
    });
    zone.addEventListener('pointerleave',function(){c.px=null});
    if(el.tagName!=='A'){
      c.label=el.getAttribute('aria-label');
      var flip=function(){var toB=c.f<=.5;c.forced=toB===c.neg?-1:1;c.last=performance.now()};
      el.addEventListener('click',function(){isSimple()||flip()});
      el.addEventListener('keydown',function(e){if(!isSimple()&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip()}});
    }
    cards.push(c);
  });
}
function cardRoles(){
  cards.forEach(function(c){
    if(!c.label)return;
    if(isSimple()){['role','tabindex','aria-label'].forEach(function(a){c.el.removeAttribute(a)});return}
    c.el.setAttribute('role','button');c.el.setAttribute('tabindex','0');
    if(!c.el.hasAttribute('aria-label'))c.el.setAttribute('aria-label',c.label);
  });
}
function drawCard(c,t){
  var el=c.el, r=el.getBoundingClientRect();
  if(r.bottom<-50||r.top>vh+50){c.forced=null;return}
  var tx=0,ty=0;
  if(c.scroll){var off=(r.top+r.height/2-vh/2)/vh;ty=clamp(off*30,-22,22);tx=clamp(-off*36,-20,20)}
  if(c.px!=null){tx=c.px*22;ty=-c.py*12}
  else if(c.forced!=null){tx=c.forced*18;ty=0}
  else if(c.idle&&!reduce){var s=Math.sin(t/1000*.9);tx=s*19;ty=Math.cos(t/1000*.6)*4}
  if(reduce&&c.forced==null&&c.px==null){tx=0;ty=0}
  c.rx+=(ty-c.rx)*.09;c.ry+=(tx-c.ry)*.09;
  /* à plat, une seule image : l'autre n'apparaît qu'en inclinant */
  var f=c.f=c.neg?smooth(-1,-9,c.ry):smooth(1,9,c.ry);
  el.style.setProperty('--rx',c.rx.toFixed(2)+'deg');
  el.style.setProperty('--ry',c.ry.toFixed(2)+'deg');
  el.style.setProperty('--s',(f*6).toFixed(2)+'px');
  el.style.setProperty('--sh',(c.ry*1.6).toFixed(1)+'%');
  if(c.tag){var b=f>.5;if(b!==c.tagB){c.tagB=b;c.tag.textContent=b?c.tag.dataset.b:c.tag.dataset.a;c.tag.classList.toggle('before',b)}}
}

/* ── titre géant ajusté à la largeur ── */
function fitWordmarks(){
  d.querySelectorAll('.wordmark').forEach(function(w){
    w.style.fontSize='100px';
    var rg=d.createRange();rg.selectNodeContents(w);
    var l=rg.getBoundingClientRect().width;if(!l)return;
    w.style.fontSize=Math.floor(100*w.parentElement.clientWidth*.985/l)+'px';
  });
}

/* ── boucle ── */
var hero=d.querySelector('.hero'), sky=hero&&hero.parentElement, lastP=-1, mini=d.getElementById('mini');
var rows=[].slice.call(d.querySelectorAll('[data-drift]')), floats=[].slice.call(d.querySelectorAll('[data-float]'));
/* ── tracé du parcours : un arc d'une ville à l'autre, recalculé quand la carte change de taille ── */
var route=d.querySelector('[data-route]'), stops=[], routeL=0;
function drawRoute(){
  if(!route)return;
  var svg=route.ownerSVGElement, b=svg.getBoundingClientRect(), path='', x0=0, y0=0;
  if(!b.width)return;
  svg.setAttribute('viewBox','0 0 '+b.width+' '+b.height);
  stops=[].map.call(svg.parentElement.querySelectorAll('.dot'),function(dot,i){
    var r=dot.querySelector('i').getBoundingClientRect(), x=r.left+r.width/2-b.left, y=r.top+r.height/2-b.top, k=+dot.dataset.bend||0;
    path+=i?'Q'+[(x0+x)/2+(y-y0)*k,(y0+y)/2-(x-x0)*k,x,y].map(function(v){return v.toFixed(1)}).join(' '):'M'+x.toFixed(1)+' '+y.toFixed(1);
    x0=x;y0=y;route.setAttribute('d',path);
    return {el:dot,at:route.getTotalLength()};
  });
  routeL=stops.length?stops[stops.length-1].at:0;
  route.style.strokeDasharray=routeL+' '+routeL;
}
/* ── mosaïque : les rangées glissent avec la page ; au clavier, elles amènent la vignette active au centre ── */
function drift(r){
  var b=r.parentElement.getBoundingClientRect();
  if(b.top>vh||b.bottom<0){r._x=undefined;return}
  var p=clamp((vh-b.top)/(vh+b.height),0,1), over=Math.max(0,r.scrollWidth-innerWidth), x=(+r.dataset.drift>0?-p:p-1)*over*.9, f=r.querySelector(':focus-visible');
  if(f){var t=f.getBoundingClientRect();x=clamp(innerWidth/2-(t.left+t.width/2-r.getBoundingClientRect().left),-over,0)}
  r._x=r._x===undefined?x:r._x+(x-r._x)*.16;
  r.style.transform='translate3d('+r._x.toFixed(1)+'px,0,0)';
}
function tick(){
  if(isSimple())return;
  var y=scrollY;
  if(sky){
    var sp=clamp(y/vh,0,1);
    if(sp!==lastP){lastP=sp;sky.style.setProperty('--p',sp.toFixed(3));sky.style.setProperty('--up',smooth(0,.34,sp).toFixed(3));sky.style.setProperty('--lit',smooth(.3,.66,sp).toFixed(3))}
  }
  if(mini){mini.classList.toggle('on',y>vh*.9)}
  waves.forEach(drawWave);
  if(!reduce){
    rows.forEach(drift);
    floats.forEach(function(f){var b=f.getBoundingClientRect();var o=(b.top+b.height/2-vh/2)/vh;f.style.translate='0 '+(o*-60).toFixed(1)+'px'});
  }
  if(route&&routeL){
    var m=route.ownerSVGElement.getBoundingClientRect(), done=(reduce?1:clamp((vh*.8-m.top)/(m.height*.78),0,1))*routeL;
    route.style.strokeDashoffset=(routeL-done).toFixed(1);
    stops.forEach(function(o){o.el.classList.toggle('wait',done<o.at-2)});
  }
}
function loop(t){
  if(!isSimple()){tick();cards.forEach(function(c){drawCard(c,t)})}
  requestAnimationFrame(loop);
}
function refit(){vh=innerHeight;lastP=-1;fitWordmarks();drawRoute();waves.forEach(function(w){w.last=-1})}
addEventListener('resize',refit);
initLenti();
drawRoute();
AD.wave();
fitWordmarks();AD.fit=fitWordmarks;
/* une police peut arriver après coup (retour de l'affichage simple, essai de caractères) : on réajuste */
if(d.fonts){var refont=function(){isSimple()||refit()};d.fonts.ready.then(refont);d.fonts.addEventListener('loadingdone',refont)}
requestAnimationFrame(loop);

/* ── affichage simple : même contenu, autre feuille de style (assets/simple.css) ── */
function applySimple(){
  var on=isSimple();
  reduce=still||on;
  d.querySelectorAll('[data-simple-btn]').forEach(function(b){b.setAttribute('aria-checked',String(on))});
  /* rien à déplier, et pas d'arrêt clavier sur des lignes qui n'allument plus la carte */
  d.querySelectorAll('details').forEach(function(x){if(on){x._open=x.open;x.open=true}else if(x._open!==undefined)x.open=x._open;x.firstElementChild.tabIndex=on?-1:0});
  d.querySelectorAll('[data-k][tabindex],[data-k][data-tab]').forEach(function(x){if(on){x.removeAttribute('tabindex');x.dataset.tab=''}else{x.tabIndex=0;delete x.dataset.tab}});
  AD.wave();
  AD.onSimple&&AD.onSimple();
  if(!on)refit();
}
d.addEventListener('click',function(e){
  var b=e.target.closest('[data-simple-btn]');if(!b)return;
  var on=!isSimple();
  try{if(on)localStorage.setItem('ad_simple','1');else localStorage.removeItem('ad_simple')}catch(_){}
  /* bascule nette : sans ça, chaque bouton fondrait d'un style à l'autre */
  root.classList.add('swap');adSimple(on);void root.offsetWidth;root.classList.remove('swap');
  if(b.closest('.menu'))openMenu(false);
  applySimple();
  scrollTo({top:0,behavior:'instant'});
  d.querySelector('.navbox [data-simple-btn]').focus({preventScroll:true});
});
if(isSimple())applySimple();

/* ── chargement (une fois par session) : le compteur s'arrête sur 221, l'indicatif du Sénégal ── */
AD.loader=function(text,small){
  var END=221, seen=false;try{seen=sessionStorage.getItem('ad_seen')}catch(_){}
  if(seen||reduce)return;
  try{sessionStorage.setItem('ad_seen','1')}catch(_){}
  var L=d.createElement('div');L.className='loader';L.setAttribute('aria-hidden','true');
  var units=[100,10,1];
  var wheel=function(u){var s='';for(var i=0;i<=Math.floor(END/u);i++)s+='<span>'+i%10+'</span>';return '<i><b>'+s+'</b></i>'};
  L.innerHTML='<div><p>'+text+' (<span class="roll">'+units.map(wheel).join('')+'</span>)</p><small>'+small+'</small></div>';
  d.body.appendChild(L);
  var bs=L.querySelectorAll('.roll b'), start=performance.now();
  function step(now){
    var k=clamp((now-start)/1500,0,1), v=END*(1-Math.pow(1-k,4));
    /* comme un compteur de voiture : une roue n'avance que lorsque la précédente passe de 9 à 0 */
    units.forEach(function(u,i){
      var q=v/u, n=Math.floor(q), pos=u===1?q:n+Math.max(0,(q-n)*u-(u-1));
      bs[i].style.transform='translate3d(0,-'+pos.toFixed(3)+'em,0)';
    });
    if(k<1)requestAnimationFrame(step);
    else setTimeout(function(){L.classList.add('out');setTimeout(function(){L.remove()},900)},480);
  }
  requestAnimationFrame(step);
};
var yr=d.getElementById('year');if(yr)yr.textContent=new Date().getFullYear();
})();
