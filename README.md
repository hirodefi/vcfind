# VC Find

**Find the investors who fit your startup, for free: [vcfind.io](https://vcfind.io)**

[![VC Find](https://vcfind.io/share/home.jpg?3)](https://vcfind.io)

Type your website and see the investors who fit it best, going by what they have really backed. Thousands of active investors, worldwide. Completely free and open to everyone: no card, no paid plan.

You can do it on the website, let your own AI agent do it with a free API key, or connect it to Claude, Gemini, ChatGPT or Muse as an MCP server or plugin. This page shows all of them.

## What it is

Raising money is hard, and finding out who to write to takes weeks. Most services that sell investor contacts charge a lot for a short list. VC Find is free for every founder.

Give it your website, or say what you build and where. For each investor you get, where known:

- what kind of investor they are and where they are based
- why they fit you
- the stages and fields they back, and the date of their last deal
- cheque size
- the people to talk to
- website, LinkedIn, X and email

Emails are verified.

## Read more

- [How to find VCs and investors for your startup](https://vcfind.io/insights/how-to-find-investors)
- [How to email investors, with an example](https://vcfind.io/insights/how-to-email-investors)
- [VCs and investors with verified emails](https://vcfind.io/insights/verified-investor-emails)
- [A free VC and investor database, open to everyone](https://vcfind.io/insights/free-investor-database)
- [Investors by field, place, kind and stage](https://vcfind.io/investors)
- [Questions about VC Find](https://vcfind.io/insights/questions)

## How it helps

- **Start with a short list.** A few names that fit are more useful than a thousand that don't.
- **Know them before you write.** Open an investor and see their latest deals, stages and people.
- **Narrow it down.** Ask for "angels in London", "seed" or "leads rounds".
- **Keep the good ones.** Save them to a shortlist with your notes, and take it with you as a file.
- **Let your agent do the legwork.** It can find the investors, read up on them and draft the first email while you build.

## Use it on the website

1. Go to [vcfind.io](https://vcfind.io) and type your website.
2. Your first investors of the day are open, no account needed.
3. Sign up with your email for many more, a narrower search, a shortlist and an API key.

## Connect your AI agent

### 1. Get your key

Sign in at [vcfind.io](https://vcfind.io), open the [Story](https://vcfind.io/story) page and press "create your API key". The key starts with `vcfind_` and is shown once, so save it somewhere safe.

```bash
export VCFIND_KEY="vcfind_your_key_here"
```

### 2. Try it

```bash
curl -H "x-key: $VCFIND_KEY" "https://vcfind.io/v1?for=yourstartup.com"
```

### 3. Tell your agent about it

Paste this into any agent that can run a command or call a web address. Put it in the file your agent reads at the start (`AGENTS.md`, or its system prompt) if you want it to remember.

```text
You can find investors for my startup with VC Find.

Call: GET https://vcfind.io/v1?for=WEBSITE
Header: x-key, with the value of the environment variable VCFIND_KEY

- "for" is my website, or what we build in plain words
- "want" is optional and narrows it down, for example: angels in London
- each call gives the best matches first; for more, call the address in "next"
- there is a daily limit, "left_today" says what is left, so ask me before you use much of it
- never write to an investor without asking me first

My website is yourstartup.com. Start by showing me the ones who fit best and why.
```

### Things to ask it

- "Find investors for us and tell me which three to write to first."
- "Which of these have invested in the last three months?"
- "Find angels in Berlin who back climate startups."
- "Draft a short email to each of the top five. Mention a deal they did that is close to us."

## Add it to your AI (MCP server, Claude, Gemini, ChatGPT, Muse)

VC Find has an MCP server (Model Context Protocol, streamable HTTP) at **https://vcfind.io/mcp**. It has one tool, `find_investors`, with the same search, the same investors and the same daily limit as the website. A key goes in `x-key` or in `Authorization: Bearer`; in AI apps you can also sign in with your VC Find email and password (OAuth), so the tool works from the app's cloud.

### Claude Code

```bash
/plugin marketplace add hirodefi/vcfind
/plugin install vcfind@vcfind
```

Or in one step, on Claude Code 2.1.275 or later:

```bash
/plugin install vcfind --marketplace hirodefi/vcfind
```

The plugin adds the vcfind MCP server and a **find-vcs** skill. It asks for your API key once; leave it empty to try the first investors of the day.

### Gemini CLI

```bash
gemini extensions install https://github.com/hirodefi/vcfind
```

Set `VCFIND_KEY` when it asks. The extension adds the vcfind MCP server and the **find-vcs** skill. (The manifest is at the root of this repository, `gemini-extension.json`.)

### Claude, ChatGPT and Muse

Add a custom connector with this address:

```text
https://vcfind.io/mcp
```

- **Claude** (claude.ai and desktop): Settings, Connectors, Add custom connector, paste the address, then sign in with your VC Find email and password. Or add it with a key in a header: `Authorization: Bearer vcfind_your_key_here`.
- **ChatGPT** (Business, Enterprise or Edu, or developer mode): Settings, Apps, Create, paste the address, choose OAuth or no authentication.
- **Muse** (Meta): Settings, Connectors, Add custom connector, paste the address, sign in.

### Claude Desktop, Cursor and other desktop apps (stdio)

Desktop apps start a local process instead of calling a URL. This repository includes a small bridge that passes stdio to https://vcfind.io/mcp. Add this to `claude_desktop_config.json` (or `mcp.json`; the repository has one ready to copy):

```json
{
  "mcpServers": {
    "vcfind": {
      "command": "npx",
      "args": ["-y", "github:hirodefi/vcfind"],
      "env": { "VCFIND_KEY": "vcfind_your_key_here" }
    }
  }
}
```

### Any other MCP client

```json
{
  "mcpServers": {
    "vcfind": {
      "type": "http",
      "url": "https://vcfind.io/mcp",
      "headers": { "x-key": "vcfind_your_key_here" }
    }
  }
}
```

The MCP tool takes the same three inputs as the API: `for`, `want` and `page`. The OAuth sign-in is at https://vcfind.io/oauth/authorize; its metadata is at https://vcfind.io/.well-known/oauth-authorization-server and https://vcfind.io/.well-known/oauth-protected-resource.

## The API

One address, one header:

```
GET https://vcfind.io/v1
x-key: vcfind_your_key_here
```

| Parameter | Needed | What it is |
| --- | --- | --- |
| `for` | yes | A website (`yourstartup.com`), or what you build in plain words (`solar panels in Berlin`) |
| `want` | no | Narrows it down: `angels`, `seed`, `based in London`, `cheques over $1M` |
| `page` | no | 1 to 10, the best matches come first |

### What comes back

An example with a made-up investor:

```json
{
  "for": "Your Startup",
  "investors": [
    {
      "name": "Example Ventures",
      "why": "Berlin, backed First Company and Second Company",
      "kind": "Venture capital",
      "place": "Berlin, Germany",
      "last_deal": "2026-11-18",
      "stages": ["Seed", "Series A"],
      "backs": ["Renewable Energy", "Software"],
      "cheque_usd": [500000, 3000000],
      "email": "hello@example.com",
      "website": "https://example.com",
      "linkedin": "https://www.linkedin.com/company/example",
      "people": [
        { "name": "Jane Example", "title": "Partner" }
      ]
    }
  ],
  "next": "https://vcfind.io/v1?for=yourstartup.com&page=2",
  "left_today": 90,
  "note": "Emails are verified."
}
```

- Anything we do not know is left out, so check that a field is there before you use it.
- `next` is the address of the next investors. When it is missing, there are no more for this search or for today.
- `left_today` is how many investors you can still see today.
- `more_from` comes when you have reached today's limit, and says when it opens again.
- `not_understood` holds the words from `want` that we could not make sense of.

### In Python

```python
import os, requests

def find_investors(startup, want="", page=1):
    """Investors who fit a startup. startup is a website, or what it builds in plain words."""
    r = requests.get(
        "https://vcfind.io/v1",
        headers={"x-key": os.environ["VCFIND_KEY"]},
        params={"for": startup, "want": want, "page": page},
        timeout=60,
    )
    r.raise_for_status()
    return r.json()

for i in find_investors("yourstartup.com", want="seed")["investors"]:
    print(i["name"], "|", i["why"], "|", i.get("website", ""))
```

Building your own agent? Give it `find_investors` as a tool.

### In JavaScript

```js
const ask = new URLSearchParams({ for: 'yourstartup.com', want: 'angels' })
const r = await fetch('https://vcfind.io/v1?' + ask, {
  headers: { 'x-key': process.env.VCFIND_KEY },
})
const { investors, next, left_today } = await r.json()
```

Call it from your own computer or server, not from a web page, or everyone who opens the page can read your key.

### When something is wrong

Errors come as `{ "error": "..." }` in plain words.

| Code | What it means |
| --- | --- |
| 400 | `for` is missing, or is not a website or a description |
| 401 | The key is wrong or has been switched off |
| 422 | We could not read that website, or did not understand the words. Say what you build instead |
| 429 | Too many calls in a short time. Wait a few minutes |
| 503 | Busy. Try again in a few seconds |

A website we have not seen before takes a little longer the first time.

## Limits

- There is a daily limit for each person, on the website and by API together. `left_today` tells you what is left. The day starts at 00:00 UTC.
- Looking again at an investor you have already seen that day costs nothing.
- One key for each person. Making a new one switches the old one off.

## Please be kind with it

Write to investors one at a time, and only when they fit. A few good emails do more than a hundred copies of the same one. Please don't copy the data in bulk or sell it on. The full terms are at [vcfind.io/terms](https://vcfind.io/terms).

## Questions

Found something wrong, or have an idea? Open an issue here, or find Hiro on X: [@HiroDXB](https://x.com/HiroDXB).

Good luck with what you are building.
