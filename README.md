# Hi, I'm Muhammad Shehryar (Sherry)

Full-stack developer at VisionTech in Islamabad, Pakistan. I build web apps with **TypeScript, React, Next.js, Node.js and Django**, and ship each one with tests, CI and a live URL. Right now I'm going deeper into **blockchain and AI**.

**[Portfolio: shehryartariq.me](https://shehryartariq.me)** · [Blog: sherrybuilds.tech](https://sherrybuilds.tech) · [LinkedIn](https://www.linkedin.com/in/muhammadshehryartariq/)

---

## Featured: Barabar

**[Open Barabar](https://usebarabar.com)** · [Split a bill without signing up](https://usebarabar.com/bill-split-calculator) · private code

Trips, dinners, rent, electricity: Barabar works out who owes whom, keeps track of what's due, and shows where your money goes. Free, with no ads.

<a href="https://usebarabar.com"><img src="docs/barabar-home.jpg" alt="Barabar home page with an example trip: three shared costs and who pays whom" width="80%"></a>

- **Split any way you like.** Equally, by amount, by shares, by percent or by who had what. Friends don't need an account: add them by name.
- **Shares always add up.** Amounts are stored as whole paisa, never as decimals, and the rounding is shared out so the total matches the bill exactly.
- **Settle up person to person.** See who pays whom, copy their JazzCash, Easypaisa or bank details, and send a reminder on WhatsApp.
- **Keep up with bills.** Rent, electricity, gas, internet and school fees, with what's late and what's due this week. Marking one paid records the spending and moves the next due date on.
- **Ask an AI assistant.** Barabar is also a read-only MCP server with OAuth sign-in, so you can connect Claude or ChatGPT and ask "Whom do I need to pay?".

**Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, PostgreSQL with Drizzle, Better Auth, Vitest, Playwright with axe.

## Projects

<!-- projects:start -->

### AI

| Project | What it does | Stack |
|---|---|---|
| **[Bitebox](https://github.com/Shahryartariq/bitebox)** · [live](https://bitebox-recipes.vercel.app) | Recipe website: search about 800 recipes and Pakistani favourites, cook with what you have, import any recipe link, and ask AI for ingredient swaps. Next.js, TypeScript, Gemini. | Next.js, TypeScript, Tailwind CSS, Vercel AI SDK, Google Gemini, Vitest, Playwright |
| **[Tensorwire](https://github.com/Shahryartariq/tensorwire)** · [live](https://tensorwire.vercel.app) | Today's AI news on one page. Reads 58 feeds from AI labs, newsrooms and independent builders every hour, and lists each story once with every source. | Next.js, TypeScript, Vitest, Playwright |
| **[TidyText](https://github.com/Shahryartariq/tidytext)** · [live](https://tidytext.vercel.app) | Free, private text cleaner. Fixes PDF line breaks, removes extra spaces and duplicates, fixes grammar, paraphrases and counts words, all in the browser. | Django, JavaScript, Python, Transformers.js, Docker |

### Blockchain

| Project | What it does | Stack |
|---|---|---|
| **[Hashwire](https://github.com/Shahryartariq/hashwire)** · [live](https://hashwire.vercel.app) | Crypto news by blockchain. 22 networks, each with its own page, live price and 24h change. Reads 38 feeds every hour and groups reports of the same story. | Next.js, TypeScript, CoinGecko API, Vitest, Playwright |
| **[Portfolio](https://github.com/Shahryartariq/portfolio)** · [live](https://shehryartariq.me) | My portfolio. The experience timeline is a hash-linked chain you can verify in the browser, the contact form does proof of work before sending, and my GitHub contributions render as a 3D city. | Next.js, TypeScript, Web Crypto, Web Workers, Playwright |
| **[Satscope](https://github.com/Shahryartariq/satscope)** · [live](https://satscope.vercel.app) | Bitcoin wallet checkup. Finds inscriptions and Runes at risk of being spent by accident and fixes them in one signed transaction (PSBT); proves address ownership with BIP-322. | Next.js, TypeScript, LaserEyes, Playwright |

### Real-time and social

| Project | What it does | Stack |
|---|---|---|
| **[Whisperbox](https://github.com/Shahryartariq/whisperbox)** · [live](https://getwhisperbox.vercel.app) | Ask a question, share the link and read anonymous answers as they arrive. Nobody signs up. Firestore security rules do the protecting, and they have their own tests. | Next.js, TypeScript, Tailwind CSS, Firebase, Playwright |
| **[Zaproom](https://github.com/Shahryartariq/zaproom)** · [live](https://zaproom.vercel.app) | Video, voice and text chat in the browser with no sign-up: a live lobby of rooms, a global chat with private messages, text-only rooms and random 1-to-1 stranger chat. | Next.js, TypeScript, LiveKit, WebRTC, Playwright |

### Everyday tools

| Project | What it does | Stack |
|---|---|---|
| **[Listzero](https://github.com/Shahryartariq/listzero)** · [live](https://listzero.vercel.app) | A to-do list for busy minds. Quick add reads the date, priority and list from a sentence, Today shows one number to bring to zero, and focus mode puts one task on screen. Works offline, syncs across devices, supports shared lists. | React, Vite, TypeScript, Vitest, Playwright |
| **[Luckbox](https://github.com/Shahryartariq/luckbox)** · [live](https://luckbox-kappa.vercel.app) | Eight browser games, from Blackjack and Mines to Sudoku, 2048 and an unbeatable Tic Tac Toe. No sign-up; your records stay in your browser. | Vite, TypeScript, Playwright |
| **[Plainplay](https://github.com/Shahryartariq/plainplay)** · [live](https://plainplay.vercel.app) | YouTube without the rabbit hole. Search, watch and leave: no feed, no recommendations, no comments, no Shorts. Saves your place and turns playlists into courses. | Next.js, TypeScript, YouTube Data API, Playwright |
| **[Playpace](https://github.com/Shahryartariq/playpace)** · [live](https://getplaypace.vercel.app) | How long a YouTube playlist takes at any speed, with daily watch plans you can add to your calendar. 12 languages, including Urdu and Arabic. | Next.js, TypeScript, YouTube Data API, Playwright |
| **[Skycast](https://github.com/Shahryartariq/skycast)** · [live](https://getskycast.vercel.app) | Pakistan weather for 50 cities: live conditions, 5-day forecasts, air quality and ten years of climate data. The page colour follows the real sky. | Next.js, TypeScript, OpenWeather, Vitest, Playwright |

### Developer tools

| Project | What it does | Stack |
|---|---|---|
| **[Authforge](https://github.com/Shahryartariq/authforge)** · [live](https://getauthforge.vercel.app) | Auth to drop into any new Next.js app: email and password, Google and GitHub, two-factor, passkeys, roles and an admin panel. | Next.js, TypeScript, Better Auth, Drizzle, PostgreSQL |
| **[Seekvo](https://github.com/Shahryartariq/seekvo)** · [live](https://seekvo.vercel.app) | File search and cleanup for Windows that reads the NTFS index directly. In development: the search engine is written, and the site has a working demo. | Next.js, Tauri, Rust, TypeScript |
| **[Wipeout](https://github.com/Shahryartariq/wipeout-dev)** · [live](https://getwipeout.vercel.app) | Windows app that deletes folders Windows won't let you delete. Names the dev server, terminal or app holding a folder, stops it with one click, and wipes node_modules fast. | Electron, JavaScript, C#, PowerShell |

<!-- projects:end -->

**What the Next.js apps have in common:** strict TypeScript, unit and end-to-end tests on desktop and mobile (including automated accessibility checks), GitHub Actions CI, a strict Content Security Policy, and SEO basics (sitemap, Open Graph images, canonical URLs).

## Open source

Merged:

- **tailwind-merge:** [stop `translate-none` from overriding a later `translate-x`, `translate-y` or `translate-z` class](https://github.com/dcastil/tailwind-merge/pull/777), released in v3.7.3
- **tailwind-merge:** [make `scale-none` merge with the other scale classes](https://github.com/dcastil/tailwind-merge/pull/783)
- **tailwind-merge:** [stop `line-clamp` from keeping earlier `overflow-x` and `overflow-y` classes](https://github.com/dcastil/tailwind-merge/pull/784)
- **sanitize-html** (ApostropheCMS): [keep `transformTags` names from leaking into later closing tags](https://github.com/apostrophecms/apostrophe/pull/5782)
- **launder** (ApostropheCMS): [accept `mailto:`, `tel:` and `sms:` in any letter case](https://github.com/apostrophecms/apostrophe/pull/5785)
- **Ant Design:** [document the Tour `steps` prop and correct the `onChange` description](https://github.com/ant-design/ant-design/pull/60043)
- **Material UI:** [fix the color manipulators for space-separated `rgb()` and `hsl()` colors](https://github.com/mui/material-ui/pull/49965)
- **Ant Design:** [document the DirectoryTree default values for `blockNode` and `showIcon`](https://github.com/ant-design/ant-design/pull/60285)
- **Ant Design:** [keep the `style` and `className` of the Skeleton avatar, title and paragraph](https://github.com/ant-design/ant-design/pull/60302)
- **Hono** (zod-openapi): [drop the regex of a path parameter from the document paths](https://github.com/honojs/middleware/pull/2410)
- **NestJS Swagger:** [keep the `enumSchema` description of a named enum](https://github.com/nestjs/swagger/pull/4416)
- **Svelte:** [evaluate the expression inside a valueless `<option>` once](https://github.com/sveltejs/svelte/pull/20052)

Co-authored (my pull request was replaced by a maintainer's, which is merged and credits me):

- **better-auth:** [load auth configs that import `server-only`](https://github.com/better-auth/better-auth/pull/13599)
- **React Hook Form:** [validate the new rows of a field array in `setValue` instead of the previous inputs](https://github.com/react-hook-form/react-hook-form/pull/14220)
- **viem** (Ethereum): [derive the `yParity` of an EIP-7702 authorization from `v`](https://github.com/wevm/viem/pull/6007)

In review:

- **Material UI:** [generate the component color tokens for custom palette colors](https://github.com/mui/material-ui/pull/50250)
- **Prettier:** [fix extra indentation in nested parentheses in CSS values](https://github.com/prettier/prettier/pull/20904)
- **Socket.IO:** [restore the session when the last packet has been purged](https://github.com/socketio/socket.io/pull/5704)
- **Mantine:** [respect the alignment and offset of `use-scroll-into-view` when the target is already at the start edge](https://github.com/mantinedev/mantine/pull/9824)
- **Ant Design** (TreeSelect): [keep the order of values that are not in the tree](https://github.com/react-component/tree-select/pull/697)
- **Supabase** (supabase-js): [send `Date` filter values as ISO 8601](https://github.com/supabase/supabase-js/pull/3164)
- **Prisma:** [convert list elements in `set`, `push` and list filters](https://github.com/prisma/orm/pull/31677)
- **tRPC:** [report stream-like results in `httpBatchLink` calls to `onError`](https://github.com/trpc/trpc/pull/8387)
- **Hugging Face** (huggingface.js): [hash only the new data for repeated appends to git repos](https://github.com/huggingface/huggingface.js/pull/3131)
- **Ollama** (ollama-js): [cancel the request when a stream is left early](https://github.com/ollama/ollama-js/pull/361)
- **Mermaid:** [warn when a class diagram link or callback names an undeclared class](https://github.com/mermaid-js/mermaid/pull/9547)
- **TypeORM:** [apply the id transformer when comparing saved relations](https://github.com/typeorm/typeorm/pull/13222)
- **Sequelize:** [save instances whose version is unknown](https://github.com/sequelize/sequelize/pull/18758)
- **Sequelize:** [create composite unique keys in `createTable`](https://github.com/sequelize/sequelize/pull/18954)
- **Payload CMS:** [backport of a maintainer's v4 fix to 3.x: apply each collection's access rules separately in polymorphic joins](https://github.com/payloadcms/payload/pull/20765)
- **pnpm** (GitHub Action): [name the lockfile of each extra verification record](https://github.com/pnpm/setup/pull/122)
- **Recharts:** [add a `verticalAnchor` prop for the tick labels of `XAxis` and `YAxis`](https://github.com/recharts/recharts/pull/8781)
- **Fabric.js:** [respect the right-to-left direction when text is on a path](https://github.com/fabricjs/fabric.js/pull/11335)
- **Fabric.js:** [keep the text selection drawn when a cached group renders again](https://github.com/fabricjs/fabric.js/pull/11376)
- **Tailwind CSS:** [add the missing IntelliSense suggestions for `filter-none`, `backdrop-filter-none` and negative `hue-rotate` utilities](https://github.com/tailwindlabs/tailwindcss/pull/20790)
- **Tailwind CSS:** [suggest bare spacing values for `auto-rows-*` and `auto-cols-*` utilities in IntelliSense](https://github.com/tailwindlabs/tailwindcss/pull/20792)
- **Alloy** (Rust, Ethereum): [send the MEV-Share refund fields as JSON numbers](https://github.com/alloy-rs/alloy/pull/4690)
- **better-auth:** [stop uuid id defaults from causing Prisma and Drizzle schema drift](https://github.com/better-auth/better-auth/pull/12944)
- **Valibot:** [run the full pipe of missing entries with a fallback](https://github.com/open-circle/valibot/pull/1887)
- **tailwind-merge:** [stop `decoration-slice` and `decoration-clone` from being treated as text decoration colors](https://github.com/dcastil/tailwind-merge/pull/818)
- **launder** (ApostropheCMS): [return the default from `launder.date` for input that is not a date](https://github.com/apostrophecms/apostrophe/pull/5784)

## Other work

- **[smart-contract-secured-federated-learning](https://github.com/Shahryartariq/smart-contract-secured-federated-learning)**: research demo that uses smart contracts to secure federated learning from dishonest servers.
- **[PlantsHome](https://github.com/Shahryartariq/plantshome)**: Android plant-care app in Java with Firebase Auth: daily care tasks, badges and email-verified accounts.

## Tech I use

- **Languages:** TypeScript, JavaScript, Python, Rust, SQL, Java
- **Frontend:** React, Next.js (App Router, Server Components), Vite, Tailwind CSS, accessible HTML and CSS
- **Backend:** Node.js, Express, Django, REST APIs, OAuth 2.0, Better Auth, Auth.js
- **Data:** PostgreSQL (Neon, Supabase), MySQL, MongoDB, Firestore, Prisma, Drizzle
- **Real-time:** WebRTC (LiveKit), Supabase Realtime, Socket.IO
- **AI:** Vercel AI SDK, Google Gemini, Transformers.js
- **Blockchain:** Bitcoin PSBTs, BIP-322, Ordinals and Runes, smart contracts
- **Testing and quality:** Vitest, Playwright, axe-core, Lighthouse
- **DevOps:** Docker, GitHub Actions, Jenkins, Linux, Vercel, AWS EC2, Google Cloud

## Get in touch

Open to full-stack roles and freelance work. The fastest way to reach me is [LinkedIn](https://www.linkedin.com/in/muhammadshehryartariq/).
