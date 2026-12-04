(function(){
  var r=document.documentElement,tb=document.getElementById('theme');
  tb.onclick=function(){var d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark';tb.textContent=d?'☾':'☀'};
  var w=['Web Development','C/C++ &amp; OOP'.replace('&amp;','&'),'Arduino &amp; IoT'.replace('&amp;','&')],wi=0,ci=0,del=false,t=document.getElementById('typed');
  function tick(){var s=w[wi];ci+=del?-1:1;t.textContent=s.slice(0,ci);var ms=del?40:90;
    if(!del&&ci===s.length){del=true;ms=1400}else if(del&&ci===0){del=false;wi=(wi+1)%w.length;ms=300}setTimeout(tick,ms)}
  window.setTypedWords=function(a){w.length=0;a.forEach(function(x){w.push(x)});wi=0;ci=0;del=false;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)t.textContent=w[0]};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)t.textContent=w[0];else tick();
  document.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){
    document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    document.querySelectorAll('.proj').forEach(function(p){p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.t!==b.dataset.f)})}});
  document.getElementById('send').onclick=function(){
    var g=function(i){return encodeURIComponent(document.getElementById(i).value)};
    location.href='mailto:socheatveth24@gmail.com?subject='+g('s')+'&body='+g('m')+'%0A%0A'+g('n')+' ('+g('e')+')'};
  var ls=document.querySelectorAll('.links>a'),ids=['home','about','contact'];
  addEventListener('scroll',function(){var y=scrollY+200,cur='home';
    document.querySelectorAll('main section').forEach(function(s){if(s.offsetTop<=y)cur=s.id});
    ls.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})},{passive:true});
})();

/* ===== Animations ===== */
(function(){
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  ['b1','b2'].forEach(function(c){var d=document.createElement('div');d.className='blob '+c;d.setAttribute('aria-hidden','true');document.body.appendChild(d)});
  var nav=document.querySelector('.nav');
  function onScroll(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';nav.classList.toggle('scrolled',scrollY>20)}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(rm||!('IntersectionObserver' in window))return;

  var els=document.querySelectorAll('.hero .badge,.hero h1,.hero .sub,.hero .type,.hero .btns,.hero .stats,.orbit,.h,.card,.filters');
  var count=new Map();
  els.forEach(function(el){
    el.classList.add('rv');
    if(el.classList.contains('orbit'))el.classList.add('rv-r');
    var p=el.parentNode,i=count.get(p)||0;count.set(p,i+1);
    el.style.transitionDelay=Math.min(i,5)*90+'ms';
  });
  function countUp(el){
    var n=parseInt(el.textContent,10);if(isNaN(n)||String(n)!==el.textContent.trim())return;
    var t0=null;requestAnimationFrame(function step(t){
      if(!t0)t0=t;var p=Math.min((t-t0)/1300,1);
      el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);
    });
  }
  var io=new IntersectionObserver(function(en){
    en.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target;el.classList.add('in');io.unobserve(el);
      if(el.classList.contains('stats'))el.querySelectorAll('b').forEach(countUp);
      setTimeout(function(){el.style.transitionDelay=''},1200);
    });
  },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){io.observe(el)});

  /* replay the reveal when a project filter is chosen */
  document.querySelectorAll('.filters button').forEach(function(b){
    b.addEventListener('click',function(){
      setTimeout(function(){
        var shown=[].slice.call(document.querySelectorAll('.proj:not(.hide)'));
        shown.forEach(function(p){p.style.transitionDelay='';p.classList.remove('in')});
        void document.body.offsetHeight;
        shown.forEach(function(p,i){p.style.transitionDelay=i*80+'ms';p.classList.add('in');setTimeout(function(){p.style.transitionDelay=''},1200)});
      },0);
    });
  });
})();

/* ===== Mobile menu + touch-friendly dropdown ===== */
(function(){
  var nav=document.querySelector('.nav'),bg=document.getElementById('burger'),
      dd=document.querySelector('.dd'),ddb=dd&&dd.querySelector('button');
  function setMenu(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',String(o))}
  function setDD(o){if(!dd)return;dd.classList.toggle('open',o);ddb.setAttribute('aria-expanded',String(o))}
  bg.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  if(ddb)ddb.addEventListener('click',function(){setDD(!dd.classList.contains('open'))});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);setDD(false)})});
  document.addEventListener('click',function(e){
    if(!nav.contains(e.target))setMenu(false);
    if(dd&&!dd.contains(e.target))setDD(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);setDD(false)}});
  addEventListener('resize',function(){if(innerWidth>960)setMenu(false)});
})();
