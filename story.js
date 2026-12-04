/* Our Story slideshow + original ambient South Indian-style music (Web Audio, no files) */
(function(){
  var slides=[
    ["st-chai-rain.jpg","Brewed With Soul","Chai That Feels Like Home","شاي يشعرك بدفء البيت"],
    ["hx-temple-bells.jpg","Rooted in Tradition","Every Meal Is a Ritual","كل وجبة طقسٌ أصيل"],
    ["menu-chicken-biryani.jpg","Chef’s Special","Chicken Biryani Special","برياني الدجاج المميز"],
    ["st-spice-book.jpg","The Soul of Chettinad","Ancient Spice Wisdom","حكمة التوابل منذ القِدم"],
    ["hx-river-festival.jpg","Festivals of Light","Every Celebration Deserves a Feast","كل احتفال يستحق وليمة"],
    ["hx-temple-beach.jpg","Made for Family","Every Table Is a Homecoming","كل مائدة عودةٌ إلى البيت"],
    ["st-neer-mor.jpg","Cool & Refreshing","Beat the Doha Heat","انتعش في حرّ الدوحة"],
    ["st-kulfi.jpg","Royal Desserts","A Sweet Royal Ending","ختامٌ ملكيٌّ حلو"],
    ["hx-gopuram-night.jpg","Heritage on a Plate","Timeless Taste, Lit by Tradition","مذاق خالد يضيئه التراث"],
    ["hx-taj.jpg","A Royal Indian Welcome","Dine Like Royalty","تناول طعامك كالملوك"],
    ["st-coffee-beans.jpg","Roasted With Care","Every Cup Starts Here","كل فنجان يبدأ من هنا"],
    ["hx-sadhya-boat.jpg","A Celebration Feast","Sail Into a Sea of Flavour","أبحر في بحر من النكهات"],
    ["st-malai-lassi.jpg","Thick & Chilled","Pure Malai Bliss","متعة الملاي الخالصة"],
    ["st-natural.jpg","Pure & Natural","Nature's Finest, on Your Plate","أجود ما في الطبيعة على طبقك"],
    ["st-tea-trio.jpg","Herbal Tea Collection","Calm in Every Cup","هدوء في كل كوب"],
    ["menu-chicken-rolls.jpg","Tea-Time Treat","Crispy Chicken Rolls","لفائف الدجاج المقرمشة"],
    ["hx-coffee-grinder.jpg","Freshly Ground","Coffee, the Chettinad Way","القهوة على طريقة شيتيناد"],
    ["hx-festival-lamps.jpg","Festive Every Day","Celebrate Every Bite","احتفل بكل لقمة"],
    ["st-spiced-tea.jpg","Winter Warmer","Spice in Every Sip","توابل في كل رشفة"],
    ["hx-herbal-garden.jpg","Garden Fresh","Calm, Brewed Fresh","هدوءٌ يُحضَّر طازجًا"],
    ["st-pouring-coffee.jpg","Hot & Fresh","Poured With Love","يُسكب بحب"],
    ["hx-sweets.jpg","Sweet Endings","Life Is Sweeter Here","الحياة أحلى هنا"],
    ["hx-temple-pond.jpg","Sacred Mornings","Where Every Feast Begins","حيث تبدأ كل وليمة"],
    ["hx-spice-harvest.jpg","The Soul of Chettinad","Spice Is Our Story","التوابل هي حكايتنا"],
    ["hx-herbal-pour.jpg","Slow & Soothing","Steeped in Calm","منقوع بالهدوء"],
    ["hx-kesar-milk.jpg","Saffron & Almond","Golden Warmth in a Clay Cup","دفء ذهبي في كوب من الفخار"],
    ["hx-juice-splash.jpg","Freshly Pressed","Colour in Every Glass","ألوان في كل كأس"],
    ["hx-hibiscus-tea.jpg","Bright & Refreshing","A Ruby Sip of Calm","رشفة ياقوتية من الهدوء"]
  ];
  var fx=['fx-zoomin','fx-left','fx-zoomout','fx-right','fx-rise'];
  var grid=document.querySelector('#story .intro-grid');
  if(!grid)return;
  var show=document.createElement('div');show.className='story-show';show.setAttribute('aria-label','Our dishes slideshow');
  var track=document.createElement('div');track.className='story-track';show.appendChild(track);
  slides.forEach(function(s,i){var d=document.createElement('div');d.className='story-slide '+fx[i%fx.length];
    d.innerHTML='<img class="bg" src="assets/'+s[0]+'" loading="'+(i<2?'eager':'lazy')+'" alt="" aria-hidden="true"><img class="fg" src="assets/'+s[0]+'" loading="'+(i<2?'eager':'lazy')+'" alt="'+s[2]+'">';track.appendChild(d);});
  show.insertAdjacentHTML('beforeend','<div class="story-shade"></div><div class="story-cap"><small></small><b></b><p class="story-msg" lang="ar" dir="rtl"></p></div><div class="story-count"><span>01</span> / '+String(slides.length).padStart(2,'0')+'</div><div class="story-dots"></div><div class="story-bar"><i></i></div>');
  grid.parentNode.appendChild(show);
  var els=track.children,cap=show.querySelector('.story-cap'),capT=show.querySelector('.story-cap b'),capS=show.querySelector('.story-cap small'),capM=show.querySelector('.story-msg'),num=show.querySelector('.story-count span'),bar=show.querySelector('.story-bar i'),dots=show.querySelector('.story-dots');
  slides.forEach(function(s,i){var b=document.createElement('button');b.setAttribute('aria-label','Show '+s[2]);b.onclick=function(){go(i,true)};dots.appendChild(b);});
  var cur=-1,timer;
  function go(n,user){n=(n+slides.length)%slides.length;
    var fg=els[n].querySelector('.fg');
    if(fg&&!(fg.complete&&fg.naturalWidth)){clearTimeout(timer);var tries=(go.t=(go.t||0)+1);
      if(tries<20){fg.addEventListener('load',function(){go.t=0;go(n,user)},{once:true});timer=setTimeout(function(){go(n,user)},1500);return;}
      go.t=0;if(!user){return go(n+1)}}
    go.t=0;
    [].forEach.call(els,function(e){e.classList.remove('was','gone')});if(cur>=0&&cur!==n){var o=els[cur];o.classList.remove('on');o.classList.add('was');setTimeout(function(){o.classList.add('gone')},1050);}
    var prev=cur;cur=n;els[n].classList.remove('was');void els[n].offsetWidth;els[n].classList.add('on');
    cap.classList.add('swap');setTimeout(function(){capS.textContent=slides[n][1];capT.textContent=slides[n][2];capM.textContent=slides[n][3]||'';cap.classList.remove('swap')},350);
    num.textContent=String(n+1).padStart(2,'0');
    [].forEach.call(dots.children,function(d,i){d.setAttribute('aria-current',i===n)});
    bar.classList.remove('run');void bar.offsetWidth;bar.classList.add('run');
    clearTimeout(timer);timer=setTimeout(function(){go(cur+1)},6000);}
  go(0);
  // parallax
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,ticking=false;
  function para(){ticking=false;var r=show.getBoundingClientRect(),vh=innerHeight;
    if(r.bottom<0||r.top>vh)return;var p=(r.top+r.height/2-vh/2)/vh;[].forEach.call(track.querySelectorAll('.bg'),function(b){b.style.transform='translateY('+(p*-30)+'px)'});}
  if(!reduce){addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(para)}},{passive:true});para();}
  // swipe on mobile
  var sx=null;show.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  show.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1),true);sx=null});

  // ---- Music: original calm piece in Raga Mohanam style (C D E G A), tanpura-like drone + bansuri-like flute ----
  var btn=document.createElement('button');btn.className='music-toggle';btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label','Play background music');
  btn.innerHTML='<span class="eq"><i></i><i></i><i></i></span><span class="mt">MUSIC ON</span>';document.body.appendChild(btn);
  var ctx,master,playing=false,loop,droneNodes=[];
  function reverb(){var len=ctx.sampleRate*3.2,b=ctx.createBuffer(2,len,ctx.sampleRate);
    for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);}
    var cv=ctx.createConvolver();cv.buffer=b;return cv;}
  var SA=146.83; // D3
  function setup(){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=0;
    var rv=reverb(),wet=ctx.createGain();wet.gain.value=.55;master.connect(ctx.destination);rv.connect(wet);wet.connect(ctx.destination);
    ctx._rv=rv;}
  function drone(){[SA*1.5/2,SA,SA,SA/2].forEach(function(f,i){var o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();
      o.type='sawtooth';o.frequency.value=f;o.detune.value=(i-1.5)*3;lp.type='lowpass';lp.frequency.value=900;lp.Q.value=6;
      var lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.08+i*.05;lg.gain.value=500;lfo.connect(lg);lg.connect(lp.frequency);
      g.gain.value=.022;o.connect(lp);lp.connect(g);g.connect(master);g.connect(ctx._rv);o.start();lfo.start();droneNodes.push(o,lfo);});}
  var scale=[0,2,4,7,9,12,14,16,19,21]; // Mohanam
  function flute(semi,t,dur){var f=SA*2*Math.pow(2,semi/12),o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),v=ctx.createOscillator(),vg=ctx.createGain();
    o.type='sine';o.frequency.setValueAtTime(f*0.985,t);o.frequency.exponentialRampToValueAtTime(f,t+.12); // gentle meend
    o2.type='triangle';o2.frequency.value=f*2;var g2=ctx.createGain();g2.gain.value=.12;
    v.frequency.value=5.2;vg.gain.value=f*.006;v.connect(vg);vg.connect(o.frequency);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.18);g.gain.setValueAtTime(.08,t+dur*.6);g.gain.linearRampToValueAtTime(0,t+dur);
    o.connect(g);o2.connect(g2);g2.connect(g);g.connect(master);g.connect(ctx._rv);
    [o,o2,v].forEach(function(n){n.start(t);n.stop(t+dur+.05)});}
  var idx=4;
  function phrase(){var t=ctx.currentTime+.1,n=3+Math.floor(Math.random()*4);
    for(var k=0;k<n;k++){idx=Math.max(0,Math.min(scale.length-1,idx+[-2,-1,-1,1,1,2][Math.floor(Math.random()*6)]));
      var d=[.6,.9,1.2,1.8][Math.floor(Math.random()*4)];flute(scale[idx],t,d);t+=d*.95;}
    if(Math.random()<.5){idx=Math.random()<.5?0:5;flute(scale[idx],t,2.6);t+=2.6;}
    loop=setTimeout(phrase,(t-ctx.currentTime+1.2+Math.random()*1.5)*1000);}
  function start(){if(!ctx)setup();ctx.resume();if(!droneNodes.length)drone();
    master.gain.cancelScheduledValues(ctx.currentTime);master.gain.linearRampToValueAtTime(.9,ctx.currentTime+2.5);phrase();playing=true;}
  function stop(){clearTimeout(loop);master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(master.gain.value,ctx.currentTime);
    master.gain.linearRampToValueAtTime(0,ctx.currentTime+1);playing=false;}
  btn.onclick=function(){playing?stop():start();btn.setAttribute('aria-pressed',playing);btn.querySelector('.mt').textContent=playing?'MUSIC OFF':'MUSIC ON';
    btn.setAttribute('aria-label',playing?'Pause background music':'Play background music');};
  document.addEventListener('visibilitychange',function(){if(document.hidden&&playing&&ctx)ctx.suspend();else if(!document.hidden&&playing&&ctx)ctx.resume();});

  // ---- No-crop hero: blurred copy behind the full photo ----
  var hero=document.getElementById('heroImage');
  if(hero){var hb=document.createElement('div');hb.className='hero-blur';hero.parentNode.insertBefore(hb,hero);
    var sync=function(){hb.style.backgroundImage=hero.style.backgroundImage};sync();
    new MutationObserver(sync).observe(hero,{attributes:true,attributeFilter:['style']});}
  // ---- No-crop gallery: blurred fill behind each photo ----
  function galFill(){[].forEach.call(document.querySelectorAll('.gallery-photo'),function(ph){var im=ph.querySelector('img');if(im&&!ph.dataset.bg){ph.dataset.bg=1;ph.style.setProperty('--bgimg','url("'+im.getAttribute('src')+'")');}});}
  galFill();var gg=document.getElementById('gallery')||document.body;new MutationObserver(galFill).observe(gg,{childList:true,subtree:true});

  // ---- Scrolling bar: all food names, brand + phone after every 5 dishes ----
  function buildTicker(){var mq=document.querySelector('.marquee>div'),cfg=window.SITE_CONFIG;if(!mq||!cfg||!cfg.menu)return;
    var L=(document.documentElement.lang||'en').slice(0,2);if(!/^(en|ar|ta)$/.test(L))L='en';
    var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    var tel=(cfg.phone||'+974 4472 8993'),telHref='tel:'+tel.replace(/[^+\d]/g,'');
    var brand='<span class="mq-brand">'+esc(cfg.name||'Chettinad Tamilnadu Restaurant')+' / <a href="'+telHref+'">'+esc(tel)+'</a></span><i>✳</i>';
    var h='';cfg.menu.forEach(function(d,i){h+='<span class="mq-food">'+esc((d.name[L]||d.name.en)).toUpperCase()+'</span><i>✳</i>';if((i+1)%5===0)h+=brand;});
    if(cfg.menu.length%5)h+=brand;
    mq.innerHTML=h+h; // doubled for a seamless loop
    var w=mq.scrollWidth/2;mq.style.animationDuration=(w>0?Math.max(40,w/70):300)+'s';}
  buildTicker();
  new MutationObserver(buildTicker).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
