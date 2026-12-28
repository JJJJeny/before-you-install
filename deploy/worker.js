// Keeps a public count of checks. Only the website (pages/_worker.js) can reach it.
// Stores one number per day, tool and kind of answer, and the notes people choose to send.
// No pasted command, address, IP or cookie is kept.
const KINDS = ['official', 'changed', 'page', 'different', 'danger', 'addon', 'unknown', 'site', 'shared', 'lookalike', 'fork', 'unlisted', 'name'];
const TOOLS = ['', 'Claude Code', 'Codex', 'Gemini CLI', 'Grok Build', 'GitHub Copilot', 'Cursor', 'Antigravity', 'OpenCode', 'Notion MCP', 'Ollama', 'Homebrew', 'uv', 'Bun', 'Rust'];
// Not answers: a browser's first visit and first check, someone taking the official command after a warning, and the Yes and No buttons.
const EVENTS = ['visit', 'use', 'helped', 'yes', 'no', 'store'];
const WARN = ['different', 'danger', 'lookalike'];

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });

const totals = async db => {
  const { results } = await db.prepare('SELECT kind, SUM(n) AS n FROM counts GROUP BY kind').all();
  const sum = list => results.filter(r => list.includes(r.kind)).reduce((a, r) => a + r.n, 0);
  return { checked: sum(KINDS), warned: sum(WARN), ...Object.fromEntries(EVENTS.map(k => [k, sum([k])])) };
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const note = url.pathname === '/api/stats/feedback';
    if (url.pathname !== '/api/stats' && !note) return json({ error: 'not found' }, 404);
    // Notes can be sent but never read from the web. Read them in the Cloudflare dashboard.
    if (request.method === 'GET' && !note) return json({ ...await totals(env.DB), days: url.searchParams.has('days') ? (await env.DB.prepare('SELECT day, tool, kind, n FROM counts ORDER BY day DESC LIMIT 3000').all()).results : undefined });
    if (request.method !== 'POST') return json({ error: 'method' }, 405);
    if (request.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
    if (env.LIMIT && !(await env.LIMIT.limit({ key: request.headers.get('x-visitor') || 'none' })).success) return json({ error: 'slow down' }, 429);
    // A real check is under 200 characters and a note under 1,000. Anything bigger is refused before it is read.
    const max = note ? 6200 : 200;
    if (!(Number(request.headers.get('content-length')) < max)) return json({ error: 'body' }, 400);
    const text = await request.text();
    let body;
    try { body = text.length < max ? JSON.parse(text) : null; } catch {}
    if (note) {
      const words = typeof body?.text === 'string' ? body.text.trim() : '';
      if (!words || words.length > 1000) return json({ error: 'body' }, 400);
      const day = new Date().toISOString().slice(0, 10);
      if ((await env.DB.prepare('SELECT COUNT(*) AS n FROM feedback WHERE day = ?1').bind(day).first()).n >= 300) return json({ error: 'full' }, 429);
      await env.DB.prepare('INSERT INTO feedback (day, text) VALUES (?1, ?2)').bind(day, words).run();
      return json({ ok: true });
    }
    if (!body || ![...KINDS, ...EVENTS].includes(body.kind) || !TOOLS.includes(body.tool)) return json({ error: 'body' }, 400);
    await env.DB.prepare('INSERT INTO counts (day, tool, kind, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT (day, tool, kind) DO UPDATE SET n = n + 1')
      .bind(new Date().toISOString().slice(0, 10), body.tool, body.kind).run();
    return json(await totals(env.DB));
  }
};
