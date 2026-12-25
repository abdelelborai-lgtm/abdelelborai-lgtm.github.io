/* Portfolio 2027. No libraries. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var ME=(document.currentScript&&document.currentScript.src)||'';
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
  if(e.key==='Tab'){var f=$$('button,a[href]:not([tabindex="-1"]),iframe,input,video[controls]',openDlg).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* image viewer */
(function(){var lb=$('#lb');if(!lb)return;
  var figs=$$('.ev-i img,.gal figure:not(.vid) img,.variants figure img,.proof img,.cm-fig:not(.vid) img,.hscroll img,.lp-shot img,.ps-img img,.rf-gal img,.rf-strip img,.rf-views img,.rf-feats img');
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

/* videos: files on this site play straight away, the rest use the Drive player */
(function(){var v=$$('a[data-video],a[data-src]');if(!v.length)return;
  var d=document.createElement('div');d.className='vm';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Video player');
  d.innerHTML='<div class="vm-box"><div class="vm-bar"><b></b><button type="button" class="vm-x" aria-label="Close video">&times;</button></div><div class="vm-frame"></div><a class="vm-alt" href="'+v[0].href+'" target="_blank" rel="noopener">Not loading? Open it in Google Drive</a></div>';
  document.body.appendChild(d);var fr=$('.vm-frame',d);d._onclose=function(){var x=$('video',fr);if(x){x.pause();x.removeAttribute('src');x.load()}fr.innerHTML=''};
  function play(a){var t=a.dataset.title||'Video',own=a.dataset.src;$('.vm-bar b',d).textContent=t;$('.vm-alt',d).href=a.href;$('.vm-alt',d).hidden=!!own;fr.innerHTML='';
    if(own){var x=document.createElement('video');x.controls=true;x.autoplay=true;x.setAttribute('playsinline','');x.setAttribute('aria-label',t);var im=$('img',a);if(im)x.poster=im.currentSrc||im.src;x.src=own;
      fr.appendChild(x);var p=x.play();p&&p.catch(function(){})}
    else fr.innerHTML='<iframe src="https://drive.google.com/file/d/'+a.dataset.video+'/preview" title="'+t+'" allow="autoplay; fullscreen" allowfullscreen></iframe>';
    dlgOpen(d,$('.vm-x',d));track('video_play',{title:t})}
  v.forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();play(a)})});
  $('.vm-x',d).addEventListener('click',dlgClose);d.addEventListener('click',function(e){if(e.target===d)dlgClose()});
})();

