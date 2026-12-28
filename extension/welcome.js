// Says so as soon as the icon is pinned.
const look = async () => { const s = await chrome.action.getUserSettings(); document.getElementById('pin').textContent = s.isOnToolbar ? 'Pinned. You’re all set and can close this tab.' : ''; };
look(); setInterval(look, 1000);
