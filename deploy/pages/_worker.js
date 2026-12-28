// Passes the counter's requests to deploy/worker.js. Every other page is a plain file and never gets here (see _routes.json).
export default {
  async fetch(request, env) {
    if (!new URL(request.url).pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    const inner = new Request(request);
    // Used only to slow down one visitor sending too much. It isn't stored.
    inner.headers.set('x-visitor', request.headers.get('cf-connecting-ip') || 'none');
    return env.API.fetch(inner);
  }
};
