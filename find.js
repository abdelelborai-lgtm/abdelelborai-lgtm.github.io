/* Loaded only when someone opens search, the job description matcher or the site audit. Runs in the browser, sends nothing. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var X=window.PFX, V=(document.currentScript&&document.currentScript.src.split('v=')[1])||'';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* skill, what it looks like in a job description (English or Arabic), proof on this site, link, number */
var SK=[
['Marketing strategy',/marketing (strateg|plan)|strategic (planning|marketing)|growth strateg|استراتيجي/i,'I own every channel that brings in sellers, buyers and mandates','leadership.html#transworld','Lead'],
['Go-to-market and market entry',/go.to.market|\bGTM\b(?! ?(tag|container|events))|market (entry|expansion|launch)|new markets?|دخول (السوق|أسواق)/,'A Saudi market entry for a B2B SaaS brand, from zero','leadership.html#saudi','KSA'],
['Team leadership',/(manage|lead|build|mentor|coach|supervis)\w*[^.\n]{0,45}\bteams?\b|team (lead|manage|build)|direct reports|people manage|(إدارة|قيادة) (ال)?فر(ي)?ق/i,'Direct reports: two SDRs, a content creator and an SEO specialist','leadership.html#transworld','4'],
['Hiring',/\b(hire|recruit)(,| and) (train|manage|lead|develop|onboard|mentor)|hiring and (train|manag|develop)|build(ing)? (out )?(a|the|your|our) [^.\n]{0,20}team/i,'Ran the hiring process for an SEO & Growth Executive','leadership.html#transworld','Hire'],
['Budget ownership',/budget|media spend|ad spend|ميزاني/i,'Monthly spend managed across Meta, Google and LinkedIn','media-buying.html','$20K+'],
['Demand and lead generation',/(lead|demand)[- ]gen|generat\w+[^.\n]{0,25}(leads|demand|pipeline)|qualified leads|customer acquisition|user acquisition|pipeline (growth|generation)|توليد (العملاء|الطلب)|عملاء محتملين/i,'Qualified pipeline in 6 months','leadership.html','+42%'],
['Paid media',/paid (media|social|search|ads|advertising|campaigns|acquisition|channels|marketing)|performance marketing|media buy|digital advertising|(paid|online) ads|حملات (مدفوعة|إعلانية)|إعلانات (مدفوعة|ممولة)/i,'Average ROAS on Meta and Google','media-buying.html','4.2x'],
['Meta Ads',/\b(meta|facebook|instagram)\b[^.\n]{0,40}\b(ads?|advertis\w*|campaigns?|manager)\b|\bmeta\b(?! ?-?(tags?|descriptions?|titles?|data))|(إعلانات|اعلانات) (فيسبوك|ميتا|انستجرام|إنستغرام)|ميتا/i,'Per lead for a UK installer. Meta rated it 35% below similar ad sets','media-buying.html#uk-case','£7.90'],
['Google Ads',/google ?(ads|adwords)|adwords|\bPPC\b|\bSEM\b|search engine marketing|إعلانات (جوجل|قوقل|غوغل)|جوجل/i,'Google Search CTR. The business services median is 6.1%','media-buying.html#google-ads','8.4%'],
['LinkedIn Ads',/linked ?in[^.\n]{0,40}\b(ads?|advertis\w*|campaigns?)\b|linked ?in|لينكد/i,'LinkedIn used to reach owners by title, industry and company size','media-buying.html#judge','B2B'],
['YouTube, Display and Shopping',/youtube|display (ads|network|campaigns)|google shopping|shopping (ads|campaigns)|performance max|\bpmax\b/i,'Google Search, Display, Shopping and YouTube are in the paid toolkit','media-buying.html#media','Google'],
['Retargeting',/re-?targeting|re-?marketing/i,'Audiences from Tag Manager and the Pixel to bring visitors back','media-buying.html#media','Pixel'],
['Testing creatives and offers',/a\/b|split test|creative test|experiment|test(ing)? (and|&) (learn|optimi)|multivariate/i,'Several headline and image variants per ad set, budget moved daily to the winners','media-buying.html#media','Daily'],
['Cost per lead, CAC and ROAS',/\bROAS\b|\bROI\b|\bCAC\b|\bCPL\b|\bCPA\b|cost per (lead|acquisition)|return on (ad spend|investment)|عائد/i,'Try the sum I run before I move a budget','media-buying.html#judge','Try it'],
['Landing pages and conversion rate',/landing pages?|conversion rate|\bCRO\b|conversion optimi[sz]ation|صفحات (الهبوط|هبوط)/i,'Seller enquiries from one page I built. 11.9% of page views enquired','media-buying.html#lp-transworld','74'],
['Tracking and Tag Manager',/tag manager|\bpixel\b|conversion (tracking|api)|attribution|\bUTMs?\b|tracking (setup|plan)|event tracking/i,'Lead and WhatsApp events, UTMs per channel and a source on every seller','leadership.html#partners','GA4'],
['Google Analytics',/google analytics|\bGA ?4?\b|web analytics|تحليلات/i,'Lead and WhatsApp events in GA4, with source fields in HubSpot','leadership.html#partners','GA4'],
['Reporting and KPIs',/\breport(s|ing)?\b(?! (directly )?to\b)|dashboards?|\bKPIs?\b|looker|data studio|metrics|تقارير|مؤشرات/i,'One dashboard slide to the CEO, with last-week comparison','leadership.html#transworld','Weekly'],
['SEO',/\bSEO\b|search engine opti|organic (search|traffic|growth)|تحسين محركات|سيو/i,'Average Google position, up from 26.0 in five weeks','seo.html#gsc','10.9'],
['Technical SEO',/technical seo|site audits?|crawl|schema|structured data|core web vitals|site speed/i,'A full audit of a Next.js and Strapi site, then fixes ranked by impact','seo.html#audit','Audit'],
['Keyword research and content SEO',/keyword|on-page|content optimi/i,'Non-brand keywords on page one of Google','seo.html#rankings','10'],
['AI search (AEO, GEO)',/\bAEO\b|\bGEO\b(?!-| ?target)|answer engine|generative engine|AI (search|overviews|visibility)|LLM (visibility|optimi)/,'Buying prompts where ChatGPT names the firm','seo.html#seo','6'],
['Local SEO',/local seo|google (business|my business)|\bGBP\b|google maps/i,'Google Business Profile managed for Transworld GCC','seo.html#local-seo','GBP'],
['SEO tools',/semrush|ahrefs|screaming frog|se ranking|search console/i,'Search Console, Semrush, Ahrefs, SE Ranking and Screaming Frog','seo.html#seo','Tools'],
['HubSpot',/hub ?spot|هب ?سبوت/i,'Forms, scoring, sequences and owners in one path','email-crm.html#lifecycle','HubSpot'],
['CRM',/\bCRM\b|customer relationship|lifecycle marketing|إدارة علاقات/i,'From first touch to signed client, every lead with a source, a score and an owner','email-crm.html#lifecycle','5 steps'],
['Lead scoring and sales handoff',/lead scoring|\b(MQL|SQL)s?\b[^.\n]{0,30}(MQL|SQL|conversion|lead)|sales (alignment|enablement|handoff|teams?)|align\w*[^.\n]{0,30}sales|work\w* (closely )?with[^.\n]{0,25}sales/i,'SQL conversion after funnel alignment and scoring with sales','email-crm.html#score','+31%'],
['Marketing automation',/automat|workflows?|\bn8n\b|zapier|أتمتة/i,'Live workflows for SEO, leads, outbound and creative','ai-automation.html#automation','4'],
['AI tools and agents',/\bAI\b|artificial intelligence|chat ?gpt|\bLLMs?\b|AI agents?|machine learning|الذكاء الاصطناعي/i,'AI agents in one team room, now being built','ai-automation.html#agent-team','6'],
['Email marketing and nurture',/e-?mail (marketing|campaigns?|automation|sequences?|flows?)|newsletters?|nurtur|drip|mailchimp|البريد الإلكتروني/i,'Seller and buyer sequences built around a useful lead magnet','email-crm.html#programs','Nurture'],
['Outbound and prospecting',/outbound|cold (e-?mail|outreach|call)|prospecting|apollo|instantly|sales navigator|\bSDRs?\b|\bBDRs?\b/i,'Apollo lists, verified emails and Instantly sequences, logged in HubSpot','email-crm.html#outbound','80%+'],
['Lead magnets',/lead magnets?|gated|e-?books?|white ?papers?|webinars?/i,'"25 Red Flags" due diligence checklist, opening a nurture sequence','email-crm.html#programs','25'],
['Content strategy',/content (strateg|plan|calendar|marketing|creat|production|manage)|editorial|محتوى/i,'Pillars, a monthly calendar and briefs, in Arabic and English','content.html#process','System'],
['Copywriting',/copy ?writ|copy for|write (compelling|engaging|clear)|كتابة (ال)?محتوى/i,'English and Arabic copy for campaigns, landing pages and sales enablement','leadership.html#ipapps','AR/EN'],
['Social media',/social media|social (channels|platforms|content|strategy)|instagram|وسائل التواصل|السوشيال/i,'Monthly content systems for food, bakery, cybersecurity and medical brands','content.html#content','Social'],
['Video and reels',/video|\breels?\b|short[- ]form|premiere|capcut|film(ing|making)|فيديو/i,'Views on one reel with 3,000 EGP behind it','content.html#dojo','320K'],
['Design and photography',/graphic design|photoshop|canva|adobe|visual design|photograph|تصميم/i,'Compositing, retouching and brand shoots done in-house','ai-creative.html#cases','Hands-on'],
['AI creative production',/generative (AI|image|video)|AI[- ](generated|creative|video|image)|midjourney|creative production/i,'Brand campaigns made from product photos','ai-creative.html#roam-fire','6'],
['Events',/\bevents?\b(?! tracking)|trade ?shows?|exhibitions?|conferences?|activations?|فعاليات|معارض/i,'Growth events planned and run, with QR lead capture into HubSpot','content.html#activations','10+'],
['PR and partnerships',/\bPR\b|public relations|partner(ship)?s?\b|affiliate|referral|شراكات|علاقات عامة/,'Influenced pipeline from PR and partnerships','leadership.html#partners','$200K+'],
['Brand awareness',/brand (awareness|building|marketing|strategy|campaigns?)|awareness|العلامة التجارية/i,'Impressions on ten Meta campaigns, Feb to Sep 2026','media-buying.html#media','23.2M'],
['Competitor and market research',/competitors?\b|competitive (analysis|landscape|intelligence|research)|market (research|analysis|intelligence)|benchmarking|المنافس/i,'Competitor ads read and compared by format, hook and offer','ad-researcher.html','191'],
['Websites and CMS',/wordpress|strapi|\bCMS\b|website (manage|content|update)|manage[^.\n]{0,20}website|webflow/i,'A Next.js and Strapi site audited, fixed and published to','seo.html#audit','CMS'],
['WhatsApp marketing',/whats ?app|واتس/i,'Site-wide WhatsApp with a one-hour reply standard in working hours','leadership.html#decisions','1 hour'],
['B2B',/\bB2B\b|business[- ]to[- ]business/i,'M&A advisory, B2B SaaS and agency clients','index.html#experience','8 years'],
['SaaS and tech',/\bSaaS\b|software (company|startup|product|industry)|tech (company|startup|industry)|start-?ups?/i,'In-house marketing for a B2B SaaS product in Cairo','leadership.html#ipapps','SaaS'],
['GCC and MENA markets',/\bGCC\b|\bMENA\b|\bKSA\b|\bUAE\b|saudi|dubai|abu dhabi|riyadh|\bgulf\b|middle east|kuwait|qatar|bahrain|\boman\b|الخليج|السعودي|الإمارات|دبي|الرياض/i,'Working across the UAE and the wider GCC since 2025','leadership.html#transworld','GCC'],
['Agency experience',/\bagency\b|multiple clients|client (management|facing|accounts)|وكالة/i,'Senior Digital Marketing Specialist at Digital Bunker','index.html#experience','Agency'],
['E-commerce',/e-?commerce|online (store|retail)|متجر/i,'Freelance work across F&B, sports, education and e-commerce','index.html#experience','E-com'],
['Working with sales and product',/cross[- ]functional|stakeholders?|collaborat\w+ with/i,'Worked day to day with sales, product and leadership','leadership.html#ipapps','Team'],
['Arabic',/\barabic\b|العربية/i,'Native Arabic','index.html#experience','Native'],
['English',/\benglish\b|الإنجليزية|الانجليزية/i,'Fluent, near-native English','index.html#experience','Fluent'],
['Remote work',/\bremote(ly)?\b|work from home|distributed team|عن بعد/i,'Remote for a US agency and for a Dubai firm across GCC time zones','index.html#experience','Remote'],
['Degree',/bachelor|(university|college|relevant) degree|degree in|\bBA\b|\bBSc\b|بكالوريوس|شهادة جامعية/i,'BA in Marketing, Alexandria University','index.html#experience','BA']
];
/* asked for often, not shown on the site. Said openly instead of hidden */
var NO=[['Salesforce',/salesforce|\bpardot\b/i],['Marketo',/marketo/i],['Klaviyo',/klaviyo/i],['Braze or Customer.io',/\bbraze\b|customer\.io|clevertap|moengage/i],['Zoho',/\bzoho\b/i],['TikTok Ads',/tik ?tok[^.\n]{0,30}(ads?|campaign|advertis)|تيك ?توك/i],['Snapchat Ads',/snap(chat)?[^.\n]{0,30}(ads?|campaign|advertis)|سناب/i],['Microsoft Ads',/(bing|microsoft) ads/i],['Programmatic',/programmatic|\bDV ?360\b|the trade desk/i],['Amazon or Noon ads',/amazon ads|noon ads|marketplace ads/i],['App marketing',/app store optimi|\bASO\b|appsflyer|app (installs|marketing)|mobile measurement/i],['SQL or Python',/\bSQL (queries|database|skills)|\bpython\b|\bbigquery\b/i],['Power BI or Tableau',/power ?bi|tableau/i],['Shopify',/shopify/i],['Influencer marketing',/influencer|\bKOLs?\b|مؤثرين/i],['Out-of-home, TV or radio',/out[- ]of[- ]home|\bOOH\b|\bTV\b|\bradio\b/],['Account-based marketing',/account[- ]based|\bABM\b/i],['Figma',/figma/i],['French',/\bfrench\b/i],['MBA',/\bMBA\b|master'?s degree/i],['Driving licence',/driving licen[cs]e/i],['Living in the city already',/must (be|live) (based|located|currently)|based in (dubai|riyadh|abu dhabi|london)|valid (uae|residence|work) (visa|permit)/i]];

var EX={
manager:'Marketing Manager, B2B services (GCC)\n\nWhat you will do\n- Own the marketing strategy, budget and KPIs for the UAE and Saudi Arabia\n- Lead a team of content, SEO and outbound specialists\n- Run lead generation on Google Ads, Meta and LinkedIn\n- Build HubSpot workflows and lead scoring with the sales team\n- Report results to the CEO every week\n\nWhat we need\n- 6+ years in B2B marketing\n- Arabic and English\n- Experience with SEO and AI tools\n- Salesforce is a plus',
paid:'Performance Marketing Specialist\n\n- Plan and optimise paid campaigns on Meta, Google Ads and YouTube\n- A/B test creatives, audiences and landing pages\n- Track conversions with GA4 and Google Tag Manager\n- Improve CPL, CAC and ROAS on a monthly budget\n- Analyse competitors and brief new video ads\n- 4 years of experience in an agency or in-house\n- TikTok Ads and Power BI preferred',
seo:'SEO and Content Lead (remote)\n\n- Run technical SEO audits, schema and site speed fixes\n- Keyword research and content calendar for a B2B website\n- Grow organic traffic and AI search visibility (AEO, GEO)\n- Work with Search Console, Semrush and WordPress\n- Write landing pages that convert\n- 5+ years of experience\n- Python is a plus'};

function lines(t){return t.split(/\n|•|·|;|(?:\.\s)/).map(function(x){return x.replace(/^[\s\-–*\u25CF\u25AA]+/,'').trim()}).filter(function(x){return x.length>2})}
function read(t){var L=lines(t),yes=[],no=[],seen={};
  function hit(rx){for(var i=0;i<L.length;i++)if(rx.test(L[i]))return i;return -1}
  SK.forEach(function(s,k){var i=hit(s[1]);if(i>-1)yes.push({l:s[0],p:s[2],u:s[3],n:s[4],i:i,q:L[i],k:k})});
  NO.forEach(function(s){var i=hit(s[1]);if(i>-1)no.push({l:s[0],i:i,q:L[i]})});
  var best=null;L.forEach(function(x,i){var m=x.match(/(\d{1,2})\s*(?:\+|plus)?\s*(?:-|–|to|or)?\s*(\d{1,2})?\s*\+?\s*(?:years|yrs|سنوات|سنة)/i);if(m&&+m[1]<30&&/experience|\bexp\b|خبرة|track record|in (a |an )?(similar|marketing|digital|b2b|seo|paid|performance|growth|content|crm|social)/i.test(x)&&(!best||+m[1]>best.n))best={n:+m[1],i:i,q:x}});
  if(best){if(best.n<=8)yes.push({l:best.n+' years of experience',p:'Years across agencies, in-house and remote',u:'index.html#experience',n:'8',i:best.i,q:best.q,k:-1});else no.push({l:best.n+' years of experience (I have 8)',i:best.i,q:best.q})}
  yes.sort(function(a,b){return a.i-b.i||a.k-b.k});no.sort(function(a,b){return a.i-b.i});
  var pg={};yes.forEach(function(y){var f=y.u.split('#')[0];if(f!=='index.html')pg[f]=(pg[f]||0)+1});
  var top=Object.keys(pg).sort(function(a,b){return pg[b]-pg[a]}).slice(0,3).map(function(f){return{f:f,n:pg[f],t:X.pages[f]}});
  return{yes:yes,no:no,top:top}}
function cut(s,n){return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,'')+'…':s}

function match(root){if(root._on)return;root._on=1;var ta=$('textarea',root),out=$('.mt-out',root),ex='manager',timer;
  $('.mt-n',root).textContent=SK.length+NO.length;
  function msg(r){var n=r.yes.length,a=n+r.no.length;return 'Hi Abdel, I checked our job description against your portfolio. '+n+' of the '+a+' requirements it found have proof there.'+(r.no.length?' I would like to ask about: '+r.no.map(function(x){return x.l}).join(', ')+'.':'')+' Are you free to talk?'}
  function sum(r){return 'Abdelrahman El Borai, match with our job description\n'+r.yes.length+' of '+(r.yes.length+r.no.length)+' requirements have proof on his portfolio\n\n'+r.yes.map(function(y){return '- '+y.l+': '+y.n+', '+y.p+'\n  '+location.origin+'/'+y.u}).join('\n')+(r.no.length?'\n\nTo ask about: '+r.no.map(function(x){return x.l}).join(', '):'')}
  function run(user){var t=ta.value.trim();var r=read(t),n=r.yes.length,a=n+r.no.length;
    if(!a){out.innerHTML='<p class="mt-h">'+(t.length<40?'Paste a job description to start.':'No marketing requirements found in that text.')+'</p><p class="mt-p">Paste the full list of responsibilities and requirements, in English or Arabic.</p>';return}
    var m=msg(r);
    out.innerHTML='<div class="mt-top"><p class="mt-big">'+n+'<i>/'+a+'</i></p><div><p class="mt-h">requirements with proof on this site</p><div class="mt-bar" aria-hidden="true">'+r.yes.map(function(){return '<b></b>'}).join('')+r.no.map(function(){return '<i></i>'}).join('')+'</div></div></div>'+
      (r.top.length?'<p class="mt-l">Open these first</p><div class="mt-pages">'+r.top.map(function(p){return '<a href="'+p.f+'">'+p.t+' <span>'+p.n+'</span></a>'}).join('')+'</div>':'')+
      '<p class="mt-l">What you asked for, and where to check it</p><ul class="mt-list">'+r.yes.map(function(y){return '<li><a href="'+y.u+'"><b>'+esc(y.n)+'</b><span><strong>'+esc(y.l)+'</strong>'+esc(y.p)+'<q>'+esc(cut(y.q,92))+'</q></span><i aria-hidden="true">&rarr;</i></a></li>'}).join('')+'</ul>'+
      (r.no.length?'<p class="mt-l">Not shown on this site. Ask me</p><p class="mt-ask">'+r.no.map(function(x){return '<span>'+esc(x.l)+'</span>'}).join('')+'</p>':'')+
      '<div class="mt-acts"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+X.WA+'?text='+encodeURIComponent(m)+'">Send me this match</a><a class="btn ghost" href="mailto:'+X.MAIL+'?subject='+encodeURIComponent('Your portfolio and our job description')+'&body='+encodeURIComponent(m)+'">By email</a><button type="button" class="btn ghost mt-copy">Copy the full list</button></div>';
    $('.mt-copy',out).addEventListener('click',function(e){X.copy(e.currentTarget,sum(r),'Copied')});
    root.dataset.n=n;root.dataset.a=a;if(user)X.track('jd_match',{matched:n,total:a})}
  function load(k,user){ex=k;ta.value=EX[k];$$('.mt-ex button',root).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.ex===k)});run(user)}
  $$('.mt-ex button',root).forEach(function(b){b.addEventListener('click',function(){load(b.dataset.ex,true)})});
  ta.addEventListener('focus',function(){if(ex&&ta.value===EX[ex])ta.select()});
  ta.addEventListener('input',function(){if(ex){ex='';$$('.mt-ex button',root).forEach(function(b){b.setAttribute('aria-pressed','false')})}clearTimeout(timer);timer=setTimeout(function(){run(true)},250)});
  $('.mt-clear',root).addEventListener('click',function(){ex='';ta.value='';$$('.mt-ex button',root).forEach(function(b){b.setAttribute('aria-pressed','false')});run();ta.focus()});
  if(ta.value.trim()&&ta.value!==EX.manager){ex='';run(true)}else load('manager')}

