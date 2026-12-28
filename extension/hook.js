// Runs in the page. Sees what a site's own Copy button really puts on the clipboard.
(() => {
  const tell = t => { if (typeof t === 'string' && t) document.dispatchEvent(new CustomEvent('byi-copy', { detail: t })); };
  const wrap = (proto, name, before) => {
    const orig = proto?.[name];
    if (!orig) return;
    proto[name] = function (...a) { try { before(...a); } catch {} return orig.apply(this, a); };
  };
  wrap(self.Clipboard?.prototype, 'writeText', t => tell(String(t)));
  wrap(self.Clipboard?.prototype, 'write', items => { for (const i of items) if (i.types.includes('text/plain')) i.getType('text/plain').then(b => b.text()).then(tell).catch(() => {}); });
  wrap(self.DataTransfer?.prototype, 'setData', (type, t) => { if (/^text(\/plain)?$/i.test(type) && /^(copy|cut)$/.test(self.event?.type || '')) tell(String(t)); });
})();
