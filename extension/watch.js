// Compares each copy with the official list. No storage, no network.
(() => {
  const os = /win/i.test(navigator.userAgentData?.platform || navigator.platform) ? 'win' : 'mac';
  let mine = false, warned = false;
  const tell = async m => { try { return await chrome.runtime.sendMessage(m); } catch {} };
  const small = () => self !== top && (innerWidth < 340 || innerHeight < 340);
  const show = (r, text, title) => {
    const tone = BYI.say(r).tone, up = small();
    tell({ warn: tone === 'stop' ? '!' : tone === 'ask' ? '?' : '', clear: tone === 'ok', show: up, text, title });
    if (!up) BYIPanel.show(r, write, () => tell({ clear: true }));
  };
  const write = async t => {
    mine = true;
    try {
      if (!(navigator.clipboard && await navigator.clipboard.writeText(t).then(() => true, () => false))) { const a = document.createElement('textarea'); a.value = t || ' '; document.documentElement.append(a); a.select(); const done = document.execCommand('copy'); a.remove(); return done; }
      return true;
    } catch { return false; } finally { mine = false; }
  };
  const check = text => {
    if (mine) return;
    const r = BYI.compare(text, { title: document.title, os });
    if (!r) return;
    // A page can fake the byi-copy event. After a warning, only a new click or key press by the person can lead to an "official" answer.
    if (r.kind !== 'official') warned = true;
    else if (warned || !navigator.userActivation?.isActive) return;
    if (r.kind !== 'official' || !navigator.clipboard) return show(r, text, document.title);
    // The page may have put something else on the clipboard out of sight. Write the same command back, so "official" is true of what gets pasted.
    setTimeout(async () => { if (!warned && await write(text)) show(r, text, document.title); }, 200);
  };
  const again = l => { const r = l && BYI.compare(l.text, { title: l.title, os }); if (!r) return; if (r.kind !== 'official') warned = true; BYIPanel.show(r, write, () => tell({ clear: true })); };
  if (self === top) { chrome.runtime.onMessage.addListener(again); tell({ arrived: true }).then(again); }
  for (const t of ['pointerdown', 'keydown']) addEventListener(t, e => { if (e.isTrusted) warned = false; }, true);
  document.addEventListener('byi-copy', e => check(String(e.detail || '')));
  addEventListener('copy', () => {
    const a = document.activeElement;
    let t = '';
    try { if (a && /^(TEXTAREA|INPUT)$/.test(a.tagName) && a.type !== 'password') t = a.value.slice(a.selectionStart, a.selectionEnd); } catch {}
    check(t || String(getSelection()));
  }, true);
})();
