// The answer: one sentence, one comparison, one next step.
(root => {
  const CSS = `
  :host{all:initial!important;display:block!important;position:fixed!important;inset:16px 16px auto auto!important;overflow:visible!important;width:min(380px,calc(100vw - 32px))!important;color-scheme:light dark!important;z-index:2147483647!important}
  *{box-sizing:border-box}
  .p{font:500 15px/1.5 Overpass,system-ui,sans-serif;background:light-dark(#fff,#202225);color:light-dark(#1b1b1b,#f1f0ec);border-radius:12px;overflow:auto;max-height:calc(100vh - 32px);box-shadow:0 10px 34px rgba(0,0,0,.28);animation:in .28s cubic-bezier(.2,.9,.2,1)}
  @keyframes in{from{transform:translateY(-10px);opacity:0}}
  @media(prefers-reduced-motion:reduce){.p{animation:none}}
  .h{display:flex;gap:10px;align-items:flex-start;padding:14px 12px 14px 16px;font-weight:700;font-size:17px;line-height:1.3}
  .h svg{flex:none;width:22px;height:22px;margin-top:1px}.h span{flex:1}
  .stop .h{background:#b80f27;color:#fff}.ok .h{background:#00607a;color:#fff}.ask .h{background:#ffce00;color:#1b1b1b}
  .x{all:unset;cursor:pointer;width:32px;height:32px;margin:-5px -2px -5px 0;display:grid;place-items:center;border-radius:6px}
  .b{padding:14px 16px 16px}.b p{margin:0}
  dl{margin:12px 0 0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px}
  dt{color:light-dark(#595959,#b3b1aa)}dd{margin:0;font-weight:700;overflow-wrap:anywhere}
  .c{margin-top:10px!important;padding:9px 11px;border-radius:7px;background:light-dark(#f3f1eb,#2c2f33);font:500 13px/1.5 ui-monospace,Menlo,Consolas,monospace;overflow-wrap:anywhere}
  .bad{color:light-dark(#b80f27,#ff8b8f)}
.k{margin-top:12px!important;color:light-dark(#595959,#b3b1aa)}
  .a{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;margin-top:16px}
  .a button{font:700 15px/1.2 Overpass,system-ui,sans-serif;min-height:42px;padding:9px 16px;border-radius:8px;border:0;background:light-dark(#1b1b1b,#f1f0ec);color:light-dark(#fff,#1b1b1b);cursor:pointer}
  .a a,.a .t{all:unset;cursor:pointer;font-weight:700;text-decoration:underline;text-underline-offset:4px;min-height:42px;display:inline-flex;align-items:center}
  :focus-visible{outline:3px solid #0a7ea4!important;outline-offset:2px}`;
  const I = { stop: 'M7 7l10 10M17 7L7 17', ok: 'M6 12.5l4 4 8-9', ask: 'M12 6.5v7M12 17.2v.3' };
  const icon = t => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = `<circle cx="12" cy="12" r="10.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="${I[t]}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`; return s; };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  // A phone or tablet has no terminal. An iPad calls itself a Mac, but a Mac has no touch screen.
  const phone = () => /android|iphone|ipad|ipod/i.test(navigator.userAgent) || /mac/i.test(navigator.platform) && navigator.maxTouchPoints > 1;
  // Homebrew and Rust list no Windows command, so say who theirs is for. A phone can't tell which computer it's for, so it always says so.
  const shell = c => /\|\s*(?:sudo\s+)?(?:ba|z)?sh\b|^\/bin\/bash\b/.test(c || '');
  const unix = r => shell(r.command) && !r.product?.cmds.some(c => /\birm\b|^(?:npm|winget) /.test(c)) && (phone() || /win/i.test(navigator.platform));
  function build(r, write, close, verb = 'copied') {
    const w = BYI.say(r), box = el('div', 'p ' + w.tone), h = el('div', 'h'), b = el('div', 'b');
    box.setAttribute('role', w.tone === 'stop' ? 'alert' : 'status');
    h.append(icon(w.tone), el('span', '', w.head));
    if (close) { const x = el('button', 'x'); x.setAttribute('aria-label', 'Close'); x.innerHTML = '<svg viewBox="0 0 24 24" style="width:16px;height:16px;margin:0"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'; x.onclick = close; h.append(x); }
    b.append(el('p', '', w.line)); if (unix(r)) b.append(el('p', 'k', 'The official command is for Mac and Linux.'));
    // Someone who chose a version or an option can see at a glance what the guide says instead.
    if (['changed', 'name'].includes(r.kind) && r.command) { if (r.kind === 'changed') b.append(el('p', 'k', 'The guide says')); b.append(el('p', 'c', r.command)); }
    if (!['official', 'site', 'changed', 'name'].includes(r.kind) && !r.link && (r.pasted || r.official)) {
      const d = el('dl');
      if (r.pasted) d.append(el('dt', '', r.added ? 'Added' : 'You ' + verb), el('dd', w.tone === 'stop' ? 'bad' : '', r.pasted));
      if (r.official && !['changed', 'page', 'site', 'shared', 'addon'].includes(r.kind)) d.append(el('dt', '', 'Official'), el('dd', '', r.official));
      b.append(d);
    }
    if (r.kind !== 'official' && write) {
      const a = el('div', 'a'), go = el('button', '', r.command ? 'Copy the official command' : r.kind === 'danger' ? 'Clear what I ' + verb : '');
      go.onclick = async () => {
        if (!await write(r.command || '')) { go.textContent = 'Your browser blocked that'; if (r.command && !b.querySelector('.c')) a.before(el('p', 'c', r.command)); return; }
        // The old warning would be confusing now, so say what the person has and what to do with it.
        box.className = 'p ok'; h.firstChild.replaceWith(icon('ok')); h.children[1].textContent = r.command ? 'You now have the official command' : 'Cleared';
        b.replaceChildren(el('p', '', r.command ? `${phone() ? `Send it to your ${unix(r) ? 'Mac or Linux ' : ''}computer, then paste it` : 'Paste it'} into ${/^(?:irm|&|powershell|winget)/i.test(r.command) || r.win && !shell(r.command) ? 'PowerShell' : unix(r) && !phone() ? 'Terminal on a Mac or Linux computer' : 'Terminal'} and press Enter.` : 'There’s nothing left to paste. You can close that page.'));
        if (r.command) b.append(el('p', 'c', r.command));
        // The button is gone, so keep the keyboard's place here.
        box.tabIndex = -1; box.focus({ preventScroll: true });
      };
      if (go.textContent) a.append(go);
      const shop = r.kind === 'addon' && /^(?:@[\w.-]+\/)?[\w.-]+$/.test(r.pasted) ? (/\b(?:pip3?|pipx|uv|uvx)\b/i.test(r.text) ? ['PyPI', 'https://pypi.org/project/'] : /\bcargo\b/i.test(r.text) ? ['crates.io', 'https://crates.io/crates/'] : ['npm', 'https://www.npmjs.com/package/']) : null;
      if (r.product) { const g = el('a', '', shop ? `See who made it on ${shop[0]}` : `Open ${r.product.by}’s guide`); g.href = shop ? shop[1] + r.pasted : r.product.guide; g.target = '_blank'; g.rel = 'noopener noreferrer'; a.append(g); }
      if (a.children.length) b.append(a); if (r.report && !r.product) b.append(el('p', '', 'Find the maker’s website yourself, not through an ad or a link someone sent you.')), b.lastChild.style.marginTop = '12px';
    }
    box.append(h, b);
    return box;
  }

  let host, timer, guard, esc;
  // Mild notes leave by themselves so they don't get in the way. Real warnings stay until they're closed.
  const STAY = { official: 5000, changed: 12000, addon: 12000 };
  function show(r, write, dismissed) {
    host?.remove(); clearTimeout(timer); clearInterval(guard); removeEventListener('keydown', esc, true);
    host = document.createElement('before-you-install');
    const s = host.attachShadow({ mode: 'closed' }), st = el('style', '', CSS), me = host;
    const close = () => { me.remove(); clearTimeout(timer); clearInterval(guard); removeEventListener('keydown', esc, true); };
    const closed = () => { close(); dismissed?.(); };
    // Everything outside an open modal window can't be clicked, so the panel goes inside it.
    const place = () => { const d = document.querySelectorAll('dialog:modal'); (d[d.length - 1] || document.documentElement).append(me); try { me.popover = 'manual'; me.showPopover(); } catch {} };
    s.append(st, build(r, async t => { const done = await write(t); if (done) { dismissed?.(); clearInterval(guard); setTimeout(close, 12000); } return done; }, closed));
    place();
    addEventListener('keydown', esc = e => { if (e.isTrusted && e.key === 'Escape') closed(); }, true);
    // If the page removes or covers a warning, put it back a few times. The icon keeps its mark either way.
    let tries = 0;
    if (r.kind !== 'official') guard = setInterval(() => {
      const b = me.getBoundingClientRect();
      if (me.isConnected && me.getRootNode().elementFromPoint(b.x + b.width / 2, b.y + 20) === me) return;
      if (++tries > 5) return clearInterval(guard);
      me.remove(); place();
    }, 700);
    const leave = () => { clearTimeout(timer); if (STAY[r.kind]) timer = setTimeout(close, STAY[r.kind]); };
    leave();
    me.addEventListener('pointerenter', () => clearTimeout(timer)); me.addEventListener('pointerleave', leave);
    me.addEventListener('focusin', () => clearTimeout(timer)); me.addEventListener('focusout', leave);
  }
  root.BYIPanel = { phone, show, build, icon, CSS };
})(globalThis);
