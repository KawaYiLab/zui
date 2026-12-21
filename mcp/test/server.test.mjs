import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

function startServer() {
  const proc = spawn(process.execPath, [fileURLToPath(new URL('../server.mjs', import.meta.url))], { stdio: ['pipe', 'pipe', 'inherit'] })
  let buf = ''
  const waiting = new Map()
  proc.stdout.on('data', (chunk) => {
    buf += chunk
    let i
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i)
      buf = buf.slice(i + 1)
      if (!line.trim()) continue
      const msg = JSON.parse(line)
      waiting.get(msg.id)?.(msg)
    }
  })
  let id = 0
  const request = (method, params) => new Promise((resolve) => {
    const n = ++id
    waiting.set(n, resolve)
    proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: n, method, params }) + '\n')
  })
  const notify = (method, params) => proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n')
  return { proc, request, notify }
}

test('MCP：初始化、5 个工具、调用 validate_usage', async () => {
  const { proc, request, notify } = startServer()
  try {
    const init = await request('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '0' } })
    assert.equal(init.result.serverInfo.name, 'zui')
    notify('notifications/initialized', {})
    const list = await request('tools/list', {})
    assert.deepEqual(list.result.tools.map((t) => t.name).sort(), ['get_component', 'get_example', 'get_theme_tokens', 'list_components', 'validate_usage'])
    const res = await request('tools/call', { name: 'validate_usage', arguments: { code: '<z-button size="huge">a</z-button>' } })
    assert.match(res.result.content[0].text, /size 不能是 "huge"/)
    const comp = await request('tools/call', { name: 'get_component', arguments: { name: 'z-switch', lang: 'en' } })
    assert.match(comp.result.content[0].text, /Switch Attributes/)
  } finally {
    proc.kill()
  }
})
