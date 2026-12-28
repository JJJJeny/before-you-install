{
// Paste the Chrome Web Store link here once the extension is listed.
const STORE_URL='';
// Address of the counter in deploy/worker.js. Empty means nothing is counted and nothing is shown.
const STATS_URL='';
const $=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const link=(t,u,c)=>{const a=el('a',t,c);a.href=u;return a};
const add=link('Add to Chrome, free',STORE_URL||'#','btn');add.onclick=()=>tick('store');
if(STORE_URL)$('cta').append(add);
const os=/win/i.test(navigator.platform)?'win':'mac',byHand=t=>{const a=el('textarea');a.value=t||' ';document.body.append(a);a.select();const done=document.execCommand('copy');a.remove();return done},copy=t=>navigator.clipboard?navigator.clipboard.writeText(t).then(()=>true,()=>byHand(t)):Promise.resolve(byHand(t));
const mount=(host,node)=>{const s=host.shadowRoot||host.attachShadow({mode:'open'}),st=el('style',BYIPanel.CSS.replace(/:host\{[^}]*\}/,':host{display:block}').replace(/animation:in[^}]*/,'').replace(/box-shadow:[^;]*;/,'border:1px solid #dcdad3;'));s.replaceChildren(st,node)};
$('date').textContent=BYI.CHECKED;
const rich=t=>{const p=el('dd');let i=0;for(const m of t.matchAll(/\[([^\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g)){p.append(t.slice(i,m.index));const a=link(m[1],m[2]);a.target='_blank';a.rel='noopener noreferrer';p.append(a);i=m.index+m[0].length}p.append(t.slice(i));return p};
for(const p of BYI.LIST){const d=el('details'),s=el('summary'),src=/https?:/.test(p.cmds[0])?p.cmds[0].match(/https?:\/\/([^\s"')|]+)/)[1]:p.pkg+' on npm';s.append(el('b',p.name),el('span',src));
const l=el('dl');PROOF[p.name].forEach((t,i)=>l.append(el('dt',['Their website','Their GitHub','Someone else'][i]),rich(t)));const g=link('Open '+p.by+'’s guide',p.guide);g.target='_blank';g.rel='noopener noreferrer';const q=el('p');q.append(g);d.append(s,l,q);$('list').append(d)}
const ans=n=>{const h=el('div');$('ans').replaceChildren(...(n?[h]:[]));if(n)n.className==='note'?h.append(n):mount(h,n)};
const note=t=>ans(el('p',t,'note'));
$('names').textContent=BYI.LIST.map(p=>p.name).join(', ')+'.';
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
$('reports').append('The reports: ',...BYI.REPORTS.flatMap((r,i)=>{const a=link(r.by+', '+r.date,r.url);a.target='_blank';a.rel='noopener noreferrer';return i?['; ',a]:[a]}),'.');
const box=$('cmd'),touch=matchMedia('(pointer:coarse)').matches;
let last='',timer,later;
const tools=()=>{const d=el('div','','pick');for(const p of BYI.LIST){const b=el('button',p.name,'line');b.type='button';b.onclick=()=>{box.value=p.name;check('pick');box.focus({preventScroll:true})};d.append(b)}$('more').replaceChildren(el('p','What did you want to install?'),d)};
// Browsers without field-sizing need the height set by hand.
const fit=()=>{$('x').hidden=!box.value;if(!CSS.supports('field-sizing','content')){box.style.height='';box.style.height=box.scrollHeight+'px'}};
const reset=()=>{last='';ans();$('more').replaceChildren();$('rate').hidden=true};
// how: 'paste', 'enter' and 'pick' are finished on purpose. 'type' may still be half a word, so without an answer it waits for a longer pause, and that one isn't counted.
const check=how=>{clearTimeout(timer);clearTimeout(later);fit();const c=box.value.trim();if(!c)return reset();if(c===last&&how!=='enter')return;
const r=BYI.look(c,{os});
if(!r&&how==='type'){reset();later=setTimeout(()=>check('pause'),1200);return}
last=c;$('more').replaceChildren();$('rate').hidden=true;
if(r){const take=t=>copy(t).then(done=>{if(done&&WARN.includes(r.kind))once('helped',r.product?.name||'');return done});
ans(BYIPanel.build(r,r.kind==='danger'?null:take,null,'pasted'));if(WARN.includes(r.kind))$('more').append(link('Already ran it? Do this now','#ran'));else if(['unknown','unlisted'].includes(r.kind))tools();ask();
if(how==='type')later=setTimeout(()=>count(c,r),2000);else count(c,r)}
else if(/https?:\/\/|\b(npm|npx|pnpm|yarn|pip3?|pipx|uvx?|bunx?|brew|winget|choco|scoop|cargo|docker|claude mcp|install)\b/i.test(c)){const what=c.replace(/^\s*(sudo\s+)?\S+/,''),p=BYI.LIST.find(p=>new RegExp('\\s'+p.name+'(@\\S+)?(\\s|$)','i').test(what));note(p?`This mentions ${p.name}, but it isn’t an official command we know. Pick ${p.name} below to get that one.`:'This isn’t one of the tools we know, so we can’t say if it’s real.');tools();if(how!=='pause')count(c)}
else{note(/^[\w.-]+( [\w.-]+)?$/.test(c)?'We don’t know this one.':'This doesn’t look like a command or a link.');tools()}
const y=$('ans').getBoundingClientRect();if(!['type','pause'].includes(how)&&(y.top<80||y.top>innerHeight-220))$('check').querySelector('.box').scrollIntoView({block:'start'})};
$('x').onclick=()=>{box.value='';check();box.focus()};
box.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();check('enter')}});
// Pasting works anywhere on the page. Over an answer, it starts a new check instead of adding to the old text.
document.addEventListener('paste',e=>{if(e.target===$('say'))return;const t=e.clipboardData?.getData('text');if(e.target!==box||last&&box.value.trim()===last){if(!t)return;e.preventDefault();box.value=t}setTimeout(()=>{check('paste');if(touch)box.blur();else box.focus({preventScroll:true})})});
box.addEventListener('focus',()=>{if(last&&box.value.trim()===last)setTimeout(()=>box.select())});
$('check').querySelector('.box').addEventListener('click',e=>{if(e.target===e.currentTarget)box.focus()});
if(!touch&&!location.hash)box.focus({preventScroll:true});
// A link to a folded part opens it.
const open=()=>{const d=location.hash.length>1&&$(location.hash.slice(1));if(d?.tagName==='DETAILS'){d.open=true;d.scrollIntoView({block:'start'})}};open();addEventListener('hashchange',open);document.addEventListener('click',e=>{if(e.target.closest?.('a[href^="#"]'))setTimeout(open)});
box.addEventListener('input',e=>{fit();clearTimeout(timer);clearTimeout(later);if(e.inputType!=='insertFromPaste')timer=setTimeout(()=>check('type'),box.value?600:0)});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({c:$('cmd').value}));hot?.ready?.(d=>{if(d?.c){$('cmd').value=d.c;check('type')}});
}
