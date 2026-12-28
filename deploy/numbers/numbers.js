// Turns the counter's rows into three tables. No text from visitors ever appears here.
const $ = i => document.getElementById(i), WARN = ['different', 'danger', 'lookalike'], EVENTS = ['visit', 'use', 'helped', 'yes', 'no', 'store'];
const row = (cells, tag = 'td') => { const r = document.createElement('tr'); cells.forEach((c, i) => { const d = document.createElement(tag); if (i) d.className = 'n'; const [a, b] = [].concat(c); d.append(typeof a === 'number' ? a.toLocaleString('en') : a); if (b) { const s = document.createElement('small'); s.textContent = b; d.append(s); } r.append(d); }); return r; };
fetch('/api/stats?days=1').then(r => r.json()).then(t => {
  $('state').hidden = true;
  $('sum').append(...[
    [['People who visited', 'Browsers, counted once'], t.visit], [['People who checked something', 'Browsers, counted once'], t.use], [['Checks', 'Commands, addresses and tool names'], t.checked],
    [['Warnings', 'Fake, dangerous or look-alike'], t.warned], [['People who switched to the official command', 'Browsers, counted once, that copied it after a warning'], t.helped], ...(t.store ? [[['Went to the Chrome Web Store', 'Pressed Add to Chrome'], t.store]] : []), [['Said it helped', 'Yes, out of everyone who answered'], `${t.yes} of ${t.yes + t.no}`]].map(c => row(c)));
  const by = {}, tools = {};
  for (const { day, tool, kind, n } of t.days) {
    const d = by[day] ??= { visit: 0, use: 0, checks: 0, warned: 0, helped: 0 };
    if (kind in d) d[kind] += n;
    if (!EVENTS.includes(kind)) d.checks += n;
    if (WARN.includes(kind)) { d.warned += n; if (tool) tools[tool] = (tools[tool] || 0) + n; }
  }
  $('days').append(row(['Day (UTC)', 'Visited', 'Checked something', 'Checks', 'Warnings', 'Switched'], 'th'), ...Object.entries(by).map(([day, d]) => row([day, d.visit, d.use, d.checks, d.warned, d.helped])));
  const top = Object.entries(tools).sort((a, b) => b[1] - a[1]);
  $('tools').append(...(top.length ? top.map(x => row(x)) : [row(['No warnings yet'])]));
}).catch(() => { $('state').textContent = 'The numbers didn’t load. Try again in a minute.'; });
