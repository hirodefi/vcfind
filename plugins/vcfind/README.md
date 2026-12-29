# VC Find plugin for Claude Code

Find the VCs, angels and funds that fit your startup with [VC Find](https://vcfind.io), a free VC finder and investor search: no card, no paid plan. Type a website or what you build and see who fits, why, what they have backed, and the people to write to, with verified emails where known.

## What it adds

- The **vcfind** MCP server at `https://vcfind.io/mcp` with one tool, `find_investors`. Ask Claude to "find VCs for yourstartup.com", "find angels in Berlin who back climate startups", or "which of these have invested in the last three months".
- The **find-vcs** skill: steps for finding VCs, narrowing the list, and drafting a first email to the best matches.

## Setup

1. Install the plugin, as below.
2. Optional: make a free API key at [vcfind.io/story](https://vcfind.io/story) and paste it when Claude Code asks for the VC Find API key. Without a key you can try the first investors of the day.

## Install

```bash
/plugin marketplace add hirodefi/vcfind
/plugin install vcfind@vcfind
```

Or, on Claude Code 2.1.275 or later, in one step:

```bash
/plugin install vcfind --marketplace hirodefi/vcfind
```

## Try it

- "Find VCs for my startup, mywebsite.com, and tell me which three to write to first."
- "Find seed investors in London who back fintech."
- "Draft a short first email to each of the top five."

## Privacy and terms

See [vcfind.io/terms](https://vcfind.io/terms). The plugin sends only what you type (`for`, `want`, `page`) and your optional API key to vcfind.io.
