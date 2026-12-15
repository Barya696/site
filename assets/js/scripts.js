document.getElementById('q').addEventListener('input',function(e){
var v=e.target.value.toLowerCase().trim();
var shown=0;
document.querySelectorAll('.lb-card,.pcard').forEach(function(c){var h=!!v&&c.textContent.toLowerCase().indexOf(v)<0;c.classList.toggle('hide',h);if(!h)shown++});
document.getElementById('none').hidden=shown>0;
});

(function(){
var tabs=[].slice.call(document.querySelectorAll('.links a'));
function update(){
var cur=tabs[0];
tabs.forEach(function(a){var h=a.getAttribute('href'),t=h.length>1&&document.querySelector(h);if(t&&t.getBoundingClientRect().top<=120)cur=a});
var sc=document.getElementById('wrapwrap'),own=sc&&sc.scrollHeight>sc.clientHeight+1;if(own?(sc.scrollTop>0&&sc.clientHeight+sc.scrollTop>=sc.scrollHeight-2):(window.scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-2))cur=tabs[tabs.length-1];
tabs.forEach(function(a){a.classList.toggle('on',a===cur);if(a===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',update,{passive:true});var ww=document.getElementById('wrapwrap');if(ww)ww.addEventListener('scroll',update,{passive:true});update();
})();

(function(){
var nav=document.querySelector('.lb-nav'),b=document.getElementById('burger');
function set(o){nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')}
b.addEventListener('click',function(){set(!nav.classList.contains('open'))});
document.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
addEventListener('resize',function(){if(innerWidth>720)set(false)});
})();

/* Side promo tags: start just below the navbar whatever the band's height, and pin under the navbar while scrolling */
(function(){
var band=document.querySelector('.band'),nav=document.querySelector('.lb-nav'),box=document.querySelector('.promos');
if(!band||!nav||!box)return;
var wide=matchMedia('(min-width:1100px)');
function place(){
  if(wide.matches){
    box.style.paddingTop=(band.offsetHeight+nav.offsetHeight+24)+'px';
    box.style.setProperty('--nh',nav.offsetHeight+'px');
  }else{box.style.paddingTop='';box.style.removeProperty('--nh')}
}
place();
addEventListener('resize',place);addEventListener('load',place);
if(window.ResizeObserver){var ro=new ResizeObserver(place);ro.observe(band);ro.observe(nav)}
})();

(function(){
var root=document.getElementById('heroSlider');if(!root)return;
var slides=[].slice.call(root.querySelectorAll('.slide')),dotsBox=document.getElementById('sDots'),live=document.getElementById('heroSlides');
var i=0,timer=null,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,hover=false;
var dots=slides.map(function(sl,n){var b=document.createElement('button');b.type='button';b.className='sdot';b.setAttribute('aria-label','Aller à la diapositive '+(n+1)+' : '+sl.getAttribute('aria-label'));b.addEventListener('click',function(){go(n,true,n>i?1:-1)});dotsBox.appendChild(b);return b});
function show(n,dir){dir=dir||1;n=(n+slides.length)%slides.length;
if(n!==i){var out=slides[i],inn=slides[n];
inn.style.transition='none';inn.classList.remove('on');inn.classList.toggle('left',dir<0);void inn.offsetWidth;inn.style.transition='';
out.classList.remove('on');out.classList.toggle('left',dir>0);inn.classList.add('on');}
i=n;slides.forEach(function(sl,k){if(k!==i)sl.classList.remove('on')});
dots.forEach(function(d,k){if(k===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')})}
function stop(){clearInterval(timer);timer=null}
function start(){stop();if(!paused&&!hover&&!document.hidden)timer=setInterval(function(){show(i+1,1)},5000)}
function go(n,manual,dir){show(n,dir);live.setAttribute('aria-live',manual?'polite':'off');start()}
document.getElementById('sPrev').addEventListener('click',function(){go(i-1,true,-1)});
document.getElementById('sNext').addEventListener('click',function(){go(i+1,true,1)});
root.addEventListener('mouseenter',function(){hover=true;stop()});
root.addEventListener('mouseleave',function(){hover=false;start()});
root.addEventListener('focusin',stop);
root.addEventListener('focusout',function(){start()});
root.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(i-1,true,-1);else if(e.key==='ArrowRight')go(i+1,true,1)});
var x0=null;
root.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
root.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(dx<0?i+1:i-1,true,dx<0?1:-1)},{passive:true});
document.addEventListener('visibilitychange',start);
show(0,1);start();
})();

/* ODOO FIT: full-bleed + scroll helpers + reveal */
(function(){
var shell=document.querySelector('.shell');if(!shell)return;
function W(){return document.getElementById('wrapwrap')||document.documentElement}
function bleed(){var vw=W().clientWidth;shell.style.marginLeft=shell.style.marginRight='';var r=shell.getBoundingClientRect();if(Math.abs(r.left)>.5||Math.abs(r.right-vw)>.5){shell.style.marginLeft=(-r.left)+'px';shell.style.marginRight=(r.right-vw)+'px'}}
function toTop(smooth){var w=document.getElementById('wrapwrap'),b=smooth?'smooth':'instant';if(w&&w.scrollHeight>w.clientHeight+1)w.scrollTo({top:0,behavior:b});else window.scrollTo({top:0,behavior:b})}
document.querySelectorAll('.shell a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();toTop(true)})});
addEventListener('resize',bleed);addEventListener('load',bleed);
var done=0;function go(){if(done)return;done=1;bleed();document.documentElement.classList.add('lb-ready');dispatchEvent(new Event('resize'))}
bleed();
if(document.fonts&&document.fonts.ready){document.fonts.ready.then(go);setTimeout(go,900)}else go();
})();

/* "Voir plus" galleries: unfold the hidden models; while searching, every match shows */
(function(){
document.querySelectorAll('.gal .morebtn').forEach(function(btn){
  var gal=btn.closest('.gal'),label=btn.querySelector('.mt');
  btn.addEventListener('click',function(){
    var open=gal.classList.toggle('collapsed')===false;
    btn.setAttribute('aria-expanded',open);
    label.textContent=open?btn.dataset.less:btn.dataset.more;
    if(!open)btn.scrollIntoView({block:'nearest'});
  });
});
var q=document.getElementById('q');
if(q)q.addEventListener('input',function(){var on=!!q.value.trim();document.querySelectorAll('.gal').forEach(function(g){g.classList.toggle('searching',on)})});
})();