/* five silent seconds of the video when a tile comes into view, again on hover. Off for reduced motion and data saver */
(function(){var L=$$('[data-pv]'),cn=navigator.connection||{};if(!L.length||RM||cn.saveData||/2g/.test(cn.effectiveType||'')||!('IntersectionObserver' in window))return;
  function run(a){if(a._pv)return;var x=document.createElement('video');a._pv=x;x.muted=true;x.defaultMuted=true;x.setAttribute('muted','');x.setAttribute('playsinline','');x.setAttribute('aria-hidden','true');x.tabIndex=-1;x.className='pv';x.src=a.dataset.pv;
    x.addEventListener('playing',function(){x.classList.add('on')});var end=function(){x.classList.remove('on');setTimeout(function(){x.remove();a._pv=null},350)};x.addEventListener('ended',end);x.addEventListener('error',end);
    var im=$('img',a);im.parentNode.insertBefore(x,im.nextSibling);var p=x.play();p&&p.catch(end)}
  var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)run(e.target)})},{threshold:.65});
  L.forEach(function(a){o.observe(a);a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')run(a)});a.addEventListener('focus',function(){run(a)})})})();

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
  if(t){var NM={paid:['paid','page'],seo:['seo'],automation:['out'],crm:['score','nurture'],content:['content']}[q]||[];NM.forEach(function(k){var e=$('#sys [data-n="'+k+'"]');e&&e.classList.add('on')})}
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

/* home: circle the number when the screenshot comes into view */
(function(){var e=$$('.ev');if(!e.length||RM||!('IntersectionObserver' in window))return;e.forEach(function(x){x.classList.add('wait')});var o=new IntersectionObserver(function(l){l.forEach(function(z){if(z.isIntersecting){var t=z.target,m=$('img',t),k=function(){t.classList.remove('wait')};o.unobserve(t);if(m.complete)k();else{m.addEventListener('load',k);m.addEventListener('error',k)}}})},{threshold:.35});e.forEach(function(x){o.observe(x)})})();

/* home: leads moving through the system. Lines are measured from the cards, so it works at any width */
(function(){var w=$('#sys');if(!w||!w.querySelector('canvas').getContext)return;var c=$('canvas',w),x=c.getContext('2d'),E={},P=[],W,HH,hot=null,D=[],on=true,seen=false,raf=0,last=0;
  $$('[data-n]',w).forEach(function(e){E[e.dataset.n]=e;['pointerenter','focus'].forEach(function(v){e.addEventListener(v,function(){hot=e.dataset.n;still()})});['pointerleave','blur'].forEach(function(v){e.addEventListener(v,function(){hot=null;still()})})});
  function box(k){var a=E[k].getBoundingClientRect(),b=w.getBoundingClientRect();return{l:a.left-b.left,r:a.right-b.left,t:a.top-b.top,b:a.bottom-b.top,x:(a.left+a.right)/2-b.left,y:(a.top+a.bottom)/2-b.top}}
  function path(f,t,p){return{f:f,t:t,p:p}}
  function measure(){var r=Math.min(2,window.devicePixelRatio||1);W=w.clientWidth;HH=w.clientHeight;c.width=W*r;c.height=HH*r;x.setTransform(r,0,0,r,0,0);var B={};for(var k in E)B[k]=box(k);var wide=B.page.l>B.paid.r;P=[];
    function hz(f,t,dy){var a=B[f],b=B[t],m=(a.r+b.l)/2;P.push(path(f,t,[a.r,a.y,m,a.y,m,b.y+(dy||0),b.l,b.y+(dy||0)]))}
    function vt(f,t,dx){var a=B[f],b=B[t],m=(a.b+b.t)/2;P.push(path(f,t,[a.x,a.b,a.x,m,b.x+(dx||0),m,b.x+(dx||0),b.t]))}
    if(wide){hz('paid','page',-24);hz('seo','page',0);hz('content','page',24);var o=B.out,s=B.score,n=B.nurture;P.push(path('out','score',[o.r,o.y,B.page.r+(s.l-B.page.r)*.9,o.y+6,B.page.r+(s.l-B.page.r)*.45,s.y+38,s.l,s.y+38]));hz('page','score',0);hz('score','pipe',0);P.push(path('score','nurture',[s.x,s.b,s.x,s.b+8,n.x,n.t-8,n.x,n.t]))}
    else{vt('paid','page',-26);vt('seo','page',10);vt('content','page',-4);vt('out','score',0);hz('page','score',0);P.push(path('score','pipe',[B.score.x,(B.nurture||B.score).b,B.score.x,B.pipe.t-6,B.score.x,B.pipe.t-6,B.score.x,B.pipe.t]))}
    still()}
  function at(p,t){var u=1-t,a=u*u*u,b=3*u*u*t,d=3*u*t*t,e=t*t*t;return[a*p[0]+b*p[2]+d*p[4]+e*p[6],a*p[1]+b*p[3]+d*p[5]+e*p[7]]}
  function lines(){P.forEach(function(q){var h=hot&&(q.f===hot||q.t===hot);x.beginPath();x.moveTo(q.p[0],q.p[1]);x.bezierCurveTo(q.p[2],q.p[3],q.p[4],q.p[5],q.p[6],q.p[7]);x.lineWidth=h?5:3;x.strokeStyle=h?'#FF6A2B':'rgba(255,255,255,.38)';x.stroke()})}
  function dot(p,g){x.beginPath();x.arc(p[0],p[1],g?6.5:4.5,0,6.283);x.fillStyle=g?'#FF6A2B':'#fff';x.fill();if(g){x.lineWidth=2;x.strokeStyle='#0E0E0E';x.stroke()}}
  function next(k,cold){return P.filter(function(q){return q.f===k&&(k!=='score'||(cold?q.t==='nurture':q.t==='pipe'))})[0]}
  function spawn(){var S=P.filter(function(q){return /paid|seo|content|out/.test(q.f)});var q=S[Math.random()*S.length|0];if(q)D.push({q:q,t:0,v:.32+Math.random()*.16,g:false})}
  function still(){if(raf)return;x.clearRect(0,0,W,HH);lines();if(!D.length)P.forEach(function(q){if(q.t!=='nurture')[.3,.7].forEach(function(t){dot(at(q.p,t),q.f==='score')})});else D.forEach(function(d){dot(at(d.q.p,d.t),d.g)})}
  function tick(n){raf=requestAnimationFrame(tick);var dt=Math.min(.05,(n-last)/1000||0);last=n;if(D.length<24&&Math.random()<dt*6)spawn();
    x.clearRect(0,0,W,HH);lines();D=D.filter(function(d){d.t+=d.v*dt*(d.q.t==='nurture'?2:1);if(d.t<1)return true;var k=d.q.t;if(k==='pipe'||k==='nurture')return false;if(k==='page'&&Math.random()<.45)return false;var c2=k==='score'&&Math.random()<.5,m=next(k,c2);if(!m)return false;d.q=m;d.t=0;d.g=k==='score'&&!c2;return true});D.forEach(function(d){dot(at(d.q.p,d.t),d.g)})}
  function go(){var run=on&&seen&&!document.hidden&&!RM;if(run&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}else if(!run&&raf){cancelAnimationFrame(raf);raf=0;still()}}
  var b=$('.sys-p');if(RM)b.hidden=true;b.addEventListener('click',function(){on=!on;b.textContent=on?'Pause':'Play';b.setAttribute('aria-pressed',!on);go()});
  measure();if('ResizeObserver' in window)new ResizeObserver(measure).observe(w);else addEventListener('resize',measure);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;go()}).observe(w);else{seen=true;go()}document.addEventListener('visibilitychange',go);w.addEventListener('click',function(e){var n=e.target.closest('[data-n]');n&&track('system_open',{step:n.dataset.n})})})();

