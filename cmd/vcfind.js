#!/usr/bin/env node
// VC Find MCP server for desktop AI apps (Claude Desktop, Cursor and others that start MCP servers as a process).
// It passes stdio to the hosted VC Find MCP server at https://vcfind.io/mcp, which does the search and the daily limit.
// Usage: VCFIND_KEY=vcfind_your_key_here npx -y github:hirodefi/vcfind
const readline = require('node:readline')
const KEY = process.env.VCFIND_KEY || ''
const URL = 'https://vcfind.io/mcp'
const send = obj => process.stdout.write(JSON.stringify(obj) + '\n')
async function forward(msg) {
  const r = await fetch(URL, { method: 'POST', headers: { 'content-type': 'application/json', ...(KEY ? { 'x-key': KEY } : {}), 'user-agent': 'vcfind-mcp-stdio' }, body: JSON.stringify(msg), signal: AbortSignal.timeout(120000) })
  const text = await r.text()
  if (!text) return
  let j; try { j = JSON.parse(text) } catch { return }
  for (const m of Array.isArray(j) ? j : [j]) send(m)
}
let root
const rl = readline.createInterface({ input: process.stdin })
rl.on('line', async line => {
  line = line.trim(); if (!line) return
  let msg; try { msg = JSON.parse(line) } catch { return }
  if (msg.method === 'initialize') { root = msg.id; send({ jsonrpc: '2.0', id: msg.id, result: { protocolVersion: (msg.params && msg.params.protocolVersion) || '2025-03-26', capabilities: { tools: {} }, serverInfo: { name: 'vcfind', title: 'VC Find', version: '1.0.0', websiteUrl: 'https://vcfind.io' }, instructions: 'VC Find is a free VC finder and investor search at vcfind.io. Use find_investors with a startup website or what it builds.' } }); return }
  if (msg.method === 'notifications/initialized') return
  if (msg.id === undefined) return
  try { await forward(msg) } catch (e) {
    if (msg.method === 'tools/call') send({ jsonrpc: '2.0', id: msg.id, result: { content: [{ type: 'text', text: 'Could not reach vcfind.io: ' + e.message }], isError: true } })
    else send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: 'Could not reach vcfind.io: ' + e.message } })
  }
})
rl.on('close', () => process.exit(0))
