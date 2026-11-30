# AI Teammates

Give a bot a name and a job, talk to it one-on-one, or bring several specialists into the same conversation. Each bot has its own memory and can work in a Linux desktop you can watch and control.

**[Open the Railway web preview](https://ai-teammates-production-08fd.up.railway.app) · [Run locally](#run-locally) · [Usage and limits](docs/usage-billing.md)**

The hosted release is web-only. Sign in to open the workspace and view your account. AI replies, handoffs, memory and live desktops run in the local setup, where a Trigger.dev development worker handles each turn. The hosted pricing page directs visitors to that setup.

## What a teammate can do

| In the full app               | How to try it                                                                                                                                                                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Remember across conversations | Tell a bot “Remember that my cat is named Oliver” in a direct chat. Address the same bot in a group and ask for the name. Each bot keeps its own `MEMORY.md` in its sandbox.                                                           |
| Hand a task to a specialist   | Create two bots with different jobs. Choose **Create a groupchat** in the sidebar, select both, then pick a recipient in the composer. A bot can hand the turn to another member. The avatar beside each reply identifies the speaker. |
| Work in a desktop             | In a direct chat, ask a bot to write a file or show a screenshot. Open the desktop panel to watch, then click the preview to use its mouse and keyboard in fullscreen.                                                                 |
| Track usage                   | Open **Usage** from the account menu. The ledger tracks AI spend and booked sandbox time against the current Clerk subscription period and shows when the allowance resets.                                                            |

## Run locally

Use **Node.js 24**, npm, and a fresh development database. You will need a Clerk development instance with personal billing, a Neon Postgres database, a Trigger.dev project, and a Google or Groq API key. For memory and computer use, select a default region in your Daytona organization and create an API key.

1. Clone the repo and install the locked dependencies.

   ```sh
   git clone https://github.com/singh-himanshu3/ai-teammates.git
   cd ai-teammates
   npm ci
   ```

2. Create `.env.local` in the project root. Both local processes read this file. Set the provider key that matches the model you select in the composer.

   ```dotenv
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   DATABASE_URL=postgresql://...pooled-connection...
   DATABASE_URL_UNPOOLED=postgresql://...direct-connection...
   TRIGGER_SECRET_KEY=tr_dev_...
   GOOGLE_GENERATIVE_AI_API_KEY=...
   GROQ_API_KEY=...
   DAYTONA_API_KEY=...
   ```

   In [trigger.config.ts](trigger.config.ts), set `project` to the project reference that issued your development key. For a fork, point Sentry at your own project before starting the app. Its public DSN and build configuration are described in the [monitoring guide](docs/sentry.md).

3. Enable the personal **Pro** plan (slug `pro`) on your Clerk development instance and give your test account an active subscription through development checkout. The [plan catalog](clerk-billing.json) defines the plan. Pro includes $5 in AI usage and 20 booked sandbox hours per subscription period, with up to three stored sandboxes per account.

4. Check the connection, apply the schema to your development database, and start the web app.

   ```sh
   npm run db:check
   npm run db:push
   npm run dev
   ```

5. In a **second terminal** at the repo root, start the worker. Sign in to Trigger.dev if prompted and keep both terminals running.

   ```sh
   npm run trigger:dev
   ```

   Open [localhost:3000](http://localhost:3000), sign in and create your first bot. For a quick smoke test, ask it to introduce itself in one sentence. Then try the memory example above to exercise a sandbox.

## How a turn works

1. The Next.js app authenticates the user with Clerk. The composer sends the selected bot and model with the chat request.
2. The Trigger.dev worker loads the conversation and the bot’s instructions. The AI SDK streams the response and tool results back to the chat.
3. Before a model call or sandbox session, the app reserves usage in Neon. A bot’s first desktop session or memory write provisions its Daytona sandbox. Later conversations reuse that assignment.

| Code                                                            | Responsibility                                             |
| --------------------------------------------------------------- | ---------------------------------------------------------- |
| [app](app) and [components/chat.tsx](components/chat.tsx)       | Workspace, chat composer, streamed messages and tool cards |
| [trigger/chat.ts](trigger/chat.ts)                              | Model selection, group turns, handoffs and tool execution  |
| [lib/agent](lib/agent)                                          | Bot instructions, memory, Daytona tools and desktop access |
| [lib/usage](lib/usage) and [lib/db/schema.ts](lib/db/schema.ts) | Allowances, reservations, sandbox leases and data model    |

## Deployment and checks

Railway builds the Next.js service from `main` with `npm run build` and serves it with `npm start`. The hosted service sets `WEB_ONLY=true` to keep worker-backed actions disabled before they can book usage. Leave this variable unset to run the full app locally. Keep the local `tr_dev_...` key in your development environment.

```sh
npm run typecheck
node --test --test-concurrency=1 "scripts/*.test.mjs"
npm run build
```

The default suite uses mocks for cloud operations. The [usage guide](docs/usage-billing.md) describes the opt-in database integration test and how reservations settle. The [Sentry guide](docs/sentry.md) covers error reporting and production source maps.
