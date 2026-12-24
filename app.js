/* Portfolio 2027. No libraries. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var MAIL='abdel.elborai@gmail.com', WA='201146313118';

/* Measurement. Paste a GA4 ID (G-XXXXXXX) here to switch it on. Empty means nothing is sent anywhere. */
var GA4='';
window.dataLayer=window.dataLayer||[];
if(GA4){var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+GA4;document.head.appendChild(g);
  window.gtag=function(){window.dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA4)}
function track(name,p){if(GA4&&window.gtag)gtag('event',name,p||{})}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
  if(/\.pdf($|\?)/.test(h))track('cv_download');else if(/^mailto:/.test(h))track('contact_email');else if(/wa\.me/.test(h))track('contact_whatsapp');else if(/linkedin\.com\/in/.test(h))track('contact_linkedin')});

/* before / after sliders */
$$('[data-ba]').forEach(function(el){var r=$('input',el),set=function(){el.style.setProperty('--pos',r.value+'%')};r.addEventListener('input',set);set()});

/* dialogs: shared open / close, focus and scroll handling */
var openDlg=null,lastFocus=null;
function dlgOpen(d,f){openDlg=d;lastFocus=document.activeElement;d.classList.add('open');document.documentElement.classList.add('locked');f&&f.focus()}
function dlgClose(){if(!openDlg)return;var d=openDlg;openDlg=null;d.classList.remove('open');document.documentElement.classList.remove('locked');if(d._onclose)d._onclose();if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
document.addEventListener('keydown',function(e){if(!openDlg)return;
  if(e.key==='Escape'){dlgClose();return}
  if(e.key==='Tab'){var f=$$('button,a[href],iframe',openDlg).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* image viewer */
(function(){var lb=$('#lb');if(!lb)return;
  var figs=$$('.gal figure:not(.vid) img,.variants figure img,.proof img,.cm-fig:not(.vid) img,.hscroll img,.lp-shot img,.ps-img img,.rf-gal img,.rf-strip img,.rf-views img,.rf-feats img');
  if(!figs.length)return;
  var im=$('img',lb),cap=$('.lbcap',lb),i=0;
  function show(n){i=(n+figs.length)%figs.length;im.src=figs[i].currentSrc||figs[i].src;im.alt=figs[i].alt;cap.textContent=figs[i].alt+'  ('+(i+1)+' of '+figs.length+')'}
  function open(n){show(n);dlgOpen(lb,$('.x',lb))}
  figs.forEach(function(f,n){var p=f.parentNode;
    if(p.tagName==='A'){p.setAttribute('aria-label','Enlarge: '+f.alt);p.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();open(n)});return}
    var b=document.createElement('button');b.type='button';b.className='zoom';b.setAttribute('aria-label','Enlarge: '+f.alt);b.addEventListener('click',function(){open(n)});p.classList.add('has-zoom');p.appendChild(b)});
  $('.x',lb).addEventListener('click',dlgClose);$('.pv',lb).addEventListener('click',function(){show(i-1)});$('.nx',lb).addEventListener('click',function(){show(i+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)dlgClose()});
  document.addEventListener('keydown',function(e){if(openDlg!==lb)return;if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>50)show(i+(d<0?1:-1))},{passive:true});
})();

/* videos play on the page instead of sending people to Drive */
(function(){var v=$$('a[data-video]');if(!v.length)return;
  var d=document.createElement('div');d.className='vm';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Video player');
  d.innerHTML='<div class="vm-box"><div class="vm-bar"><b></b><button type="button" class="vm-x" aria-label="Close video">&times;</button></div><div class="vm-frame"></div><a class="vm-alt" href="'+v[0].href+'" target="_blank" rel="noopener">Not loading? Open it in Google Drive</a></div>';
  document.body.appendChild(d);var fr=$('.vm-frame',d);d._onclose=function(){fr.innerHTML=''};
  v.forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
    $('.vm-bar b',d).textContent=a.dataset.title||'Video';$('.vm-alt',d).href=a.href;
    fr.innerHTML='<iframe src="https://drive.google.com/file/d/'+a.dataset.video+'/preview" title="'+(a.dataset.title||'Video')+'" allow="autoplay; fullscreen" allowfullscreen></iframe>';
    dlgOpen(d,$('.vm-x',d));track('video_play',{title:a.dataset.title||''})})});
  $('.vm-x',d).addEventListener('click',dlgClose);d.addEventListener('click',function(e){if(e.target===d)dlgClose()});
})();