/* ---------- search ---------- */
var pal,inp,list,IDX=null,cur=0,items=[];
var SYN={ppc:'google ads',sem:'google ads',adwords:'google ads',facebook:'meta',instagram:'meta',boss:'ceo',team:'team',cv:'cv',resume:'cv',contact:'message',phone:'whatsapp',ksa:'saudi',jewelry:'jewellery',price:'cost',cpl:'cost per lead',grill:'roam',film:'film',education:'alexandria'};
var ACT=[['Download the CV','PDF, 2 pages','/Abdelrahman_ElBorai_CV_2026.pdf','cv resume download pdf'],['Match a job description','Paste it, see the proof','/#match','job description jd match hiring recruiter requirements'],['Message me on WhatsApp','+20 114 631 3118','https://wa.me/201146313118','whatsapp message contact phone call hire'],['Email me','abdel.elborai@gmail.com','mailto:abdel.elborai@gmail.com','email mail contact message hire'],['LinkedIn','in/abdelrahman-elborai','https://www.linkedin.com/in/abdelrahman-elborai-319b83185/','linkedin profile']];
function build(){pal=document.createElement('div');pal.className='pal';pal.setAttribute('role','dialog');pal.setAttribute('aria-modal','true');pal.setAttribute('aria-label','Search this portfolio');
  pal.innerHTML='<div class="pal-box"><div class="pal-in"><input type="text" role="combobox" aria-expanded="true" aria-controls="pal-l" aria-autocomplete="list" aria-label="Search results, skills, tools and brands" placeholder="Try HubSpot, Saudi, landing page" autocomplete="off" spellcheck="false"><button type="button" class="pal-x" aria-label="Close search">Close</button></div><div class="pal-l" id="pal-l" role="listbox" aria-label="Results"></div><p class="pal-f">Arrows to move, Enter to open. Searches the text of all nine pages.</p></div>';
  document.body.appendChild(pal);inp=$('input',pal);list=$('.pal-l',pal);
  inp.addEventListener('input',function(){draw(inp.value)});
  inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();mark(cur+(e.key==='ArrowDown'?1:-1))}else if(e.key==='Enter'&&items[cur]){e.preventDefault();items[cur].click()}});
  list.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;X.track('search_open',{q:inp.value.slice(0,40)});if(a.target!=='_blank')setTimeout(X.close,0)});
  $('.pal-x',pal).addEventListener('click',X.close);pal.addEventListener('click',function(e){if(e.target===pal)X.close()})}
