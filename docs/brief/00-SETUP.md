# 00 — Setup: what to install before you start

Do these steps once, in a terminal, **inside your project folder** (the folder with `index.html`).
Lines starting with `/` are typed **inside Claude Code**. Other lines are typed in the normal terminal.

You need: Claude Code (latest), Node.js 20.19+ (22 LTS recommended), Git, Google Chrome.

---

## 1. Plugins and skills (inside Claude Code)

| What | Why you need it | Command |
|---|---|---|
| **frontend-design** (official Anthropic plugin) | Pushes Claude away from generic "AI-looking" UI; makes it choose bold type, colour and layout on purpose | `/plugin install frontend-design@claude-plugins-official` |
| **Anthropic example skills** (includes `webapp-testing`, `theme-factory`, `canvas-design`, `brand-guidelines`) | `webapp-testing` lets Claude test the site with Playwright; `theme-factory` helps explore colour/type themes | `/plugin marketplace add anthropics/skills` then `/plugin install example-skills@anthropic-agent-skills` |
| **Chrome DevTools MCP + skills** (official Google) | Lighthouse audits, performance traces, accessibility checks, console errors | `/plugin marketplace add ChromeDevTools/chrome-devtools-mcp` then `/plugin install chrome-devtools-mcp@chrome-devtools-plugins` |

After installing, run `/reload-plugins` (or restart Claude Code) and check with `/plugin`.

## 2. MCP servers (normal terminal)

**Playwright** — lets Claude open your site and the 100+ reference sites in a real browser and take screenshots:

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

**Image generation — `mcp-image` (Google "Nano Banana 2" and "Nano Banana Pro" models).**
It can generate new images **and edit images using your product photo as a reference**, which is what we need
so the T-shirt pattern stays correct.

1. Get a Gemini API key at **Google AI Studio** (aistudio.google.com → Get API key). Image generation is paid per image; set a budget limit in Google Cloud billing.
2. Add the server (replace the key and the folder path with your own **absolute** path):

```bash
claude mcp add mcp-image --scope user \
  --env GEMINI_API_KEY=PASTE_YOUR_KEY_HERE \
  --env IMAGE_QUALITY=quality \
  --env IMAGE_OUTPUT_DIR=/ABSOLUTE/PATH/TO/your-project/assets/generated \
  -- npx -y mcp-image
```

`IMAGE_QUALITY=quality` uses Nano Banana Pro (best, slower). Use `balanced` while testing ideas to save money.

3. Optional — install its prompt-writing skill too:

```bash
npx mcp-image skills install --path ~/.claude/skills
```

Never put your API key in the project files or commit it to Git.

## 3. Optional: real agent teams (many Claude sessions working together)

Normal **subagents** already work with no setup, and the brief uses them. If you also want *agent teams*
(an experimental feature where several full Claude sessions talk to each other), add this to
`.claude/settings.json` in the project:

```json
{
  "env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" }
}
```

More agents = faster, but much higher token usage. Start with subagents.

## 4. Check everything is connected

Start Claude Code in the project folder and type `/mcp`. You should see **playwright**, **chrome-devtools** and **mcp-image** as connected.
Then type `/plugin` and confirm **frontend-design** and **example-skills** are enabled.

## 5. Start the redesign

Put this kit's files into your project folder (see `README.md`), then in Claude Code type:

```
Read CLAUDE.md and docs/brief/01-PROMPT.md, then start Phase 0. Use plan mode first.
```

(Press Shift+Tab to switch to plan mode before you send it, so Claude shows you the plan first.)

Optional, if you use Figma: Figma's official MCP server lets Claude push the finished pages into Figma for you to tweak.