/* copy buttons */
function copyText(b,text,label){var t=b.textContent;function done(ok){b.textContent=ok?(label||'Copied'):'Select and copy';setTimeout(function(){b.textContent=t},1700)}
  function old(){var ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}ta.remove();done(ok)}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text).then(function(){done(true)},old);else old()}
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){copyText(b,b.dataset.copy);track('contact_copy')})});

/* menu */
var nav=$('.nav'),mb=$('.menu-btn');
if(mb){var setMenu=function(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.classList.toggle('locked',o)};
  mb.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  $$('ul a',nav).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);mb.focus()}});
  window.matchMedia('(min-width:1241px)').addEventListener('change',function(m){if(m.matches)setMenu(false)})}

/* progress, back to top, phone contact bar */
var bar=$('.progress'),topb=$('.totop'),contact=$('#contact');
var m=document.createElement('div');m.className='mbar';m.setAttribute('role','navigation');m.setAttribute('aria-label','Quick contact');
m.innerHTML='<a href="mailto:'+MAIL+'">Email me</a><a href="https://wa.me/'+WA+'" target="_blank" rel="noopener">WhatsApp</a><a href="/Abdelrahman_ElBorai_CV_2026.pdf">CV</a>';
document.body.appendChild(m);document.body.classList.add('has-mbar');
var tick=false;
function onScroll(){tick=false;var h=document.documentElement,y=h.scrollTop;
  bar&&bar.style.setProperty('--p',(y/(h.scrollHeight-h.clientHeight||1)).toFixed(4));topb&&topb.classList.toggle('show',y>900);
  var inC=false;if(contact){var r=contact.getBoundingClientRect();inC=r.top<innerHeight*.85&&r.bottom>0}
  m.classList.toggle('on',y>700&&!inC&&!nav.classList.contains('open'))}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
topb&&topb.addEventListener('click',function(){scrollTo({top:0,behavior:RM?'auto':'smooth'})});

/* on this page */
(function(){var s=$('.onpage');if(!s)return;var row=$('.wrap',s),L=$$('a',s),T=L.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}),cur=-2,t2=false;
  function spy(){t2=false;var k=-1;T.forEach(function(t,i){if(t&&t.getBoundingClientRect().top<=innerHeight*.38)k=i});if(k===cur)return;cur=k;
    L.forEach(function(x,i){x.classList.toggle('on',i===k);if(i===k)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')});
    var a=L[k];row.scrollTo({left:a?a.offsetLeft-row.clientWidth/2+a.offsetWidth/2:0,behavior:RM?'auto':'smooth'})}
  addEventListener('scroll',function(){if(!t2){t2=true;requestAnimationFrame(spy)}},{passive:true});spy()})();

/* home: what are you hiring for */
(function(){var tabs=$$('.hm-tab');if(!tabs.length)return;var pill=$('.hm-pill'),sub=$('.hm-sub'),base={p:pill.textContent,s:sub.textContent};
  function sel(t,user){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
    if(user){history.replaceState(null,'','?role='+t.dataset.role+'#hiring');track('role_view',{role:t.dataset.role})}
    if(t.scrollIntoView&&t.parentNode.scrollWidth>t.parentNode.clientWidth)t.parentNode.scrollTo({left:t.offsetLeft-20,behavior:RM?'auto':'smooth'})}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t,true)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();var n=tabs[(i+k+tabs.length)%tabs.length];n.focus();sel(n,true)}})});
  var q=(location.search.match(/[?&]role=([a-z]+)/)||[])[1],t=tabs.filter(function(x){return x.dataset.role===q})[0];
  sel(t||tabs[0]);
  if(t&&t.dataset.pill){pill.textContent=t.dataset.pill;sub.textContent=t.dataset.sub}
  var c=$('.hm-copy');c&&c.addEventListener('click',function(){var a=$('.hm-tab[aria-selected="true"]');copyText(c,location.origin+location.pathname+'?role='+a.dataset.role,'Link copied')});
  var pairs=$$('.hm-pair');pairs.forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.pair;pairs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    $$('[data-pairbox]').forEach(function(x){x.hidden=x.dataset.pairbox!==k});$$('[data-note]').forEach(function(x){x.hidden=x.dataset.note!==k})})});
})();

