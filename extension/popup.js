const root = document.getElementById('o').attachShadow({ mode: 'open' }), t = document.getElementById('t'), n = document.getElementById('n');
const os = /win/i.test(navigator.platform) ? 'win' : 'mac';
t.addEventListener('input', () => {
  const r = BYI.look(t.value, { os });
  root.replaceChildren(); n.textContent = '';
  if (r) { const s = document.createElement('style'); s.textContent = BYIPanel.CSS.replace(/:host\{[^}]*\}/, ':host{display:block}').replace(/box-shadow:[^;]*;/, 'border:1px solid #77756f;'); root.append(s, BYIPanel.build(r, c => navigator.clipboard.writeText(c).then(() => true, () => false))); }
  else if (t.value.trim()) n.textContent = 'This one isn’t on our list, so we can’t say if it’s real.';
});
chrome.action?.getUserSettings?.().then(s => { document.getElementById('u').hidden = s.isOnToolbar; });
t.focus();
// After a warning, open with the same answer. A page can hide the panel, but not this window.
chrome.tabs?.query({ active: true, currentWindow: true }).then(async ([tab]) => {
  const l = tab && await chrome.runtime.sendMessage({ last: tab.id });
  if (l && !t.value) { t.value = l.text; document.querySelector('h1').textContent = 'About the last command you copied here'; document.querySelector('h1 + p').hidden = true; t.dispatchEvent(new Event('input')); }
}).catch(() => {});
