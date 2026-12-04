/* Cinematic home hero: 14 unique images, each with its own motion + centred slogan */
(function(){
  var S=[ // img, eyebrow, slogan, alt, motion, mobile focus, read-more target
    ['hx-chola-city','A Taste of Tamil Nadu','Born in the Land of Kings','Ancient Chola temple city on a river at sunset',{f:'scale(1.16) translate(2%,1%)',t:'scale(1.02) translate(-1%,0)'},'62% 50%','#story'],
    ['hx-mutton-biryani','Slow-Cooked Since Dawn','Biryani Worth the Wait','Mutton biryani in a copper pot with raita',{f:'scale(1.1) translateX(-3%)',t:'scale(1.1) translateX(2%)'},'40% 55%','#menu'],
    ['hx-river-festival','Festivals of Light','Every Celebration Deserves a Feast','Riverside festival with lamps, fruit offerings and marigolds at sunrise',{f:'scale(1.16)',t:'scale(1.03)',o:'70% 45%'},'65% 50%','#story'],
    ['hx-mango-lassi','Cool & Creamy','Sip the Sunshine','Two glasses of mango lassi topped with nuts and saffron',{f:'scale(1.04) translateY(2%)',t:'scale(1.13) translateY(-1%)',o:'55% 50%'},'55% 50%','#menu'],
    ['hx-taj','A Royal Indian Welcome','Dine Like Royalty','The Taj Mahal under a full moon reflected in water',{f:'scale(1.12) translateY(-2%)',t:'scale(1.02) translateY(1%)',o:'50% 40%'},'50% 45%','#contact']
  ];
  var stage=document.getElementById('hxStage');if(!stage)return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,DUR=7000,cur=-1,t,paused=false;
  var ey=document.getElementById('hxEyebrow'),sl=document.getElementById('hxSlogan'),more=document.getElementById('hxMore'),
      num=document.getElementById('hxNum'),dots=document.getElementById('hxDots'),bar=document.getElementById('hxBar'),
      copy=document.querySelector('.hx-copy'),pauseBtn=document.getElementById('hxPause');
  document.getElementById('hxTotal').textContent=String(S.length).padStart(2,'0');
  S.forEach(function(s,i){
    var d=document.createElement('figure');d.className='hx-slide';d.setAttribute('aria-hidden','true');
    d.style.setProperty('--from',s[4].f);d.style.setProperty('--to',s[4].t);d.style.setProperty('--origin',s[4].o||'50% 50%');d.style.setProperty('--mpos',s[5]);
    var src='assets/'+s[0]+'.jpg',sm='assets/'+s[0]+'-sm.jpg';
    d.dataset.srcset=sm+' 900w, '+src+' 1672w';d.dataset.src=src;d.dataset.alt=s[3];
    stage.appendChild(d);
    var b=document.createElement('button');b.setAttribute('role','tab');b.setAttribute('aria-label','Slide '+(i+1)+': '+s[2]);b.onclick=function(){go(i)};dots.appendChild(b);
  });
  var els=stage.children;
  function load(n){var d=els[(n+S.length)%S.length];if(d.firstChild)return;
    var im=new Image();im.decoding='async';im.sizes='100vw';im.srcset=d.dataset.srcset;im.src=d.dataset.src;im.alt=d.dataset.alt;
    if(n===0)im.fetchPriority='high';d.appendChild(im);}
  function go(n){n=(n+S.length)%S.length;if(n===cur)return;
    load(n);load(n+1);
    var prev=cur;cur=n;
    if(prev>=0){var p=els[prev];p.classList.remove('on');p.classList.add('off');p.setAttribute('aria-hidden','true');setTimeout(function(){p.classList.remove('off')},1600);}
    var e=els[n];e.classList.remove('on');void e.offsetWidth;e.classList.add('on');e.setAttribute('aria-hidden','false');
    copy.classList.remove('show');
    setTimeout(function(){ey.textContent=S[n][1];sl.textContent=S[n][2];more.href=S[n][6];copy.classList.add('show')},prev<0?60:500);
    num.textContent=String(n+1).padStart(2,'0');
    [].forEach.call(dots.children,function(d,i){d.setAttribute('aria-selected',i===n)});
    bar.classList.remove('run');void bar.offsetWidth;if(!paused)bar.classList.add('run');
    clearTimeout(t);if(!paused)t=setTimeout(function(){go(cur+1)},DUR);}
  function setPaused(p){paused=p;pauseBtn.textContent=p?'▶':'❚❚';pauseBtn.setAttribute('aria-label',p?'Play slideshow':'Pause slideshow');
    clearTimeout(t);bar.classList.remove('run');if(!p){void bar.offsetWidth;bar.classList.add('run');t=setTimeout(function(){go(cur+1)},DUR);}}
  document.getElementById('hxPrev').onclick=function(){go(cur-1)};
  document.getElementById('hxNext').onclick=function(){go(cur+1)};
  pauseBtn.onclick=function(){setPaused(!paused)};
  var hero=stage.parentNode,sx=null;
  hero.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  hero.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45)go(cur+(dx<0?1:-1));sx=null});
  hero.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
  document.addEventListener('visibilitychange',function(){if(document.hidden){clearTimeout(t)}else if(!paused){t=setTimeout(function(){go(cur+1)},DUR)}});
  // gentle scroll parallax on the stage
  if(!reduce){var tk=false;addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;var y=Math.min(scrollY,innerHeight);stage.style.transform='translateY('+(y*0.25)+'px)';copy.style.transform='translateY('+(y*0.12)+'px)';copy.style.opacity=String(Math.max(0,1-y/(innerHeight*0.7)))})},{passive:true});}
  if(reduce)setPaused(true);
  go(0);if(reduce)setPaused(true);
  addEventListener('load',function(){var i=2;(function next(){if(i>=S.length)return;load(i++);setTimeout(next,600)})()});
})();
