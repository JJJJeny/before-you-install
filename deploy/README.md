# Put the website and its counter on Cloudflare

You need a free Cloudflare account and Node.js. Run these in this folder.

1. `sh build.sh`
2. `npx wrangler login` and sign in.
3. `npx wrangler d1 create before-you-install`, then paste the `database_id` it prints into `wrangler.jsonc`.
4. `npx wrangler d1 execute before-you-install --remote --file schema.sql`
5. `npx wrangler deploy`. This puts up the counter, which has no public address of its own.
6. `cd pages`, then `npx wrangler pages project create before-you-install --production-branch main` the first time only.
7. `npx wrangler pages deploy --branch main --no-bundle`. It prints the website's address. Without `--no-bundle`, Wrangler can lose your sign-in halfway.
8. Open that address once with `#owner` at the end, in each browser you use. Your own checks then stop counting.

After a change, repeat steps 1, 5 and 7.

**See the numbers:** open `/numbers/` on the website. Anyone who knows that address can see it, but it holds no personal data.

**Read the notes people send:** in the Cloudflare dashboard, open the D1 database `before-you-install` and its `feedback` table. Or run `npx wrangler d1 execute before-you-install --remote --command "SELECT * FROM feedback ORDER BY id DESC"`. Notes can't be read from the website.

**What it stores:** one number per day, tool and kind of answer, plus the words and date of each note. No pasted command, web address, IP address or cookie.

**What the numbers mean:**

- `visit`, `use` and `helped` count browsers, once each. A phone and a laptop are two.
- `helped` means the person pressed "Copy the official command" after a warning. It's the closest sign that the site stopped a bad install.
- Someone could inflate the numbers on purpose. A rate limit only slows that down.
- The extension isn't counted, because it sends nothing. The Chrome Web Store shows its installs.
- The public line on the home page appears after 25 checks.