/* media buying: which ad would you keep */
(function(){var c=$('#calc');if(!c)return;
  function v(k){return parseFloat($('[data-k="'+k+'"]',c).value)}
  function money(n){return isFinite(n)?'$'+(n>=100?Math.round(n).toLocaleString('en-US'):n.toFixed(2)):'n/a'}
  function out(k,t){$('[data-o="'+k+'"]',c).textContent=t}
  function ad(s,imp,lr,b){var cl=imp*v(s+'ctr')/100,le=cl*lr/100,q=le*v(s+'q')/100;return{ctr:v(s+'ctr'),qr:v(s+'q'),clicks:cl,leads:le,q:q,cpl:b/le,cpql:b/q}}
  function near(x,y){return Math.abs(x-y)/Math.max(x,y)<.005}
  function run(){var b=v('budget'),cpm=v('cpm'),lr=v('lr'),imp=b/cpm*1000,A=ad('a',imp,lr,b),B=ad('b',imp,lr,b);
    out('budget','$'+b.toLocaleString('en-US'));out('cpm','$'+cpm);out('lr',lr+'%');
    [['a',A],['b',B]].forEach(function(p){var s=p[0],x=p[1];out(s+'ctr',x.ctr.toFixed(1)+'%');out(s+'q',x.qr+'%');out(s+'clicks',Math.round(x.clicks).toLocaleString('en-US'));out(s+'leads',Math.round(x.leads).toLocaleString('en-US'));out(s+'cpl',money(x.cpl));out(s+'ql',Math.round(x.q).toLocaleString('en-US'));out(s+'cpql',money(x.cpql))});
    var tie=near(A.cpql,B.cpql),k=A.cpql<B.cpql?'a':'b',W=k==='a'?A:B,Lo=k==='a'?B:A,wn=k.toUpperCase(),ln=k==='a'?'B':'A';
    ['a','b'].forEach(function(s){var card=$('[data-ad="'+s+'"]',c);card.classList.toggle('win',!tie&&s===k);$('.ca-flag',card).textContent=tie?'Level':(s===k?'Keep this one':'Cut this one')});
    var need=Lo.ctr?W.ctr*W.qr/Lo.ctr:0,h,t;
    if(tie){h='Level on cost per qualified lead.';t='Move any slider to split them.'}
    else if(Lo.ctr>W.ctr){h='The ad with more clicks loses.';t='Ad '+ln+' has the higher CTR and the cheaper lead ('+money(Lo.cpl)+' against '+money(W.cpl)+'). Ad '+wn+' brings a qualified lead for '+money(W.cpql)+' against '+money(Lo.cpql)+', so the budget moves to Ad '+wn+'.'}
    else{h='Ad '+wn+' wins on both.';t='A qualified lead costs '+money(W.cpql)+' against '+money(Lo.cpql)+'.'}
    if(!tie&&need<=100)t+=' Ad '+ln+' only catches up if '+Math.round(need)+'% of its leads qualify.';
    out('h',h);out('t',t)}
  var once=false;$$('input',c).forEach(function(i){i.addEventListener('input',function(){run();if(!once){once=true;track('calculator_use')}})});
  var r=$('.ca-reset',c);r&&r.addEventListener('click',function(){$$('input',c).forEach(function(i){i.value=i.defaultValue});run()});run()})();

