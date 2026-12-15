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

/* Links to "#" scroll back to the top */
document.querySelectorAll('.shell a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})})});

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

/* Diagnostic, only when the address ends with ?debug=1: shows the real widths measured on the visitor's device */
(function(){
if(!/[?&]debug(=|&|$)/.test(location.search))return;
function clipped(e){for(var a=e.parentElement;a&&a!==document.documentElement;a=a.parentElement){var o=getComputedStyle(a).overflowX;if(o!=='visible')return a.tagName.toLowerCase()+'.'+String(a.className).split(' ')[0]+'('+o+')'}return 'NO'}
function report(){
  var vv=window.visualViewport||{},vw=document.documentElement.clientWidth,wide=[];
  document.querySelectorAll('body *').forEach(function(e){var r=e.getBoundingClientRect();if(r.width&&r.right>vw+1)wide.push({n:e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+String(e.className).split(' ')[0],r:Math.round(r.right),c:clipped(e)})});
  wide.sort(function(a,b){return b.r-a.r});
  var out=['innerWidth '+innerWidth,'clientWidth '+vw,'html scrollWidth '+document.documentElement.scrollWidth,'body scrollWidth '+document.body.scrollWidth,'scrollX '+scrollX,'visual width '+Math.round(vv.width)+' left '+Math.round(vv.offsetLeft||0)+' scale '+(vv.scale||1),'dpr '+devicePixelRatio,'shell '+Math.round(document.querySelector('.shell').getBoundingClientRect().width),'--- widest ('+wide.length+')'];
  wide.slice(0,6).forEach(function(w){out.push(w.n+' right='+w.r+' clippedBy='+w.c)});
  box.textContent=out.join('\n');
}
var box=document.createElement('pre');
box.style.cssText='position:fixed;left:0;bottom:0;z-index:99999;margin:0;padding:6px 8px;max-width:100%;max-height:45vh;overflow:auto;background:rgba(0,0,0,.88);color:#7CFC9A;font:11px/1.35 monospace;white-space:pre-wrap;word-break:break-all';
document.body.appendChild(box);
report();setInterval(report,1500);addEventListener('resize',report);
if(window.visualViewport)visualViewport.addEventListener('scroll',report);
})();
