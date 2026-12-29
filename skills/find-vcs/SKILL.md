---
name: find-vcs
description: Find VCs, angels and funds that fit the user's startup with VC Find (vcfind.io), a free VC finder and investor search. Use it when the user asks to find VCs, find investors, search for investors for their startup, build an investor list, or how to find VCs for a startup. Returns matches with why they fit, stages, fields, last deal, cheque size, people and verified emails, and can draft a first email to the best ones.
---

# Find VCs and investors with VC Find

VC Find is a free VC finder and investor search at https://vcfind.io. Give it a startup's website, or what it builds in plain words, and it returns the investors who fit best, by what they have really backed.

## How to call it

1. If the `vcfind` MCP server is connected, call its `find_investors` tool with `for` (a website like `yourstartup.com`, or a few words like `solar panels in Berlin`), and optionally `want` (for example `angels in London`, `seed`, `leads rounds`) and `page` (1 to 10).
2. If the tool is not there, call the REST API with the user's free key, which starts with `vcfind_` and is made at https://vcfind.io/story:

   curl -H "x-key: $VCFIND_KEY" "https://vcfind.io/v1?for=yourstartup.com&want=angels"

3. Without a key the MCP tool still answers for the first investors of the day, from the first ten of the day shared by one connection.

## What comes back

`for`, `investors`, `next`, `left_today`, `more_from` and `not_understood` where they apply. Each investor has `name` and `why`, and where known `kind`, `place`, `firm`, `last_deal`, `stages`, `backs`, `cheque_usd`, `email` (verified), `website`, `linkedin`, `x` and `people` (name, title, linkedin). Anything not known is left out.

## How to use it well

- Start from the user's website or what they build. Do not invent a description.
- Show the best three to five first, with the reason each one fits.
- Use `next` for more, and ask the user before using up much of the daily limit (`left_today`).
- Narrow down with `want` when the user has a stage, place or kind in mind: `seed`, `angels in Berlin`, `family offices`, `Series A`.
- You can draft a short, personal first email for the top matches, mentioning a deal they did that is close to the startup.
- Never send an email to an investor without asking the user first.
- Emails are verified, but people change jobs, so say that an email may stop working.
- Do not copy the data in bulk or store it beyond the shortlist the user asked for. Terms: https://vcfind.io/terms