/* email and CRM: score a lead */
(function(){var c=$('#scorer');if(!c)return;var n=$('.sc-n',c),ring=$('.sc-ring i',c),h=$('.sc-h',c),t=$('.sc-t',c),bars=$('.sc-bars',c);
  function run(){var s=0,rows='';$$('fieldset',c).forEach(function(f){var x=$('input:checked',f),p=+x.value,mx=+f.dataset.max;s+=p;rows+='<li><span>'+$('legend',f).textContent+'</span><i><b style="width:'+(p/mx*100)+'%"></b></i><em>'+p+' / '+mx+'</em></li>'});
    n.textContent=s;ring.style.width=s+'%';bars.innerHTML=rows;
    var z=s>=70?['hot','Hand to sales','HubSpot opens a task for the right SDR, with the form answers attached, so the first call starts with context.']:s>=45?['warm','Nurture','Goes into the seller sequence. A stronger answer or a valuation request moves the score up and the lead across.']:['cold','Keep on file','Stays in HubSpot with its source, outside the SDR queue, so sales time goes to owners who fit.'];
    c.dataset.band=z[0];h.textContent=z[1];t.textContent=z[2]}
  $$('input',c).forEach(function(i){i.addEventListener('change',function(){run();track('lead_score_use')})});run()})();

/* SEO: filter keywords by intent */
(function(){var f=$('.kw-f');if(!f)return;var rows=$$('.kw tbody tr'),out=$('.kw-count');
  $$('button',f).forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.i,n=0;$$('button',f).forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    rows.forEach(function(r){var on=k==='all'||r.dataset.i===k;r.hidden=!on;if(on)n++});out.textContent=n+' keywords shown'})})})();

/* chart read-out on hover, tap or keyboard */
$$('.chart-card[data-pts]').forEach(function(c){var pts=JSON.parse(c.dataset.pts),svg=$('svg',c),tip=document.createElement('p');tip.className='ch-tip';tip.setAttribute('aria-live','polite');tip.textContent=c.dataset.hint;c.insertBefore(tip,svg);
  svg.setAttribute('tabindex','0');var cur=pts.length-1,ns='http://www.w3.org/2000/svg',ln=document.createElementNS(ns,'line');ln.setAttribute('class','ch-ln');ln.setAttribute('y1',24);ln.setAttribute('y2',256);svg.appendChild(ln);
  function show(i){cur=Math.max(0,Math.min(pts.length-1,i));var p=pts[cur];ln.setAttribute('x1',p.x);ln.setAttribute('x2',p.x);ln.style.opacity=1;tip.innerHTML='<b>'+p.v+'</b> '+p.t}
  function at(e){var r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*760,b=0,d=1e9;pts.forEach(function(p,i){var q=Math.abs(p.x-x);if(q<d){d=q;b=i}});show(b)}
  svg.addEventListener('pointermove',at);svg.addEventListener('pointerdown',at);svg.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();show(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();show(cur-1)}})});

/* contact panel: ready-made message, live clocks */
(function(){var p=$('.cp');if(!p)return;var area=document.body.dataset.area||'';
  var T={job:['Full-time role','Hi Abdel, I saw your portfolio'+(area?' ('+area+')':'')+' and would like to talk about a full-time role.'],
    call:['Interview','Hi Abdel, I saw your portfolio'+(area?' ('+area+')':'')+'. Are you free for a short interview this week?'],
    ask:['Question about a case','Hi Abdel, I have a question about one of the cases in your portfolio'+(area?' ('+area+')':'')+'.']};
  function set(k){$$('.cp-k button',p).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});var x=T[k];$('.cp-msg',p).textContent=x[1];
    $('.cp-mail',p).href='mailto:'+MAIL+'?subject='+encodeURIComponent(x[0]+(area?' / '+area:''))+'&body='+encodeURIComponent(x[1]);$('.cp-wa',p).href='https://wa.me/'+WA+'?text='+encodeURIComponent(x[1])}
  $$('.cp-k button',p).forEach(function(b){b.addEventListener('click',function(){set(b.dataset.k)})});set('job');
  function clock(){var d=new Date();$$('[data-tz]',p).forEach(function(e){try{var s=new Intl.DateTimeFormat('en-GB',{timeZone:e.dataset.tz,hour:'2-digit',minute:'2-digit'}).format(d);$('b',e).textContent=s;}catch(x){e.hidden=true}})}
  clock();setInterval(clock,20000)})();

