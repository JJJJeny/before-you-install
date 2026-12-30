// Compares a copied command with the official ones. Runs locally: no network, no AI.
(root => {
  const CHECKED = 'December 26–28, 2026';
  // Every command below was copied from the maker's own guide, website or GitHub on those dates.
  // own: the maker's domains. An address there that isn't listed is "right site, wrong address", never "not official".
  // base: not an AI tool, but AI tools often ask for it.
  // old: the npm package of an earlier version, from the same npm account as the current one.
  // before: a command that was in the guide earlier and still gives the maker's own file.
  // org: the maker's GitHub. scope and side: their other real packages, which the checker stays quiet about.
  // users: addresses on the maker's site where anyone can publish a page. Scammers use these for fake guides.
  // skip: real things from other makers that share the name. common: the name is also an everyday word.
  // pages: the maker's product pages on a site they share with everyone. note: one more fact to show with the official command.
  const LIST = [
    { name: 'Claude Code', by: 'Anthropic', words: ['claude'], guide: 'https://code.claude.com/docs/en/setup', pkg: '@anthropic-ai/claude-code', own: ['claude.ai', 'claude.com', 'anthropic.com'],
      org: 'anthropics', scope: '@anthropic-ai/', side: ['anthropic', 'claude-agent-sdk'], users: /^claude\.ai\/(?:public|share|artifact|code\/artifact)/,
      cmds: ['curl -fsSL https://claude.ai/install.sh | bash', 'irm https://claude.ai/install.ps1 | iex', 'curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd',
        'curl -fsSL https://claude.ai/install.sh | bash -s stable', '& ([scriptblock]::Create((irm https://claude.ai/install.ps1))) stable',
        'brew install --cask claude-code', 'brew install --cask claude-code@latest', 'winget install Anthropic.ClaudeCode'] },
    { name: 'Codex', by: 'OpenAI', words: ['codex', 'openai', 'chatgpt'], guide: 'https://github.com/openai/codex', pkg: '@openai/codex', own: ['chatgpt.com', 'openai.com'],
      org: 'openai', scope: '@openai/', side: ['openai', 'openai-agents'], users: /^(?:chatgpt\.com\/(?:share|g|gpts|s|canvas|codex\/share)\b|community\.openai\.com\/)/,
      cmds: ['curl -fsSL https://chatgpt.com/codex/install.sh | sh', 'powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"', 'brew install --cask codex'] },
    { name: 'Gemini CLI', by: 'Google', words: ['gemini'], guide: 'https://github.com/google-gemini/gemini-cli', pkg: '@google/gemini-cli', own: ['geminicli.com'], org: 'google-gemini', scope: '@google/', cmds: [],
      more: ['npx @google/gemini-cli', 'npm install -g @google/gemini-cli@preview', 'npm install -g @google/gemini-cli@nightly', 'brew install gemini-cli'] },
    { name: 'Grok Build', by: 'xAI', words: ['grok'], guide: 'https://docs.grok.com/build/overview', own: ['x.ai', 'grok.com'], org: 'xai-org', users: /^grok\.com\/share/,
      cmds: ['curl -fsSL https://x.ai/cli/unified/install.sh | bash', 'irm https://x.ai/cli/unified/install.ps1 | iex',
        'curl -fsSL https://x.ai/cli/install.sh | bash', 'irm https://x.ai/cli/install.ps1 | iex', 'curl -fsSL https://grok.com/product/build/install.sh | bash'] },
    { name: 'GitHub Copilot', by: 'GitHub', words: ['copilot'], guide: 'https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli', pkg: '@github/copilot', own: ['gh.io', 'docs.github.com'],
      org: 'github', scope: '@github/', side: ['copilot'], pages: /^github\.com\/(?:features\/)?copilot(?:\/|$)/,
      skip: /^(?:[\w-]+\.)*microsoft\.com\/|^(?:[\w-]+\.)*cloud\.microsoft\/|^@microsoft\/|^(?:raw\.githubusercontent\.com\/|github\.com\/)?(?:aws|microsoft)\/|^aws\.github\.io\//i,
      cmds: ['curl -fsSL https://gh.io/copilot-install | bash', 'wget -qO- https://gh.io/copilot-install | bash', 'curl -fsSL https://gh.io/copilot-install | sudo bash', 'wget -qO- https://gh.io/copilot-install | sudo bash',
        'brew install copilot-cli', 'brew install --cask copilot-cli', 'brew install copilot-cli@prerelease', 'brew install --cask copilot-cli@prerelease', 'winget install GitHub.Copilot', 'winget install GitHub.Copilot.Prerelease'],
      more: ['npm install -g @github/copilot@prerelease'] },
    { name: 'Cursor', by: 'Cursor', words: ['cursor', 'cursor-agent'], common: true, guide: 'https://cursor.com/cli', own: ['cursor.com'], org: 'cursor', scope: '@cursor/', users: /^forum\.cursor\.com\//,
      note: 'Cursor’s own site now gives the Grok Build command.',
      cmds: ['curl -fsSL https://x.ai/cli/unified/install.sh | bash', 'irm https://x.ai/cli/unified/install.ps1 | iex'] },
    { name: 'Antigravity', by: 'Google', words: ['antigravity'], guide: 'https://antigravity.google/docs/getting-started/?tab=cli', own: ['antigravity.google'], org: 'google-antigravity',
      cmds: ['curl -fsSL https://antigravity.google/cli/install.sh | bash', 'irm https://antigravity.google/cli/install.ps1 | iex',
        'curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd', 'brew install --cask antigravity-cli'] },
    { name: 'OpenCode', by: 'Anomaly', words: ['opencode'], guide: 'https://opencode.ai/docs/', pkg: '@opencode/cli', own: ['opencode.ai'], org: 'anomalyco', scope: '@opencode/',
      old: 'opencode-ai', side: ['opencode-ai', '@opencode-ai/sdk', '@opencode-ai/plugin', 'anomalyco/tap/opencode'], users: /^opencode\.ai\/s\//,
      cmds: ['curl -fsSL https://opencode.ai/v2/install | bash', 'brew install anomalyco/tap/opencode-v2', 'brew install opencode', 'brew install --cask opencode-desktop'],
      more: ['bun install -g --trust @opencode/cli', 'pnpm add -g --allow-build=@opencode/cli @opencode/cli', 'yarn global add @opencode/cli'] },
    { name: 'Notion MCP', by: 'Notion', words: ['notion'], guide: 'https://developers.notion.com/docs/get-started-with-mcp', own: ['notion.com', 'notion.so', 'notion.site'], org: 'makenotion', scope: '@notionhq/', users: /^(?:[\w-]+\.notion\.site|(?:www\.)?notion\.so\/.|(?:www\.)?notion\.com\/(?:templates|marketplace)\/.)/,
      cmds: ['claude mcp add --transport http notion https://mcp.notion.com/mcp', 'npx -y @notionhq/notion-mcp-server', 'npx @notionhq/notion-mcp-server'] },
    { name: 'Ollama', by: 'Ollama', words: ['ollama'], guide: 'https://docs.ollama.com/linux', own: ['ollama.com'], users: /^ollama\.com\/(?!(?:library|blog|docs|download|search|guides|public|cloud|settings|integrations)\/)[\w.-]+\/[\w.:-]+/, org: 'ollama', side: ['ollama'],
      cmds: ['curl -fsSL https://ollama.com/install.sh | sh', 'irm https://ollama.com/install.ps1 | iex'] },
    { name: 'Homebrew', base: true, by: 'Homebrew', words: ['homebrew'], guide: 'https://brew.sh', own: ['brew.sh'], org: 'Homebrew',
      cmds: ['/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"',
        '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/uninstall.sh)"'] },
    { name: 'uv', base: true, by: 'Astral', words: ['astral'], guide: 'https://docs.astral.sh/uv/getting-started/installation/', own: ['astral.sh'], org: 'astral-sh',
      cmds: ['curl -LsSf https://astral.sh/uv/install.sh | sh', 'wget -qO- https://astral.sh/uv/install.sh | sh', 'powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"',
        'pip install uv', 'pipx install uv', 'brew install uv', 'winget install --id=astral-sh.uv -e'] },
    { name: 'Bun', base: true, by: 'Bun', words: ['bun'], guide: 'https://bun.com/docs/installation', own: ['bun.com', 'bun.sh'], org: 'oven-sh', before: 'curl -fsSL https://bun.sh/install | bash',
      cmds: ['curl -fsSL https://bun.com/install | bash', 'powershell -c "irm bun.sh/install.ps1|iex"', 'npm install -g bun'] },
    { name: 'Rust', base: true, by: 'Rust', words: ['rustup'], guide: 'https://rustup.rs', own: ['rustup.rs', 'rust-lang.org'], users: /^(?:users|internals|play)\.rust-lang\.org\//, org: 'rust-lang',
      cmds: ["curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh"] }
  ];
  for (const p of LIST) if (p.pkg) p.cmds.push(`npm install -g ${p.pkg}`, `npm install -g ${p.pkg}@latest`, `npm i -g ${p.pkg}`, `npm i -g ${p.pkg}@latest`, ...(p.more || []));

  // A prompt or comment line copied along with the command is dropped only when it can't run anything itself.
  const PROMPT = /^\s*(?:[$>%]|PS(?: [A-Z]:[\w\\ .-]*)?>|[\w.-]+@[\w.-]+[: ][\w~\/.-]*\s?[$%](?=[ \t]))[ \t]+|^\s*[A-Z]:\\[\w\\ .-]*>\s*/;
  const lines = s => s.replace(/\\\r?\n/g, ' ').split(/\r\n?|\n/).filter(l => l.trim() && !/^\s*#[\p{L}\p{N}\s,.:+\/-]*$/u.test(l)).map(l => l.replace(PROMPT, ''));
  const norm = s => lines(s).join('\n').replace(/[\u200b-\u200f\u2060\ufeff]/g, '').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s*\|\s*/g, ' | ').replace(/\s+/g, ' ').replace(/^((?:npm|pnpm) .*?)--global\b/, '$1-g').trim();
  const decode = s => {
    const out = [];
    for (const [m] of s.matchAll(/[A-Za-z0-9+/]{24,}={0,2}/g)) {
      if (m.includes('//')) continue;
      try { const t = atob(m).replace(/\0/g, ''); if (/^[\x20-\x7e\s]+$/.test(t) && /[ .:]/.test(t)) out.push(t); } catch {}
    }
    return out;
  };
  const urls = s => {
    const out = [];
    for (const [m] of s.matchAll(/https?:\/\/[^\s"'`|<>)]+/gi)) { try { out.push(Object.assign(new URL(m), { typed: m.split('/')[2] })); } catch {} }
    for (const m of s.matchAll(/\b(?:curl|wget|irm|iwr|mshta)\s+(?:-\S+\s+)*["']?((?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s"'`|)]*)?)/gi)) { try { out.push(Object.assign(new URL('http://' + m[1]), { typed: m[1].split('/')[0] })); } catch {} }
    return out;
  };
  const where = u => /^(raw\.githubusercontent|github|gitlab|bitbucket)\./.test(u.host) ? u.host + '/' + u.pathname.split('/').slice(1, 3).join('/') : u.host;
  // Every package an install command names. Runners such as npx take one, installers can take several.
  const pkgsOf = s => {
    const out = [];
    for (let part of s.split(/&&|\|\||[;|\n]/)) {
      // Options can come before the word install: npm --registry https://... install name
      part = part.replace(/\b(npm|pnpm|bun|yarn|pip3?|uv)((?:\s+--?[\w-]+(?:=\S+|\s+[^\s-]\S*)?){1,6})\s+(i|install|add|exec|dlx)(?=\s)/i, '$1 $3$2');
      const m = part.match(/\b(npx|bunx|uvx|(?:npm|pnpm|bun)\s+(?:exec|dlx|x)|yarn\s+dlx)\s+(.*)/i) || part.match(/\b((?:npm|pnpm|bun)\s+(?:i|install|add)|yarn\s+(?:global\s+)?add|(?:pip3?|pipx|uv\s+tool|uv\s+pip|cargo)\s+install)\s+(.*)/i);
      if (m) {
        const one = /^(?:npx|bunx|uvx)$|exec$|dlx$|x$/i.test(m[1]) || !/^\s*(?:sudo\s+)?(?:npm|pnpm|bun|yarn|pip|uv|cargo)/i.test(part);
        let skip = false;
        for (const w of m[2].split(/\s+/)) {
          if (w === '#') break;
          if (skip) { skip = false; continue; }
          if (/^-/.test(w)) { skip = /^(?:--registry|--index-url|--extra-index-url|--index|--prefix|--filter|--from|-i|-r|-c|-C)$/.test(w); continue; }
          // A web address or a GitHub shorthand such as someone/tool can be installed too.
          const v = w.replace(/^["']|["']$/g, ''), n = /^(?:git\+)?https?:|^[\w-]+\/[\w.-]+$/.test(v) ? v : v.match(/^(?:@[\w.-]+\/)?[\w.-]+(?=$|["'@=<>~\[])/)?.[0];
          if (n) out.push(n);
          if (one) break;
        }
      }
      // Homebrew and winget review what they list, so only a private tap (three parts) is worth a warning.
      const tap = part.match(/\bbrew\s+install\s+(?:-\S+\s+)*([\w.-]+\/[\w.-]+\/[\w@.-]+)/i)?.[1];
      if (tap) out.push(tap);
    }
    return out;
  };
  // Addresses that a security report names as fake install pages or as part of the same attack. Copied from each report.
  // Left out: addresses a report only suspects, and real websites that were broken into. The key is the tool the page
  // pretended to offer, or '' if it isn't on the list above. Attackers change addresses often, so this is never complete.
  const REPORTS = [
    { by: 'Push Security', date: 'December 2026', url: 'https://pushsecurity.com/blog/installfix-campaign-teardown-fake-install-pages-bing-seo-poisoning', fakes: {
      'Claude Code': 'claude-setup.com use-code.com setup-code.com code-setup.com code-installer.com claude-install.com claudecode.us.org claudecode.us.com claudecode.gr.com claubecode.co.com',
      'Codex': 'codex-console.com codexcli.us.com codexcli.net',
      'Gemini CLI': 'use-gemini.com gemini-console.com geminicli.co.com',
      'OpenCode': 'install-opencode.com opencode.co.com',
      'Ollama': 'ollama.co.com ollama-setup.com ollama.gr.com ollama.eu.com',
      '': 'install-qwen.com qwencode.co.com clawd-setup.com openclaw-setup.net open-claw.co.com openclow.co.com setup-hermes.com hermesagent-labs.com chocolatey.net chocolatey.co.com nodejs-setup.com nodejs.co.com cyberduck.info cyber-duck.co.com joplin-desktop.app joplinapp.co.com electrum-app.com us-electrum.com' } },
    { by: 'Moonlock', date: 'November 2026', url: 'https://moonlock.com/malicious-ads-claude-codex-homebrew', fakes: { 'Claude Code': 'claude-tools.com' } },
    { by: 'Constella', date: 'November 2026', url: 'https://constella.ai/blog/a-potential-binance-employees-mac-was-infected-seconds-after-a-fake-homebrew-ad/', fakes: { 'Homebrew': 'macdev.slab.com' } },
    { by: 'Island', date: 'November 2026', url: 'https://www.island.io/blog/typoprompting-from-ai-typos-to-malware', fakes: {
      'Claude Code': 'cloude.ai clsude.ai caude.ai cluade.ai claudie.ai ckaude.ai maccl0ude.com anthropiv.com',
      '': 'chatlgpt.com chatgpy.com chtgpt.com chstgpt.com opnai.com copiot.com giemini.com griok.com' } },
    { by: 'ANY.RUN', date: 'October 2026', url: 'https://any.run/cybersecurity-blog/fake-ai-tools-us-companies/', fakes: {
      'Claude Code': 'cladesktop-apps.com code-desktop.com claudgodic.com last-version.install-2026.com claude-ai.us claudedev.net',
      'GitHub Copilot': 'install-copilot.com copilotcli.co.com',
      'Ollama': 'setup-ollama.com',
      '': 'refract3.com kafeprog7.com help.xenngypt.com' } },
    { by: 'Push Security', date: 'October 2026', url: 'https://pushsecurity.com/blog/adception-malvertising-another-search-engines-search-results', fakes: {
      'Claude Code': 'claude-desk-code.com too.clawddddd.com cli-desktop.com ksmgakajgpsals.pages.dev rapid-craft567.com fine-byte2.com fairpoint29.com turbowave45.com' } },
    { by: 'Deriv', date: 'August 2026', url: 'https://derivai.substack.com/p/fake-openai-codex-atomic-stealer-clickfix-macos', fakes: { 'Codex': 'sites.google.com/view/codexmac swiftsaverfin.com' } },
    { by: 'Cyderes', date: 'May 2026', url: 'https://www.cyderes.com/howler-cell/fake-claude-code-installer-infostealer', fakes: { 'Claude Code': 'download.version-516.com' } },
    { by: 'Trend Micro', date: 'May 2026', url: 'https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/installfix-and-claude-code', fakes: { 'Claude Code': 'download-version.1-5-8.com' } },
    { by: 'Straiker', date: 'May 2026', url: 'https://www.straiker.ai/blog/acr-stealer-claude-code-impersonation-campaign', fakes: {
      'Claude Code': 'ravishingtattle.com strangerwrought.com claudedesktop-apps.squarespace.com claude-tool.squarespace.com claude-code-macos.framer.ai claudemac.netlify.app clavdiydetka.com cludymians.com claude-code-docs-dyfzzjpuw.edgeone.app claude-code-docs-page.duckdns.org claudiyoketka.com claudare.it.com myclaude.it.com vdasfrae.it.com claude-deployer.github.io claude-code-macos.github.io claude-pro.com' } },
    { by: 'SANS Internet Storm Center', date: 'May 2026', url: 'https://isc.sans.edu/diary/32942', fakes: { 'Homebrew': 'sites.google.com/view/brewpage' } },
    { by: 'Bitdefender', date: 'March 2026', url: 'https://www.bitdefender.com/en-us/blog/labs/fake-claude-code-google-ads-malware', fakes: {
      'Claude Code': 'claude-code-cmd.squarespace.com download.active-version.com' } },
    { by: 'Push Security', date: 'March 2026', url: 'https://pushsecurity.com/blog/installfix', fakes: {
      'Claude Code': 'claud-code.pages.dev claulastver.squarespace.com claudecode-developers.squarespace.com hgjbulk.pages.dev jhgyuifyfiguohi.pages.dev claude-code-install.squarespace.com claude-code-docs-site.pages.dev cladueall.pages.dev claude-code-docs-dvlr2jpuuw.edgeone.app myclauda.it.com vdsafsaf.it.com asdasdasdadsvvvvv.pages.dev nnnnnnnnnnnnnnnnnnnnn.pages.dev claude-code-macos.com claude-code-update.squarespace.com claudecodeupdate.squarespace.com claude.update-version.com',
      '': 'notebooklm-version-upd.squarespace.com notklmalans.pages.dev' } },
    { by: 'Hunt.io', date: 'February 2026', url: 'https://hunt.io/blog/fake-homebrew-clickfix-cuckoo-stealer-macos', fakes: {
      'Homebrew': 'homabrews.org brewsh.cx braw.sh brew.lat brew.pages.dev brrewsh.org brewshh.org brewmacos.com' } },
    { by: 'BleepingComputer', date: 'January 2025', url: 'https://www.bleepingcomputer.com/news/security/fake-homebrew-google-ads-target-mac-users-with-malware/', fakes: { 'Homebrew': 'brewe.sh' } }
  ];
  const FAKES = new Map(REPORTS.flatMap(rep => Object.entries(rep.fakes).flatMap(([tool, list]) => list.split(' ').map(a => [a, { rep, p: LIST.find(p => p.name === tool) || null }]))));
  // Finds the address itself, any address under it (raw.brewsh.cx), or one page on a shared site.
  const reported = u => {
    const h = u.hostname.replace(/\.$/, '').split('.'), page = h.join('.') + u.pathname.toLowerCase().replace(/\/+$/, '');
    for (const [a, f] of FAKES) if (a.includes('/') && (page === a || page.startsWith(a + '/'))) return f;
    for (let i = 0; i < h.length - 1; i++) { const f = FAKES.get(h.slice(i).join('.')); if (f) return f; }
    return null;
  };
  const has = (text, p) => p.words.some(w => new RegExp('(^|[^a-z])' + w + '([^a-z]|$)', 'i').test(text));
  // Anyone can write in a maker's GitHub issues, pull requests and discussions. Attackers have posted fake fixes there.
  // OWN_NAMES are real, unrelated accounts.
  // Homebrevv with two v's looks like Homebrew. The same goes for rn and m, 0 and o, or 1, i and l.
  const drawn = w => plain(w).replace(/i/g, 'l');
  const OWN_NAMES = ['openal', 'github1'];
  const posesAs = u => { const who = /^(?:raw\.githubusercontent|github)\.com$/.test(u.host) && u.pathname.split('/')[1].toLowerCase(); return who && !OWN_NAMES.includes(who) && LIST.find(p => p.org && who !== p.org.toLowerCase() && drawn(who) === drawn(p.org)); };
  const POSTS = /^github\.com\/(?:[\w.-]+\/[\w.-]+\/(?:issues|pulls?|discussions|wiki|commits?)|orgs\/[\w.-]+\/discussions|copilot\/(?:share|c))(?:\/|$)/i;
  // GitHub also shows commits from other people's copies under the maker's own name, when the address has a commit code.
  const COPY = /^(?:raw\.githubusercontent\.com\/[\w.-]+\/[\w.-]+\/|github\.com\/[\w.-]+\/[\w.-]+\/(?:raw|blob|tree|archive)\/)(?:[0-9a-f]{7,40}(?=[\/.]|$)|refs\/pull\/)/i;
  // A link on a real site can carry another address and send people there.
  const AWAY = u => /(?:=|%3d)(?:https?(?::|%3a)|(?:\/|%2f){2})/i.test(u.search + u.hash);
  const owns = (p, u) => p.own?.some(d => u.host === d || u.host.endsWith('.' + d));
  // Swaps look-alike letters for the ones they imitate, so c1aude and Cyrillic claude both read as claude.
  const TWIN = { а: 'a', с: 'c', ԁ: 'd', е: 'e', і: 'i', ӏ: 'l', о: 'o', р: 'p', ѕ: 's', х: 'x', у: 'y', 0: 'o', 1: 'l' };
  const plain = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[асԁеіӏорѕху01]/g, c => TWIN[c]).replace(/rn/g, 'm').replace(/vv/g, 'w');
  const FULL = ['claude', 'anthropic', 'openai', 'chatgpt', 'ollama', 'homebrew', 'rustup', 'antigravity', 'opencode'];
  // Long, distinctive names count anywhere in a host. Short ones need a boundary, or ngrok would look like grok.
  const named = (host, p) => [host, plain(host)].some(h => has(h, p) || p.words.some(w => FULL.includes(w) && h.includes(w)));
  // Fake addresses run the names together or misspell them by one letter: codexcli.net, claud-code.dev, homabrews.org.
  const JOINED = { claudecode: 'Claude Code', claudecli: 'Claude Code', codexcli: 'Codex', openaicodex: 'Codex', geminicli: 'Gemini CLI', grokbuild: 'Grok Build', copilotcli: 'GitHub Copilot', githubcopilot: 'GitHub Copilot', antigravity: 'Antigravity', opencodecli: 'OpenCode', homebrew: 'Homebrew', homebrews: 'Homebrew', brewmacos: 'Homebrew', brewinstall: 'Homebrew' };
  // One letter away, but words of their own: codecli.com isn't posing as Codex.
  const REAL_WORDS = ['homebred', 'codecli', 'clause', 'claud'];
  // Real sites that carry a listed name but aren't where the tool is installed from: the makers' other addresses,
  // then unrelated ones. They get no warning and no green answer either.
  const NOT_POSING = ['gemini.google.com', 'gemini.google', 'githubcopilot.com', 'copilot.github.com', 'ollama.ai', 'cursor.sh', 'gemini.com', 'codex.wordpress.org', 'homebrewtalk.com'];
  const known = host => NOT_POSING.some(d => host === d || host.endsWith('.' + d));
  const oneOff = (a, b) => {
    if (a === b || Math.abs(a.length - b.length) > 1) return a === b;
    let i = 0, j = 0;
    while (i < a.length && a[i] === b[i]) i++;
    while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    return Math.max(a.length, b.length) - i - j <= 1;
  };
  // Two letters swapped, as in cluade.ai or chatgtp.com.
  const swaps = w => [...w].slice(1).map((c, i) => w.slice(0, i) + c + w[i] + w.slice(i + 2)).filter(x => x !== w);
  const SWAPPED = ['claude', 'chatgpt', 'openai', 'homebrew', 'opencode', 'anthropic', 'antigravity'].flatMap(w => swaps(w).map(x => [x, w]));
  const misspelt = (host, p) => host.split('.').slice(0, -1).some(label => {
    const w = plain(label).replace(/[-_]/g, ''), bare = w.replace(/^(?:get|try|use|install|download|setup)/, '').replace(/(?:installer|install|download|setup|app|official|update|latest|docs)$/, '');
    // brewsh.cx, brrewsh.org and brewshh.org imitate brew.sh. brewshop.com doesn't.
    if (p.name === 'Homebrew' && (w.replace(/(.)\1+/g, '$1') === 'brewsh' || host.endsWith('.sh') && w.length === 5 && oneOff(w, 'brew'))) return true;
    if (p.name === 'Claude Code' && host.endsWith('.ai') && !REAL_WORDS.includes(w) && oneOff(w, 'claude')) return true;
    if (SWAPPED.some(([x, real]) => p.words.includes(real) && w.startsWith(x))) return true;
    return Object.keys(JOINED).some(k => JOINED[k] === p.name && (w.startsWith(k) || w.endsWith(k) || !REAL_WORDS.includes(bare) && bare.length > 6 && oneOff(bare, k)));
  });
  // claude-code or claude-cli poses as the product itself. claude-code-router is more likely someone's add-on.
  const poses = (pkg, p) => p.words.includes(pkg.toLowerCase()) || !pkg.toLowerCase().split('/').pop().split(/[-_.]/).some(w => w && !p.words.includes(w) && !['code', 'cli', 'ai', 'mcp', 'build', 'official', 'install', 'installer', 'setup', 'latest', 'app', 'desktop', 'download', 'mac', 'macos', 'windows', p.by.toLowerCase()].includes(w));
  // An everyday word such as cursor only counts when the whole name reads like the product: cursor-cli, not react-cursor.
  const reads = (text, p) => text.split(/[\/\s.]/).some(w => { const n = plain(w).replace(/^(?:get|try|install|download)(?=[a-z])/, ''); return n && has(n, p) && poses(n, p); });
  const mentions = (title, p) => has(title, p) && (!p.common || /\b(?:install|cli|download|editor|ide|ai)\b/i.test(title));
  const claims = pkg => LIST.find(p => !p.skip?.test(pkg) && (p.common ? pkg !== p.words[0] && has(pkg, p) && poses(pkg, p) : has(pkg, p)));
  const NORMED = LIST.map(p => p.cmds.map(norm));
  const forOS = (p, os) => p.cmds.find(c => os === 'win' ? /irm /.test(c) : !/irm |\.cmd/.test(c)) || os === 'win' && p.cmds.find(c => /^(?:winget|npm) /.test(c)) || p.cmds[0];

  // Saves something first and opens it in the next step. "script" is the same trick as piping to a shell, "opens" is anything looser.
  const twoSteps = flow => {
    let saved = false, cloned = false, script = false, opens = false;
    for (const part of flow.split(/&&|\|\||;/)) {
      const p = part.trim().replace(/^sudo\s+/i, '');
      if (saved && /^(?:(?:ba|z|da)?sh\s+[^-\s]|source\s|&\s*["']?\S+\.(?:bat|cmd|exe|ps1|vbs)\b|\S+\.(?:bat|cmd|exe|ps1|vbs)\b)/i.test(p)) script = true;
      if ((saved || cloned) && /^(?:(?:ba|z|da)?sh\s|open\s|start\s|chmod\s|python3?\s|\.\/)/i.test(p)) opens = true;
      if (/\bwget\s/i.test(p) || /\b(?:curl|iwr|irm)\b/i.test(p) && /\s-\w*o\s*\S|\s-\w*O\b|--output|--remote-name|-outfile|>\s*\S/i.test(p)) saved = true;
      if (/\bgit\s+clone\b/i.test(p)) cloned = true;
    }
    return { script, opens };
  };

  // Splits a line into its commands. Text inside quotes stays together.
  const split = flow => {
    const out = [''];
    let q = '';
    for (let i = 0; i < flow.length; i++) {
      const c = flow[i];
      if (q) { if (c === q) q = ''; out[out.length - 1] += c; }
      else if (c === '"' || c === "'") { q = c; out[out.length - 1] += c; }
      else if (/[;|\n]/.test(c) || c === '&' && (flow[i + 1] === '&' || flow[i - 1] === '&' || out[out.length - 1].trim())) out.push('');
      else out[out.length - 1] += c;
    }
    return out.map(p => p.trim()).filter(Boolean);
  };
  // Finds anything put next to an official address or package that the official command doesn't need, such as "&& rm -rf ~".
  // It lists what is normal (fetching, running what was fetched, starting the tool) and reports everything else.
  const ENV = '(?:(?!BASH_ENV|ENV=|LD_|DYLD_|PATH=|PROMPT)\\w+=(?:"(?:[^"$`]|\\$\\w)*"|\'[^\']*\'|(?:[^\\s"\'$`]|\\$\\w)*)\\s+)*';
  const SH = '(?:\\S*\\/)?(?:ba|z|da|k|fi)?sh', ARGS = '(?:\\s+["\']?[\\w.@=:/,+-]*["\']?)*';
  const FETCH = /^(?:curl|wget|irm|iwr|invoke-restmethod|invoke-webrequest)(?:\.exe)?(?:\s+(?:-[fsSLOqv]+o?|-O-|-qO-|-o|-O|-uri|-outfile|-usebasicparsing|--(?:fail|silent|show-error|location|output|remote-name|quiet|compressed|tlsv1\.[23]|retry|proto|proto-default|progress-bar)|["']?=?https["']?|\d+))*(?:\s+["']?[^\s"'$`<>()-][^\s"'$`<>()]*["']?|\s+(?:-o|-O|--output|-outfile)\s+["']?[^\s"'`<>()]+["']?|\s+-(?:[fsSLOqv]+|usebasicparsing)|\s+>\s*["']?[^\s"'`<>()]+["']?|\s+2>&1|\s+-)*$/i;
  const RUN = new RegExp(`^(?:sudo\\s+(?:-\\w+\\s+)*)?(?:env\\s+)?${ENV}(?:${SH}(?:\\s+-[elsux]+|\\s+--)*(?:\\s+-s${ARGS})?|iex|invoke-expression|tee(?:\\s+[\\w./~-]+)?)$`, 'i');
  // Well-known public copies of the npm and Python registries. Not official, but not a warning either.
  const MIRRORS = ['registry.npmmirror.com', 'pypi.tuna.tsinghua.edu.cn', 'mirrors.aliyun.com', 'registry.yarnpkg.com'];
  const STARTUP = /(?:>|\s-\w*o|--output|-outfile|(?:^|\|)\s*(?:sudo\s+)?tee)\s*(?:-a\s+)?["']?(?:\S*\/)?\.(?:zshrc|zshenv|zprofile|zlogin|bashrc|bash_profile|bash_login|profile|ssh\/\S+)\b/i;
  const INNER = new RegExp(`^(?:sudo\\s+(?:-\\w+\\s+)*)?(?:env\\s+)?${ENV}(?:${SH}(?:\\s+-c)?|eval|source|\\.|iex)\\s+FETCHED${ARGS}$`, 'i');
  // Words around the command in a pasted message aren't commands.
  const prose = c => (/^[A-Z\u0080-\uffff\d]/.test(c) || /[:.!?]$/.test(c)) && /\s|[\u3000-\uffff]/.test(c) && !/[<>$`\\*~\/]|\s-\w|^\w+-\w/.test(c)
    && !/^(?:rmdir|rm|rd|ri|del|erase|format|mv|move|cp|copy|dd|kill|pkill|killall|shutdown|reboot|chmod|chown|mkfs|diskutil|launchctl|defaults|crontab|python3?|node|perl|ruby|php|sh|bash|zsh|cmd|osascript|open|start|sudo|git|nc|ssh|scp|curl|wget|iex|irm|iwr|saps|spps|reg|sc|net)/i.test(c);
  const added = (flow, p, fine) => {
    const ps = flow.match(/^(?:powershell|pwsh)(?:\.exe)?(?:\s+-(?!e(?:nc|c)?\b)\w+(?:\s+(?!-)[\w.]+)?)*?\s+(?:-c(?:ommand)?\s+)?(["'])(.*)\1$/i);
    if (ps) flow = ps[2];
    const saved = new Set(), name = s => s.replace(/^["']|["']$/g, '').replace(/^\.[\\/]/, '');
    let bad = '';
    flow = flow.replace(/&\s*\(\[scriptblock\]::create\(\((irm\s[^()]*)\)\)\)/ig, (m, x) => { if (!FETCH.test(x.trim())) bad ||= x; return 'iex FETCHED'; })
      .replace(/(["']?)(?:\$\(|<\()\s*((?:curl|wget|irm|iwr)\s[^()]*)\)\1/ig, (m, q, x) => { if (!FETCH.test(x.trim())) bad ||= x; return 'FETCHED'; });
    // A chat message can wrap only the download part in backticks.
    flow = flow.replace(/^`([^`]*)`/, (m, x) => FETCH.test(x.trim()) ? x : m);
    if (bad) return bad;
    const known = p.cmds.concat(p.more || []).flatMap(c => split(norm(c)));
    let fetched = 0, ran = 0;
    for (let part of split(flow)) {
      // "Run this: curl ..." in a message, or RUN in a Dockerfile.
      part = part.replace(/^(?:RUN\s+|[^"'$`]*[:：]\s*)(?=(?:curl|wget|irm|iwr|npm|npx|pnpm|bun|yarn|pip3?|uv|sudo)\s)/, '').replace(/\s#(?!.*[<>=]\()[^"'$`]*$/, '');
      const c = part.replace(/^sudo\s+(?:-[EH]+\s+)?/i, '').replace(/^&\s*/, '');
      // Saving over a file the terminal opens by itself, such as ~/.zshrc, runs it later without asking.
      if (STARTUP.test(c)) return part;
      if (/^(?:curl|wget|irm|iwr|invoke-(?:rest|web))/i.test(c)) fetched++;
      // One download runs once. A second shell runs something else.
      else if (RUN.test(part) && !/^(?:sudo\s.*)?tee\b/i.test(part) && ++ran > Math.max(fetched, 1)) return part;
      // A Mac's terminal doesn't skip # lines, so $(...) inside one still runs.
      if (/^#(?!.*(?:[$<>=]\(|`))|^```\w*$/.test(c) || known.includes(norm(c)) || RUN.test(part) || INNER.test(part)) continue;
      if (/^(?:curl|wget|irm|iwr|invoke-)/i.test(c) && FETCH.test(c)) {
        for (const m of c.matchAll(/(?:-outfile|--output|\s-\w*o(?!utf)|\s>)\s*(["']?[^\s"']+["']?)/gi)) saved.add(name(m[1]));
        for (const u of urls(c)) saved.add(u.pathname.split('/').pop());
        continue;
      }
      if (/\$\(|`|<\(/.test(c)) return part;
      const file = c.match(/^(?:(?:\S*\/)?(?:ba|z|da)?sh(?:\s+-[elsux]+)*\s+|chmod\s+[\w+=,]+\s+|rm\s+(?:-f\s+)?|del\s+|less\s+|cat\s+|open\s+)?(["']?[^\s"']+["']?)((?:\s+[\w.@=:/,+-]+)*)$/i);
      if (file && saved.has(name(file[1])) && (!/^(?:rm|del|cat|less|open|chmod)\b/i.test(c) || !file[2].trim())) continue;
      const pkgs = pkgsOf(c);
      if (pkgs.length && !/--(?:userconfig|globalconfig|script-shell|node-options)/i.test(c)) { const x = pkgs.find(n => !fine(n)); if (x) return x; continue; }
      if (/^claude\s+mcp\s+add\b/i.test(c) && !/\s--\s/.test(c)) continue;
      // Where npm keeps its files on this computer. Many guides ask for it.
      if (/^npm\s+config\s+set\s+prefix[\s=]+["']?[\w.\/~${}-]+["']?$/i.test(c)) continue;
      const first = c.split(/\s/)[0].toLowerCase();
      if (LIST.some(p => p.words.includes(first) || p.name.toLowerCase() === first) || /^(?:cd|mkdir|clear|exit|hash|which)\b[^<>]*$/i.test(c) || /^(?:echo|export)\s[^<>]*$/i.test(c) && !/^export\s+(?:BASH_ENV|LD_|DYLD_)/i.test(c) || /^(?:source|\.)\s+~\/\.\w+$/i.test(c)) continue;
      if (prose(c)) continue;
      return part;
    }
    return '';
  };

  const cask = c => norm(c).replace(/ --cask\b/, '');
  // Returns null when the text is not an install command worth mentioning.
  const PROGRAM = /(?:^|\s)(?:sudo|doas|su|env|exec|eval|source|sh|bash|zsh|fish|cmd|powershell|pwsh|iex|irm|iwr|start|open|curl|wget|npm|npx|pnpm|yarn|bunx?|pip3?|pipx|uvx?|brew|winget|choco|scoop|cargo|docker|git|ssh|python3?|node|deno|ruby|perl|php|osascript|mshta|apt|apt-get|dnf|yum|pacman|diskutil|del|format|defaults|csrutil|spctl|launchctl|rm|mv|cp|dd|kill|killall|chmod|chown|alias|export|unset|nohup|reboot|shutdown)(?=\s|$)/i;
  function judge(raw, { title = '', os = '' } = {}) {
    // Padding with spaces shouldn't push a command past the length limit.
    raw = raw && raw.length < 1e5 ? raw.replace(/[^\S\r\n]{9,}/g, ' ').replace(/[\r\n]{9,}/g, '\n') : '';
    if (!raw || raw.length > 6000) return null;
    // Hidden characters inside a command mean it isn't what it looks like, so it never counts as an exact match.
    const hidden = /[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/.test(raw.trim());
    const text = norm(raw), parts = lines(raw).map(norm), inside = decode(text), all = [text, ...inside].join(' ');
    const exact = hidden ? -1 : LIST.findIndex((p, i) => NORMED[i].includes(text) || parts.length > 1 && parts.every(l => NORMED[i].includes(l)));
    const base = { text, inside, pasted: '', official: '', product: null, command: '' };
    const give = (p, more) => ({ ...base, product: p, official: p.pkg && !p.cmds.some(c => /https/.test(c)) ? p.pkg : where(urls(p.cmds[0])[0]), command: forOS(p, os), ...more });
    const got = urls(all), flow = lines(raw).join(' ; '), pkgs = pkgsOf(flow);
    const mine = n => LIST.some(p => p.cmds.some(c => pkgsOf(c).includes(n))), quiet = n => LIST.some(p => p.side?.includes(n) || p.scope && n.startsWith(p.scope) || p.org && n.startsWith(p.org + '/'));
    // With several packages, the one that borrows a known name matters most.
    const pkg = pkgs.find(n => !mine(n) && !quiet(n) && claims(n)) || pkgs.find(mine) || pkgs[0];
    const pasted = got.length ? [...new Set(got.map(where))].join(', ') : pkg || '';
    if (exact >= 0) return give(LIST[exact], { kind: 'official', pasted, official: pasted, also: LIST.find((p, i) => i !== exact && NORMED[i].includes(text))?.name });
    const steps = twoSteps(flow);
    const runs = /\|\s*(?:(?:sudo|env|command|exec|nohup)\s+|-\S+\s+|\w+=(?:"[^"]*"|'[^']*'|[^\s"']*)\s+)*(?:\S*\/)?(?:ba|z|da|k|fi)?sh\b|\b(?:ba|z)?sh\s+-c\b|\b(?:ba|z)?sh\s+<\(|(?:\b(?:eval|source)|(?:^|\s)\.)\s+["']?(?:\$\(|<\()\s*(?:curl|wget)\b|\biex\b(?!\s+-S)|invoke-expression|\[scriptblock\]::create|\bmshta\b|\bmsiexec\b[^|;&]*https?:|\|\s*(?:cmd|source)\b|\|\s*(?:\S*\/)?(?:python[\d.]*|node|perl|ruby|php|osascript)\b(?!\s+(?:-\S+\s+)*-\w*[cemnpr]\b)|\|\s*python.*\bexec\(|\bexec\(.*(?:urlopen|b64decode)/i.test(all)
      || steps.script;
    const later = steps.opens || STARTUP.test(text);
    const decodes = /base64\s+(?:-d|-D|--decode)|xxd\s+-r|frombase64string|b64decode/i.test(text), power = /powershell|pwsh/i.test(text);
    const hides = runs && decodes || power && inside.length > 0 && /\s-e(?:c|nc|ncodedcommand)?\s/i.test(text);
    const trick = /\bmshta\b\s+["']?https?:|\brundll32\b\s+["']?\\\\|\bcertutil\b.*-urlcache|\bregsvr32\b.*https?:|\bfinger\b\s+\S*@\S+.*\|\s*cmd\b/i.test(all) || power && /-w(?:indowstyle)?\s+h/i.test(text);
    // 2549127135 is a real address written as one number, so nobody can read where it goes.
    const masked = runs && /\b(?:irm|iwr|curl|wget)\b[^|;&]*?(?:https?:\/\/(?:\d{8,10}|0x[0-9a-f]{8})(?=[\/:\s"'|;)]|$)|\s["']?\d{8,10}\/)/i.test(all);
    if (hides || trick || masked) return { ...base, kind: 'danger', pasted, why: hides ? 'It hides what it really does.' : masked ? 'It hides the address it downloads from.' : 'It opens a program from the internet without showing you.' };

    const mcp = /\bclaude\s+mcp\s+add\b/i.test(text) && got.length > 0;
    const listed = /\b(?:brew|winget)\s/i.test(text) && LIST.some(p => p.cmds.some(o => /^(?:brew|winget) /.test(o) && cask(text).includes(cask(o))));
    if (!((runs || later) && got.length) && !mcp && !pkg && !listed) return null;

    const fake = got.map(reported).find(Boolean);
    if (fake) return fake.p ? give(fake.p, { kind: 'different', pasted, report: fake.rep }) : { ...base, kind: 'different', pasted, report: fake.rep };

    const official = got.length && LIST.find(p => { const ok = p.cmds.flatMap(urls).map(u => u.host + u.pathname); return got.every(u => ok.includes(u.host + u.pathname.replace(/\/\d+\.\d+\.\d+(?=\/)/, ''))); });
    // Two official commands copied together.
    const both = !official && got.length > 1 && got.every(u => LIST.some(p => p.cmds.flatMap(urls).some(o => o.host + o.pathname === u.host + u.pathname))) && LIST.find(p => p.cmds.flatMap(urls).some(o => o.host + o.pathname === got[0].host + got[0].pathname));
    const plus = (p, more) => { const x = added(flow, p, n => mine(n) || quiet(n)); return give(p, x ? { kind: 'different', pasted: x.length > 90 ? x.slice(0, 90) + '…' : x, official: '', added: true } : more); };
    const plain = (p, u) => u.protocol === 'http:' && /http:\/\//i.test(all) && !p.cmds.some(c => urls(c).some(o => o.protocol === 'http:' && o.host === u.host && o.pathname === u.pathname));
    if (official || both) return plus(official || both, { kind: 'changed', pasted, plain: got.some(u => plain(official || both, u)) });
    // name@npm:other installs the other package under this name. The same goes for name@https://... and name@someone/tool.
    const swap = flow.match(/(?:^|[\s"'])((?:@[\w.-]+\/)?\w[\w.-]*)(?:@((?:npm:|https?:|git|file:|[\w.-]+\/)[^\s"']*)|\s+@\s+(\S+:\/\/[^\s"']+))/i);
    const owner = n => LIST.find(p => p.cmds.some(c => pkgsOf(c).includes(n)));
    if (pkg && swap && owner(swap[1])) return give(owner(swap[1]), { kind: 'different', pasted: swap[2] || swap[3], official: '', added: true });
    // An official package next to a step that opens or fetches something from a stranger, or that changes where packages come from.
    if (!runs) {
      const p = pkg && owner(pkg) || LIST.find(p => split(flow).some(c => p.cmds.some(o => /^(?:brew|winget) /.test(o) && (cask(c) + ' ').startsWith(cask(o) + ' '))));
      const odd = p && split(flow).map(c => c.replace(/^sudo\s+/i, '')).find(c => {
        if (/^winget\s/i.test(c)) return /\s(?:-m|--manifest)\s|\s(?:-s|--source)[\s=]+(?!winget\b|msstore\b)/i.test(c);
        const tap = c.match(/^brew\s+tap\s+([\w.-]+)\/\S+/i);
        if (tap) return !LIST.some(p => p.org?.toLowerCase() === tap[1].toLowerCase()) && tap[1].toLowerCase() !== 'homebrew';
        if (!/^(?:open|start|xdg-open|curl|wget|irm|iwr|saps|(?:npm|pnpm|yarn|pip3?)\s+config\s+set|(?:pip3?|uv\s+pip)\s+install\s.*(?:-r|-f|--find-links)[\s=])/i.test(c)) return false;
        return urls(c).some(u => !LIST.some(p => owns(p, u)) && !(u.host === 'github.com' && LIST.some(p => p.org?.toLowerCase() === u.pathname.split('/')[1].toLowerCase())) && !['registry.npmjs.org', 'pypi.org', ...MIRRORS].includes(u.host));
      });
      if (odd) return give(p, { kind: 'different', pasted: odd.length > 90 ? odd.slice(0, 90) + '…' : odd, official: '', added: true });
    }
    if (pkg && !got.length) {
      const real = LIST.find(p => p.cmds.some(c => pkgsOf(c).includes(pkg)));
      if (real) return plus(real, { kind: 'changed', pasted });
      if (quiet(pkg)) return null;
    }
    // Same package, but downloaded from somewhere other than the usual registry.
    if (pkg && /(?:--registry|index-url|--index|\s-i)[= ]/i.test(text)) {
      const p = LIST.find(p => p.cmds.some(c => pkgsOf(c).includes(pkg)));
      if (p) return got.every(u => ['registry.npmjs.org', 'pypi.org'].includes(u.host)) ? give(p, { kind: 'changed', pasted: pkg }) : plus(p, { kind: got.every(u => MIRRORS.includes(u.host)) ? 'unknown' : 'different', pasted, mirror: true });
      const q = claims(pkg);
      return q && !quiet(pkg) ? give(q, poses(pkg, q) ? { kind: 'different', pasted: pkg + ' from ' + pasted } : { kind: 'addon', pasted: pkg, official: '', command: '' }) : null;
    }
    const target = got.length ? got.map(u => u.host + u.pathname).join(' ') + (mcp ? ' ' + text.replace(/\bclaude\b/i, '') : '') : pkg;
    const like = LIST.find(p => got.length && got.every(u => owns(p, u))) || LIST.find(p => {
      if (p.skip && (got.length ? got.every(u => p.skip.test(u.host + u.pathname)) : p.skip.test(pkg))) return false;
      if (p.common) return got.length ? reads(target + ' ' + got.map(u => u.typed).join(' '), p) : claims(pkg) === p;
      return has(target, p) || got.some(u => named(u.typed, p));
    }) || LIST.find(p => got.some(u => misspelt(u.typed.split(/[\/?#:]/)[0], p)));
    const twin = got.map(posesAs).find(Boolean);
    if (twin) return give(twin, { kind: 'different', pasted });
    if (like && got.some(u => like.users?.test(u.host + u.pathname))) return give(like, { kind: 'different', pasted, posted: true });
    if (like && got.some(u => like.org && u.pathname.split('/')[1].toLowerCase() === like.org.toLowerCase() && COPY.test(u.host + u.pathname))) return give(like, { kind: 'page', pasted, copy: true });
    if (like && got.length && got.every(u => u.protocol === 'https:' && (owns(like, u) || like.cmds.flatMap(urls).some(o => where(o) === where(u))))) return plus(like, { kind: 'page', pasted, before: like.before === text });
    const theirs = like?.org && got.length && got.every(u => u.protocol === 'https:' && ['github.com', 'raw.githubusercontent.com'].includes(u.host) && u.pathname.split('/')[1].toLowerCase() === like.org.toLowerCase());
    if (theirs) return null;
    if (like && !got.length && !poses(pkg, like)) return give(like, { kind: 'addon', pasted, official: '', command: '' });
    if (like) return give(like, { kind: 'different', pasted, ...(like.pkg && !got.length ? { official: like.pkg, command: `npm install -g ${like.pkg}` } : {}) });
    if ((pkg && !got.length) || !(runs || mcp)) return null;
    const onPage = LIST.find(p => mentions(title, p));
    if (onPage) return give(onPage, { kind: 'unknown', pasted });
    return { ...base, kind: 'unknown', pasted };
  }

  // For someone who pastes a web address instead of a command. Only the website and the extension's own window use this.
  function link(raw, { os = '' } = {}) {
    const s = (raw || '').trim();
    if (s.length > 2000 || !/^(?:https?:\/\/)?[^\s\/@:]+\.[^\s\/@:.]{2,}(?::\d+)?(?:[\/?#]\S*)?$/i.test(s)) return null;
    if (/^[^\/?#]+\.(?:dmg|exe|pkg|msi|deb|rpm|bat|cmd|txt|pdf|json)$/i.test(s)) return null;
    let u;
    try { u = new URL(/^https?:/i.test(s) ? s : 'https://' + s); } catch { return null; }
    const typed = s.replace(/^https?:\/\//i, '').split(/[\/?#]/)[0], first = u.pathname.split('/')[1].toLowerCase();
    const give = (p, kind) => ({ kind, link: true, inside: [], text: s, pasted: typed, official: p?.own[0] || '', product: p, command: kind === 'lookalike' && p ? forOS(p, os) : '' });
    const fake = reported(u);
    if (fake) return { ...give(fake.p, 'lookalike'), report: fake.rep };
    if (u.host === 'github.com') {
      const twin = posesAs(u);
      if (twin) return { ...give(twin, 'lookalike'), official: 'github.com/' + twin.org };
      const p = LIST.find(p => p.org?.toLowerCase() === first || p.pages?.test(u.host + u.pathname));
      if (p) return give(p, POSTS.test(u.host + u.pathname) || COPY.test(u.host + u.pathname) ? 'shared' : 'site');
      const q = LIST.find(p => !p.skip?.test(u.host + u.pathname) && (p.common ? reads(u.pathname, p) : has(u.pathname, p)));
      return q ? { ...give(q, 'fork'), pasted: where(u), official: 'github.com/' + q.org } : give(null, 'unlisted');
    }
    const p = LIST.find(p => owns(p, u));
    if (p) return p.users?.test(u.host + u.pathname) ? give(p, 'shared') : AWAY(u) ? { ...give(p, 'shared'), away: true } : give(p, u.protocol === 'https:' ? 'site' : 'unlisted');
    // Anyone can make a page on Google Sites, so the name is in the path instead of the host.
    const page = u.host === 'sites.google.com' && LIST.find(p => u.pathname.split('/').some(w => reads(w, p)));
    if (page) return give(page, 'lookalike');
    if (known(u.host)) return give(null, 'unlisted');
    const q = LIST.find(p => !p.skip?.test(u.host + u.pathname) && (p.common ? reads(typed, p) : named(typed, p))) || LIST.find(p => misspelt(typed.split(':')[0], p));
    return give(q || null, q ? 'lookalike' : 'unlisted');
  }

  // Someone who only knows the tool's name gets its official command.
  function asked(raw, { os = '' } = {}) {
    if (!raw || raw.length > 80) return null;
    const s = raw.toLowerCase().replace(/\b(?:how|to|do|can|i|install|installing|download|get|set|up|setup|the|official|command|for|on|my|a|mac|macos|windows|linux)\b|[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const p = LIST.find(p => [p.name.toLowerCase(), p.name.toLowerCase().replace(/ (?:cli|build|mcp)$/, ''), p.name.toLowerCase() + ' cli', ...p.words].includes(s));
    return p ? { kind: 'name', inside: [], text: raw, pasted: '', official: '', product: p, command: forOS(p, os) } : null;
  }

  // Words next to a command that tell people to switch off their protection first. "You don't need to turn it off" is fine.
  const GUARD = '(?:anti[- ]?virus|virus (?:protection|scanner)|(?:windows |microsoft )?defender|real[- ]time protection|smart ?screen|gatekeeper|firewall|security (?:software|tools?|protection))(?! (?:rules?|windows?|page|tab)\\b)';
  const OFF = '(?:turn(?:ing)? off|switch(?:ing)? off|disabl(?:e|ing)|deactivat(?:e|ing)|paus(?:e|ing)|stop(?:ping)?|clos(?:e|ing)|quit(?:ting)?|uninstall(?:ing)?|remov(?:e|ing))', ANY = '(?: (?:your|the|any|all|my|other|existing|windows|mac|macos|system|temporarily))*';
  const LURE = new RegExp(`(?<!\\b(?:don['’]?t|do not|never|not to|(?:no|not|don['’]?t) need to|(?:not|don['’]?t) have to) )\\b(?:${OFF}${ANY} ${GUARD}|(?:turn|switch)${ANY} ${GUARD} off|${GUARD} (?:must|should|has to|needs to) be (?:turned |switched )?(?:off|disabled|paused|stopped))\\b`, 'i');
  const SHUT = '(?:关闭|关掉|關閉|關掉|停用|禁用|退出|卸载|卸載)', SHIELD = '(?:杀毒|殺毒|防毒|杀软|防火墙|防火牆|安全软件|安全軟體|安全中心|360)';
  const LURE_CN = new RegExp(`(?<!不要|不用|不需要|无需|無需|不必|别|別|勿)(?:${SHUT}[^，。,.\\n]{0,8}${SHIELD}|(?:把|将|將)[^，。,.\\n]{0,6}${SHIELD}[^，。,.\\n]{0,4}${SHUT})`);
  const lures = raw => { const t = raw.replace(/\s+/g, ' '); return LURE.test(t) || LURE_CN.test(t); };
  const LURED = { kind: 'danger', lure: true, extra: false, pasted: '', official: '' };

  // Someone copied the words around an official command too. This only changes the wording of a mild answer, never a warning,
  // and only plain words count: no options, addresses, symbols or names of programs.
  function compare(raw, o) {
    const r = judge(raw, o);
    if (r && ['changed', 'page', 'addon', 'unknown'].includes(r.kind) && lures(raw)) return { ...r, ...LURED };
    // A number, a bullet or "First," in front of an official command, as in a list of steps.
    const step = (raw || '').trim(), one = step.replace(/^(?:\d{1,2}[.)]|[-*•]|(?:first|then|next),)\s+/i, ''), whole = one !== step && judge(one, o);
    if (whole?.kind === 'official') return { ...whole, kind: 'changed', extra: true, text: raw };
    // The apostrophe in "Here's the command" would otherwise count as an open quote.
    const word = r?.added && raw.replace(/(?<=[a-z])'(?=(?:s|t|re|ll|ve|d|m)\b)/gi, '’');
    if (word && word !== raw && judge(word, o)?.kind === 'changed') return extra(word) || r;
    return r?.kind === 'changed' && extra(raw) || r;
  }
  function extra(raw, r = judge(raw)) {
    if (/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/.test(raw)) return null;
    const last = lines(raw).map(norm).at(-1) || '';
    for (const [i, l] of NORMED.entries()) for (const [j, c] of l.entries()) {
      if (last !== c && !/(?:[:：]|^\d{1,2}[.)])\s*$/.test(last.endsWith(c) ? last.slice(0, -c.length) : '')) continue;
      const around = [...raw.split(/\r\n?|\n/).filter(l => l.trim()).slice(0, -1), last.slice(0, -c.length)].filter(l => l.trim());
      if (around.length && around.every(l => /^\s*(?:[\p{L}\p{N}\s.,:：'’()!?，。！？、（）]|(?<=\p{L})-(?=\p{L}))+$/u.test(l) && !PROGRAM.test(l))) return { kind: 'changed', inside: [], text: raw, pasted: '', official: '', ...r, extra: true, product: LIST[i], command: LIST[i].cmds[j], ...(lures(raw) && LURED) };
    }
    return null;
  }

  // The maker's own package of an earlier version. Only a plain install of exactly that package counts.
  const older = (raw, o) => {
    const name = raw?.trim().match(/^(?:(?:npm|pnpm|bun) (?:i|install|add)|yarn global add)(?: (?:-g|--global))? ([\w-]+)(?:@[\w.-]+)?(?: (?:-g|--global))?$/)?.[1], p = name && LIST.find(p => p.old === name);
    return p ? { kind: 'page', older: true, inside: [], text: raw, pasted: name, official: '', product: p, command: forOS(p, o?.os) } : null;
  };
  const PLAIN = 'is are this that the it site website page link address safe real official legit from at on here for and or please visit see'.split(' ');
  // People also paste a whole message with an address in it. The most worrying address decides the answer,
  // and a good address says nothing good about a command around it.
  function look(raw, o) {
    // Commands copied from Markdown or a chat often keep their backticks.
    if (raw && raw.length <= 6000) raw = raw.trim().replace(/^(`{1,3})(?:[\w-]*\r?\n)?([^`]+)\1$/, '$2').trim();
    const r = compare(raw, o) || link(raw, o) || asked(raw, o) || older(raw, o) || (raw && raw.length <= 6000 && /\b(?:brew|winget)\s/i.test(raw) ? extra(raw) : null);
    if (r || !raw || raw.length > 6000) return r;
    const busy = /[|;&`$\\]|(?<![\w./])(?:sudo|git|sh|bash|zsh|powershell|cmd|npm|npx|pip3?|brew|winget|install|chmod|rm|mv|python3?|node)\s/i.test(raw);
    // Only the download half of an official command.
    const half = FETCH.test(raw) && LIST.find(p => urls(raw).length && urls(raw).every(u => p.cmds.flatMap(urls).some(o => o.host + o.pathname === u.host + u.pathname)));
    if (half) return { kind: 'changed', inside: [], text: raw, pasted: urls(raw)[0].host, official: '', product: half, command: forOS(half, o?.os) };
    // Any unknown word could be a command, so an address is called real only by itself or in a plain question about it.
    const words = raw.toLowerCase().replace(/\b(?:go to|to (?:install|download))\b/g, ' ').split(/[\s,?!<>()"'，。？！]+/).filter(Boolean);
    const alone = !/[\r\n]./.test(raw) && words.every((w, i) => PLAIN.includes(w) || link(w.replace(/[.:]+$/, ''))?.kind === 'site' || i && LIST.some(p => p.words.includes(w)));
    const found = [...new Set([...raw.matchAll(/https?:\/\/[^\s"'<>`|，。！？、；：（）]+/gi)].map(m => m[0]).concat(busy ? [] : raw.split(/[\s"'<>`|，。！？、；：（）]+/)))]
      .map(w => link(w.replace(/[.,;:!?)\]]+$/, ''), o)).filter(Boolean);
    return found.find(l => l.kind === 'lookalike') || found.find(l => ['shared', 'fork'].includes(l.kind)) || (alone && found.length && found.every(l => l.kind === 'site') ? found[0] : null);
  }

  // Shared wording, so the extension and the website always say the same thing.
  function say(r) {
    const n = r.product?.name, note = r.product?.note ? ' ' + r.product.note : '';
    if (r.added) return { tone: 'stop', head: 'Something was added to this command', line: `It starts like the official ${r.product.name} command, but the part below isn’t in it. Don’t run it unless you know what it does.` };
    if (r.mirror && r.kind === 'different') return { tone: 'stop', head: 'Right name, wrong source', line: `It asks for ${r.product.name} but downloads it from ${r.pasted}. Don’t run it unless that is your company’s own source.` };
    if (r.posted) return { tone: 'stop', head: `This isn’t the official ${r.product.name} command`, line: `Don’t run it. The site is ${r.product.by}’s, but anyone can post there.` };
    if (r.away) return { tone: 'ask', head: 'This link can lead somewhere else', line: `It starts on ${r.product.by}’s site, but it carries another address that it may send you to.` };
    if (r.lure) return { tone: 'stop', head: 'Don’t turn off your protection', line: `Text that asks for that is often a trick. ${r.command ? 'Leave it on and use only the official command.' : 'Don’t run the command that came with it.'}` };
    if (r.extra) return { tone: 'ask', head: 'You copied some extra text', line: 'Here’s the official command by itself. Use this one.' };
    if (r.before) return { tone: 'ask', head: `This is ${n}’s older address`, line: `It’s still ${n}’s, but their guide now uses the command below.` };
    if (r.older) return { tone: 'ask', head: `This installs an older ${n}`, line: `The same npm account publishes it, but ${n}’s guide now uses the command below.` };
    if (r.copy) return { tone: 'ask', head: 'This may be someone else’s copy', line: `GitHub can show other people’s changes under ${r.product.by}’s name when the address has a commit code. Use the official command.` };
    if (r.plain) return { tone: 'ask', head: 'Right address, but not a safe connection', line: 'It uses http, so someone on the same network could swap the file. The official command uses https.' };
    if (r.report) return { tone: 'stop', head: 'Reported as fake', line: `${r.report.by} reported this address in ${r.report.date}. Don’t run or install anything from it.` };
    return {
      official: { tone: 'ok', head: `This is the official ${n} command`, line: `It matches ${r.product?.by}’s guide word for word.${r.also ? ` ${r.also} now installs this way too.` : ''}` },
      different: { tone: 'stop', head: `This isn’t the official ${n} command`, line: `Don’t run it. It uses the name but comes from somewhere else.${note}` },
      danger: { tone: 'stop', head: 'Don’t run this', line: `${r.why} No real website needs you to do that.` },
      changed: { tone: 'ask', head: `It’s ${r.product?.by}’s, with something changed`, line: 'It isn’t word for word what their guide says. That’s normal if you chose a version or an option.' },
      page: { tone: 'ask', head: 'Right site, wrong address', line: `${r.pasted} is ${r.product?.by}’s, but their guide uses another address.${note || ' It could be a typo, so use the official command.'}` },
      addon: { tone: 'ask', head: `This isn’t ${n} itself`, line: 'It has the name in it, so it may be someone’s add-on. Check who made it before you install it.' },
      site: { tone: 'ok', head: `This is ${r.product?.by}’s real site`, line: 'Copied a command there? Paste that here too.' },
      shared: { tone: 'ask', head: 'Don’t run commands from this page', line: `The site is ${r.product?.by}’s, but one of its users made this page.` },
      lookalike: { tone: 'stop', head: `Don’t trust this ${n} address`, line: `It borrows the name, but the real one is ${r.official}. Don’t install anything from it.` },
      name: { tone: 'ok', head: `Here’s the official ${n} command`, line: `It comes from ${r.product?.by}’s guide.${note}` },
      fork: { tone: 'ask', head: `This GitHub page isn’t ${r.product?.by}’s`, line: 'Someone else runs it. It could be a copy or an add-on, so check who made it first.' },
      unlisted: { tone: 'ask', head: 'We don’t know this one', line: 'It could be fine or fake. Find the maker’s own site before you run anything.' },
      unknown: { tone: 'ask', head: 'We don’t know this one', line: `${r.mirror ? `It installs ${n}, but downloads it from ${r.pasted}.` : n ? `This page mentions ${n}, but the command downloads from ${r.pasted}.` : `It downloads from ${r.pasted} and runs right away.`} Find the same command on the maker’s own site first.` },
      // Only the website uses these two, when there's nothing to compare.
      mention: { tone: 'ask', head: `Not an official ${n} command we know`, line: 'It could be fine or fake. The official one is safer.' },
      none: { tone: 'ask', head: 'We can’t check this', line: 'We only check install commands, links and tool names. This may still be unsafe to run.' }
    }[r.kind];
  }
  root.BYI = { compare, link, look, say, LIST, REPORTS, CHECKED };
})(globalThis);
