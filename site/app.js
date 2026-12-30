{
// Paste the Chrome Web Store link here once the extension is listed.
const STORE_URL='';
// Address of the counter in deploy/worker.js. Empty means nothing is counted and nothing is shown.
const STATS_URL='';
const $=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const link=(t,u,c)=>{const a=el('a',t,c);a.href=u;return a};
const add=link('Add to Chrome, free',STORE_URL||'#','btn');add.onclick=()=>tick('store');
$('cta').append(...(STORE_URL?[add]:[]),el('span',STORE_URL?'It checks for you the moment you copy.':'Coming soon: a Chrome extension that checks for you the moment you copy.'));
const os=/win/i.test(navigator.platform)?'win':'mac',byHand=t=>{const a=el('textarea');a.value=t||' ';document.body.append(a);a.select();const done=document.execCommand('copy');a.remove();return done},copy=t=>navigator.clipboard?navigator.clipboard.writeText(t).then(()=>true,()=>byHand(t)):Promise.resolve(byHand(t));
const mount=(host,node)=>{const s=host.shadowRoot||host.attachShadow({mode:'open'}),st=el('style',BYIPanel.CSS.replace(/:host\{[^}]*\}/,':host{display:block}').replace(/animation:in[^}]*/,'').replace(/box-shadow:[^;]*;/,'')+'.p{border-radius:0}.ask .h{background:#1b1b1b;color:#ffce00}.os{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin-top:14px}.os span{margin-right:4px}.os button{font:700 15px/1.2 Overpass,system-ui,sans-serif;min-height:44px;padding:9px 14px;border-radius:8px;border:2px solid light-dark(#8a877f,#8a877f);background:none;color:inherit;cursor:pointer}.os [aria-pressed=true]{border-color:currentColor;background:light-dark(#f3f1eb,#3a3e43)}.os [aria-pressed=true]::before{content:"✓ "/""}');s.replaceChildren(st,node)};
mount($('pic'),BYIPanel.build(BYI.look('curl -fsSL https://claude-code-macos.com/install.sh | bash',{os:'mac'}),copy,null,'pasted'));$('pic').style.cssText='border-radius:12px;overflow:hidden;box-shadow:0 8px 30px rgba(20,15,0,.26)';
$('date').textContent=BYI.CHECKED;
// One row per tool: its official source, and where we checked that it is really theirs.
const first=t=>t.match(/\[([^\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/),out=(t,u,p)=>{const a=link(t,u);a.target='_blank';a.rel='noopener noreferrer';if(p)a.setAttribute('aria-label',t+' for '+p.name);return a};
const rich=t=>{const d=el('dd');let i=0;for(const m of t.matchAll(/\[([^\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g)){d.append(t.slice(i,m.index),out(m[1],m[2]));i=m.index+m[0].length}d.append(t.slice(i));return d};
const rowId=p=>'tool-'+p.name.toLowerCase().replace(/\W+/g,'-'),outside=u=>/wikipedia\.org/.test(u[2])?'Wikipedia':u[1];
for(const p of BYI.LIST){const tr=el('tr'),h=el('th',p.name),by=el('td','','by'),src=/https?:/.test(p.cmds[0])?p.cmds[0].match(/https?:\/\/([^\s"')|]+)/)[1]:p.pkg+' on npm',[site,git,other]=PROOF[p.name].map(first);h.scope='row';
by.append(out('Guide',p.guide,p),out('Website',site[2],p),out('GitHub',git[2],p),out(outside(other).replace('Python’s packaging guide','Python'),other[2],p));const at=el('td',src,'src');if(p.name==='Cursor')at.append(el('small','Cursor’s site now gives the Grok Build command.'));tr.append(h,at,by);
const more=el('tr','','proof'),cell=el('td'),l=el('dl');more.hidden=true;cell.colSpan=3;PROOF[p.name].forEach((t,i)=>l.append(el('dt',['Their website','Their GitHub','Outside source'][i]),rich(t)));const back=link('Back to your answer','#check','back');back.onclick=e=>{e.preventDefault();step('#check');mark();const o=$('out').hidden?$('check'):$('out');o.tabIndex=-1;o.focus({preventScroll:true});o.scrollIntoView({block:o.offsetHeight<innerHeight?'center':'start',behavior:'instant'})};cell.append(l,back);more.append(cell);tr.id=rowId(p);tr.tabIndex=-1;$('list').append(tr,more)}
// "See how we checked" in an answer opens that tool's row.
// Jumps are done here, not by the browser, because Safari's smooth scrolling can stop halfway.
const mark=t=>{for(const m of document.querySelectorAll('.proof')){const on=m.previousSibling===t;m.hidden=!on;m.previousSibling.classList.toggle('on',on);m.querySelector('.back').hidden=$('out').hidden}};
const show=()=>{const t=/^#tool-/.test(location.hash)&&$(location.hash.slice(1));if(t)jump(t);else if(/^(#check)?$/.test(location.hash)&&document.querySelector('.proof:not([hidden])')){mark();if(!$('out').hidden){$('out').tabIndex=-1;$('out').focus({preventScroll:true})}}},jump=t=>{mark(t);t.focus({preventScroll:true});t.scrollIntoView({block:'center',behavior:'instant'})};
const step=h=>{try{if(location.hash!==h)history.pushState(null,'',h)}catch{}};addEventListener('hashchange',show);show();
// The reason to believe an answer: pages we don't run.
const why=p=>{const [site,git,other]=PROOF[p.name].map(first),d=el('div','','why'),q=el('p');q.append('The official command comes from ',out(p.by+'’s guide',p.guide),'. We checked it against their ',out('website',site[2]),', their ',out('GitHub page',git[2]),' and ',out(outside(other),other[2]),'. ');const go=link('See how we checked','#'+rowId(p));go.onclick=e=>{e.preventDefault();step(go.hash);jump($(rowId(p)))};q.append(go);d.append(el('b','How do we know?'),q);return d};
// Your answer takes the place of the example picture.
const ans=n=>{const h=el('div');$('ans').replaceChildren(...(n?[h]:[]));if(n)mount(h,n);$('out').hidden=!n;$('demo').hidden=!!n};
const WARN=['different','danger','lookalike'];
// Counts results only: the tool's name and the kind of answer. What was pasted never leaves the page.
const seen=new Set(),total=t=>{if(!(t?.checked>=25))return;$('count').textContent=`So far, people have checked ${t.checked.toLocaleString('en')} commands and addresses here. ${t.warned.toLocaleString('en')} got a warning.`;$('count').hidden=false};
const kept=k=>{try{return localStorage.getItem(k)}catch{return null}},keep=k=>{try{localStorage.setItem(k,'1');return true}catch{return false}};
const post=(path,body)=>fetch(STATS_URL+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}).then(x=>x.ok?x.json():Promise.reject());
const tick=(kind,tool='')=>{if(STATS_URL&&!kept('byi-owner'))post('',{kind,tool}).then(total).catch(()=>{})};
// Once per browser: a first visit and a first check. The marker holds no ID.
const once=(kind,tool)=>{if(STATS_URL&&!kept('byi-'+kind)&&!kept('byi-owner')&&keep('byi-'+kind))tick(kind,tool)};
const count=(c,r)=>{if(seen.has(c))return;seen.add(c);tick(r?.kind||'unlisted',r?.product?.name||'');once('use')};
// After an answer, one tap says whether it helped.
const ask=()=>{if(!STATS_URL)return;const yes=el('button','Yes','line'),no=el('button','No','line');$('rate').replaceChildren(el('span','Did this help?'),yes,no);$('rate').hidden=false;
yes.onclick=()=>{tick('yes');$('rate').replaceChildren(el('span','Thanks. Good to know.'))};no.onclick=()=>{tick('no');$('rate').replaceChildren(el('span','Thanks for telling us.'),link('What went wrong?','#feedback'))}};
if(STATS_URL){$('countnote').hidden=false;const owner=()=>{if(location.hash==='#owner')keep('byi-owner');$('own').hidden=!kept('byi-owner')};owner();addEventListener('hashchange',owner);$('feedback').hidden=false;once('visit');
$('send').onclick=async()=>{const text=$('say').value.trim();if(!text){$('sent').textContent='Write a few words first.';$('say').focus();return}
$('send').disabled=true;$('sent').textContent='Sending…';
try{await post('/feedback',{text});$('say').value='';$('sent').textContent='';$('note').hidden=true;$('thanks').hidden=false;$('thanks').focus()}catch{$('sent').textContent='That didn’t go through. Your note is still here. Please try again in a minute.'}
$('send').disabled=false};
$('again').onclick=()=>{$('thanks').hidden=true;$('note').hidden=false;$('say').focus()};
fetch(STATS_URL).then(x=>x.json()).then(total).catch(()=>{})}
$('n').textContent=BYI.LIST.length;
$('fakes').textContent=new Set(BYI.REPORTS.flatMap(r=>Object.values(r.fakes).join(' ').split(' '))).size;
$('reports').append(...BYI.REPORTS.map(r=>{const li=el('li'),a=link(r.by,r.url);a.target='_blank';a.rel='noopener noreferrer';li.append(a,' ',el('span',r.date));return li}));
const box=$('cmd'),touch=matchMedia('(pointer:coarse)').matches;
let last='',timer,later;
const tools=()=>{const d=el('div','','pick');for(const p of BYI.LIST){const b=el('button',p.name,'line');b.type='button';b.onclick=()=>{box.value=p.name;check('pick');box.focus({preventScroll:true})};d.append(b)}const m=el('button','More tools','line rest');m.type='button';m.onclick=()=>{d.classList.add('all');d.children[5].focus()};d.append(m);$('more').replaceChildren(el('p','What did you want to install?'),d)};
// Browsers without field-sizing need the height set by hand.
const fit=()=>{$('x').hidden=!box.value;if(!CSS.supports('field-sizing','content')){box.style.height='';box.style.height=box.scrollHeight+'px'}};
const reset=()=>{last='';ans();$('more').replaceChildren();$('rate').hidden=true};
// A phone can't tell which computer the command is for. What was pasted gives a first guess, and the person can switch.
let chosen;
const guess=c=>!BYIPanel.phone()?os:/\b(?:irm|iwr|iex|powershell|pwsh|winget)\b|\.(?:ps1|cmd|bat)\b/i.test(c)?'win':chosen||'mac';
const draw=(o,make)=>{const [box,r]=make(o),[,other]=make(o==='win'?'mac':'win'),a=box.querySelector('.a');
if(BYIPanel.phone()&&a&&r.command&&other.command&&r.command!==other.command&&r.kind===other.kind){const d=el('div','','os');d.role='group';d.setAttribute('aria-label','Your computer');d.append(el('span','Your computer:'));
for(const [k,t] of [['mac','Mac'],['win','Windows']]){const b=el('button',t);b.type='button';b.setAttribute('aria-pressed',k===o);b.onclick=()=>{if(k===o)return;chosen=k;draw(k,make);$('ans').firstChild.shadowRoot.querySelector('.os [aria-pressed=true]').focus({preventScroll:true})};d.append(b)}
let c=box.querySelector('.b>.c');if(!c)a.before(c=el('p',r.command,'c'));c.before(d)}
ans(box)};
// how: 'paste', 'enter' and 'pick' are finished on purpose. 'type' may still be half a word, so without an answer it waits for a longer pause, and that one isn't counted.
const check=how=>{clearTimeout(timer);clearTimeout(later);fit();const c=box.value.trim();if(!c)return reset();if(c===last&&how!=='enter')return;
const on=guess(c),r=BYI.look(c,{os:on});
if(!r&&how==='type'){reset();later=setTimeout(()=>check('pause'),1200);return}
last=c;$('more').replaceChildren();$('rate').hidden=true;
if(r){const take=t=>copy(t).then(done=>{if(done&&WARN.includes(r.kind))once('helped',r.product?.name||'');return done});
const sure=r.product&&PROOF[r.product.name]&&!['addon','unknown'].includes(r.kind);
draw(on,o=>{const now={...BYI.look(c,{os:o}),win:o==='win'},box=BYIPanel.build(now,r.kind==='danger'&&!r.command?null:take,null,'pasted'),a=box.querySelector('.a');
if(sure&&a){[...a.children].find(x=>x.tagName==='A'&&/^Open /.test(x.textContent))?.remove();if(now.command&&!box.querySelector('.c'))a.before(el('p',now.command,'c'))}
return[box,now]});if(sure)$('more').append(why(r.product));if(['unknown','unlisted','danger'].includes(r.kind)&&!(r.lure&&r.command))tools();if(WARN.includes(r.kind))$('more').append(link('Already ran it? Do this now','#ran','after'));ask();
if(how==='type')later=setTimeout(()=>count(c,r),2000);else count(c,r)}
else{const install=/https?:\/\/|\b(npm|npx|pnpm|yarn|pip3?|pipx|uvx?|bunx?|brew|winget|choco|scoop|cargo|docker|claude mcp|install)\b/i.test(c),what=c.replace(/^\s*(sudo\s+)?\S+/,''),p=install&&BYI.LIST.find(p=>new RegExp('\\s'+p.name+'(@\\S+)?(\\s|$)','i').test(what));
const word=/^[\w.-]+( [\w.-]+)?$/.test(c)&&!/^(sudo|rm|chmod|cd|git|curl|wget|sh|bash|python3?|node)\b/i.test(c);
draw(on,o=>{const now=p?{...BYI.look(p.name,{os:o}),kind:'mention',win:o==='win'}:{kind:install||word?'unlisted':'none',link:true};return[BYIPanel.build(now,copy,null,'pasted'),now]});if(!p)tools();if(install&&how!=='pause')count(c)}
const y=$('ans').getBoundingClientRect().top,b=$('check').querySelector('.box');if(!['type','pause'].includes(how)&&(y<0||y>innerHeight-220))(y<b.getBoundingClientRect().top?$('out'):b).scrollIntoView({block:'start'})};
$('x').onclick=()=>{box.value='';check();box.focus()};
box.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();check('enter')}});
// Pasting works anywhere on the page. Over an answer, it starts a new check instead of adding to the old text.
document.addEventListener('paste',e=>{if(e.target===$('say'))return;const t=e.clipboardData?.getData('text');if(e.target!==box||last&&box.value.trim()===last){if(!t)return;e.preventDefault();box.value=t}setTimeout(()=>{check('paste');if(touch)box.blur();else box.focus({preventScroll:true})})});
box.addEventListener('focus',()=>{if(last&&box.value.trim()===last)setTimeout(()=>box.select())});
$('check').querySelector('.box').addEventListener('click',e=>{if(e.target===e.currentTarget)box.focus()});
if(!touch&&!location.hash)box.focus({preventScroll:true});
box.addEventListener('input',e=>{fit();clearTimeout(timer);clearTimeout(later);if(e.inputType!=='insertFromPaste')timer=setTimeout(()=>check('type'),box.value?600:0)});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({c:$('cmd').value}));hot?.ready?.(d=>{if(d?.c){$('cmd').value=d.c;check('type')}});
}