/* smooth scrolling starts after the first jump, so links from other pages land straight on the section */
addEventListener('load',function(){setTimeout(function(){document.documentElement.classList.add('ready')},400)});

/* open a collapsed block when a link points inside it */
function openHash(){var id=location.hash.slice(1),t=id&&document.getElementById(id),d=t&&t.closest('details');if(d&&!d.open){d.open=true;t.scrollIntoView()}}
addEventListener('hashchange',openHash);openHash();

/* horizontal gallery */
(function(){var hs=$('.hscroll');if(!hs)return;
  function step(d){var f=$('figure',hs),w=f?f.getBoundingClientRect().width+12:300;hs.scrollBy({left:d*w*2,behavior:RM?'auto':'smooth'})}
  var a=$('.hs-prev'),b=$('.hs-next');a&&a.addEventListener('click',function(){step(-1)});b&&b.addEventListener('click',function(){step(1)});
  var down=false,sx=0,sl=0,moved=0;
  hs.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=hs.scrollLeft});
  addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));if(moved>4)hs.classList.add('drag');hs.scrollLeft=sl-dx});
  addEventListener('pointerup',function(){down=false;hs.classList.remove('drag')});
  hs.addEventListener('click',function(e){if(moved>6){e.stopPropagation();e.preventDefault();moved=0}},true)})();

if(RM||!('IntersectionObserver' in window))return;

/* small rise on scroll. Nothing is ever hidden, so print, slow phones and crawlers see every block */
var groups=new Map(),io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.05});
$$('.auto,.cm-fig,.dojo-card,.case,.ba-case,.build,.mb-row,.mini-stat,.deliv>div,.cycle>div,.job,.edu>div,.reel,.engine .src,.engine .hub,.engine .out>div,.lstep,.hm-tile,.xcard,.au-card').forEach(function(el){
  if(el.getBoundingClientRect().top<innerHeight)return;var p=el.parentElement,k=groups.get(p)||0;groups.set(p,k+1);el.style.setProperty('--d',Math.min(k,5)*50+'ms');el.classList.add('rv');io.observe(el)});

/* numbers count up once */
function countUp(el){var raw=el.textContent,mm=raw.match(/\d[\d,]*\.?\d*/);if(!mm||el.dataset.done)return;el.dataset.done=1;
  var str=mm[0],val=parseFloat(str.replace(/,/g,'')),dec=(str.split('.')[1]||'').length,pre=raw.slice(0,mm.index),suf=raw.slice(mm.index+str.length),t0=null;if(/\d/.test(suf))return;
  (function step(ts){if(ts){if(!t0)t0=ts;var k=Math.min((ts-t0)/900,1),e=1-Math.pow(1-k,3),s=(val*e).toFixed(dec);if(str.indexOf(',')>-1)s=Number(s).toLocaleString('en-US',{minimumFractionDigits:dec});if(k>=1){el.textContent=raw;return}el.textContent=pre+s+suf}requestAnimationFrame(step)})()}
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);co.unobserve(e.target)}})},{threshold:.6});
$$('.mini-stat .big,.result .big,.hm-nums .n,.dojo-txt .big').forEach(function(el){co.observe(el)});

/* before / after gives a small nudge so people know it moves */
var po=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;po.unobserve(e.target);var ba=e.target,r=$('input',ba),stop=false,t0=null,K=[[0,50],[450,30],[1000,70],[1450,50]];
  r.addEventListener('pointerdown',function(){stop=true},{once:true});r.addEventListener('keydown',function(){stop=true},{once:true});
  function f(ts){if(stop)return;if(!t0)t0=ts;var t=ts-t0,v=50;for(var i=1;i<K.length;i++){if(t<=K[i][0]){var a=K[i-1],b=K[i],k=(t-a[0])/(b[0]-a[0]);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;v=a[1]+(b[1]-a[1])*k;break}}
    r.value=v;ba.style.setProperty('--pos',v+'%');if(t<1450)requestAnimationFrame(f)}
  setTimeout(function(){requestAnimationFrame(f)},250)})},{threshold:.55});
$$('[data-ba]').forEach(function(b){po.observe(b)});
})();