/* leadership: from a revenue target back to the budget */
(function(){var c=$('#planner');if(!c)return;
  function v(k){return parseFloat($('[data-k="'+k+'"]',c).value)}
  function money(n){return '$'+(n>=100?Math.round(n).toLocaleString('en-US'):n.toFixed(2))}
  function num(n){return Math.ceil(n-1e-9).toLocaleString('en-US')}
  function out(k,t){$('[data-o="'+k+'"]',c).textContent=t}
  function plan(x){var cu=x.rev/x.deal,q=cu/(x.close/100),l=q/(x.qual/100),cl=l/(x.form/100);return{cu:cu,q:q,l:l,cl:cl,b:cl*x.cpc}}
  var FIX=[['close',5,'Close rate','up 5 points','Faster first call, and the form answers in front of the SDR'],['qual',5,'Leads that qualify','up 5 points','Tighter targeting and one more question on the form'],['form',1,'Clicks that enquire','up 1 point','One offer and one action on the landing page'],['cpc',-10,'Cost per click','down 10%','Better ads and negative keywords']];
  function run(){var x={};['rev','deal','close','qual','form','cpc'].forEach(function(k){x[k]=v(k)});var p=plan(x);
    out('rev',money(x.rev));out('deal',money(x.deal));out('close',x.close+'%');out('qual',x.qual+'%');out('form',x.form.toFixed(1)+'%');out('cpc',money(x.cpc));
    out('b',money(p.b));out('bm',money(p.b/12)+' a month');out('cu',num(p.cu));out('q',num(p.q));out('l',num(p.l));out('cl',num(p.cl));out('pc',(p.b/x.rev*100).toFixed(1)+'%');out('cac',money(p.b/p.cu));
    var F=FIX.map(function(f){var y={};for(var k in x)y[k]=x[k];y[f[0]]=f[0]==='cpc'?x.cpc*.9:Math.min(100,x[f[0]]+f[1]);return{f:f,s:p.b-plan(y).b}}).sort(function(a,b){return b.s-a.s}),mx=F[0].s||1;
    out('h',F[0].f[2]+' first.');out('t',F[0].f[4]+'. Moving it '+F[0].f[3]+' brings the same revenue for '+money(F[0].s)+' less.');
    $('.pl-fix',c).innerHTML=F.map(function(z,i){return '<li'+(i?'':' class="top"')+'><span>'+z.f[2]+' <small>'+z.f[3]+'</small></span><i><b style="width:'+Math.max(2,z.s/mx*100)+'%"></b></i><em>'+money(z.s)+'</em></li>'}).join('')}
  var once=false;$$('input',c).forEach(function(i){i.addEventListener('input',function(){run();if(!once){once=true;track('planner_use')}})});
  $('.ca-reset',c).addEventListener('click',function(){$$('input',c).forEach(function(i){i.value=i.defaultValue});run()});run()})();

