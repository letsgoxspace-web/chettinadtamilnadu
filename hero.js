/* Full-screen hero: 13 unique photos, each with its own headline, crossfade */
(function(){
  var S=[
    ['hero-06-mutton-biryani.jpg','A taste of Tamil Nadu','Royal Mutton Biryani','Slow-cooked with whole spices, served with cool raita.'],
    ['menu-chicken-biryani.jpg','Chef’s special','Chicken Biryani Special','Fragrant rice, tender chicken, egg, salna and raita.'],
    ['menu-fish-fry.jpg','From the coast','Spicy Chettinad Fish Fry','Whole fish marinated in red masala, fried golden.'],
    ['menu-masala-dosa.jpg','Breakfast classic','Golden Ghee Roast Dosa','Paper-crisp dosa with sambar and three chutneys.'],
    ['menu-vada.jpg','Morning favourite','Crispy Medu Vada','Hot lentil vadas with sambar and fresh chutneys.'],
    ['menu-samosa.jpg','Evening snack','Hot Golden Samosa','Crisp pastry, spiced filling, mint and tomato chutney.'],
    ['menu-chicken-rolls.jpg','Tea-time treat','Crispy Chicken Rolls','Golden rolls packed with spiced chicken.'],
    ['hero-08-spice-selection.jpg','The secret of Chettinad','Hand-Picked Spices','Freshly roasted and ground in our kitchen every day.'],
    ['menu-filter-coffee.jpg','Freshly brewed','Strong Filter Coffee','Rich South Indian coffee to start your day.'],
    ['hero-03-coffee-beans.jpg','Roasted with care','Premium Coffee Beans','Dark and medium roasts for the perfect cup.'],
    ['menu-herbal-tea.jpg','Warm & soothing','Spiced Herbal Tea','Cinnamon, star anise and cardamom in every sip.'],
    ['hero-02-herbal-tea.jpg','Garden fresh','Herbal Garden Tea','Calming herbs, honey and lemon.'],
    ['menu-fresh-juice.jpg','Cool & refreshing','Fresh Fruit Juices','Squeezed fresh for you, every day.'],
    ['hero-01-spiced-tea.jpg','Winter warmer','Spiced Fruit Tea','Cinnamon, clove and orange, served hot.'],
    ['hero-05-pouring-coffee.jpg','Hot & fresh','Freshly Poured Coffee','Brewed strong and served steaming hot.']
  ];
  var box=document.getElementById('h2Slides');if(!box)return;
  var title=document.getElementById('h2Title'),sub=document.getElementById('h2Sub'),scr=document.getElementById('h2Script'),
      num=document.getElementById('h2Num'),dots=document.getElementById('h2Dots'),bar=document.getElementById('h2Bar'),copy=document.querySelector('.h2-copy');
  document.getElementById('h2Total').textContent=String(S.length).padStart(2,'0');
  S.forEach(function(s,i){var d=document.createElement('div');d.className='h2-slide';
    d.innerHTML='<img class="h2-bg" src="assets/'+s[0]+'" alt="" aria-hidden="true"'+(i>1?' loading="lazy"':'')+'><img class="h2-img" src="assets/'+s[0]+'" alt="'+s[2]+'"'+(i>1?' loading="lazy"':'')+'>';
    box.appendChild(d);
    var b=document.createElement('button');b.setAttribute('aria-label','Show '+s[2]);b.onclick=function(){go(i)};dots.appendChild(b);});
  // warm the cache for all photos so every slide is ready
  setTimeout(function(){S.forEach(function(s){var im=new Image();im.src='assets/'+s[0];});},1500);
  var els=box.children,cur=-1,t,DUR=6500;
  function go(n){n=(n+S.length)%S.length;if(n===cur)return;
    var prev=cur;cur=n;
    if(prev>=0){els[prev].classList.remove('on');els[prev].classList.add('off');var p=els[prev];setTimeout(function(){p.classList.remove('off')},1300);}
    els[n].classList.add('on');
    copy.classList.remove('show');
    setTimeout(function(){scr.textContent=S[n][1];title.textContent=S[n][2];sub.textContent=S[n][3];copy.classList.add('show');},prev<0?0:450);
    num.textContent=String(n+1).padStart(2,'0');
    [].forEach.call(dots.children,function(d,i){d.setAttribute('aria-current',i===n)});
    bar.classList.remove('run');void bar.offsetWidth;bar.classList.add('run');
    clearTimeout(t);t=setTimeout(function(){go(cur+1)},DUR);}
  document.getElementById('h2Prev').onclick=function(){go(cur-1)};
  document.getElementById('h2Next').onclick=function(){go(cur+1)};
  var sx=null,hero=box.parentNode;
  hero.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  hero.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));sx=null});
  document.addEventListener('keydown',function(e){if(e.target.closest&&e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
  go(0);
})();
