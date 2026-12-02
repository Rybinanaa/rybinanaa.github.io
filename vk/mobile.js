(function(){
  var mq=window.matchMedia&&matchMedia('(max-width:900px)');if(!mq)return;
  var SKIP='.cmp,.jbw,.hyw,.archw';
  var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  document.querySelectorAll('.case figure').forEach(function(f){
    if(!f.querySelector('img')||f.querySelector(SKIP))return;
    var host=f.querySelector('.nv-pan')||f;host.classList.add('zm-ok');
    var b=document.createElement('span');b.className='zm-b';b.innerHTML=ICON+'Увеличить';host.appendChild(b);
  });
  var box=document.createElement('div');box.className='zm';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Экран целиком');
  box.innerHTML='<div class="zm-in"><img alt=""></div><button type="button" class="zm-x" aria-label="Закрыть"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><p class="zm-h">Листайте в стороны и вниз</p>';
  document.body.appendChild(box);
  var img=box.querySelector('img'),inn=box.querySelector('.zm-in'),hint=box.querySelector('.zm-h'),root=document.documentElement,t=0;
  function shown(el){for(var e=el;e&&e!==document.body;e=e.parentElement){var s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||parseFloat(s.opacity)<.3)return false}return true}
  function pick(host){var best=null,ba=0;host.querySelectorAll('img').forEach(function(i){var src=i.currentSrc||i.src;if(!src||i.naturalWidth<400)return;var r=i.getBoundingClientRect(),a=r.width*r.height;if(a>ba&&shown(i)){best=i;ba=a}});return best}
  function open(src,alt){img.src=src;img.alt=alt||'';box.classList.add('on');root.classList.add('zm-lock');inn.scrollTo(0,0);hint.classList.remove('off');clearTimeout(t);t=setTimeout(function(){hint.classList.add('off')},2500);setTimeout(function(){box.querySelector('.zm-x').focus({preventScroll:true})},30)}
  function close(){if(!box.classList.contains('on'))return;box.classList.remove('on');root.classList.remove('zm-lock');img.removeAttribute('src')}
  document.addEventListener('click',function(e){
    if(!mq.matches)return;var h=e.target.closest('.case .zm-ok');if(!h||e.target.closest('a,button,input,label'))return;
    var i=pick(h);if(!i)return;e.preventDefault();e.stopPropagation();open(i.currentSrc||i.src,i.alt);
  },true);
  box.querySelector('.zm-x').addEventListener('click',close);
  addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('on')){e.stopImmediatePropagation();close()}},true);
  addEventListener('hashchange',close);
})();

(function(){
  if(!window.matchMedia||!matchMedia('(max-width:900px)').matches||!('IntersectionObserver' in window))return;
  /* на телефоне блоки проявляются чуть раньше, чем доходят до экрана */
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px 15% 0px',threshold:0});
  document.querySelectorAll('.rv:not(.in),.cs-rv:not(.in),.cs-flow:not(.in)').forEach(function(el){io.observe(el)});
})();
(function(){
  /* артефакты: по умолчанию скрыты, под текстом раздела кнопка «Показать артефакт» */
  var MAP={'cs-s2':['figure'],'cs-s3':['#arch'],'cs-sh':['#hyp'],
    'sp-s2':[':scope > div:not(.nv-col)'],'sp-s2m':[':scope > div:not(.nv-col)'],'sp-s3':[':scope > div:not(.nv-col)'],
    'shc-s2':[':scope > div:not(.nv-col)'],'shc-s3':[':scope > div:not(.nv-col)'],'shc-s5':[':scope > div:not(.nv-col)'],
    'vk-s3':['.ct-row'],'vk-s4':['figure'],'vk-s5':['figure']};
  var CH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var n=0;
  Object.keys(MAP).forEach(function(id){
    var s=document.getElementById(id);if(!s)return;
    var els=[];MAP[id].forEach(function(q){var e=s.querySelector(q);if(e&&els.indexOf(e)<0)els.push(e)});
    if(!els.length)return;
    var wrap=document.createElement('div');wrap.className='afold';
    var cid='afold-'+(++n);
    wrap.innerHTML='<button type="button" class="afold-b" aria-expanded="false" aria-controls="'+cid+'"><span>Показать артефакт</span>'+CH+'</button><div class="afold-c" id="'+cid+'"><div class="afold-in"></div></div>';
    els[0].parentNode.insertBefore(wrap,els[0]);
    var inn=wrap.querySelector('.afold-in');els.forEach(function(e){inn.appendChild(e)});
    var b=wrap.querySelector('.afold-b'),lab=b.querySelector('span');
    b.addEventListener('click',function(){
      var o=!wrap.classList.contains('open');wrap.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');lab.textContent=o?'Скрыть артефакт':'Показать артефакт';
      if(o){inn.querySelectorAll('.cs-rv,.rv,.cs-flow').forEach(function(x){x.classList.add('in')});inn.querySelectorAll('.jbw').forEach(function(w){var j=w.querySelector('.jb');if(j)w.classList.toggle('at-end',j.scrollTop+j.clientHeight>=j.scrollHeight-6)})}
    });
  });
})();
