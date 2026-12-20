/* Antoine Diokh — comportements communs */
(function(){
var d=document, root=d.documentElement;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var AD=window.AD={reduce:reduce};
var vh=innerHeight;
function clamp(v,a,b){return v<a?a:v>b?b:v}
function ease(t){return 1-Math.pow(1-t,3)}
function smooth(a,b,v){var t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)}

/* ── thème ── */
var mq=matchMedia('(prefers-color-scheme: dark)');
function isDark(){return root.classList.contains('dark')}
AD.themeLabels={dark:'Mode sombre',light:'Mode clair'};
AD.syncTheme=function(){d.querySelectorAll('[data-theme-btn]').forEach(function(b){b.setAttribute('aria-pressed',String(isDark()));b.setAttribute('aria-label',isDark()?AD.themeLabels.light:AD.themeLabels.dark)})};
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
    var txt=h.textContent.replace(/\s+/g,' ').trim();
    if(reduce){h.removeAttribute('aria-label');return}
    var src=h.cloneNode(true), out=d.createDocumentFragment(), letters=[];
    function words(str){
      str.split(/(\s+)/).forEach(function(part){
        if(!part)return;
        if(/^\s+$/.test(part)){out.appendChild(d.createTextNode(' '));return}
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
  tick(true);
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
    var c={el:el,rx:0,ry:0,trx:0,try_:0,px:null,last:0,idle:el.hasAttribute('data-idle'),scroll:el.hasAttribute('data-scroll'),neg:el.getAttribute('data-flip')==='neg',tag:el.querySelector('.l-tag'),forced:null};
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
      el.setAttribute('role','button');el.setAttribute('tabindex','0');
      var flip=function(){c.forced=c.forced===null?(c.ry>2?-1:1):-c.forced;c.last=performance.now()};
      el.addEventListener('click',flip);
      el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}});
    }
    cards.push(c);
  });
}
function drawCard(c,t){
  var el=c.el, r=el.getBoundingClientRect();
  if(r.bottom<-50||r.top>vh+50)return;
  var tx=0,ty=0;
  if(c.scroll){var off=(r.top+r.height/2-vh/2)/vh;ty=clamp(off*30,-22,22);tx=clamp(-off*36,-20,20)}
  if(c.px!=null){tx=c.px*22;ty=-c.py*12}
  else if(c.forced!=null){tx=c.forced*18;ty=0}
  else if(c.idle&&!reduce){var s=Math.sin(t/1000*.9);tx=s*19;ty=Math.cos(t/1000*.6)*4}
  if(reduce&&c.forced==null&&c.px==null){tx=0;ty=0}
  c.rx+=(ty-c.rx)*.09;c.ry+=(tx-c.ry)*.09;
  var f=c.neg?smooth(2,-7,c.ry):smooth(-2,7,c.ry);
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
    var k=(w.parentElement.clientWidth*.985)/rg.getBoundingClientRect().width;
    w.style.fontSize=Math.floor(100*k)+'px';
  });
}

/* ── boucle ── */
var hero=d.querySelector('.hero'), mini=d.getElementById('mini');
var rows=[].slice.call(d.querySelectorAll('[data-drift]')), floats=[].slice.call(d.querySelectorAll('[data-float]'));
var route=d.querySelector('[data-route]');
var dirty=true;
function tick(force){
  var y=scrollY;
  if(hero){hero.style.setProperty('--p',clamp(y/vh,0,1).toFixed(3))}
  if(mini){mini.classList.toggle('on',y>vh*.9)}
  waves.forEach(drawWave);
  if(!reduce){
    rows.forEach(function(r){var b=r.parentElement.getBoundingClientRect();var p=clamp((vh-b.top)/(vh+b.height),0,1);var dir=+r.dataset.drift;r.style.transform='translate3d('+((dir>0?-p:p-1)*Math.max(0,r.scrollWidth-innerWidth)*.9).toFixed(1)+'px,0,0)'});
    floats.forEach(function(f){var b=f.getBoundingClientRect();var o=(b.top+b.height/2-vh/2)/vh;f.style.translate='0 '+(o*-60).toFixed(1)+'px'});
  }
  if(route){var b=route.getBoundingClientRect();var p=reduce?1:clamp((vh*.85-b.top)/(b.height*.9),0,1);route.style.strokeDashoffset=(1-p).toFixed(3)}
}
function loop(t){
  tick();
  cards.forEach(function(c){drawCard(c,t)});
  requestAnimationFrame(loop);
}
addEventListener('resize',function(){vh=innerHeight;fitWordmarks();waves.forEach(function(w){w.last=-1})});
initLenti();
AD.wave();
fitWordmarks();AD.fit=fitWordmarks;
if(d.fonts)d.fonts.ready.then(function(){fitWordmarks();waves.forEach(function(w){w.last=-1})});
requestAnimationFrame(loop);

/* ── chargement (une fois par session) ── */
AD.loader=function(text,small){
  var seen=false;try{seen=sessionStorage.getItem('ad_seen')}catch(_){}
  if(seen||reduce)return;
  try{sessionStorage.setItem('ad_seen','1')}catch(_){}
  var L=d.createElement('div');L.className='loader';L.setAttribute('aria-hidden','true');
  var strip=function(){var s='';for(var i=0;i<10;i++)s+='<span>'+i+'</span>';return '<i><b>'+s+'</b></i>'};
  L.innerHTML='<div><p>'+text+' (<span class="roll">'+strip()+strip()+'</span>)</p><small>'+small+'</small></div>';
  d.body.appendChild(L);
  var bs=L.querySelectorAll('.roll b'), n=0, start=performance.now();
  function step(now){
    var k=clamp((now-start)/1100,0,1); n=Math.min(99,Math.floor(ease(k)*99));
    bs[0].style.transform='translateY(-'+Math.floor(n/10)*10+'%)';
    bs[1].style.transform='translateY(-'+(n%10)*10+'%)';
    if(k<1)requestAnimationFrame(step);
    else setTimeout(function(){L.classList.add('out');setTimeout(function(){L.remove()},900)},180);
  }
  requestAnimationFrame(step);
};
var yr=d.getElementById('year');if(yr)yr.textContent=new Date().getFullYear();
})();
