// Marks the extension's icon after a warning, because a page can hide the panel but can't touch the icon.
// The last warning of each tab stays in memory only. Nothing is stored or sent anywhere.
const last = new Map();
const badge = (tabId, text) => {
  chrome.action.setBadgeText({ tabId, text }).catch(() => {});
  if (text) chrome.action.setBadgeBackgroundColor({ tabId, color: text === '!' ? '#b80f27' : '#ffce00' }).catch(() => {});
};
chrome.runtime.onMessage.addListener((m, from, reply) => {
  // The extension's own window asks what the last warning in this tab was.
  if (from.url?.startsWith(chrome.runtime.getURL(''))) { reply(last.get(m.last)); return; }
  const id = from.tab.id;
  if (m.warn) { last.set(id, { text: m.text, title: m.title, mark: m.warn, at: Date.now() }); badge(id, m.warn); }
  if (m.clear) { last.delete(id); badge(id, ''); }
  // A small frame has no room for the panel, so the page around it shows it instead.
  if (m.show && from.frameId) chrome.tabs.sendMessage(id, { text: m.text, title: m.title }, { frameId: 0 }).catch(() => {});
  // A page can jump to another one right after the copy. The next page shows the warning again.
  if (m.arrived) { const l = last.get(id); if (l && Date.now() - l.at < 15000) { badge(id, l.mark); reply(l); } }
});
// Chrome hides new extensions behind the puzzle icon, where the mark can't be seen. This page shows how to bring it out.
chrome.runtime.onInstalled.addListener(d => { if (d.reason === 'install') chrome.tabs.create({ url: 'welcome.html' }); });
chrome.tabs.onRemoved.addListener(id => last.delete(id));