/* speed of this visit, read by the live audit on the SEO page */
var lcp=null,cls=0,clsOn=false;
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){lcp=e.startTime})}).observe({type:'largest-contentful-paint',buffered:true})}catch(e){}
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){if(!e.hadRecentInput)cls+=e.value})}).observe({type:'layout-shift',buffered:true});clsOn=(PerformanceObserver.supportedEntryTypes||[]).indexOf('layout-shift')>-1}catch(e){}

/* search, job description matcher and site audit load only when they are needed */
window.PFX={MAIL:MAIL,WA:WA,track:track,copy:copyText,open:dlgOpen,close:dlgClose,pages:{'index.html':'Home','leadership.html':'Leadership','media-buying.html':'Media Buying','ad-researcher.html':'Ad Researcher','seo.html':'SEO and AI Search','ai-automation.html':'AI Automation','email-crm.html':'Email and CRM','content.html':'Content','ai-creative.html':'AI Creative'},
  vitals:function(){var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0],a=n&&n.activationStart||0;return{lcp:lcp==null?null:Math.max(0,lcp-a),cls:clsOn?cls:null}}};
var ld=null;
function need(f){if(window.PF)return f(window.PF);if(!ld){ld=new Promise(function(ok,no){var s=document.createElement('script');s.src='/find.js?v='+(ME.split('v=')[1]||'');s.onload=ok;s.onerror=function(){ld=null;no()};document.head.appendChild(s)})}ld.then(function(){f(window.PF)},function(){})}
function goSearch(q){if(openDlg)return;if(nav.classList.contains('open')&&typeof setMenu==='function')setMenu(false);need(function(P){P.search(q)})}
$$('[data-find]').forEach(function(b){b.addEventListener('click',function(){goSearch(b.dataset.find)});b.addEventListener('pointerenter',function(){need(function(){})},{once:true})});
document.addEventListener('keydown',function(e){var t=e.target,typing=/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable;
  if((e.key==='k'||e.key==='K')&&(e.metaKey||e.ctrlKey)){e.preventDefault();goSearch('')}else if(e.key==='/'&&!typing&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();goSearch('')}});
(function(){var m=$('#matcher');if(!m)return;function go(){need(function(P){P.match(m)})}
  if(!('IntersectionObserver' in window))return go();var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();go()}},{rootMargin:'500px 0px'});o.observe(m);$('textarea',m).addEventListener('focus',go,{once:true})})();
(function(){var a=$('#audit-live');if(!a)return;$('.au-run',a).addEventListener('click',function(){need(function(P){P.audit(a)})})})();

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
