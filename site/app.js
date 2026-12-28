{
// Paste the Chrome Web Store link here once the extension is listed.
const STORE_URL='';
// Address of the counter in deploy/worker.js. Empty means nothing is counted and nothing is shown.
const STATS_URL='';
const $=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const link=(t,u,c)=>{const a=el('a',t,c);a.href=u;return a};
const add=link('Add to Chrome, free',STORE_URL||'#','btn');add.onclick=()=>tick('store');
$('cta').append(...(STORE_URL?[add,link('Check a command','#check')]:[link('Check a command','#check','btn'),el('span','Coming soon to the Chrome Web Store')]));
const os=/win/i.test(navigator.platform)?'win':'mac',byHand=t=>{const a=el('textarea');a.value=t||' ';document.body.append(a);a.select();const done=document.execCommand('copy');a.remove();return done},copy=t=>navigator.clipboard?navigator.clipboard.writeText(t).then(()=>true,()=>byHand(t)):Promise.resolve(byHand(t));
const mount=(host,node)=>{const s=host.shadowRoot||host.attachShadow({mode:'open'}),st=el('style',BYIPanel.CSS.replace(/:host\{[^}]*\}/,':host{display:block}').replace(/animation:in[^}]*/,''));s.replaceChildren(st,node)};
mount($('pic'),BYIPanel.build(BYI.compare('curl -fsSL https://claude-code-macos.com/install.sh | bash',{os:'mac'}),copy));
$('date').textContent=BYI.CHECKED;
const rich=t=>{const p=el('dd');let i=0;for(const m of t.matchAll(/\[([^\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g)){p.append(t.slice(i,m.index));const a=link(m[1],m[2]);a.target='_blank';a.rel='noopener noreferrer';p.append(a);i=m.index+m[0].length}p.append(t.slice(i));return p};
for(const p of BYI.LIST){const d=el('details'),s=el('summary'),src=/https?:/.test(p.cmds[0])?p.cmds[0].match(/https?:\/\/([^\s"')|]+)/)[1]:p.pkg+' on npm';s.append(el('b',p.name),el('span',src));
const l=el('dl');PROOF[p.name].forEach((t,i)=>l.append(el('dt',['Their website','Their GitHub','Someone else'][i]),rich(t)));const g=link('Open '+p.by+'’s guide',p.guide);g.target='_blank';g.rel='noopener noreferrer';const q=el('p');q.append(g);d.append(s,l,q);$(p.base?'base':'list').append(d)}
const ans=n=>{const h=el('div');$('ans').replaceChildren(h);if(n.className==='empty')h.append(n);else mount(h,n)};
const note=t=>{const d=el('div','','empty');d.append(el('p',t));ans(d)};
const names=l=>l.map(p=>p.name).join(', ').replace(/, ([^,]*)$/,' and $1');
const known=()=>$('more').replaceChildren(el('p','We check '+names(BYI.LIST)+'.'));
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
const ask=()=>{if(!STATS_URL)return;const yes=el('button','Yes'),no=el('button','No');$('rate').replaceChildren(el('span','Did this help?'),yes,no);$('rate').hidden=false;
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
const check=()=>{const c=$('cmd').value.trim();$('more').replaceChildren();if(!c){note('Paste a command first, then press Check it.');$('cmd').focus();return}
const r=BYI.look(c,{os});$('rate').hidden=true;if(r){const take=t=>copy(t).then(done=>{if(done&&WARN.includes(r.kind))once('helped',r.product?.name||'');return done});
ans(BYIPanel.build(r,r.kind==='danger'?null:take,null,'pasted'));if(WARN.includes(r.kind))$('more').replaceChildren(link('Already ran it? Do this now','#ran'));ask();if(['unknown','unlisted'].includes(r.kind))known();count(c,r)}
else if(/https?:\/\/|\b(npm|npx|pnpm|yarn|pip3?|pipx|uvx?|bunx?|brew|winget|choco|scoop|cargo|docker|claude mcp|install)\b/i.test(c)){const what=c.replace(/^\s*(sudo\s+)?\S+/,''),p=BYI.LIST.find(p=>new RegExp('\\s'+p.name+'(@\\S+)?(\\s|$)','i').test(what));if(p)note(`This mentions ${p.name}, but it isn’t one of the official commands we know, so we can’t say if it’s real. Type “${p.name}” above to see the official one.`);else{note('This one isn’t on our list, so we can’t say if it’s real. Find it on the maker’s own website before you run it.');known()}count(c,null);ask()}
else{note('This doesn’t look like an install command or a web address, so we can’t check it. Try the tool’s name, like “Codex”.')}
const y=$('ans').getBoundingClientRect().top;if(innerWidth<861||y<80||y>innerHeight-160)$('ans').scrollIntoView({block:'start'})};
$('go').onclick=check;$('cmd').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))check()});$('cmd').addEventListener('paste',()=>setTimeout(check));
const hot=window.claude?.hot;hot?.snapshot?.(()=>({c:$('cmd').value}));hot?.ready?.(d=>{if(d?.c)$('cmd').value=d.c});
}