function mark(n){if(!items.length)return;cur=(n+items.length)%items.length;items.forEach(function(a,i){a.setAttribute('aria-selected',i===cur)});inp.setAttribute('aria-activedescendant',items[cur].id);items[cur].scrollIntoView({block:'nearest'})}
function hl(s,W){s=esc(s);W.forEach(function(w){if(w.length>1)s=s.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<&]*[>;])','ig'),'<mark>$1</mark>')});return s}
function row(u,n,t,s){return '<a role="option" aria-selected="false" tabindex="-1" href="'+u+'"'+(/^http/.test(u)?' target="_blank" rel="noopener"':'')+'><b>'+n+'</b><span><strong>'+t+'</strong>'+s+'</span></a>'}
function abs(u){return u.charAt(0)==='/'||/^(http|mailto)/.test(u)?u:'/'+(u.replace(/^index\.html/,''))}
function draw(q){q=q.toLowerCase().trim();var h='',W=q.split(/[\s,]+/).filter(function(w){return w&&!/^(the|a|an|of|in|on|and|for|with|to|do|does|he|you|your|have|has|is|are|what|show|me|any|experience)$/.test(w)}),
    G=W.map(function(w){return SYN[w]?[w].concat(SYN[w].split(' ')):[w]});
  function score(title,body){title=title.toLowerCase();body=body.toLowerCase();var s=0;for(var i=0;i<G.length;i++){var b=0;G[i].forEach(function(w){var p=w.length<4?new RegExp('(^|[^a-z0-9])'+w.replace(/[^a-z0-9]/g,'\\$&')):null,t=p?p.test(title):title.indexOf(w)>-1,x=p?p.test(body):body.indexOf(w)>-1;b=Math.max(b,t?6:x?2:0)});if(!b)return 0;s+=b}return s}
  if(!W.length){h='<p class="pal-g">Quick actions</p>'+ACT.map(function(a){return row(a[2],'&rarr;',a[0],a[1])}).join('')+'<p class="pal-g">Strongest numbers</p>'+['Demand and lead generation','Landing pages and conversion rate','SEO','Lead scoring and sales handoff','Video and reels'].map(function(l){var s=SK.filter(function(x){return x[0]===l})[0];return row(abs(s[3]),esc(s[4]),s[0],esc(s[2]))}).join('')}
  else{var A=ACT.filter(function(a){return score(a[0],a[3])}),P=SK.map(function(s){return{s:score(s[0],s[2]+' '+s[4])+(W.length&&s[1].test(q)?5:0),r:s}}).filter(function(x){return x.s}).sort(function(a,b){return b.s-a.s}).slice(0,5),
      S=(IDX||[]).map(function(d){return{s:score(d.t,d.p+' '+d.x),r:d}}).filter(function(x){return x.s}).sort(function(a,b){return b.s-a.s}).slice(0,8);
    if(A.length)h+='<p class="pal-g">Actions</p>'+A.map(function(a){return row(a[2],'&rarr;',hl(a[0],W),a[1])}).join('');
    if(P.length)h+='<p class="pal-g">Proof</p>'+P.map(function(x){return row(abs(x.r[3]),esc(x.r[4]),hl(x.r[0],W),hl(x.r[2],W))}).join('');
    if(S.length)h+='<p class="pal-g">On the pages</p>'+S.map(function(x){var d=x.r,b=d.x,i=-1;G.some(function(g){return g.some(function(w){i=b.toLowerCase().indexOf(w);return i>-1})});var a=Math.max(0,i-36);if(a)a=b.indexOf(' ',a)+1;return row('/'+d.u,'&#8250;',hl(d.t,W),'<em>'+d.p+'</em> '+hl((a?'… ':'')+cut(b.slice(a),110),W))}).join('');
    if(!h)h='<p class="pal-none">Nothing on the site for that. It may still be a yes, so ask me.</p>'+row('https://wa.me/'+X.WA+'?text='+encodeURIComponent('Hi Abdel, do you have experience with '+q+'?'),'&rarr;','Ask on WhatsApp',esc('Do you have experience with '+q+'?'))}
  list.innerHTML=h;items=$$('a',list);items.forEach(function(a,i){a.id='pal-'+i;a.addEventListener('pointermove',function(){if(cur!==i)mark(i)})});cur=0;list.scrollTop=0;mark(0)}
function search(q){if(!pal)build();inp.value=q||'';draw(inp.value);X.open(pal,inp);X.track('search_use');
  if(!IDX)fetch('/find.json?v='+V).then(function(r){return r.json()}).then(function(j){IDX=j;if(inp.value)draw(inp.value)}).catch(function(){IDX=[]})}

/* ---------- live audit of this site ---------- */
function audit(root){if(root._busy)return;root._busy=1;var b=$('.au-run',root),out=$('.lv-out',root),F=Object.keys(X.pages),t0=performance.now(),D={},st={};b.disabled=true;b.textContent='Reading '+F.length+' pages';
  out.innerHTML='<div class="lv-prog" aria-hidden="true"><i></i></div>';var pr=$('.lv-prog i',out),done=0;
  function get(u){return fetch(u).then(function(r){return r.text().then(function(t){return{s:r.status,t:t}})}).catch(function(){return{s:0,t:''}})}
  Promise.all(F.map(function(f){return get('/'+(f==='index.html'?'':f)).then(function(r){st[f]=r.s;D[f]=new DOMParser().parseFromString(r.t,'text/html');done++;pr.style.width=done/F.length*80+'%'})}).concat([get('/robots.txt'),get('/sitemap.xml'),get('/llms.txt')])).then(function(R){
    var T=R.slice(-3),O=location.origin,n=0,ok=0,rows=[],titles={},descs={},links={},bad=[];
    F.forEach(function(f){var d=D[f];titles[d.title]=(titles[d.title]||0)+1;var m=$('meta[name=description]',d),c=m?m.content:'';descs[c]=(descs[c]||0)+1;
      $$('a[href]',d).forEach(function(a){var h=a.getAttribute('href');if(!h||/^(mailto|tel|javascript|https?:)/.test(h)&&h.indexOf(O)!==0)return;var u=new URL(h,O+'/'+f);if(u.origin===O)links[u.pathname+u.hash]=1})});
    function per(name,why,fn){var p=0,w=[];F.forEach(function(f){n++;if(fn(D[f],f)){p++;ok++}else w.push(X.pages[f])});rows.push([name,why,p+' of '+F.length,p===F.length,w])}
    function one(name,why,v,txt){n++;if(v)ok++;rows.push([name,why,txt||(v?'Yes':'No'),!!v,[]])}
    per('Every page opens','Returns 200, no redirects or errors',function(d,f){return st[f]===200});
    per('Title written for search','15 to 65 characters, one per page',function(d){var l=d.title.length;return l>=15&&l<=65&&titles[d.title]===1});
    per('Meta description','70 to 165 characters, one per page',function(d){var m=$('meta[name=description]',d),l=m?m.content.length:0;return l>=70&&l<=165&&descs[m.content]===1});
    per('One H1','Google and screen readers know the topic',function(d){return $$('h1',d).length===1});
    per('Canonical','Points to itself, full address',function(d,f){var c=$('link[rel=canonical]',d);return c&&/^https:/.test(c.getAttribute('href'))&&c.getAttribute('href').split('.io/')[1]===(f==='index.html'?'':f)});
    per('Structured data','JSON-LD that parses',function(d){var s=$$('script[type="application/ld+json"]',d);return s.length&&s.every(function(x){try{JSON.parse(x.textContent);return true}catch(e){return false}})});
    per('Images described and sized','Alt text, width and height on each one',function(d){return $$('main img',d).every(function(i){return i.hasAttribute('alt')&&i.hasAttribute('width')&&i.hasAttribute('height')})});
    per('Share card','Its own image and title on LinkedIn and WhatsApp',function(d){return $('meta[property="og:image"]',d)&&$('meta[property="og:title"]',d)});
    per('Content in the HTML','Readable by AI crawlers that skip JavaScript',function(d){var m=$('main',d);return m&&m.textContent.replace(/\s+/g,' ').length>1500});
    var extra=[],L=Object.keys(links),lo=0;L.forEach(function(k){var p=k.split('#'),f=p[0]==='/'?'index.html':p[0].slice(1);if(D[f]){if(!p[1]||D[f].getElementById(decodeURIComponent(p[1])))lo++;else bad.push(k)}else extra.push(p[0])});
    Promise.all(extra.map(function(u){return fetch(u,{method:'HEAD'}).then(function(r){if(r.ok)lo++;else bad.push(u)}).catch(function(){bad.push(u)})})).then(function(){
      n+=L.length;ok+=lo;rows.push(['Internal links and anchors','Each one leads to a real section',lo+' of '+L.length,lo===L.length,bad]);
      one('AI crawlers allowed','GPTBot, PerplexityBot and ClaudeBot in robots.txt',T[0].s===200&&!/Disallow:\s*\/\s*$/m.test(T[0].t),'Allowed');
      var inMap=F.filter(function(f){return T[1].t.indexOf('.io/'+(f==='index.html'?'<':f))>-1}).length;one('Sitemap','Lists every page',inMap===F.length,inMap+' of '+F.length);
      one('llms.txt','A plain summary for AI assistants',T[2].s===200&&T[2].t.length>500,'Found');
      pr.style.width='100%';var ms=performance.now()-t0,v=X.vitals(),good=function(x,m){return x==null?'':x<=m?' ok':' no'};
      out.innerHTML='<div class="lv-top"><div><b>'+ok+'<i>/'+n+'</i></b><span>checks passed</span></div><div><b>'+(ms/1000).toFixed(1)+'<i>s</i></b><span>to read the whole site</span></div><div class="lv-v'+good(v.lcp,2500)+'"><b>'+(v.lcp==null?'n/a':(v.lcp/1000).toFixed(1)+'<i>s</i>')+'</b><span>'+(v.lcp==null?'main content time. This browser does not report it':'main content shown on your visit. Good is 2.5 s or less')+'</span></div><div class="lv-v'+good(v.cls,.1)+'"><b>'+(v.cls==null?'n/a':v.cls.toFixed(2))+'</b><span>layout shift on your visit. Good is 0.1 or less</span></div></div><ul class="lv-rows">'+rows.map(function(r){return '<li class="'+(r[3]?'ok':'no')+'"><b>'+esc(r[0])+'</b><span>'+esc(r[1])+(r[4].length?'. Check: '+esc(r[4].slice(0,4).join(', ')):'')+'</span><em>'+r[2]+'</em></li>'}).join('')+'</ul>';
      root.dataset.ok=ok;root.dataset.n=n;b.disabled=false;b.textContent='Run it again';root._busy=0;X.track('site_audit',{ok:ok,total:n})})})}

window.PF={match:match,search:search,audit:audit,read:read,SK:SK,EX:EX};
})();
