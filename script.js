(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var PHONE='918929263232',BED=3799,CUSH=600,page=document.body.dataset.page;
  var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var store={get:function(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  function wa(t){return 'https://wa.me/'+PHONE+'?text='+encodeURIComponent(t)}
  function inr(n){return '₹'+n.toLocaleString('en-IN')}

  var PHOTOS=[
    ['Rosebud Cream','rosebud-cream','Small cream florals with soft peach roses.'],
    ['Stone Paisley','stone-paisley','Calm grey-green paisley.'],
    ['Petal Ribbon','petal-ribbon','Cream stripes with tiny pink rose vines.'],
    ['Mint Rose Garden','mint-rose-garden','Mint ground with peach-pink roses.'],
    ['Olive Rose Cream','olive-rose-cream','Cream florals, shown with olive pillows.'],
    ['Pink Lace Bloom','pink-lace-bloom','Blush florals with a lace stripe.'],
    ['Sage Baroque','sage-baroque','Sage green with a pale baroque print.'],
    ['Taupe Bloom','taupe-bloom','Soft taupe flowers on white.'],
    ['Sage Herb Garden','sage-herb-garden','Fine sage leaves on cream.'],
    ['Midnight Paisley','midnight-paisley','Deep blue-grey paisley.'],
    ['Charcoal Magnolia','charcoal-magnolia','Big white blooms on charcoal.'],
    ['Olive Vine','olive-vine','Olive vines on warm cream.'],
    ['Misty Vine','misty-vine','Grey-blue vines on white.'],
    ['Peony Fresh','peony-fresh','Pink and burgundy peonies on white.'],
    ['Antique Rose Cream','olive-rose-cream-2','Dusty roses on warm cream, olive pillows.']
  ];
  var P=PHOTOS.map(function(x){return {n:x[0],k:x[1],tex:'images/tex/'+x[1]+'.jpg',img:'images/'+x[1]+'.jpg',d:x[2]}});
  var CU=[['Wildflower Embroidery','wildflower-embroidery','Taupe velvet with coral, teal and yellow embroidered flowers.'],['Silver Sparkle','silver-sparkle','Beaded silver-grey cushion cover that catches the light.'],['Mustard Velvet','mustard-velvet','Plain mustard velvet cushion cover.'],['Songbird Sage','songbird-sage','Sage green with an embroidered bird and florals.'],['Ivory Buti Fringe','ivory-buti-fringe','Ivory with silver-grey motifs and a cream fringe.'],['Candy Stripe','candy-stripe','Hot pink, orange and lime stripes with pom-poms.'],['Rust Velvet','rust-velvet','Plain burnt-orange velvet cushion cover.'],['Magenta Silk','magenta-silk','Plain magenta pink silk-look cushion cover.'],['Ivory Garden Print','ivory-garden-print','Ivory with blue and sage garden motifs.'],['Sand Velvet','sand-velvet','Plain sand-beige velvet cushion cover.'],['Aqua Velvet','aqua-velvet','Plain aqua velvet cushion cover.'],['Rose Garden Pom-Pom','rose-garden-pom-pom','White with embroidered red and yellow roses, pom-pom edge.'],['Gold Mirror Work','gold-mirror-work','Quilted mustard cover with small mirror work.'],['Watercolour Abstract','watercolour-abstract','Blue, grey and orange watercolour print.'],['Marigold Ikat','marigold-ikat','Yellow and white ikat print with kantha stitch.'],['Rust Pintuck','rust-pintuck','Red-orange pintucked cover with sequin lines.'],['Red Blossom','red-blossom','Beige with red flowers and dark leaves.'],['Navy Parrot Print','navy-parrot-print','Navy parrots and leaves on cream, with piping.'],['Ivory Mirror Work','ivory-mirror-work','Quilted ivory cover with small mirror work.'],['Folk Art Bullock Cart','folk-art-bullock-cart','Cream with a folk-art bullock cart and sun.'],['Pink Meadow Floral','pink-meadow-floral','White with pink and teal meadow flowers, magenta piping.'],['Red Elephant Pom-Pom','red-elephant-pom-pom','Cream with an applique red elephant, pom-pom edge.'],['Ferrari Black Weave','ferrari-black-weave','Licensed Ferrari design on black woven texture.'],['Blue Rose Cream','blue-rose-cream','Large blue-grey roses on cream.'],['Brown Bloom','brown-bloom','Big brown and cream blooms.'],['Gold Floral Ivory','gold-floral-ivory','Ivory with small gold-olive flowers and olive piping.'],['Teal Peony','teal-peony','Teal peonies on cream and brown.'],['Black Suede Cross','black-suede-cross','Black suede-look cover with cross stitching.']].map(function(x){return {n:x[0],k:x[1],tex:'images/tex/c-'+x[1]+'.jpg',img:'images/cushions/'+x[1]+'.jpg',d:x[2]}});
  var WALLS=[{n:'Mist',c1:'#e8f1e2',c2:'#fff'},{n:'Cotton',c1:'#f4f3ec',c2:'#fff'},{n:'Sage',c1:'#cfe0cb',c2:'#e8f1e2'},{n:'Pistachio',c1:'#e1ecc9',c2:'#f4f3ec'}];
  var S={cover:0,cush:page==='studio'?6:0,wall:0,n:3};

  // ---------- theme ----------
  function setTheme(t){document.documentElement.dataset.theme=t;store.set('jc-theme',t);var b=$('#mode');if(b){b.textContent=t==='dark'?'☀':'☾';b.setAttribute('aria-label',t==='dark'?'Switch to day mode':'Switch to night mode')}}

  // ---------- shared layout ----------
  var links=[['index.html','Home','home'],['products.html','Products','products'],['studio.html','Studio','studio'],['about.html','About','about'],['contact.html','Contact','contact']];
  var navLinks=links.map(function(l){return '<a href="'+l[0]+'"'+(l[2]===page?' class="cur" aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  var first=!sessionStorage.getItem('jc-seen');try{sessionStorage.setItem('jc-seen','1')}catch(e){}
  document.body.insertAdjacentHTML('afterbegin',
    '<div class="curtain'+(first?' first':'')+'" id="curtain" aria-hidden="true">'+(first?'<span>Jaagriti’s Concepts</span>':'')+'</div><div class="glow" id="glow" aria-hidden="true"></div><div class="thread" id="thread"></div>'+
    '<header class="nav" id="nav"><a class="brand" href="index.html">Jaagriti’s Concepts</a><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button><nav id="menu">'+navLinks+'<button class="mode" id="mode" type="button"></button><a class="btn btn-sm" href="https://wa.me/'+PHONE+'" target="_blank" rel="noopener">WhatsApp</a></nav></header>');
  document.body.insertAdjacentHTML('beforeend',
    '<footer><span>© 2026 Jaagriti’s Concepts, Delhi · +91 89292 63232</span><nav>'+navLinks.replace(/ class="cur" aria-current="page"/,'')+'</nav></footer>'+
    '<button class="fab" id="fab" type="button">♥ My picks (<span id="fcount">0</span>)</button>'+
    '<div class="lb" id="lb" hidden><button class="lb-x" id="lbx" aria-label="Close">×</button><figure><img id="lbi" alt=""><figcaption><b id="lbt"></b><span id="lbp"></span><a class="btn btn-sm" id="lba" href="#" target="_blank" rel="noopener">Ask on WhatsApp</a></figcaption></figure></div>'+
    '<aside class="drawer" id="drawer" aria-label="My picks"><button class="close" id="dclose" aria-label="Close">×</button><h3>My picks</h3><ul id="wlist"></ul><a class="btn" id="wsend" href="#" target="_blank" rel="noopener">Send on WhatsApp</a></aside>');
  setTheme(store.get('jc-theme',window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
  $('#mode').addEventListener('click',function(){setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')});
  var burger=$('#burger'),menu=$('#menu');
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});

  // page wipe between pages
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||reduce||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||a.origin!==location.origin)return;
    if(a.pathname===location.pathname&&a.hash)return;
    e.preventDefault();var c=$('#curtain');c.className='curtain go';c.innerHTML='';
    setTimeout(function(){location.href=a.href},460);
  });
  window.addEventListener('pageshow',function(e){if(e.persisted){var c=$('#curtain');c.className='curtain';c.style.display='none'}});

  // ---------- bed scene ----------
  function cu(x,y,r){return '<g class="lay cu"><rect class="pc" width="64" height="64" rx="14" transform="translate('+x+' '+y+') rotate('+r+' 32 32)" stroke="rgba(59,87,68,.3)" stroke-width="2"/></g>'}
  function buildScene(el){
    var defs=P.map(function(p){return '<pattern id="pf-'+p.k+'" patternUnits="userSpaceOnUse" x="134" y="262" width="372" height="94"><image href="'+p.tex+'" width="372" height="94" preserveAspectRatio="xMidYMid slice"/></pattern>'}).join('')+CU.map(function(p){return '<pattern id="pc-'+p.k+'" patternUnits="userSpaceOnUse" width="64" height="64"><image href="'+p.tex+'" width="64" height="64" preserveAspectRatio="xMidYMid slice"/></pattern>'}).join('');
    el.innerHTML='<svg viewBox="0 0 640 440" role="img" aria-label="A bed with a sheet, bed cover, pillows and cushions"><defs>'+defs+'</defs>'+
    '<rect id="wall" width="640" height="440" fill="#e8f1e2"/><path d="M60 250V120a75 75 0 0 1 150 0V250Z" fill="#f6faf2" stroke="#a8c3a5" stroke-width="6"/><circle id="sun" cx="135" cy="150" r="26" fill="#fff6c9"/><path d="M135 45V250M60 160H210" stroke="#a8c3a5" stroke-width="4"/>'+
    '<rect y="372" width="640" height="68" fill="#d3e4cf"/><rect x="150" y="110" width="340" height="190" rx="28" fill="#8fae93"/><rect x="170" y="130" width="300" height="150" rx="18" fill="#a3bfa6"/><rect x="130" y="290" width="380" height="70" rx="14" fill="#6d8f76"/><rect x="150" y="352" width="14" height="26" fill="#587a62"/><rect x="476" y="352" width="14" height="26" fill="#587a62"/><rect x="138" y="262" width="364" height="44" rx="16" fill="#f3f6ec"/>'+
    '<g class="lay" id="l-sheet"><rect x="138" y="244" width="364" height="74" rx="18" fill="#fff"/><path d="M146 264H494" stroke="#e1ebdc" stroke-width="3"/></g>'+
    '<g class="lay" id="l-cover"><rect class="pf" x="134" y="262" width="372" height="94" rx="20" stroke="rgba(59,87,68,.3)" stroke-width="2"/><rect x="134" y="262" width="372" height="28" rx="14" fill="#fff" opacity=".4"/></g>'+
    '<g class="lay" id="l-pil"><rect x="185" y="214" width="130" height="58" rx="28" fill="#fff" stroke="#dfe9da" stroke-width="3"/><rect x="325" y="214" width="130" height="58" rx="28" fill="#fff" stroke="#dfe9da" stroke-width="3"/></g>'+
    cu(205,284,-8)+cu(288,294,3)+cu(372,284,9)+
    '<rect x="530" y="312" width="70" height="60" rx="8" fill="#8fae93"/><g class="plant"><path d="M565 312C545 270 540 250 548 232M565 312C575 275 590 255 585 235M565 312V240" stroke="#7fa383" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="548" cy="228" rx="10" ry="18" fill="#a8c3a5"/><ellipse cx="586" cy="231" rx="10" ry="18" fill="#a8c3a5"/><ellipse cx="565" cy="234" rx="10" ry="20" fill="#c9ddb2"/></g></svg>';
  }
  var sceneEl=$('#scene');
  if(sceneEl)buildScene(sceneEl);

  // ---------- pickers + state ----------
  function swBg(p){return p.tex?'url('+p.tex+') center/cover':'linear-gradient(135deg,'+p.c1+' 50%,'+p.c2+' 50%)'}
  $$('[data-g]').forEach(function(box){
    var g=box.dataset.g,list=g==='wall'?WALLS:g==='cush'?CU:P;
    list.forEach(function(p,i){
      var b=document.createElement('button');b.type='button';b.className='sw';b.style.background=swBg(p);b.setAttribute('aria-label',p.n);b.title=p.n;
      b.addEventListener('click',function(){S[g]=i;if(page==='home'&&g==='cover')S.cush=i%CU.length;apply()});
      box.appendChild(b);
    });
  });
  function apply(){
    if(sceneEl){
      $$('.pf').forEach(function(r){r.setAttribute('fill','url(#pf-'+P[S.cover].k+')')});
      $$('.pc').forEach(function(r){r.setAttribute('fill','url(#pc-'+CU[S.cush].k+')')});
      $('#wall').setAttribute('fill',WALLS[S.wall].c1);
      if(page==='studio')$$('.cu').forEach(function(c,i){c.classList.toggle('off',i>=S.n)});
    }
    $$('[data-g]').forEach(function(box){var g=box.dataset.g;$$('.sw',box).forEach(function(b,i){b.classList.toggle('on',i===S[g])})});
    ['cover','cush','wall'].forEach(function(g){var el=$('#nm-'+g);if(el)el.textContent=(g==='wall'?WALLS:g==='cush'?CU:P)[S[g]].n});
    if(page==='studio'){
      $('#qty').textContent=S.n;
      var txt=P[S.cover].n+' bed cover'+(S.n?' with '+S.n+' '+CU[S.cush].n+' cushion cover'+(S.n>1?'s':''):'');
      $('#sum').textContent=txt+'. Bed cover up to '+inr(BED)+(S.n?', cushions '+inr(S.n*CUSH):'')+'.';
      $('#order').href=wa('Hi, I designed this in your studio: '+txt+', on a '+WALLS[S.wall].n.toLowerCase()+' wall. Please share sizes and the final price.');
    }
  }
  if(page==='studio'){
    $('#minus').addEventListener('click',function(){S.n=Math.max(0,S.n-1);apply()});
    $('#plus').addEventListener('click',function(){S.n=Math.min(3,S.n+1);apply()});
    $('#dl').addEventListener('click',function(){
      var svg=$('#scene svg').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width',1280);svg.setAttribute('height',880);
      var imgsEl=$$('image',svg);
      Promise.all(imgsEl.map(function(im){
        return fetch(im.getAttribute('href')).then(function(r){return r.blob()}).then(function(b){return new Promise(function(res){var fr=new FileReader();fr.onload=function(){im.setAttribute('href',fr.result);res()};fr.readAsDataURL(b)})}).catch(function(){});
      })).then(function(){
        var img=new Image();
        img.onload=function(){var cv=document.createElement('canvas');cv.width=1280;cv.height=880;cv.getContext('2d').drawImage(img,0,0);
          cv.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-jaagritis-design.png';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000)})};
        img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
      });
    });
  }

  // ---------- products ----------
  var wish=store.get('jc-wish',[]);
  var items=[];
  P.forEach(function(p,i){items.push({id:p.n+' Bed Cover',t:'bed',img:p.img,price:BED,label:'Up to '+inr(BED),d:p.d,o:i})});
  CU.forEach(function(p,i){items.push({id:p.n+' Cushion Cover',t:'cushion',img:p.img,price:CUSH,label:inr(CUSH),d:p.d,o:100+i})});
  var shown=12;
  var grid=$('#grid');
  function render(){
    var lim=grid.dataset.limit?+grid.dataset.limit:shown,f=($('.chip.on')||{dataset:{f:'all'}}).dataset.f,q=($('#search')||{value:''}).value.toLowerCase().trim(),so=($('#sort')||{value:'f'}).value;
    var list=items.filter(function(x){return (f==='all'||x.t===f)&&x.id.toLowerCase().indexOf(q)>-1});
    list.sort(function(a,b){return so==='lo'?a.price-b.price||a.o-b.o:so==='hi'?b.price-a.price||a.o-b.o:a.o-b.o});
    var total=list.length;list=list.slice(0,lim);var mb=$('#more');if(mb){mb.hidden=total<=lim;mb.textContent='Show more ('+(total-lim)+' left)'}
    grid.innerHTML=list.map(function(x){
      var on=wish.indexOf(x.id)>-1;
      var art=x.img?'<div class="art ph" role="button" tabindex="0" aria-label="View '+x.id+' larger"><img src="'+x.img+'" alt="'+x.id+'" width="800" height="800" loading="lazy">'+(x.img2?'<img class="alt2" src="'+x.img2+'" alt="" width="800" height="800" loading="lazy">':'')+'</div>':'<div class="art cush" role="img" aria-label="'+x.id+' print" style="background:url('+x.tex+') center/cover"></div>';
      return '<article class="card rv in" data-id="'+x.id+'"><button class="heart'+(on?' on':'')+'" aria-label="Save '+x.id+'" aria-pressed="'+on+'">'+(on?'♥':'♡')+'</button>'+art+'<h3>'+x.id+'</h3><p>'+x.d+'</p><div class="row"><b>'+x.label+'</b><a href="'+wa('Hi, I am interested in the '+x.id+'. Please share sizes and colours.')+'" target="_blank" rel="noopener">Ask</a></div></article>';
    }).join('');
    var e=$('#empty');if(e)e.hidden=list.length>0;
    if(window.matchMedia('(hover:hover)').matches&&!reduce)$$('.card',grid).forEach(function(c){
      c.addEventListener('mousemove',function(ev){var r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;c.style.transition='box-shadow .35s';c.style.transform='perspective(800px) rotateY('+x*10+'deg) rotateX('+(-y*10)+'deg) translateY(-6px)'});
      c.addEventListener('mouseleave',function(){c.style.transition='box-shadow .35s,transform .5s';c.style.transform=''});
    });
  }
  if(grid){
    render();
    grid.addEventListener('click',function(e){
      var h=e.target.closest('.heart');if(!h)return;
      var id=h.closest('.card').dataset.id,i=wish.indexOf(id);
      if(i>-1)wish.splice(i,1);else wish.push(id);
      store.set('jc-wish',wish);h.classList.toggle('on',i<0);h.textContent=i<0?'♥':'♡';h.setAttribute('aria-pressed',i<0);drawer();
    });
    $$('.chip').forEach(function(c){c.addEventListener('click',function(){$$('.chip').forEach(function(x){x.classList.remove('on')});c.classList.add('on');shown=12;render()})});
    if($('#search'))$('#search').addEventListener('input',function(){shown=12;render()});
    if($('#sort'))$('#sort').addEventListener('change',function(){shown=12;render()});
    if($('#more'))$('#more').addEventListener('click',function(){shown+=12;render()});
  }


  // ---------- lightbox ----------
  var lb=$('#lb');
  function openLb(id){
    var x=items.filter(function(i){return i.id===id})[0];if(!x||!x.img)return;
    $('#lbi').src=x.img.replace('.jpg','.jpg');$('#lbi').alt=x.id;$('#lbt').textContent=x.id;$('#lbp').textContent=x.label+'. '+x.d;
    $('#lba').href=wa('Hi, I am interested in the '+x.id+'. Please share sizes and colours.');lb.hidden=false;$('#lbx').focus();
  }
  function closeLb(){lb.hidden=true}
  $('#lbx').addEventListener('click',closeLb);
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});
  if(grid){
    grid.addEventListener('click',function(e){var a=e.target.closest('.art.ph');if(a)openLb(a.closest('.card').dataset.id)});
    grid.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('ph')){e.preventDefault();openLb(e.target.closest('.card').dataset.id)}});
  }

  // ---------- my picks drawer ----------
  var dr=$('#drawer');
  function drawer(){
    $('#fcount').textContent=wish.length;
    $('#wlist').innerHTML=wish.length?wish.map(function(w,i){return '<li><span>'+w+'</span><button data-i="'+i+'" aria-label="Remove '+w+'">×</button></li>'}).join(''):'<li>Nothing saved yet. Tap the heart on a design.</li>';
    $('#wsend').style.display=wish.length?'':'none';
    $('#wsend').href=wa('Hi, I would like to enquire about: '+wish.join(', ')+'. Please share sizes and the final price.');
  }
  $('#fab').addEventListener('click',function(){dr.classList.add('open')});
  $('#dclose').addEventListener('click',function(){dr.classList.remove('open')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')dr.classList.remove('open')});
  $('#wlist').addEventListener('click',function(e){
    var b=e.target.closest('button[data-i]');if(!b)return;
    wish.splice(+b.dataset.i,1);store.set('jc-wish',wish);drawer();if(grid)render();
  });
  drawer();

  // ---------- contact form ----------
  var form=$('#form');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#fname').value.trim(),m=$('#fmsg').value.trim(),err=$('#err');
    if(!n){err.textContent='Please enter your name so we know who to reply to.';$('#fname').focus();return}
    err.textContent='';
    window.open(wa('Hi, I am '+n+'. I am looking for: '+$('#fitem').value+'.'+(m?' '+m:'')),'_blank');
  });

  // ---------- home: marquee + scroll story ----------
  var strip=$('#strip');
  if(strip){var words=['Bed covers','Cushion covers','Sage','Mint','Pistachio','Cotton white'];strip.innerHTML=words.concat(words,words,words).map(function(w){return '<span>'+w+'</span>'}).join('')}
  var rowA=$('#lookA'),rowB=$('#lookB');
  if(rowA){
    function fill(el,list){el.innerHTML=list.concat(list).map(function(n){return '<img src="'+n+'" alt="" width="700" height="700" loading="lazy">'}).join('')}
    fill(rowA,P.map(function(p){return p.img}));fill(rowB,CU.map(function(p){return p.img}).reverse());
  }
  var hero=$('#home'),steps=$$('.step');
  function seg(p,s,d){return Math.min(1,Math.max(0,(p-s)/d))}
  function ease(t){return 1-Math.pow(1-t,3)}
  function story(p){
    var sheet=$('#l-sheet'),cover=$('#l-cover'),pil=$('#l-pil'),t;
    t=ease(seg(p,.1,.14));sheet.style.opacity=t;sheet.style.transform='translateY('+(-70*(1-t))+'px)';
    t=ease(seg(p,.3,.2));cover.style.opacity=Math.min(1,t*2.5);cover.style.transform='translateY('+(-190*(1-t))+'px)';
    t=ease(seg(p,.58,.1));pil.style.opacity=t;pil.style.transform='scale('+(.7+.3*t)+') translateY('+(-30*(1-t))+'px)';
    $$('.cu').forEach(function(c,i){var u=ease(seg(p,.66+i*.07,.1));c.style.opacity=u;c.style.transform='translateY('+(-60*(1-u))+'px) scale('+(.6+.4*u)+')'});
    $('#sun').setAttribute('cy',150-p*40);
    var s=p<.1?0:p<.28?1:p<.58?2:3;
    steps.forEach(function(el,i){el.classList.toggle('on',i===s)});
  }

  // ---------- scroll: thread, nav, reveal ----------
  var th=$('#thread'),nav=$('#nav'),tick=false;
  function onScroll(){
    var h=document.documentElement;
    th.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%';
    nav.classList.toggle('s',h.scrollTop>10);
    if(hero&&!reduce){var r=hero.getBoundingClientRect();story(Math.min(1,Math.max(0,-r.top/(hero.offsetHeight-window.innerHeight))))}
    if(rowA&&!reduce){var lr=rowA.parentNode.getBoundingClientRect(),pr=(window.innerHeight-lr.top)/(window.innerHeight+lr.height);rowA.style.transform='translateX('+(-pr*420)+'px)';rowB.style.transform='translateX('+(-420+pr*420)+'px)'}
    tick=false;
  }
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
  var rv=$$('.rv:not(.in)');
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
    rv.forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
  } else rv.forEach(function(el){el.classList.add('in')});
  if(window.matchMedia('(hover:hover)').matches&&!reduce){var g=$('#glow');window.addEventListener('mousemove',function(e){g.style.opacity=1;g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'})}

  apply();
  if(hero&&reduce)story(1);
  onScroll();
})();
