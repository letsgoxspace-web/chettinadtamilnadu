/* Cinematic home hero: 14 unique images, each with its own motion + centred slogan */
(function(){
  var S=[ // img, eyebrow, slogan, alt, motion, mobile focus, read-more target
    ['hx-chola-city','A Taste of Tamil Nadu','Born in the Land of Kings','Ancient Chola temple city on a river at sunset',{f:'scale(1.16) translate(2%,1%)',t:'scale(1.02) translate(-1%,0)',o:'50% 50%'},'62% 50%','#story'],
    ['hx-banana-leaf-feast','Authentic Chettinad Flavours','One Leaf. A Hundred Flavours.','South Indian banana leaf meal with idli, dosa, vada, rice and curries',{f:'scale(1.02)',t:'scale(1.14)',o:'50% 60%'},'45% 55%','#menu'],
    ['hx-mutton-biryani','Slow-Cooked Since Dawn','Biryani Worth the Wait','Mutton biryani in a copper pot with raita',{f:'scale(1.1) translateX(-3%)',t:'scale(1.1) translateX(2%)',o:'50% 50%'},'40% 55%','#menu'],
    ['hx-fried-chicken','Fire-Kissed & Fearless','The Heat of Chettinad','Spicy Chettinad fried chicken on a brass plate',{f:'scale(1.14)',t:'scale(1.03)',o:'40% 50%'},'40% 50%','#menu'],
    ['st-chai-rain','Brewed With Soul','Chai That Feels Like Home','Tea seller pouring hot chai on a rainy evening',{f:'scale(1.08) translate(-2%,1%)',t:'scale(1.15) translate(1%,-1%)',o:'40% 50%'},'40% 50%','#menu'],
    ['hx-temple-bells','Rooted in Tradition','Every Meal Is a Ritual','Carved temple corridor with bronze bells in morning light',{f:'scale(1.18)',t:'scale(1.04)',o:'30% 30%'},'35% 40%','#story'],
    ['st-spice-book','The Soul of Chettinad','Ancient Spice Wisdom','Herbs and spices in bowls around an old recipe book',{f:'scale(1.15)',t:'scale(1.03)',o:'50% 70%'},'50% 60%','#story'],
    ['hx-ghee-dosa','Breakfast Classic','Golden. Crisp. Unforgettable.','Ghee roast dosa with sambar and chutneys on a banana leaf',{f:'scale(1.0) rotate(-0.5deg)',t:'scale(1.1) rotate(0deg)',o:'55% 55%'},'55% 55%','#menu'],
    ['hx-river-festival','Festivals of Light','Every Celebration Deserves a Feast','Riverside festival with lamps and fruit offerings at sunrise',{f:'scale(1.04) translateX(2%)',t:'scale(1.12) translateX(-2%)',o:'70% 45%'},'65% 50%','#story'],
    ['hx-temple-beach','Made for Family','Every Table Is a Homecoming','Tamil family walking on a beach by a temple at sunrise',{f:'scale(1.12) translateX(2.5%)',t:'scale(1.12) translateX(-2.5%)',o:'30% 60%'},'25% 60%','#story'],
    ['st-neer-mor','Cool & Refreshing','Beat the Doha Heat','Two glasses of spiced buttermilk with mint and cumin',{f:'scale(1.12) translateY(-2%)',t:'scale(1.02) translateY(1%)',o:'60% 50%'},'70% 50%','#menu'],
    ['hx-samosa','Tea-Time Favourite','Crisp Outside, Spiced Inside','Golden samosas with chutneys on a banana leaf',{f:'scale(1.06) translateY(2%)',t:'scale(1.13) translateY(-1%)',o:'55% 50%'},'60% 50%','#menu'],
    ['st-kulfi','Royal Desserts','A Sweet Royal Ending','Matka kulfi in clay pots with saffron and pistachio',{f:'scale(1.0) rotate(-0.6deg)',t:'scale(1.1) rotate(0deg)',o:'50% 50%'},'50% 50%','#menu'],
    ['hx-gopuram-night','Heritage on a Plate','Timeless Taste, Lit by Tradition','Illuminated temple tower under a full moon',{f:'scale(1.15) translateY(3%)',t:'scale(1.05) translateY(-1%)',o:'50% 20%'},'50% 30%','#story'],
    ['hx-taj','A Royal Indian Welcome','Dine Like Royalty','The Taj Mahal under a full moon reflected in water',{f:'scale(1.12) translateY(-2%)',t:'scale(1.02) translateY(1%)',o:'50% 40%'},'50% 45%','#contact'],
    ['hx-fish-fry','From the Coast','Fire, Spice & the Sea','Spicy fish fry with lemon and onion rings',{f:'scale(1.06) translate(0,3%)',t:'scale(1.12) translate(0,-2%)',o:'45% 55%'},'40% 55%','#menu'],
    ['hx-mango-lassi','Cool & Creamy','Sip the Sunshine','Two glasses of mango lassi topped with nuts and saffron',{f:'scale(1.04) translateY(2%)',t:'scale(1.13) translateY(-1%)',o:'55% 50%'},'55% 50%','#menu'],
    ['hx-masala-chai','Brewed on Misty Mornings','One Cup, Endless Warmth','Tea seller pouring masala chai on a misty evening',{f:'scale(1.08) translate(-2%,1%)',t:'scale(1.15) translate(1%,-1%)',o:'40% 45%'},'45% 45%','#menu'],
    ['st-coffee-beans','Roasted With Care','Every Cup Starts Here','Dark and medium coffee beans with steel scoops in a sack',{f:'scale(1.18)',t:'scale(1.04)',o:'50% 50%'},'50% 50%','#menu'],
    ['hx-sadhya-boat','A Celebration Feast','Sail Into a Sea of Flavour','Banana leaf boat filled with a South Indian feast on backwaters',{f:'scale(1.1) translateX(-2%)',t:'scale(1.04) translateX(1.5%)',o:'45% 60%'},'45% 60%','#menu'],
    ['st-malai-lassi','Thick & Chilled','Pure Malai Bliss','Malai lassi in clay cups topped with dry fruits',{f:'scale(1.06) translateX(-2%)',t:'scale(1.12) translateX(1.5%)',o:'45% 50%'},'45% 50%','#menu'],
    ['st-natural','Pure & Natural',"Nature's Finest, on Your Plate",'Herbs, salts and flower jars on a rustic wooden table',{f:'scale(1.1) translateX(2.5%)',t:'scale(1.1) translateX(-2.5%)',o:'50% 50%'},'50% 50%','#story'],
    ['hx-medu-vada','Morning Favourite','Crunch Into Tradition','Crispy medu vada with sambar and chutneys',{f:'scale(1.14)',t:'scale(1.03)',o:'60% 55%'},'60% 55%','#menu'],
    ['st-tea-trio','Herbal Tea Collection','Calm in Every Cup','Three herbal teas with mint, ginger and chamomile',{f:'scale(1.03) translateY(-2%)',t:'scale(1.13) translateY(1%)',o:'50% 50%'},'50% 50%','#menu'],
    ['hx-coffee-grinder','Freshly Ground','Coffee, the Chettinad Way','Coffee grinder, beans and a cup of black coffee',{f:'scale(1.06) translate(0,3%)',t:'scale(1.12) translate(0,-2%)',o:'50% 50%'},'55% 55%','#menu'],
    ['hx-festival-lamps','Festive Every Day','Celebrate Every Bite','Rows of oil lamps glowing in front of a temple',{f:'scale(1.2)',t:'scale(1.06)',o:'50% 80%'},'50% 55%','#story'],
    ['st-spiced-tea','Winter Warmer','Spice in Every Sip','Spiced fruit tea with cinnamon, star anise and orange',{f:'scale(1.14)',t:'scale(1.03)',o:'50% 45%'},'50% 45%','#menu'],
    ['hx-herbal-garden','Garden Fresh','Calm, Brewed Fresh','Herbal tea with honey, lavender and fresh mint',{f:'scale(1.0) rotate(0.5deg)',t:'scale(1.1) rotate(0deg)',o:'60% 50%'},'58% 50%','#menu'],
    ['st-pouring-coffee','Hot & Fresh','Poured With Love','Coffee being poured into a white cup with beans',{f:'scale(1.08) translateX(2%)',t:'scale(1.14) translateX(-1%)',o:'45% 50%'},'45% 50%','#menu'],
    ['hx-sweets','Sweet Endings','Life Is Sweeter Here','Platter of colourful Indian sweets with candles',{f:'scale(1.03) translateY(-2%)',t:'scale(1.13) translateY(1%)',o:'50% 50%'},'50% 50%','#menu'],
    ['hx-temple-pond','Sacred Mornings','Where Every Feast Begins','Temple steps with lamps and marigolds beside a lotus pond at sunrise',{f:'scale(1.14) translateX(-2%)',t:'scale(1.04) translateX(1%)',o:'60% 50%'},'70% 50%','#story'],
    ['hx-spice-harvest','The Soul of Chettinad','Spice Is Our Story','Colourful whole spices, dried fruit and nuts on dark wood',{f:'scale(1.02) rotate(0.4deg)',t:'scale(1.12) rotate(0deg)',o:'50% 50%'},'50% 50%','#story'],
    ['hx-gulab-jamun','Sweet Endings','Dipped in Golden Syrup','Gulab jamun on a silver plate with syrup and rose petals',{f:'scale(1.1) translateY(2%)',t:'scale(1.02) translateY(-1%)',o:'55% 45%'},'55% 45%','#menu'],
    ['hx-herbal-pour','Slow & Soothing','Steeped in Calm','Dried flowers poured into a glass teapot of herbal tea',{f:'scale(1.05) translateX(-2%)',t:'scale(1.13) translateX(1%)',o:'60% 45%'},'65% 45%','#menu'],
    ['hx-kesar-milk','Saffron & Almond','Golden Warmth in a Clay Cup','Kesar badam milk in a clay cup with saffron and nuts',{f:'scale(1.16)',t:'scale(1.05)',o:'45% 55%'},'45% 55%','#menu'],
    ['hx-juice-splash','Freshly Pressed','Colour in Every Glass','Fresh fruit juices with a vivid splash',{f:'scale(1.03) translateY(-2%)',t:'scale(1.12) translateY(1%)',o:'50% 50%'},'50% 50%','#menu'],
    ['hx-hibiscus-tea','Bright & Refreshing','A Ruby Sip of Calm','Hibiscus and orange tea in a glass cup with mint',{f:'scale(1.12) translateX(2%)',t:'scale(1.03) translateX(-1%)',o:'45% 55%'},'45% 55%','#menu'],
    ['hx-doha-skyline','Now Serving Bin Omran, Doha','Tamil Nadu, Served in Doha','Doha skyline across the bay at sunset',{f:'scale(1.06) translateX(2%)',t:'scale(1.12) translateX(-1%)',o:'70% 50%'},'60% 50%','#contact']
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
