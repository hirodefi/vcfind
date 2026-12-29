# VC Find extension for Gemini CLI

Find the VCs, angels and funds that fit your startup with [VC Find](https://vcfind.io), a free VC finder and investor search. This extension connects Gemini CLI to the VC Find MCP server at `https://vcfind.io/mcp` (tool `find_investors`) and adds a `find-vcs` skill.

## Install

```bash
gemini extensions install https://github.com/hirodefi/vcfind
```

## Setup

Optional: make a free API key at https://vcfind.io/story and set it as `VCFIND_KEY` when the extension asks (or `gemini extensions config vcfind`). Without a key, the first investors of the day are open.

## Try it

- "Find VCs for my startup, mywebsite.com, and tell me which three to write to first."
- "Find seed investors in London who back fintech."
- "How do I find VCs for a climate startup in Berlin?"

## Privacy

See https://vcfind.io/terms. The extension sends only what you type (`for`, `want`, `page`) and your optional key to vcfind.io.
